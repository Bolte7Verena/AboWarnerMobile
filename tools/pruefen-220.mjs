// Prüflauf 2.2.0, Auftrag 1: alle neuen/geänderten Ansichten in 5 Sprachen bei 320, 360 und 390 px,
// dazu die Abläufe "Per E-Mail sichern", "Sicherung erstellen", Wiederherstellen aus einer
// Mail-Datei und die Sicherungs-Erinnerung. Läuft gegen das fertige www/ (vorher `npm run build`,
// `node serve.mjs`, Port 4173) in Chrome ohne Fenster.
//
// Vor dem Laden setzt das Skript window.CapacitorCustomPlatform = { name: 'android' | 'ios' } und
// baut die Plugins "MailSicherung", "Share" und "Kauf" nach (Antworten steuerbar über
// window.__antwort). Dateien laufen über die Web-Fassung von @capacitor/filesystem (IndexedDB).
// Die App selbst bleibt unverändert.
//
// Ausgabe: Bilder und ergebnis.json im Zielordner (Standard: Scratchpad-Ordner aus AWP_PRUEF_ZIEL
// oder ./pruefung-220). Exit-Code 1, wenn eine Prüfung fehlschlägt.
// Aufruf: node tools/pruefen-220.mjs [Zielordner]
import { spawn } from 'child_process';
import { raeumeProfilAuf } from './testprofil.mjs';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { layoutPruefung } from './layout-pruefung.mjs';

const ZIEL = path.resolve(process.argv[2] || process.env.AWP_PRUEF_ZIEL || 'pruefung-220');
fs.mkdirSync(ZIEL, { recursive: true });
const SPRACHEN = ['de', 'en', 'es', 'fr', 'pt'];
const BREITEN = [[320, 640], [360, 740], [390, 844]];
const LOCALE = { de: 'de-DE', en: 'en-US', es: 'es-ES', fr: 'fr-FR', pt: 'pt-BR' };

function nachbauInSeite(plattform) {
    window.CapacitorCustomPlatform = { name: plattform };
    window.__aufrufe = [];
    window.__antwort = { mail: 'uebergeben', share: 'ok' };
    const antworten = {
        'Kauf.status': () => ({ kaufAktiv: true, widerrufen: false, belegStatus: 'ok', installiertAm: Date.UTC(2027, 0, 20), beleg: { umgebung: 'Production', urspruenglicheVersion: '9', urspruenglichesKaufdatum: Date.UTC(2027, 0, 20) } }),
        'Kauf.produkt': () => ({ preis: '4,99 €' }),
        'Kauf.wiederherstellen': () => ({ kaufAktiv: true, widerrufen: false }),
        'MailSicherung.verfuegbar': () => ({ verfuegbar: window.__antwort.mail !== 'kein' }),
        // Android ab vc10: eigene Auswahl (ziele) und Öffnen genau einer Activity (oeffne).
        'MailSicherung.ziele': () => ({ ziele: window.__antwort.mail === 'kein' ? [] : (window.__antwort.ziele || [{ paket: 'test.mail', activity: 'test.mail.Verfassen', typ: 'application/json', name: 'Test-Mail', symbol: '' }]) }),
        'MailSicherung.oeffne': () => {
            const a = window.__antwort.mail;
            if (a === 'nichtOeffenbar') { const e = new Error('App lässt sich nicht öffnen'); e.code = 'NICHT_OEFFENBAR'; throw e; }
            if (a === 'fehler') { const e = new Error('kaputt'); e.code = 'FEHLER'; throw e; }
            return { ergebnis: 'zurueck' };
        },
        'MailSicherung.sende': () => {
            const a = window.__antwort.mail;
            if (a === 'kein') { const e = new Error('Kein Mailprogramm'); e.code = 'KEIN_MAILPROGRAMM'; throw e; }
            if (a === 'fehler') { const e = new Error('kaputt'); e.code = 'FEHLER'; throw e; }
            return { ergebnis: a };
        },
        'Share.share': () => {
            if (window.__antwort.share === 'abbruch') throw new Error('Share canceled');
            if (window.__antwort.share === 'fehler') throw new Error('Kaputt');
            return { activityType: 'test' };
        },
        'Share.canShare': () => ({ value: true })
    };
    const methoden = (name) => Object.keys(antworten).filter((k) => k.startsWith(name + '.')).map((k) => ({ name: k.split('.')[1], rtype: 'promise' }));
    window.Capacitor = {
        PluginHeaders: ['Kauf', 'MailSicherung', 'Share'].map((name) => ({ name, methods: [...methoden(name), { name: 'addListener', rtype: 'callback' }, { name: 'removeListener', rtype: 'callback' }, { name: 'removeAllListeners', rtype: 'promise' }] })),
        nativePromise: async (plugin, methode, optionen) => {
            window.__aufrufe.push({ m: plugin + '.' + methode, o: optionen });
            const f = antworten[plugin + '.' + methode];
            return f ? f(optionen) : {};
        },
        nativeCallback: () => 'cb'
    };
}

const CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'awp-pruefen-'));
const ch = spawn(CH, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
raeumeProfilAuf(prof, ch);
const wsurl = await new Promise((r) => { let b = ''; ch.stderr.on('data', (d) => { b += d; const m = /ws:\/\/\S+/.exec(b); if (m) r(m[0]); }); });
const ws = new WebSocket(wsurl);
await new Promise((r) => { ws.onopen = r; });
let n = 0; const pend = new Map(); const seitenFehler = [];
ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pend.has(m.id)) { const [a, b] = pend.get(m.id); pend.delete(m.id); if (m.error) b(new Error(JSON.stringify(m.error))); else a(m.result); }
    else if (m.method === 'Runtime.exceptionThrown') seitenFehler.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') seitenFehler.push('console.error: ' + m.params.args.map((a) => a.value ?? a.description).join(' '));
};
const send = (method, params = {}, sessionId) => new Promise((a, b) => { const id = ++n; const tm = setTimeout(() => { pend.delete(id); b(new Error('Zeit ' + method)); }, 60000); pend.set(id, [(x) => { clearTimeout(tm); a(x); }, (e) => { clearTimeout(tm); b(e); }]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
// Zeitpunkt vor N Kalendertagen, gleiche Uhrzeit (nicht N × 24 h: über die Zeitumstellung läge das
// kurz vor Mitternacht einen Kalendertag daneben, die App zählt Kalendertage).
const vorKalendertagen = (tage) => { const d = new Date(); d.setDate(d.getDate() - tage); return d.getTime(); };

const ergebnisse = [];
let fehlerAnzahl = 0;
function pruefe(name, ok, info = '') {
    ergebnisse.push({ name, ok: !!ok, info });
    if (!ok) { fehlerAnzahl++; console.log('FEHLER', name, info); }
}

// Layout-Prüfung: siehe tools/layout-pruefung.mjs (misst gegen die eingestellte Breite).
let breite = 360;


try {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const c = (m, p) => send(m, p, sessionId);
    const ev = async (x) => { const r = await c('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
    await c('Page.enable'); await c('Runtime.enable'); await c('DOM.enable');
    await c('Emulation.setScrollbarsHidden', { hidden: true });
    await c('Emulation.setTouchEmulationEnabled', { enabled: true });
    let skript = null;
    async function plattform(p) {
        if (skript) await c('Page.removeScriptToEvaluateOnNewDocument', { identifier: skript });
        skript = (await c('Page.addScriptToEvaluateOnNewDocument', { source: `(${nachbauInSeite})(${JSON.stringify(p)})` })).identifier;
    }
    async function groesse(w, h) {
        breite = w;
        await c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: true, screenWidth: w, screenHeight: h });
    }
    async function lade(lang) {
        await c('Emulation.setLocaleOverride', { locale: LOCALE[lang] }).catch(() => {});
        await c('Page.navigate', { url: 'http://localhost:4173/' });
        for (let i = 0; i < 100; i++) { await warte(100); if (await ev(`document.readyState==='complete'&&!!window.api&&document.querySelectorAll('#stats-grid .stat-tile').length===4`)) break; }
        await ev('document.fonts.ready.then(()=>1)');
        await warte(150);
    }
    // Alles löschen (lokaler Speicher, IndexedDB), einmal wie eine Neuinstallation starten
    // (Pro-Zustand ohne Altdaten), danach Sprache fest setzen und neu laden. Würde die Sprache
    // vor dem ersten Start gesetzt, hielte die App das für Daten einer älteren Version
    // und zeigte den Danke-Dialog für Bestandskäufer.
    async function frisch(lang, extra = '') {
        await c('Page.navigate', { url: 'http://localhost:4173/' });
        await warte(300);
        await ev(`(async () => { localStorage.clear();
            const dbs = indexedDB.databases ? await indexedDB.databases() : []; for (const d of dbs) await new Promise((r) => { const q = indexedDB.deleteDatabase(d.name); q.onsuccess = q.onerror = q.onblocked = () => r(); }); return 1; })()`);
        await lade(lang);
        await ev(`(async () => { localStorage.setItem('abo-warner:sprache', ${JSON.stringify(lang)}); ${extra} return 1; })()`);
        await lade(lang);
        pruefe(`${lang}: Sprache aktiv, kein Danke-Dialog`, (await ev(`document.documentElement.lang`)) === lang && !(await ev(`!!document.querySelector('.bestaetigung-overlay, .meldung-overlay')`)), await ev(`document.documentElement.lang + ' ' + (document.querySelector('.bestaetigung-overlay h2, .bestaetigung-overlay h3')?.textContent || '')`));
    }
    async function bild(name, clipSel) {
        let params = { format: 'png' };
        let vorher = null;
        if (clipSel) {
            // Ausschnitte, die höher als der Bildschirm sind: Fenster kurz erhöhen (Breite bleibt),
            // sonst zeichnet Chrome den Teil unterhalb nicht.
            const m = await ev(`(() => { const b = document.querySelector(${JSON.stringify(clipSel)}).getBoundingClientRect(); return { w: innerWidth, h: innerHeight, eh: b.height }; })()`);
            if (m.eh + 16 > m.h) { vorher = m; await groesse(m.w, Math.ceil(m.eh + 40)); await warte(200); }
            await ev(`document.querySelector(${JSON.stringify(clipSel)}).scrollIntoView({ block: 'start' })`);
            await warte(100);
            const r = await ev(`(() => { const b = document.querySelector(${JSON.stringify(clipSel)}).getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; })()`);
            params = { format: 'png', clip: { x: Math.max(0, r.x - 4), y: Math.max(0, r.y - 4), width: r.w + 8, height: r.h + 8, scale: 1 } };
        }
        const { data } = await c('Page.captureScreenshot', params);
        fs.writeFileSync(path.join(ZIEL, name + '.png'), Buffer.from(data, 'base64'));
        if (vorher) { await groesse(vorher.w, vorher.h); await warte(150); }
    }
    const heuteIso = (plus) => { const d = new Date(); d.setDate(d.getDate() + plus); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
    const EINTRAEGE = (rot) => [
        { id: 'abo_' + (Date.now() - 200 * 86400000), name: 'Fitnessstudio', kosten: 39.9, waehrung: 'EUR', turnus: 'Monatlich', kategorie: 'Sport', naechsteZahlung: heuteIso(rot ? 5 : 80), kuendigungsfristTage: rot ? 0 : 14 },
        { id: 'abo_' + (Date.now() - 150 * 86400000), name: 'Streaming-Abo', kosten: 12.99, waehrung: 'EUR', turnus: 'Monatlich', kategorie: 'Streaming', naechsteZahlung: heuteIso(40), kuendigungsfristTage: 0, jederzeitKuendbar: true }
    ];

    const text = (sel) => ev(`(document.querySelector(${JSON.stringify(sel)})?.textContent || '').trim()`);

    await plattform('android');
    for (const lang of SPRACHEN) {
        for (const [w, h] of BREITEN) {
            const k = `${lang}-${w}`;
            await groesse(w, h);
            // 1. Erster Start, leere Liste
            await frisch(lang);
            pruefe(`${k} leer: Willkommenskarte`, await ev(`!!document.querySelector('.leer-start') && document.querySelectorAll('.leer-beispiel').length === 6`));
            pruefe(`${k} leer: nichts angelegt`, (await ev('window.api.loadAbos().then((a) => a.length)')) === 0);
            pruefe(`${k} leer: keine Erinnerung ohne Einträge`, !(await ev(`!!document.querySelector('.sicherung-toast')`)));
            const kopf = await ev(`(() => { const b = document.getElementById('btn-hilfe'), s = b.querySelector('span'); const r = document.createRange(); r.selectNodeContents(s); const zeilen = new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size; const name = document.querySelector('.brand-name'); return { zeilen, txt: s.textContent, bw: b.getBoundingClientRect().right, w: innerWidth, nameGanz: name.scrollWidth <= name.clientWidth, hoehe: b.getBoundingClientRect().height, label: b.getAttribute('aria-label') }; })()`);
            pruefe(`${k} Kopf: Hilfe-Knopf einzeilig mit Wort`, kopf.zeilen === 1 && kopf.txt.length > 2 && kopf.hoehe <= 40, JSON.stringify(kopf));
            pruefe(`${k} Kopf: nichts verdrängt (App-Name ganz, Knopf im Bild)`, kopf.nameGanz && kopf.bw <= kopf.w, JSON.stringify(kopf));
            pruefe(`${k} Kopf: Name für Vorleseprogramm = sichtbarer Text`, kopf.label === null);
            pruefe(`${k} leer: Layout`, (await ev(layoutPruefung(breite))).length === 0, JSON.stringify(await ev(layoutPruefung(breite))));
            await bild(`${k}-1-start`);
            await bild(`${k}-1b-leer`, '.leer-start');
            // 2. Daten sichern (noch nie gesichert)
            pruefe(`${k} Daten: "noch keine Sicherung"`, (await text('#daten-letzte')).length > 5, await text('#daten-letzte'));
            await bild(`${k}-2-daten`, '.daten-panel');
            // 3. Hilfe
            await ev(`document.getElementById('btn-hilfe').click()`);
            await warte(100);
            const hilfe = await ev(`(() => { const d = [...document.querySelectorAll('#hilfe-modal-overlay details.hilfe-frage')]; return { anzahl: d.length, offen: d.filter((x) => x.open).length, fokus: document.activeElement.id }; })()`);
            pruefe(`${k} Hilfe: 12 Fragen, alle zu, Fokus auf Schließen`, hilfe.anzahl === 12 && hilfe.offen === 0 && hilfe.fokus === 'btn-hilfe-schliessen', JSON.stringify(hilfe));
            pruefe(`${k} Hilfe zu: Layout`, (await ev(layoutPruefung(breite))).length === 0, JSON.stringify(await ev(layoutPruefung(breite))));
            await bild(`${k}-3-hilfe`);
            // per Tastatur (wie Vorleseprogramm/Schalter): Fokus auf erste Frage, Enter öffnet
            await ev(`document.querySelector('#hilfe-modal-overlay summary').focus()`);
            await c('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: '\r', unmodifiedText: '\r' });
            await c('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
            await warte(100);
            pruefe(`${k} Hilfe: Enter klappt die Frage auf`, await ev(`document.querySelector('#hilfe-modal-overlay details').open`));
            await ev(`document.querySelectorAll('#hilfe-modal-overlay details').forEach((d) => { d.open = true; })`);
            await warte(100);
            pruefe(`${k} Hilfe offen: Layout`, (await ev(layoutPruefung(breite))).length === 0, JSON.stringify(await ev(layoutPruefung(breite))));
            await ev(`document.querySelectorAll('#hilfe-modal-overlay details').forEach((d, i) => { d.open = i === 0 || i === 7; })`);
            await bild(`${k}-4-hilfe-offen`);
            await ev(`document.getElementById('btn-hilfe-schliessen').click()`);
            // 4. Kein Mailprogramm -> Meldung mit Teilen-Menü
            // Ab Fix 1 (Fund 8) wird bei leerer Liste nichts gesichert: dafür ein Eintrag.
            await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(EINTRAEGE(false).slice(0, 1))})`);
            await ev(`window.__antwort.mail = 'kein'; document.getElementById('btn-sicherung-mail').click()`);
            await warte(400);
            // Android ab vc10: eigenes Auswahlfenster mit Satz „keine Mail-App“ und „Andere App“.
            pruefe(`${k} Mail: ohne Mailprogramm Meldung`, await ev(`!!document.querySelector('.mailwahl-overlay .mailwahl-andere') && !document.querySelector('.mailwahl-app')`));
            pruefe(`${k} Mail-Meldung: Layout`, (await ev(layoutPruefung(breite))).length === 0, JSON.stringify(await ev(layoutPruefung(breite))));
            await bild(`${k}-5-kein-mail`);
            await ev(`document.querySelector('.mailwahl-abbrechen').click()`);
            await warte(200);
            // 5. Einträge + Erinnerung (letzte Sicherung 70 Tage alt, danach geändert)
            const alt = vorKalendertagen(70);
            await frisch(lang, `localStorage.setItem('abo-warner:sicherungsstand', JSON.stringify({ letzteSicherung: ${alt}, weg: 'mail', letzteAenderung: ${alt + 86400000}, ersterEintrag: ${alt - 86400000} }));`);
            await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(EINTRAEGE(false))}).then(() => localStorage.setItem('abo-warner:sicherungsstand', JSON.stringify({ letzteSicherung: ${alt}, weg: 'mail', letzteAenderung: ${alt + 86400000}, ersterEintrag: ${alt - 86400000} })))`);
            await lade(lang);
            pruefe(`${k} Erinnerung: erscheint bei 70 Tagen`, await ev(`!!document.querySelector('.sicherung-toast')`));
            pruefe(`${k} Erinnerung: nennt 70 Tage`, /70/.test(await text('.sicherung-toast h2')), await text('.sicherung-toast h2'));
            pruefe(`${k} Daten: "vor 70 Tagen"`, /70/.test(await text('#daten-letzte')), await text('#daten-letzte'));
            pruefe(`${k} Erinnerung: Layout`, (await ev(layoutPruefung(breite))).length === 0, JSON.stringify(await ev(layoutPruefung(breite))));
            await bild(`${k}-6-erinnerung`);
            await bild(`${k}-6b-toast`, '.sicherung-toast');
            await ev(`document.querySelector('.sicherung-toast-spaeter').click()`);
            await lade(lang);
            pruefe(`${k} Erinnerung: nach "Später" Ruhe`, !(await ev(`!!document.querySelector('.sicherung-toast')`)));
            // Mit Liste: Kopf und Karten
            pruefe(`${k} Liste: Layout`, (await ev(layoutPruefung(breite))).length === 0, JSON.stringify(await ev(layoutPruefung(breite))));
        }
    }

    // ---------- Abläufe (nur Deutsch, 360 px), Android und iPhone ----------
    await groesse(360, 740);
    for (const p of ['android', 'ios']) {
        await plattform(p);
        await frisch('de');
        await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(EINTRAEGE(false))}).then(() => 1)`);
        await lade('de');
        const stand = () => ev(`JSON.parse(localStorage.getItem('abo-warner:sicherungsstand') || '{}')`);
        const klick = async (id, ms = 500) => { await ev(`document.getElementById(${JSON.stringify(id)}).click()`); await warte(ms); };
        pruefe(`${p}: Accept-Filter ${p === 'android' ? 'fehlt' : 'ohne Bilder'}`, await ev(p === 'android' ? `!document.getElementById('input-sicherung-datei').hasAttribute('accept')` : `!/image/.test(document.getElementById('input-sicherung-datei').accept)`));
        if (p === 'ios') {
            // Mail abgebrochen: zählt nicht
            await ev(`window.__antwort.mail = 'abgebrochen'; window.__aufrufe = []`);
            await klick('btn-sicherung-mail');
            pruefe(`${p}: Mail abgebrochen zählt nicht`, !(await stand()).letzteSicherung);
            const aufruf = await ev(`window.__aufrufe.find((a) => a.m === 'MailSicherung.sende')?.o`);
            pruefe(`${p}: Mail-Plugin mit Datei, Betreff, Text`, aufruf && /^abo-warner-export-\d{4}-\d{2}-\d{2}\.json$/.test(aufruf.dateiname) && /^Abo-Warner Pro: Sicherung vom \d\d\.\d\d\.\d{4}$/.test(aufruf.betreff) && /Sicherung wiederherstellen/.test(aufruf.text) && /2 Abos/.test(aufruf.text), JSON.stringify(aufruf));
            // Entwurf (iPhone): zählt nicht
            await ev(`window.__antwort.mail = 'entwurf'`);
            await klick('btn-sicherung-mail');
            pruefe(`${p}: Entwurf zählt nicht, Meldung`, !(await stand()).letzteSicherung && (await text('#daten-status')).includes('Entwurf'), await text('#daten-status'));
            // Fehler
            await ev(`window.__antwort.mail = 'fehler'`);
            await klick('btn-sicherung-mail');
            pruefe(`${p}: Fehler gemeldet, zählt nicht`, !(await stand()).letzteSicherung && (await ev(`document.getElementById('daten-status').classList.contains('fehler')`)));
            // Übergeben: zählt, "heute (per E-Mail)", keine Behauptung "verschickt"
            await ev(`window.__antwort.mail = ${JSON.stringify(p === 'ios' ? 'gesendet' : 'uebergeben')}`);
            await klick('btn-sicherung-mail');
            const s1 = await stand();
            pruefe(`${p}: übergeben zählt als Sicherung per Mail`, s1.letzteSicherung > Date.now() - 60000 && s1.weg === 'mail', JSON.stringify(s1));
            pruefe(`${p}: Zeile "Letzte Sicherung: heute (per E-Mail)"`, (await text('#daten-letzte')) === 'Letzte Sicherung: heute (per E-Mail)', await text('#daten-letzte'));
            pruefe(`${p}: Meldung ohne "verschickt"-Behauptung`, (await text('#daten-status')).startsWith('Sicherung an dein Mailprogramm übergeben'), await text('#daten-status'));
            // Kein Mailprogramm -> Teilen-Menü: Abbruch zählt nicht, Erfolg zählt als Datei
            await ev(`localStorage.removeItem('abo-warner:sicherungsstand'); window.__antwort.mail = 'kein'; window.__antwort.share = 'abbruch'; window.__aufrufe = []`);
            await klick('btn-sicherung-mail');
            await ev(`document.querySelector('.bestaetigung-ok-btn').click()`);
            await warte(500);
            pruefe(`${p}: Teilen-Menü abgebrochen zählt nicht`, !(await stand()).letzteSicherung);
            const teilen = await ev(`window.__aufrufe.find((a) => a.m === 'Share.share')?.o`);
            pruefe(`${p}: Teilen-Menü mit Betreff und Text`, teilen && /^Abo-Warner Pro: Sicherung vom/.test(teilen.title) && /Sicherung wiederherstellen/.test(teilen.text) && /abo-warner-export/.test(teilen.url), JSON.stringify(teilen));
            await ev(`window.__antwort.share = 'ok'`);
            await klick('btn-sicherung-mail');
            await ev(`document.querySelector('.bestaetigung-ok-btn').click()`);
            await warte(500);
            pruefe(`${p}: Teilen-Menü erfolgreich zählt als Datei`, (await stand()).weg === 'datei');
            // "Sicherung erstellen": Abbruch zählt nicht
            await ev(`localStorage.removeItem('abo-warner:sicherungsstand'); window.__antwort.share = 'abbruch'`);
            await klick('btn-sicherung-erstellen');
            pruefe(`${p}: Sicherung erstellen abgebrochen zählt nicht`, !(await stand()).letzteSicherung);
            await ev(`window.__antwort.share = 'fehler'`);
            await klick('btn-sicherung-erstellen');
            pruefe(`${p}: Sicherung erstellen Fehler zählt nicht`, !(await stand()).letzteSicherung);
            await ev(`window.__antwort.share = 'ok'`);
            await klick('btn-sicherung-erstellen');
            pruefe(`${p}: Sicherung erstellen zählt`, (await stand()).weg === 'datei');
            pruefe(`${p}: Zeile "(als Datei)"`, (await text('#daten-letzte')) === 'Letzte Sicherung: heute (als Datei)', await text('#daten-letzte'));
        } else {
            // Android ab vc10: eigenes Auswahlfenster, genaue Activity, Rückfrage; erst „Ja“ zählt.
            const offen = () => ev(`localStorage.getItem('abo-warner:sicherungsfrage')`);
            // Auswahl abgebrochen: nichts geöffnet, nichts gezählt
            await ev(`window.__antwort.mail = 'zurueck'; window.__aufrufe = []`);
            await klick('btn-sicherung-mail');
            pruefe(`${p}: Auswahlfenster mit der Mail-App`, (await text('.mailwahl-app .mailwahl-name')) === 'Test-Mail');
            await ev(`document.querySelector('.mailwahl-abbrechen').click()`);
            await warte(300);
            pruefe(`${p}: Auswahl abgebrochen zählt nicht, nichts geöffnet`, !(await stand()).letzteSicherung && !(await offen()) && !(await ev(`window.__aufrufe.some((a) => a.m === 'MailSicherung.oeffne')`)));
            // Mail-App gewählt, zurück, „Nein“: zählt nicht
            await klick('btn-sicherung-mail');
            await ev(`document.querySelector('.mailwahl-app').click()`);
            await warte(500);
            const aufruf = await ev(`window.__aufrufe.find((a) => a.m === 'MailSicherung.oeffne')?.o`);
            pruefe(`${p}: Mail-Plugin mit genauer Activity, Datei, Betreff, Text`, aufruf && aufruf.paket === 'test.mail' && aufruf.activity === 'test.mail.Verfassen' && /^abo-warner-export-\d{4}-\d{2}-\d{2}\.json$/.test(aufruf.dateiname) && /^Abo-Warner Pro: Sicherung vom \d\d\.\d\d\.\d{4}$/.test(aufruf.betreff) && /Sicherung wiederherstellen/.test(aufruf.text) && /2 Abos/.test(aufruf.text), JSON.stringify(aufruf));
            pruefe(`${p}: zurück -> Frage „Hast du die Mail abgeschickt?“`, (await text('.bestaetigung-overlay h2')) === 'Hast du die Mail abgeschickt?', await text('.bestaetigung-overlay h2'));
            pruefe(`${p}: Frage beim Anzeigen entfernt, noch nichts gezählt`, !(await offen()) && !(await stand()).letzteSicherung);
            await ev(`document.querySelector('.bestaetigung-abbrechen-btn').click()`);
            await warte(300);
            pruefe(`${p}: „Nein“ zählt nicht, Meldung`, !(await stand()).letzteSicherung && (await text('#daten-status')).startsWith('Nicht als Sicherung vermerkt'), await text('#daten-status'));
            // App lässt sich nicht öffnen: Meldung, keine Frage
            await ev(`window.__antwort.mail = 'nichtOeffenbar'`);
            await klick('btn-sicherung-mail');
            await ev(`document.querySelector('.mailwahl-app').click()`);
            await warte(400);
            pruefe(`${p}: App nicht zu öffnen: Meldung, keine Frage, zählt nicht`, (await text('#daten-status')) === '„Test-Mail“ ließ sich nicht öffnen. Bitte wähle eine andere App.' && !(await ev(`!!document.querySelector('.bestaetigung-overlay')`)) && !(await offen()) && !(await stand()).letzteSicherung, await text('#daten-status'));
            // Fehler beim Öffnen
            await ev(`window.__antwort.mail = 'fehler'`);
            await klick('btn-sicherung-mail');
            await ev(`document.querySelector('.mailwahl-app').click()`);
            await warte(400);
            pruefe(`${p}: Fehler gemeldet, zählt nicht`, !(await stand()).letzteSicherung && !(await offen()) && (await ev(`document.getElementById('daten-status').classList.contains('fehler')`)));
            // „Ja“: zählt als Sicherung per Mail
            await ev(`window.__antwort.mail = 'zurueck'`);
            await klick('btn-sicherung-mail');
            await ev(`document.querySelector('.mailwahl-app').click()`);
            await warte(500);
            await ev(`document.querySelector('.bestaetigung-ok-btn').click()`);
            await warte(300);
            const s1 = await stand();
            pruefe(`${p}: „Ja“ zählt als Sicherung per Mail`, s1.letzteSicherung > Date.now() - 60000 && s1.weg === 'mail', JSON.stringify(s1));
            pruefe(`${p}: Zeile "Letzte Sicherung: heute (per E-Mail)"`, (await text('#daten-letzte')) === 'Letzte Sicherung: heute (per E-Mail)', await text('#daten-letzte'));
            pruefe(`${p}: Meldung „vermerkt“`, (await text('#daten-status')) === 'Sicherung per E-Mail vermerkt.', await text('#daten-status'));
            // „Andere App“: Teilen-Menü abgebrochen -> keine Frage; erfolgreich -> Frage, „Ja“ zählt als Datei
            await ev(`localStorage.removeItem('abo-warner:sicherungsstand'); window.__antwort.share = 'abbruch'; window.__aufrufe = []`);
            await klick('btn-sicherung-mail');
            await ev(`document.querySelector('.mailwahl-andere').click()`);
            await warte(500);
            pruefe(`${p}: Andere App abgebrochen: keine Frage, zählt nicht`, !(await stand()).letzteSicherung && !(await offen()) && !(await ev(`!!document.querySelector('.bestaetigung-overlay')`)));
            const teilen = await ev(`window.__aufrufe.find((a) => a.m === 'Share.share')?.o`);
            pruefe(`${p}: Teilen-Menü mit Betreff und Text`, teilen && /^Abo-Warner Pro: Sicherung vom/.test(teilen.title) && /Sicherung wiederherstellen/.test(teilen.text) && /abo-warner-export/.test(teilen.url), JSON.stringify(teilen));
            await ev(`window.__antwort.share = 'ok'`);
            await klick('btn-sicherung-mail');
            await ev(`document.querySelector('.mailwahl-andere').click()`);
            await warte(500);
            pruefe(`${p}: Andere App: Frage „gespeichert oder verschickt?“`, (await text('.bestaetigung-overlay h2')) === 'Hast du die Sicherung gespeichert oder verschickt?', await text('.bestaetigung-overlay h2'));
            await ev(`document.querySelector('.bestaetigung-ok-btn').click()`);
            await warte(300);
            pruefe(`${p}: Andere App, „Ja“ zählt als Datei`, (await stand()).weg === 'datei');
            // "Sicherung erstellen": Abbruch und Fehler zählen nicht, sonst Frage, „Nein“ zählt nicht, „Ja“ zählt
            await ev(`localStorage.removeItem('abo-warner:sicherungsstand'); window.__antwort.share = 'abbruch'`);
            await klick('btn-sicherung-erstellen');
            pruefe(`${p}: Sicherung erstellen abgebrochen zählt nicht`, !(await stand()).letzteSicherung && !(await offen()));
            await ev(`window.__antwort.share = 'fehler'`);
            await klick('btn-sicherung-erstellen');
            pruefe(`${p}: Sicherung erstellen Fehler zählt nicht`, !(await stand()).letzteSicherung && !(await offen()));
            await ev(`window.__antwort.share = 'ok'`);
            await klick('btn-sicherung-erstellen');
            pruefe(`${p}: Sicherung erstellen: Frage statt sofort gezählt`, !(await stand()).letzteSicherung && (await text('.bestaetigung-overlay h2')) === 'Hast du die Sicherung gespeichert oder verschickt?', await text('.bestaetigung-overlay h2'));
            await ev(`document.querySelector('.bestaetigung-abbrechen-btn').click()`);
            await warte(300);
            pruefe(`${p}: Sicherung erstellen, „Nein“ zählt nicht`, !(await stand()).letzteSicherung);
            await klick('btn-sicherung-erstellen');
            await ev(`document.querySelector('.bestaetigung-ok-btn').click()`);
            await warte(300);
            pruefe(`${p}: Sicherung erstellen, „Ja“ zählt`, (await stand()).weg === 'datei');
            pruefe(`${p}: Zeile "(als Datei)"`, (await text('#daten-letzte')) === 'Letzte Sicherung: heute (als Datei)', await text('#daten-letzte'));
        }
        // Änderung danach wird gemerkt
        const vorher = (await stand()).letzteAenderung || 0;
        await ev(`window.api.deleteAbo(${JSON.stringify(EINTRAEGE(false)[1].id)}).then(() => 1)`);
        pruefe(`${p}: Löschen zählt als Änderung`, (await stand()).letzteAenderung > vorher);

        // Wiederherstellen aus einer "Mail-Datei": umbenannt (.txt), UTF-16 mit BOM, Windows-Zeilenenden
        const inhalt = JSON.stringify(EINTRAEGE(false).concat([{ id: 'abo_' + (Date.now() - 5000), name: 'Miete Ü', kosten: 850, waehrung: 'EUR', turnus: 'Monatlich', kategorie: 'Wohnen', naechsteZahlung: heuteIso(10), kuendigungsfristEinheit: 'monate', kuendigungsfristAnzahl: 3, kuendigungsfristTage: 90 }]), null, 2).replace(/\n/g, '\r\n');
        const buf = Buffer.concat([Buffer.from([0xFF, 0xFE]), Buffer.from(inhalt, 'utf16le')]);
        const dateiPfad = path.join(ZIEL, `ATT00001 abo-warner-export.json.txt`);
        fs.writeFileSync(dateiPfad, buf);
        const { root } = await c('DOM.getDocument', {});
        const { nodeId } = await c('DOM.querySelector', { nodeId: root.nodeId, selector: '#input-sicherung-datei' });
        await c('DOM.setFileInputFiles', { nodeId, files: [dateiPfad] });
        await warte(800);
        pruefe(`${p}: Rückfrage beim Wiederherstellen`, await ev(`!!document.querySelector('.bestaetigung-overlay')`), await text('#daten-status'));
        await ev(`document.querySelector('.bestaetigung-ok-btn')?.click()`);
        await warte(800);
        const namen = await ev(`window.api.loadAbos().then((a) => a.map((x) => x.name).sort().join('|'))`);
        pruefe(`${p}: Datei aus der Mail (UTF-16, .txt) wiederhergestellt`, namen === 'Fitnessstudio|Miete Ü|Streaming-Abo', namen);
        const s2 = await stand();
        pruefe(`${p}: nach Wiederherstellen keine sofortige Erinnerung`, s2.ersterEintrag > Date.now() - 60000);
        fs.unlinkSync(dateiPfad);
    }

    // Fristen gehen vor: rote Frist + alte Sicherung -> nur Fristen-Hinweis
    await plattform('android');
    await frisch('de');
    const sehrAlt = vorKalendertagen(100);
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(EINTRAEGE(true))}).then(() => localStorage.setItem('abo-warner:sicherungsstand', JSON.stringify({ letzteSicherung: ${sehrAlt}, weg: 'datei', letzteAenderung: ${sehrAlt + 1000}, ersterEintrag: ${sehrAlt - 1000} })))`);
    await lade('de');
    pruefe('Fristen gehen vor: Fristen-Hinweis da', await ev(`!!document.querySelector('.faelligkeit-toast:not(.sicherung-toast)')`));
    pruefe('Fristen gehen vor: keine Sicherungs-Erinnerung', !(await ev(`!!document.querySelector('.sicherung-toast')`)));
    await bild('de-360-7-fristen-vor');
    // nie gesichert, erster Eintrag 61 Tage her
    await frisch('de');
    const erster = vorKalendertagen(61);
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(EINTRAEGE(false))}).then(() => localStorage.setItem('abo-warner:sicherungsstand', JSON.stringify({ letzteAenderung: ${erster}, ersterEintrag: ${erster} })))`);
    await lade('de');
    pruefe('Nie gesichert: Erinnerung nach 61 Tagen', /Keine Sicherung vermerkt/.test(await text('.sicherung-toast h2')) && !/noch nicht gesichert|nur auf diesem Handy/i.test(await text('.sicherung-toast')), await text('.sicherung-toast h2'));
    await bild('de-360-8-nie');
    // Erinnerung -> Knopf sichert per Mail
    await ev(`window.__antwort.mail = 'zurueck'; document.querySelector('.sicherung-toast-sichern').click()`);
    await warte(600);
    await ev(`document.querySelector('.mailwahl-app').click()`);
    await warte(500);
    await ev(`document.querySelector('.bestaetigung-ok-btn').click()`);
    await warte(300);
    pruefe('Erinnerung: Knopf sichert per Mail, Hinweis weg', (await ev(`JSON.parse(localStorage.getItem('abo-warner:sicherungsstand')).weg`)) === 'mail' && !(await ev(`!!document.querySelector('.sicherung-toast')`)));
    // 59 Tage: keine
    await frisch('de');
    const fast = vorKalendertagen(59);
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(EINTRAEGE(false))}).then(() => localStorage.setItem('abo-warner:sicherungsstand', JSON.stringify({ letzteAenderung: ${fast}, ersterEintrag: ${fast} })))`);
    await lade('de');
    pruefe('Nie gesichert, 59 Tage: keine Erinnerung', !(await ev(`!!document.querySelector('.sicherung-toast')`)));

    // Große Schrift (200 %) bei 320, 360 und 390 px: Start, Liste, Hilfe, Daten sichern.
    // Ohne Ausnahme für die Kopfzeile (Prüfbericht 2.2.0 Runde 1, Fund 12).
    for (const lang of SPRACHEN) {
        for (const [w, h] of BREITEN) {
            const k = `${lang}-${w} große Schrift`;
            await groesse(w, h);
            await frisch(lang);
            await ev(`document.documentElement.style.fontSize = '200%'`);
            await warte(200);
            let l = await ev(layoutPruefung(breite));
            pruefe(`${k}: leere Liste und Kopf`, l.length === 0, JSON.stringify(l));
            await bild(`${lang}-${w}-9-grosse-schrift-start`);
            await ev(`document.getElementById('btn-hilfe').click(); document.querySelectorAll('#hilfe-modal-overlay details').forEach((d) => { d.open = true; })`);
            await warte(200);
            l = await ev(layoutPruefung(breite));
            pruefe(`${k}: Hilfe ganz offen`, l.length === 0, JSON.stringify(l));
            await ev(`document.querySelectorAll('#hilfe-modal-overlay details').forEach((d, i) => { d.open = i === 0; })`);
            await bild(`${lang}-${w}-9-grosse-schrift-hilfe`);
            await ev(`document.getElementById('btn-hilfe-schliessen').click()`);
            await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(EINTRAEGE(false))}).then(() => 1)`);
            await lade(lang);
            await ev(`document.documentElement.style.fontSize = '200%'; document.querySelectorAll('.faelligkeit-toast').forEach((t) => t.remove())`);
            await warte(200);
            l = await ev(layoutPruefung(breite));
            pruefe(`${k}: Liste mit Kacheln und Karten`, l.length === 0, JSON.stringify(l));
            await bild(`${lang}-${w}-9-grosse-schrift-liste`);
            await ev(`document.querySelector('.daten-panel').scrollIntoView()`);
            l = await ev(layoutPruefung(breite));
            pruefe(`${k}: Daten sichern`, l.length === 0, JSON.stringify(l));
            await ev(`document.querySelector('.abo-karte .edit-btn').click()`);
            await warte(300);
            l = await ev(layoutPruefung(breite));
            pruefe(`${k}: Bearbeiten`, l.length === 0, JSON.stringify(l));
            await bild(`${lang}-${w}-9-grosse-schrift-bearbeiten`, '.abo-edit-form');
            await ev(`document.documentElement.style.fontSize = ''`);
        }
    }
    pruefe('keine Fehler in der Seite', seitenFehler.length === 0, seitenFehler.slice(0, 5).join(' | '));
} finally {
    fs.writeFileSync(path.join(ZIEL, 'ergebnis.json'), JSON.stringify({ fehler: fehlerAnzahl, pruefungen: ergebnisse.length, ergebnisse, seitenFehler }, null, 2));
    console.log(`${ergebnisse.length - fehlerAnzahl} von ${ergebnisse.length} Prüfungen bestanden, Bilder in ${ZIEL}`);
    ws.close(); ch.kill();
    process.exitCode = fehlerAnzahl ? 1 : 0;
}
