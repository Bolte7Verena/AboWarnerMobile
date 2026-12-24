// Apple: Prüfbild (Review Screenshot) des Kauf-Fensters für den In-App-Kauf "pro_unbegrenzt".
// Nur für Apples Prüfer, wird nicht im App Store gezeigt.
//
// Die App bleibt unverändert: Es läuft das fertige www/ (vorher `node serve.mjs`, Port 4173).
// Vor dem Laden der Seite setzt das Skript im Browser:
//   - window.CapacitorCustomPlatform = { name: 'ios' }  -> die App läuft wie auf dem iPhone
//     (Dateien über die Web-Fassung von @capacitor/filesystem, also IndexedDB)
//   - ein nachgebautes Plugin "Kauf" (wie ios/App/App/KaufPlugin.swift), Antworten wie in
//     Apples Testumgebung: Beleg "Sandbox" -> kostenlos, Preis aus dem Store = PREIS unten.
// Ablauf: 3 neutrale Einträge (keine echten Marken), "New subscription" -> Kauf-Fenster.
// Ausgabe: PNG 1320 x 2868 (iPhone 6,9 Zoll), ohne Alpha-Kanal.
//
// Aufruf: node tools/apple-pruefbild.mjs [Zieldatei]
import { spawn } from 'child_process';
import { raeumeProfilAuf } from './testprofil.mjs';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import os from 'os';

const ZIEL = path.resolve(process.argv[2] || 'store-assets/apple-review/pro-fenster-en.png');
const PREIS = '€4.99'; // Basispreis 4,99 € (PLAN-KOSTENLOS.md, F2), englische Schreibweise
const G = { w: 440, h: 956, dpr: 3, pw: 1320, ph: 2868, top: 62, bot: 34 };
const EINTRAEGE = [
  ['Gym membership', 39.99, 'Monatlich', 'Sport', 5],
  ['Cloud storage', 99.99, 'Jährlich', 'Software', 8],
  ['Phone plan', 45.0, 'Monatlich', 'Telekommunikation', 11]
];
const MARKEN = /netflix|spotify|disney|youtube|microsoft|amazon|prime video|icloud|google|dazn|\bsky\b|telekom\b|vodafone|adobe|dropbox|hbo|paramount|deezer|tidal|audible|kindle|xbox|playstation|nintendo|paypal|whatsapp|facebook|instagram|tiktok/gi;

const heute = new Date(); heute.setHours(0, 0, 0, 0);
const iso = (t) => { const d = new Date(heute); d.setDate(d.getDate() + t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const liste = EINTRAEGE.map(([name, kosten, turnus, kategorie, tg], i) => ({ id: 'demo_' + i, name, kosten, waehrung: 'USD', turnus, kategorie, naechsteZahlung: iso(tg), kuendigungsfristTage: 30, kuendigungsfristEinheit: 'monate', kuendigungsfristAnzahl: 1 }));

// Läuft in der Seite vor allen App-Skripten.
function nachbauInSeite(preis) {
  window.CapacitorCustomPlatform = { name: 'ios' };
  const methoden = ['status', 'produkt', 'kaufe', 'wiederherstellen'];
  const antworten = {
    status: () => ({ kaufAktiv: false, widerrufen: false, belegStatus: 'ok', beleg: { umgebung: 'Sandbox', urspruenglicheVersion: '1.0', urspruenglichesKaufdatum: Date.UTC(2013, 7, 1) } }),
    produkt: () => ({ preis }),
    kaufe: () => ({ ergebnis: 'abgebrochen' }),
    wiederherstellen: () => ({ kaufAktiv: false, widerrufen: false })
  };
  window.__kaufAufrufe = [];
  window.Capacitor = {
    PluginHeaders: [{ name: 'Kauf', methods: [...methoden.map((name) => ({ name, rtype: 'promise' })), { name: 'addListener', rtype: 'callback' }, { name: 'removeListener', rtype: 'callback' }, { name: 'removeAllListeners', rtype: 'promise' }] }],
    nativePromise: async (plugin, methode) => {
      window.__kaufAufrufe.push(plugin + '.' + methode);
      if (plugin === 'Kauf' && antworten[methode]) return antworten[methode]();
      return {};
    },
    nativeCallback: (plugin, methode) => { window.__kaufAufrufe.push(plugin + '.' + methode); return 'cb-' + window.__kaufAufrufe.length; }
  };
}

// Läuft in der Seite: neutrale iPhone-Statusleiste (9:41, Netz, WLAN, Akku) und Gestenbalken.
function leisteInSeite(top, bot) {
  const d = document.createElement('div'); d.id = '__sb';
  Object.assign(d.style, { position: 'fixed', top: '0', left: '0', right: '0', height: top + 'px', zIndex: '9999', pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#fff', fontFamily: 'system-ui, "Segoe UI", Arial', fontWeight: '600', fontSize: '17px', padding: '8px 34px 0 46px', boxSizing: 'border-box' });
  const netz = '<svg width="18" height="12" viewBox="0 0 18 12" fill="#fff"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>';
  const wlan = '<svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M1.5 4.2a10 10 0 0 1 14 0"/><path d="M4.2 7a6 6 0 0 1 8.6 0"/><circle cx="8.5" cy="10" r="1" fill="#fff" stroke="none"/></svg>';
  const akku = '<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="#fff" stroke-opacity=".5"/><rect x="2" y="2" width="20" height="9" rx="2.2" fill="#fff"/></svg>';
  const l = document.createElement('span'); l.textContent = '9:41';
  const r = document.createElement('span'); Object.assign(r.style, { display: 'flex', gap: '6px', alignItems: 'center' }); r.innerHTML = netz + wlan + akku;
  d.append(l, r); document.body.append(d);
  const h = document.createElement('div'); h.id = '__hi';
  Object.assign(h.style, { position: 'fixed', bottom: '8px', left: '50%', transform: 'translateX(-50%)', width: '144px', height: '5px', borderRadius: '3px', background: '#fff', opacity: '.85', zIndex: '10001', pointerEvents: 'none' });
  document.body.append(h);
}

// PNG nach RGB ohne Alpha umschreiben (verlustfrei; bricht bei halbtransparenten Punkten ab).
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

const CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'awp-pruefbild-'));
const ch = spawn(CH, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
raeumeProfilAuf(prof, ch);
const wsurl = await new Promise((r) => { let b = ''; ch.stderr.on('data', (d) => { b += d; const m = /ws:\/\/\S+/.exec(b); if (m) r(m[0]); }); });
const ws = new WebSocket(wsurl);
await new Promise((r) => { ws.onopen = r; });
let n = 0; const pend = new Map(); const fehler = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) { const [a, b] = pend.get(m.id); pend.delete(m.id); if (m.error) b(new Error(JSON.stringify(m.error))); else a(m.result); }
  else if (m.method === 'Runtime.exceptionThrown') fehler.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') fehler.push('console.error: ' + m.params.args.map((a) => a.value ?? a.description).join(' '));
};
const send = (method, params = {}, sessionId) => new Promise((a, b) => { const id = ++n; const t = setTimeout(() => { pend.delete(id); b(new Error('Zeit ' + method)); }, 60000); pend.set(id, [(x) => { clearTimeout(t); a(x); }, (e) => { clearTimeout(t); b(e); }]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const warte = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const c = (m, p) => send(m, p, sessionId);
  const ev = async (x) => { const r = await c('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  await c('Page.enable'); await c('Runtime.enable');
  await c('Emulation.setDeviceMetricsOverride', { width: G.w, height: G.h, deviceScaleFactor: G.dpr, mobile: true, screenWidth: G.w, screenHeight: G.h });
  await c('Emulation.setScrollbarsHidden', { hidden: true });
  await c('Emulation.setTouchEmulationEnabled', { enabled: true });
  await c('Emulation.setLocaleOverride', { locale: 'en-US' });
  await c('Emulation.setUserAgentOverride', { userAgent: (await send('Browser.getVersion')).userAgent.replace('Headless', ''), acceptLanguage: 'en-US,en' });
  await c('Emulation.setSafeAreaInsetsOverride', { insets: { top: G.top, bottom: G.bot, left: 0, right: 0 } });
  await c('Page.addScriptToEvaluateOnNewDocument', { source: `(${nachbauInSeite})(${JSON.stringify(PREIS)})` });
  const lade = async () => {
    await c('Page.navigate', { url: 'http://localhost:4173/' });
    for (let i = 0; i < 100; i++) { await warte(100); if (await ev(`document.readyState==='complete'&&!!window.api&&document.querySelectorAll('#stats-grid .stat-tile').length===4`)) break; }
    await ev('document.fonts.ready.then(()=>1)');
    await ev('window.api.pro.warteAufPruefung(5000).then(()=>1)');
  };
  await lade();
  await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(liste)}).then(()=>1)`);
  await lade();
  await ev(`(${leisteInSeite})(${G.top},${G.bot})`);
  await ev(`document.querySelector('.faelligkeit-toast-close-btn')?.click()`);
  const info = await ev('window.api.pro.info()');
  const karten = await ev(`document.querySelectorAll('.abo-karte').length`);
  if (info.pro !== false || info.grund !== 'kostenlos') throw new Error('Stand nicht kostenlos: ' + JSON.stringify(info));
  if (karten !== 3) throw new Error('Einträge: ' + karten);
  await ev(`document.querySelector('#btn-neues-abo').click()`);
  for (let i = 0; i < 50; i++) { await warte(100); if (await ev(`!!document.querySelector('.pro-dialog .pro-kaufen-btn:not([disabled])')`)) break; }
  await ev('document.activeElement&&document.activeElement.blur()');
  await warte(400);
  const pruef = await ev(`(()=>{const d=document.querySelector('.pro-dialog');if(!d)return {fehlt:true};
    const r=d.getBoundingClientRect();const txt=d.innerText;const formOffen=!!document.querySelector('#abo-modal-overlay:not([hidden]) #input-name')&&getComputedStyle(document.querySelector('#abo-modal-overlay')).display!=='none';
    const knoepfe=[...d.querySelectorAll('button')].map(b=>({t:b.textContent.trim(),an:!b.disabled,ganz:b.getBoundingClientRect().right<=innerWidth&&b.scrollWidth<=b.clientWidth+1}));
    return {txt,knoepfe,imBild:r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth,formOffen,
      seite:document.body.innerText+' '+[...document.querySelectorAll('input,textarea')].map(e=>e.value).join(' ')}})()`);
  if (pruef.fehlt) throw new Error('Kauf-Fenster nicht offen');
  const marken = [...new Set(pruef.seite.match(MARKEN) || [])];
  const { data } = await c('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  const bild = ohneAlpha(Buffer.from(data, 'base64'));
  if (bild.w !== G.pw || bild.h !== G.ph) throw new Error('Größe ' + bild.w + 'x' + bild.h);
  fs.mkdirSync(path.dirname(ZIEL), { recursive: true });
  fs.writeFileSync(ZIEL, bild.buf);
  console.log(JSON.stringify({ datei: ZIEL, groesse: bild.w + 'x' + bild.h, pro: info, karten, fenster: pruef.txt, knoepfe: pruef.knoepfe, imBild: pruef.imBild, formularOffen: pruef.formOffen, marken, kaufAufrufe: await ev('window.__kaufAufrufe'), fehler }, null, 1));
} finally {
  await send('Browser.close').catch(() => {});
  setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(0); }, 1500);
}
