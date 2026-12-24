import { spawn } from 'child_process';
import { raeumeProfilAuf } from '../testprofil.mjs';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import S, { iso, VERSATZ } from './daten.mjs';
import { fileURLToPath } from 'url';
// Aufruf: AWP_BILD_HEUTE=JJJJ-MM-TT MIT_FILTER=1 node tools/store-bilder/lauf.mjs <zielordner> [sprachen] [geräte]
// Vorher: npm run build und node serve.mjs (Port 4173).
const HIER = path.dirname(fileURLToPath(import.meta.url));

const ZIEL = process.argv[2];
const nurSpr = (process.argv[3] || 'de,en,es,fr,pt').split(',');
const nurGr = (process.argv[4] || '').split(',').filter(Boolean);
const GR = [
  { id: 'iphone-6.9', dir: ['apple', null, 'iphone_6.9_1320x2868'], w: 440, h: 956, dpr: 3, pw: 1320, ph: 2868, top: 62, bot: 34, os: 'ios' },
  { id: 'iphone-6.3', dir: ['apple', null, 'iphone_6.3_1206x2622'], w: 402, h: 874, dpr: 3, pw: 1206, ph: 2622, top: 62, bot: 34, os: 'ios' },
  { id: 'ipad-13', dir: ['apple', null, 'ipad_13_2064x2752'], w: 1032, h: 1376, dpr: 2, pw: 2064, ph: 2752, top: 32, bot: 20, os: 'ipad' },
  { id: 'google', dir: ['google-play', null], w: 450, h: 800, dpr: 2.4, pw: 1080, ph: 1920, top: 28, bot: 20, os: 'android' }
].concat([320, 360, 375, 390].map((b) => ({ id: 'test-' + b, test: true, dir: ['test-' + b, null], w: b, h: 740, dpr: 2, pw: b * 2, ph: 1480, top: 28, bot: 20, os: 'android' })))
  .filter((g) => (nurGr.length ? nurGr.includes(g.id) : !g.test));

const CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const prof = path.join(HIER, 'prof-' + process.pid);
const ch = spawn(CH, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
raeumeProfilAuf(prof, ch);
const wsurl = await new Promise((r) => { let b = ''; ch.stderr.on('data', (d) => { b += d; const m = /ws:\/\/\S+/.exec(b); if (m) r(m[0]); }); });
const ws = new WebSocket(wsurl);
await new Promise((r) => { ws.onopen = r; });
let n = 0;
const pend = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { const [a, b] = pend.get(m.id); pend.delete(m.id); if (m.error) b(new Error(JSON.stringify(m.error))); else a(m.result); }
  else if (m.method === 'Runtime.exceptionThrown') console.log('EXC', m.params.exceptionDetails.text, m.params.exceptionDetails.exception?.description);
};
// Jeder Befehl an Chrome hat 60 s Zeit; danach Abbruch mit Meldung statt stillem Hängen.
const send = (method, params = {}, sessionId) => new Promise((a, b) => { const id = ++n; const t = setTimeout(() => { pend.delete(id); b(new Error('ZEITÜBERSCHREITUNG ' + method + ' ' + String(params.expression || '').slice(0, 80))); }, 60000); pend.set(id, [(x) => { clearTimeout(t); a(x); }, (e) => { clearTimeout(t); b(e); }]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const warte = (ms) => new Promise((r) => setTimeout(r, ms));

// PNG nach RGB ohne Alpha umschreiben (verlustfrei).
const TAB = [...Array(256)].map((_, i) => { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b) => { let c = 0xFFFFFFFF; for (const x of b) c = TAB[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
function ohneAlpha(buf) {
  const ct = buf[25]; const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  if (ct === 2) return { buf, w, h };
  if (ct !== 6 || buf[24] !== 8 || buf[28] !== 0) throw new Error('PNG-Typ ' + ct);
  const idat = [];
  for (let p = 8; p < buf.length;) { const l = buf.readUInt32BE(p); if (buf.toString('latin1', p + 4, p + 8) === 'IDAT') idat.push(buf.subarray(p + 8, p + 8 + l)); p += 12 + l; }
  const raw = zlib.inflateSync(Buffer.concat(idat)), st = w * 4, px = Buffer.alloc(st * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (st + 1)];
    for (let x = 0; x < st; x++) {
      const v = raw[y * (st + 1) + 1 + x], a = x >= 4 ? px[y * st + x - 4] : 0, b = y ? px[(y - 1) * st + x] : 0, c = x >= 4 && y ? px[(y - 1) * st + x - 4] : 0;
      let q = 0;
      if (f === 1) q = a; else if (f === 2) q = b; else if (f === 3) q = (a + b) >> 1;
      else if (f === 4) { const e = a + b - c, pa = Math.abs(e - a), pb = Math.abs(e - b), pc = Math.abs(e - c); q = pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      px[y * st + x] = (v + q) & 255;
    }
  }
  const s3 = w * 3, out = Buffer.alloc((s3 + 1) * h);
  for (let y = 0; y < h; y++) {
    out[y * (s3 + 1)] = 2;
    for (let x = 0; x < w; x++) {
      if (px[y * st + x * 4 + 3] !== 255) throw new Error('halbtransparent');
      for (let k = 0; k < 3; k++) out[y * (s3 + 1) + 1 + x * 3 + k] = (px[y * st + x * 4 + k] - (y ? px[(y - 1) * st + x * 4 + k] : 0)) & 255;
    }
  }
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 2;
  return { buf: Buffer.concat([buf.subarray(0, 8), chunk('IHDR', ih), chunk('sRGB', Buffer.from([0])), chunk('IDAT', zlib.deflateSync(out, { level: 9 })), chunk('IEND', Buffer.alloc(0))]), w, h };
}

// Läuft in der Seite: neutrale Systemleiste (Uhr, Netz, Akku) und Gestenbalken.
function leisteInSeite(os, top, bot) {
  const d = document.createElement('div'); d.id = '__sb';
  Object.assign(d.style, { position: 'fixed', top: '0', left: '0', right: '0', height: top + 'px', zIndex: '9999', pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#fff', fontFamily: 'system-ui, "Segoe UI", Arial', fontWeight: '600', fontSize: os === 'ios' ? '17px' : os === 'ipad' ? '14px' : '13px', padding: os === 'ios' ? '8px 34px 0 46px' : os === 'ipad' ? '4px 26px 0' : '0 20px', boxSizing: 'border-box' });
  const netz = '<svg width="18" height="12" viewBox="0 0 18 12" fill="#fff"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>';
  const wlan = '<svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M1.5 4.2a10 10 0 0 1 14 0"/><path d="M4.2 7a6 6 0 0 1 8.6 0"/><circle cx="8.5" cy="10" r="1" fill="#fff" stroke="none"/></svg>';
  const akku = '<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="#fff" stroke-opacity=".5"/><rect x="2" y="2" width="20" height="9" rx="2.2" fill="#fff"/></svg>';
  const a = '<svg width="16" height="13" viewBox="0 0 16 13" fill="#fff"><path d="M8 13 .5 3.5a11.5 11.5 0 0 1 15 0z"/></svg><svg width="13" height="13" viewBox="0 0 13 13" fill="#fff"><path d="M13 0v13H0z"/></svg><svg width="8" height="13" viewBox="0 0 8 13" fill="#fff"><path d="M2.500 0h3v1.500h1.500a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V2.500a1 1 0 0 1 1-1h1.500z"/></svg>';
  const l = document.createElement('span'); l.textContent = os === 'android' ? '10:00' : '9:41';
  const r = document.createElement('span'); Object.assign(r.style, { display: 'flex', gap: '6px', alignItems: 'center' });
  r.innerHTML = os === 'android' ? a : (os === 'ios' ? netz : '') + wlan + akku;
  d.append(l, r); document.body.append(d);
  // Deckender Streifen hinter dem Gestenbalken, damit der Balken keine Schrift überdeckt.
  const hg = getComputedStyle(document.body).backgroundColor;
  const nb = document.createElement('div'); nb.id = '__nb';
  Object.assign(nb.style, { position: 'fixed', left: '0', right: '0', bottom: '0', height: (bot + 12) + 'px', zIndex: '9998', pointerEvents: 'none', background: `linear-gradient(to top, ${hg} 0, ${hg} ${bot + 8}px, transparent)` });
  document.body.append(nb);
  const h = document.createElement('div'); h.id = '__hi';
  Object.assign(h.style, { position: 'fixed', bottom: '8px', left: '50%', transform: 'translateX(-50%)', width: os === 'ipad' ? '300px' : os === 'ios' ? '144px' : '110px', height: os === 'android' ? '4px' : '5px', borderRadius: '3px', background: '#fff', opacity: '.85', zIndex: '9999', pointerEvents: 'none' });
  document.body.append(h);
}
// Läuft in der Seite: sucht abgeschnittene/überstehende Texte.
function pruefeSeite() {
  const o = [];
  const cv = document.createElement('canvas').getContext('2d');
  for (const e of document.querySelectorAll('body *')) {
    if (e.closest('#__sb,#__hi,#__nb,.hero-bg,svg')) continue;
    const r = e.getBoundingClientRect();
    if (!(r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight)) continue;
    if (r.right > innerWidth + 1 || r.left < -1) o.push('RAND ' + e.className + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
    if (e.matches('button,span,p,h1,h2,label,li') && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') o.push('UEBERLAUF ' + e.className + ': ' + e.textContent.trim().slice(0, 50));
    if (e.matches('input.input-control,input.search-input,select')) {
      const cs = getComputedStyle(e); cv.font = cs.font;
      const tx = e.tagName === 'SELECT' ? e.selectedOptions[0]?.text : (e.value || e.placeholder);
      if (e.closest('details:not([open])') || e.clientWidth === 0) continue; const b = cv.measureText(tx || '').width + (e.tagName === 'SELECT' ? parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) : 0);
      if (b > e.clientWidth + 1) o.push('FELD zu schmal [' + tx + '] ' + Math.round(b) + '>' + e.clientWidth);
    }
  }
  for (const e of document.querySelectorAll('.stat-value')) if (e.scrollWidth > e.clientWidth + 1) o.push('KACHEL abgeschnitten: ' + e.textContent);
  for (const k of document.querySelectorAll('.abo-karte')) {
    const r = (s) => k.querySelector(s)?.getBoundingClientRect();
    const n = k.querySelector('.abo-name').textContent;
    if (Math.abs(r('.edit-btn').top - r('.delete-btn').top) > 2) o.push('KARTE ' + n + ': Löschen in eigener Zeile');
    if (r('.abo-price').top > r('.abo-name-row').top + 8) o.push('KARTE ' + n + ': Preis unter Namen');
    if (r('.abo-bottom').top - r('.abo-top').bottom < 8) o.push('KARTE ' + n + ': Trennlinie zu nah');
    if (r('.abo-price').left < r('.abo-name-row').right) o.push('KARTE ' + n + ': Preis überlappt');
  }
  return [...new Set(o)];
}

const bericht = [];
const markenLog = [];
const preisLog = [];
// Wörter, die vor oder nach der Umstellung auf kostenlos + Pro falsch wären (Preis, kostenlos, Einmalkauf)
const PREISWORT = /kostenlos|gratis|gratuit|grátis|\bfree\b|einmal(ig)?e?r? ?kauf|one-time|achat unique|compra única|compra unica|freischalten|unlock|desbloquear|débloquer|\d[\d.,]*\s?(€|\$|R\$)\s?(einmalig|once)|pro_unbegrenzt|unbegrenzt|unlimited|ilimitad|illimit/gi;
const resteLog = [];
// Deutsche Textstücke (ohne Platzhalter/HTML, mind. 8 Zeichen), die es in der Zielsprache so nicht gibt
const deutschCache = {};
async function deutscheTexte(spr) {
  if (deutschCache[spr]) return deutschCache[spr];
  const src = path.resolve(HIER, '../../src/i18n');
  const de = (await import('file:///' + path.join(src, 'de.js').replace(/\\/g, '/'))).default;
  const ziel = (await import('file:///' + path.join(src, spr + '.js').replace(/\\/g, '/'))).default;
  const stuecke = new Set();
  for (const [k, v] of Object.entries(de)) {
    if (typeof v !== 'string' || v === ziel[k]) continue;
    for (const s of v.replace(/<[^>]+>/g, '\n').split(/\{[^}]*\}|\n/)) { const x = s.trim(); if (x.length >= 8 && !String(ziel[k]).includes(x)) stuecke.add(x); }
  }
  return (deutschCache[spr] = [...stuecke]);
}
const MARKEN = /netflix|spotify|disney|youtube|microsoft|office 365|amazon|prime video|apple|icloud|google|dazn|\bsky\b|telekom\b|vodafone|\bo2\b|1&1|adobe|dropbox|hbo|paramount|deezer|tidal|audible|kindle|xbox|playstation|nintendo|mcfit|fitness first|allianz|huk|check24|ikea|zalando|ebay|paypal|whatsapp|facebook|instagram|tiktok|chatgpt|openai/gi;
for (const spr of nurSpr) for (const g of GR) {
  const s = S[spr];
  const { browserContextId } = await send('Target.createBrowserContext');
  const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const c = (m, p) => send(m, p, sessionId);
  const ev = async (x) => { const r = await c('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(spr + ' ' + g.id + ' ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text)); return r.result.value; };
  await c('Page.enable'); await c('Runtime.enable');
  // Gestellte Uhr in der Seite (nur in dieser Bild-Sitzung)
  if (VERSATZ) await c('Page.addScriptToEvaluateOnNewDocument', { source: `(()=>{const V=${VERSATZ};const D=Date;class G extends D{constructor(...a){if(a.length===0)super(D.now()+V);else super(...a)}static now(){return D.now()+V}}window.Date=G})()` });
  await c('Emulation.setDeviceMetricsOverride', { width: g.w, height: g.h, deviceScaleFactor: g.dpr, mobile: true, screenWidth: g.w, screenHeight: g.h });
  await c('Emulation.setScrollbarsHidden', { hidden: true });
  await c('Emulation.setTouchEmulationEnabled', { enabled: true });
  await c('Emulation.setLocaleOverride', { locale: s.locale });
  await c('Emulation.setUserAgentOverride', { userAgent: (await send('Browser.getVersion')).userAgent.replace('Headless', ''), acceptLanguage: s.al });
  await c('Emulation.setSafeAreaInsetsOverride', { insets: { top: g.top, bottom: g.bot, left: 0, right: 0 } });
  const lade = async () => {
    await c('Page.navigate', { url: 'http://localhost:4173/' });
    for (let i = 0; i < 80; i++) { await warte(100); if (await ev(`document.readyState==='complete'&&!!window.appConfig&&document.querySelectorAll('#stats-grid .stat-tile').length===4`)) break; }
    await ev('document.fonts.ready.then(()=>1)');
    await ev(`(${leisteInSeite})(${JSON.stringify(g.os)},${g.top},${g.bot})`);
    await warte(250);
  };
  await lade();
  await ev(`localStorage.setItem('abo-warner:absender-daten',${JSON.stringify(JSON.stringify(s.abs))});window.api.ersetzeAlleAbos(${JSON.stringify(s.liste)}).then(()=>1)`);
  const dir = path.join(ZIEL, ...g.dir.map((x) => (x === null ? spr : x)));
  fs.mkdirSync(dir, { recursive: true });
  const foto = async (name) => {
    await ev('document.activeElement&&document.activeElement.blur()');
    await warte(300);
    const p = await ev(`(${pruefeSeite})()`);
    if (p.length) bericht.push([spr, g.id, name, p]);
    // Markenprüfung: gesamter Text der Seite inkl. Eingabefelder und Brief (mehr als sichtbar)
    const text = await ev(`document.body.innerText+' '+[...document.querySelectorAll('input,textarea,select')].map(e=>e.tagName==='SELECT'?e.selectedOptions[0]?.text:e.value).join(' ')`);
    const marken = text.match(MARKEN) || [];
    markenLog.push([spr, g.id, name, [...new Set(marken)]]);
    preisLog.push([spr, g.id, name, [...new Set(text.match(PREISWORT) || [])]]);
    // Deutsche Reste: deutsche App-Texte, die in der Zielsprache anders lauten, dürfen nicht vorkommen
    const reste = spr === 'de' ? [] : (await deutscheTexte(spr)).filter((d) => text.includes(d));
    resteLog.push([spr, g.id, name, reste]);
    const { data } = await c('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    const r = ohneAlpha(Buffer.from(data, 'base64'));
    if (r.w !== g.pw || r.h !== g.ph) throw new Error('Größe ' + r.w + 'x' + r.h);
    fs.writeFileSync(path.join(dir, name), r.buf);
  };
  const toastWeg = () => ev(`document.querySelector('.faelligkeit-toast-close-btn')?.click()`);
  // Unterkante sauber: Ab der Linie (Beginn des Übergangs zum Gestenstreifen) bis zum deckenden Streifen darf kein Text
  // stehen. Gesucht wird die nächstgelegene Scrollposition (1-px-Schritte, höchstens 80 px), bei der das stimmt.
  // Bei der Übersicht (titelFrei) muss zusätzlich die Überschrift unter der Kopfzeile ganz sichtbar bleiben.
  // Zusätzlich: Oberkante (Unterkante der Kopfzeile) darf keinen Text anschneiden; ist die Hinweisbox offen (mitToast),
  // gilt deren Oberkante als untere Linie.
  // pflicht: CSS-Selektor, dessen Element ganz sichtbar bleiben muss (zwischen Kopfzeile und unterer Linie).
  // behaelter: Scrollbereich (Standard .main; bei Formularfenstern z. B. '#abo-modal-overlay .modal-dialog').
  const unterkanteSauber = async (titelFrei = false, mitToast = false, pflicht = '', behaelter = '.main') => {
    const r = await ev(`(()=>{const m=document.querySelector(${JSON.stringify(behaelter)});const toast=${mitToast}?document.querySelector('.faelligkeit-toast'):null;
      const tr=toast?toast.getBoundingClientRect():null;
      const linie=innerHeight-${g.bot}-12, deckend=innerHeight-${g.bot}-8;
      // Einmal messen (bei der Ausgangslage), danach nur rechnen: Inhalte in .main verschieben sich beim Scrollen um v,
      // Kopfzeile und Hinweisbox (fest positioniert) nicht.
      const fest=(e)=>!!e.closest('.faelligkeit-toast');
      const blatt=[...m.querySelectorAll('*')].filter(e=>((e.childElementCount===0&&e.textContent.trim())||['svg','select','input','textarea','button'].includes(e.tagName.toLowerCase()))&&!e.closest('svg:not(:scope)')&&!fest(e)&&getComputedStyle(e).visibility!=='hidden')
        .map(e=>e.getBoundingClientRect()).filter(r=>r.height>0).map(r=>({top:r.top,bottom:r.bottom,left:r.left,right:r.right}));
      const titel=document.querySelector('.page-title'),kopf=document.querySelector('header'),pf=${JSON.stringify(pflicht)}?document.querySelector(${JSON.stringify(pflicht)}):null;
      // Oberkante: Unterkante der Kopfzeile, im Formularfenster dessen Oberkante (+ Innenabstand ist Teil des Fensters)
      const imFenster=${JSON.stringify(behaelter)}!=='.main';
      const kb=imFenster?m.getBoundingClientRect().top:kopf.getBoundingClientRect().bottom, tt=titel?titel.getBoundingClientRect().top:0, pr=pf?pf.getBoundingClientRect():null;const ub=imFenster?Math.min(m.getBoundingClientRect().bottom,deckend):1e9;
      const halbUnterBox=(r)=>tr&&r.left<tr.right&&r.right>tr.left&&r.top<tr.bottom&&r.bottom>tr.top&&!(r.left>=tr.left&&r.right<=tr.right&&r.top>=tr.top&&r.bottom<=tr.bottom);
      const kaesten=[...m.querySelectorAll('*')].filter(e=>!fest(e)&&e.offsetHeight>40&&(parseFloat(getComputedStyle(e).borderTopWidth)>0||parseFloat(getComputedStyle(e).borderBottomWidth)>0)).map(e=>e.getBoundingClientRect()).map(r=>({top:r.top,bottom:r.bottom}));
      const unten=imFenster?ub:linie;
      const schmal=(v)=>kaesten.some(k=>{const t=k.top-v,b=k.bottom-v;return (t<kb&&b>kb&&b<kb+28)||(t<unten-6&&t>unten-28&&b>unten)});
      const ok=(v)=>{if(schmal(v))return false;
        if(blatt.some(r0=>{const r={top:r0.top-v,bottom:r0.bottom-v,left:r0.left,right:r0.right};if(imFenster&&(r.top>=ub||r.bottom<=kb))return false;return (r.top<deckend&&r.bottom>linie)||(r.top<kb&&r.bottom>kb)||(imFenster&&r.top<ub&&r.bottom>ub)||halbUnterBox(r)}))return false;
        if(pr&&(pr.top-v<kb||pr.bottom-v>(tr?tr.top:linie)))return false;
        return !${titelFrei}||tt-v>=kb};
      const basis=m.scrollTop, maxS=m.scrollHeight-m.clientHeight; if(ok(0))return 0;
      for(let d=1;d<=400;d++)for(const v of [d,-d]){if(basis+v<0||basis+v>maxS)continue;if(ok(v)){m.scrollTop=basis+v;return v;}}
      return 'KEINE SAUBERE KANTE '+JSON.stringify({sel:${JSON.stringify(behaelter)},kb,ub,linie,basis,maxS,pr:pr&&[pr.top,pr.bottom],tt,n:blatt.length});})()`);
    if (typeof r === 'string') bericht.push([spr, g.id, 'Unterkante', [r]]);
    return r;
  };
  const scrolleZu = (sel, oben) => ev(`(()=>{const m=document.querySelector('.main');const e=document.querySelector(${JSON.stringify(sel)});m.scrollTop+=e.getBoundingClientRect().top-m.getBoundingClientRect().top-${oben};return m.scrollTop})()`);

  // 1 Übersicht: nur so weit scrollen, dass die Kosten-Kacheln ganz zu sehen sind
  await lade(); await toastWeg();
  const ueb = await ev(`(()=>{const m=document.querySelector('.main');m.scrollTop=0;const mr=m.getBoundingClientRect();const r=e=>document.querySelector(e).getBoundingClientRect();const f=r('#stats-grid').bottom+6-mr.bottom;if(f>0)m.scrollTop=f;return (r('.page-title').top>=mr.top&&r('.page-subline').top>=mr.top&&r('#stats-grid').bottom<=mr.bottom?'Titel+Untertitel+Kosten sichtbar':'FEHLT ETWAS')+' frei='+Math.round(-f)})()`);
  if (process.env.MIT_FILTER) await unterkanteSauber(true, false, '#stats-grid');
  await foto('01_uebersicht.png');
  // 2 Liste
  await scrolleZu('#abo-liste', 16); if (process.env.MIT_FILTER) await unterkanteSauber(); await foto('02_abo-liste.png');
  // Kategoriefilter: "Streaming" gewählt, Filterleiste oben im Bild
  if (process.env.MIT_FILTER) {
    await lade(); await toastWeg();
    await ev(`document.querySelector('.filter-chip[data-kategorie="Streaming"]').click()`); await warte(300);
    // Fußzeile („© <Jahr> AppVektor“) nur für diese Aufnahme ausblenden (iPad zeigt sie, sonst steht dort ein Jahr). Platz bleibt, nichts verrutscht. Die App bleibt unverändert.
    await ev(`(()=>{const f=document.querySelector('.site-footer');if(f)f.style.visibility='hidden';return !!f})()`);
    await scrolleZu('.filter-chips', 16); await unterkanteSauber(false, false, '.filter-chips'); await foto('kategoriefilter.png');
    await ev(`(()=>{const f=document.querySelector('.site-footer');if(f)f.style.visibility='';})()`);
  }
  // 4 Erinnerung (Hinweis beim App-Start)
  await lade(); await scrolleZu('#stats-grid', 16); if (process.env.MIT_FILTER) await unterkanteSauber(false, true, '#stats-grid'); await foto('04_erinnerung.png'); await toastWeg();
  // 3 Formular
  await ev(`document.querySelector('#btn-neues-abo').click()`);
  const dat = spr === 'de' ? iso(19).split('-').reverse().join('.') : new Intl.DateTimeFormat(s.locale, { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso(19) + 'T00:00'));
  await ev(`(()=>{const f=(i,w)=>{document.getElementById(i).value=w};f('input-name',${JSON.stringify(s.neu.name)});f('input-kosten','${s.neu.kosten}');f('input-waehrung','${s.waehrung || 'EUR'}');f('input-turnus','Monatlich');f('input-kategorie','Telekommunikation');f('input-datum-iso','${iso(19)}');f('input-datum','${dat}');f('input-frist','1');f('input-frist-einheit','monate')})()`);
  await foto('03_abo-anlegen.png');
  // 5 Kündigungsschreiben
  await lade(); await toastWeg();
  await ev(`[...document.querySelectorAll('.abo-karte')].find(e=>e.querySelector('.abo-name').textContent===${JSON.stringify(s.abos.gym[0])}).querySelector('.cancel-btn').click()`);
  const brief = await ev(`(()=>{const t=document.querySelector('.modal-letter-textarea');const d=t.closest('.modal-dialog');const k=document.querySelector('.mark-cancelled-btn').getBoundingClientRect();return {max:t.scrollHeight-t.clientHeight,hoehe:t.clientHeight,dialogScroll:d.scrollHeight-d.clientHeight,knoepfe:k.bottom<=innerHeight}})()`);
  const nr = brief.max > 4 ? 7 : 6;
  if (brief.max > 4) {
    // Schnittkanten zwischen zwei Textzeilen legen, damit keine Zeile halb zu sehen ist
    const sauber = (y) => { const q = (((y - 12) % 22.4) + 22.4) % 22.4; return q <= 3 || q >= 20; };
    const s1 = [...Array(18).keys()].find((s) => sauber(s + brief.hoehe)) ?? 0;
    const s2 = brief.max - ([...Array(18).keys()].find((s) => sauber(brief.max - s)) ?? 0);
    await ev(`document.querySelector('.modal-letter-textarea').scrollTop=${s1}`); await foto('05_kuendigungsschreiben-1.png');
    await ev(`document.querySelector('.modal-letter-textarea').scrollTop=${s2}`); await foto('06_kuendigungsschreiben-2.png');
    if (s2 > s1 + brief.hoehe) bericht.push([spr, g.id, 'Brief', ['LÜCKE zwischen Bild 1 und 2']]);
  } else await foto('05_kuendigungsschreiben.png');
  if (brief.dialogScroll > 1 || !brief.knoepfe) bericht.push([spr, g.id, 'Brief', ['Knöpfe nicht sichtbar, Dialog scrollt ' + brief.dialogScroll]]);
  // 6 Foto einlesen: echte Auswertung der App, nur die Texterkennung des Geräts liefert Beispielzeilen
  await lade(); await toastWeg();
  await ev(`document.querySelector('#btn-neues-abo').click()`);
  await ev(`(async()=>{window.api.erkenneText=async()=>${JSON.stringify(s.fotoZeilen)};const cv=document.createElement('canvas');cv.width=cv.height=40;const bl=await new Promise(r=>cv.toBlob(r,'image/jpeg'));const dt=new DataTransfer();dt.items.add(new File([bl],'x.jpg',{type:'image/jpeg'}));const i=document.getElementById('input-foto-datei');i.files=dt.files;i.dispatchEvent(new Event('change',{bubbles:true}))})()`);
  await warte(900); await ev(`document.querySelectorAll('textarea').forEach(t=>t.style.resize='none');document.getElementById('foto-auswahl').hidden&&document.getElementById('btn-foto-einlesen').click();document.querySelector('#abo-modal-overlay .modal-dialog').scrollTop=0`);
  if (process.env.MIT_FILTER) await unterkanteSauber(false, false, '#foto-status', '#abo-modal-overlay .modal-dialog');
  await foto(`0${nr}_foto-einlesen.png`);
  console.log('ok', spr, g.id, ueb, 'Brief', JSON.stringify(brief), process.env.DBG ? await ev(`document.getElementById('foto-status').textContent`) : '');
  await send('Target.closeTarget', { targetId });
  await send('Target.disposeBrowserContext', { browserContextId });
}
fs.writeFileSync(path.join(ZIEL, 'bericht.json'), JSON.stringify(bericht, null, 1));
fs.writeFileSync(path.join(ZIEL, 'marken.json'), JSON.stringify(markenLog, null, 1));
const treffer = markenLog.filter((m) => m[3].length);
console.log('MARKEN geprüft:', markenLog.length, 'Bilder, Treffer:', treffer.length, JSON.stringify(treffer));
const preisTreffer = preisLog.filter((m) => m[3].length);
console.log('PREIS/KOSTENLOS geprüft:', preisLog.length, 'Bilder, Treffer:', preisTreffer.length, JSON.stringify(preisTreffer).slice(0, 800));
const resteTreffer = resteLog.filter((m) => m[3].length);
console.log('DEUTSCHE RESTE geprüft:', resteLog.length, 'Bilder, Treffer:', resteTreffer.length, JSON.stringify(resteTreffer).slice(0, 800));
for (const [a, b, d, p] of bericht) console.log(a, b, d, '\n   ' + p.join('\n   '));
await send('Browser.close').catch(() => {});
setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(0); }, 1500);
