// App Store Connect: Store-Bilder 2.1.0 (iPhone 6.9" und iPad 13") hochladen. Reicht NICHTS ein.
// Fasst nur Screenshots der iOS-Version 2.1.0 in PREPARE_FOR_SUBMISSION an: keine Texte, Builds, Preise, In-App-Käufe, TestFlight, andere Versionen.
// Schlüssel nur über Umgebungsvariablen APP_STORE_CONNECT_KEY_ID / _ISSUER_ID / _KEY_PATH (Datei bleibt außerhalb des Projekts).
// Aufruf:
//   node tools/apple-store-bilder.mjs lesen  <zustand.json>   -> nur lesen, Vorbedingungen prüfen, Zustand (Namen, Reihenfolge, Prüfsummen) sichern
//   node tools/apple-store-bilder.mjs dateien                 -> nur lokale Dateien prüfen (75, Maße, kein Alpha)
//   node tools/apple-store-bilder.mjs satz <sprache> <iphone|ipad>  -> einen Satz ersetzen (alte löschen, neue hochladen, COMPLETE abwarten, Reihenfolge)
//   node tools/apple-store-bilder.mjs pruefen                 -> alles zurücklesen und mit den Dateien vergleichen
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const APP = '6824655836';
const VERSION = '2.1.0';
const QUELLE = 'G:/AboWarnerMobile/store-screenshots/2.1.0/apple';
const SPRACHEN = ['de-DE', 'en-US', 'es-ES', 'fr-FR', 'pt-BR'];
const GERAETE = {
  iphone: { typ: 'APP_IPHONE_67', ordner: 'iphone-6.9_1320x2868', w: 1320, h: 2868, n: 8 },
  ipad: { typ: 'APP_IPAD_PRO_3GEN_129', ordner: 'ipad-13_2064x2752', w: 2064, h: 2752, n: 7 },
};
const { APP_STORE_CONNECT_KEY_ID: KID, APP_STORE_CONNECT_ISSUER_ID: ISS, APP_STORE_CONNECT_KEY_PATH: KP } = process.env;
if (!KID || !ISS || !KP || !fs.existsSync(KP)) { console.error('Umgebungsvariablen für den Apple-Schlüssel fehlen'); process.exit(2); }

const b64 = (x) => Buffer.from(x).toString('base64url');
let T = '', tAb = 0;
function token() {
  const jetzt = Math.floor(Date.now() / 1000);
  if (T && jetzt < tAb + 600) return T;
  const kopf = b64(JSON.stringify({ alg: 'ES256', kid: KID, typ: 'JWT' }));
  const inhalt = b64(JSON.stringify({ iss: ISS, iat: jetzt, exp: jetzt + 1200, aud: 'appstoreconnect-v1' }));
  const sig = crypto.sign('sha256', Buffer.from(`${kopf}.${inhalt}`), { key: fs.readFileSync(KP), dsaEncoding: 'ieee-p1363' }).toString('base64url');
  T = `${kopf}.${inhalt}.${sig}`; tAb = jetzt; return T;
}
const warte = (ms) => new Promise((r) => setTimeout(r, ms));

// Eine API-Anfrage; bei Netzfehler oder 5xx/429 höchstens zweimal wiederholen
async function api(methode, url, body) {
  for (let versuch = 0; ; versuch++) {
    let r, text;
    try {
      r = await fetch(url.startsWith('http') ? url : 'https://api.appstoreconnect.apple.com' + url, { method: methode, headers: { authorization: 'Bearer ' + token(), ...(body ? { 'content-type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
      text = await r.text();
    } catch (e) { if (versuch < 2) { console.log(`  Netzfehler (${e.message}), Wiederholung ${versuch + 1}/2`); await warte(3000); continue; } throw e; }
    if (r.ok) return text ? JSON.parse(text) : {};
    if ((r.status >= 500 || r.status === 429) && versuch < 2) { console.log(`  ${methode} ${r.status}, Wiederholung ${versuch + 1}/2`); await warte(5000); continue; }
    throw new Error(`${methode} ${url.replace(/^https:\/\/api\.appstoreconnect\.apple\.com/, '')} -> ${r.status} ${text.slice(0, 500)}`);
  }
}

async function version() {
  const v = (await api('GET', `/v1/apps/${APP}/appStoreVersions?filter[versionString]=${VERSION}&filter[platform]=IOS&limit=5`)).data;
  if (v.length !== 1) throw new Error(`iOS-Version ${VERSION}: ${v.length} Treffer`);
  return v[0];
}
async function saetze(ver) {
  const loks = (await api('GET', `/v1/appStoreVersions/${ver.id}/appStoreVersionLocalizations?limit=50`)).data;
  const z = {};
  for (const l of loks) {
    z[l.attributes.locale] = { lokId: l.id, saetze: {} };
    for (const s of (await api('GET', `/v1/appStoreVersionLocalizations/${l.id}/appScreenshotSets?limit=50`)).data) {
      const bilder = (await api('GET', `/v1/appScreenshotSets/${s.id}/appScreenshots?limit=50`)).data;
      z[l.attributes.locale].saetze[s.attributes.screenshotDisplayType] = {
        id: s.id,
        bilder: bilder.map((b) => ({ id: b.id, name: b.attributes.fileName, md5: b.attributes.sourceFileChecksum, groesse: b.attributes.fileSize, w: b.attributes.imageAsset?.width, h: b.attributes.imageAsset?.height, zustand: b.attributes.assetDeliveryState?.state })),
      };
    }
  }
  return z;
}

function dateien(sprache, geraet) {
  const g = GERAETE[geraet];
  const dir = path.join(QUELLE, sprache, g.ordner);
  return fs.readdirSync(dir).filter((f) => /^\d\d_.*\.png$/.test(f)).sort().map((f) => {
    const b = fs.readFileSync(path.join(dir, f));
    return { name: f, pfad: path.join(dir, f), daten: b, md5: crypto.createHash('md5').update(b).digest('hex') };
  });
}
// PNG-Kopf lesen: Maße, Farbtyp (2 = RGB ohne Alpha), kein tRNS-Block
function pngPruefung(b) {
  if (b.toString('latin1', 1, 4) !== 'PNG') return 'kein PNG';
  const w = b.readUInt32BE(16), h = b.readUInt32BE(20), farbtyp = b[25];
  let pos = 8, trns = false;
  while (pos < b.length) { const len = b.readUInt32BE(pos); const typ = b.toString('latin1', pos + 4, pos + 8); if (typ === 'tRNS') trns = true; if (typ === 'IDAT') break; pos += 12 + len; }
  return { w, h, alpha: farbtyp === 4 || farbtyp === 6 || trns, farbtyp };
}
function pruefeDateien() {
  let n = 0; const fehler = [];
  for (const s of SPRACHEN) for (const [k, g] of Object.entries(GERAETE)) {
    const d = dateien(s, k);
    if (d.length !== g.n) fehler.push(`${s} ${k}: ${d.length} Dateien, erwartet ${g.n}`);
    for (const f of d) { n++; const p = pngPruefung(f.daten); if (typeof p === 'string' || p.w !== g.w || p.h !== g.h || p.alpha) fehler.push(`${s} ${k} ${f.name}: ${JSON.stringify(p)}`); }
  }
  return { n, fehler };
}

function vorbedingung(ver, z) {
  const f = [];
  const zustand = ver.attributes.appVersionState || ver.attributes.appStoreState;
  if (ver.attributes.appStoreState !== 'PREPARE_FOR_SUBMISSION') f.push(`Status ${ver.attributes.appStoreState} / ${ver.attributes.appVersionState}`);
  const ist = Object.keys(z).sort().join(','), soll = [...SPRACHEN].sort().join(',');
  if (ist !== soll) f.push(`Sprachen ${ist}, erwartet ${soll}`);
  for (const s of SPRACHEN) {
    if (!z[s]) continue;
    const typen = Object.keys(z[s].saetze).sort().join(',');
    if (typen !== 'APP_IPAD_PRO_3GEN_129,APP_IPHONE_67') f.push(`${s}: Sätze ${typen}`);
    for (const g of Object.values(GERAETE)) { const st = z[s].saetze[g.typ]; if (st && st.bilder.length !== g.n) f.push(`${s} ${g.typ}: ${st.bilder.length} Bilder, erwartet ${g.n}`); }
  }
  return { zustand, fehler: f };
}

function zeige(z) {
  for (const s of Object.keys(z)) for (const [typ, st] of Object.entries(z[s].saetze)) {
    console.log(`  ${s} ${typ}: ${st.bilder.length} Bilder`);
    st.bilder.forEach((b, i) => console.log(`    ${String(i + 1).padStart(2, '0')} ${b.name} ${b.w}x${b.h} ${b.zustand} md5 ${b.md5 || '-'}`));
  }
}

// Einen Satz ersetzen
async function ersetzeSatz(sprache, geraet) {
  const g = GERAETE[geraet];
  const neu = dateien(sprache, geraet);
  if (neu.length !== g.n) throw new Error(`${sprache} ${geraet}: ${neu.length} Dateien`);
  const ver = await version();
  if (ver.attributes.appStoreState !== 'PREPARE_FOR_SUBMISSION') throw new Error(`Version nicht in PREPARE_FOR_SUBMISSION: ${ver.attributes.appStoreState}`);
  const z = await saetze(ver);
  const satz = z[sprache]?.saetze[g.typ];
  if (!satz) throw new Error(`${sprache} ${g.typ}: Satz nicht gefunden`);
  // Alte Bilder löschen (ein Satz fasst höchstens 10 Bilder, alt + neu passt nicht zusammen hinein)
  for (const b of satz.bilder) await api('DELETE', `/v1/appScreenshots/${b.id}`);
  console.log(`  ${satz.bilder.length} alte Bilder gelöscht`);
  const ids = [];
  for (const d of neu) {
    let id = null;
    for (let versuch = 0; versuch <= 2 && !id; versuch++) {
      if (versuch) console.log(`  ${d.name}: Wiederholung ${versuch}/2`);
      const anlage = (await api('POST', '/v1/appScreenshots', { data: { type: 'appScreenshots', attributes: { fileName: d.name, fileSize: d.daten.length }, relationships: { appScreenshotSet: { data: { type: 'appScreenshotSets', id: satz.id } } } } })).data;
      try {
        for (const op of anlage.attributes.uploadOperations) {
          const teil = d.daten.subarray(op.offset, op.offset + op.length);
          const kopf = Object.fromEntries((op.requestHeaders || []).map((h) => [h.name, h.value]));
          let ok = false;
          for (let w = 0; w <= 2 && !ok; w++) { try { const r = await fetch(op.url, { method: op.method, headers: kopf, body: teil }); ok = r.ok; if (!ok) console.log(`  Teil-Upload ${r.status}`); } catch (e) { console.log(`  Teil-Upload Netzfehler ${e.message}`); } }
          if (!ok) throw new Error('Teil-Upload fehlgeschlagen');
        }
        await api('PATCH', `/v1/appScreenshots/${anlage.id}`, { data: { type: 'appScreenshots', id: anlage.id, attributes: { uploaded: true, sourceFileChecksum: d.md5 } } });
        // Auf COMPLETE warten (höchstens ~3 Minuten)
        let st = '';
        for (let i = 0; i < 90; i++) {
          const a = (await api('GET', `/v1/appScreenshots/${anlage.id}`)).data.attributes;
          st = a.assetDeliveryState?.state;
          if (st === 'COMPLETE') break;
          if (st === 'FAILED') { console.log(`  ${d.name}: FAILED ${JSON.stringify(a.assetDeliveryState?.errors || [])}`); break; }
          await warte(2000);
        }
        if (st !== 'COMPLETE') throw new Error(`Zustand ${st}`);
        id = anlage.id;
      } catch (e) {
        console.log(`  ${d.name}: ${e.message}; Eintrag wird gelöscht`);
        try { await api('DELETE', `/v1/appScreenshots/${anlage.id}`); } catch (e2) { console.log(`  Löschen fehlgeschlagen: ${e2.message}`); }
      }
    }
    if (!id) throw new Error(`${sprache} ${geraet} ${d.name}: nach 2 Wiederholungen nicht COMPLETE; Satz enthält jetzt ${ids.length} neue Bilder`);
    ids.push(id);
    console.log(`  ${d.name} COMPLETE`);
  }
  await api('PATCH', `/v1/appScreenshotSets/${satz.id}/relationships/appScreenshots`, { data: ids.map((id) => ({ type: 'appScreenshots', id })) });
  console.log('  Reihenfolge gesetzt');
  return pruefeSatz(sprache, geraet);
}

async function pruefeSatz(sprache, geraet, z) {
  const g = GERAETE[geraet];
  if (!z) z = await saetze(await version());
  const st = z[sprache]?.saetze[g.typ];
  const soll = dateien(sprache, geraet);
  const fehler = [];
  if (!st) fehler.push('Satz fehlt');
  else {
    if (st.bilder.length !== soll.length) fehler.push(`${st.bilder.length} Bilder, erwartet ${soll.length}`);
    soll.forEach((d, i) => {
      const b = st.bilder[i];
      if (!b) return;
      if (b.name !== d.name) fehler.push(`Platz ${i + 1}: ${b.name}, erwartet ${d.name}`);
      if (b.md5 !== d.md5) fehler.push(`Platz ${i + 1}: Prüfsumme ${b.md5} ≠ ${d.md5}`);
      if (b.zustand !== 'COMPLETE') fehler.push(`Platz ${i + 1}: ${b.zustand}`);
      if (b.w !== g.w || b.h !== g.h) fehler.push(`Platz ${i + 1}: ${b.w}x${b.h}`);
    });
  }
  console.log(`${sprache} ${g.typ}: ${fehler.length ? 'FEHLER ' + fehler.join('; ') : `${soll.length} Bilder COMPLETE, Reihenfolge und MD5 gleich den Dateien`}`);
  return fehler;
}

const modus = process.argv[2];
try {
  if (modus === 'dateien') {
    const { n, fehler } = pruefeDateien();
    console.log(`${n} Dateien; ${fehler.length ? 'FEHLER:\n  ' + fehler.join('\n  ') : 'alle PNG, Maße richtig, kein Alpha'}`);
    if (fehler.length || n !== 75) process.exit(1);
  } else if (modus === 'lesen') {
    const ver = await version();
    console.log(`Version ${ver.attributes.versionString} (${ver.attributes.platform}) appStoreState ${ver.attributes.appStoreState} appVersionState ${ver.attributes.appVersionState}`);
    const z = await saetze(ver);
    zeige(z);
    const vb = vorbedingung(ver, z);
    if (process.argv[3]) { fs.writeFileSync(process.argv[3], JSON.stringify({ gelesen: new Date().toISOString(), version: { id: ver.id, ...ver.attributes }, sprachen: z }, null, 1)); console.log('Zustand gesichert.'); }
    console.log(vb.fehler.length ? 'ABWEICHUNG:\n  ' + vb.fehler.join('\n  ') : 'Vorbedingung erfüllt: PREPARE_FOR_SUBMISSION, 5 Sprachen, je APP_IPHONE_67 (8) und APP_IPAD_PRO_3GEN_129 (7)');
    if (vb.fehler.length) process.exit(1);
  } else if (modus === 'satz') {
    const [sprache, geraet] = process.argv.slice(3);
    if (!SPRACHEN.includes(sprache) || !GERAETE[geraet]) throw new Error('Aufruf: satz <sprache> <iphone|ipad>');
    console.log(`${sprache} ${GERAETE[geraet].typ}:`);
    const f = await ersetzeSatz(sprache, geraet);
    if (f.length) process.exit(1);
  } else if (modus === 'pruefen') {
    const ver = await version();
    console.log(`Version ${ver.attributes.versionString} appStoreState ${ver.attributes.appStoreState}`);
    const z = await saetze(ver);
    let fehler = 0, n = 0;
    for (const s of SPRACHEN) for (const k of Object.keys(GERAETE)) { fehler += (await pruefeSatz(s, k, z)).length; n += z[s]?.saetze[GERAETE[k].typ]?.bilder.length || 0; }
    const andere = Object.entries(z).flatMap(([s, l]) => Object.keys(l.saetze).filter((t) => !Object.values(GERAETE).some((g) => g.typ === t)).map((t) => `${s} ${t}`));
    console.log(`Bilder gesamt: ${n}; andere Sätze: ${andere.join(', ') || 'keine'}; ${fehler ? fehler + ' Abweichungen' : 'alles gleich den Dateien'}`);
    if (process.argv[3] && fs.existsSync(process.argv[3])) {
      const alt = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
      const alteIds = new Set(Object.values(alt.sprachen).flatMap((l) => Object.values(l.saetze).flatMap((st) => st.bilder.map((b) => b.id))));
      const uebrig = Object.values(z).flatMap((l) => Object.values(l.saetze).flatMap((st) => st.bilder.map((b) => b.id))).filter((id) => alteIds.has(id));
      console.log(`Alte Bilder (IDs aus dem gesicherten Zustand) noch vorhanden: ${uebrig.length}`);
      if (uebrig.length) fehler++;
    }
    if (fehler) process.exit(1);
  } else console.log('Modus: lesen <datei> | dateien | satz <sprache> <iphone|ipad> | pruefen [datei]');
} catch (e) {
  console.error('FEHLER:', e.message);
  process.exit(1);
}
