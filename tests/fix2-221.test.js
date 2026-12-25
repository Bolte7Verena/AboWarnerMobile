/**
 * fix2-221.test.js | Schlupflöcher zu Pro ohne Bezahlung oder zu mehr als 3 Einträgen
 * (store-assets/BERICHT-2.2.1-FIX2.md). Je Loch ein eigener Test; die Nummern stehen auch im Bericht.
 * Gegenprobe: Mit dem Code von vc12 (Commit 864e703) fallen alle Tests „Loch ...“ durch. Damit das an
 * der Regel liegt und nicht an fehlenden Namen, werden alle Funktionen über "pro." angesprochen, und
 * das nachgebaute Plugin liefert je nach Stand die Angaben von vc12 oder die neuen.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { build } from 'esbuild';
import * as pro from '../src/pro.js';
import { SICHERUNGSSTAND_KEY } from '../src/sicherungsstand.js';

const TAG = 86400000;
const KEY = 'abo-warner:pro-status';
const VC12 = 'ERSCHEINEN_221_MS' in pro; // nur in der Gegenprobe
const C221 = pro.ERSTER_CODE_NEUE_REGEL ?? 13;
const KAUF = Date.UTC(2026, 11, 10, 9); // alter Käufer, oder Uhr auf diesen Tag zurückgestellt
const NACH = Date.UTC(2027, 0, 5, 9); // nach dem Stichtag kostenlos geladen
const UPDATE = Date.UTC(2027, 0, 20, 9);
const UPDATE_222 = Date.UTC(2027, 1, 20, 9);

const standText = (wann, x = {}) => JSON.stringify({ version: 1, bestand: false, grund: null, kauf: false, dankGezeigt: false, angelegtAm: new Date(wann).toISOString(), ...x });
// Handy, auf dem 2.1.0 (ohne Sicherungsstand) oder 2.2.0 (mit) schon lief.
const alt = (wann, x = {}, spur220 = true) => ({ benutzt: true, f: { 'pro-status.json': standText(wann, x) }, l: { [KEY]: standText(wann, x), ...(spur220 ? { [SICHERUNGSSTAND_KEY]: '{}' } : {}) } });

function handy({ code = C221, erste = NACH, letzte = erste, f = {}, l = {}, benutzt = false, notizGeht = true } = {}) {
    const h = { code, erste, letzte, f: { ...f }, l: { ...l }, benutzt, notiz: null, notizGeht, voll: false, laufzeit: 1000 };
    // Neuer Prozess: MainActivity lässt das Plugin den ersten Start festhalten, dann erst kommt die WebView.
    h.prozess = () => {
        const ohneStand = VC12 || !h.f['pro-status.json'];
        const geht = h.notizGeht && !h.voll;
        const jetzt = h.notiz || {
            altdaten: ohneStand && Object.keys(h.f).some((n) => /^abos.*\.json$/.test(n)), vorherBenutzt: ohneStand && h.benutzt,
            ersteInstallation: h.erste, letzteAktualisierung: h.letzte, versionCode: h.code, festgehalten: geht
        };
        if (geht) h.notiz = jetzt;
        h.benutzt = true;
        return { ...jetzt, nebenprofil: false, kaufTest: false };
    };
    h.update = (c, wann) => { h.code = c; h.letzte = wann; };
    h.datenLoeschen = () => { h.f = {}; h.l = {}; h.benutzt = false; h.notiz = null; };
    // Google-Sicherung oder Handy-zu-Handy: ohne die Notiz (no_backup) und ohne app_webview-Spur.
    h.neuesHandy = (wann) => handy({ code: h.code, erste: wann, f: h.f, l: h.l });
    return h;
}

// Ein App-Start. kauf: Antwort von Google Play (null = nicht erreichbar); preis: Play Store wirklich erreichbar.
// abbruch: nach so vielen Schreibvorgängen stirbt die App (alles Weitere kommt nie an).
// spaeter: so viel Zeit ist seit dem letzten Start vergangen (Zählung fehlender Käufe, tests/fix3-221.test.js).
async function start(h, { kauf = false, preis = kauf !== null, abbruch = Infinity, spaeter = 1000 } = {}) {
    h.laufzeit += spaeter;
    const daten = { ...h.prozess(), laufzeit: h.laufzeit, neustarts: 1 };
    let schritte = 0;
    const lebt = () => schritte < abbruch;
    const nie = () => new Promise(() => {});
    const schreibe = (ziel, k, t) => { if (!lebt()) return false; if (h.voll) throw new Error('voll'); schritte++; ziel[k] = String(t); return true; };
    const v = pro.erzeugeProVerwaltung({
        plattform: 'android', zeitlimitMs: 30, installationZeitlimitMs: 20,
        dateien: { lies: async (n) => h.f[n] ?? null, schreibe: async (n, t) => { if (!schreibe(h.f, n, t)) await nie(); }, liste: async () => Object.keys(h.f) },
        lokal: { lies: (k) => h.l[k] ?? null, schreibe: (k, t) => { schreibe(h.l, k, t); }, schluessel: () => Object.keys(h.l) },
        store: {
            installation: async () => daten, status: async () => { if (kauf === null) throw new Error('offline'); return { ...daten, kaufAktiv: kauf }; },
            produkt: async () => { if (!preis) throw new Error('offline'); return { preis: '1,00' }; },
            kaufe: async () => ({ ergebnis: 'gekauft' }), wiederherstellen: async () => ({ kaufAktiv: kauf === true }), beiAenderung() {}
        }
    });
    const fertig = v.starte().then(() => v.warteAufPruefung(200));
    await Promise.race([fertig, new Promise((r) => { setTimeout(r, abbruch === Infinity ? 2000 : 25); })]);
    if (lebt() && !h.voll) h.l[SICHERUNGSSTAND_KEY] = '{}'; // schreibt die App bei jedem Start
    await new Promise((r) => { setTimeout(r, 0); });
    return v;
}
const grund = async (h, o) => (await start(h, o)).info().grund;
const PRO = ['bestand', 'kauf'];

// Die echte api.js mit nachgebauten Capacitor-Teilen: prüft die Grenze direkt vor dem Schreiben.
const NACHBAU = `
const g = () => globalThis.__awp;
export const Capacitor = { isNativePlatform: () => true, getPlatform: () => g().plattform };
export const registerPlugin = (name) => (name === 'Kauf' ? g().kauf : {});
export const Directory = { Data: 'DATA', Cache: 'CACHE' };
export const Encoding = { UTF8: 'utf8' };
export const Share = {};
export const Filesystem = {
    readFile: async ({ path }) => { if (!(path in g().f)) { const e = new Error('File does not exist'); e.code = 'OS-PLUG-FILE-0008'; throw e; } return { data: g().f[path] }; },
    writeFile: async ({ path, data }) => { if (g().voll()) throw new Error('voll'); g().f[path] = data; },
    rename: async ({ from, to }) => { g().f[to] = g().f[from]; delete g().f[from]; },
    readdir: async () => ({ files: Object.keys(g().f).map((name) => ({ name })) })
};`;
const gebaut = build({
    entryPoints: ['src/api.js'], bundle: true, format: 'iife', write: false, logLevel: 'silent',
    plugins: [{ name: 'nachbau', setup(b) { b.onResolve({ filter: /^@capacitor\// }, () => ({ path: 'capacitor', namespace: 'nachbau' })); b.onLoad({ filter: /.*/, namespace: 'nachbau' }, () => ({ contents: NACHBAU })); } }]
}).then((x) => x.outputFiles[0].text);

async function app(h, { kauf = false, plattform = 'android' } = {}) {
    const daten = h.prozess();
    globalThis.__awp = {
        plattform, f: h.f, voll: () => h.voll,
        kauf: {
            installation: async () => daten, status: async () => ({ ...daten, kaufAktiv: kauf, belegStatus: 'ok', beleg: { umgebung: 'Production', urspruenglicheVersion: '9', urspruenglichesKaufdatum: NACH + 60 * TAG } }),
            produkt: async () => ({ preis: '1,00' }), addListener() {}
        }
    };
    const localStorage = { getItem: (k) => h.l[k] ?? null, setItem: (k, t) => { if (h.voll) throw new Error('voll'); h.l[k] = String(t); }, removeItem: (k) => { delete h.l[k]; }, key: (i) => Object.keys(h.l)[i], get length() { return Object.keys(h.l).length; } };
    const window = {};
    new Function('window', 'localStorage', await gebaut)(window, localStorage);
    await window.api.pro.starte();
    await window.api.pro.warteAufPruefung(200);
    return window.api;
}
const abo = (n) => ({ id: `id${n}`, name: `Streaming-Abo ${n}`, kosten: 5, waehrung: 'EUR', turnus: 'Monatlich', naechsteZahlung: '2027-06-01' });
const abos = (n) => Array.from({ length: n }, (_, i) => abo(i + 1));
const gespeichert = (h) => JSON.parse(h.f['abos.json'] ?? '[]');

// ======================= Löcher zu Pro ohne Bezahlung =======================

test('Loch 1 (Fall c): Uhr vor der Installation von 2.2.1 zurückgestellt, nächstes Update, App-Daten gelöscht: kein Pro', async () => {
    for (const erste of [Date.UTC(2026, 7, 2), KAUF, Date.UTC(2026, 11, 24, 17)]) {
        const h = handy({ erste });
        assert.equal(await grund(h), 'kostenlos');
        h.update(C221 + 1, UPDATE_222);
        assert.equal(await grund(h), 'kostenlos', 'nach dem Update');
        h.datenLoeschen();
        assert.equal(await grund(h), 'kostenlos', 'nach „App-Daten löschen“');
    }
});

test('Loch 2: 2.2.0 kostenlos geladen, Uhr beim Update zurückgestellt: bleibt kostenlos', async () => {
    for (const letzte of [NACH - 3 * TAG, Date.UTC(2026, 11, 24, 13), KAUF]) {
        const h = handy({ erste: NACH, letzte, ...alt(NACH) });
        for (let k = 0; k < 2; k++) assert.equal(await grund(h), 'kostenlos', new Date(letzte).toISOString());
    }
});

test('Loch 3: 2.2.0 mit vorgestellter Uhr geladen, Uhr wieder richtig, Update: bleibt kostenlos', async () => {
    const vor = Date.UTC(2027, 5, 1);
    assert.equal(await grund(handy({ erste: vor, letzte: UPDATE, ...alt(vor) })), 'kostenlos');
});

test('Loch 4: 2.2.0 mit zurückgestellter Uhr geladen und nie geöffnet (oder Daten gelöscht), Update auf 2.2.1: kein Pro', async () => {
    assert.equal(await grund(handy({ erste: KAUF, letzte: UPDATE })), 'kostenlos', 'nie geöffnet');
    const h = handy({ erste: KAUF, letzte: UPDATE, ...alt(KAUF) });
    h.datenLoeschen();
    assert.equal(await grund(h), 'kostenlos', 'Daten gelöscht');
});

test('Loch 5: 2.2.1 bei zurückgestellter Uhr geladen, dieselbe Version neu eingespielt (oder Sprachpaket), dann erst geöffnet oder Daten gelöscht: kein Pro', async () => {
    const h = handy({ erste: KAUF });
    h.update(C221, UPDATE);
    assert.equal(await grund(h), 'kostenlos');
    h.datenLoeschen();
    assert.equal(await grund(h), 'kostenlos', 'Daten gelöscht');
});

test('Loch 6: 2.2.0 gleich nach dem ersten Öffnen beendet (sieht aus wie 2.1.0), dann Update: bleibt kostenlos', async () => {
    assert.equal(await grund(handy({ erste: NACH, letzte: UPDATE, ...alt(NACH, {}, false) })), 'kostenlos');
});

test('Loch 7: 2.2.0 beendet, bevor der Pro-Stand gespeichert war, dann Update: kein Pro', async () => {
    assert.equal(await grund(handy({ erste: NACH, letzte: UPDATE, benutzt: true })), 'kostenlos');
    assert.equal(await grund(handy({ erste: Date.UTC(2031, 0, 1), letzte: UPDATE, benutzt: true })), 'kostenlos', 'Uhr vorgestellt');
});

test('Loch 8: 2.2.0 kostenlos, erster Start laut Uhr vor dem Stichtag: bleibt kostenlos, auch auf dem neuen Handy', async () => {
    const h = handy({ erste: NACH, letzte: UPDATE, ...alt(KAUF) });
    assert.equal(await grund(h), 'kostenlos');
    assert.equal(await grund(handy({ erste: UPDATE, ...alt(KAUF), benutzt: false })), 'kostenlos', 'Google-Sicherung');
});

test('Loch 9: Speicher beim ersten Start voll, danach Einträge angelegt, Update: kein Pro (echte api.js)', async () => {
    const h = handy({ erste: KAUF });
    h.voll = true;
    const api = await app(h);
    await assert.rejects(() => api.saveAbo(abo(1)));
    assert.equal(h.f['abos.json'], undefined, 'ohne Pro-Stand kein Eintrag');
    h.voll = false;
    await api.saveAbo(abo(1));
    assert.ok(h.f['pro-status.json'], 'Pro-Stand liegt vor dem Eintrag auf dem Gerät');
    h.update(C221 + 1, UPDATE_222);
    assert.equal(await grund(h), 'kostenlos');
});

test('Loch 10: Kauf erstattet: Pro endet, wenn der erreichbare Play Store den Kauf an 3 Tagen nicht findet; Einträge bleiben, neuer Eintrag gesperrt', async () => {
    const h = handy();
    assert.equal(await grund(h, { kauf: true }), 'kauf');
    h.f['abos.json'] = JSON.stringify(abos(5));
    assert.equal(await grund(h), 'kauf', '1. Start');
    assert.equal(await grund(h, { spaeter: TAG }), 'kauf', '2. Tag');
    assert.equal(await grund(h, { spaeter: TAG }), 'kostenlos', '3. Tag');
    assert.equal(gespeichert(h).length, 5, 'nichts gelöscht');
    assert.equal(await grund(h, { kauf: null }), 'kostenlos', 'auch offline');
    assert.equal(await grund(h, { kauf: true }), 'kauf', 'Kauf wieder da (richtiges Konto): sofort Pro');
});

test('Loch 11: Gekauftes Pro per Sicherung oder Handykopie auf ein Handy mit anderem Google-Konto: kein Pro ohne Bestätigung', async () => {
    for (const quelle of ['2.2.1', '2.2.0']) {
        const h = quelle === '2.2.1' ? handy() : handy({ ...alt(NACH, { kauf: true }) });
        if (quelle === '2.2.1') assert.equal(await grund(h, { kauf: true }), 'kauf');
        const fremd = h.neuesHandy(UPDATE);
        assert.equal((await start(fremd, { kauf: null })).info().pro, false, `${quelle}: offline`);
        assert.equal(await grund(fremd), 'kostenlos', `${quelle}: anderes Konto`);
        assert.equal(await grund(h.neuesHandy(UPDATE), { kauf: true }), 'kauf', `${quelle}: gleiches Konto`);
    }
});

// ======================= Löcher zu mehr als 3 Einträgen =======================

test('Loch 12: Sicherung mit mehr als 3 Einträgen wiederherstellen (alt, fremd, von Hand geändert): ohne Pro nicht, nichts geändert (echte api.js)', async () => {
    const h = handy();
    let api = await app(h);
    await api.ersetzeAlleAbos(abos(3));
    assert.equal(gespeichert(h).length, 3, 'bis 3 geht');
    for (const n of [4, 50]) {
        await assert.rejects(() => api.ersetzeAlleAbos(abos(n)));
        assert.equal(gespeichert(h).length, 3, `${n}: unverändert`);
    }
    // Schon mehr da (z.B. nach einer Erstattung): gleich viele dürfen zurück, mehr nicht.
    h.f['abos.json'] = h.f['abos-kopie.json'] = JSON.stringify(abos(6));
    api = await app(h);
    await api.ersetzeAlleAbos(abos(6));
    await assert.rejects(() => api.ersetzeAlleAbos(abos(7)));
    assert.equal(gespeichert(h).length, 6);
    api = await app(h, { kauf: true });
    await api.ersetzeAlleAbos(abos(50));
    assert.equal(gespeichert(h).length, 50, 'mit Pro unbegrenzt');
});

test('Loch 13: 4. Eintrag an der Oberfläche vorbei: Speichern selbst prüft die Grenze (echte api.js)', async () => {
    const h = handy();
    let api = await app(h);
    // Auch gleichzeitig abgeschickt
    const ergebnisse = await Promise.allSettled([1, 2, 3, 4, 5].map((n) => api.saveAbo(abo(n))));
    assert.deepEqual(ergebnisse.map((x) => x.status), ['fulfilled', 'fulfilled', 'fulfilled', 'rejected', 'rejected']);
    assert.equal(gespeichert(h).length, 3);
    api = await app(h, { kauf: true });
    await api.saveAbo(abo(4));
    assert.equal(gespeichert(h).length, 4, 'mit Pro weiter');
});

// ======================= Regeln im Quelltext =======================

test('Regel: kein Erscheinungsdatum und keine Versionsnummer entscheidet mehr über Pro; Datum allein gibt nie Pro', () => {
    for (const name of ['ERSCHEINEN_221_MS', 'ERSCHEINEN_221_EINGETRAGEN', 'ERSTER_CODE_NEUE_REGEL']) assert.equal(name in pro, false, name);
    assert.doesNotMatch(fs.readFileSync('src/pro.js', 'utf8'), /versionCode|ERSCHEINEN_221/);
    for (let erste = Date.UTC(2026, 6, 1); erste < Date.UTC(2027, 6, 1); erste += 5 * TAG) for (const letzte of [erste, erste + 1000, KAUF, UPDATE, Date.UTC(2031, 0, 1)]) {
        assert.equal(pro.pruefeHerkunft({ ersteInstallation: erste, letzteAktualisierung: letzte }).grund, null);
    }
});

test('Regel: vc14 ist 2.2.1, die App fragt vor dem Wiederherstellen nach der Grenze', () => {
    const gradle = fs.readFileSync('android/app/build.gradle', 'utf8');
    assert.match(gradle, /def storeVersionCode = 14\b/);
    assert.match(gradle, /"2\.2\.1"/);
    const quelle = fs.readFileSync('src/app.js', 'utf8');
    const f = quelle.slice(quelle.indexOf('async function stelleSicherungWiederHer'));
    assert.ok(f.indexOf('pruefeWiederherstellung(') > 0 && f.indexOf('pruefeWiederherstellung(') < f.indexOf('ersetzeAlleAbos('));
});

// ======================= Das darf nicht kaputtgehen (Auftrag, Punkt 4) =======================

const KAEUFER = {
    '2.0.2 mit Einträgen': { benutzt: true, f: { 'abos.json': '[]' } },
    '2.0.2 geöffnet, ohne Einträge': { benutzt: true },
    '2.1.0 mit Pro': alt(KAUF, { bestand: true, grund: 'installation' }, false),
    '2.2.0 mit Pro': alt(KAUF, { bestand: true, grund: 'installation' }),
    '2.2.0 mit Pro (Einträge aus 2.0.x)': alt(KAUF, { bestand: true, grund: 'daten' }),
    '2.2.0 gekauft': alt(KAUF, { kauf: true })
};

test('Punkt 4: normales Update bei richtiger Uhr und alle späteren Updates: Pro bleibt, online und offline', async () => {
    for (const [name, x] of Object.entries(KAEUFER)) for (const direkt of [C221, C221 + 1]) {
        const h = handy({ erste: KAUF, letzte: UPDATE, code: direkt, ...x });
        const antwort = { kauf: name.includes('gekauft') };
        assert.ok(PRO.includes(await grund(h, { kauf: null })), `${name}: erster Start offline`);
        assert.ok(PRO.includes(await grund(h, antwort)), `${name}: online`);
        for (let k = 1; k <= 4; k++) {
            h.update(direkt + k, UPDATE_222 + k * TAG);
            assert.ok(PRO.includes(await grund(h, k % 2 ? antwort : { kauf: null })), `${name}: Update ${k}`);
        }
    }
});

test('Punkt 4: Installation mit 2.2.0 am letzten freien Tag, Pro gespeichert: bleibt', async () => {
    const wann = Date.UTC(2026, 11, 26, 20);
    assert.equal(await grund(handy({ erste: wann, letzte: UPDATE, ...alt(wann, { bestand: true, grund: 'installation' }) })), 'bestand');
});

test('Punkt 4: gekauft: Pro bleibt offline beliebig lange; „Daten löschen“ und Neuinstallation: über den Play Store zurück', async () => {
    const h = handy();
    assert.equal(await grund(h, { kauf: true }), 'kauf');
    for (let k = 0; k < 12; k++) assert.equal(await grund(h, { kauf: null, spaeter: TAG }), 'kauf', 'offline');
    // Play Store antwortet leer aus dem Zwischenspeicher, ist aber nicht erreichbar (kein Preis)
    for (let k = 0; k < 12; k++) assert.equal(await grund(h, { kauf: false, preis: false, spaeter: TAG }), 'kauf', 'leer, kein Preis');
    // Zwei leere Antworten, dann wieder da: Zähler beginnt neu
    for (let k = 0; k < 4; k++) { await start(h, { spaeter: TAG }); await start(h, { spaeter: TAG }); assert.equal(await grund(h, { kauf: true }), 'kauf'); }
    h.datenLoeschen();
    assert.equal(await grund(h, { kauf: true }), 'kauf', 'Daten gelöscht');
    assert.equal(await grund(handy({ erste: UPDATE_222 }), { kauf: true }), 'kauf', 'neu installiert');
});

test('Punkt 4: neues Handy mit Google-Sicherung: alter Käufer (2.0.2 mit Einträgen, 2.1.0/2.2.0 mit Pro) behält Pro', async () => {
    assert.equal(await grund(handy({ erste: UPDATE, f: { 'abos.json': '[]' } })), 'bestand');
    for (const name of ['2.1.0 mit Pro', '2.2.0 mit Pro']) assert.equal(await grund(handy({ erste: UPDATE, ...KAEUFER[name], benutzt: false })), 'bestand', name);
});

test('Erster Start an jeder Stelle beendet (auch mehrfach): Neue bekommen nie Pro, Käufer verlieren es nie', async () => {
    const neue = {
        'neu, Uhr richtig': {}, 'neu, Uhr zurück': { erste: KAUF }, 'neu, Notiz nicht möglich': { erste: KAUF, notizGeht: false },
        '2.2.0 kostenlos': { erste: NACH, letzte: UPDATE, ...alt(NACH) }, '2.2.0 kostenlos, Uhr zurück': { erste: NACH, letzte: NACH - 3 * TAG, ...alt(NACH) }
    };
    const kaeufer = Object.fromEntries(Object.entries(KAEUFER).map(([n, x]) => [n, { erste: KAUF, letzte: UPDATE, ...x }]));
    let stellen = 0;
    for (const [gruppe, faelle] of [['neu', neue], ['kaeufer', kaeufer]]) for (const [name, x] of Object.entries(faelle)) {
        await Promise.all([0, 1, 2, 3, 4, 5, 6, 7].map(async (n) => {
            const h = handy(x);
            await start(h, { abbruch: n });
            if (n % 2) await start(h, { abbruch: n - 1 });
            stellen++;
            for (const o of [{ kauf: null }, { kauf: name.includes('gekauft') }]) {
                const info = (await start(h, o)).info();
                assert.equal(info.pro, gruppe === 'kaeufer', `${name}, beendet nach ${n} Schreibvorgängen: ${info.grund}`);
            }
            h.update(C221 + 1, UPDATE_222);
            assert.equal((await start(h, { kauf: name.includes('gekauft') })).info().pro, gruppe === 'kaeufer', `${name}, ${n}, nach dem nächsten Update`);
        }));
    }
    assert.equal(stellen, 88);
});

test('iPhone ab 2.2.1: Sicherung mit mehr als 3 Einträgen wie Android gesperrt, kein Zähler, keine Android-Felder (echte api.js)', async () => {
    const h = handy();
    const api = await app(h, { plattform: 'ios' });
    assert.equal(api.pro.info().grund, 'kostenlos');
    await assert.rejects(() => api.ersetzeAlleAbos(abos(8)));
    assert.equal(gespeichert(h).length, 0);
    await api.ersetzeAlleAbos(abos(3));
    assert.equal(gespeichert(h).length, 3);
    assert.doesNotMatch(h.f['pro-status.json'], /herkunft|installation|kaufLeer|kaufGeprueft/);
});
