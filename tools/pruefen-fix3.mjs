// Browser-Prüflauf zu BERICHT-2.2.1-FIX3.md: Pro endet erst nach 3 Zählungen mit je 24 Stunden Abstand,
// mit Pro sperrt eine defekte pro-status.json nicht, Hilfe und Datenschutz in 5 Sprachen bei 320 und 360 px.
// Aufruf: AWP_WEB=<Web-Teil> node tools/pruefen-fix3.mjs   (Umgebung siehe rundgang-geruest.mjs)
import { oeffneBrowser, p, abo } from './rundgang-geruest.mjs';
const B = await oeffneBrowser(); const TAG = 864e5; const INST = Date.now() - 5 * TAG;
const st = (x = {}) => ({ inst: INST, ...x });
const save = (i) => B.ev(`window.api.saveAbo(${JSON.stringify(abo(i))}).then(()=>'ok',e=>'abgelehnt '+e.message)`);
const grund = async () => { await B.ev(`new Promise(r=>setTimeout(r,60))`); return B.grund(); };
try {
    await B.leer(); await B.start(st({ kauf: true })); for (let i = 1; i <= 5; i++) await save(i);
    const g = []; for (let i = 0; i < 6; i++) { await B.start(st({ spaeter: 1000 })); g.push(await grund()); } p('6 schnelle Starts, Google liefert leere Liste: Pro bleibt', g.every((x) => x === 'kauf'), g.join());
    const u = []; for (const versatz of [3650 * TAG, -200 * TAG, 0, 40 * TAG, 80 * TAG]) { await B.start(st({ spaeter: 1000 }), { versatz }); u.push(await grund()); } p('Uhr vor, zurück, richtig, vor, noch weiter vor: Pro bleibt', u.every((x) => x === 'kauf'), u.join());
    await B.start(st({ spaeter: TAG })); p('2. Zählung nach 24 Stunden: Pro bleibt', (await grund()) === 'kauf');
    for (const [n, x] of [['offline', { kauf: null, preis: null }], ['leere Liste ohne Preis', { preis: null }], ['Play-Store-Fehler', { status: 'wirft' }]]) { await B.start(st({ spaeter: 3 * TAG, ...x })); p(`${n}, 3 Tage später: zählt nicht, Pro bleibt`, (await grund()) === 'kauf'); }
    await B.start(st({ spaeter: TAG })); p('3. Zählung: Pro endet, 5 Einträge da, neuer abgelehnt', (await grund()) === 'kostenlos' && (await B.abos()).length === 5 && (await B.ev(`document.querySelectorAll('.abo-karte').length`)) === 5 && (await save(6)).startsWith('abgelehnt'), await grund());
    p('... Erinnerungen bleiben geplant', (await B.mitt()).length > 0);
    await B.start(st({ kauf: true })); p('Kauf wieder da: sofort Pro, neuer Eintrag geht', (await grund()) === 'kauf' && (await B.anlegen('Neu')) === 'ok' && (await B.abos()).length === 6);
    for (const [n, fs] of [['nicht schreibbar', { voll: 'pro-status' }], ['nicht lesbar', { liesFehler: 'pro-status' }]]) {
        await B.leer(); await B.start(st({ kauf: true })); await B.setze({ 'FS:DATA/pro-status.json': 'kaputt{' }); await B.start(st({ kauf: true, fs }));
        const r = []; for (let i = 1; i <= 4; i++) r.push(await B.anlegen('Mit Pro ' + i)); p(`Pro, pro-status.json defekt und ${n}: 4 Einträge über das Formular`, r.every((x) => x === 'ok') && (await B.abos()).length === 4, r.join());
    }
    await B.leer(); await B.start(st({ fs: { voll: 'pro-status' } })); const r = await B.anlegen('Ohne Pro'); p('Ohne Pro bleibt die Sperre, Eingabe bleibt im Formular, Meldung kommt', r === 'offen' && (await B.abos()).length === 0 && (await B.ev(`document.getElementById('input-name').value`)) === 'Ohne Pro', r);
    const FRAGE = { 'de-DE': ['Käufe wiederherstellen', 'Sicherung wiederherstellen', 'anderem Google-Konto'], 'en-US': ['Restore purchases', 'Restore backup', 'another Google Account'], 'es-ES': ['Restaurar compras', 'Restaurar copia de seguridad', 'otra cuenta de Google'], 'fr-FR': ['Restaurer les achats', 'Restaurer une sauvegarde', 'autre compte Google'], 'pt-BR': ['Restaurar compras', 'Restaurar backup', 'outra Conta do Google'] };
    for (const [l, [kauf, sich, konto]] of Object.entries(FRAGE)) for (const b of [320, 360]) {
        await B.sprache(l); await B.groesse(b); await B.leer(); await B.start(st()); await B.klick('#btn-hilfe', 150);
        const t = await B.ev(`[...document.querySelectorAll('.hilfe-frage')].map(d=>{d.open=true;return d.textContent.replace(/\\u00ad/g,'')})`); const h = t.find((x) => x.includes(kauf) && x.includes(sich) && x.includes('Pro') && !x.includes('GPA')) || ''; const f = await B.layout();
        p(`${l} ${b}: Hilfe, Käufe vor Sicherung, anderes Konto genannt, Layout`, h.indexOf(kauf) > 0 && h.indexOf(kauf) < h.indexOf(sich) && t.some((x) => x.includes('GPA') && x.includes(konto)) && !f.length, f); if (b === 320) await B.bild('fix3-hilfe-' + l);
        await B.klick('#btn-hilfe-schliessen'); await B.klick('#btn-footer-datenschutz'); const d = await B.layout(); p(`${l} ${b}: Datenschutz, Layout`, !d.length, d);
    }
} catch (e) { p('ABBRUCH ' + e.stack, false); }
await B.ende('fix3');
