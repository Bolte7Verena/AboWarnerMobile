/**
 * ios-221.test.js | iPhone-Update 2.2.1 (Build 8): Niemand bekommt Pro geschenkt, kein Käufer verliert es.
 * Bericht: store-assets/BERICHT-2.2.1-IOS.md. Je geschlossener Lücke ein eigener Test („Lücke ...“).
 * Das Kauf-Plugin (KaufPlugin.swift) ist hier nachgebaut, die Bedienung prüft tools/pruefen-ios-221.mjs.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { build } from 'esbuild';
import * as pro from '../src/pro.js';
import { SPRACHEN, wendeAufDokumentAn } from '../src/i18n.js';
import { parseBetrag } from '../src/calculator.js';
import { ordneTrennzeichen } from '../src/betragsfeld.js';

const KEY = 'abo-warner:pro-status';
const DATEI = 'pro-status.json';
const warte = (ms) => new Promise((r) => { setTimeout(r, ms); });
const nie = () => new Promise(() => {});
const offline = async () => { throw new Error('offline'); };

const beleg = (version, umgebung = 'Production', datum = Date.UTC(2026, 10, 20)) => ({ belegStatus: 'ok', beleg: { umgebung, urspruenglicheVersion: version, urspruenglichesKaufdatum: datum } });
const TESTBELEG = beleg('1.0', 'Sandbox', Date.UTC(2013, 7, 1));
const KEIN_KAUF = { kaufAktiv: false, widerrufen: false, testInstallation: false };
const ECHTER_KAUF = { kaufAktiv: true, widerrufen: false, testInstallation: false, kaufUmgebung: 'Production' };
const TESTKAUF = { kaufAktiv: true, widerrufen: false, testInstallation: true, kaufUmgebung: 'Sandbox' };
const ALTE_ABOS = '[{"id":"a"},{"id":"b"},{"id":"c"},{"id":"d"},{"id":"e"}]';
// Stand, wie ihn 2.1.0 gespeichert hat (ohne laufende Nummer).
const stand210 = (x = {}) => JSON.stringify({ version: 1, bestand: false, grund: null, kauf: false, dankGezeigt: false, angelegtAm: '2026-12-20T10:00:00.000Z', ...x });

function iphone({ f = {}, l = {} } = {}) {
    return { f: { ...f }, l: { ...l }, dateiVoll: false, kopieVoll: false };
}

// Ein App-Start. status, belegAntwort, kaufe, wiederherstellen: Antwort oder Funktion.
async function start(h, { status = KEIN_KAUF, belegAntwort = beleg('8'), kaufe = { ...ECHTER_KAUF, ergebnis: 'gekauft' }, wiederherstellen = KEIN_KAUF, limit = 30, kaufLimit = 40, versuche = [10, 20, 40], ohneWarten = false } = {}) {
    const antwort = (x) => async (...a) => (typeof x === 'function' ? x(...a) : x);
    const store = {
        fragen: [], ereignis: null,
        status: antwort(status),
        beleg: async (o) => { store.fragen.push(o.nachfragen); return antwort(belegAntwort)(o); },
        produkt: async () => ({ preis: '1,00' }), kaufe: antwort(kaufe), wiederherstellen: antwort(wiederherstellen),
        beiAenderung(cb) { store.ereignis = cb; }
    };
    const v = pro.erzeugeProVerwaltung({
        plattform: 'ios', zeitlimitMs: limit, kaufZeitlimitMs: kaufLimit, speicherVersucheMs: versuche, store,
        dateien: { lies: async (n) => h.f[n] ?? null, schreibe: async (n, t) => { if (h.dateiVoll) throw new Error('voll'); h.f[n] = t; }, liste: async () => Object.keys(h.f) },
        lokal: { lies: (k) => h.l[k] ?? null, schreibe: (k, t) => { if (h.kopieVoll) throw new Error('voll'); h.l[k] = String(t); }, schluessel: () => Object.keys(h.l) }
    });
    await v.starte();
    if (!ohneWarten) await v.warteAufPruefung(400);
    return Object.assign(v, { store });
}
const lage = (v) => [v.info().pro, v.info().grund];
const AUS = { status: offline, belegAntwort: offline };

// ---------- 1. Unklarer Stand ----------

test('Lücke 1 (Fund vom echten iPhone): erste Installation, Apple antwortet nie: Grenze 3 ab der ersten Sekunde', async () => {
    const h = iphone();
    const v = await start(h, { status: nie, belegAntwort: nie, ohneWarten: true });
    assert.deepEqual(lage(v), [false, 'unklar'], 'noch vor dem Zeitlimit');
    await v.warteAufPruefung(400);
    assert.deepEqual([...lage(v), v.info().geprueft], [false, 'unklar', true]);
    assert.equal(pro.darfAnlegen(v.info().pro, 2), true, '3. Eintrag geht');
    assert.equal(pro.darfAnlegen(v.info().pro, 3), false, '4. nicht');
});

test('Lücke 1: Fehler, offline, ungeprüfter Beleg, nur eine von zwei Antworten: nie Pro', async () => {
    for (const [name, o] of Object.entries({
        offline: AUS, 'Beleg fehlt': { belegAntwort: { belegStatus: 'fehler' } }, ungeprueft: { belegAntwort: { belegStatus: 'ungeprueft' } },
        'Beleg hängt': { belegAntwort: nie }, 'Kauf hängt': { status: nie }, 'leere Antworten': { status: null, belegAntwort: null }
    })) {
        const v = await start(iphone(), o);
        assert.equal(v.info().pro, false, name);
    }
});

test('Beim Start abgebrochen (kein Stand geschrieben oder nur begonnen): nächster Start weiter Grenze 3', async () => {
    const h = iphone();
    h.dateiVoll = true; h.kopieVoll = true;
    await start(h, { status: nie, belegAntwort: nie });
    h.dateiVoll = false; h.kopieVoll = false;
    assert.deepEqual(lage(await start(h, AUS)), [false, 'unklar']);
    assert.deepEqual(lage(await start(h, AUS)), [false, 'unklar']);
});

test('Antwort kommt erst nach dem Zeitlimit: Käufer bekommt Pro ohne Neustart, die App meldet es', async () => {
    let gib;
    const spaet = new Promise((r) => { gib = r; });
    const v = await start(iphone(), { belegAntwort: () => spaet });
    assert.deepEqual(lage(v), [false, 'unklar']);
    const gemeldet = [];
    v.beobachte((i) => gemeldet.push(i.grund));
    gib(beleg('5'));
    await warte(20);
    assert.deepEqual(lage(v), [true, 'bestand']);
    assert.ok(gemeldet.includes('bestand'));
});

test('Kaufbeleg hängt, Kauf ist da: Pro sofort. Kaufabfrage hängt, Beleg ist da: Pro sofort', async () => {
    assert.deepEqual(lage(await start(iphone(), { status: ECHTER_KAUF, belegAntwort: nie })), [true, 'kauf']);
    assert.deepEqual(lage(await start(iphone(), { status: nie, belegAntwort: beleg('3') })), [true, 'bestand']);
});

test('Nachfragen beim Zurückkehren und vor dem 4. Eintrag: still, und zwar solange Pro nicht feststeht', async () => {
    let da = false;
    const v = await start(iphone(), { status: async () => (da ? KEIN_KAUF : offline()), belegAntwort: async () => (da ? beleg('6') : { belegStatus: 'fehler' }) });
    da = true;
    await v.pruefeErneut();
    assert.deepEqual(lage(v), [true, 'bestand']);
    const bisher = v.store.fragen.length;
    await v.pruefeErneut();
    assert.equal(v.store.fragen.length, bisher, 'steht Pro fest, wird nicht mehr gefragt');
    assert.ok(v.store.fragen.every((x) => x === false), 'nie mit Anmeldefenster');
});

test('Anmeldefenster darf nur nach einem Tipp auf „Käufe wiederherstellen“ kommen', async () => {
    const v = await start(iphone(), { belegAntwort: ({ nachfragen }) => (nachfragen ? beleg('5') : { belegStatus: 'fehler' }) });
    await v.pruefeErneut();
    assert.deepEqual([v.info().pro, v.store.fragen.includes(true)], [false, false]);
    assert.equal(await v.wiederherstellen(), true);
    assert.equal(v.store.fragen.filter(Boolean).length, 1);
    const swift = fs.readFileSync('ios/App/App/KaufPlugin.swift', 'utf8').replace(/\/\/.*$/gm, '');
    assert.equal((swift.match(/AppStore\.sync\(\)/g) || []).length, 1);
    assert.equal((swift.match(/AppTransaction\.refresh\(\)/g) || []).length, 1);
    assert.match(swift, /if nachfragen, antwort\["belegStatus"\] as\? String != "ok" \{\s*antwort = KaufPlugin\.deuteBeleg\(try\? await AppTransaction\.refresh\(\)\)/);
});

test('Anmeldung abgebrochen: keine Rückfrage mit Fenster hinterher', async () => {
    const v = await start(iphone(), { wiederherstellen: { abgebrochen: true } });
    await assert.rejects(() => v.wiederherstellen(), (e) => e.abgebrochen === true);
    assert.equal(v.store.fragen.includes(true), false);
});

test('Gespeichertes Pro bleibt offline gültig, auch im Flugmodus direkt nach dem Kauf', async () => {
    const h = iphone();
    const v = await start(h);
    assert.equal(await v.kaufe(), 'gekauft');
    for (let i = 0; i < 3; i++) assert.deepEqual(lage(await start(h, AUS)), [true, 'kauf']);
    const k = iphone();
    await start(k, { belegAntwort: beleg('4') });
    assert.deepEqual(lage(await start(k, AUS)), [true, 'bestand']);
});

test('Kaufen und Wiederherstellen hängen nie endlos', async () => {
    const v = await start(iphone(), { kaufe: nie, wiederherstellen: nie });
    const t0 = Date.now();
    assert.equal(await v.kaufe(), 'ausstehend');
    await assert.rejects(() => v.wiederherstellen());
    assert.ok(Date.now() - t0 < 1000);
    assert.equal(v.info().pro, false);
    // Auch wenn nur die Nachfrage nach dem Beleg hängt
    const w = await start(iphone(), { belegAntwort: ({ nachfragen }) => (nachfragen ? nie() : { belegStatus: 'fehler' }) });
    assert.equal(await w.wiederherstellen(), false);
});

test('Kauf wird erst nach dem Zeitlimit fertig: Pro gilt trotzdem und ist gespeichert', async () => {
    const h = iphone();
    const v = await start(h, { kaufe: async () => { await warte(90); return { ...ECHTER_KAUF, ergebnis: 'gekauft' }; } });
    assert.equal(await v.kaufe(), 'ausstehend');
    assert.equal(v.info().pro, false);
    await warte(80);
    assert.deepEqual(lage(v), [true, 'kauf']);
    assert.deepEqual(lage(await start(h, AUS)), [true, 'kauf']);
    // ... oder er kommt nur noch als Ereignis (Familie, Bank)
    const k = iphone();
    const w = await start(k, { kaufe: nie });
    await w.kaufe();
    await w.store.ereignis(ECHTER_KAUF);
    assert.deepEqual(lage(w), [true, 'kauf']);
    assert.deepEqual(lage(await start(k, AUS)), [true, 'kauf']);
});

test('Eine alte, langsame Antwort „kein Kauf“ nimmt einen gerade gemachten Kauf nicht weg', async () => {
    let gib;
    const spaet = new Promise((r) => { gib = r; });
    const h = iphone();
    const v = await start(h, { status: () => spaet, kaufe: { ...TESTKAUF, ergebnis: 'gekauft' }, belegAntwort: TESTBELEG });
    await v.kaufe();
    gib({ ...KEIN_KAUF, testInstallation: true });
    await warte(20);
    assert.deepEqual(lage(v), [true, 'kauf']);
});

test('Wiederherstellen spät fertig: Kauf zählt trotzdem', async () => {
    const v = await start(iphone(), { wiederherstellen: async () => { await warte(120); return ECHTER_KAUF; } });
    await assert.rejects(() => v.wiederherstellen());
    await warte(120);
    assert.deepEqual(lage(v), [true, 'kauf']);
});

// ---------- 2. Pro nur für echte Käufer ----------

test('Lücke 2: kein Stichtag und keine Handy-Uhr: Build 8 ist nie Bestandskäufer, egal wann geladen', async () => {
    for (const datum of [Date.UTC(2026, 5, 1), Date.UTC(2026, 11, 26), Date.UTC(2027, 0, 9), Date.UTC(2028, 1, 29), undefined]) {
        assert.deepEqual(lage(await start(iphone(), { belegAntwort: beleg('8', 'Production', datum) })), [false, 'kostenlos'], String(datum));
    }
    const code = fs.readFileSync('src/pro.js', 'utf8').replace(/\/\*[^]*?\*\/|\/\/.*$/gm, '');
    assert.doesNotMatch(code, /Date\.now\(|STICHTAG_GRENZE_IOS/);
    assert.equal((code.match(/jetzt\(\)/g) || []).length, 2, 'die Uhr steht nur in angelegtAm');
});

test('Bezahlt ist jeder Build von 1 bis 7, ab 8 keiner', async () => {
    for (let b = 1; b <= 12; b++) assert.equal((await start(iphone(), { belegAntwort: beleg(String(b)) })).info().pro, b <= 7, `Build ${b}`);
});

test('Lücke 3: Sandbox, Xcode, „1.0“ und TestFlight zählen nie als Kauf der App', async () => {
    for (const b of [TESTBELEG, beleg('1.0', 'Xcode'), beleg('5', 'Sandbox'), beleg('1.0'), beleg('5', 'Production', Date.UTC(2013, 7, 1)), beleg('5', 'LocalTesting'), beleg('5', '')]) {
        assert.equal((await start(iphone(), { belegAntwort: b })).info().pro, false, JSON.stringify(b.beleg));
    }
    assert.equal((await start(iphone(), { status: { ...KEIN_KAUF, testInstallation: true }, belegAntwort: beleg('5') })).info().pro, false, 'TestFlight, egal was der Beleg sagt');
});

test('Lücke 4: Tester mit alten Einträgen sieht in TestFlight das Kauf-Fenster, auch ohne Beleg und offline', async () => {
    const h = iphone({ f: { 'abos.json': ALTE_ABOS } });
    assert.deepEqual(lage(await start(h, { status: { ...KEIN_KAUF, testInstallation: true }, belegAntwort: TESTBELEG })), [false, 'kostenlos']);
    assert.equal((await start(h, AUS)).info().pro, false);
    const k = iphone({ f: { 'abos.json': ALTE_ABOS } });
    assert.equal((await start(k, { status: { ...KEIN_KAUF, testInstallation: true }, belegAntwort: nie })).info().pro, false);
    // Derselbe Mensch hat die Store-Version gekauft: dort sofort wieder Pro.
    assert.deepEqual(lage(await start(h, { belegAntwort: beleg('5') })), [true, 'bestand']);
    // Hat er sie nur kostenlos geladen: kein Pro.
    assert.deepEqual(lage(await start(k, { belegAntwort: beleg('8') })), [false, 'kostenlos']);
});

test('Lücke 5: Testkauf aus TestFlight gilt dort weiter, aber nicht in der Store-Version', async () => {
    const h = iphone();
    const v = await start(h, { status: { ...KEIN_KAUF, testInstallation: true }, belegAntwort: TESTBELEG, kaufe: { ...TESTKAUF, ergebnis: 'gekauft' } });
    assert.equal(await v.kaufe(), 'gekauft');
    assert.deepEqual(lage(await start(h, { status: TESTKAUF, belegAntwort: TESTBELEG })), [true, 'kauf'], 'Testkauf funktioniert wie bisher');
    assert.deepEqual(lage(await start(h)), [false, 'kostenlos'], 'Store-Version, Apple kennt keinen Kauf');
    // Testkauf aus 2.1.0: Damals wurde die Art noch nicht gespeichert.
    const k = iphone({ f: { [DATEI]: stand210({ kauf: true }) } });
    assert.deepEqual(lage(await start(k)), [false, 'kostenlos']);
});

test('Neuinstallation: Testkauf und echter Kauf kommen von allein zurück (wie auf dem iPhone geprüft)', async () => {
    assert.deepEqual(lage(await start(iphone(), { status: TESTKAUF, belegAntwort: TESTBELEG })), [true, 'kauf']);
    assert.deepEqual(lage(await start(iphone(), { status: ECHTER_KAUF })), [true, 'kauf']);
});

test('Lücke 6: verlorener oder kaputter Pro-Stand neben eigenen Einträgen macht niemanden zum Bestandskäufer', async () => {
    for (const h of [iphone({ f: { 'abos.json': ALTE_ABOS, [DATEI]: '{kaputt' } }), iphone({ f: { 'abos.json': ALTE_ABOS }, l: { [KEY]: '' } })]) {
        assert.equal((await start(h, AUS)).info().pro, false);
    }
    // Ging der Stand ganz verloren, nimmt Apples Beleg das Pro wieder weg.
    assert.deepEqual(lage(await start(iphone({ f: { 'abos.json': ALTE_ABOS } }), { belegAntwort: beleg('8') })), [false, 'kostenlos']);
});

test('Lücke 7: Einträge gibt es nur, wenn der Pro-Stand auf dem Gerät liegt', async () => {
    const h = iphone();
    h.dateiVoll = true;
    const v = await start(h);
    await assert.rejects(() => v.sichereStand());
    h.dateiVoll = false;
    await v.sichereStand();
    assert.ok(pro.deuteZustand(h.f[DATEI]));
});

test('Update von 2.0.1, 2.0.2, 2.0.3 und 2.1.0: Käufer sofort Pro, auch offline, und es bleibt', async () => {
    const versionen = {
        '2.0.1 (Build 1 bis 3)': [{ f: { 'abos.json': ALTE_ABOS } }, '2'],
        '2.0.1 ohne Einträge, nur Absender': [{ l: { 'abo-warner:absender-daten': '{}' } }, '3'],
        '2.0.2 (Build 4)': [{ f: { 'abos.json': ALTE_ABOS, 'abos-kopie.json': ALTE_ABOS }, l: { 'abo-warner:sprache': 'fr' } }, '4'],
        '2.0.3 (Build 5)': [{ f: { 'abos.json': ALTE_ABOS, 'abos-kopie.json': ALTE_ABOS }, l: { 'abo-warner:hauptwaehrung': 'EUR' } }, '5'],
        '2.1.0 (Build 7), aus 2.0.3': [{ f: { 'abos.json': ALTE_ABOS, [DATEI]: stand210({ bestand: true, grund: 'daten', dankGezeigt: true }) } }, '5'],
        '2.1.0 (Build 7), am Beleg erkannt': [{ f: { [DATEI]: stand210({ bestand: true, grund: 'beleg' }) }, l: { [KEY]: stand210({ bestand: true, grund: 'beleg' }) } }, '7']
    };
    for (const [name, [geraet, build]] of Object.entries(versionen)) {
        const h = iphone(geraet);
        assert.deepEqual(lage(await start(h, AUS)), [true, 'bestand'], `${name}, offline`);
        const v = await start(h, { belegAntwort: beleg(build) });
        assert.deepEqual(lage(v), [true, 'bestand'], name);
        assert.equal(v.info().dankFaellig, name.startsWith('2.0'), `${name}: Danke einmal`);
        assert.deepEqual(lage(await start(h, AUS)), [true, 'bestand'], `${name}, wieder offline`);
    }
});

test('Update von 2.1.0, das nie eine Antwort von Apple bekam („unklar“ gespeichert): Käufer wird am Beleg erkannt', async () => {
    const h = iphone({ f: { 'abos.json': ALTE_ABOS, [DATEI]: stand210() }, l: { [KEY]: stand210() } });
    const v = await start(h, AUS);
    assert.equal(v.info().pro, false, 'offline noch nicht feststellbar, Einträge bleiben alle da');
    assert.deepEqual(lage(await start(h, { belegAntwort: beleg('7') })), [true, 'bestand']);
});

test('iOS 15 (kein Kaufbeleg): Update von 2.0.x und 2.1.0 behält Pro, Neuinstallation hat Grenze 3', async () => {
    const IOS15 = { belegAntwort: { belegStatus: 'nichtVerfuegbar' }, status: { kaufAktiv: false, widerrufen: false, testInstallation: false } };
    assert.deepEqual(lage(await start(iphone({ f: { 'abos.json': ALTE_ABOS } }), IOS15)), [true, 'bestand']);
    const h = iphone({ f: { [DATEI]: stand210() } });
    assert.deepEqual(lage(await start(h, IOS15)), [true, 'bestand'], '2.1.0 gab es nur zu kaufen');
    assert.deepEqual(lage(await start(h, AUS)), [true, 'bestand']);
    const neu = iphone();
    assert.deepEqual(lage(await start(neu, IOS15)), [false, 'kostenlos']);
    neu.f['abos.json'] = ALTE_ABOS;
    assert.deepEqual(lage(await start(neu, IOS15)), [false, 'kostenlos'], 'eigene Einträge machen es nicht zu Pro');
    // Kauf auf iOS 15: ohne Angabe der Umgebung, bleibt trotzdem
    const w = await start(neu, { ...IOS15, kaufe: { ergebnis: 'gekauft', testInstallation: false } });
    await w.kaufe();
    assert.deepEqual(lage(await start(neu, IOS15)), [true, 'kauf']);
});

test('Lücke 8: iOS 15, 2.1.0 lief nur in TestFlight: in der Store-Version kein geschenktes Pro', async () => {
    const h = iphone({ f: { [DATEI]: stand210() } });
    await start(h, { status: { ...KEIN_KAUF, testInstallation: true }, belegAntwort: { belegStatus: 'nichtVerfuegbar' } });
    assert.deepEqual(lage(await start(h, { belegAntwort: { belegStatus: 'nichtVerfuegbar' } })), [false, 'kostenlos']);
});

test('Erstattung durch Apple: Pro endet, Bestandskäufer behält seins', async () => {
    const h = iphone();
    const v = await start(h);
    await v.kaufe();
    await v.store.ereignis({ kaufAktiv: false, widerrufen: true });
    assert.deepEqual(lage(v), [false, 'kostenlos']);
    assert.deepEqual(lage(await start(iphone(), { status: { ...KEIN_KAUF, widerrufen: true }, belegAntwort: beleg('5') })), [true, 'bestand']);
});

// ---------- Oberfläche vorbei: echte api.js ----------

const NACHBAU = `
const g = () => globalThis.__ios;
export const Capacitor = { isNativePlatform: () => true, getPlatform: () => g().plattform };
export const registerPlugin = (name) => (name === 'Kauf' ? g().kauf : {});
export const Directory = { Data: 'DATA', Cache: 'CACHE' };
export const Encoding = { UTF8: 'utf8' };
export const Share = {};
export const Filesystem = {
    readFile: async ({ path }) => { if (!(path in g().f)) { const e = new Error('File does not exist'); e.code = 'OS-PLUG-FILE-0008'; throw e; } return { data: g().f[path] }; },
    writeFile: async ({ path, data }) => { g().f[path] = data; },
    rename: async ({ from, to }) => { g().f[to] = g().f[from]; delete g().f[from]; },
    readdir: async () => ({ files: Object.keys(g().f).map((name) => ({ name })) })
};`;
const gebaut = build({
    entryPoints: ['src/api.js'], bundle: true, format: 'iife', write: false, logLevel: 'silent',
    plugins: [{ name: 'nachbau', setup(b) { b.onResolve({ filter: /^@capacitor\// }, () => ({ path: 'capacitor', namespace: 'nachbau' })); b.onLoad({ filter: /.*/, namespace: 'nachbau' }, () => ({ contents: NACHBAU })); } }]
}).then((x) => x.outputFiles[0].text);
async function api(h, belegAntwort, plattform = 'ios') {
    const fragen = [];
    globalThis.__ios = { plattform, f: h.f, kauf: { status: async () => KEIN_KAUF, beleg: async (o) => { fragen.push(o); return belegAntwort; }, installation: async () => ({}), produkt: async () => ({ preis: '1' }), addListener() {} } };
    const localStorage = { getItem: (k) => h.l[k] ?? null, setItem: (k, t) => { h.l[k] = String(t); }, removeItem: (k) => { delete h.l[k]; }, key: (i) => Object.keys(h.l)[i], get length() { return Object.keys(h.l).length; } };
    const window = {};
    new Function('window', 'localStorage', await gebaut)(window, localStorage);
    await window.api.pro.starte();
    await window.api.pro.warteAufPruefung(200);
    return Object.assign(window.api, { fragen });
}
const abo = (n) => ({ id: `id${n}`, name: `Streaming-Abo ${n}`, kosten: 5, waehrung: 'EUR', turnus: 'Monatlich', naechsteZahlung: '2027-06-01' });
const abos = (n) => Array.from({ length: n }, (_, i) => abo(i + 1));

test('Speichern an der Oberfläche vorbei: 4. Eintrag und Sicherung mit mehr als 3 abgelehnt, nichts gelöscht', async () => {
    const h = iphone();
    const a = await api(h, { belegStatus: 'fehler' });
    for (let i = 1; i <= 3; i++) await a.saveAbo(abo(i));
    await assert.rejects(() => a.saveAbo(abo(4)));
    await assert.rejects(() => a.ersetzeAlleAbos(abos(8)));
    assert.equal(JSON.parse(h.f['abos.json']).length, 3);
    assert.deepEqual(a.fragen, [{ nachfragen: false }], 'der Beleg wird über das Plugin still gefragt');
});

test('Schon 5 Einträge ohne Pro (aus 2.1.0 „unklar“): alle bleiben, Sicherung mit gleich vielen geht, 6. nicht', async () => {
    const h = iphone({ f: { 'abos.json': JSON.stringify(abos(5)), [DATEI]: stand210() } });
    const a = await api(h, beleg('8'));
    assert.equal((await a.loadAbos()).length, 5);
    await assert.rejects(() => a.saveAbo(abo(6)));
    await assert.rejects(() => a.ersetzeAlleAbos(abos(6)));
    await a.ersetzeAlleAbos(abos(5));
    assert.equal(JSON.parse(h.f['abos.json']).length, 5);
});

test('Käufer: Sicherung mit 8 Einträgen und weitere Einträge gehen', async () => {
    const h = iphone();
    const a = await api(h, beleg('5'));
    await a.ersetzeAlleAbos(abos(8));
    await a.saveAbo(abo(9));
    assert.equal(JSON.parse(h.f['abos.json']).length, 9);
});

// ---------- 3. Restfehler ----------

test('Speicherfehler genau beim Kauf: eine der beiden Ablagen reicht, Pro gilt danach auch offline', async () => {
    for (const kaputt of ['dateiVoll', 'kopieVoll']) {
        const h = iphone();
        const v = await start(h);
        h[kaputt] = true;
        await v.kaufe();
        h[kaputt] = false;
        assert.deepEqual(lage(await start(h, AUS)), [true, 'kauf'], kaputt);
    }
});

test('Speicherfehler beim Kauf in beiden Ablagen: wird nachgeholt, sobald es geht (Zeit oder Zurückkehren)', async () => {
    const h = iphone();
    const v = await start(h);
    h.dateiVoll = true; h.kopieVoll = true;
    await v.kaufe();
    h.dateiVoll = false; h.kopieVoll = false;
    await warte(60);
    assert.deepEqual(lage(await start(h, AUS)), [true, 'kauf']);
    const k = iphone();
    const w = await start(k, { versuche: [] });
    k.dateiVoll = true; k.kopieVoll = true;
    await w.kaufe();
    k.dateiVoll = false; k.kopieVoll = false;
    w.pruefeErneut();
    await warte(20);
    assert.deepEqual(lage(await start(k, AUS)), [true, 'kauf']);
});

test('Speicherfehler beim Kauf auf Android: Pro fehlt danach auch ohne Play Store nicht', async () => {
    for (const wie of ['kaufe', 'ereignis']) for (const kaputt of [['datei'], ['kopie'], ['datei', 'kopie']]) {
        const f = {}, l = {}, voll = new Set();
        const daten = { ersteInstallation: Date.UTC(2027, 0, 5), letzteAktualisierung: Date.UTC(2027, 0, 5), festgehalten: true };
        let ereignis;
        const starte = async (status) => {
            const v = pro.erzeugeProVerwaltung({
                plattform: 'android', zeitlimitMs: 30, installationZeitlimitMs: 20, speicherVersucheMs: [10, 20],
                dateien: { lies: async (n) => f[n] ?? null, schreibe: async (n, t) => { if (voll.has('datei')) throw new Error('voll'); f[n] = t; }, liste: async () => Object.keys(f) },
                lokal: { lies: (k) => l[k] ?? null, schreibe: (k, t) => { if (voll.has('kopie')) throw new Error('voll'); l[k] = t; }, schluessel: () => Object.keys(l) },
                store: { installation: async () => daten, status, produkt: offline, kaufe: async () => ({ ergebnis: 'gekauft' }), wiederherstellen: offline, beiAenderung(cb) { ereignis = cb; } }
            });
            await v.starte();
            await v.warteAufPruefung(200);
            return v;
        };
        const v = await starte(async () => ({ ...daten, kaufAktiv: false }));
        assert.equal(v.info().pro, false);
        kaputt.forEach((x) => voll.add(x));
        await (wie === 'kaufe' ? v.kaufe() : ereignis({ kaufAktiv: true }));
        voll.clear();
        await warte(50);
        assert.deepEqual(lage(await starte(offline)), [true, 'kauf'], `${wie}, ${kaputt.join(' und ')}`);
    }
});

test('Betrag „1,2,3“ wird abgelehnt, auch so, wie ihn das Eingabefeld umschreibt; richtige Beträge bleiben', () => {
    for (const roh of ['1,2,3', '1.2.3', '12.34.56', '12,34,56', '1,23,4', '1.2,3', '1,2.3', '12.34,56', '1.25,50', '1234.567,89', '1.2345,67', ',1.5', '1,,2']) {
        for (const zeichen of [',', '.']) for (const text of [roh, ordneTrennzeichen(roh, zeichen)]) assert.ok(Number.isNaN(parseBetrag(text)), `${roh} -> ${text}`);
    }
    const gut = { '12,30': 12.3, '12.30': 12.3, '1.250,50': 1250.5, '1,250.50': 1250.5, '1.234.567,89': 1234567.89, '1,234,567.89': 1234567.89, '1,25,000.50': 125000.5, '-1.250,50': -1250.5, '0,99': 0.99, '1.250': 1250, 1250: 1250, '1 250,50': 1250.5, '1.250,50 €': 1250.5 };
    for (const [text, wert] of Object.entries(gut)) assert.equal(parseBetrag(text), wert, text);
});

// ---------- Texte ----------

test('iPhone-Texte: Apple-Bestellnummer und Mailadresse in 5 Sprachen, nirgends Android oder Google', () => {
    const nummer = { de: /Apple-Bestellnummer/, en: /Apple order number/, es: /número de pedido de Apple/, fr: /numéro de commande Apple/, pt: /número do pedido da Apple/ };
    for (const [l, w] of Object.entries(SPRACHEN)) {
        for (const k of ['pro.nichtGefundenIos', 'pro.schonGekauftIos']) {
            assert.match(w[k], nummer[l], `${l} ${k}`);
            assert.ok(w[k].includes('kontakt@appvektor.com'), `${l} ${k}`);
        }
        assert.doesNotMatch(w['pro.textSicherungIos'], /@/, `${l}: der Hinweis steht im Fenster schon darunter`);
        assert.ok(w['pro.schonGekauftIos'].includes(w['pro.wiederherstellen']), `${l}: nennt den Knopf beim Namen`);
        for (const [k, v] of Object.entries(w)) {
            if (/Android$|^pro\.kaufUngeprueft$/.test(k)) continue; // nur auf Android zu sehen
            const ios = String(v).replace(/<(span|li) data-nur="android">[^]*?<\/\1>/g, '');
            assert.doesNotMatch(ios, /android|google|play store|data-nur="android"/i, `${l} ${k}`);
            assert.doesNotMatch(String(v).replace(/<(span|li) data-nur="ios">[^]*?<\/\1>/g, ''), /data-nur="ios"/, `${l} ${k}`);
        }
    }
});

test('Plattform-Teile: iPhone entfernt die von Android, Android die vom iPhone, der Browser nichts', () => {
    for (const [plattform, weg] of [['ios', '[data-nur="android"]'], ['android', '[data-nur="ios"]'], ['web', null]]) {
        const entfernt = [];
        const wurzel = { querySelectorAll: (s) => (s.startsWith('[data-nur') ? [{ remove: () => entfernt.push(s) }] : []) };
        globalThis.document ??= {};
        globalThis.window = { api: { plattform: () => plattform } };
        try { wendeAufDokumentAn(wurzel); } finally { delete globalThis.window; }
        assert.deepEqual(entfernt, weg ? [weg] : [], plattform);
    }
});
