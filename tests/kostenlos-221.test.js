/**
 * kostenlos-221.test.js | Android 2.2.1: frische Installation nie automatisch Pro, wer Pro
 * hat oder wem es zusteht, behält es (K5); dazu K1, K2 und K6 auf der App-Seite.
 * Das Kauf-Plugin selbst (K1-K4) prüft tools/pruefen-kauf.mjs gegen einen nachgebauten Play Store.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { erzeugeProVerwaltung, pruefeHerkunft, deuteZustand, darfAnlegen, FRUEHESTES_UPDATE_221_MS, STICHTAG_GRENZE_ANDROID_MS } from '../src/pro.js';
import { SICHERUNGSSTAND_KEY } from '../src/sicherungsstand.js';
import { SPRACHEN } from '../src/i18n.js';

const TAG = 86400000;
const KEY = 'abo-warner:pro-status';
const VOR = Date.UTC(2026, 11, 10, 9);
const NACH = Date.UTC(2027, 0, 5, 9);
const UPDATE = Date.UTC(2027, 0, 20, 9); // echter Tag des Updates auf 2.2.1

const stand = (x = {}) => JSON.stringify({ version: 1, bestand: false, grund: null, kauf: false, dankGezeigt: false, angelegtAm: new Date(NACH).toISOString(), ...x });

function geraet({ status = null, spur220 = false, dateien = {}, lokal = {} } = {}) {
    const f = { ...dateien };
    const l = { ...lokal };
    if (status) { f['pro-status.json'] = status; l[KEY] = status; }
    if (spur220) l[SICHERUNGSSTAND_KEY] = '{}';
    return {
        f, l,
        dateien: { lies: async (n) => f[n] ?? null, schreibe: async (n, t) => { f[n] = t; }, liste: async () => Object.keys(f) },
        lokal: { lies: (k) => l[k] ?? null, schreibe: (k, v) => { l[k] = String(v); }, schluessel: () => Object.keys(l) }
    };
}

async function start(g, installation, { kaufAktiv = false, plattform = 'android', store = {} } = {}) {
    const v = erzeugeProVerwaltung({
        plattform, dateien: g.dateien, lokal: g.lokal, zeitlimitMs: 50,
        store: {
            installation: async () => installation,
            status: async () => ({ ...installation, kaufAktiv, kaufTest: false }),
            wiederherstellen: async () => ({ kaufAktiv, widerrufen: false }),
            kaufe: async () => ({ ergebnis: 'gekauft' }),
            beiAenderung(cb) { g.ereignis = cb; },
            ...store
        }
    });
    await v.starte();
    await v.warteAufPruefung(500);
    return v;
}
const inst = (ersteInstallation, letzteAktualisierung = ersteInstallation, x = {}) => ({ ersteInstallation, letzteAktualisierung, vorherBenutzt: false, nebenprofil: false, kaufTest: false, ...x });

test('Merkmal von 2.2.0: Der Schlüssel in pro.js ist der, den 2.2.0 bei jedem Start schreibt', () => {
    assert.match(fs.readFileSync('src/pro.js', 'utf8'), new RegExp(`const SPUR_220_KEY = '${SICHERUNGSSTAND_KEY}'`));
});

test('Frische Installation: nie Pro, egal ob die Uhr richtig geht, zurück- oder vorgestellt ist; 4. Eintrag gesperrt', async () => {
    for (const [name, zeit] of [['richtig', NACH], ['zurückgestellt vor den Stichtag', VOR], ['zurückgestellt auf 1970', 1000], ['24.12.2026', Date.UTC(2026, 11, 24, 20)], ['vorgestellt', Date.UTC(2031, 0, 1)]]) {
        const g = geraet();
        const v = await start(g, inst(zeit));
        assert.deepEqual([v.info().pro, v.info().grund], [false, 'kostenlos'], name);
        assert.equal(darfAnlegen(v.info().pro, 3), false, name);
        // Neustart und späteres Update (z.B. 2.2.2) mit wieder anderer Uhr ändern nichts mehr.
        const v2 = await start(g, inst(zeit, zeit + 30 * TAG, { vorherBenutzt: true }));
        assert.equal(v2.info().grund, 'kostenlos', `${name}, nach einem Update`);
        const v3 = await start(g, inst(zeit, zeit - 30 * TAG, { vorherBenutzt: true }));
        assert.equal(v3.info().grund, 'kostenlos', `${name}, Uhr danach zurückgestellt`);
    }
});

test('Frische Installation mit echtem Kauf: Pro von selbst (gleiches Konto) und nach „Kaufen“', async () => {
    assert.equal((await start(geraet(), inst(NACH), { kaufAktiv: true })).info().grund, 'kauf');
    const v = await start(geraet(), inst(VOR));
    assert.equal(await v.kaufe(), 'gekauft');
    assert.equal(v.info().grund, 'kauf');
});

test('Update mit vorhandenem Pro (Bestand oder Kauf aus 2.1.0/2.2.0): bleibt, bei jeder Uhr und offline', async () => {
    for (const [name, x] of [['Bestand', { bestand: true, grund: 'installation' }], ['Daten', { bestand: true, grund: 'daten', dankGezeigt: true }], ['Kauf', { kauf: true }]]) {
        for (const zeiten of [inst(VOR, UPDATE), inst(NACH, UPDATE), inst(NACH, VOR), inst(UPDATE)]) {
            for (const spur220 of [true, false]) {
                const g = geraet({ status: stand(x), spur220 });
                assert.equal((await start(g, zeiten)).info().pro, true, name);
                const offline = await start(g, zeiten, { store: { status: async () => { throw new Error('offline'); }, installation: async () => { throw new Error('x'); } } });
                assert.notEqual(offline.info().grund, 'unklar', `${name} offline`);
            }
        }
    }
});

test('Update von 2.0.x mit Daten: Pro und Danke, bei jeder Uhr', async () => {
    for (const zeiten of [inst(VOR, UPDATE), inst(Date.UTC(2028, 0, 1), UPDATE), inst(Date.UTC(2020, 0, 1), UPDATE)]) {
        const v = await start(geraet({ dateien: { 'abos.json': '[]' } }), zeiten);
        assert.deepEqual([v.info().grund, v.info().dankFaellig], ['bestand', true]);
    }
});

test('Update von 2.0.x ohne Daten: Uhr richtig, zurück- oder vorgestellt -> Pro, sobald die App einmal offen war', async () => {
    for (const erste of [VOR, Date.UTC(2020, 0, 1), Date.UTC(2027, 0, 10), Date.UTC(2030, 0, 1)]) {
        const v = await start(geraet(), inst(erste, UPDATE, { vorherBenutzt: true }));
        assert.equal(v.info().grund, 'bestand', new Date(erste).toISOString());
    }
    // Nie geöffnet: mit richtiger Uhr über das Datum, mit vorgestellter Uhr über "Update vor Installation".
    assert.equal((await start(geraet(), inst(VOR, UPDATE))).info().grund, 'bestand');
    assert.equal((await start(geraet(), inst(Date.UTC(2030, 0, 1), UPDATE))).info().grund, 'bestand');
});

test('Update von 2.1.0 ohne gespeichertes Pro (Uhr ging mehr als 2 Wochen vor): Pro, ohne auf die Uhr zu sehen', async () => {
    for (const erste of [NACH, Date.UTC(2027, 5, 1)]) {
        for (const letzte of [UPDATE, Date.UTC(2027, 8, 1)]) {
            const v = await start(geraet({ status: stand({ angelegtAm: new Date(erste).toISOString() }) }), inst(erste, letzte));
            assert.equal(v.info().grund, 'bestand');
        }
    }
});

test('Update von 2.2.0, vor dem Stichtag installiert, Pro damals nicht gespeichert: Pro', async () => {
    assert.equal((await start(geraet({ status: stand(), spur220: true }), inst(VOR, UPDATE))).info().grund, 'bestand', 'Installationsdatum');
    assert.equal((await start(geraet({ status: stand({ angelegtAm: new Date(VOR).toISOString() }), spur220: true }), inst(NACH, UPDATE))).info().grund, 'bestand', 'erster Start vor dem Stichtag');
});

test('Alter Käufer mit 2.2.0, Uhr ging bei der Installation vor und ist wieder richtig: Pro', async () => {
    const vorgestellt = Date.UTC(2027, 5, 1);
    const v = await start(geraet({ status: stand({ angelegtAm: new Date(vorgestellt).toISOString() }), spur220: true }), inst(vorgestellt, UPDATE));
    assert.equal(v.info().grund, 'bestand');
});

test('2.2.0 nach dem Stichtag kostenlos installiert -> Update: kein Pro (Uhr richtig oder vorgestellt)', async () => {
    for (const [name, zeiten] of [['richtig', inst(NACH, UPDATE)], ['immer vorgestellt', inst(NACH + 400 * TAG, UPDATE + 400 * TAG)], ['nach der Installation vorgestellt', inst(NACH, UPDATE + 400 * TAG)], ['beim Update vor Erscheinen von 2.2.1 zurückgestellt', inst(NACH, VOR)]]) {
        const g = geraet({ status: stand({ angelegtAm: new Date(zeiten.ersteInstallation).toISOString() }), spur220: true, dateien: { 'abos.json': '[]' } });
        assert.equal((await start(g, { ...zeiten, vorherBenutzt: true })).info().grund, 'kostenlos', name);
        assert.equal((await start(g, { ...inst(VOR, UPDATE), vorherBenutzt: true })).info().grund, 'kostenlos', `${name}: Entscheidung ist endgültig`);
    }
    // Installiert, aber nie geöffnet
    assert.equal((await start(geraet(), inst(NACH, UPDATE))).info().grund, 'kostenlos', 'nie geöffnet');
});

test('Grenzfälle, im Zweifel für den alten Käufer (im Bericht genannt)', async () => {
    // 2.2.0 kostenlos, Uhr beim Update leicht zurückgestellt: sieht genauso aus wie ein Käufer, dessen Uhr vorging.
    const g = geraet({ status: stand(), spur220: true });
    assert.equal((await start(g, inst(NACH, NACH - 3 * TAG))).info().grund, 'bestand');
    // Käufer mit 2.2.0, Uhr geht dauerhaft vor, keine älteren Spuren: nicht von einem kostenlosen Nutzer zu unterscheiden.
    const h = geraet({ status: stand({ angelegtAm: new Date(NACH + 200 * TAG).toISOString() }), spur220: true });
    assert.equal((await start(h, inst(NACH + 200 * TAG, UPDATE + 200 * TAG))).info().grund, 'kostenlos');
});

test('Neues Handy mit Google-Sicherung: alter Käufer behält Pro, kostenloser Nutzer bekommt keins, bei jeder Uhr', async () => {
    for (const zeit of [UPDATE, VOR, Date.UTC(2031, 0, 1)]) {
        const neu = inst(zeit);
        assert.equal((await start(geraet({ status: stand({ bestand: true, grund: 'installation' }), spur220: true }), neu)).info().grund, 'bestand', 'Stand aus 2.1.0/2.2.0');
        assert.equal((await start(geraet({ dateien: { 'abos.json': '[]' } }), neu)).info().grund, 'bestand', 'Daten aus 2.0.x');
        assert.equal((await start(geraet({ status: stand({ kauf: true }), spur220: true }), neu)).info().grund, 'kauf', 'Käufer');
        assert.equal((await start(geraet({ status: stand(), spur220: true }), neu)).info().grund, 'kostenlos', 'kostenlos aus 2.2.0');
        assert.equal((await start(geraet({ status: stand({ herkunftGeprueft: true }), spur220: true }), neu)).info().grund, 'kostenlos', 'kostenlos aus 2.2.1');
    }
});

test('Zweites Nutzerkonto: neu ohne jede Spur ist frisch, auch wenn die Paketzeiten vom ersten Konto stammen', async () => {
    for (const zeiten of [inst(NACH, VOR), inst(VOR, UPDATE)]) assert.equal((await start(geraet(), { ...zeiten, nebenprofil: true })).info().grund, 'kostenlos');
});

test('Zeiten nicht lesbar: nichts entschieden, nur „offen“ gemerkt, nächster Start entscheidet', async () => {
    const g = geraet();
    const v = await start(g, inst(0));
    assert.equal(v.info().grund, 'unklar');
    assert.deepEqual([v.info().pro, deuteZustand(g.f['pro-status.json']).herkunftOffen, deuteZustand(g.f['pro-status.json']).herkunftGeprueft], [false, { stand: false, nur210: false }, undefined]);
    assert.equal((await start(g, inst(NACH))).info().grund, 'kostenlos');
    // installation() fehlt oder hängt: status() liefert dieselben Angaben
    const w = await start(geraet(), inst(VOR), { store: { installation: async () => { throw new Error('x'); } } });
    assert.equal(w.info().grund, 'kostenlos');
});

test('Entscheidung wird gespeichert und wieder gelesen; auf dem iPhone kommt nichts dazu', async () => {
    const g = geraet();
    await start(g, inst(NACH));
    assert.equal(deuteZustand(g.f['pro-status.json']).herkunftGeprueft, true);
    const i = geraet();
    await start(i, {}, { plattform: 'ios', store: { status: async () => ({ kaufAktiv: false, belegStatus: 'ok', beleg: { umgebung: 'Production', urspruenglicheVersion: '7', urspruenglichesKaufdatum: Date.UTC(2027, 2, 1) } }) } });
    assert.equal(i.f['pro-status.json'].includes('herkunft'), false);
});

test('pruefeHerkunft: Schwelle für "Uhr geht gerade nach" und Stichtag', () => {
    assert.ok(FRUEHESTES_UPDATE_221_MS < STICHTAG_GRENZE_ANDROID_MS);
    const f = (letzte) => pruefeHerkunft({ gespeichert: deuteZustand(stand()), schluessel: [KEY, SICHERUNGSSTAND_KEY], installation: inst(NACH, letzte) }).grund;
    assert.equal(f(FRUEHESTES_UPDATE_221_MS), 'installation');
    assert.equal(f(FRUEHESTES_UPDATE_221_MS - 1), null);
});

test('K1 App-Seite: ausstehend und ungeprüft schalten nie frei; Wiederherstellen meldet die offene Zahlung', async () => {
    for (const ergebnis of ['ausstehend', 'ungeprueft']) {
        const g = geraet();
        const v = await start(g, inst(NACH), { store: { kaufe: async () => ({ ergebnis }), wiederherstellen: async () => ({ kaufAktiv: false, ausstehend: true, widerrufen: false }) } });
        assert.equal(await v.kaufe(), ergebnis);
        await assert.rejects(() => v.wiederherstellen(), (e) => e.ausstehend === true);
        assert.equal(v.info().grund, 'kostenlos');
        assert.equal((await start(g, inst(NACH))).info().grund, 'kostenlos', 'auch nach Neustart');
    }
});

test('K2 App-Seite: Kauf-Ereignis schaltet frei; Abfrage ohne Verbindung hebt die Grenze nicht auf', async () => {
    let da = true;
    const g = geraet();
    const v = await start(g, inst(NACH), { store: { status: async () => { if (!da) throw new Error('offline'); return { ...inst(NACH), kaufAktiv: false }; } } });
    da = false;
    await v.wiederherstellen();
    assert.equal(v.info().grund, 'kostenlos', 'bleibt klar');
    await g.ereignis({ kaufAktiv: true, widerrufen: false });
    assert.equal(v.info().grund, 'kauf');
});

test('K1 Quelltext: ITEM_ALREADY_OWNED führt nur in die Abfrage, "gekauft" nur aus Zustand PURCHASED', () => {
    const java = fs.readFileSync('android/app/src/main/java/com/abowarner/pro/KaufPlugin.java', 'utf8');
    assert.equal((java.match(/BillingResponseCode\.ITEM_ALREADY_OWNED\) \{\s*pruefeVorhandenenKauf\(/g) || []).length, 2);
    assert.equal((java.match(/BillingResponseCode\.ITEM_ALREADY_OWNED/g) || []).length, 2);
    assert.equal((java.match(/gekauft = true;/g) || []).length, 1, 'eine einzige Stelle');
    assert.match(java, /PurchaseState\.PURCHASED\) \{\s*gekauft = true;/);
});

test('K6 Hilfe: Google-Sicherung und Mailadresse für Android, „Käufe wiederherstellen“ für das iPhone (5 Sprachen)', () => {
    for (const [l, t] of Object.entries(SPRACHEN)) {
        const punkte = t['hilfe.inhalt'].split('<details').find((x) => x.includes('{grenze}')).match(/<li>[^]*?<\/li>/g);
        assert.equal(punkte.length, 3, l);
        assert.ok(punkte[1].includes('iPhone') && punkte[1].includes(t['pro.wiederherstellen']), `${l} iPhone`);
        assert.ok(/Android/.test(punkte[2]) && /Google/.test(punkte[2]) && punkte[2].includes('kontakt@appvektor.com') && !punkte[2].includes(t['pro.wiederherstellen']), `${l} Android`);
        assert.ok(t['pro.kaufUngeprueft'].includes(t['pro.wiederherstellen']), `${l}: Knopfname stimmt`);
    }
});
