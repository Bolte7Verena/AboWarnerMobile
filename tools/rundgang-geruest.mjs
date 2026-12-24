// Gerüst für Browser-Prüfläufe (tools/rundgang.mjs, tools/pruefen-fix3.mjs): Chrome ohne Fenster und ein
// nachgebautes Android-Handy (Dateien, Benachrichtigungen, Kauf, Mail, Teilen, Texterkennung).
// Umgebung: AWP_WEB = Web-Teil (www oder entpackt aus dem Paket: base/assets/public),
//           AWP_ARBEIT = Ordner für Bilder und Zwischendateien (Vorgabe: Temp-Ordner, nie im Projekt)
import { raeumeProfilAuf } from './testprofil.mjs';
import { spawn } from 'child_process'; import http from 'http'; import fs from 'fs'; import path from 'path'; import os from 'os';
import { layoutPruefung } from './layout-pruefung.mjs';
export const WWW = path.resolve(process.env.AWP_WEB || 'www').replace(/\\/g, '/');
export const S = path.resolve(process.env.AWP_ARBEIT || path.join(os.tmpdir(), 'awp-rundgang')).replace(/\\/g, '/'); fs.mkdirSync(S, { recursive: true });
let laufzeit = 1000; // ms seit dem Einschalten des Handys; zwischen zwei Starts vergehen 10 s oder st.spaeter
export const warte = (ms) => new Promise((r) => setTimeout(r, ms));
let ok = 0, nein = 0; export const p = (n, w, i = '') => { w ? ok++ : nein++; console.log((w ? 'ok     ' : 'FEHLER ') + n + (i !== '' && (!w || typeof i === 'string') ? '  => ' + (typeof i === 'string' ? i : JSON.stringify(i)).slice(0, 600) : '')); return !!w; };
export const notiz = (t) => console.log('INFO   ' + t);
// Handy-Nachbau: Dateien liegen unter "FS:<ordner>/<name>" im localStorage und bleiben über Starts erhalten.
function geraet(st, versatz) {
  if (!location.protocol.startsWith('http')) return;
  if (versatz) { const D = Date; window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(D.now() + versatz); } static now() { return D.now() + versatz; } }; }
  window.CapacitorCustomPlatform = { name: 'android' }; const auf = window.__auf = []; window.__st = st; window.__fs = st.fs || {};
  const L = localStorage, K = (o) => 'FS:' + (o.directory || 'DATA') + '/' + o.path;
  const dateien = () => Object.keys(L).filter((k) => k.startsWith('FS:DATA/')).map((k) => k.slice(8));
  let n = null;
  if (st.neu) { try { n = JSON.parse(L.getItem('GERAET:notiz')); } catch (e) { /* neu */ } if (!n) { const s = dateien().includes('pro-status.json'); n = { ersteInstallation: st.inst, letzteAktualisierung: st.letzte || st.inst, altdaten: !s && dateien().some((x) => /^abos.*\.json$/.test(x)), vorherBenutzt: !s && L.getItem('GERAET:benutzt') === '1', festgehalten: true }; L.setItem('GERAET:notiz', JSON.stringify(n)); } }
  else n = { ersteInstallation: st.inst };
  L.setItem('GERAET:benutzt', '1');
  const f = (c, t) => { const e = new Error(t || c); e.code = c; throw e; }; const nie = () => new Promise(() => {}); const w = (ms) => new Promise((r) => setTimeout(r, ms));
  const A = {
    Kauf: { status: async () => { const s = window.__st; if (s.ms) await w(s.ms); while (window.__st.status === 'haengt') await w(30); if (window.__st.status === 'wirft') f('X'); return { ...n, kaufTest: false, kaufAktiv: window.__st.kauf ?? null, laufzeit: window.__st.laufzeit, neustarts: 1 }; }, installation: async () => window.__st.instHaengt ? nie() : ({ ...n, kaufTest: false }),
      produkt: async () => { const s = window.__st; if (s.preisMs) await w(s.preisMs); if (s.preis === 'haengt') return nie(); return s.preis ? { preis: s.preis } : f('NICHT_ERREICHBAR'); }, kaufe: async () => { if (window.__st.kaufe === 'haengt') return nie(); if (window.__st.kaufe === 'gekauft') window.__st.kauf = true; return { ergebnis: window.__st.kaufe }; }, wiederherstellen: async () => window.__st.kauf == null ? f('NICHT_ERREICHBAR') : ({ kaufAktiv: window.__st.kauf, ausstehend: !!window.__st.offen, widerrufen: false }) },
    Filesystem: {
      readFile: async (o) => { if (window.__fs.ms) await w(window.__fs.ms); if (window.__fs.liesFehler && new RegExp(window.__fs.liesFehler).test(o.path)) f('IO', 'read error'); const d = L.getItem(K(o)); return d === null ? f('OS-PLUG-FILE-0008', 'File does not exist') : { data: d }; },
      writeFile: async (o) => { if (window.__fs.ms) await w(window.__fs.ms); if (window.__fs.voll && new RegExp(window.__fs.voll).test(o.path)) f('IO', 'ENOSPC'); L.setItem(K(o), o.data); return { uri: 'file:///' + o.path }; },
      rename: async (o) => { const a = 'FS:' + o.directory + '/' + o.from; const d = L.getItem(a); if (d === null) f('OS-PLUG-FILE-0008', 'File does not exist'); L.setItem('FS:' + o.directory + '/' + o.to, d); L.removeItem(a); return {}; },
      readdir: async () => ({ files: dateien().map((name) => ({ name, type: 'file' })) }), getUri: async (o) => ({ uri: 'file:///cache/' + o.path }), deleteFile: async (o) => { L.removeItem(K(o)); return {}; } },
    LocalNotifications: { requestPermissions: async () => ({ display: 'granted' }), checkPermissions: async () => ({ display: 'granted' }), getPending: async () => ({ notifications: JSON.parse(L.getItem('GERAET:mitt') || '[]').map((x) => ({ id: x.id })) }), cancel: async (o) => { const ids = o.notifications.map((x) => x.id); L.setItem('GERAET:mitt', JSON.stringify(JSON.parse(L.getItem('GERAET:mitt') || '[]').filter((x) => !ids.includes(x.id)))); return {}; }, schedule: async (o) => { L.setItem('GERAET:mitt', JSON.stringify([...JSON.parse(L.getItem('GERAET:mitt') || '[]'), ...o.notifications])); return { notifications: [] }; } },
    MailSicherung: { ziele: async () => ({ ziele: [{ paket: 'a.b', activity: 'a.b.C', typ: 'application/json', name: 'Test-Mail', symbol: '' }] }), oeffne: async () => ({ ergebnis: 'zurueck' }) },
    Share: { share: async () => ({ activityType: 'x' }), canShare: async () => ({ value: true }) }, StoreSeite: { oeffnen: async () => ({ geoeffnet: true }) },
    TextErkennung: { erkenne: async () => ({ zeilen: st.foto || ['Musik-Abo GmbH', 'Rechnung', 'Gesamtbetrag 9,99 EUR', 'monatlich'] }), aufraeumen: async () => ({}) } };
  window.Capacitor = { PluginHeaders: Object.keys(A).map((name) => ({ name, methods: [...Object.keys(A[name]).map((m) => ({ name: m, rtype: 'promise' })), { name: 'addListener', rtype: 'callback' }, { name: 'removeListener', rtype: 'callback' }, { name: 'removeAllListeners', rtype: 'promise' }] })),
    nativePromise: async (pl, m, o) => { auf.push({ m: pl + '.' + m, o: pl === 'Filesystem' && o?.data ? { ...o } : o }); return A[pl]?.[m] ? A[pl][m](JSON.parse(JSON.stringify(o ?? {}))) : {}; }, nativeCallback: (pl, m, o, cb) => { if (pl === 'Kauf') window.__hoerer = cb; return 'cb'; } };
}
export async function oeffneBrowser() {
  const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' }; const www = WWW;
  const srv = http.createServer((q, r) => fs.readFile(path.join(www, q.url.split('?')[0] === '/' ? 'index.html' : q.url.split('?')[0]), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(q.url.split('?')[0])] || 'text/html', 'Cache-Control': 'no-store' }); r.end(d); })); await new Promise((r) => srv.listen(0, r)); const URL0 = `http://localhost:${srv.address().port}/`;
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'awp-eigen-')); const ch = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  raeumeProfilAuf(prof, ch);
  const u = await new Promise((r) => { let b = ''; ch.stderr.on('data', (d) => { b += d; const m = /ws:\/\/\S+/.exec(b); if (m) r(m[0]); }); }); const ws = new WebSocket(u); await new Promise((r) => { ws.onopen = r; });
  let id = 0; const pend = new Map(), fehler = []; ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { const [a, b] = pend.get(m.id); pend.delete(m.id); m.error ? b(new Error(m.error.message)) : a(m.result); } else if (m.method === 'Runtime.exceptionThrown') fehler.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); };
  const send = (method, params = {}, sessionId) => new Promise((a, b) => { pend.set(++id, [a, b]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' }); const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true }); const c = (m, q) => send(m, q, sessionId); for (const d of ['Page', 'Runtime', 'DOM']) await c(d + '.enable');
  const ev = async (x) => { const r = await c('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text) + '\n' + x.slice(0, 160)); return r.result.value; };
  const bis = async (x, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { try { const v = await ev(x); if (v) return v; } catch (e) { /* lädt */ } await warte(30); } return false; };
  let skript = null; const B = { ev, bis, c, fehler, breite: 360,
    async groesse(b, h = 740) { B.breite = b; await c('Emulation.setDeviceMetricsOverride', { width: b, height: h, deviceScaleFactor: 2, mobile: true }); },
    async sprache(l) { await c('Emulation.setLocaleOverride', { locale: l }); await c('Emulation.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (Linux; Android 14) Chrome', acceptLanguage: l }); },
    // Ein App-Start (neuer Prozess).
    async start(st = {}, { versatz = 0, kurz = false } = {}) { laufzeit += st.spaeter ?? 10000; const s = { neu: true, laufzeit, inst: Date.now() - 864e5, preis: '4,99 €', kaufe: 'gekauft', kauf: false, ...st }; if (skript) await c('Page.removeScriptToEvaluateOnNewDocument', { identifier: skript }); skript = (await c('Page.addScriptToEvaluateOnNewDocument', { source: `(${geraet})(${JSON.stringify(s)},${versatz})` })).identifier; await c('Page.navigate', { url: URL0 + '?' + Math.random() }); if (!(await bis(`document.readyState==='complete'&&!!window.api&&document.querySelectorAll('#stats-grid .stat-tile').length===4`, 20000))) throw new Error('App startet nicht: ' + fehler.slice(-2)); if (!kurz && s.status !== 'haengt') await bis(`!window.api.pro||window.api.pro.info().geprueft`, 20000); await warte(kurz ? 20 : 120); },
    async leer() { await c('Page.navigate', { url: 'about:blank' }); await send('Storage.clearDataForOrigin', { origin: URL0.slice(0, -1), storageTypes: 'all' }, sessionId); },
    async setze(o) { if (!(await ev('location.href')).startsWith('http')) { if (skript) { await c('Page.removeScriptToEvaluateOnNewDocument', { identifier: skript }); skript = null; } await c('Page.navigate', { url: URL0 + 'app-icon.png' }); await bis(`location.protocol==='http:'&&document.readyState==='complete'`); } await ev(`(()=>{const o=${JSON.stringify(o)};for(const k in o)o[k]===null?localStorage.removeItem(k):localStorage.setItem(k,o[k]);})()`); },
    lager: () => ev('Object.fromEntries(Object.entries(localStorage))'), abos: () => ev(`JSON.parse(localStorage.getItem('FS:DATA/abos.json')||'[]')`), grund: () => ev('window.api.pro?window.api.pro.info().grund:null'), pro: () => ev('window.api.pro.info().pro'),
    klick: async (s, w = 120) => { await ev(`(()=>{const e=document.querySelector(${JSON.stringify(s)});if(!e)throw new Error('fehlt: '+${JSON.stringify(s)});e.click();})()`); await warte(w); },
    text: (s) => ev(`(document.querySelector(${JSON.stringify(s)})?.innerText||'').trim()`), da: (s) => ev(`(()=>{const e=document.querySelector(${JSON.stringify(s)});return !!e&&!e.closest('[hidden]')})()`),
    layout: () => ev(layoutPruefung(B.breite)), mitt: () => ev(`JSON.parse(localStorage.getItem('GERAET:mitt')||'[]')`),
    async datei(sel, f) { const { root } = await c('DOM.getDocument'); const { nodeId } = await c('DOM.querySelector', { nodeId: root.nodeId, selector: sel }); await c('DOM.setFileInputFiles', { nodeId, files: [f.replace(/\//g, path.sep)] }); },
    async bild(n) { const { data } = await c('Page.captureScreenshot', { format: 'png' }); fs.mkdirSync(S + '/bilder', { recursive: true }); fs.writeFileSync(`${S}/bilder/${n}.png`, Buffer.from(data, 'base64')); },
    fuelle: (name, x = {}) => ev(`(()=>{const s=(i,v)=>{const e=document.getElementById(i);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));};s('input-name',${JSON.stringify(name)});s('input-kosten',${JSON.stringify(x.kosten || '9,99')});s('input-kategorie','Sonstiges');s('input-datum-iso','${x.datum || '2028-01-15'}');s('input-frist','${x.frist || 14}');})()`),
    async anlegen(name, x) { await B.klick('#btn-neues-abo', 0); await bis(`!!document.querySelector('.pro-dialog')||!document.getElementById('abo-modal-overlay').hidden`); if (await ev(`!!document.querySelector('.pro-dialog')`)) return 'kauf'; await B.fuelle(name, x); return B.speichere(); },
    async speichere() { await B.klick('#btn-speichern', 0); await bis(`!!document.querySelector('.pro-dialog,.meldung-overlay')||!!document.getElementById('form-fehler').textContent||document.getElementById('abo-modal-overlay').hidden`, 20000); await warte(80); return ev(`document.querySelector('.pro-dialog')?'kauf':document.getElementById('abo-modal-overlay').hidden?'ok':'offen'`); },
    async zu() { if (await ev(`!!document.querySelector('.pro-nicht-jetzt-btn')`)) await B.klick('.pro-nicht-jetzt-btn'); if (await ev(`!!document.querySelector('.meldung-ok-btn')`)) await B.klick('.meldung-ok-btn'); if (await ev(`!document.getElementById('abo-modal-overlay').hidden`)) await B.klick('#btn-modal-schliessen'); },
    async ende(name) { const f = [...new Set(fehler)]; p('keine JavaScript-Fehler', f.length === 0, f.slice(0, 4)); console.log(`ERGEBNIS ${name}: ${ok} ok, ${nein} Fehler`); ws.close(); ch.kill(); srv.close(); process.exit(nein ? 1 : 0); } };
  await B.groesse(360); await B.sprache('de-DE'); return B;
}
export const abo = (i, x = {}) => ({ id: 'abo_' + (1790000000000 + i), name: 'Vertrag ' + i, kosten: 10 + i, waehrung: 'EUR', turnus: 'Monatlich', kategorie: 'Sonstiges', naechsteZahlung: '2028-01-15', kuendigungsfristTage: 14, ...x });
export const datei = (n, d) => { fs.mkdirSync(S + '/tmp', { recursive: true }); const f = `${S}/tmp/${process.pid}-${n}`; fs.writeFileSync(f, typeof d === 'string' ? d : JSON.stringify(d, null, 2)); return f; };
