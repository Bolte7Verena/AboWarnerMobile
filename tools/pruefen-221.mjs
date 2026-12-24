// Prüflauf 2.2.1: Kostenlos/Pro in der ganzen App im Browser (Chrome ohne Fenster), Play Store und
// Installationsangaben nachgebaut. Grenze 3, alle Wege zu Einträgen, Kauf, frische Installation,
// Updates von echten alten Paketen, langsamer oder fehlender Play Store, Abbruch beim ersten Start,
// Texte in 5 Sprachen bei 320 und 360 px.
// Gewartet wird immer auf das, was erscheinen soll (Fenster, Formular, Fehlertext), nie nur eine
// feste kurze Zeit: Ein langsamer Rechner lässt den Lauf sonst grundlos durchfallen
// (PRUEFBERICHT-2.2.1.md, Abschnitt 2).
//
// Aufruf: node tools/pruefen-221.mjs <Web-Ordner> <Gruppen, mit Komma> <Arbeitsordner> [langsam]
//   Web-Ordner:    www oder der entpackte Web-Teil des Pakets (base/assets/public)
//   Arbeitsordner: für Bilder und Zwischendateien. Für "update" müssen darin die Web-Teile der
//                  alten Pakete liegen: v202, v210 und v220 (jeweils base/assets/public entpackt)
//   langsam:       jeder erste Dateizugriff nach einem Tipp dauert 400 ms (stellt den alten Ausreißer nach)
// Exit-Code 1, wenn eine Prüfung fehlschlägt.
import { spawn } from 'child_process';
import http from 'http';
import { raeumeProfilAuf } from './testprofil.mjs';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { layoutPruefung } from './layout-pruefung.mjs';
const gruppe = process.argv[3] || 'grenze', S = path.resolve(process.argv[4] || 'pruefung-221').replace(/\\/g, '/'), LANGSAM = process.argv[5] === 'langsam';
const V = { neu: path.resolve(process.argv[2] || 'www').replace(/\\/g, '/'), v220: S + '/v220', v210: S + '/v210', v202: S + '/v202' };
let www = V.neu; const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(www, q.url === '/' ? 'index.html' : q.url.split('?')[0]); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); r.end(d); }); });
await new Promise((r) => srv.listen(0, r)); const URL0 = `http://localhost:${srv.address().port}/`;
const bilder = S + '/bilder'; fs.mkdirSync(bilder, { recursive: true });
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'awp-221-'));
const ch = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
raeumeProfilAuf(prof, ch);
const wsurl = await new Promise((r) => { let b = ''; ch.stderr.on('data', (d) => { b += d; const m = /ws:\/\/\S+/.exec(b); if (m) r(m[0]); }); });
const ws = new WebSocket(wsurl); await new Promise((r) => { ws.onopen = r; });
let n = 0; const pend = new Map(), jsFehler = [];
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { const [a, b] = pend.get(m.id); pend.delete(m.id); m.error ? b(new Error(JSON.stringify(m.error))) : a(m.result); } else if (m.method === 'Runtime.exceptionThrown') jsFehler.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); };
const send = (method, params = {}, sessionId) => new Promise((a, b) => { const id = ++n; pend.set(id, [a, b]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
let ok = 0, nein = 0; const p = (name, w, info = '') => { w ? ok++ : nein++; console.log((w ? 'ok     ' : 'FEHLER ') + name + (info !== '' ? '  => ' + (typeof info === 'string' ? info : JSON.stringify(info)) : '')); };
const { targetId } = await send('Target.createTarget', { url: 'about:blank' }); const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
const c = (m, q) => send(m, q, sessionId);
const ev = async (x) => { const r = await c('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text) + '\n' + x.slice(0, 200)); return r.result.value; };
for (const d of ['Page', 'Runtime', 'DOM']) await c(d + '.enable');
await c('Emulation.setDeviceMetricsOverride', { width: 360, height: 740, deviceScaleFactor: 2, mobile: true });
// Store-Nachbau: gleiche Antworten wie KaufPlugin.java
function nachbau(st, versatz) {
  window.CapacitorCustomPlatform = { name: 'android' }; window.__st = st; window.__auf = [];
  if (versatz) { const D = Date; const N = class extends D { constructor(...a) { a.length ? super(...a) : super(D.now() + versatz); } static now() { return D.now() + versatz; } }; window.Date = N; }
  // Wie KaufPlugin.merkeErstenStart: Der erste Start ab 2.2.1 wird festgehalten (nur neue Versionen).
  // versionCode braucht nur noch vc12 (Gegenprobe). Spuren zählen nur ohne Pro-Stand.
  let notiz = { ersteInstallation: st.inst, letzteAktualisierung: st.letzte || st.inst, altdaten: !!st.altdaten && !st.standDa, vorherBenutzt: !!st.vorher && !st.standDa, versionCode: st.code, festgehalten: true };
  if (st.code) { try { const alt = !st.neuesHandy && localStorage.getItem('test-notiz'); if (alt) notiz = JSON.parse(alt); else localStorage.setItem('test-notiz', JSON.stringify(notiz)); } catch (e) { /* leere Seite */ } }
  const nie = () => new Promise(() => {}); const f = (code) => { const e = new Error(code); e.code = code; throw e; };
  const A = {
    'Kauf.status': async () => { while (window.__st.status === 'haengt') await new Promise((r) => setTimeout(r, 50)); if (window.__st.status === 'wirft') f('X'); return { ...notiz, nebenprofil: false, kaufTest: false, kaufAktiv: window.__st.kaufAktiv, laufzeit: window.__st.laufzeit, neustarts: 1 }; },
    'Kauf.installation': () => (window.__st.installation === 'haengt' ? nie() : { ...notiz, nebenprofil: false, kaufTest: false }),
    'Kauf.produkt': () => window.__st.preis ? { preis: window.__st.preis } : f('NICHT_ERREICHBAR'),
    'Kauf.kaufe': () => ({ ergebnis: window.__st.kaufe }),
    'Kauf.wiederherstellen': () => window.__st.kaufAktiv === null ? f('NICHT_ERREICHBAR') : { kaufAktiv: window.__st.kaufAktiv, ausstehend: !!window.__st.offen, widerrufen: false },
    'TextErkennung.erkenne': () => ({ zeilen: ['Musik-Abo GmbH', 'Rechnung', 'Gesamtbetrag 9,99 EUR', 'monatlich'] }), 'TextErkennung.aufraeumen': () => ({}) };
  window.Capacitor = { PluginHeaders: ['Kauf', 'TextErkennung'].map((name) => ({ name, methods: [...Object.keys(A).filter((k) => k.startsWith(name + '.')).map((k) => ({ name: k.split('.')[1], rtype: 'promise' })), { name: 'addListener', rtype: 'callback' }, { name: 'removeListener', rtype: 'callback' }] })),
    nativePromise: async (pl, m, o) => { window.__auf.push(pl + '.' + m); return A[pl + '.' + m](o); }, nativeCallback: (pl, m, o, cb) => { if (pl === 'Kauf') window.__hoerer = cb; return 'cb'; } };
}
const bis = async (f, ms = 12000) => { const s = Date.now(); while (Date.now() - s < ms) { const x = await f(); if (x) return x; await warte(40); } return false; };
let laufzeit = 1000; // Handy läuft durch; zwischen zwei Starts vergehen 10 s oder st.spaeter
let skript = null; const T = (s) => Date.parse(s); const NACH = T('2026-12-28T10:00:00+01:00');
const store = (o = {}) => ({ status: 'ok', inst: NACH, kaufAktiv: false, preis: '4,99\u00a0€', kaufe: 'gekauft', ...o });
// Was das Kauf-Plugin vor dem Start im Datenordner fände (Capacitor legt Dateien im Browser in IndexedDB "Disc" ab).
const spuren = () => ev(`(async()=>{try{if(!location.protocol.startsWith('http')||!(await indexedDB.databases()).some(x=>x.name==='Disc'))return {};const db=await new Promise((a,b)=>{const r=indexedDB.open('Disc');r.onsuccess=()=>a(r.result);r.onerror=b;});const k=await new Promise((a,b)=>{const r=db.transaction('FileStorage').objectStore('FileStorage').getAllKeys();r.onsuccess=()=>a(r.result.map(String));r.onerror=b;});db.close();return {altdaten:k.some(x=>/\\/abos[^/]*\\.json$/.test(x)),standDa:k.some(x=>x.endsWith('/pro-status.json'))};}catch(e){return {};}})()`);
async function start(st, { versatz = 0, sprache = 'de-DE', kurz = false } = {}) { laufzeit += st.spaeter ?? 10000; st = { code: www === V.neu ? 14 : 0, laufzeit, ...st, ...(await spuren()) }; if (skript) await c('Page.removeScriptToEvaluateOnNewDocument', { identifier: skript }); skript = (await c('Page.addScriptToEvaluateOnNewDocument', { source: `(${nachbau})(${JSON.stringify(st)},${versatz})` })).identifier; await c('Emulation.setLocaleOverride', { locale: sprache }).catch(() => {}); await c('Page.navigate', { url: URL0 }); for (let i = 0; i < 80; i++) { await warte(60); if (await ev(`document.readyState==='complete'&&!!window.api&&document.querySelectorAll('#stats-grid .stat-tile').length===4`).catch(() => false)) break; } if (!kurz && st.status !== 'haengt') await bis(() => ev('!window.api.pro || window.api.pro.info().geprueft').catch(() => false)); await warte(kurz ? 50 : 150); if (LANGSAM) await ev(`(()=>{const o=window.api.loadAbos;let n=0;document.addEventListener('click',()=>{n=1;},true);window.api.loadAbos=async()=>{if(n){n=0;await new Promise(r=>setTimeout(r,400));}return o();};})()`); }
async function leer() { await send('Storage.clearDataForOrigin', { origin: URL0.slice(0, -1), storageTypes: 'all' }, sessionId); }
async function frisch(st, o) { await c('Page.navigate', { url: 'about:blank' }); await leer(); await start(st, o); }
const klick = async (s, w = 250) => { await ev(`document.querySelector(${JSON.stringify(s)}).click()`); await warte(w); };
const anzahl = () => ev('window.api.loadAbos().then(a=>a.length)');
const pro = () => ev('window.api.pro ? window.api.pro.info().grund : null');
const status = () => ev(`document.getElementById('pro-status-text')?.textContent`);
const dialog = () => ev(`document.querySelector('.pro-dialog')?.innerText||''`); const formular = () => ev(`!document.getElementById('abo-modal-overlay').hidden`);
const meldung = () => ev(`document.querySelector('.pro-dialog-meldung')?.textContent||''`);
const fuelle = (name) => ev(`(()=>{const s=(i,v)=>{const e=document.getElementById(i);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));};s('input-name','${name}');s('input-kosten','9,99');s('input-kategorie','Sonstiges');document.getElementById('input-datum-iso').value='2028-01-15';s('input-frist','14');})()`);
// Wartet auf das Kauf-Fenster oder das Formular, nach dem Speichern auf Kauf-Fenster, Fehlertext oder geschlossenes Formular.
const KF = `!!document.querySelector('.pro-dialog')`, FO = `!document.getElementById('abo-modal-overlay').hidden`, FE = `!!document.getElementById('form-fehler').textContent`;
async function oeffne() { await ev(`document.querySelector('#btn-neues-abo').click()`); await bis(() => ev(`${KF}||${FO}`)); await warte(60); return (await dialog()) ? 'kauffenster' : (await formular()) ? 'formular' : 'nichts'; }
async function speichere() { await ev(`document.querySelector('#btn-speichern').click()`); await bis(() => ev(`${KF}||${FE}||!(${FO})`)); await warte(60); return (await dialog()) ? 'kauffenster beim Speichern' : (await formular()) ? 'formular offen: ' + await ev(`document.getElementById('form-fehler').textContent`) : 'gespeichert'; }
async function anlegen(name) { const r = await oeffne(); if (r !== 'formular') return r; await fuelle(name); return speichere(); }
const zu = () => klick('.pro-nicht-jetzt-btn');
const abo = (i, x = {}) => ({ id: 'abo_' + (1790000000000 + i), name: 'Vertrag ' + i, kosten: 10, waehrung: 'EUR', turnus: 'Monatlich', kategorie: 'Sonstiges', naechsteZahlung: '2028-01-15', kuendigungsfristTage: 14, ...x });
const datei = async (sel, f) => { const { root } = await c('DOM.getDocument'); const { nodeId } = await c('DOM.querySelector', { nodeId: root.nodeId, selector: sel }); await c('DOM.setFileInputFiles', { nodeId, files: [f] }); await warte(450); };
const sicherung = async (k) => { const f = `${S}/sicherung-${process.pid}-${k}.json`; fs.writeFileSync(f, JSON.stringify(Array.from({ length: k }, (_, i) => abo(i + 1)))); await datei('#input-sicherung-datei', f.replace(/\//g, path.sep)); await bis(() => ev(`!!document.querySelector('.bestaetigung-ok-btn')`)); await klick('.bestaetigung-ok-btn'); await bis(async () => (await anzahl()) === k); await warte(300); };
// Sicherung wählen und nur bis zum ersten Fenster gehen: Kauf-Fenster (Grenze) oder Rückfrage.
const waehle = async (k) => { const f = `${S}/sicherung-${process.pid}-w${k}.json`; fs.writeFileSync(f, JSON.stringify(Array.from({ length: k }, (_, i) => abo(i + 1)))); await datei('#input-sicherung-datei', f.replace(/\//g, path.sep)); await bis(() => ev(`${KF}||!!document.querySelector('.bestaetigung-ok-btn')`)); await warte(60); return (await dialog()) ? 'kauffenster' : 'rückfrage'; };
// Mehr als 3 Einträge ohne Pro gibt es nur nach einem erstatteten Kauf: kaufen, Sicherung einlesen, an 3 Tagen ein Start ohne Kauf.
const viele = async (k, o = {}) => { await frisch(store({ kaufAktiv: true }), o); await sicherung(k); for (let i = 0; i < 3; i++) await start(store({ spaeter: 864e5 }), o); };
const G = {
 async grenze() {
  await frisch(store()); p('Neu, installiert 28.12., kein Kauf', (await pro()) === 'kostenlos', await status());
  for (const i of [1, 2, 3]) p(`Eintrag ${i} über Formular`, (await anlegen('A' + i)) === 'gespeichert' && (await anzahl()) === i, await status());
  let r = await anlegen('A4'); p('4. Eintrag: Kauf-Fenster, nichts gespeichert, Formular zu', r === 'kauffenster' && (await anzahl()) === 3 && !(await formular()), r); await zu(); p('„Nicht jetzt“: weiter 3', (await anzahl()) === 3 && !(await formular()));
  await start(store()); p('Neustart: 3 da, weiter kostenlos, 4. gesperrt', (await anzahl()) === 3 && (await anlegen('A4')) === 'kauffenster', await status());
  await start(store({ status: 'haengt' })); const t0 = Date.now(); r = await oeffne(); p('Play Store antwortet nicht, kostenlos schon bekannt: Kauf-Fenster nach höchstens 4 s', r === 'kauffenster' && Date.now() - t0 < 4500, Date.now() - t0 + ' ms'); await zu();
  await start(store()); await klick('.abo-karte .edit-btn'); await ev(`document.querySelector('[data-feld=name]').value='Geändert'`); await klick('.save-btn', 400); p('Bearbeiten bei 3 geht', await bis(() => ev(`window.api.loadAbos().then(a=>a.some(x=>x.name==='Geändert')&&a.length===3)`)));
  ev(`window.aboKuendigen((window.__id))`).catch(() => {}); await ev(`window.api.loadAbos().then(a=>{window.aboKuendigen(a[0].id)})`); await warte(300); await ev(`[...document.querySelectorAll('.modal-overlay:not([hidden]) .btn-primary')].pop().click()`); await warte(500); await ev(`[...document.querySelectorAll('.modal-overlay:not([hidden]) .btn-primary')].pop()?.click()`); await warte(200);
  p('Gekündigter Eintrag zählt mit', (await ev(`window.api.loadAbos().then(a=>a.filter(x=>x.gekuendigt).length)`)) === 1 && (await anlegen('A4')) === 'kauffenster', await status()); await zu();
  await klick('.abo-karte .delete-btn'); await klick('.bestaetigung-ok-btn', 400); p('Löschen: 2 übrig', (await anzahl()) === 2, await status());
  await oeffne(); await fuelle('Doppelt'); await ev(`(()=>{const b=document.getElementById('btn-speichern');b.click();b.click();b.click();})()`); await bis(async () => !(await formular())); await warte(200); p('Dreimal schnell „Speichern“: genau 1 neuer', (await anzahl()) === 3 && (await anlegen('A5')) === 'kauffenster');
 },
 async wege() {
  await frisch(store()); await anlegen('B1'); await anlegen('B2'); await oeffne(); await klick('#btn-foto-einlesen'); await datei('#input-foto-datei', (V.neu + '/app-icon.png').replace(/\//g, path.sep)); await warte(900);
  p('Foto füllt nur das Formular, speichert nichts', (await ev(`window.__auf.includes('TextErkennung.erkenne')`)) && (await anzahl()) === 2 && await formular(), await ev(`document.getElementById('foto-status').textContent+' | Kosten '+document.getElementById('input-kosten').value`));
  await fuelle('B3'); await speichere(); p('Foto-Eintrag gespeichert = 3., danach gesperrt', (await anzahl()) === 3 && (await anlegen('B4')) === 'kauffenster'); await zu();
  p('Foto-Knopf nur im (gesperrten) Formular', await ev(`!!document.querySelector('#abo-modal-overlay #btn-foto-einlesen') && document.querySelectorAll('#btn-foto-einlesen').length===1`));
  const w = await waehle(5); p('Sicherung mit 5 bei 3 vorhandenen: Kauf-Fenster, nichts geändert', w === 'kauffenster' && (await anzahl()) === 3); await zu();
  await viele(5); p('Kauf erstattet, 5 Einträge: alle noch da', (await anzahl()) === 5, await status()); p('... kein Pro geschenkt, neuer gesperrt', (await pro()) === 'kostenlos' && (await anlegen('X')) === 'kauffenster'); await zu();
  await klick('.abo-karte .edit-btn'); await ev(`document.querySelector('[data-feld=name]').value='Fünf'`); await klick('.save-btn', 400); p('... bearbeitbar', await bis(() => ev(`window.api.loadAbos().then(a=>a.length===5&&a.some(x=>x.name==='Fünf'))`)));
  await start(store()); p('... nach Neustart unverändert', (await anzahl()) === 5 && (await pro()) === 'kostenlos', await status());
  for (const rest of [4, 3]) { await klick('.abo-karte .delete-btn'); await klick('.bestaetigung-ok-btn', 400); p(`... gelöscht auf ${rest}: weiter gesperrt`, (await anzahl()) === rest && (await anlegen('X')) === 'kauffenster', await status()); await zu(); }
  await klick('.abo-karte .delete-btn'); await klick('.bestaetigung-ok-btn', 400); p('... auf 2: wieder einer frei', (await anlegen('Y')) === 'gespeichert' && (await anlegen('Z')) === 'kauffenster');
  await frisch(store()); const w4 = await waehle(4); await zu(); p('Neuinstallation + Sicherung mit 4: Kauf-Fenster, nichts eingelesen', w4 === 'kauffenster' && (await pro()) === 'kostenlos' && (await anzahl()) === 0, await status());
  await frisch(store()); await klick('.leer-knopf'); p('Knopf in der leeren Liste öffnet nur das Formular', await bis(formular) && !(await dialog()) && (await anzahl()) === 0);
  await frisch(store({ kaufAktiv: null })); const w5 = []; for (let i = 0; i < 5; i++) { w5.push(await anlegen('K' + i)); if (await dialog()) await zu(); } p('Fehler 7: Play Store fehlt, Stand nie festgestellt: 3 gehen, dann Kauf-Fenster', (await anzahl()) === 3 && (await pro()) === 'unklar' && w5.slice(0, 3).every((x) => x === 'gespeichert') && w5[4] === 'kauffenster' && /3 von 3/.test(await status()), await status());
  await start(store()); p('... Play Store wieder da: kostenlos, gesperrt, nichts verloren', (await pro()) === 'kostenlos' && (await anzahl()) === 3 && (await anlegen('X')) === 'kauffenster', await status());
 },
 async kauf() {
  const drei = async (o) => { await frisch(store(o)); await sicherung(3); await oeffne(); };
  await drei({ preis: '1.234,50 Test' }); p('Preis kommt vom Store', (await dialog()).includes('1.234,50\u00a0Test'), await ev(`document.querySelector('.pro-kaufen-btn').textContent`));
  await drei({ preis: null }); p('Preis nicht ladbar: Meldung, Knopf aus', (await ev(`document.querySelector('.pro-kaufen-btn').disabled`)) && (await meldung()).length > 20, await meldung());
  for (const x of ['abgebrochen', 'ausstehend', 'fehler', 'quatsch']) { await drei({ kaufe: x }); await klick('.pro-kaufen-btn', 300); p(`Kauf „${x}“: kein Pro, Fenster offen`, (await pro()) === 'kostenlos' && !!(await dialog()), await meldung() || '(keine Meldung)'); if (x === 'ausstehend') p('... Kaufen-Knopf ist sofort wieder tippbar', !(await ev(`document.querySelector('.pro-kaufen-btn').disabled`))); await zu(); p('... 4. weiter gesperrt', (await anzahl()) === 3 && (await anlegen('X')) === 'kauffenster'); }

  await drei({ kaufe: 'ausstehend' }); await klick('.pro-kaufen-btn', 300); const m1 = await meldung(); await klick('.pro-kaufen-btn', 300); p('K1 ausstehend, nochmal Kaufen: Meldung „steht noch aus“, kein Pro', m1 === 'Die Zahlung steht noch aus. Sobald Google Play sie bestätigt, wird Pro automatisch freigeschaltet.' && (await meldung()) === m1 && (await pro()) === 'kostenlos'); await start(store()); p('K1 ... auch nach Neustart kein Pro, 4. gesperrt', (await pro()) === 'kostenlos' && (await anlegen('X')) === 'kauffenster');
  await drei({ kaufe: 'ungeprueft' }); await klick('.pro-kaufen-btn', 300); p('K1 Abfrage gescheitert: verständliche Meldung, kein Pro', /nicht geprüft werden.*Käufe wiederherstellen/.test(await meldung()) && (await pro()) === 'kostenlos', await meldung());
  await drei({ kaufe: 'ausstehend', offen: true }); await klick('.pro-wiederherstellen-btn', 400); p('K1 Wiederherstellen bei offener Zahlung: „steht noch aus“', /steht noch aus/.test(await meldung()) && (await pro()) === 'kostenlos'); await zu(); await klick('#btn-pro-wiederherstellen', 400); p('K1 ... auch in der Statuszeile', /steht noch aus/.test(await ev(`document.getElementById('pro-meldung').textContent`)));
  await drei({ kaufe: 'ausstehend' }); await klick('.pro-kaufen-btn', 300); await ev(`window.__hoerer({kaufAktiv:true,widerrufen:false})`); await warte(300); p('K2 Zahlung bestätigt, Kauf-Fenster noch offen: Fenster zu, Danke, Pro', !(await dialog()) && (await pro()) === 'kauf' && /Pro ist freigeschaltet/.test(await ev(`document.querySelector('.modal-overlay:not([hidden]) .bestaetigung-dialog')?.innerText||''`)));
  await drei({ kaufe: 'ausstehend' }); await klick('.pro-kaufen-btn', 300); await zu(); await ev(`window.__hoerer({kaufAktiv:true,widerrufen:false})`); await warte(300); p('K2 Zahlung bestätigt, Kauf-Fenster zu: Pro ohne Neustart, 4. geht', (await pro()) === 'kauf' && (await anlegen('X')) === 'gespeichert');
  await drei(); await ev(`window.__st.kaufAktiv=null; document.dispatchEvent(new Event('visibilitychange'))`); await warte(300); await zu(); await klick('#btn-pro-wiederherstellen', 400); p('Verbindung geht während der Nutzung verloren: Grenze bleibt', (await pro()) === 'kostenlos' && (await anlegen('X')) === 'kauffenster');
  await drei(); await klick('.pro-kaufen-btn', 400); p('Kauf: Danke-Fenster', !(await dialog()) && (await pro()) === 'kauf', await ev(`document.querySelector('.modal-overlay:not([hidden])')?.innerText`)); await ev(`[...document.querySelectorAll('.modal-overlay:not([hidden]) .btn-primary')].pop().click()`); await warte(300); p('... Formular geht direkt auf', await formular()); await fuelle('N4'); await speichere(); for (const i of [5, 6, 7]) await anlegen('N' + i); p('... sofort unbegrenzt (7)', (await anzahl()) === 7, await status());
  for (const [t, o] of [['ohne Internet', { status: 'wirft' }], ['Play Store fehlt', { kaufAktiv: null }], ['anderes Konto', { kaufAktiv: false }]]) { await start(store(o)); p(`Neustart, ${t}: bleibt Pro`, (await pro()) === 'kauf' && (await anlegen('M')) === 'gespeichert'); }
  const da = await anzahl(); for (let k = 0; k < 3; k++) await start(store()); p('FIX3 noch 3 schnelle Starts: weiter Pro', (await pro()) === 'kauf'); for (let k = 0; k < 2; k++) await start(store({ spaeter: 864e5 })); p('... an 3 Tagen erreichbarer Play Store ohne Kauf (erstattet, anderes Konto): Pro endet, alle Einträge da', (await pro()) === 'kostenlos' && (await anzahl()) === da && (await anlegen('X')) === 'kauffenster', await status()); await zu();
  await start(store({ kaufAktiv: true })); p('... richtiges Konto: Pro sofort wieder da', (await pro()) === 'kauf' && (await anzahl()) === da);
  await start(store({ inst: NACH + 9e8, neuesHandy: true, status: 'wirft' })); p('Gekauftes Pro auf ein anderes Handy kopiert, offline: kein Pro', (await pro()) === 'unklar' && (await anlegen('X')) === 'kauffenster', await status()); await zu();
  await start(store({ inst: NACH + 9e8 })); p('... online mit anderem Konto: kein Pro', (await pro()) === 'kostenlos' && (await anzahl()) === da); await start(store({ inst: NACH + 9e8, kaufAktiv: true })); p('... online mit gleichem Konto: Pro', (await pro()) === 'kauf');
  await frisch(store({ kaufAktiv: true })); p('Neuinstallation/neues Handy, gleiches Konto: Pro von selbst', (await pro()) === 'kauf', await status());
  await frisch(store()); await sicherung(3); await ev(`window.__st.kaufAktiv=true`); await klick('#btn-pro-wiederherstellen', 500); p('„Käufe wiederherstellen“ in der Statuszeile', (await pro()) === 'kauf', await ev(`document.getElementById('pro-meldung').textContent`));
  await drei(); await klick('.pro-wiederherstellen-btn', 400); p('Wiederherstellen ohne Kauf', (await pro()) === 'kostenlos', await meldung()); await ev(`window.__st.kaufAktiv=null`); await klick('.pro-wiederherstellen-btn', 400); p('Wiederherstellen ohne Verbindung', (await meldung()).length > 20, await meldung());
 },
 // Schlupfloch Sicherung (BERICHT-2.2.1-FIX2.md, Loch 12 und 13)
 async sicherung() {
  const text = () => ev(`document.getElementById('daten-status')?.textContent||document.body.innerText`);
  await frisch(store()); await sicherung(3); p('Sicherung mit 3 ohne Pro: geht', (await anzahl()) === 3);
  for (const k of [4, 50]) { const r = await waehle(k); const t = await dialog(); if (r === 'kauffenster') await zu(); else await klick('.bestaetigung-ok-btn', 500); p(`Sicherung mit ${k} ohne Pro: Kauf-Fenster nennt die Zahl, danach unverändert 3`, r === 'kauffenster' && t.includes(String(k)) && (await anzahl()) === 3, t.split('\n').filter(Boolean)[1]); }
  p('... Hinweis unter „Daten sichern“', /Pro/.test(await text()));
  let r = await waehle(6); if (r === 'kauffenster') { await klick('.pro-kaufen-btn', 400); p('Aus dem Kauf-Fenster gekauft: Danke, noch nichts ersetzt', (await pro()) === 'kauf' && (await anzahl()) === 3); await ev(`[...document.querySelectorAll('.modal-overlay:not([hidden]) .btn-primary')].pop().click()`); await bis(() => ev(`!!document.querySelector('.bestaetigung-ok-btn')`)); p('... dann die übliche Rückfrage', /6/.test(await ev(`document.querySelector('.bestaetigung-dialog')?.innerText||''`))); await klick('.bestaetigung-ok-btn', 300); await bis(async () => (await anzahl()) === 6); } p('... alle 6 da', r === 'kauffenster' && (await anzahl()) === 6);
  await frisch(store()); await sicherung(2); await waehle(5); if (await dialog()) { await klick('.pro-wiederherstellen-btn', 400); } p('„Käufe wiederherstellen“ ohne Kauf im Fenster: weiter 2 Einträge', (await anzahl()) === 2 && (await pro()) === 'kostenlos', await meldung());
  await viele(5); r = await waehle(5); p('5 da ohne Pro (erstattet): Sicherung mit 5 geht', r === 'rückfrage'); await klick('.bestaetigung-ok-btn', 400); r = await waehle(6); p('... mit 6 nicht', r === 'kauffenster' && (await anzahl()) === 5);
  await frisch(store()); const e = await ev(`(async()=>{const x=[];for(const a of ${JSON.stringify([1, 2, 3, 4, 5].map((i) => abo(i)))}){x.push(await window.api.saveAbo(a).then(()=>1,()=>0));}return x.join('')})()`); p('4. Eintrag an der Oberfläche vorbei: Speichern lehnt ab', e === '11100' && (await anzahl()) === 3, e);
  await frisch(store({ status: 'haengt', installation: 'haengt' }), { kurz: true }); r = await waehle(4); p('Play Store antwortet nie: Kauf-Fenster statt Freigabe', r === 'kauffenster' && (await anzahl()) === 0);
  await frisch(store({ kaufAktiv: true })); r = await waehle(50); p('Mit Pro: 50 gehen ohne Kauf-Fenster', r === 'rückfrage'); await klick('.bestaetigung-ok-btn', 400); await bis(async () => (await anzahl()) === 50); p('... 50 da', (await anzahl()) === 50);
 },
 async frisch() {
  for (const [n, d] of [['Uhr richtig (05.01.2027)', '2027-01-05T10:00:00Z'], ['24.12.2026', '2026-12-24T20:00:00Z'], ['26.12.2026', '2026-12-26T20:00:00Z'], ['Uhr zurückgestellt (01.12.2026)', '2026-12-01T10:00:00Z'], ['Uhr auf 2020', '2020-01-01T10:00:00Z'], ['Uhr vorgestellt (2030)', '2030-01-01T10:00:00Z']]) {
   const versatz = T(d) - Date.now(); await frisch(store({ inst: T(d) }), { versatz }); p('Frisch, ' + n + ': kein Pro', (await pro()) === 'kostenlos', await status()); let r; const wege = []; for (let k = 1; k < 5; k++) { r = await anlegen('S' + k); wege.push(r); } p('... 4. Eintrag gesperrt', r === 'kauffenster' && (await anzahl()) === 3, wege.join(' | ') + ' anzahl=' + (await anzahl()) + ' grund=' + (await pro()));
   await start(store({ inst: T(d) }), { versatz: -300 * 86400000 }); p('... Neustart mit zurückgestellter Uhr: kein Pro', (await pro()) === 'kostenlos'); await start(store({ inst: T(d), letzte: T(d) + 9e8, vorher: true, code: 14 })); p('... nach einem späteren Update: kein Pro', (await pro()) === 'kostenlos' && (await anzahl()) === 3); }
  await frisch(store({ kaufAktiv: true })); p('Frisch mit echtem Kauf: Pro', (await pro()) === 'kauf');
 },
 async update() {
  const tag = 86400000, JAN = T('2027-01-05T10:00:00Z'), UPD = T('2027-01-20T10:00:00Z'); const uhr = (d) => ({ versatz: d - Date.now() });
  const alt = async (v, st, d, daten = 0) => { www = V[v]; await frisch(store(st), uhr(d)); for (let k = 1; k <= daten; k++) await ev(`window.api.saveAbo(${JSON.stringify(abo(k))})`); const g = await pro(); www = V.neu; return g; };
  const neu = async (st, d) => { await start(store({ vorher: true, ...st }), uhr(d)); return pro(); };
  const DEZ = T('2026-12-10T10:00:00Z'), VORG = T('2027-06-01T10:00:00Z'), ZUR = T('2020-01-01T10:00:00Z'); let g;
  for (const [n, d] of [['richtig', DEZ], ['zurückgestellt', ZUR], ['vorgestellt', VORG]]) {
   const gut = n === 'richtig', soll = gut ? 'bestand' : 'kostenlos', t = gut ? 'Pro' : 'kein Pro (Support)';
   await alt('v202', { inst: d }, d, 1); p('2.0.2 mit Daten, Uhr ' + n + ' → ' + t + ', Eintrag da', (await neu({ inst: d, letzte: UPD }, UPD)) === soll && (await anzahl()) === 1 && (/Danke/.test(await ev(`document.querySelector('.modal-overlay:not([hidden])')?.innerText||''`)) === gut));
   await alt('v202', { inst: d }, d); p('2.0.2 ohne Daten, Uhr ' + n + ' → ' + t, (await neu({ inst: d, letzte: UPD }, UPD)) === soll);
   g = await alt('v210', { inst: d }, d); p('2.1.0, Uhr ' + n + ': was dort galt (' + g + '), gilt weiter', (await neu({ inst: d, letzte: UPD }, UPD)) === g && (g === 'bestand') === (n !== 'vorgestellt'));
   g = await alt('v210', { inst: d }, d); p('2.1.0, Uhr ' + n + ', Uhr beim Update weiter falsch: ebenso', (await neu({ inst: d, letzte: d + 40 * tag }, d + 40 * tag)) === g);
  }
  for (const [n, d] of [['richtig', T('2026-12-25T10:00:00Z')], ['zurückgestellt', ZUR]]) { g = await alt('v220', { inst: d }, d); p('2.2.0 vor dem Stichtag, Uhr ' + n + ' → Pro bleibt', g === 'bestand' && (await neu({ inst: d, letzte: UPD }, UPD)) === 'bestand'); }
  g = await alt('v220', { inst: VORG }, VORG); p('2.2.0 vor dem Stichtag, Uhr ging vor (dort: ' + g + '), jetzt richtig → bleibt kostenlos (Loch 3)', g === 'kostenlos' && (await neu({ inst: VORG, letzte: UPD }, UPD)) === 'kostenlos');
  for (const [n, d, l] of [['richtig', JAN, UPD], ['vorgestellt', VORG, VORG + 15 * tag], ['beim Update auf 2020 zurückgestellt', JAN, ZUR]]) { g = await alt('v220', { inst: d }, d, 3); p('2.2.0 kostenlos nach dem Stichtag, Uhr ' + n + ' → KEIN Pro, 4. gesperrt', g === 'kostenlos' && (await neu({ inst: d, letzte: l }, l)) === 'kostenlos' && (await anlegen('X')) === 'kauffenster', await status()); await start(store({ inst: d, letzte: l, vorher: true }), uhr(l)); p('... auch nach Neustart', (await pro()) === 'kostenlos' && (await anzahl()) === 3); }
  g = await alt('v220', { inst: JAN }, JAN); p('2.2.0 kostenlos, Uhr beim Update 3 Tage zurück → bleibt kostenlos (Loch 2)', (await neu({ inst: JAN, letzte: JAN - 3 * tag }, JAN - 3 * tag)) === 'kostenlos');
  await alt('v210', { inst: VORG }, VORG); www = V.v220; await start(store({ inst: VORG, letzte: VORG + tag }), uhr(VORG + tag)); g = await pro(); www = V.neu; p('GRENZFALL 2.1.0 → 2.2.0 → 2.2.1, Uhr immer Monate vor, keine Einträge → nicht erkennbar, kein Pro', g === 'kostenlos' && (await neu({ inst: VORG, letzte: VORG + 9 * tag }, VORG + 9 * tag)) === 'kostenlos');
  g = await alt('v220', { inst: JAN, kaufAktiv: true }, JAN); p('In 2.2.0 gekauft → Pro bleibt beim Update, auch wenn Google Play den Kauf einmal nicht findet', g === 'kauf' && (await neu({ inst: JAN, letzte: UPD, kaufAktiv: false }, UPD)) === 'kauf'); await start(store({ inst: JAN, letzte: UPD, status: 'wirft' }), uhr(UPD)); p('... und ohne Internet', (await pro()) === 'kauf' && (await anlegen('M')) === 'gespeichert');
  for (const [n, d] of [['richtig', UPD], ['zurückgestellt', ZUR], ['vorgestellt', VORG]]) {
   for (const v of ['v202', 'v210', 'v220']) { await alt(v, { inst: DEZ }, DEZ, 1); p('Neues Handy mit Google-Sicherung aus ' + v + ', Uhr ' + n + ' → Pro', (await neu({ inst: d, vorher: false }, d)) === 'bestand'); }
   await alt('v220', { inst: JAN }, JAN, 1); p('... Sicherung eines kostenlosen Nutzers, Uhr ' + n + ' → kein Pro', (await neu({ inst: d, vorher: false }, d)) === 'kostenlos'); }
 },
 // Update, das 2.2.1 überspringt (versionCode 15), Uhr richtig, zurück, vor; dazu Abbruch beim ersten Start.
 async ueberspringen() {
  const tag = 86400000, DEZ = T('2026-12-10T10:00:00Z'), JAN = T('2027-01-05T10:00:00Z'), UPD = T('2027-02-20T10:00:00Z'); const uhr = (d) => ({ versatz: d - Date.now() });
  const alt = async (v, st, d, daten = 0) => { www = V[v]; await frisch(store(st), uhr(d)); for (let k = 1; k <= daten; k++) await ev(`window.api.saveAbo(${JSON.stringify(abo(k))})`); www = V.neu; };
  for (const [n, d] of [['richtig', DEZ], ['zurückgestellt', T('2020-01-01T10:00:00Z')], ['vorgestellt', T('2027-06-01T10:00:00Z')]]) for (const [v, daten] of [['v202', 1], ['v202', 0], ['v210', 0], ['v220', 1]]) {
   const inst = v === 'v220' && n === 'vorgestellt' ? DEZ : d;
   // Gespeichertes Pro bleibt; Spuren aus 2.0.2 zählen nur bei glaubhaftem Datum; 2.1.0 mit vorgestellter Uhr hatte kein Pro.
   const pr = v === 'v220' || n === 'richtig' || (v === 'v210' && n === 'zurückgestellt'), soll = pr ? 'bestand' : 'kostenlos', wort = pr ? 'Pro' : 'kein Pro (Support)';
   await alt(v, { inst }, inst, daten); await start(store({ inst, letzte: UPD, vorher: true, code: 14 }), uhr(UPD)); p(`${v} (${daten} Eintrag) direkt auf die Version nach 2.2.1, Uhr ${n}: ${wort}`, (await pro()) === soll);
   await alt(v, { inst }, inst, daten); for (let k = 0; k < 2; k++) { await start(store({ inst, letzte: UPD, vorher: true, installation: 'haengt', status: 'haengt' }), { ...uhr(UPD), kurz: true }); await warte(3300); }
   await start(store({ inst, letzte: UPD, vorher: true }), uhr(UPD)); p(`... Update auf 2.2.1 zweimal vor der Antwort abgebrochen, Uhr ${n}: ${wort}`, (await pro()) === soll && (await anzahl()) === daten);
  }
  await alt('v220', { inst: JAN }, JAN, 3); await start(store({ inst: JAN, letzte: UPD, vorher: true, code: 14 }), uhr(UPD)); p('2.2.0 nach dem Stichtag kostenlos, direkt auf die nächste Version: kein Pro', (await pro()) === 'kostenlos' && (await anlegen('X')) === 'kauffenster');
 },
 // Fehler 2 und 3 aus PRUEFBERICHT-2.2.1.md
 async schenken() {
  const INST = T('2026-12-26T10:00:00Z'), UPD = T('2027-02-20T10:00:00Z');
  await frisch(store({ inst: INST, letzte: UPD, code: 14 })); p('F2a: 2.2.1 am 26.12. geladen, erst nach dem nächsten Update geöffnet: kein Pro', (await pro()) === 'kostenlos', await status());
  await frisch(store({ inst: INST })); for (const x of [1, 2, 3]) await anlegen('A' + x); await start(store({ inst: INST, letzte: UPD, vorher: true, code: 14 })); p('F2b: kostenlos genutzt, Update: kein Pro', (await pro()) === 'kostenlos' && (await anzahl()) === 3); await frisch(store({ inst: INST, letzte: UPD, code: 14 })); p('F2b: ... App-Daten gelöscht: kein Pro', (await pro()) === 'kostenlos' && (await anzahl()) === 0);
  await frisch(store({ inst: T('2020-01-01T10:00:00Z'), letzte: UPD, code: 14 })); p('F2c: Uhr bei der Installation auf 2020: kein Pro', (await pro()) === 'kostenlos');
  const DEZ = T('2026-12-10T10:00:00Z'); await frisch(store({ inst: DEZ })); const g1 = await pro(); await start(store({ inst: DEZ, letzte: UPD, vorher: true, code: 14 })); const g2 = await pro(); await frisch(store({ inst: DEZ, letzte: UPD, code: 14 })); p('Fall c (Loch 1): Uhr vor der Installation auf den 10.12. zurückgestellt, Update, App-Daten gelöscht: kein Pro', [g1, g2, await pro()].every((x) => x === 'kostenlos') && (await anlegen('A1')) === 'gespeichert' && (await anlegen('A2')) === 'gespeichert' && (await anlegen('A3')) === 'gespeichert' && (await anlegen('A4')) === 'kauffenster', await status());
  await frisch(store({ inst: DEZ, letzte: UPD })); p('Loch 4 und 5: Datum vor dem Stichtag, aber keine Spur: kein Pro', (await pro()) === 'kostenlos');
  for (const inst of [INST, T('2026-12-28T10:00:00Z')]) {
   await frisch(store({ inst, installation: 'haengt', status: 'haengt' }), { kurz: true }); const r = await anlegen('Früh'); p('F3: erster Start, nichts antwortet: Eintrag geht, Stand offen', r === 'gespeichert' && (await pro()) === 'unklar', r);
   p('F3: ... auf dem Gerät steht „offen“, nicht Pro', await ev(`(()=>{const x=JSON.parse(localStorage.getItem('abo-warner:pro-status'));return !!x.herkunftOffen&&!x.bestand&&!x.herkunftGeprueft})()`));
   await start(store({ inst, vorher: true })); p('F3: ... beendet, nächster Start: kein Pro', (await pro()) === 'kostenlos' && (await anzahl()) === 1, await status());
   await start(store({ inst, neuesHandy: true })); p('F3: ... auch nicht mit Google-Sicherung auf neuem Handy', (await pro()) === 'kostenlos');
  }
 },
 // Fehler 4 und 7: langsamer oder fehlender Play Store
 async langsam() {
  for (const ms of [1000, 2500, 5000, 9000, 14000]) { await frisch(store({ status: 'haengt' }), { kurz: true }); await ev(`setTimeout(()=>{window.__st.status='ok'},${ms})`); const w = []; const t = Date.now(); while (Date.now() - t < ms + 2500 || w.length < 6) { const r = await anlegen('L' + w.length); w.push(r); if (await dialog()) await zu(); if (await formular()) await ev(`document.getElementById('btn-modal-schliessen').click()`); }
   p(`F4: Play Store antwortet nach ${ms / 1000} s: genau 3 Einträge, nie gesperrt davor`, (await anzahl()) === 3 && w.slice(0, 3).every((x) => x === 'gespeichert') && w.slice(3).every((x) => x.startsWith('kauffenster')), w.length + ' Versuche, ' + (await pro())); }
  // Eingaben bleiben, App bleibt bedienbar
  await frisch(store()); await sicherung(2); await start(store({ status: 'haengt' }), { kurz: true }); await oeffne(); await fuelle('Meine Eingabe'); await ev(`window.api.saveAbo(${JSON.stringify(abo(9))})`);
  let t = Date.now(); await ev(`(()=>{const b=document.getElementById('btn-speichern');for(let i=0;i<10;i++)b.click();})()`); await bis(() => ev(KF)); p('F4: Speichern beim 4. Eintrag ohne Antwort: Kauf-Fenster nach höchstens 4 s, nur eins trotz 10 Tipps', Date.now() - t < 4500 && (await ev(`document.querySelectorAll('.pro-dialog').length`)) === 1 && (await anzahl()) === 3, Date.now() - t + ' ms');
  await zu(); p('F4: ... „Nicht jetzt“: Formular offen, Eingaben da', await formular() && (await ev(`['input-name','input-kosten','input-frist','input-datum-iso'].map(i=>document.getElementById(i).value).join('|')`)) === 'Meine Eingabe|9,99|14|2028-01-15');
  await ev(`document.querySelector('#btn-speichern').click()`); await bis(() => ev(KF)); await ev(`window.__st.kaufAktiv=true;window.__st.status='ok'`); await bis(async () => !(await formular())); p('F4: ... Käufer, Google Play antwortet erst bei offenem Kauf-Fenster: Fenster zu, Eintrag gespeichert', !(await dialog()) && (await anzahl()) === 4 && (await pro()) === 'kauf' && await ev(`window.api.loadAbos().then(a=>a.filter(x=>x.name==='Meine Eingabe').length===1)`));
  await frisch(store()); await sicherung(3); await start(store({ status: 'haengt' }), { kurz: true }); await ev(`(()=>{const b=document.getElementById('btn-neues-abo');for(let i=0;i<30;i++)b.click();})()`); await bis(() => ev(KF)); await warte(400); p('F4: 30-mal „+“ ohne Antwort: ein Kauf-Fenster', (await ev(`document.querySelectorAll('.pro-dialog').length`)) === 1 && !(await formular())); await zu();
  await klick('.abo-karte .edit-btn'); await ev(`document.querySelector('[data-feld=name]').value='Geändert'`); await klick('.save-btn'); p('F4: ... Bearbeiten geht ohne Play Store', await bis(() => ev(`window.api.loadAbos().then(a=>a.length===3&&a.some(x=>x.name==='Geändert'))`)));
  // Fehler 7
  for (const [n, o] of [['antwortet nie', { status: 'haengt' }], ['kein Internet', { status: 'wirft' }], ['Play Store abgeschaltet', { kaufAktiv: null }]]) {
   await frisch(store()); for (const x of [1, 2]) await anlegen('A' + x); for (let k = 0; k < 2; k++) await start(store(o)); const w = [await anlegen('A3'), await anlegen('A4')]; await zu(); p(`F7: kostenlos bekannt, ${n}: 3. geht, 4. gesperrt, Statuszeile kostenlos`, w[0] === 'gespeichert' && w[1] === 'kauffenster' && (await pro()) === 'kostenlos' && (await anzahl()) === 3, await status());
   await frisch(store({ kaufAktiv: true })); await sicherung(5); await start(store({ ...o, installation: 'haengt' })); p(`F7: Käufer, ${n}: Pro bleibt, 6. Eintrag geht`, (await pro()) === 'kauf' && (await anlegen('P')) === 'gespeichert' && (await anzahl()) === 6);
  }
 },
 async texte() {
  for (const l of ['de-DE', 'en-US', 'es-ES', 'fr-FR', 'pt-BR']) { const k = l.slice(0, 2); console.log('\n=== ' + k);
   for (const b of [320, 360]) { await c('Emulation.setDeviceMetricsOverride', { width: b, height: 740, deviceScaleFactor: 2, mobile: true }); await frisch(store(), { sprache: l });
    if (await ev('document.documentElement.lang') !== k) { await ev(`localStorage.setItem('abo-warner:sprache','${k}')`); await start(store(), { sprache: l }); }
    if (b === 320) console.log('0: ' + await status()); for (const i of [1, 2, 3]) { await ev(`window.api.saveAbo(${JSON.stringify(abo(i))}).then(()=>window.zeigeAbos())`); if (b === 320) console.log(i + ': ' + await status()); if (i === 3) { await oeffne(); const L = await ev(layoutPruefung(b)); p(`${k} ${b}px Kauf-Fenster Layout`, L.length === 0, L);
     const rand = await ev(`(()=>{const b=document.querySelector('.pro-kaufen-btn'),r=document.createRange();r.selectNodeContents(b);const t=r.getBoundingClientRect(),k=b.getBoundingClientRect();return [t.top-k.top,k.bottom-t.bottom,t.left-k.left,k.right-t.right].map(Math.round)})()`); p(`${k} ${b}px K7 Kaufen-Knopf: Rand oben/unten mindestens 6 px, seitlich 8 px`, rand[0] >= 6 && rand[1] >= 6 && rand[2] >= 8 && rand[3] >= 8, rand);
     for (const erg of ['ausstehend', 'ungeprueft']) { await ev(`window.__st.kaufe='${erg}'`); await klick('.pro-kaufen-btn', 250); const M = await ev(layoutPruefung(b)); p(`${k} ${b}px Meldung ${erg}`, M.length === 0 && (await meldung()).length > 30, b === 320 ? await meldung() : M); } if (b === 320) console.log((await dialog()).replace(/\n+/g, ' | ')); const { data } = await c('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${bilder}/${k}-${b}.png`, Buffer.from(data, 'base64')); await zu(); } }
    p(`${k} ${b}px Sicherung mit 12: Kauf-Fenster`, (await waehle(12)) === 'kauffenster'); { const M = await ev(layoutPruefung(b)); p(`${k} ${b}px Kauf-Fenster zur Sicherung: Layout, Zahl und Grenze genannt`, M.length === 0 && /12/.test(await dialog()) && /3/.test(await dialog()), b === 320 ? (await dialog()).split('\n').filter(Boolean)[1] : M); const { data } = await c('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${bilder}/sicherung-${k}-${b}.png`, Buffer.from(data, 'base64')); await zu(); }
    { const M = await ev(layoutPruefung(b)); p(`${k} ${b}px Hinweis danach: Layout`, M.length === 0, M); }
    await start(store({ kaufAktiv: true }), { sprache: l }); for (const i of [4, 5]) await ev(`window.api.saveAbo(${JSON.stringify(abo(i))})`); for (let i = 0; i < 3; i++) await start(store(), { sprache: l }); if (b === 320) console.log('5: ' + await status());
    await ev(`document.getElementById('pro-bereich').scrollIntoView()`); const L = await ev(layoutPruefung(b)); p(`${k} ${b}px Statuszeile über der Grenze Layout`, L.length === 0, L);
    if (b === 320) { await klick('#btn-hilfe'); const h = await ev(`[...document.querySelectorAll('#hilfe-modal-overlay details')].map(d=>d.textContent).find(x=>/\\bPro\\b.*(GPA)/s.test(x)).replace(/\\s+/g,' ')`); p(`${k} Hilfe: Zahl 3 eingesetzt, kein Platzhalter`, /\b3\b/.test(h) && !/[{}]/.test(h)); const ganz = await ev(`document.documentElement.textContent`); p(`${k} keine Platzhalter und kein fester Preis auf der Seite`, !/\{\w+\}/.test(ganz) && !/4[.,]99/.test(ganz)); } } }
 } };
try { for (const g of gruppe.split(',')) { console.log('##', g); await G[g](); } } catch (e) { nein++; console.log('ABBRUCH', e.stack); }
console.log(`Ergebnis ${gruppe}: ${ok} ok, ${nein} Fehler; JavaScript-Fehler: ${jsFehler.length}`, [...new Set(jsFehler)].slice(0, 5));
ws.close(); ch.kill(); srv.close(); process.exit(nein || jsFehler.length ? 1 : 0);

