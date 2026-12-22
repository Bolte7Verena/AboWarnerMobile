// Google Play: Store-Bilder 2.1.0 hochladen (Handy-Screenshots, Vorstellungsgrafik, de-DE zusätzlich Tablet 7 und 10 Zoll).
// Texte, Icon, Standardsprache, Preise und Releases werden NICHT angefasst.
// Der Schlüssel liegt NICHT im Projekt: Pfad kommt aus der Umgebungsvariable GOOGLE_PLAY_JSON.
// Aufruf:
//   node tools/play-store-bilder.mjs lesen      -> nur lesen: Standardsprache, Store-Einträge, Texte gegen store-texte-2.1.0.md,
//                                                  Bilder gegen die Dateien; Edit wird verworfen. Schreibt den Zustand nach ZUSTAND_DATEI.
//   node tools/play-store-bilder.mjs hochladen  -> ein Edit: Bilder ersetzen, validate, commit mit changesNotSentForReview=true
//                                                  (bricht ab, wenn die Texte nicht 2.1.0 sind; wiederholt nie ohne den Parameter)
//   node tools/play-store-bilder.mjs senden     -> wie hochladen, aber commit OHNE changesNotSentForReview (geht zur Prüfung, mit allen
//                                                  übrigen ungesendeten Änderungen der Console); nur ein Versuch
//   node tools/play-store-bilder.mjs pruefen    -> wie lesen, zusätzlich Vergleich mit dem gespeicherten Zustand von vorher
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const PAKET = 'com.abowarner.pro';
const BILDER = 'G:/AboWarnerMobile/store-screenshots/2.1.0/google';
const TEXTE = 'G:/AboWarnerMobile/store-assets/store-texte-2.1.0.md';
const ZUSTAND_DATEI = process.env.PLAY_ZUSTAND || '';
// Ordner -> Store-Einträge (Texte genauso: es-419/es-US wie es-ES, fr-CA wie fr-FR, pt-PT wie pt-BR)
const ZUORDNUNG = {
  'de-DE': ['de-DE'],
  'en-US': ['en-US'],
  'es-ES': ['es-ES', 'es-419', 'es-US'],
  'fr-FR': ['fr-FR', 'fr-CA'],
  'pt-BR': ['pt-BR', 'pt-PT'],
};
const NUR_DE_TABLET = { sevenInchScreenshots: 'tablet-7_2064x2688', tenInchScreenshots: 'tablet-10_2064x2688' };
const API = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${PAKET}`;
const UPLOAD = `https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/${PAKET}`;

const schluesselPfad = process.env.GOOGLE_PLAY_JSON;
if (!schluesselPfad || !fs.existsSync(schluesselPfad)) { console.error('GOOGLE_PLAY_JSON fehlt oder Datei nicht gefunden'); process.exit(2); }
const key = JSON.parse(fs.readFileSync(schluesselPfad, 'utf8'));

const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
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
  if (!r.ok) { const e = new Error(`${methode} ${url.replace(API, '').replace(UPLOAD, '[upload]')} -> ${r.status} ${text.slice(0, 600)}`); e.status = r.status; throw e; }
  return text ? JSON.parse(text) : {};
}

// Soll-Texte aus store-texte-2.1.0.md: Abschnitt "# Name (code)", darin die text-Blöcke nach den Überschriften
function sollTexte() {
  const md = fs.readFileSync(TEXTE, 'utf8').replace(/\r\n/g, '\n');
  const soll = {};
  const teile = md.split(/^# .*\(([a-z]{2}-[A-Z]{2})\)\s*$/m);
  for (let i = 1; i < teile.length; i += 2) {
    const block = teile[i + 1];
    const feld = (ueberschrift) => {
      const m = block.match(new RegExp(`\\*\\*${ueberschrift}[^\\n]*\\n+\`\`\`text\\n([\\s\\S]*?)\\n\`\`\``));
      if (!m) throw new Error(`${teile[i]}: "${ueberschrift}" nicht gefunden in store-texte-2.1.0.md`);
      return m[1];
    };
    soll[teile[i]] = { title: feld('App-Name'), shortDescription: feld('Kurzbeschreibung'), fullDescription: feld('Beschreibung') };
  }
  return soll;
}
const quelleFuer = (sprache) => Object.keys(ZUORDNUNG).find((o) => ZUORDNUNG[o].includes(sprache));

function dateien(ordner, unter) {
  const dir = path.join(BILDER, ordner, unter);
  return fs.readdirSync(dir).filter((f) => /^\d\d_.*\.png$/.test(f)).sort().map((f) => ({ name: f, pfad: path.join(dir, f), sha256: sha(fs.readFileSync(path.join(dir, f))) }));
}
function sollBilder(sprache) {
  const o = quelleFuer(sprache);
  const s = { phoneScreenshots: dateien(o, 'handy_1080x1920'), featureGraphic: dateien(o, 'vorstellungsgrafik_1024x500') };
  if (sprache === 'de-DE') for (const [typ, unter] of Object.entries(NUR_DE_TABLET)) s[typ] = dateien(o, unter);
  return s;
}
const ERWARTET = { phoneScreenshots: 8, featureGraphic: 1, sevenInchScreenshots: 6, tenInchScreenshots: 6 };

const BILDTYPEN = ['phoneScreenshots', 'featureGraphic', 'sevenInchScreenshots', 'tenInchScreenshots', 'icon', 'tvBanner', 'tvScreenshots', 'wearScreenshots'];

async function zustand(edit) {
  const details = await rufe('GET', `${API}/edits/${edit}/details`);
  const listings = (await rufe('GET', `${API}/edits/${edit}/listings`)).listings || [];
  // Tracks nur lesen (zum Vergleich vorher/nachher), nie ändern
  const tracks = (await rufe('GET', `${API}/edits/${edit}/tracks`)).tracks || [];
  const z = { details, tracks, sprachen: {} };
  for (const l of listings) {
    const bilder = {};
    for (const typ of BILDTYPEN) bilder[typ] = ((await rufe('GET', `${API}/edits/${edit}/listings/${l.language}/${typ}`)).images || []).map((b) => b.sha256);
    z.sprachen[l.language] = { title: l.title, shortDescription: l.shortDescription, fullDescription: l.fullDescription, video: l.video || '', bilder };
  }
  return z;
}

function ersterUnterschied(a = '', b = '') {
  let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return `ab Zeichen ${i}: API ${JSON.stringify(a.slice(i, i + 40))} / Datei ${JSON.stringify(b.slice(i, i + 40))} (Längen ${a.length}/${b.length})`;
}

// Texte gegen store-texte-2.1.0.md; gibt Liste der Abweichungen zurück
function vergleicheTexte(z) {
  const soll = sollTexte();
  const fehler = [];
  const alle = Object.values(ZUORDNUNG).flat();
  for (const sprache of alle) {
    const ist = z.sprachen[sprache];
    if (!ist) { fehler.push(`${sprache}: kein Store-Eintrag`); console.log(`${sprache.padEnd(6)} FEHLT`); continue; }
    const s = soll[quelleFuer(sprache)];
    const teile = [];
    for (const feld of ['title', 'shortDescription', 'fullDescription']) {
      if (ist[feld] === s[feld]) teile.push(`${feld} gleich`);
      // Die API liefert fr-FR/fr-CA mit normalem Leerzeichen, wo die Datei U+00A0 vor ":;?!" hat: sonst Zeichen für Zeichen gleich
      else if (ist[feld] === s[feld].replace(/\u00a0/g, ' ')) teile.push(`${feld} gleich bis auf ${(s[feld].match(/\u00a0/g) || []).length} geschützte Leerzeichen (API: normales Leerzeichen)`);
      else { teile.push(`${feld} ANDERS`); fehler.push(`${sprache} ${feld}: ${ersterUnterschied(ist[feld], s[feld])}`); }
    }
    console.log(`${sprache.padEnd(6)} Texte (Quelle ${quelleFuer(sprache)}): ${teile.join(', ')}`);
  }
  const extra = Object.keys(z.sprachen).filter((s) => !alle.includes(s));
  if (extra.length) console.log('Weitere Store-Einträge (nicht bearbeitet):', extra.join(', '));
  return fehler;
}

function vergleicheBilder(z) {
  const fehler = [];
  for (const sprache of Object.values(ZUORDNUNG).flat()) {
    const ist = z.sprachen[sprache]; if (!ist) continue;
    const soll = sollBilder(sprache);
    const teile = [];
    for (const typ of Object.keys(ERWARTET)) {
      const s = (soll[typ] || []).map((d) => d.sha256);
      const i = ist.bilder[typ] || [];
      const gleich = s.length === i.length && s.every((x, k) => x === i[k]);
      teile.push(`${typ} ${i.length}${s.length ? (gleich ? ' = Dateien' : ` ≠ Dateien (${s.length})`) : ''}`);
      if (s.length && !gleich) fehler.push(`${sprache} ${typ}`);
    }
    console.log(`${sprache.padEnd(6)} Bilder: ${teile.join(', ')}`);
  }
  return fehler;
}

const modus = process.argv[2];
T = await token();
const edit = (await rufe('POST', `${API}/edits`, {})).id;
let committed = false;
try {
  if (modus === 'lesen' || modus === 'pruefen') {
    const z = await zustand(edit);
    console.log('Standardsprache:', z.details.defaultLanguage);
    console.log('Store-Einträge:', Object.keys(z.sprachen).join(', '));
    const tf = vergleicheTexte(z);
    console.log(tf.length ? 'TEXTE WEICHEN AB:\n  ' + tf.join('\n  ') : 'Texte: alle gleich mit store-texte-2.1.0.md');
    const bf = vergleicheBilder(z);
    console.log(bf.length ? 'Bilder ungleich Dateien: ' + bf.join(', ') : 'Bilder: alle gleich mit den Dateien (Anzahl, Reihenfolge, sha256)');
    if (modus === 'lesen' && ZUSTAND_DATEI) { fs.writeFileSync(ZUSTAND_DATEI, JSON.stringify(z, null, 1)); console.log('Zustand gespeichert.'); }
    if (modus === 'pruefen' && ZUSTAND_DATEI && fs.existsSync(ZUSTAND_DATEI)) {
      const v = JSON.parse(fs.readFileSync(ZUSTAND_DATEI, 'utf8'));
      const dGleich = JSON.stringify(v.details) === JSON.stringify(z.details);
      console.log('Details (Standardsprache, Kontakt) gegen vorher:', dGleich ? 'unverändert' : `GEÄNDERT ${JSON.stringify(v.details)} -> ${JSON.stringify(z.details)}`);
      if (v.tracks) console.log('Tracks/Releases gegen vorher:', JSON.stringify(v.tracks) === JSON.stringify(z.tracks) ? 'unverändert' : 'GEÄNDERT (Einzelheiten in der Zustandsdatei)');
      for (const s of new Set([...Object.keys(v.sprachen), ...Object.keys(z.sprachen)])) {
        const a = v.sprachen[s], b = z.sprachen[s];
        if (!a || !b) { console.log(`${s}: Eintrag ${a ? 'verschwunden' : 'neu'}`); continue; }
        const texte = ['title', 'shortDescription', 'fullDescription', 'video'].filter((f) => a[f] !== b[f]);
        const sonst = ['icon', 'tvBanner', 'tvScreenshots', 'wearScreenshots', ...(s === 'de-DE' ? [] : ['sevenInchScreenshots', 'tenInchScreenshots'])]
          .filter((t) => JSON.stringify(a.bilder[t]) !== JSON.stringify(b.bilder[t]));
        const neueBilder = Object.keys(ERWARTET).filter((t) => JSON.stringify(a.bilder[t]) !== JSON.stringify(b.bilder[t]));
        console.log(`${s.padEnd(6)} gegen vorher: Texte ${texte.length ? 'GEÄNDERT ' + texte.join(',') : 'unverändert'}, übrige Bilder (Icon usw.) ${sonst.length ? 'GEÄNDERT ' + sonst.join(',') : 'unverändert'}, Store-Bilder ${neueBilder.length ? 'geändert: ' + neueBilder.join(',') : 'wie vorher'}`);
      }
    }
    await rufe('DELETE', `${API}/edits/${edit}`);
    console.log('Edit verworfen (nur gelesen).');
  } else if (modus === 'hochladen' || modus === 'senden') {
    const z = await zustand(edit);
    const sprachenIst = Object.keys(z.sprachen).sort().join(',');
    const sprachenSoll = Object.values(ZUORDNUNG).flat().sort().join(',');
    if (sprachenIst !== sprachenSoll) throw new Error(`Store-Einträge ${sprachenIst}, erwartet ${sprachenSoll}: nichts hochgeladen`);
    if (z.details.defaultLanguage !== 'en-US') throw new Error(`Standardsprache ${z.details.defaultLanguage}, erwartet en-US: nichts hochgeladen`);
    console.log('Vorbedingung: 9 Store-Einträge, Standardsprache en-US');
    if (ZUSTAND_DATEI) { fs.writeFileSync(ZUSTAND_DATEI, JSON.stringify(z, null, 1)); console.log('Zustand vorher gespeichert.'); }
    const tf = vergleicheTexte(z);
    if (tf.length) throw new Error('Texte in der API sind nicht die von 2.1.0, nichts hochgeladen:\n  ' + tf.join('\n  '));
    // Zuerst alle Dateien prüfen, dann erst ändern
    const plan = {};
    for (const sprache of Object.values(ZUORDNUNG).flat()) {
      plan[sprache] = sollBilder(sprache);
      for (const [typ, n] of Object.entries(ERWARTET)) {
        if (!plan[sprache][typ]) continue;
        if (plan[sprache][typ].length !== n) throw new Error(`${sprache} ${typ}: ${plan[sprache][typ].length} Dateien, erwartet ${n}`);
      }
    }
    for (const [sprache, bilder] of Object.entries(plan)) {
      for (const [typ, liste] of Object.entries(bilder)) {
        await rufe('DELETE', `${API}/edits/${edit}/listings/${sprache}/${typ}`);
        for (const d of liste) {
          const r = await rufe('POST', `${UPLOAD}/edits/${edit}/listings/${sprache}/${typ}?uploadType=media`, fs.readFileSync(d.pfad), 'image/png');
          if (r.image?.sha256 !== d.sha256) throw new Error(`${sprache} ${typ} ${d.name}: Prüfsumme nach Upload weicht ab`);
        }
      }
      console.log(`${sprache.padEnd(6)} hochgeladen: ${Object.entries(bilder).map(([t, l]) => `${t} ${l.length}`).join(', ')}`);
    }
    await rufe('POST', `${API}/edits/${edit}:validate`);
    console.log('validate: ohne Fehler');
    // Genau ein Versuch, keine Wiederholung mit anderen Parametern
    const antwort = await rufe('POST', `${API}/edits/${edit}:commit${modus === 'hochladen' ? '?changesNotSentForReview=true' : ''}`);
    committed = true;
    console.log(`commit (${modus === 'hochladen' ? 'changesNotSentForReview=true' : 'ohne changesNotSentForReview, zur Prüfung'}): erfolgreich, Edit ${antwort.id || ''}`);
  } else {
    await rufe('DELETE', `${API}/edits/${edit}`);
    console.log('Modus fehlt: lesen | hochladen | senden | pruefen');
  }
} catch (e) {
  console.error('FEHLER:', e.message);
  if (!committed) { try { await rufe('DELETE', `${API}/edits/${edit}`); console.error('Edit verworfen, nichts übernommen.'); } catch (e2) { console.error('Verwerfen fehlgeschlagen:', e2.message); } }
  process.exit(1);
}
