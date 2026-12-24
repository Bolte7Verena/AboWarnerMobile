// Google-Play-Vorstellungsgrafik 1024 × 500 (24-Bit-PNG ohne Alpha), 5 Sprachen.
// Aufbau wie die bisherige Grafik: Verlauf und Schein aus der alten Grafik gemessen, Titel Poppins Bold,
// Unterzeile Inter Light, AWP-Logo aus src/app-icon.png rund freigestellt (ohne Kasten, ohne Rand).
// Logo und Textblock gemeinsam mittig, Unterzeile mit deutlichem Abstand zum Namen.
// Aufruf: node tools/store-bilder/vorstellungsgrafik.mjs <ziel-ordner> [sprachen]
//   z. B. node tools/store-bilder/vorstellungsgrafik.mjs store-screenshots/2.1.0
// Schreibt <ziel>/google/<sprache>/vorstellungsgrafik_1024x500/01_vorstellungsgrafik.png
// Schriften: tools/store-bilder/schriften (SIL Open Font License, siehe OFL-*.txt).
import { spawn } from 'child_process';
import { raeumeProfilAuf } from '../testprofil.mjs';
import fs from 'fs';
import os from 'os';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath, pathToFileURL } from 'url';

const HIER = path.dirname(fileURLToPath(import.meta.url));
const WURZEL = path.resolve(HIER, '../..');
const ZIEL = process.argv[2];
if (!ZIEL) throw new Error('Aufruf: node tools/store-bilder/vorstellungsgrafik.mjs <ziel-ordner> [sprachen]');
const nur = (process.argv[3] || 'de,en,es,fr,pt').split(',');

const TEXTE = {
  de: ['de-DE', 'Alle Abos & Verträge im Blick.'],
  en: ['en-US', 'All subscriptions & contracts at a glance.'],
  es: ['es-ES', 'Suscripciones y contratos a la vista.'],
  fr: ['fr-FR', 'Abonnements et contrats bien en vue.'],
  pt: ['pt-BR', 'Assinaturas e contratos sob controle.']
};

// Gemessen an der bisherigen Grafik (rechte Spalte, alle 5 Sprachen gleich): senkrechter Verlauf.
const VERLAUF = '#121325 0,#131426 .04,#131426 .08,#161429 .12,#161429 .16,#171429 .2,#18152a .24,#19132b .28,#1b142c .32,#1b142c .36,#1d152d .4,#1e142d .44,#1e142f .48,#211430 .52,#211430 .56,#231433 .6,#241431 .64,#251434 .68,#251434 .72,#271334 .76,#281436 .8,#291435 .84,#2a1438 .88,#2c1438 .92,#2c1438 .96,#2d1539 1';
const M = {
  breite: 1024, hoehe: 500,
  logo: 264,            // Durchmesser des runden Logos
  luecke: 44,           // Logo → Text
  titel: { schrift: '700 65.5px AWPTitel', abstand: -1, farbe: '#efeefe', text: 'Abo-Warner Pro' },
  unter: { schrift: '300 29.3px AWPUnter', abstand: 1.8, farbe: '#b1b1d1' },
  zeile: 54,            // Grundlinie Titel → Grundlinie Unterzeile (bisher 28)
  schein: { dx: 110, sigma: 72, farbe: [20, 19, 37] }, // Schein rechts neben dem Logo wie bisher
  kreis: 470,           // Schnittradius im 1024er-Logo (Rand liegt bei 476–480)
  rand: 56              // Mindestrand rundum
};

function seite(text) {
  const u = (p) => pathToFileURL(path.join(WURZEL, p)).href;
  return `<!doctype html><html><body style="margin:0;background:#000"><canvas id="c" width="${M.breite}" height="${M.hoehe}" style="display:block"></canvas><script>
(async () => {
  const M = ${JSON.stringify(M)}, TEXT = ${JSON.stringify(text)};
  const lade = async (n, f, w) => { const ff = new FontFace(n, 'url(' + f + ')', { weight: w }); await ff.load(); document.fonts.add(ff); };
  await lade('AWPTitel', ${JSON.stringify(u('tools/store-bilder/schriften/Poppins-Bold.ttf'))}, '700');
  await lade('AWPUnter', ${JSON.stringify(u('tools/store-bilder/schriften/Inter-variabel.ttf'))}, '100 900');
  const logo = new Image(); logo.src = ${JSON.stringify(u('src/app-icon.png'))}; await logo.decode();
  const g = document.getElementById('c').getContext('2d');
  // Maße
  g.font = M.titel.schrift; g.letterSpacing = M.titel.abstand + 'px';
  const mt = g.measureText(M.titel.text);
  g.font = M.unter.schrift; g.letterSpacing = M.unter.abstand + 'px';
  const mu = g.measureText(TEXT), mg = g.measureText('Hgjpç');
  const bt = mt.actualBoundingBoxLeft + mt.actualBoundingBoxRight, bu = mu.actualBoundingBoxLeft + mu.actualBoundingBoxRight;
  const textB = Math.max(bt, bu), gruppe = M.logo + M.luecke + textB;
  const x0 = Math.round((M.breite - gruppe) / 2), mitteY = M.hoehe / 2;
  const blockH = mt.actualBoundingBoxAscent + M.zeile + mg.actualBoundingBoxDescent;
  const tY = Math.round(mitteY - blockH / 2 + mt.actualBoundingBoxAscent), uY = tY + M.zeile;
  const tx = x0 + M.logo + M.luecke;
  const lx = x0, ly = Math.round(mitteY - M.logo / 2), lmx = lx + M.logo / 2;
  // Hintergrund
  const v = g.createLinearGradient(0, 0, 0, M.hoehe);
  for (const s of ${JSON.stringify(VERLAUF)}.split(',')) { const [f, p] = s.split(' '); v.addColorStop(+p, f); }
  g.fillStyle = v; g.fillRect(0, 0, M.breite, M.hoehe);
  // Schein (addiert, gaussförmig)
  const sx = lmx + M.schein.dx, r = M.schein.sigma * 3.5, sg = g.createRadialGradient(sx, mitteY, 0, sx, mitteY, r);
  for (let i = 0; i <= 20; i++) { const d = r * i / 20, a = Math.exp(-d * d / (2 * M.schein.sigma ** 2)); sg.addColorStop(i / 20, 'rgba(' + M.schein.farbe.join(',') + ',' + a.toFixed(4) + ')'); }
  g.globalCompositeOperation = 'lighter'; g.fillStyle = sg; g.fillRect(0, 0, M.breite, M.hoehe); g.globalCompositeOperation = 'source-over';
  // Logo rund freistellen: Ausschnitt innerhalb des Randes, Maske mit geglättetem Kreis
  const k = document.createElement('canvas'); k.width = k.height = M.logo * 2; const kg = k.getContext('2d');
  kg.imageSmoothingQuality = 'high';
  kg.drawImage(logo, 512 - M.kreis, 512 - M.kreis, M.kreis * 2, M.kreis * 2, 0, 0, k.width, k.height);
  kg.globalCompositeOperation = 'destination-in'; kg.beginPath(); kg.arc(M.logo, M.logo, M.logo, 0, Math.PI * 2); kg.fill();
  g.imageSmoothingQuality = 'high'; g.drawImage(k, lx, ly, M.logo, M.logo);
  // Texte (links bündig an der Tinte)
  g.font = M.titel.schrift; g.letterSpacing = M.titel.abstand + 'px'; g.fillStyle = M.titel.farbe;
  g.fillText(M.titel.text, tx + mt.actualBoundingBoxLeft, tY);
  g.font = M.unter.schrift; g.letterSpacing = M.unter.abstand + 'px'; g.fillStyle = M.unter.farbe;
  g.fillText(TEXT, tx + mu.actualBoundingBoxLeft, uY);
  const pruef = {
    links: lx, rechts: M.breite - (tx + textB), oben: Math.min(ly, tY - mt.actualBoundingBoxAscent), unten: M.hoehe - Math.max(ly + M.logo, uY + mu.actualBoundingBoxDescent),
    lueckeTitelUnter: (uY - mu.actualBoundingBoxAscent) - tY, titelB: Math.round(bt), unterB: Math.round(bu)
  };
  document.title = 'FERTIG ' + JSON.stringify(pruef);
})().catch((e) => { document.title = 'FEHLER ' + e; });
</script></body></html>`;
}

// PNG (RGBA aus Chrome) verlustfrei nach 24-Bit-RGB ohne Alpha.
const TAB = [...Array(256)].map((_, i) => { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b) => { let c = 0xFFFFFFFF; for (const x of b) c = TAB[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
function nachRGB(buf) {
  const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20), ct = buf[25];
  if (buf[24] !== 8 || (ct !== 2 && ct !== 6)) throw new Error('PNG-Typ ' + ct);
  const bpp = ct === 6 ? 4 : 3, idat = [];
  for (let p = 8; p < buf.length;) { const l = buf.readUInt32BE(p); if (buf.toString('latin1', p + 4, p + 8) === 'IDAT') idat.push(buf.subarray(p + 8, p + 8 + l)); p += 12 + l; }
  const raw = zlib.inflateSync(Buffer.concat(idat)), st = w * bpp, px = Buffer.alloc(st * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (st + 1)];
    for (let x = 0; x < st; x++) {
      const v = raw[y * (st + 1) + 1 + x], a = x >= bpp ? px[y * st + x - bpp] : 0, b = y ? px[(y - 1) * st + x] : 0, c = x >= bpp && y ? px[(y - 1) * st + x - bpp] : 0;
      let q = 0;
      if (f === 1) q = a; else if (f === 2) q = b; else if (f === 3) q = (a + b) >> 1;
      else if (f === 4) { const e = a + b - c, pa = Math.abs(e - a), pb = Math.abs(e - b), pc = Math.abs(e - c); q = pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      px[y * st + x] = (v + q) & 255;
    }
  }
  const s3 = w * 3, out = Buffer.alloc((s3 + 1) * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (bpp === 4 && px[y * st + x * 4 + 3] !== 255) throw new Error('halbtransparentes Pixel bei ' + x + ',' + y);
      for (let k = 0; k < 3; k++) out[y * (s3 + 1) + 1 + x * 3 + k] = px[y * st + x * bpp + k];
    }
  }
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 2;
  return Buffer.concat([buf.subarray(0, 8), chunk('IHDR', ih), chunk('sRGB', Buffer.from([0])), chunk('IDAT', zlib.deflateSync(out, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'awp-vg-'));
const ch = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', '--allow-file-access-from-files', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
raeumeProfilAuf(prof, ch);
const wsurl = await new Promise((r) => { let b = ''; ch.stderr.on('data', (d) => { b += d; const m = /ws:\/\/\S+/.exec(b); if (m) r(m[0]); }); });
const ws = new WebSocket(wsurl); await new Promise((r) => { ws.onopen = r; });
let n = 0; const pend = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { const [a, b] = pend.get(m.id); pend.delete(m.id); m.error ? b(new Error(JSON.stringify(m.error))) : a(m.result); } };
const send = (method, params = {}, sessionId) => new Promise((a, b) => { const id = ++n; pend.set(id, [a, b]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
const c = (m, p) => send(m, p, sessionId);
await c('Page.enable');
await c('Emulation.setDeviceMetricsOverride', { width: M.breite, height: M.hoehe, deviceScaleFactor: 1, mobile: false });

let fehler = 0;
try {
  for (const s of nur) {
    const [ordner, text] = TEXTE[s];
    const html = path.join(prof, 'vg-' + s + '.html');
    fs.writeFileSync(html, seite(text));
    await c('Page.navigate', { url: pathToFileURL(html).href });
    let titel = '';
    for (let i = 0; i < 100 && !/^(FERTIG|FEHLER)/.test(titel); i++) { await new Promise((r) => setTimeout(r, 100)); titel = (await c('Runtime.evaluate', { expression: 'document.title', returnByValue: true })).result.value || ''; }
    if (!titel.startsWith('FERTIG')) throw new Error(s + ': ' + (titel || 'keine Antwort'));
    const p = JSON.parse(titel.slice(7));
    const { data } = await c('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: M.breite, height: M.hoehe, scale: 1 } });
    const png = nachRGB(Buffer.from(data, 'base64'));
    const w = png.readUInt32BE(16), h = png.readUInt32BE(20);
    const ok = w === 1024 && h === 500 && png[25] === 2 && p.links >= M.rand && p.rechts >= M.rand && p.oben >= M.rand && p.unten >= M.rand && p.lueckeTitelUnter >= 20;
    if (!ok) fehler++;
    const ziel = path.join(ZIEL, 'google', ordner, 'vorstellungsgrafik_1024x500', '01_vorstellungsgrafik.png');
    fs.mkdirSync(path.dirname(ziel), { recursive: true });
    fs.writeFileSync(ziel, png);
    console.log((ok ? 'ok    ' : 'FEHLER') + ` ${ordner} ${w}×${h} Farbtyp ${png[25]} Rand l/r/o/u ${Math.round(p.links)}/${Math.round(p.rechts)}/${Math.round(p.oben)}/${Math.round(p.unten)} Lücke Titel→Unterzeile ${Math.round(p.lueckeTitelUnter)} px (Breite Titel ${p.titelB}, Unterzeile ${p.unterB})`);
  }
} finally {
  ws.close(); ch.kill();
  try { fs.rmSync(prof, { recursive: true, force: true }); } catch { /* Chrome gibt den Ordner manchmal verzögert frei */ }
}
if (fehler) { console.log(fehler + ' Fehler'); process.exitCode = 1; }
