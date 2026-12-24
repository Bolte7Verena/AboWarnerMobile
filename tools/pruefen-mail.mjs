// Prüflauf 2.2.0 vc10: eigene Mail-Auswahl (Android) und Rückfrage „Hast du die Mail abgeschickt?“.
// Abläufe: App mit zwei Zielen, eine Mail-App, viele, keine, Ja, Nein, Abbruch (Zurück, daneben),
// App zwischendurch beendet (Mail-App, Andere App, Sicherung erstellen), höchstens ein Hinweis beim
// Start, PDF fragt nie, iPhone unverändert (System meldet gesendet/Entwurf).
// Ansichten: Auswahl, keine Mail-App, beide Fragen, Meldungen in 5 Sprachen bei 320, 360 und 390 px,
// 100 % und 200 % Schrift, mit tools/layout-pruefung.mjs und Bildern.
//
// Läuft wie tools/pruefen-220.mjs gegen das fertige www/ (vorher `npm run build`, `node serve.mjs`,
// Port 4173) in Chrome ohne Fenster; Plugins nachgebaut, die App selbst bleibt unverändert.
// Aufruf: node tools/pruefen-mail.mjs [Zielordner]
import { spawn } from 'child_process';
import { raeumeProfilAuf } from './testprofil.mjs';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import os from 'os';
import { layoutPruefung } from './layout-pruefung.mjs';

const ZIEL = path.resolve(process.argv[2] || process.env.AWP_PRUEF_ZIEL || 'pruefung-mail');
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
            // App wird beendet, während die Mail-App offen ist: Antwort kommt nie.
            if (a === 'haengt') return new Promise(() => {});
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
            if (window.__antwort.share === 'haengt') return new Promise(() => {});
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

const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==';
const ZWEI_ZIELE = [
    { paket: 'de.beispiel.post', activity: 'de.beispiel.post.MailSenden', typ: 'application/json', name: 'Beispiel-Post', ziel: 'Als Mail versenden', symbol: PNG },
    { paket: 'de.beispiel.post', activity: 'de.beispiel.post.CloudSpeichern', typ: 'application/json', name: 'Beispiel-Post', ziel: 'In der Cloud speichern', symbol: PNG }
];
const EINE = { paket: 'de.beispiel.notiz', activity: 'de.beispiel.notiz.Verfassen', typ: 'application/json', name: 'Notizpost', symbol: PNG };
const LANG = { paket: 'de.beispiel.lang', activity: 'de.beispiel.lang.Verfassen', typ: '*/*', name: 'Sehr ausführlich benannte Mail-Anwendung für Unterwegs', symbol: '' };
const VIELE = Array.from({ length: 11 }, (_, i) => ({ paket: 'de.beispiel.m' + i, activity: 'de.beispiel.m' + i + '.Verfassen', typ: 'application/json', name: 'Mail-App ' + (i + 1), symbol: i % 2 ? PNG : '' }));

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
    const stand = () => ev(`JSON.parse(localStorage.getItem('abo-warner:sicherungsstand') || '{}')`);
    const offen = () => ev(`localStorage.getItem('abo-warner:sicherungsfrage')`);
    const klick = async (sel, ms = 450) => { await ev(`document.querySelector(${JSON.stringify(sel)}).click()`); await warte(ms); };
    const setzeZiele = (z) => ev(`window.__antwort.ziele = ${JSON.stringify(z)}; 1`);
    const da = (sel) => ev(`!!document.querySelector(${JSON.stringify(sel)})`);
    const sprachdatei = async (lang) => (await import(pathToFileURL(path.resolve('src/i18n', lang + '.js')).href)).default;

    // ---------- Abläufe (Deutsch, 360 px) ----------
    await groesse(360, 740);
    await plattform('android');
    await frisch('de');
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(EINTRAEGE(false))}).then(() => 1)`);
    await lade('de');

    // App mit zwei Zielen (Mail-Ziel nicht eindeutig): beide einzeln mit eigener Beschriftung
    await setzeZiele(ZWEI_ZIELE);
    await ev(`window.__antwort.mail = 'zurueck'; window.__aufrufe = []`);
    await klick('#btn-sicherung-mail');
    const eintraege = await ev(`[...document.querySelectorAll('.mailwahl-app')].map((b) => b.querySelector('.mailwahl-name').textContent + ' / ' + (b.querySelector('.mailwahl-ziel')?.textContent || ''))`);
    pruefe('Zwei Ziele: beide einzeln mit eigener Beschriftung', JSON.stringify(eintraege) === JSON.stringify(['Beispiel-Post / Als Mail versenden', 'Beispiel-Post / In der Cloud speichern']), JSON.stringify(eintraege));
    pruefe('Zwei Ziele: Symbol als Bild', (await ev(`document.querySelectorAll('.mailwahl-app img.mailwahl-symbol').length`)) === 2);
    pruefe('„Andere App“ und „Abbrechen“ da', (await text('.mailwahl-andere')) === 'Andere App' && (await text('.mailwahl-abbrechen')) === 'Abbrechen');
    await ev(`[...document.querySelectorAll('.mailwahl-app')].find((b) => /Als Mail versenden/.test(b.textContent)).click()`);
    await warte(500);
    let aufruf = await ev(`window.__aufrufe.find((a) => a.m === 'MailSicherung.oeffne')?.o`);
    pruefe('Zwei Ziele: genau das gewählte Ziel geöffnet', aufruf?.paket === 'de.beispiel.post' && aufruf?.activity === 'de.beispiel.post.MailSenden', JSON.stringify(aufruf));
    pruefe('Zwei Ziele: Frage nach dem Zurückkommen', (await text('.bestaetigung-overlay h2')) === 'Hast du die Mail abgeschickt?');
    await klick('.bestaetigung-ok-btn', 300);
    pruefe('Ja: zählt als Sicherung per Mail', (await stand()).weg === 'mail' && (await text('#daten-letzte')) === 'Letzte Sicherung: heute (per E-Mail)', await text('#daten-letzte'));

    // Eine Mail-App: ein Eintrag, Name ohne Zusatz
    await ev(`localStorage.removeItem('abo-warner:sicherungsstand'); 1`);
    await setzeZiele([EINE]);
    await klick('#btn-sicherung-mail');
    pruefe('Eine Mail-App: genau ein Eintrag mit Namen', (await ev(`document.querySelectorAll('.mailwahl-app').length`)) === 1 && (await text('.mailwahl-app')) === 'Notizpost' && !(await da('.mailwahl-ziel')));
    pruefe('Eine Mail-App: Fokus auf dem Eintrag', await ev(`document.activeElement?.classList.contains('mailwahl-app')`));
    await klick('.mailwahl-app', 500);
    pruefe('Eine Mail-App: Frage', await da('.bestaetigung-overlay'));
    await klick('.bestaetigung-abbrechen-btn', 300);
    pruefe('Nein: zählt nicht, Meldung', !(await stand()).letzteSicherung && (await text('#daten-status')) === 'Nicht als Sicherung vermerkt. Du kannst es jederzeit noch einmal versuchen.', await text('#daten-status'));

    // Tippen neben die Frage = Nein
    await klick('#btn-sicherung-mail');
    await klick('.mailwahl-app', 500);
    await ev(`(() => { const o = document.querySelector('.bestaetigung-overlay'); o.dispatchEvent(new MouseEvent('click', { bubbles: true })); return 1; })()`);
    await warte(300);
    pruefe('Neben die Frage getippt: zählt nicht, Frage weg', !(await stand()).letzteSicherung && !(await da('.bestaetigung-overlay')) && !(await offen()));

    // Viele Mail-Apps: jede genau einmal (doppelte Meldung des Plugins zählt nicht doppelt), Liste scrollbar
    await setzeZiele([...VIELE, VIELE[2]]);
    await klick('#btn-sicherung-mail');
    const namen = await ev(`[...document.querySelectorAll('.mailwahl-app .mailwahl-name')].map((e) => e.textContent)`);
    pruefe('Viele: jede genau einmal', namen.length === VIELE.length && new Set(namen).size === VIELE.length, JSON.stringify(namen));
    const dlg = await ev(`(() => { const d = document.querySelector('.mailwahl-dialog'); const r = d.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, h: innerHeight, scroll: d.scrollHeight > d.clientHeight }; })()`);
    pruefe('Viele: Fenster im Bildschirm, scrollbar', dlg.top >= 0 && dlg.bottom <= dlg.h && dlg.scroll, JSON.stringify(dlg));
    await ev(`document.querySelector('.mailwahl-dialog').scrollTop = 99999; 1`);
    await warte(100);
    const unten = await ev(`(() => { const b = document.querySelector('.mailwahl-andere').getBoundingClientRect(); return b.bottom <= innerHeight && b.top >= 0; })()`);
    pruefe('Viele: „Andere App“ erreichbar', unten);
    // Abbruch per Zurück-Taste (Escape)
    await c('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await c('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await warte(300);
    pruefe('Abbruch (Zurück): Fenster zu, nichts geöffnet, nichts gezählt', !(await da('.mailwahl-overlay')) && !(await offen()) && !(await stand()).letzteSicherung);
    // Abbruch durch Tippen daneben
    await klick('#btn-sicherung-mail');
    await ev(`document.querySelector('.mailwahl-overlay').dispatchEvent(new MouseEvent('click', { bubbles: true })); 1`);
    await warte(300);
    pruefe('Abbruch (daneben): Fenster zu, nichts gezählt', !(await da('.mailwahl-overlay')) && !(await stand()).letzteSicherung);
    // Danach geht es wieder (keine hängende Sperre)
    await klick('#btn-sicherung-mail');
    pruefe('Nach Abbruch: Auswahl wieder möglich', await da('.mailwahl-overlay'));
    await klick('.mailwahl-abbrechen', 300);

    // Keine Mail-App: Satz und „Andere App“
    await ev(`window.__antwort.mail = 'kein'; window.__aufrufe = []; 1`);
    await klick('#btn-sicherung-mail');
    pruefe('Keine Mail-App: Satz, kein Eintrag, „Andere App“', (await text('#mailwahl-text')) === 'Auf diesem Handy ist keine Mail-App installiert. Mit „Andere App“ kannst du die Sicherung trotzdem speichern oder verschicken.' && !(await da('.mailwahl-app')) && (await da('.mailwahl-andere')));
    pruefe('Keine Mail-App: Fokus auf „Andere App“', await ev(`document.activeElement?.classList.contains('mailwahl-andere')`));
    await ev(`window.__antwort.share = 'ok'; 1`);
    await klick('.mailwahl-andere', 500);
    const teilen = await ev(`window.__aufrufe.find((a) => a.m === 'Share.share')?.o`);
    pruefe('Andere App: normales Teilen-Menü mit Datei, Betreff, Text (ohne Paket)', teilen && /abo-warner-export/.test(teilen.url) && /^Abo-Warner Pro: Sicherung vom/.test(teilen.title) && !('paket' in teilen), JSON.stringify(teilen));
    pruefe('Andere App: Frage „gespeichert oder verschickt?“', (await text('.bestaetigung-overlay h2')) === 'Hast du die Sicherung gespeichert oder verschickt?');
    await klick('.bestaetigung-ok-btn', 300);
    pruefe('Andere App, Ja: zählt als Datei', (await stand()).weg === 'datei' && (await text('#daten-status')) === 'Sicherung vermerkt.', await text('#daten-status'));
    await ev(`window.__antwort.mail = 'zurueck'; 1`);

    // App zwischendurch beendet (Mail-App offen): Frage einmal beim nächsten Start, sonst kein Hinweis
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(EINTRAEGE(true))}).then(() => { localStorage.removeItem('abo-warner:sicherungsstand'); return 1; })`);
    await lade('de');
    pruefe('Vorbereitung: rote Frist zeigt Fristen-Hinweis', await da('.faelligkeit-toast:not(.sicherung-toast)'));
    await ev(`document.querySelectorAll('.faelligkeit-toast').forEach((t) => t.remove()); 1`);
    await setzeZiele([EINE]);
    await ev(`window.__antwort.mail = 'haengt'; 1`);
    await klick('#btn-sicherung-mail');
    await klick('.mailwahl-app', 400);
    const gemerkt = JSON.parse(await offen() || 'null');
    pruefe('Beendet: Frage vor dem Öffnen gemerkt (nur Weg und Zeit)', gemerkt && gemerkt.weg === 'mail' && Object.keys(gemerkt).sort().join() === 'weg,zeit' && Math.abs(gemerkt.zeit - Date.now()) < 60000, JSON.stringify(gemerkt));
    await ev(`window.__antwort.mail = 'zurueck'; 1`);
    await lade('de'); // Neustart
    pruefe('Neustart: Frage kommt', (await text('.bestaetigung-overlay h2')) === 'Hast du die Mail abgeschickt?');
    pruefe('Neustart: kein weiterer Hinweis (Fristen wartet)', !(await da('.faelligkeit-toast')) && (await ev(`document.querySelectorAll('.modal-overlay:not([hidden])').length`)) === 1);
    pruefe('Neustart: Frage beim Anzeigen entfernt', !(await offen()));
    await klick('.bestaetigung-ok-btn', 300);
    const s2 = await stand();
    pruefe('Neustart, Ja: zählt mit dem Zeitpunkt des Öffnens', s2.weg === 'mail' && s2.letzteSicherung === gemerkt.zeit, JSON.stringify(s2));
    await lade('de');
    pruefe('Zweiter Neustart: keine Frage mehr, Fristen-Hinweis wieder da', !(await da('.bestaetigung-overlay')) && (await da('.faelligkeit-toast:not(.sicherung-toast)')));
    // dasselbe mit „Nein“
    await ev(`localStorage.removeItem('abo-warner:sicherungsstand'); document.querySelectorAll('.faelligkeit-toast').forEach((t) => t.remove()); window.__antwort.mail = 'haengt'; 1`);
    await klick('#btn-sicherung-mail');
    await klick('.mailwahl-app', 400);
    await ev(`window.__antwort.mail = 'zurueck'; 1`);
    await lade('de');
    await klick('.bestaetigung-abbrechen-btn', 300);
    pruefe('Neustart, Nein: zählt nicht', !(await stand()).letzteSicherung && !(await offen()));
    await lade('de');
    pruefe('Nach Nein: keine Frage mehr', !(await da('.bestaetigung-overlay')));
    // Andere App offen und App beendet
    await ev(`document.querySelectorAll('.faelligkeit-toast').forEach((t) => t.remove()); window.__antwort.share = 'haengt'; 1`);
    await klick('#btn-sicherung-mail');
    await klick('.mailwahl-andere', 400);
    pruefe('Andere App beendet: Frage gemerkt (Datei)', JSON.parse(await offen() || '{}').weg === 'datei');
    await ev(`window.__antwort.share = 'ok'; 1`);
    await lade('de');
    pruefe('Neustart: Frage „gespeichert oder verschickt?“', (await text('.bestaetigung-overlay h2')) === 'Hast du die Sicherung gespeichert oder verschickt?');
    await klick('.bestaetigung-ok-btn', 300);
    pruefe('Neustart, Ja: zählt als Datei', (await stand()).weg === 'datei');
    // Sicherung erstellen offen und App beendet
    await ev(`localStorage.removeItem('abo-warner:sicherungsstand'); document.querySelectorAll('.faelligkeit-toast').forEach((t) => t.remove()); window.__antwort.share = 'haengt'; 1`);
    await klick('#btn-sicherung-erstellen', 400);
    pruefe('Sicherung erstellen beendet: Frage gemerkt', JSON.parse(await offen() || '{}').weg === 'datei');
    await ev(`window.__antwort.share = 'ok'; 1`);
    await lade('de');
    pruefe('Neustart nach Sicherung erstellen: Frage', (await text('.bestaetigung-overlay h2')) === 'Hast du die Sicherung gespeichert oder verschickt?');
    await klick('.bestaetigung-abbrechen-btn', 300);
    // Kaputte gemerkte Frage: keine Frage, Fristen-Hinweis kommt normal
    await ev(`localStorage.setItem('abo-warner:sicherungsfrage', '{kaputt'); 1`);
    await lade('de');
    pruefe('Kaputte gemerkte Frage: keine Frage, Fristen-Hinweis normal', !(await da('.bestaetigung-overlay')) && (await da('.faelligkeit-toast:not(.sicherung-toast)')));
    // Anderer Dialog offen (z.B. Meldung beim Start): Frage wartet bis zum nächsten Start
    await ev(`localStorage.setItem('abo-warner:sicherungsfrage', JSON.stringify({ weg: 'mail', zeit: Date.now() - 5000 })); 1`);
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(EINTRAEGE(false))}).then(() => 1)`);
    await lade('de');
    pruefe('Ohne Fristen: Frage kommt beim Start', (await text('.bestaetigung-overlay h2')) === 'Hast du die Mail abgeschickt?');
    await klick('.bestaetigung-abbrechen-btn', 300);

    // Sicherung erstellen (Android): Frage, Abbruch des Teilen-Menüs fragt nicht
    await ev(`localStorage.removeItem('abo-warner:sicherungsstand'); window.__antwort.share = 'abbruch'; 1`);
    await klick('#btn-sicherung-erstellen');
    pruefe('Sicherung erstellen abgebrochen: keine Frage, nichts gezählt', !(await da('.bestaetigung-overlay')) && !(await offen()) && !(await stand()).letzteSicherung);

    // PDF fragt nie (keine Sicherung)
    await ev(`window.__antwort.share = 'ok'; 1`);
    await klick('#btn-uebersicht-pdf', 1200);
    pruefe('Übersicht als PDF: keine Frage, zählt nicht', !(await da('.bestaetigung-overlay')) && !(await offen()) && !(await stand()).letzteSicherung);

    // iPhone: System meldet gesendet/Entwurf; kein Auswahlfenster, keine Frage
    await plattform('ios');
    await frisch('de');
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(EINTRAEGE(false))}).then(() => 1)`);
    await lade('de');
    await ev(`window.__antwort.mail = 'entwurf'; window.__aufrufe = []; 1`);
    await klick('#btn-sicherung-mail', 500);
    pruefe('iPhone: kein Auswahlfenster, Entwurf zählt nicht', !(await da('.mailwahl-overlay')) && !(await da('.bestaetigung-overlay')) && !(await stand()).letzteSicherung && (await ev(`window.__aufrufe.some((a) => a.m === 'MailSicherung.sende') && !window.__aufrufe.some((a) => a.m === 'MailSicherung.ziele')`)));
    await ev(`window.__antwort.mail = 'abgebrochen'; 1`);
    await klick('#btn-sicherung-mail', 500);
    pruefe('iPhone: abgebrochen zählt nicht', !(await stand()).letzteSicherung);
    await ev(`window.__antwort.mail = 'gesendet'; 1`);
    await klick('#btn-sicherung-mail', 500);
    pruefe('iPhone: gesendet zählt sofort, keine Frage', (await stand()).weg === 'mail' && !(await da('.bestaetigung-overlay')) && !(await offen()));
    await ev(`localStorage.removeItem('abo-warner:sicherungsstand'); window.__antwort.share = 'ok'; 1`);
    await klick('#btn-sicherung-erstellen', 500);
    pruefe('iPhone: Sicherung erstellen zählt wie bisher, keine Frage', (await stand()).weg === 'datei' && !(await da('.bestaetigung-overlay')) && !(await offen()));

    // ---------- Ansichten: 5 Sprachen × 320/360/390 × 100/200 % ----------
    await plattform('android');
    for (const lang of SPRACHEN) {
        const s = await sprachdatei(lang);
        for (const [w, h] of BREITEN) {
            await groesse(w, h);
            await frisch(lang);
            await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(EINTRAEGE(false))}).then(() => 1)`);
            await lade(lang);
            for (const schrift of ['', '200%']) {
                const k = `${lang}-${w}-${schrift ? '200' : '100'}`;
                await ev(`document.documentElement.style.fontSize = ${JSON.stringify(schrift)}; document.querySelectorAll('.faelligkeit-toast').forEach((t) => t.remove()); 1`);
                await warte(250);
                const ansicht = async (name, erwartet) => {
                    const l = await ev(layoutPruefung(breite));
                    const d = await ev(`(() => { const d = document.querySelector('.modal-overlay:not([hidden]) .modal-dialog'); if (!d) return null; const r = d.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), h: innerHeight, w: innerWidth }; })()`);
                    pruefe(`${k} ${name}: Layout`, l.length === 0, JSON.stringify(l));
                    pruefe(`${k} ${name}: Fenster im Bildschirm`, d && d.top >= 0 && d.left >= 0 && d.right <= d.w && d.bottom <= d.h, JSON.stringify(d));
                    if (erwartet) pruefe(`${k} ${name}: Text`, (await text('.modal-overlay:not([hidden]) .modal-title')) === erwartet, await text('.modal-overlay:not([hidden]) .modal-title'));
                    await bild(`${k}-${name}`);
                };
                await setzeZiele([...ZWEI_ZIELE, LANG]);
                await ev(`window.__antwort.mail = 'zurueck'; 1`);
                await klick('#btn-sicherung-mail');
                await ansicht('1-auswahl', s['mailwahl.titel']);
                pruefe(`${k} Auswahl: Knöpfe übersetzt`, (await text('.mailwahl-andere')) === s['mailwahl.andere'] && (await text('#mailwahl-text')) === s['mailwahl.text']);
                await klick('.mailwahl-abbrechen', 250);
                await ev(`window.__antwort.mail = 'kein'; 1`);
                await klick('#btn-sicherung-mail');
                await ansicht('2-keine', s['mailwahl.titel']);
                pruefe(`${k} Keine: Satz übersetzt`, (await text('#mailwahl-text')) === s['mailwahl.keine']);
                await klick('.mailwahl-abbrechen', 250);
                await ev(`window.__antwort.mail = 'zurueck'; 1`);
                await setzeZiele([EINE]);
                await klick('#btn-sicherung-mail');
                await klick('.mailwahl-app', 500);
                await ansicht('3-frage-mail', s['frage.mailTitel']);
                pruefe(`${k} Frage Mail: Text und Knöpfe`, (await text('.bestaetigung-text')) === s['frage.mailText'] && (await text('.bestaetigung-ok-btn')) === s['frage.ja'] && (await text('.bestaetigung-abbrechen-btn')) === s['frage.nein']);
                await klick('.bestaetigung-abbrechen-btn', 300);
                pruefe(`${k} Nein: Meldung`, (await text('#daten-status')) === s['daten.nichtVermerkt'], await text('#daten-status'));
                await ev(`document.querySelector('.daten-panel').scrollIntoView(); 1`);
                const l2 = await ev(layoutPruefung(breite));
                pruefe(`${k} Meldung „nicht vermerkt“: Layout`, l2.length === 0, JSON.stringify(l2));
                await bild(`${k}-4-meldung`, '.daten-panel');
                await ev(`window.__antwort.share = 'ok'; 1`);
                await klick('#btn-sicherung-erstellen', 500);
                await ansicht('5-frage-datei', s['frage.dateiTitel']);
                pruefe(`${k} Frage Datei: Text`, (await text('.bestaetigung-text')) === s['frage.dateiText']);
                await klick('.bestaetigung-ok-btn', 300);
                pruefe(`${k} Ja: Meldung`, (await text('#daten-status')) === s['daten.dateiVermerkt'], await text('#daten-status'));
                // nicht zu öffnen: Meldung
                await ev(`window.__antwort.mail = 'nichtOeffenbar'; 1`);
                await klick('#btn-sicherung-mail');
                await klick('.mailwahl-app', 400);
                pruefe(`${k} Nicht zu öffnen: Meldung`, (await text('#daten-status')) === s['mailwahl.nichtOeffenbar'].replace('{name}', 'Notizpost'), await text('#daten-status'));
                await ev(`localStorage.removeItem('abo-warner:sicherungsstand'); 1`);
            }
            await ev(`document.documentElement.style.fontSize = ''; 1`);
        }
    }
    pruefe('keine Fehler in der Seite', seitenFehler.length === 0, seitenFehler.slice(0, 5).join(' | '));
} finally {
    fs.writeFileSync(path.join(ZIEL, 'ergebnis.json'), JSON.stringify({ fehler: fehlerAnzahl, pruefungen: ergebnisse.length, ergebnisse, seitenFehler }, null, 2));
    console.log(`${ergebnisse.length - fehlerAnzahl} von ${ergebnisse.length} Prüfungen bestanden, Bilder in ${ZIEL}`);
    ws.close(); ch.kill();
    process.exitCode = fehlerAnzahl ? 1 : 0;
}
