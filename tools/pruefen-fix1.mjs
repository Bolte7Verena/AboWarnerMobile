// Prüflauf 2.2.0, Behebung Prüfbericht Runde 1 (Funde 1–8, 10): Abläufe im Browser, die ein
// Unit-Test nicht sieht. Gleicher Aufbau wie tools/pruefen-220b.mjs (www/ über node serve.mjs,
// Port 4173, Chrome ohne Fenster, Plugins nachgebildet). Vorher rot, nachher grün.
// Aufruf: node tools/pruefen-fix1.mjs [Zielordner]
import { spawn } from 'child_process';
import { raeumeProfilAuf } from './testprofil.mjs';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { layoutPruefung } from './layout-pruefung.mjs';

const ZIEL = path.resolve(process.argv[2] || process.env.AWP_PRUEF_ZIEL || 'pruefung-fix1');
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
        'MailSicherung.ziele': () => ({ ziele: window.__antwort.mail === 'kein' ? [] : [{ paket: 'test.mail', activity: 'test.mail.Verfassen', typ: 'application/json', name: 'Test-Mail', symbol: '' }] }),
        'MailSicherung.oeffne': () => ({ ergebnis: 'zurueck' }),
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
        'Share.canShare': () => ({ value: true }),
        'Bewertung.anfragen': () => ({ angefragt: true }),
        'StoreSeite.oeffnen': () => {
            if (window.__antwort.store === 'fehler') throw new Error('kaputt');
            return { geoeffnet: window.__antwort.store !== 'nein' };
        }
    };
    const methoden = (name) => Object.keys(antworten).filter((k) => k.startsWith(name + '.')).map((k) => ({ name: k.split('.')[1], rtype: 'promise' }));
    window.Capacitor = {
        PluginHeaders: ['Kauf', 'MailSicherung', 'Share', 'Bewertung', 'StoreSeite'].map((name) => ({ name, methods: [...methoden(name), { name: 'addListener', rtype: 'callback' }, { name: 'removeListener', rtype: 'callback' }, { name: 'removeAllListeners', rtype: 'promise' }] })),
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
    const text = (sel) => ev(`(document.querySelector(${JSON.stringify(sel)})?.textContent || '').replace(/\u00AD/g, '').trim()`);
    const layout = async (name) => { const l = await ev(layoutPruefung(breite)); pruefe(`${name}: Layout`, l.length === 0, JSON.stringify(l)); };
    const aufrufe = (m) => ev(`window.__aufrufe.filter((a) => a.m === ${JSON.stringify(m)}).length`);
    const gespeichert = () => ev(`window.api.loadAbos()`);
    const letzte = () => text('#daten-letzte');
    // Datum heute + tage als JJJJ-MM-TT (Ortszeit, wie die App rechnet).
    const heuteIso = (tage = 0) => { const d = new Date(); d.setDate(d.getDate() + tage); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
    const EINTRAG = (nr, extra = {}) => ({ id: 'abo_' + (Date.now() - 100 * 86400000 + nr), name: 'Fitnessstudio ' + nr, kosten: 39.9, waehrung: 'EUR', turnus: 'Monatlich', kategorie: 'Sport', naechsteZahlung: heuteIso(80), kuendigungsfristTage: 14, ...extra });
    // Erwartete Texte aus den Sprachdateien (gebaut in www/index.js steckt dasselbe).
    const sprachdatei = async (lang) => (await import(`../src/i18n/${lang}.js`)).default;

    await plattform('android');
    for (const lang of SPRACHEN) {
        const s = await sprachdatei(lang);
        await groesse(360, 740);

        // ---------- Fund 8: leere Liste, nichts zu sichern ----------
        await frisch(lang);
        const vorher = await letzte();
        await ev(`window.__aufrufe = []; document.getElementById('btn-sicherung-mail').click()`);
        await warte(500);
        pruefe(`${lang} Fund 8: Per E-Mail sichern bei 0 Einträgen ruft kein Mailprogramm auf`, (await aufrufe('MailSicherung.sende')) + (await aufrufe('MailSicherung.ziele')) + (await aufrufe('MailSicherung.oeffne')) === 0);
        pruefe(`${lang} Fund 8: freundlicher Hinweis „nichts zu sichern“`, (await text('#daten-status')) === s['daten.nichtsZuSichern'], await text('#daten-status'));
        pruefe(`${lang} Fund 8: „Letzte Sicherung“ bleibt (Mail)`, (await letzte()) === vorher, `${vorher} -> ${await letzte()}`);
        await ev(`window.__aufrufe = []; document.getElementById('btn-sicherung-erstellen').click()`);
        await warte(500);
        pruefe(`${lang} Fund 8: Sicherung erstellen bei 0 Einträgen öffnet kein Teilen-Menü`, (await aufrufe('Share.share')) === 0);
        pruefe(`${lang} Fund 8: Hinweis auch bei Sicherung erstellen`, (await text('#daten-status')) === s['daten.nichtsZuSichern'], await text('#daten-status'));
        pruefe(`${lang} Fund 8: „Letzte Sicherung“ bleibt (Datei)`, (await letzte()) === vorher);
        // Archiv gelöschter Kündigungen vorhanden, aber keine Einträge: ebenfalls nichts zu sichern.
        await ev(`localStorage.setItem('abo-warner:ersparnis', JSON.stringify([{ id: 'abo_weg', kosten: 10, waehrung: 'EUR', turnus: 'Monatlich', ende: '2026-01-01' }])); 1`);
        await lade(lang);
        await ev(`window.__aufrufe = []; document.getElementById('btn-sicherung-mail').click()`);
        await warte(500);
        pruefe(`${lang} Fund 8: mit Ersparnis-Archiv, ohne Einträge: kein Mailprogramm`, (await aufrufe('MailSicherung.sende')) + (await aufrufe('MailSicherung.ziele')) + (await aufrufe('MailSicherung.oeffne')) === 0 && (await text('#daten-status')) === s['daten.nichtsZuSichern']);
        await ev(`window.__aufrufe = []; document.getElementById('btn-sicherung-erstellen').click()`);
        await warte(500);
        pruefe(`${lang} Fund 8: mit Ersparnis-Archiv, ohne Einträge: keine Datei`, (await aufrufe('Share.share')) === 0 && (await text('#daten-status')) === s['daten.nichtsZuSichern']);
        pruefe(`${lang} Fund 8: „Letzte Sicherung“ bleibt (mit Archiv)`, (await letzte()) === vorher);
        // Übersicht als PDF bei leerer Liste: keine leere PDF, kurzer Hinweis.
        await ev(`window.__aufrufe = []; document.getElementById('btn-uebersicht-pdf').click()`);
        await warte(500);
        pruefe(`${lang} Fund 8: Übersicht als PDF bei 0 Einträgen erzeugt keine leere PDF`, (await aufrufe('Share.share')) === 0 && (await text('#daten-status')) === s['daten.nichtsFuerPdf'], await text('#daten-status'));
        // Gegenprobe: mit einem Eintrag geht die Mail raus und zählt.
        await ev(`window.api.ersetzeAlleAbos(${JSON.stringify([EINTRAG(1)])}).then(() => 1)`);
        await lade(lang);
        await ev(`window.__aufrufe = []; document.getElementById('btn-sicherung-mail').click()`);
        await warte(500);
        // Android ab vc10: Mail-App wählen, zurück, „Ja“ -> zählt.
        await ev(`document.querySelector('.mailwahl-app').click()`);
        await warte(500);
        await ev(`document.querySelector('.bestaetigung-ok-btn').click()`);
        await warte(300);
        pruefe(`${lang} Fund 8 Gegenprobe: mit Eintrag geht die Sicherung an das Mailprogramm`, (await aufrufe('MailSicherung.oeffne')) === 1 && (await letzte()) !== vorher, await letzte());

        // ---------- Fund 10: Bearbeiten speichert keine alte Fassung ----------
        const e = EINTRAG(2, { gekuendigt: true, gekuendigtZum: heuteIso(30), gekuendigtAm: heuteIso(-15), bestaetigungFrageAb: heuteIso(-1) });
        await ev(`window.api.ersetzeAlleAbos(${JSON.stringify([e])}).then(() => 1)`);
        await lade(lang);
        await ev(`document.querySelectorAll('.faelligkeit-toast, .nachfrage-toast').forEach((x) => x.remove())`);
        await ev(`document.querySelector('.abo-karte .edit-btn').click()`);
        await warte(300);
        // Während das Formular offen ist: „Bestätigung da?“ mit Ja beantwortet (gespeichert).
        await ev(`window.api.loadAbos().then((l) => window.api.updateAbo({ ...l[0], bestaetigt: true, bestaetigungFrageAb: undefined })).then(() => 1)`);
        await ev(`(() => { const f = document.querySelector('.abo-edit-form [data-feld="kosten"]'); f.value = '41'; f.dispatchEvent(new Event('input', { bubbles: true })); f.dispatchEvent(new Event('blur')); return 1; })()`);
        await ev(`document.querySelector('.abo-edit-form .save-btn').click()`);
        await warte(600);
        const nach = (await gespeichert())[0];
        pruefe(`${lang} Fund 10: Speichern übernimmt das Formularfeld`, nach && Number(nach.kosten) === 41, JSON.stringify(nach && nach.kosten));
        pruefe(`${lang} Fund 10: Speichern lässt die inzwischen gesetzte Bestätigung stehen`, nach && nach.bestaetigt === true && !nach.bestaetigungFrageAb, JSON.stringify(nach));
        // Eintrag gelöscht, während das Formular offen ist: nichts anlegen, Formular zu, Liste neu.
        await ev(`document.querySelector('.abo-karte .edit-btn').click()`);
        await warte(300);
        await ev(`window.api.deleteAbo(${JSON.stringify(e.id)}).then(() => 1)`);
        await ev(`document.querySelector('.abo-edit-form .save-btn').click()`);
        await warte(600);
        pruefe(`${lang} Fund 10: gelöschter Eintrag wird beim Speichern nicht wieder angelegt`, (await gespeichert()).length === 0);
        pruefe(`${lang} Fund 10: Formular zu, Liste neu, keine Fehlermeldung`, !(await ev(`!!document.querySelector('.abo-edit-form')`)) && !(await ev(`!!document.querySelector('.meldung-overlay, .bestaetigung-overlay')`)) && (await ev(`document.querySelectorAll('.abo-karte').length`)) === 0);
        // Kündigen: Eintrag während des Fensters „Gekündigt zum“ gelöscht -> nichts anlegen.
        const k = EINTRAG(3);
        await ev(`window.api.ersetzeAlleAbos(${JSON.stringify([k])}).then(() => 1)`);
        await lade(lang);
        await ev(`document.querySelectorAll('.faelligkeit-toast, .nachfrage-toast').forEach((x) => x.remove())`);
        await ev(`window.aboKuendigen(${JSON.stringify(k.id)}); 1`);
        await warte(400);
        pruefe(`${lang} Fund 14: Fenster „Gekündigt zum“ mit eigenem Nein-Knopf`, (await text('.bestaetigung-abbrechen-btn')) === s['gekuendigt.nein'], await text('.bestaetigung-abbrechen-btn'));
        await ev(`window.api.deleteAbo(${JSON.stringify(k.id)}).then(() => 1)`);
        await ev(`document.querySelector('.bestaetigung-ok-btn').click()`);
        await warte(600);
        pruefe(`${lang} Fund 10: Kündigen eines inzwischen gelöschten Eintrags legt nichts an`, (await gespeichert()).length === 0 && !(await ev(`!!document.querySelector('.meldung-overlay')`)));
        // Zurücknehmen, Haken: lesen frisch (aendereGespeichertesAbo); Gegenprobe Haken.
        const h = EINTRAG(4, { gekuendigt: true, gekuendigtZum: heuteIso(30), gekuendigtAm: heuteIso(-15), bestaetigt: false });
        await ev(`window.api.ersetzeAlleAbos(${JSON.stringify([h])}).then(() => 1)`);
        await lade(lang);
        await ev(`document.querySelectorAll('.faelligkeit-toast, .nachfrage-toast').forEach((x) => x.remove())`);
        await ev(`window.api.loadAbos().then((l) => window.api.updateAbo({ ...l[0], kosten: 50 })).then(() => 1)`);
        await ev(`(() => { const x = document.querySelector('.bestaetigt-input'); x.checked = true; x.dispatchEvent(new Event('change')); return 1; })()`);
        await warte(600);
        const hn = (await gespeichert())[0];
        pruefe(`${lang} Fund 10: Haken setzt nur den Haken, inzwischen geänderte Kosten bleiben`, hn && hn.bestaetigt === true && Number(hn.kosten) === 50, JSON.stringify(hn));
        await ev(`document.querySelector('.abo-karte .edit-btn').click()`);
        await warte(300);
        await ev(`document.querySelector('.zuruecknehmen-btn').click()`);
        await warte(300);
        pruefe(`${lang} Fund 14: „Kündigung zurücknehmen?“ mit eindeutigem Nein-Knopf`, (await text('.bestaetigung-abbrechen-btn')) === s['zuruecknehmen.nein'] && (await text('.bestaetigung-ok-btn')) === s['zuruecknehmen.ja'], `${await text('.bestaetigung-abbrechen-btn')} / ${await text('.bestaetigung-ok-btn')}`);
        await ev(`document.querySelector('.bestaetigung-abbrechen-btn').click()`);
        await warte(300);
        pruefe(`${lang} Fund 14: Nein lässt die Kündigung stehen`, (await gespeichert())[0].gekuendigt === true);

        // ---------- Fund 7: Fenster beginnen oben (große Schrift, 320 × 420 px) ----------
        await groesse(320, 420); // niedrig, damit die Fenster bei 200 % scrollen müssen
        await ev(`window.api.ersetzeAlleAbos(${JSON.stringify([EINTRAG(5)])}).then(() => 1)`);
        await lade(lang);
        await ev(`document.querySelectorAll('.faelligkeit-toast, .nachfrage-toast').forEach((x) => x.remove())`);
        await ev(`document.documentElement.style.fontSize = '200%'`);
        await warte(300);
        await ev(`document.querySelector('.abo-karte .cancel-btn').click()`);
        await warte(400);
        await ev(`document.querySelector('.mark-cancelled-btn').click()`);
        await warte(400);
        pruefe(`${lang} Fund 7: Fenster „Gekündigt zum“ beginnt oben`, (await ev(`document.querySelector('.bestaetigung-overlay .modal-dialog').scrollTop`)) === 0);
        await ev(`document.querySelector('.bestaetigung-ok-btn').click()`);
        await warte(700);
        const oben = await ev(`(() => { const d = document.querySelector('.meldung-overlay .modal-dialog'); return d ? { top: d.scrollTop, hoch: d.scrollHeight > d.clientHeight, fokus: document.activeElement?.className || '' } : null; })()`);
        pruefe(`${lang} Fund 7: Meldung nach dem Kündigen beginnt oben, Fokus auf OK`, oben && oben.top === 0 && /meldung-ok-btn/.test(oben.fokus), JSON.stringify(oben));
        if (lang === 'fr') pruefe('fr Fund 7: Meldung ist bei 200 % höher als der Bildschirm (sonst prüft der Test nichts)', oben && oben.hoch, JSON.stringify(oben));
        await bild(`${lang}-7-meldung-gekuendigt-200`);
        await ev(`document.querySelector('.meldung-ok-btn').click()`);
        await warte(200);
        // Löschen-Frage: Fokus auf Abbrechen, Fenster oben
        await ev(`document.querySelector('.abo-karte .delete-btn').click()`);
        await warte(300);
        pruefe(`${lang} Fund 7: Löschen-Frage beginnt oben, Fokus auf Abbrechen`, (await ev(`document.querySelector('.bestaetigung-overlay .modal-dialog').scrollTop`)) === 0 && (await ev(`document.activeElement.classList.contains('bestaetigung-abbrechen-btn')`)));
        await ev(`document.querySelector('.bestaetigung-abbrechen-btn').click()`);
        await ev(`document.documentElement.style.fontSize = ''`);
    }
    pruefe('keine Fehler in der Seite', seitenFehler.length === 0, seitenFehler.slice(0, 5).join(' | '));
} finally {
    fs.writeFileSync(path.join(ZIEL, 'ergebnis.json'), JSON.stringify({ fehler: fehlerAnzahl, pruefungen: ergebnisse.length, ergebnisse, seitenFehler }, null, 2));
    console.log(`${ergebnisse.length - fehlerAnzahl} von ${ergebnisse.length} Prüfungen bestanden, Bilder in ${ZIEL}`);
    ws.close(); ch.kill();
    process.exitCode = fehlerAnzahl ? 1 : 0;
}
