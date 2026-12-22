// App Store Connect: liest NUR, welche Screenshots in einer Version je Sprache und Gerät liegen
// (Anzahl, Reihenfolge, Dateiname, Pixelgröße). Ändert nichts.
// Schlüssel nur über Umgebungsvariablen APP_STORE_CONNECT_KEY_ID / _ISSUER_ID / _KEY_PATH (Datei bleibt außerhalb des Projekts).
// Aufruf: node tools/apple-store-bilder-lesen.mjs [version]   (Standard 2.1.0)
import fs from 'fs';
import crypto from 'crypto';

const APP = '6824655836';
const VERSION = process.argv[2] || '2.1.0';
const { APP_STORE_CONNECT_KEY_ID: KID, APP_STORE_CONNECT_ISSUER_ID: ISS, APP_STORE_CONNECT_KEY_PATH: KP } = process.env;
if (!KID || !ISS || !KP || !fs.existsSync(KP)) { console.error('Umgebungsvariablen für den Apple-Schlüssel fehlen'); process.exit(2); }

const b64 = (x) => Buffer.from(x).toString('base64url');
const jetzt = Math.floor(Date.now() / 1000);
const kopf = b64(JSON.stringify({ alg: 'ES256', kid: KID, typ: 'JWT' }));
const inhalt = b64(JSON.stringify({ iss: ISS, iat: jetzt, exp: jetzt + 1200, aud: 'appstoreconnect-v1' }));
const sig = crypto.sign('sha256', Buffer.from(`${kopf}.${inhalt}`), { key: fs.readFileSync(KP), dsaEncoding: 'ieee-p1363' }).toString('base64url');
const T = `${kopf}.${inhalt}.${sig}`;

async function hole(url) {
  const r = await fetch(url.startsWith('http') ? url : 'https://api.appstoreconnect.apple.com' + url, { headers: { authorization: 'Bearer ' + T } });
  if (!r.ok) throw new Error(`GET ${r.status} ${url}`);
  return r.json();
}

const v = (await hole(`/v1/apps/${APP}/appStoreVersions?filter[versionString]=${VERSION}&limit=5`)).data;
if (!v.length) { console.error('Version nicht gefunden:', VERSION); process.exit(1); }
for (const ver of v) {
  console.log(`Version ${ver.attributes.versionString} (${ver.attributes.platform}) Status ${ver.attributes.appStoreState || ver.attributes.appVersionState}`);
  const loks = (await hole(`/v1/appStoreVersions/${ver.id}/appStoreVersionLocalizations?limit=50`)).data;
  for (const l of loks) {
    const sets = (await hole(`/v1/appStoreVersionLocalizations/${l.id}/appScreenshotSets?limit=50`)).data;
    for (const s of sets) {
      const bilder = (await hole(`/v1/appScreenshotSets/${s.id}/appScreenshots?limit=50`)).data;
      console.log(`  ${l.attributes.locale} ${s.attributes.screenshotDisplayType}: ${bilder.length} Bilder`);
      bilder.forEach((b, i) => {
        const a = b.attributes;
        console.log(`    ${String(i + 1).padStart(2, '0')} ${a.fileName} ${a.imageAsset?.width}x${a.imageAsset?.height} ${a.assetDeliveryState?.state || ''}`);
      });
    }
  }
}
