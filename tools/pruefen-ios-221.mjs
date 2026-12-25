// Prüflauf iPhone 2.2.1 (Build 8) im Browser (Chrome ohne Fenster): Kauf-Plugin nachgebaut wie
// KaufPlugin.swift (Kauf und Kaufbeleg getrennt). Grenze 3 bei unklarem Stand, späte Antworten, offline,
// Kauf mit Zeitlimit, Testumgebung, Sicherungen, Updates von echten alten Web-Teilen, Texte in 5 Sprachen
// bei 320, 360 und 390 px. Apples 90-Sekunden-Zeitlimit wird im Nachbau auf 2,5 Sekunden verkürzt.
//
// Aufruf: node tools/pruefen-ios-221.mjs <Web-Ordner> <Gruppen, mit Komma> <Arbeitsordner>
//   Gruppen: unklar, kauf, kaeufer, sicherung, update, texte
//   Arbeitsordner: für Bilder und Zwischendateien. Für "update" müssen darin v202 und v210 liegen
//                  (base/assets/public der alten Pakete aus builds/)
// Exit-Code 1, wenn eine Prüfung fehlschlägt.
import { spawn } from 'child_process';
import http from 'http';
import { raeumeProfilAuf } from './testprofil.mjs';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { layoutPruefung } from './layout-pruefung.mjs';
const gruppe = process.argv[3] || 'unklar', S = path.resolve(process.argv[4] || 'pruefung-ios-221').replace(/\\/g, '/');
const V = { neu: path.resolve(process.argv[2] || 'www').replace(/\\/g, '/'), v210: S + '/v210', v202: S + '/v202' };
let www = V.neu; const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(www, q.url === '/' ? 'index.html' : q.url.split('?')[0]); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); r.end(d); }); });
await new Promise((r) => srv.listen(0, r)); const URL0 = `http://localhost:${srv.address().port}/`;
const bilder = S + '/bilder'; fs.mkdirSync(bilder, { recursive: true });
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'awp-ios221-'));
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
// Nachbau: gleiche Antworten wie KaufPlugin.swift. haengt = antwortet nie, bis der Wert geändert wird.
function nachbau(st) {
  window.CapacitorCustomPlatform = { name: 'ios' }; window.__st = st; window.__auf = [];
  const uhr = window.setTimeout.bind(window); window.setTimeout = (f, ms, ...a) => uhr(f, ms === 90000 ? 2500 : ms, ...a);
  const da = async (feld) => { while (window.__st[feld] === 'haengt') await new Promise((r) => uhr(r, 40)); if (window.__st[feld] === 'wirft') throw new Error(feld); return window.__st[feld]; };
  const kauf = (aktiv) => ({ kaufAktiv: aktiv, widerrufen: !!window.__st.widerrufen, testInstallation: window.__st.test, ...(aktiv ? { kaufUmgebung: window.__st.test ? 'Sandbox' : 'Production' } : {}) });
  const beleg = (b) => (/^[\d.]+$/.test(b) ? { belegStatus: 'ok', beleg: b === '1.0' ? { umgebung: 'Sandbox', urspruenglicheVersion: '1.0', urspruenglichesKaufdatum: 1375340400000 } : { umgebung: 'Production', urspruenglicheVersion: b, urspruenglichesKaufdatum: Date.UTC(2026, 11, 1) } } : { belegStatus: b });
  const A = {
    // 2.1.0 (st.alt) bekam den Beleg noch zusammen mit dem Kauf.
    'Kauf.status': async () => ({ ...kauf(await da('kauf')), ...(window.__st.alt ? beleg(window.__st.beleg) : {}) }),
    'Kauf.beleg': async (o) => beleg(o.nachfragen && window.__st.nachfrage ? await da('nachfrage') : await da('beleg')),
    'Kauf.produkt': () => { if (!window.__st.preis) throw new Error('NICHT_ERREICHBAR'); return { preis: window.__st.preis }; },
    'Kauf.kaufe': async () => { const e = await da('kaufe'); if (e === 'gekauft') window.__st.kauf = true; return { ergebnis: e, ...(e === 'gekauft' ? { kaufUmgebung: window.__st.test ? 'Sandbox' : 'Production', testInstallation: window.__st.test } : {}) }; },
    'Kauf.wiederherstellen': async () => { const e = await da('sync'); return e === 'abgebrochen' ? { abgebrochen: true } : kauf(await da('kauf')); },
    'TextErkennung.erkenne': () => ({ zeilen: [] }), 'TextErkennung.aufraeumen': () => ({}) };
  window.Capacitor = { PluginHeaders: ['Kauf', 'TextErkennung'].map((name) => ({ name, methods: [...Object.keys(A).filter((k) => k.startsWith(name + '.')).map((k) => ({ name: k.split('.')[1], rtype: 'promise' })), { name: 'addListener', rtype: 'callback' }, { name: 'removeListener', rtype: 'callback' }] })),
    nativePromise: async (pl, m, o) => { window.__auf.push(pl + '.' + m + (o?.nachfragen ? '!' : '')); return A[pl + '.' + m](o); }, nativeCallback: (pl, m, o, cb) => { if (pl === 'Kauf') window.__hoerer = cb; return 'cb'; } };
}
const bis = async (f, ms = 12000) => { const s = Date.now(); while (Date.now() - s < ms) { const x = await f(); if (x) return x; await warte(40); } return false; };
let skript = null;
const store = (o = {}) => ({ kauf: false, beleg: '8', test: false, preis: '4,99\u00a0€', kaufe: 'gekauft', sync: 'ok', ...o });
const FLUG = { kauf: 'wirft', beleg: 'fehler', preis: null, sync: 'wirft' }, STUMM = { kauf: 'haengt', beleg: 'haengt' };
async function start(st, { sprache = 'de-DE' } = {}) {
  if (skript) await c('Page.removeScriptToEvaluateOnNewDocument', { identifier: skript });
  skript = (await c('Page.addScriptToEvaluateOnNewDocument', { source: `(${nachbau})(${JSON.stringify(st)})` })).identifier;
  await c('Emulation.setLocaleOverride', { locale: sprache }).catch(() => {}); await c('Page.navigate', { url: URL0 });
  await bis(() => ev(`document.readyState==='complete'&&!!window.api&&document.querySelectorAll('#stats-grid .stat-tile').length===4`).catch(() => false), 6000);
  if (![st.kauf, st.beleg].includes('haengt')) await bis(() => ev('!window.api.pro || window.api.pro.info().geprueft').catch(() => false)); await warte(120);
}
async function frisch(st, o) { await c('Page.navigate', { url: 'about:blank' }); await send('Storage.clearDataForOrigin', { origin: URL0.slice(0, -1), storageTypes: 'all' }, sessionId); await start(st, o); }
const setze = (o) => ev(`Object.assign(window.__st, ${JSON.stringify(o)})`);
const anmeldefenster = () => ev(`window.__auf.filter(x=>x==='Kauf.beleg!'||x==='Kauf.wiederherstellen').length`);
const zurueck = () => ev(`document.dispatchEvent(new Event('visibilitychange'))`);
const danke = () => ev(`document.querySelector('.modal-overlay:not([hidden]) .bestaetigung-dialog:not(.pro-dialog)')?.innerText||''`);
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
const drei = async (o) => { await frisch(store(o)); for (const i of [1, 2, 3]) await ev(`window.api.saveAbo(${JSON.stringify(abo(i))}).then(()=>window.zeigeAbos())`); };
const foto = async (name) => { const { data } = await c('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${bilder}/ios-${name}.png`, Buffer.from(data, 'base64')); };
const G = {
 async unklar() {
  for (const [n, o] of [['Apple antwortet nie', STUMM], ['Beleg hängt', { beleg: 'haengt' }], ['Kaufabfrage hängt', { kauf: 'haengt' }], ['offline', FLUG], ['Beleg ungeprüft', { beleg: 'ungeprueft' }]]) {
   await frisch(store(o)); const w = []; for (let i = 1; i <= 4; i++) w.push(await anlegen('A' + i)); p(`Erste Installation, ${n}: 3 gehen, beim 4. kommt das Kauf-Fenster`, w.join() === 'gespeichert,gespeichert,gespeichert,kauffenster' && (await anzahl()) === 3 && !(await formular()), w); p('... kein Anmeldefenster von allein', (await anmeldefenster()) === 0); await zu();
   await start(store(o)); p('... nach Neustart ebenso', (await anlegen('X')) === 'kauffenster' && (await anzahl()) === 3); await zu(); }
  await bis(() => ev('window.api.pro.info().geprueft'), 17000); p('Statuszeile bei unklarem Stand: 3 von 3, beide Knöpfe', /3 von 3/.test(await status()) && await ev(`!document.getElementById('btn-pro-freischalten').hidden&&!document.getElementById('btn-pro-wiederherstellen').hidden`), await status());
  await drei(STUMM); const t = Date.now(); await oeffne(); p('Ohne Antwort steht das Kauf-Fenster nach höchstens 4 s', !!(await dialog()) && Date.now() - t < 4500, Date.now() - t + ' ms');
  await setze({ kauf: false, beleg: '5' }); await bis(async () => !(await dialog())); p('Käufer, Apple antwortet erst bei offenem Kauf-Fenster: Fenster zu, Formular auf, Pro', (await pro()) === 'bestand' && await bis(formular));
  await drei({ beleg: 'fehler' }); await setze({ beleg: '6' }); await zurueck(); await bis(async () => (await pro()) === 'bestand', 3000); p('Zurück in die App: fragt von allein nach, Pro da, ohne Anmeldefenster', (await pro()) === 'bestand' && (await anmeldefenster()) === 0);
  await drei({ beleg: 'fehler' }); await setze({ beleg: '6' }); p('Vor dem 4. Eintrag: fragt von allein nach, Formular statt Kauf-Fenster', (await oeffne()) === 'formular' && (await anmeldefenster()) === 0);
  await drei({ kauf: 'haengt', beleg: 'haengt' }); await ev(`(()=>{const b=document.getElementById('btn-neues-abo');for(let i=0;i<20;i++)b.click();})()`); await bis(() => ev(KF)); await warte(300); p('20-mal „+“: genau ein Kauf-Fenster', (await ev(`document.querySelectorAll('.pro-dialog').length`)) === 1);
 },
 async kauf() {
  await drei(); await oeffne(); p('Kauf-Fenster zeigt Preis und Hinweis für frühere Käufer', /4,99/.test(await dialog()) && /Apple-Bestellnummer/.test(await dialog()) && !/Google|Android/.test(await dialog()));
  await klick('.pro-kaufen-btn', 400); p('Kauf: Danke, Pro', (await pro()) === 'kauf' && /freigeschaltet/.test(await danke())); await start(store(FLUG)); p('Flugmodus nach dem Kauf, Neustart: Pro bleibt, 4. Eintrag geht', (await pro()) === 'kauf' && (await anlegen('N4')) === 'gespeichert' && (await anzahl()) === 4);
  await drei({ kaufe: 'haengt' }); await oeffne(); await klick('.pro-kaufen-btn', 200); p('Während des Kaufs: Knöpfe gesperrt', await ev(`document.querySelector('.pro-nicht-jetzt-btn').disabled`)); await bis(async () => (await meldung()).length > 10, 6000); p('Kauf antwortet nicht: Fenster wieder bedienbar, Meldung „noch nicht abgeschlossen“', /noch nicht abgeschlossen/.test(await meldung()) && !(await ev(`document.querySelector('.pro-nicht-jetzt-btn').disabled`)), await meldung());
  await setze({ kaufe: 'gekauft' }); await bis(async () => (await pro()) === 'kauf', 3000); p('... Kauf wird danach doch fertig: Fenster zu, ein Danke, Pro', !(await dialog()) && (await ev(`document.querySelectorAll('.bestaetigung-overlay').length`)) === 1 && /freigeschaltet/.test(await danke())); await start(store(FLUG)); p('... gespeichert, auch offline', (await pro()) === 'kauf');
  await drei({ kaufe: 'haengt' }); await oeffne(); await klick('.pro-kaufen-btn', 200); await ev(`window.__hoerer({kaufAktiv:true,widerrufen:false,testInstallation:false,kaufUmgebung:'Production'})`); await warte(400); p('Kauf kommt als Ereignis, während die App noch wartet: Fenster zu, ein Danke', !(await dialog()) && (await pro()) === 'kauf' && (await ev(`document.querySelectorAll('.bestaetigung-overlay').length`)) === 1); await setze({ kaufe: 'gekauft' }); await warte(400); p('... kein zweites Danke', (await ev(`document.querySelectorAll('.bestaetigung-overlay').length`)) === 1);
  for (const x of ['abgebrochen', 'ausstehend', 'fehler']) { await drei({ kaufe: x }); await oeffne(); await klick('.pro-kaufen-btn', 300); p(`Kauf „${x}“: kein Pro, Fenster bleibt`, !!(await dialog()) && (await pro()) === 'kostenlos', await meldung() || '(keine Meldung)'); }
  await drei({ sync: 'haengt' }); await klick('#btn-pro-wiederherstellen', 100); await bis(() => ev(`!document.getElementById('btn-pro-wiederherstellen').disabled`), 8000); p('Wiederherstellen hängt: Knopf wieder frei, Meldung', /App Store/.test(await ev(`document.getElementById('pro-meldung').textContent`)), await ev(`document.getElementById('pro-meldung').textContent`));
  await setze({ kauf: true, sync: 'ok' }); await bis(async () => (await pro()) === 'kauf', 3000); p('... kommt der Kauf danach doch: Pro', (await pro()) === 'kauf');
  await drei({ sync: 'abgebrochen' }); await klick('#btn-pro-wiederherstellen', 500); p('Anmeldung abgebrochen: keine Meldung, kein zweites Anmeldefenster', (await ev(`document.getElementById('pro-meldung').textContent`)) === '' && !(await ev(`window.__auf.includes('Kauf.beleg!')`)), await ev(`document.getElementById('pro-meldung').textContent+' | '+window.__auf.join(' ')`));
  await drei(); await klick('#btn-pro-wiederherstellen', 500); p('Nichts gefunden: Mailadresse und Apple-Bestellnummer', /Apple-Bestellnummer.*kontakt@appvektor\.com/.test(await ev(`document.getElementById('pro-meldung').textContent`)));
  await drei({ beleg: 'fehler', nachfrage: '5' }); await oeffne(); await klick('.pro-wiederherstellen-btn', 500); p('Käufer tippt im Kauf-Fenster auf Wiederherstellen: Pro über den Kaufbeleg', (await pro()) === 'bestand' && !(await dialog()));
 },
 async kaeufer() {
  await drei({ beleg: '1.0', test: true }); p('TestFlight und App-Prüfung: Kauf-Fenster beim 4. Eintrag', (await oeffne()) === 'kauffenster'); await klick('.pro-kaufen-btn', 400); p('... Testkauf geht', (await pro()) === 'kauf'); await start(store({ beleg: '1.0', test: true, kauf: true })); p('... bleibt nach Neustart', (await pro()) === 'kauf'); await start(store()); p('... gilt nicht in der Store-Version', (await pro()) === 'kostenlos' && (await anzahl()) === 3 && (await oeffne()) === 'kauffenster');
  await frisch(store({ beleg: '1.0', test: true, kauf: true })); p('Neuinstallation: Testkauf kommt von allein zurück', (await pro()) === 'kauf' && (await anmeldefenster()) === 0);
  for (const b of ['1', '5', '7']) { await frisch(store({ beleg: b })); p(`Neuinstallation, zuerst Build ${b} gekauft: Pro`, (await pro()) === 'bestand'); }
  for (const b of ['8', '9', 'nichtVerfuegbar']) { await frisch(store({ beleg: b })); p(`Neuinstallation, Beleg ${b}: kein Pro`, (await pro()) === 'kostenlos'); }
  await drei({ kauf: true }); await ev(`window.api.saveAbo(${JSON.stringify(abo(4))})`); await start(store({ widerrufen: true })); p('Erstattung: Pro endet, alle 4 Einträge da, 5. gesperrt', (await pro()) === 'kostenlos' && (await anzahl()) === 4 && (await oeffne()) === 'kauffenster', await status()); await zu();
  await klick('.abo-karte .edit-btn'); await ev(`document.querySelector('[data-feld=name]').value='Geändert'`); await klick('.save-btn', 400); p('... Bearbeiten geht', await bis(() => ev(`window.api.loadAbos().then(a=>a.length===4&&a.some(x=>x.name==='Geändert'))`)));
  await drei({ beleg: '5' }); await oeffne(); await fuelle('Betrag'); await ev(`(()=>{const e=document.getElementById('input-kosten');e.value='';for(const z of '1,2,3'){e.value+=z;e.dispatchEvent(new Event('input',{bubbles:true}));}e.dispatchEvent(new Event('change',{bubbles:true}));e.dispatchEvent(new Event('blur'));})()`); const r = await speichere(); p('Betrag „1,2,3“: Hinweis, nichts gespeichert', /formular offen: .{10,}/.test(r) && (await anzahl()) === 3, r);
 },
 async sicherung() {
  await drei(); let r = await waehle(12); p('Sicherung mit 12 ohne Pro: Kauf-Fenster, nichts geändert', r === 'kauffenster' && (await anzahl()) === 3 && /12/.test(await dialog()) && /Apple-Bestellnummer/.test(await dialog())); await zu();
  await frisch(store(FLUG)); r = await waehle(4); p('Offline, leere App, Sicherung mit 4: Kauf-Fenster', r === 'kauffenster' && (await anzahl()) === 0); await zu(); r = await waehle(3); p('... mit 3 geht', r === 'rückfrage'); await klick('.bestaetigung-ok-btn', 400); p('... 3 da', (await anzahl()) === 3);
  await frisch(store({ beleg: '5' })); await waehle(12); await klick('.bestaetigung-ok-btn', 500); p('Käufer: 12 wieder da', (await anzahl()) === 12);
  await frisch(store({ beleg: 'fehler' })); await setze({ beleg: '5' }); r = await waehle(12); p('Käufer, Beleg kam beim Start nicht: fragt nach, Rückfrage statt Kauf-Fenster', r === 'rückfrage');
 },
 async update() {
  for (const v of ['v202', 'v210']) for (const [n, o] of [['online', {}], ['offline', FLUG], ['Apple antwortet nie', STUMM]]) {
   www = V[v]; await frisch(store(v === 'v210' ? { beleg: '7', alt: true } : {})); for (const i of [1, 2, 3, 4, 5]) await ev(`window.api.saveAbo(${JSON.stringify(abo(i))})`); www = V.neu;
   await start(store({ beleg: v === 'v210' ? '7' : '4', ...o })); p(`${v} mit 5 Einträgen, Update, ${n}: Pro, alles da`, (await pro()) === 'bestand' && (await anzahl()) === 5, await danke()); await ev(`document.querySelector('.modal-overlay:not([hidden]) .btn-primary')?.click()`); await warte(200); p('... 6. Eintrag geht', (await anlegen('Neu')) === 'gespeichert' && (await anzahl()) === 6);
  }
  www = V.v210; await frisch(store({ alt: true })); www = V.neu; await start(store()); p('Stand aus 2.1.0, aber Build 8 im Beleg: kein Pro', (await pro()) === 'kostenlos');
 },
 async texte() {
  for (const l of ['de-DE', 'en-US', 'es-ES', 'fr-FR', 'pt-BR']) { const k = l.slice(0, 2); for (const b of [320, 360, 390]) {
   await c('Emulation.setDeviceMetricsOverride', { width: b, height: 740, deviceScaleFactor: 2, mobile: true }); const gut = async (n, x = true) => { const L = await ev(layoutPruefung(b)); p(`${k} ${b}px ${n}`, L.length === 0 && x, L); };
   await frisch(store({ kaufe: 'ausstehend' }), { sprache: l }); if (await ev('document.documentElement.lang') !== k) { await ev(`localStorage.setItem('abo-warner:sprache','${k}')`); await start(store({ kaufe: 'ausstehend' }), { sprache: l }); }
   for (const i of [1, 2, 3]) await ev(`window.api.saveAbo(${JSON.stringify(abo(i))}).then(()=>window.zeigeAbos())`);
   await oeffne(); await gut('Kauf-Fenster', !/google|android/i.test(await dialog())); await foto(`${k}-${b}-kauf`); await klick('.pro-kaufen-btn', 250); await gut('Meldung ausstehend', (await meldung()).length > 30); await klick('.pro-wiederherstellen-btn', 400); await gut('Meldung nicht gefunden', /kontakt@appvektor\.com/.test(await meldung())); await foto(`${k}-${b}-nichtgefunden`);
   p(`${k} ${b}px alle Knöpfe erreichbar`, await ev(`(()=>{const d=document.querySelector('.pro-dialog'),b=d.querySelector('.pro-nicht-jetzt-btn');b.scrollIntoView();const r=b.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight})()`)); await zu();
   p(`${k} ${b}px Sicherung mit 12`, (await waehle(12)) === 'kauffenster'); await gut('Kauf-Fenster zur Sicherung, Mailadresse genau einmal', /12/.test(await dialog()) && (await dialog()).split('kontakt@').length === 2); await foto(`${k}-${b}-sicherung`); await zu();
   await klick('#btn-pro-wiederherstellen', 400); await ev(`document.getElementById('pro-bereich').scrollIntoView()`); await gut('Statuszeile mit Meldung');
   await klick('#btn-hilfe'); await ev(`document.querySelectorAll('#hilfe-modal-overlay details').forEach(d=>{d.open=true})`); await gut('Hilfe offen'); await ev(`[...document.querySelectorAll('#hilfe-modal-overlay details')].find(d=>/Pro\\b/.test(d.querySelector('summary').textContent)).scrollIntoView()`); await foto(`${k}-${b}-hilfe`);
   const h = await ev(`document.getElementById('hilfe-modal-overlay').textContent`); p(`${k} ${b}px Hilfe ohne Android und Google`, !/android|google|GPA/i.test(h) && !/\{\w+\}/.test(h));
   const alles = await ev(`document.documentElement.textContent.replace(/<!--.*?-->/gs,'')`); p(`${k} ${b}px ganze Seite samt Datenschutz ohne Android und Google`, !/android|google|play store/i.test(alles), (alles.match(/.{30}(android|google|play store).{30}/i) || [''])[0]);
  } }
 } };
try { for (const g of gruppe.split(',')) { console.log('##', g); await G[g](); } } catch (e) { nein++; console.log('ABBRUCH', e.stack); }
console.log(`Ergebnis ${gruppe}: ${ok} ok, ${nein} Fehler; JavaScript-Fehler: ${jsFehler.length}`, [...new Set(jsFehler)].slice(0, 5));
ws.close(); ch.kill(); srv.close(); process.exit(nein || jsFehler.length ? 1 : 0);

