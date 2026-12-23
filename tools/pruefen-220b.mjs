// Prüflauf 2.2.0, Auftrag 2: "Bestätigung da?", Nachfass-Schreiben, Ersparnis, "Kündigung
// zurücknehmen", Haken am Eintrag, "App weiterempfehlen", Hinweise beim Start (höchstens einer)
// und die Bitte um Bewertung (nur iPhone) in 5 Sprachen bei 320, 360 und 390 px, dazu große Schrift.
// Gleicher Aufbau wie tools/pruefen-220.mjs (www/ über node serve.mjs, Port 4173, Chrome ohne
// Fenster, Plugins nachgebildet). Die App selbst bleibt unverändert.
// Aufruf: node tools/pruefen-220b.mjs [Zielordner]
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import os from 'os';

const ZIEL = path.resolve(process.argv[2] || process.env.AWP_PRUEF_ZIEL || 'pruefung-220b');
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

// Läuft in der Seite: alles, was über den Rand ragt oder abgeschnitten ist.
const LAYOUT_PRUEFUNG = `(() => {
    const w = innerWidth, aus = [];
    const scrollt = (el) => { for (let p = el.parentElement; p; p = p.parentElement) { const s = getComputedStyle(p); if (/(auto|scroll)/.test(s.overflowX) && p.scrollWidth > p.clientWidth) return true; } return false; };
    if (document.documentElement.scrollWidth > w + 0.5) aus.push('Seite breiter als Bildschirm: ' + document.documentElement.scrollWidth);
    for (const el of document.querySelectorAll('body *')) {
        if (el.closest('[hidden]') || el.closest('script,style,svg') || el.id === '__x') continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        const s = getComputedStyle(el);
        if (s.visibility === 'hidden' || s.display === 'none') continue;
        if ((r.right > w + 0.5 || r.left < -0.5) && !scrollt(el)) aus.push('ragt raus: ' + (el.className || el.tagName) + ' (in #' + (el.parentElement.closest('[id]')?.id || '-') + ') ' + Math.round(r.left) + '..' + Math.round(r.right));
        if (el.scrollWidth > el.clientWidth + 1 && /hidden|clip/.test(s.overflowX) && el.children.length === 0 && el.textContent.trim()) aus.push('abgeschnitten: ' + (el.className || el.tagName) + ' "' + el.textContent.trim().slice(0, 40) + '"');
    }
    return [...new Set(aus)].slice(0, 12);
})()`;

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
    const layout = async (name, filter = () => true) => { const l = (await ev(LAYOUT_PRUEFUNG)).filter(filter); pruefe(`${name}: Layout`, l.length === 0, JSON.stringify(l)); };
    const vorTagen = (tage) => heuteIso(-tage);
    const id = (tageAlt, nr) => 'abo_' + (Date.now() - tageAlt * 86400000 + nr);
    // Einträge: gekündigt und wartend (Nachfrage fällig), gekündigt mit Haken, laufend
    const LISTE = (fristRot = false) => [
        { id: id(200, 1), name: 'Fitnessstudio', kosten: 39.9, waehrung: 'EUR', turnus: 'Monatlich', kategorie: 'Sport', naechsteZahlung: heuteIso(20), kuendigungsfristTage: 14, gekuendigt: true, gekuendigtZum: heuteIso(30), gekuendigtAm: vorTagen(15), bestaetigungFrageAb: vorTagen(1) },
        { id: id(150, 2), name: 'Zeitschrift', kosten: 60, waehrung: 'EUR', turnus: 'Jährlich', kategorie: 'Sonstiges', naechsteZahlung: heuteIso(200), kuendigungsfristTage: 30, gekuendigt: true, gekuendigtZum: vorTagen(10), gekuendigtAm: vorTagen(60), bestaetigt: true },
        { id: id(100, 3), name: 'Streaming-Abo', kosten: 12.99, waehrung: 'EUR', turnus: 'Monatlich', kategorie: 'Streaming', naechsteZahlung: heuteIso(fristRot ? 5 : 40), kuendigungsfristTage: fristRot ? 0 : 0, jederzeitKuendbar: !fristRot }
    ];
    const frischeSicherung = `localStorage.setItem('abo-warner:sicherungsstand', JSON.stringify({ letzteSicherung: Date.now(), weg: 'mail', letzteAenderung: Date.now() - 1000, ersterEintrag: Date.now() - 300 * 86400000 }));`;
    async function mitListe(lang, liste, extra = '') {
        await frisch(lang);
        await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(liste)}).then(() => { ${frischeSicherung} ${extra} return 1; })`);
        await lade(lang);
    }
    const toasts = () => ev(`document.querySelectorAll('.faelligkeit-toast').length + document.querySelectorAll('.meldung-overlay').length`);

    await plattform('android');
    // AWP_NUR_ABLAEUFE=1: nur die Abläufe unten (schneller bei der Fehlersuche)
    for (const lang of process.env.AWP_NUR_ABLAEUFE ? [] : SPRACHEN) {
        for (const [w, h] of BREITEN) {
            const k = `${lang}-${w}`;
            await groesse(w, h);
            // 1. Beim Start: "Ist die Kündigungsbestätigung da?" (eine Nachfrage, kein anderer Hinweis)
            await mitListe(lang, LISTE(), `localStorage.setItem('abo-warner:ersparnis', JSON.stringify([{ id: 'abo_weg', kosten: 10, waehrung: 'USD', turnus: 'Monatlich', ende: '2026-01-01' }]));`);
            pruefe(`${k} Nachfrage: erscheint`, await ev(`!!document.querySelector('.nachfrage-toast')`));
            pruefe(`${k} Nachfrage: nur ein Hinweis`, (await toasts()) === 1, String(await toasts()));
            const nf = await text('.nachfrage-toast');
            pruefe(`${k} Nachfrage: nennt Eintrag und Tag`, nf.includes('Fitnessstudio') && /\d/.test(nf), nf);
            pruefe(`${k} Nachfrage: drei Knöpfe`, (await ev(`document.querySelectorAll('.nachfrage-toast button').length`)) === 3);
            await layout(`${k} Nachfrage`);
            await bild(`${k}-1-nachfrage`);
            await bild(`${k}-1b-nachfrage-toast`, '.nachfrage-toast');
            // 2. Ersparnis unter den Summen (2 gekündigte + 1 gelöschte in USD -> "ca.")
            const ers = await text('.stat-ersparnis');
            pruefe(`${k} Ersparnis: Zeile da, mit 3 Kündigungen und "ca."`, / 3[\s\u00a0]/.test(ers) && ers.length > 20, ers);
            await bild(`${k}-2-ersparnis`, '#stats-grid');
            // 3. Karte mit Haken
            const haken = await ev(`[...document.querySelectorAll('.bestaetigt-haken')].map((h) => ({ an: h.querySelector('input').checked, t: h.textContent.trim(), hoehe: h.getBoundingClientRect().height }))`);
            pruefe(`${k} Karte: Haken an beiden gekündigten Einträgen, einer gesetzt`, haken.length === 2 && haken.filter((x) => x.an).length === 1 && haken.every((x) => x.hoehe >= 28), JSON.stringify(haken));
            await layout(`${k} Liste`);
            await bild(`${k}-3-karte`, '.abo-karte.gekuendigt');
            // 4. "Nein" -> Nachfass-Schreiben
            await ev(`document.querySelector('.nachfrage-nein').click()`);
            await warte(600);
            const nachfass = await ev(`(() => { const o = document.querySelector('.nachfass-overlay'); if (!o) return null; return { titel: o.querySelector('.modal-title').textContent, markieren: !!o.querySelector('.mark-cancelled-btn'), kopieren: !!o.querySelector('.copy-btn'), pdf: !!o.querySelector('.export-schreiben-btn'), brief: o.querySelector('textarea').value }; })()`);
            pruefe(`${k} Nachfass: Fenster offen, ohne "markieren", mit Kopieren und PDF`, nachfass && !nachfass.markieren && nachfass.kopieren && nachfass.pdf && nachfass.titel.includes('Fitnessstudio'), JSON.stringify(nachfass)?.slice(0, 200));
            pruefe(`${k} Nachfass: Brief nennt Tag der Kündigung`, nachfass && new RegExp(String(new Date(Date.now() - 15 * 86400000).getFullYear())).test(nachfass.brief), nachfass?.brief.slice(0, 300));
            await layout(`${k} Nachfass`);
            await bild(`${k}-4-nachfass`);
            const st = await ev(`window.api.loadAbos().then((a) => a.find((x) => x.name === 'Fitnessstudio').bestaetigungFrageAb)`);
            pruefe(`${k} Nachfass: nächste Nachfrage in 14 Tagen`, st === heuteIso(14), st);
            await ev(`document.querySelector('.nachfass-overlay .modal-close-btn').click()`);
            await warte(200);
            // 5. Bearbeiten -> "Kündigung zurücknehmen"
            await ev(`document.querySelector('.abo-karte.gekuendigt .edit-btn').click()`);
            await warte(300);
            pruefe(`${k} Bearbeiten: Knopf "Kündigung zurücknehmen"`, await ev(`!!document.querySelector('.zuruecknehmen-btn')`));
            await layout(`${k} Bearbeiten`);
            await bild(`${k}-5-zuruecknehmen`, '.abo-edit-form');
            await ev(`document.querySelector('.zuruecknehmen-btn').click()`);
            await warte(300);
            await layout(`${k} Zurücknehmen-Frage`);
            await bild(`${k}-5b-zuruecknehmen-frage`);
            await ev(`document.querySelector('.bestaetigung-ok-btn').click()`);
            await warte(600);
            const nachher = await ev(`window.api.loadAbos().then((a) => a.find((x) => x.name === 'Fitnessstudio') || a[0])`);
            pruefe(`${k} Zurückgenommen: Eintrag läuft wieder, Felder weg`, !nachher.gekuendigt && !nachher.gekuendigtAm && !nachher.bestaetigungFrageAb, JSON.stringify(nachher));
            const ers2 = await text('.stat-ersparnis');
            pruefe(`${k} Zurückgenommen: Ersparnis zählt 2`, / 2[\s\u00a0]/.test(ers2), ers2);
            // 6. Kündigen -> Meldung mit Ersparnis
            await ev(`[...document.querySelectorAll('.abo-karte')].find((x) => x.textContent.includes('Streaming-Abo')).querySelector('.cancel-btn').click()`);
            await warte(300);
            await ev(`document.querySelector('.mark-cancelled-btn').click()`);
            await warte(300);
            await ev(`document.querySelector('.bestaetigung-ok-btn').click()`);
            await warte(700);
            const meldung = await text('.meldung-overlay .bestaetigung-text');
            pruefe(`${k} Gekündigt: Meldung mit Betrag und 14 Tagen`, /155[,.]88/.test(meldung) && /14/.test(meldung), meldung);
            await layout(`${k} Gekündigt-Meldung`);
            await bild(`${k}-6-gekuendigt`);
            await ev(`document.querySelector('.meldung-ok-btn').click()`);
            await warte(200);
            const neu = await ev(`window.api.loadAbos().then((a) => a.find((x) => x.name === 'Streaming-Abo'))`);
            pruefe(`${k} Gekündigt: Tag und Nachfrage gespeichert`, neu.gekuendigtAm === heuteIso(0) && neu.bestaetigungFrageAb === heuteIso(14), JSON.stringify(neu));
            // 7. Haken setzen und wieder wegnehmen
            await ev(`[...document.querySelectorAll('.abo-karte')].find((x) => x.textContent.includes('Streaming-Abo')).querySelector('.bestaetigt-input').click()`);
            await warte(500);
            pruefe(`${k} Haken: gesetzt und gespeichert`, (await ev(`window.api.loadAbos().then((a) => a.find((x) => x.name === 'Streaming-Abo').bestaetigt === true)`)));
            await ev(`[...document.querySelectorAll('.abo-karte')].find((x) => x.textContent.includes('Streaming-Abo')).querySelector('.bestaetigt-input').click()`);
            await warte(500);
            pruefe(`${k} Haken: weggenommen, Nachfrage in 14 Tagen`, (await ev(`window.api.loadAbos().then((a) => { const x = a.find((y) => y.name === 'Streaming-Abo'); return !x.bestaetigt && x.bestaetigungFrageAb === ${JSON.stringify(heuteIso(14))}; })`)));
            // 8. Fußzeile: App weiterempfehlen
            await ev(`window.__aufrufe = []; document.getElementById('btn-weiterempfehlen').scrollIntoView()`);
            await layout(`${k} Fußzeile`);
            await bild(`${k}-8-fuss`, '.site-footer');
            await ev(`document.getElementById('btn-weiterempfehlen').click()`);
            await warte(300);
            const teilen = await ev(`window.__aufrufe.find((a) => a.m === 'Share.share')?.o`);
            pruefe(`${k} Weiterempfehlen: Teilen-Menü mit Text und Adresse`, teilen && teilen.url === 'https://abo-warner-pro.com' && teilen.text.length > 30 && !/\d[,.]\d\d|€/.test(teilen.text), JSON.stringify(teilen));
            pruefe(`${k} Weiterempfehlen: kein Fenster, kein Hinweis`, (await toasts()) === 0 && !(await ev(`!!document.querySelector('.modal-overlay:not([hidden])')`)));
            // 8b. App bewerten: öffnet nur die Store-Seite; geht das nicht, eine kurze Meldung
            const knopfText = await text('#btn-app-bewerten');
            pruefe(`${k} App bewerten: Knopf übersetzt, neben Weiterempfehlen`, knopfText.length > 3 && !knopfText.includes('bewerten.') && (await ev(`document.getElementById('btn-weiterempfehlen').nextElementSibling?.id === 'btn-app-bewerten'`)), knopfText);
            await ev(`window.__aufrufe = []; window.__antwort.store = 'ok'; document.getElementById('btn-app-bewerten').click()`);
            await warte(300);
            pruefe(`${k} App bewerten: Store-Seite geöffnet, keine Meldung`, (await ev(`window.__aufrufe.filter((a) => a.m === 'StoreSeite.oeffnen').length`)) === 1 && (await toasts()) === 0 && (await ev(`window.__aufrufe.filter((a) => a.m === 'Bewertung.anfragen').length`)) === 0);
            for (const fall of ['nein', 'fehler']) {
                await ev(`window.__antwort.store = '${fall}'; document.getElementById('btn-app-bewerten').click()`);
                await warte(400);
                const m = await text('.meldung-overlay');
                pruefe(`${k} App bewerten (${fall}): kurze Meldung`, (await ev(`document.querySelectorAll('.meldung-overlay').length`)) === 1 && m.length > 20 && !m.includes('bewerten.'), m);
                if (fall === 'nein') { await layout(`${k} App bewerten: Meldung`); await bild(`${k}-8b-bewerten-meldung`); }
                await ev(`document.querySelector('.meldung-overlay .meldung-ok-btn').click()`);
                await warte(300);
            }
            await ev(`window.__antwort.store = 'ok'`);
        }
    }

    // ---------- Reihenfolge der Hinweise beim Start (Deutsch, 360 px) ----------
    await groesse(360, 740);
    await plattform('android');
    const alteSicherung = `localStorage.setItem('abo-warner:sicherungsstand', JSON.stringify({ letzteSicherung: Date.now() - 100 * 86400000, weg: 'datei', letzteAenderung: Date.now() - 90 * 86400000, ersterEintrag: Date.now() - 300 * 86400000 }));`;
    // Pro-Stand "Bestand aus Daten einer älteren Version, Danke noch nicht gezeigt" – so, wie ihn
    // der erste Start nach dem Update anlegt. Die App liest zuerst die Datei pro-status.json
    // (Web-Fassung von @capacitor/filesystem: IndexedDB "Disc"), dann die Kopie im lokalen Speicher.
    const dankStand = JSON.stringify({ version: 1, bestand: true, grund: 'daten', kauf: false, dankGezeigt: false, angelegtAm: new Date().toISOString() });
    const dank = `localStorage.setItem('abo-warner:pro-status', ${JSON.stringify(dankStand)});
        await new Promise((fertig, fehler) => { const q = indexedDB.open('Disc'); q.onerror = fehler; q.onsuccess = () => {
            const tx = q.result.transaction('FileStorage', 'readwrite'); const st = tx.objectStore('FileStorage');
            const alle = st.getAllKeys(); alle.onsuccess = () => { const key = alle.result.find((x) => String(x).endsWith('pro-status.json'));
                const g = st.get(key); g.onsuccess = () => { const e = g.result; e.content = ${JSON.stringify(dankStand)}; e.size = e.content.length; st.put(e); }; };
            tx.oncomplete = () => fertig(1); tx.onerror = fehler; }; });`;
    const zustand = () => ev(`({ dank: !!document.querySelector('.meldung-overlay'), frist: !!document.querySelector('.faelligkeit-toast:not(.sicherung-toast)'), nachfrage: !!document.querySelector('.nachfrage-toast'), sicherung: !!document.querySelector('.sicherung-toast:not(.nachfrage-toast)'), anzahl: document.querySelectorAll('.faelligkeit-toast, .meldung-overlay').length })`);
    await frisch('de');
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(LISTE(true))}).then(async () => { ${alteSicherung} ${dank} return 1; })`);
    await lade('de');
    await warte(500);
    let z = await zustand();
    pruefe('Start: alles fällig -> nur Danke', z.dank && z.anzahl === 1, JSON.stringify(z));
    await bild('de-360-9a-danke');
    await ev(`document.querySelector('.meldung-ok-btn')?.click()`);
    await lade('de');
    z = await zustand();
    pruefe('Start: danach nur Fristen', z.frist && z.anzahl === 1, JSON.stringify(z));
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(LISTE(false))}).then(() => { ${alteSicherung} return 1; })`);
    await lade('de');
    z = await zustand();
    pruefe('Start: ohne Fristen nur "Bestätigung da?"', z.nachfrage && z.anzahl === 1, JSON.stringify(z));
    await ev(`document.querySelector('.nachfrage-spaeter').click()`);
    await warte(400);
    const spaeter = await ev(`window.api.loadAbos().then((a) => a.find((x) => x.name === 'Fitnessstudio').bestaetigungFrageAb)`);
    pruefe('"Später": 7 Tage Ruhe', spaeter === heuteIso(7), spaeter);
    await lade('de');
    z = await zustand();
    pruefe('Start: danach nur die alte Sicherung', z.sicherung && z.anzahl === 1, JSON.stringify(z));
    // "Ja": Haken, keine weitere Nachfrage
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(LISTE(false))}).then(() => { ${frischeSicherung} return 1; })`);
    await lade('de');
    await ev(`document.querySelector('.nachfrage-ja').click()`);
    await warte(500);
    pruefe('"Ja": Haken gesetzt, Karte zeigt es', (await ev(`window.api.loadAbos().then((a) => a.find((x) => x.name === 'Fitnessstudio').bestaetigt === true)`)) && (await ev(`[...document.querySelectorAll('.abo-karte')].find((x) => x.textContent.includes('Fitnessstudio')).querySelector('.bestaetigt-input').checked`)));
    await lade('de');
    pruefe('"Ja": keine weitere Nachfrage', !(await ev(`!!document.querySelector('.nachfrage-toast')`)));
    // Alte Kündigung ohne Datum: keine Nachfrage, Haken geht
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify([{ ...LISTE()[0], gekuendigtAm: undefined, bestaetigungFrageAb: undefined }])}).then(() => { ${frischeSicherung} return 1; })`);
    await lade('de');
    pruefe('Alte Kündigung ohne Datum: keine Nachfrage', !(await ev(`!!document.querySelector('.nachfrage-toast')`)));
    pruefe('Alte Kündigung ohne Datum: Haken vorhanden', await ev(`!!document.querySelector('.bestaetigt-input')`));
    // Gelöschte Kündigung: Ersparnis bleibt, Sicherung trägt sie, Wiederherstellen zählt nicht doppelt
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(LISTE(false))}).then(() => { localStorage.removeItem('abo-warner:ersparnis'); ${frischeSicherung} return 1; })`);
    await lade('de');
    const vorLoeschen = await text('.stat-ersparnis');
    await ev(`window.api.deleteAbo(${JSON.stringify(LISTE()[0].id)}).then(() => window.zeigeAbos())`);
    await warte(300);
    pruefe('Gelöscht: Ersparnis bleibt gleich', (await text('.stat-ersparnis')) === vorLoeschen, `${vorLoeschen} / ${await text('.stat-ersparnis')}`);
    await ev(`window.__aufrufe = []; window.__antwort.share = 'ok'`);
    await ev(`document.getElementById('btn-sicherung-erstellen').click()`);
    await warte(600);
    const datei = await ev(`(async () => { const a = window.__aufrufe.find((x) => x.m === 'Share.share'); const { Filesystem, Directory, Encoding } = window.__fs || {}; return a ? a.o.url : null; })()`);
    pruefe('Sicherung erstellt (mit Ersparnis-Archiv)', !!datei, String(datei));
    // Wiederherstellen einer alten Sicherung, die den gelöschten Eintrag noch enthält
    const altDatei = path.join(ZIEL, 'alte-sicherung.json');
    fs.writeFileSync(altDatei, JSON.stringify(LISTE(false), null, 2));
    const { root } = await c('DOM.getDocument', {});
    const { nodeId } = await c('DOM.querySelector', { nodeId: root.nodeId, selector: '#input-sicherung-datei' });
    await c('DOM.setFileInputFiles', { nodeId, files: [altDatei] });
    await warte(800);
    await ev(`document.querySelector('.bestaetigung-ok-btn')?.click()`);
    await warte(800);
    pruefe('Wiederhergestellt: Ersparnis nicht doppelt', (await text('.stat-ersparnis')) === vorLoeschen, `${vorLoeschen} / ${await text('.stat-ersparnis')}`);
    fs.unlinkSync(altDatei);

    // ---------- Bitte um Bewertung ----------
    async function neuerEintrag(name) {
        await ev(`document.getElementById('btn-neues-abo').click()`);
        await warte(300);
        await ev(`(() => { const s = (id, v) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
            s('input-name', ${JSON.stringify(name)}); s('input-kosten', '5'); s('input-turnus', 'Monatlich'); s('input-kategorie', 'Sonstiges'); s('input-datum-iso', ${JSON.stringify(heuteIso(60))}); s('input-frist', '14');
            document.activeElement?.blur(); document.getElementById('btn-speichern').click(); return 1; })()`);
        await warte(2200);
    }
    const bewertungen = () => ev(`window.__aufrufe.filter((a) => a.m === 'Bewertung.anfragen').length`);
    const alt = (tage) => [0, 1, 2].map((i) => ({ ...LISTE(false)[2], id: id(tage, i), name: `Eintrag ${i}`, gekuendigt: undefined }));
    await plattform('ios');
    await frisch('de');
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(alt(30))}).then(() => { ${frischeSicherung} return 1; })`);
    await lade('de');
    pruefe('Bewertung: nie beim Start', (await bewertungen()) === 0);
    await neuerEintrag('Neu 1');
    pruefe('Bewertung iPhone: nach dem Speichern angefragt (4 Einträge, 30 Tage)', (await bewertungen()) === 1, String(await bewertungen()));
    pruefe('Bewertung: Formular zu, kein anderer Hinweis', await ev(`document.getElementById('abo-modal-overlay').hidden && !document.querySelector('.faelligkeit-toast')`));
    await neuerEintrag('Neu 2');
    pruefe('Bewertung: nicht noch einmal (120 Tage)', (await bewertungen()) === 1, String(await bewertungen()));
    // Zu früh (10 Tage)
    await frisch('de');
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(alt(10))}).then(() => { localStorage.setItem('abo-warner:sicherungsstand', JSON.stringify({ letzteSicherung: Date.now(), weg: 'mail', letzteAenderung: Date.now(), ersterEintrag: Date.now() - 10 * 86400000 })); return 1; })`);
    await lade('de');
    await neuerEintrag('Neu 3');
    pruefe('Bewertung: 10 Tage nach dem ersten Eintrag noch nicht', (await bewertungen()) === 0);
    // Mit Hinweis auf dem Bildschirm (Fristen): nicht
    await frisch('de');
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify([...alt(30), { ...LISTE(true)[2], id: id(40, 9) }])}).then(() => { ${frischeSicherung} return 1; })`);
    await lade('de');
    pruefe('Bewertung-Test: Fristen-Hinweis steht', await ev(`!!document.querySelector('.faelligkeit-toast')`));
    await neuerEintrag('Neu 4');
    pruefe('Bewertung: nicht neben einem anderen Hinweis', (await bewertungen()) === 0);
    // iPhone: "App bewerten" öffnet die Store-Seite, das Apple-Fenster wird dabei nicht angefragt
    await ev(`window.__aufrufe = []; window.__antwort.store = 'ok'; document.querySelector('.meldung-overlay .meldung-ok-btn')?.click(); document.getElementById('btn-app-bewerten').click()`);
    await warte(300);
    pruefe('App bewerten iPhone: Store-Seite, kein Apple-Fenster, keine Meldung', (await ev(`window.__aufrufe.filter((a) => a.m === 'StoreSeite.oeffnen').length`)) === 1 && (await bewertungen()) === 0 && !(await ev(`!!document.querySelector('.meldung-overlay')`)));
    // Android: nie
    await plattform('android');
    await frisch('de');
    await ev(`window.api.ersetzeAlleAbos(${JSON.stringify(alt(30))}).then(() => { ${frischeSicherung} return 1; })`);
    await lade('de');
    await neuerEintrag('Neu 5');
    pruefe('Bewertung Android: nie angefragt', (await bewertungen()) === 0 && !(await ev(`localStorage.getItem('abo-warner:bewertung')`)));

    // ---------- Große Schrift (200 %) bei 320 px ----------
    for (const lang of SPRACHEN) {
        await groesse(320, 640);
        await mitListe(lang, LISTE(false));
        await ev(`document.documentElement.style.fontSize = '200%'`);
        await warte(200);
        await layout(`${lang}-320 große Schrift: Nachfrage und Liste`, (x) => !/site-header|brand|kopf|hilfe-btn/.test(x));
        await bild(`${lang}-320-10-grosse-schrift-nachfrage`);
        await bild(`${lang}-320-10b-grosse-schrift-karte`, '.abo-karte.gekuendigt');
        await ev(`document.querySelector('.nachfrage-nein').click()`);
        await warte(600);
        await layout(`${lang}-320 große Schrift: Nachfass`, (x) => !/site-header|brand|kopf|hilfe-btn/.test(x));
        await bild(`${lang}-320-10c-grosse-schrift-nachfass`);
        await ev(`document.querySelector('.nachfass-overlay .modal-close-btn').click()`);
        await warte(200);
        await ev(`document.querySelector('.abo-karte.gekuendigt .edit-btn').click()`);
        await warte(300);
        await layout(`${lang}-320 große Schrift: Zurücknehmen`, (x) => !/site-header|brand|kopf|hilfe-btn/.test(x));
        await bild(`${lang}-320-10d-grosse-schrift-zuruecknehmen`, '.abo-edit-form');
        await ev(`document.querySelector('.cancel-edit-btn').click()`);
        await warte(300);
        await ev(`document.getElementById('btn-weiterempfehlen').scrollIntoView()`);
        await layout(`${lang}-320 große Schrift: Fußzeile`, (x) => !/site-header|brand|kopf|hilfe-btn/.test(x));
        await bild(`${lang}-320-10e-grosse-schrift-fuss`, '.site-footer');
        await ev(`[...document.querySelectorAll('.abo-karte')].find((x) => x.textContent.includes('Streaming-Abo')).querySelector('.cancel-btn').click()`);
        await warte(300);
        await ev(`document.querySelector('.mark-cancelled-btn').click()`);
        await warte(300);
        await ev(`document.querySelector('.bestaetigung-ok-btn').click()`);
        await warte(600);
        await layout(`${lang}-320 große Schrift: Meldung nach dem Kündigen`, (x) => !/site-header|brand|kopf|hilfe-btn/.test(x));
        await bild(`${lang}-320-10f-grosse-schrift-gekuendigt`);
        await ev(`document.documentElement.style.fontSize = ''`);
    }
    pruefe('keine Fehler in der Seite', seitenFehler.length === 0, seitenFehler.slice(0, 5).join(' | '));
} finally {
    fs.writeFileSync(path.join(ZIEL, 'ergebnis.json'), JSON.stringify({ fehler: fehlerAnzahl, pruefungen: ergebnisse.length, ergebnisse, seitenFehler }, null, 2));
    console.log(`${ergebnisse.length - fehlerAnzahl} von ${ergebnisse.length} Prüfungen bestanden, Bilder in ${ZIEL}`);
    ws.close(); ch.kill();
    process.exitCode = fehlerAnzahl ? 1 : 0;
}
