// Google Play: Store-Bilder (Handy-Screenshots + Vorstellungsgrafik) hochladen und Standardsprache setzen.
// Der Schlüssel liegt NICHT im Projekt: Pfad kommt aus der Umgebungsvariable GOOGLE_PLAY_JSON.
// Aufruf:
//   node tools/play-store-bilder.mjs lesen      -> nur lesen (Standardsprache, Store-Einträge, Bildanzahl)
//   node tools/play-store-bilder.mjs hochladen  -> ein Edit: Bilder ersetzen, defaultLanguage en-US, validate, commit
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const PAKET = 'com.abowarner.pro';
const BILDER = 'G:/AboWarnerMobile/store-screenshots';
// Ordner -> Store-Einträge
const ZUORDNUNG = {
  'de-DE': ['de-DE'],
  'en-US': ['en-US'],
  'es-ES': ['es-ES', 'es-419', 'es-US'],
  'fr-FR': ['fr-FR', 'fr-CA'],
  'pt-BR': ['pt-BR', 'pt-PT'],
};
const API = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${PAKET}`;
const UPLOAD = `https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/${PAKET}`;

const schluesselPfad = process.env.GOOGLE_PLAY_JSON;
if (!schluesselPfad || !fs.existsSync(schluesselPfad)) { console.error('GOOGLE_PLAY_JSON fehlt oder Datei nicht gefunden'); process.exit(2); }
const key = JSON.parse(fs.readFileSync(schluesselPfad, 'utf8'));

const b64 = (x) => Buffer.from(x).toString('base64url');
async function token() {
  const jetzt = Math.floor(Date.now() / 1000);
  const kopf = b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const inhalt = b64(JSON.stringify({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/androidpublisher', aud: key.token_uri, iat: jetzt, exp: jetzt + 3600 }));
  const sig = crypto.createSign('RSA-SHA256').update(`${kopf}.${inhalt}`).sign(key.private_key).toString('base64url');
  const r = await fetch(key.token_uri, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${kopf}.${inhalt}.${sig}` }) });
  const j = await r.json();
  if (!r.ok) throw new Error(`Token ${r.status}: ${j.error || ''} ${j.error_description || ''}`);
  return j.access_token;
}

let T;
async function rufe(methode, url, body, typ = 'application/json') {
  const r = await fetch(url, { method: methode, headers: { authorization: `Bearer ${T}`, ...(body !== undefined ? { 'content-type': typ } : {}) }, body: body === undefined ? undefined : (typ === 'application/json' ? JSON.stringify(body) : body) });
  const text = await r.text();
  if (!r.ok) { const e = new Error(`${methode} ${url.replace(API, '').replace(UPLOAD, '[upload]')} -> ${r.status} ${text.slice(0, 400)}`); e.status = r.status; throw e; }
  return text ? JSON.parse(text) : {};
}

async function zustand(edit) {
  const details = await rufe('GET', `${API}/edits/${edit}/details`);
  const listings = (await rufe('GET', `${API}/edits/${edit}/listings`)).listings || [];
  const zeilen = [];
  for (const l of listings) {
    const p = (await rufe('GET', `${API}/edits/${edit}/listings/${l.language}/phoneScreenshots`)).images || [];
    const f = (await rufe('GET', `${API}/edits/${edit}/listings/${l.language}/featureGraphic`)).images || [];
    const i = (await rufe('GET', `${API}/edits/${edit}/listings/${l.language}/icon`)).images || [];
    zeilen.push(`${l.language.padEnd(6)} Handy-Screenshots: ${p.length}  Vorstellungsgrafik: ${f.length ? 'ja' : 'nein'}  Icon: ${i.length ? 'ja ' + i[0].sha256.slice(0, 12) : 'nein'}`);
  }
  return { details, sprachen: listings.map((l) => l.language), zeilen };
}

const modus = process.argv[2];
T = await token();
const edit = (await rufe('POST', `${API}/edits`, {})).id;
try {
  if (modus === 'lesen') {
    const z = await zustand(edit);
    console.log('Standardsprache:', z.details.defaultLanguage);
    console.log('Store-Einträge:', z.sprachen.join(', '));
    console.log(z.zeilen.join('\n'));
    await rufe('DELETE', `${API}/edits/${edit}`);
    console.log('Edit verworfen (nur gelesen).');
  } else if (modus === 'hochladen') {
    const vorhanden = new Set(((await rufe('GET', `${API}/edits/${edit}/listings`)).listings || []).map((l) => l.language));
    const bearbeitet = [];
    for (const [ordner, ziele] of Object.entries(ZUORDNUNG)) {
      const dir = path.join(BILDER, ordner);
      const handy = fs.readdirSync(dir).filter((f) => f.endsWith('_google-handy.png')).sort();
      const grafik = fs.readdirSync(dir).filter((f) => f.startsWith('00_vorstellungsgrafik_1024x500') && f.endsWith('.png'));
      if (handy.length !== 8 || grafik.length !== 1) throw new Error(`${ordner}: ${handy.length} Handy-Bilder, ${grafik.length} Grafik (erwartet 8 und 1)`);
      for (const sprache of ziele) {
        if (!vorhanden.has(sprache)) { console.log(`${sprache}: kein Store-Eintrag, übersprungen`); continue; }
        await rufe('DELETE', `${API}/edits/${edit}/listings/${sprache}/phoneScreenshots`);
        for (const f of handy) await rufe('POST', `${UPLOAD}/edits/${edit}/listings/${sprache}/phoneScreenshots?uploadType=media`, fs.readFileSync(path.join(dir, f)), 'image/png');
        await rufe('DELETE', `${API}/edits/${edit}/listings/${sprache}/featureGraphic`);
        await rufe('POST', `${UPLOAD}/edits/${edit}/listings/${sprache}/featureGraphic?uploadType=media`, fs.readFileSync(path.join(dir, grafik[0])), 'image/png');
        bearbeitet.push(sprache);
        console.log(`${sprache}: 8 Handy-Bilder + Vorstellungsgrafik aus ${ordner}`);
      }
    }
    // Standardsprache nur, wenn en-US existiert und gerade Bilder bekommen hat
    if (bearbeitet.includes('en-US')) {
      // Die Standardsprache braucht ein eigenes High-Res-Icon: das vorhandene de-DE-Icon unverändert übernehmen
      const ikonen = (await rufe('GET', `${API}/edits/${edit}/listings/de-DE/icon`)).images || [];
      if (ikonen.length !== 1) throw new Error(`de-DE hat ${ikonen.length} Icons, erwartet 1`);
      const ik = ikonen[0];
      let daten = null;
      for (const u of [ik.url, ik.url + '=s0']) {
        const r = await fetch(u); if (!r.ok) continue;
        const b = Buffer.from(await r.arrayBuffer());
        if (crypto.createHash('sha256').update(b).digest('hex') === ik.sha256) { daten = b; break; }
      }
      if (!daten) throw new Error('de-DE-Icon: heruntergeladene Datei passt nicht zur Prüfsumme (sha256), nichts übernommen');
      const breite = daten.readUInt32BE(16), hoehe = daten.readUInt32BE(20);
      if (daten.toString('ascii', 1, 4) !== 'PNG' || breite !== 512 || hoehe !== 512) throw new Error(`de-DE-Icon ist kein PNG 512x512 (${breite}x${hoehe})`);
      console.log(`de-DE-Icon geprüft: PNG ${breite}x${hoehe}, sha256 gleich (${ik.sha256.slice(0, 12)}…)`);
      await rufe('DELETE', `${API}/edits/${edit}/listings/en-US/icon`);
      const hoch = await rufe('POST', `${UPLOAD}/edits/${edit}/listings/en-US/icon?uploadType=media`, daten, 'image/png');
      if (hoch.image?.sha256 !== ik.sha256) throw new Error('en-US-Icon: Prüfsumme nach Upload weicht ab');
      console.log('en-US-Icon: dieselbe Datei hochgeladen (sha256 gleich)');
      const d = await rufe('GET', `${API}/edits/${edit}/details`);
      const neu = { ...d, defaultLanguage: 'en-US' };
      const r = await rufe('PUT', `${API}/edits/${edit}/details`, neu);
      const geaendert = Object.keys({ ...d, ...r }).filter((k) => JSON.stringify(d[k]) !== JSON.stringify(r[k]));
      console.log('Details: geänderte Felder:', geaendert.join(', ') || 'keine');
    } else console.log('en-US nicht bearbeitet, Standardsprache bleibt');
    await rufe('POST', `${API}/edits/${edit}:validate`);
    console.log('validate: ohne Fehler');
    await rufe('POST', `${API}/edits/${edit}:commit`);
    console.log('commit: erfolgreich');
  } else {
    await rufe('DELETE', `${API}/edits/${edit}`);
    console.log('Modus fehlt: lesen | hochladen');
  }
} catch (e) {
  console.error('FEHLER:', e.message);
  try { await rufe('DELETE', `${API}/edits/${edit}`); console.error('Edit verworfen, nichts übernommen.'); } catch {}
  process.exit(1);
}
