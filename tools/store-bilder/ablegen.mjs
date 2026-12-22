// Sortiert einen Lauf von lauf.mjs in die Store-Ablage:
//   <ziel>/apple/<sprache>/<gerät>/NN_motiv.png   und   <ziel>/google/<sprache>/<gerät>/NN_motiv.png
// Reihenfolge = Store-Reihenfolge (Apple per API gelesen, Google aus den hochgeladenen Sätzen).
// Google-Tablets (7 und 10 Zoll, nur de-DE wie bisher): iPad-13-Bild ohne Statusleiste (oben 64 px), 2064×2688.
// Vorstellungsgrafik: nicht hier, sondern mit tools/store-bilder/vorstellungsgrafik.mjs (seit 22.12.2026).
// Aufruf: node tools/store-bilder/ablegen.mjs <lauf-ordner> <ziel-ordner>
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

const [LAUF, ZIEL] = process.argv.slice(2);
const SPR = { de: 'de-DE', en: 'en-US', es: 'es-ES', fr: 'fr-FR', pt: 'pt-BR' };
const TELEFON = ['01_uebersicht', '02_abo-liste', 'kategoriefilter', '03_abo-anlegen', '04_erinnerung', '05_kuendigungsschreiben-1', '06_kuendigungsschreiben-2', '07_foto-einlesen'];
const IPAD = ['01_uebersicht', '02_abo-liste', 'kategoriefilter', '03_abo-anlegen', '04_erinnerung', '05_kuendigungsschreiben', '06_foto-einlesen'];
const TABLET = ['01_uebersicht', '02_abo-liste', '03_abo-anlegen', '04_erinnerung', '05_kuendigungsschreiben', '06_foto-einlesen'];
const motiv = (f) => f.replace(/^\d\d_/, '');
const nn = (i) => String(i + 1).padStart(2, '0');

// PNG (8 Bit RGB) lesen und oben abschneiden
const TAB = [...Array(256)].map((_, i) => { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b) => { let c = 0xFFFFFFFF; for (const x of b) c = TAB[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
function obenAbschneiden(buf, px) {
  const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  if (buf[24] !== 8 || buf[25] !== 2 || buf[28] !== 0) throw new Error('nur 8-Bit-RGB');
  const idat = [];
  for (let p = 8; p < buf.length;) { const l = buf.readUInt32BE(p); if (buf.toString('latin1', p + 4, p + 8) === 'IDAT') idat.push(buf.subarray(p + 8, p + 8 + l)); p += 12 + l; }
  const raw = zlib.inflateSync(Buffer.concat(idat)), st = w * 3, bild = Buffer.alloc(st * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (st + 1)];
    for (let x = 0; x < st; x++) {
      const v = raw[y * (st + 1) + 1 + x], a = x >= 3 ? bild[y * st + x - 3] : 0, b = y ? bild[(y - 1) * st + x] : 0, c = x >= 3 && y ? bild[(y - 1) * st + x - 3] : 0;
      let q = 0;
      if (f === 1) q = a; else if (f === 2) q = b; else if (f === 3) q = (a + b) >> 1;
      else if (f === 4) { const e = a + b - c, pa = Math.abs(e - a), pb = Math.abs(e - b), pc = Math.abs(e - c); q = pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      bild[y * st + x] = (v + q) & 255;
    }
  }
  const nh = h - px, out = Buffer.alloc((st + 1) * nh);
  for (let y = 0; y < nh; y++) { out[y * (st + 1)] = 0; bild.copy(out, y * (st + 1) + 1, (y + px) * st, (y + px + 1) * st); }
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(nh, 4); ih[8] = 8; ih[9] = 2;
  return Buffer.concat([buf.subarray(0, 8), chunk('IHDR', ih), chunk('sRGB', Buffer.from([0])), chunk('IDAT', zlib.deflateSync(out, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const liste = [];
const lege = (ziel, daten) => { fs.mkdirSync(path.dirname(ziel), { recursive: true }); fs.writeFileSync(ziel, daten); liste.push(ziel); };
const satz = (quelle, reihe, ziel, umbau = (b) => b) => {
  reihe.forEach((m, i) => {
    const q = path.join(quelle, m + '.png');
    if (!fs.existsSync(q)) throw new Error('fehlt ' + q);
    lege(path.join(ziel, nn(i) + '_' + motiv(m) + '.png'), umbau(fs.readFileSync(q)));
  });
};
for (const [s, z] of Object.entries(SPR)) {
  satz(path.join(LAUF, 'apple', s, 'iphone_6.9_1320x2868'), TELEFON, path.join(ZIEL, 'apple', z, 'iphone-6.9_1320x2868'));
  satz(path.join(LAUF, 'apple', s, 'ipad_13_2064x2752'), IPAD, path.join(ZIEL, 'apple', z, 'ipad-13_2064x2752'));
  satz(path.join(LAUF, 'google-play', s), TELEFON, path.join(ZIEL, 'google', z, 'handy_1080x1920'));
  if (s === 'de') for (const t of ['tablet-7_2064x2688', 'tablet-10_2064x2688']) satz(path.join(LAUF, 'apple', s, 'ipad_13_2064x2752'), TABLET, path.join(ZIEL, 'google', z, t), (b) => obenAbschneiden(b, 64));
  // Vorstellungsgrafik nur anlegen, wenn sie fehlt: sie kommt seit 22.12.2026 aus vorstellungsgrafik.mjs und darf nicht überschrieben werden.
  const vg = path.join(ZIEL, 'google', z, 'vorstellungsgrafik_1024x500', '01_vorstellungsgrafik.png');
  if (!fs.existsSync(vg)) console.log('FEHLT: ' + vg + ' – mit node tools/store-bilder/vorstellungsgrafik.mjs ' + ZIEL + ' erstellen');
}
// Prüfung: Größe, Farbtyp (24 Bit ohne Alpha)
const SOLL = { 'iphone-6.9_1320x2868': [1320, 2868], 'ipad-13_2064x2752': [2064, 2752], handy_1080x1920: [1080, 1920], 'tablet-7_2064x2688': [2064, 2688], 'tablet-10_2064x2688': [2064, 2688], vorstellungsgrafik_1024x500: [1024, 500] };
let fehler = 0;
for (const f of liste) {
  const b = fs.readFileSync(f), w = b.readUInt32BE(16), h = b.readUInt32BE(20), [sw, sh] = SOLL[path.basename(path.dirname(f))];
  const ok = w === sw && h === sh && b[25] === 2 && b[24] === 8;
  if (!ok) fehler++;
  console.log((ok ? 'ok   ' : 'FEHLER ') + path.relative(ZIEL, f).replace(/\\/g, '/') + ` ${w}x${h} Farbtyp ${b[25]} ${Math.round(b.length / 1024)} KB`);
}
console.log(liste.length, 'Bilder,', fehler, 'Fehler');
