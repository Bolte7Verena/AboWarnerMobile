/**
 * fix1-221.test.js | Fehler aus store-assets/PRUEFBERICHT-2.2.1.md: je Fehler eigene Tests.
 * Das Kauf-Plugin prüft tools/pruefen-kauf.mjs, die Bedienung im Browser tools/pruefen-221.mjs.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { erzeugeProVerwaltung, deuteZustand, darfAnlegen, STICHTAG_GRENZE_ANDROID_MS, ERSCHEINEN_221_MS, ERSCHEINEN_221_EINGETRAGEN, ERSTER_CODE_NEUE_REGEL, FRUEHESTES_UPDATE_221_MS, APP_GIBT_ES_SEIT_MS } from '../src/pro.js';
import { SICHERUNGSSTAND_KEY } from '../src/sicherungsstand.js';
import { SPRACHEN } from '../src/i18n.js';

const TAG = 86400000;
const KEY = 'abo-warner:pro-status';
const NEU = ERSTER_CODE_NEUE_REGEL;
const KAUF = Date.UTC(2026, 11, 10, 9); // alter Käufer
const FRISCH = ERSCHEINEN_221_MS + 12 * 3600000; // 2.2.1 geladen, noch vor dem Stichtag
const NACH = Date.UTC(2027, 0, 5, 9);
const UPDATE = Date.UTC(2027, 0, 20, 9);
const UPDATE_222 = Date.UTC(2027, 1, 20, 9);
const nie = () => new Promise(() => {});

// Handy mit Dateien, lokalem Speicher und der Notiz des Kauf-Plugins (wie KaufPlugin.java).
function handy({ code = NEU, erste = NACH, letzte = erste, f = {}, l = {}, benutzt = false, notizGeht = true } = {}) {
    const h = { code, erste, letzte, f: { ...f }, l: { ...l }, benutzt, notiz: null };
    h.prozess = () => {
        const jetzt = h.notiz || { vorherBenutzt: h.benutzt, ersteInstallation: h.erste, letzteAktualisierung: h.letzte, versionCode: h.code, festgehalten: notizGeht };
        if (notizGeht) h.notiz = jetzt;
        h.benutzt = true;
        return { ...jetzt, nebenprofil: false, kaufTest: false };
    };
    h.update = (c, wann) => { h.code = c; h.letzte = wann; };
    h.datenLoeschen = () => { h.f = {}; h.l = {}; h.benutzt = false; h.notiz = null; };
    h.neuesHandy = (wann, c = h.code) => handy({ code: c, erste: wann, f: h.f, l: h.l });
    return h;
}

// Ein App-Start. installation/status: 'ok' | 'haengt' | 'fehler'; kauf: Antwort von Google Play.
async function start(h, { installation = 'ok', status = 'ok', kauf = false } = {}) {
    const daten = h.prozess();
    const antwort = (art, wert) => (art === 'haengt' ? nie() : art === 'fehler' ? Promise.reject(new Error('x')) : Promise.resolve(wert));
    const v = erzeugeProVerwaltung({
        plattform: 'android', zeitlimitMs: 40, installationZeitlimitMs: 20,
        dateien: { lies: async (n) => h.f[n] ?? null, schreibe: async (n, t) => { h.f[n] = t; }, liste: async () => Object.keys(h.f) },
        lokal: { lies: (k) => h.l[k] ?? null, schreibe: (k, t) => { h.l[k] = String(t); }, schluessel: () => Object.keys(h.l) },
        store: { installation: () => antwort(installation, daten), status: () => antwort(status, { ...daten, kaufAktiv: kauf }), kaufe: async () => ({ ergebnis: 'gekauft' }), wiederherstellen: async () => ({ kaufAktiv: kauf === true }), beiAenderung(cb) { h.ereignis = cb; } }
    });
    await v.starte();
    h.l[SICHERUNGSSTAND_KEY] = '{}'; // schreibt die App bei jedem Start
    await v.warteAufPruefung(200);
    return v;
}
const grund = async (h, o) => (await start(h, o)).info().grund;
const stand = (wann, x = {}) => { const t = JSON.stringify({ version: 1, bestand: false, grund: null, kauf: false, dankGezeigt: false, angelegtAm: new Date(wann).toISOString(), ...x }); return { f: { 'pro-status.json': t }, l: { [KEY]: t } }; };
const mit220 = (s) => ({ ...s, l: { ...s.l, [SICHERUNGSSTAND_KEY]: '{}' } });

// ---------- Fehler 1 ----------

// Zahl (ab 3 Ziffern) direkt hinter Satzende, auch hinter schließendem Anführungszeichen, Klammer oder Tag.
const ZAHL_AM_SATZENDE = /[\p{L}\p{N}%)»”“"’]\s?[.!?…](?:<\/?\w+>|[»”“")])*\d{3,}(?![\d.,]*\s*(?:€|EUR))/gu;
const NUR_WORT = /[\p{Ll}\p{Lu})»”“"][.!?…](?:<\/?\w+>|[»”“")])*\d+/gu;
const fremdzahlen = (text) => [...(text.match(ZAHL_AM_SATZENDE) || []).filter((x) => !/^\d/.test(x)), ...(text.match(NUR_WORT) || [])];

test('Fehler 1: Suche erkennt die Fehler aus vc11 und lässt normale Zahlen in Ruhe', () => {
    for (const x of ['speichert sie nicht.30217 Die App', 'does not store it.29718 The', 'guarda.30685 La', 'pas.32546 L’app', 'ja!</strong>4711 Und', '„Später“.123 Dann', 'Ende?7 Und']) assert.ok(fremdzahlen(x).length > 0, x);
    for (const x of ['ab Version 2.2.1 auch', 'am 27.12.2026 um', '1.234,50 €', '10.000 Zeichen', 'Schritt 3. Dann 4 weitere', 'appvektor.com', '01000-000 Ort']) assert.deepEqual(fremdzahlen(x), [], x);
});

test('Fehler 1: keine Zahl direkt hinter einem Satzende – alle Texte der App in 5 Sprachen, Startseite, Store-Texte', () => {
    assert.equal(Object.keys(SPRACHEN).length, 5);
    for (const [sprache, texte] of Object.entries(SPRACHEN)) for (const [k, text] of Object.entries(texte)) if (typeof text === 'string') assert.deepEqual(fremdzahlen(text), [], `${sprache} ${k}`);
    const dateien = ['src/index.html', 'store-assets/datenschutz-app.md', ...fs.readdirSync('store-assets').filter((n) => /^store-texte.*\.md$/.test(n)).map((n) => `store-assets/${n}`)];
    assert.ok(dateien.length >= 5);
    // HTML: nur der sichtbare Text zählt (Zeichnungen haben Zahlen in ihren Angaben).
    for (const d of dateien) assert.deepEqual(fremdzahlen(fs.readFileSync(d, 'utf8').replace(/<[^<>]+>/g, d.endsWith('.html') ? '' : (x) => x)), [], d);
});

// ---------- Fehler 2 ----------

test('Fehler 2a: 2.2.1 geladen, nie geöffnet, erst nach dem nächsten Update geöffnet: kein Pro', async () => {
    for (const erste of [ERSCHEINEN_221_MS, FRISCH, STICHTAG_GRENZE_ANDROID_MS - 1, NACH]) {
        const h = handy({ erste });
        h.update(NEU + 1, UPDATE_222);
        assert.equal(await grund(h), 'kostenlos', new Date(erste).toISOString());
        assert.equal(await grund(h), 'kostenlos', 'nach Neustart');
    }
});

test('Fehler 2b: 2.2.1 kostenlos genutzt, Update, „App-Daten löschen“ (auch mehrfach): kein Pro', async () => {
    for (const erste of [FRISCH, NACH]) {
        const h = handy({ erste });
        assert.equal(await grund(h), 'kostenlos');
        h.datenLoeschen();
        assert.equal(await grund(h), 'kostenlos', 'schon in 2.2.1');
        for (const code of [NEU + 1, NEU + 2, NEU + 9]) {
            h.update(code, UPDATE_222 + code * TAG);
            assert.equal(await grund(h), 'kostenlos', `Update auf ${code}`);
            h.datenLoeschen();
            assert.equal(await grund(h), 'kostenlos', `Daten gelöscht in ${code}`);
        }
    }
});

test('Fehler 2c: Uhr bei der Installation falsch, Update, Daten gelöscht: kein Pro, wenn das Datum nachweislich nicht stimmt', async () => {
    for (const erste of [1000, Date.UTC(2020, 0, 1), APP_GIBT_ES_SEIT_MS - 1, Date.UTC(2027, 5, 1), Date.UTC(2031, 0, 1)]) {
        const h = handy({ erste });
        assert.equal(await grund(h), 'kostenlos');
        h.update(NEU + 1, UPDATE_222); h.datenLoeschen();
        assert.equal(await grund(h), 'kostenlos', new Date(erste).toISOString());
    }
    // Bekannte Lücke (Bericht): Uhr genau auf die Zeit vor dem Erscheinen von 2.2.1 gestellt. Ohne Internet nicht erkennbar.
    const h = handy({ erste: KAUF });
    assert.equal(await grund(h), 'kostenlos', 'in 2.2.1 selbst nie');
    h.update(NEU + 1, UPDATE_222);
    assert.equal(await grund(h), 'kostenlos', 'nach dem Update allein auch nicht');
    h.datenLoeschen();
    assert.equal(await grund(h), 'bestand', 'erst mit gelöschten Daten: nicht von einem alten Käufer zu unterscheiden');
});

test('Fehler 2: 2.2.0 oder älter vor dem Erscheinen von 2.2.1 installiert: Pro, auch wenn 2.2.1 übersprungen wird und Daten gelöscht wurden', async () => {
    for (const code of [NEU, NEU + 1, NEU + 5]) {
        for (const erste of [Date.UTC(2026, 10, 27), KAUF, ERSCHEINEN_221_MS - 1]) {
            const h = handy({ erste }); h.update(code, UPDATE_222);
            assert.equal(await grund(h), 'bestand', `nie geöffnet, ${code}`);
            h.datenLoeschen();
            assert.equal(await grund(h), 'bestand', `Daten gelöscht, ${code}`);
            const k = handy({ erste, ...mit220(stand(erste, { bestand: true, grund: 'installation' })), benutzt: true }); k.update(code, UPDATE_222);
            assert.equal(await grund(k), 'bestand', `2.2.0 mit Pro, ${code}`);
            const alt = handy({ erste, f: { 'abos.json': '[]' }, benutzt: true }); alt.update(code, UPDATE_222);
            assert.equal(await grund(alt), 'bestand', `2.0.2 mit Daten, ${code}`);
        }
        const leer = handy({ erste: Date.UTC(2030, 0, 1), benutzt: true }); leer.update(code, UPDATE_222);
        assert.equal(await grund(leer), 'bestand', `2.0.2 geöffnet ohne Daten, Uhr falsch, ${code}`);
    }
});

test('Fehler 2: 2.2.0 zwischen Paketbau und Stichtag geladen: Pro mit 2.2.1; geöffnet auch, wenn 2.2.1 übersprungen wird', async () => {
    const h = handy({ erste: FRISCH }); h.update(NEU, UPDATE);
    assert.equal(await grund(h), 'bestand', 'nie geöffnet, Update auf 2.2.1');
    const g = handy({ erste: FRISCH, ...mit220(stand(FRISCH, { bestand: true, grund: 'installation' })), benutzt: true }); g.update(NEU + 1, UPDATE_222);
    assert.equal(await grund(g), 'bestand', 'geöffnet, direkt auf 2.2.2');
});

test('Fehler 2: Grenze liegt vor dem Stichtag; für die nächste Version muss das echte Erscheinen eingetragen sein', () => {
    assert.ok(FRUEHESTES_UPDATE_221_MS <= ERSCHEINEN_221_MS && ERSCHEINEN_221_MS < STICHTAG_GRENZE_ANDROID_MS || ERSCHEINEN_221_EINGETRAGEN);
    const code = Number(/def storeVersionCode = (\d+)/.exec(fs.readFileSync('android/app/build.gradle', 'utf8'))[1]);
    assert.ok(code >= ERSTER_CODE_NEUE_REGEL);
    if (code > ERSTER_CODE_NEUE_REGEL) assert.equal(ERSCHEINEN_221_EINGETRAGEN, true, 'ERSCHEINEN_221_MS in src/pro.js auf den echten Zeitpunkt setzen (Play Console)');
});

// ---------- Fehler 3 ----------

test('Fehler 3: Erster Start ohne jede Antwort, Eintrag angelegt, Abbruch: danach nie Pro', async () => {
    for (const notizGeht of [true, false]) for (const erste of [FRISCH, NACH, KAUF]) for (const danach of ['neustart', 'neues Handy', 'Update']) {
        let h = handy({ erste, notizGeht });
        const v = await start(h, { installation: 'haengt', status: 'haengt' });
        assert.deepEqual([v.info().pro, v.info().grund, v.info().bestand], [false, 'unklar', false]);
        assert.deepEqual(deuteZustand(h.f['pro-status.json']).herkunftOffen, { stand: false, nur210: false }, 'sofort gemerkt');
        h.f['abos.json'] = '[{"id":"a"}]'; h.l['abo-warner:sprache'] = 'de';
        for (let k = 0; k < 3; k++) assert.equal(await grund(h, { installation: 'haengt', status: 'fehler' }), 'unklar', 'weitere Abbrüche');
        if (danach === 'neues Handy') h = h.neuesHandy(UPDATE);
        // Ohne Notiz und mit Uhr vor dem Stichtag sähe das Update wie ein altes aus; das Datum ist dann echt oder die bekannte Lücke.
        if (danach === 'Update') { if (!notizGeht && erste !== NACH) continue; h.update(NEU + 1, UPDATE_222); }
        assert.equal(await grund(h), 'kostenlos', `${danach}, Notiz ${notizGeht}, ${new Date(erste).toISOString()}`);
    }
});

test('Fehler 3: Der offene Stand liegt auf dem Gerät, bevor das Plugin überhaupt gefragt wird', async () => {
    const h = handy(); let beimFragen = null;
    const v = erzeugeProVerwaltung({ plattform: 'android', zeitlimitMs: 20, installationZeitlimitMs: 20,
        dateien: { lies: async () => null, schreibe: async (n, t) => { h.f[n] = t; }, liste: async () => [] }, lokal: { lies: () => null, schreibe() {}, schluessel: () => [] },
        store: { installation: () => { beimFragen = h.f['pro-status.json']; return nie(); }, status: nie } });
    await v.starte();
    assert.ok(deuteZustand(beimFragen).herkunftOffen);
});

test('Fehler 3: Antwort nach dem Zeitlimit zählt noch, ohne Neustart', async () => {
    const h = handy({ erste: KAUF, letzte: UPDATE, benutzt: true }); const daten = h.prozess();
    const v = erzeugeProVerwaltung({ plattform: 'android', zeitlimitMs: 5000, installationZeitlimitMs: 10,
        dateien: { lies: async () => null, schreibe: async (n, t) => { h.f[n] = t; }, liste: async () => [] }, lokal: { lies: () => null, schreibe() {}, schluessel: () => [] },
        store: { installation: () => new Promise((r) => { setTimeout(() => r(daten), 40); }), status: nie } });
    assert.equal((await v.starte()).grund, 'unklar');
    await new Promise((r) => { setTimeout(r, 80); });
    assert.equal(v.info().grund, 'bestand');
});

test('Fehler 3: Alte Käufer verlieren durch einen Abbruch beim Update nichts (2.0.2, 2.1.0, 2.2.0; Uhr richtig, zurück, vor)', async () => {
    const VOR_GESTELLT = Date.UTC(2027, 5, 1), ZURUECK = Date.UTC(2020, 0, 1);
    for (const [uhr, erste] of [['richtig', KAUF], ['zurück', ZURUECK], ['vor', VOR_GESTELLT]]) {
        const faelle = {
            '2.0.2 mit Daten': { f: { 'abos.json': '[]' } },
            '2.0.2 geöffnet, ohne Daten': {},
            '2.1.0 mit Pro': stand(erste, { bestand: true, grund: 'installation' }),
            '2.1.0, Pro damals nicht erkannt': stand(erste),
            '2.2.0 mit Pro': mit220(stand(erste, { bestand: true, grund: 'installation' })),
            '2.2.0, Pro damals nicht erkannt': mit220(stand(erste)),
            '2.2.0 gekauft': mit220(stand(erste, { kauf: true }))
        };
        for (const [name, x] of Object.entries(faelle)) {
            const h = handy({ erste, letzte: UPDATE, benutzt: true, ...x });
            for (let k = 0; k < 3; k++) { await start(h, { installation: 'haengt', status: 'haengt' }); h.f['abos.json'] = '[{"id":"a"}]'; }
            assert.equal((await start(h)).info().pro, true, `${name}, Uhr ${uhr}`);
            h.update(NEU + 1, UPDATE_222);
            assert.equal((await start(h, { status: 'fehler' })).info().pro, true, `${name}, Uhr ${uhr}, nächstes Update offline`);
        }
    }
});

test('Fehler 3: 2.2.0 nach dem Stichtag kostenlos geladen, Abbruch beim Update: kein Pro', async () => {
    const h = handy({ erste: NACH, letzte: UPDATE, benutzt: true, ...mit220(stand(NACH)) });
    for (let k = 0; k < 2; k++) await start(h, { installation: 'haengt', status: 'haengt' });
    assert.equal(await grund(h), 'kostenlos');
});

// ---------- Fehler 4 und 7 ----------

test('Fehler 7: einmal kostenlos, immer kostenlos: ohne Play Store, ohne Internet, auch auf dem neuen Handy', async () => {
    const h = handy();
    assert.equal(await grund(h), 'kostenlos');
    for (const o of [{ status: 'haengt' }, { status: 'fehler' }, { kauf: null }, { installation: 'fehler', status: 'fehler' }]) {
        const v = await start(h, o);
        assert.deepEqual([v.info().grund, darfAnlegen(v.info().pro, 2), darfAnlegen(v.info().pro, 3)], ['kostenlos', true, false]);
    }
    assert.equal(await grund(h.neuesHandy(UPDATE), { status: 'fehler' }), 'kostenlos');
    // Trotzdem wird weiter nachgefragt: Ein Kauf auf einem anderen Gerät kommt an.
    assert.equal(await grund(h, { kauf: true }), 'kauf');
});

test('Fehler 7: noch nie festgestellt: niemand ausgesperrt, aber höchstens 3 Einträge; Zurückkehren fragt erneut nach', async () => {
    let da = false; let fragen = 0; const h = handy(); const daten = h.prozess();
    const v = erzeugeProVerwaltung({ plattform: 'android', zeitlimitMs: 40, dateien: { lies: async () => null, schreibe: async () => {}, liste: async () => [] }, lokal: { lies: () => null, schreibe() {}, schluessel: () => [] },
        store: { installation: async () => daten, status: async () => { fragen++; if (!da) throw new Error('offline'); return { ...daten, kaufAktiv: true }; } } });
    await v.starte(); await v.warteAufPruefung(100);
    assert.deepEqual([v.info().grund, darfAnlegen(v.info().pro, 2), darfAnlegen(v.info().pro, 3)], ['unklar', true, false]);
    da = true; await v.pruefeErneut();
    assert.equal(v.info().grund, 'kauf');
    await v.pruefeErneut(); assert.equal(fragen, 2, 'nach einer Antwort nicht mehr');
});

test('Fehler 7: kostenlos bekannt und offline gestartet: Zurückkehren fragt weiter nach, Kauf wird gefunden', async () => {
    const h = handy(); await start(h); const daten = h.prozess(); let da = false;
    const v = erzeugeProVerwaltung({ plattform: 'android', zeitlimitMs: 40, dateien: { lies: async (n) => h.f[n] ?? null, schreibe: async () => {}, liste: async () => [] }, lokal: { lies: () => null, schreibe() {}, schluessel: () => [] },
        store: { installation: async () => daten, status: async () => { if (!da) throw new Error('offline'); return { ...daten, kaufAktiv: true }; } } });
    await v.starte(); await v.warteAufPruefung(100);
    assert.equal(v.info().grund, 'kostenlos');
    da = true; await v.pruefeErneut();
    assert.equal(v.info().grund, 'kauf');
});

test('Fehler 7: Wer Pro hat, behält es ohne Play Store, ohne Internet, ohne Installationsangaben', async () => {
    for (const x of [{ kauf: true }, { bestand: true, grund: 'daten' }, { bestand: true, grund: 'installation' }]) for (const o of [{ status: 'haengt' }, { status: 'fehler', installation: 'fehler' }, { installation: 'haengt', status: 'haengt' }, { kauf: null }, { kauf: false }]) {
        const h = handy({ erste: KAUF, letzte: UPDATE, benutzt: true, ...mit220(stand(KAUF, x)) });
        for (let k = 0; k < 3; k++) assert.equal((await start(h, o)).info().pro, true);
    }
});

test('iPhone unverändert: unklar bleibt wie Pro, keine Android-Felder im Stand', async () => {
    let text = null;
    const v = erzeugeProVerwaltung({ plattform: 'ios', zeitlimitMs: 20, dateien: { lies: async () => text, schreibe: async (n, t) => { text = t; }, liste: async () => [] }, lokal: { lies: () => null, schreibe() {}, schluessel: () => [] }, store: { status: async () => { throw new Error('offline'); } } });
    await v.starte(); await v.warteAufPruefung(100);
    assert.deepEqual([v.info().pro, v.info().grund], [true, 'unklar']);
    assert.doesNotMatch(text, /herkunft|kaufGeprueft/);
});

// ---------- Fehler 5, 6 und 8 ----------

test('Fehler 5: Datenschutz in der App nennt die festgehaltenen Angaben (5 Sprachen)', () => {
    for (const [l, t] of Object.entries(SPRACHEN)) {
        const d = t['datenschutz.inhalt'];
        assert.match(d, /2\.2\.1/, l);
        assert.match(d, /schon geantwortet hat|has responded yet|ya ha respondido|a déjà répondu|já respondeu/, l);
    }
});

test('Fehler 8: Französisch mit geschütztem Leerzeichen, Portugiesisch und Hilfesätze berichtigt', () => {
    const s = fs.readFileSync('store-assets/store-texte-2.2.1.md', 'utf8').replace(/\r\n/g, '\n');
    const fr = s.slice(s.indexOf('# Français'), s.indexOf('# Português')).match(/```text\n[^]*?```/g);
    assert.equal(fr.length, 3);
    for (const block of fr) assert.doesNotMatch(block, / [?!;:»]|« /);
    const alt = fr[1].split('\n')[1];
    assert.ok(fs.readFileSync('store-assets/store-texte-2.2.0.md', 'utf8').includes(alt), 'der bisherige Satz ist in 2.2.0 wörtlich zu finden');
    assert.ok(s.includes('Chega de espera interminável') && !s.includes('espera sem fim'));
    for (const [, zahl, text] of s.matchAll(/max\. 500, hier (\d+)\)\s+```text\n([^]*?)\n```/g)) assert.ok(Number(zahl) === [...text].length && zahl <= 500, `${zahl}`);
    assert.match(SPRACHEN.en['hilfe.inhalt'], /you have Pro automatically after an update, or via “Restore purchases” after reinstalling on iPhone\./);
    assert.match(SPRACHEN.pt['hilfe.inhalt'], /você tem o Pro automaticamente após uma atualização, ou com “Restaurar compras” depois de reinstalar no iPhone\./);
});
