// Bild der Abo-Liste für die Produktkarte auf appvektor.com (src/assets/abowarner-screenshot-liste.jpg).
// Gleicher Ausschnitt wie das bisherige Bild: drei Karten untereinander (rot = Frist bald,
// grün = sicher, grau = gekündigt), deutsche Oberfläche, JPG 952 x 834.
// Nur neutrale Musterdaten, keine echten Marken (feste Regel).
//
// Die App bleibt unverändert: Es läuft das fertige www/ (vorher `npm run build` und `node serve.mjs`, Port 4173).
// Aufruf: node tools/webseite-appbild.mjs <Zieldatei.jpg>
// Gestellte Uhr (damit das Bild nicht veraltet): AWP_BILD_HEUTE=JJJJ-MM-TT setzt "heute" für
// die Musterdaten und für die App im Browser (Date wird nur in dieser Bild-Sitzung verschoben).
import { spawn } from 'child_process';
import { raeumeProfilAuf } from './testprofil.mjs';
import fs from 'fs';
import path from 'path';
import os from 'os';

const ZIEL = path.resolve(process.argv[2] || 'abowarner-screenshot-liste.jpg');
const B = 952, H = 834; // Pixel des Bildes
const MARKEN = /netflix|spotify|disney|youtube|microsoft|amazon|prime video|icloud|dazn|\bsky\b|telekom\b|vodafone|adobe|dropbox|hbo|paramount|deezer|tidal|audible|kindle|xbox|playstation|nintendo|paypal|whatsapp|facebook|instagram|tiktok|notion/gi;

const GESTELLT = process.env.AWP_BILD_HEUTE ? new Date(process.env.AWP_BILD_HEUTE + "T12:00:00") : null;
if (GESTELLT && isNaN(GESTELLT)) throw new Error("AWP_BILD_HEUTE ungültig");
const VERSATZ = GESTELLT ? GESTELLT.getTime() - Date.now() : 0;
const heute = new Date(Date.now() + VERSATZ); heute.setHours(0, 0, 0, 0);
const iso = (t) => { const d = new Date(heute); d.setDate(d.getDate() + t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const liste = [
  // Kündigung möglich bis in 5 Tagen -> rot
  { id: 'bild_1', name: 'Streaming-Abo', kosten: 17.99, waehrung: 'EUR', turnus: 'Monatlich', kategorie: 'Streaming', naechsteZahlung: iso(35), kuendigungsfristTage: 30, kuendigungsfristEinheit: 'tage', kuendigungsfristAnzahl: 30 },
  // Kündigung möglich bis in 50 Tagen -> grün
  { id: 'bild_2', name: 'Haftpflichtversicherung', kosten: 84.0, waehrung: 'EUR', turnus: 'Jährlich', kategorie: 'Versicherung', naechsteZahlung: iso(140), kuendigungsfristTage: 90, kuendigungsfristEinheit: 'tage', kuendigungsfristAnzahl: 90 },
  // gekündigt, Vertragsende am Tag vor der nächsten Zahlung (Liste nach Zahlungsdatum: rot, grün, grau)
  { id: 'bild_3', name: 'Musik-Abo', kosten: 99.0, waehrung: 'EUR', turnus: 'Jährlich', kategorie: 'Musik', naechsteZahlung: iso(170), kuendigungsfristTage: 30, kuendigungsfristEinheit: 'tage', kuendigungsfristAnzahl: 30, gekuendigt: true, gekuendigtZum: iso(169) }
];

const CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'awp-appbild-'));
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
};
const send = (method, params = {}, sessionId) => new Promise((a, b) => { const id = ++n; pend.set(id, [a, b]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const warte = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const c = (m, p) => send(m, p, sessionId);
  const ev = async (x) => { const r = await c('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  await c('Page.enable'); await c('Runtime.enable');
  if (VERSATZ) await c('Page.addScriptToEvaluateOnNewDocument', { source: `(()=>{const V=${VERSATZ};const D=Date;class G extends D{constructor(...a){if(a.length===0)super(D.now()+V);else super(...a)}static now(){return D.now()+V}}window.Date=G})()` });
  const BREITE = Number(process.env.BREITE || 740);
  await c('Emulation.setDeviceMetricsOverride', { width: BREITE, height: 1400, deviceScaleFactor: 1, mobile: false });
  await c('Emulation.setScrollbarsHidden', { hidden: true });
  await c('Emulation.setLocaleOverride', { locale: 'de-DE' });
  await c('Emulation.setUserAgentOverride', { userAgent: (await send('Browser.getVersion')).userAgent.replace('Headless', ''), acceptLanguage: 'de-DE,de' });
  const lade = async () => {
    await c('Page.navigate', { url: 'http://localhost:4173/' });
    for (let i = 0; i < 100; i++) { await warte(100); if (await ev(`document.readyState==='complete'&&!!window.api&&document.querySelectorAll('#stats-grid .stat-tile').length===4`)) break; }
    await ev('document.fonts.ready.then(()=>1)');
  };
  await lade();
  await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(liste)}).then(()=>1)`);
  await lade();
  await warte(500);
  await ev(`document.querySelector('.faelligkeit-toast-close-btn')?.click()`);
  await warte(400);
  const info = await ev(`(()=>{const k=[...document.querySelectorAll('.abo-karte')];return {n:k.length,
    rects:k.map(e=>{const r=e.getBoundingClientRect();return {x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:r.height}}),
    namen:k.map(e=>e.querySelector('.abo-name,h3')?.textContent.trim()),
    klassen:k.map(e=>e.className),text:document.body.innerText}})()`);
  if (info.n !== 3) throw new Error('Karten: ' + info.n);
  const marken = [...new Set(info.text.match(MARKEN) || [])];
  if (marken.length) throw new Error('Marken im Bild: ' + marken.join(', '));
  // Ausschnitt: linke Kante der Karten, volle Kartenbreite, ab Oberkante der ersten Karte.
  const r0 = info.rects[0], r2 = info.rects[2];
  const clipW = r0.w, clipH = clipW * H / B;
  const unten = r2.y + r2.h;
  console.log('Karten', info.namen, 'Breite', clipW, 'Ausschnitthöhe', Math.round(clipH), 'Karten bis', Math.round(unten - r0.y));
  if (unten - r0.y > clipH + 1) throw new Error(`Drei Karten passen nicht in den Ausschnitt (${Math.round(unten - r0.y)} > ${Math.round(clipH)}). Mit größerer BREITE erneut aufrufen.`);
  // Senkrecht so legen, dass alle drei Karten ganz drin sind und der Rest gleichmäßig verteilt ist.
  const y = r0.y - Math.max(0, (clipH - (unten - r0.y)) / 2);
  const { data } = await c('Page.captureScreenshot', { format: 'jpeg', quality: 90, captureBeyondViewport: true, clip: { x: r0.x, y, width: clipW, height: clipH, scale: B / clipW } });
  const buf = Buffer.from(data, 'base64');
  // Größe aus dem JPEG lesen
  let i = 2, w = 0, h = 0;
  while (i < buf.length) { if (buf[i + 1] >= 0xC0 && buf[i + 1] <= 0xC2) { h = buf.readUInt16BE(i + 5); w = buf.readUInt16BE(i + 7); break; } i += 2 + buf.readUInt16BE(i + 2); }
  if (w !== B || h !== H) throw new Error(`Größe ${w}x${h} statt ${B}x${H}`);
  fs.writeFileSync(ZIEL, buf);
  console.log('gespeichert', ZIEL, `${w}x${h}`, Math.round(buf.length / 1024) + ' KB', 'JS-Fehler:', fehler.length);
} finally {
  await send('Browser.close').catch(() => {});
  ch.kill();
}
