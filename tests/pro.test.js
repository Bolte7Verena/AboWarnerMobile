/**
 * pro.test.js | Kostenlos bis 3 Einträge, Pro (Einmalkauf), Bestandskäufer (ab 2.1.0).
 * Lauf: npm test
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    GRATIS_GRENZE, PRODUKT_ID, STICHTAG_GRENZE_IOS_MS, STICHTAG_GRENZE_ANDROID_MS, FRUEHESTES_ECHTES_KAUFDATUM_MS, LETZTER_BEZAHLTER_IOS_BUILD, PRO_DATEI, PRO_SPEICHER_KEY,
    darfAnlegen, hatAltdaten, deuteZustand, leererZustand, werteStoreAus, pruefeHerkunft, fuehreZusammen, berechnePro, erzeugeProVerwaltung
} from '../src/pro.js';
import { SPRACHEN } from '../src/i18n.js';

const VOR_STICHTAG = Date.UTC(2026, 11, 1);
const NACH_STICHTAG = Date.UTC(2027, 2, 1);

// ---------- Feste Werte ----------

test('Feste Werte: Grenze 3, Produkt pro_unbegrenzt, letzter bezahlter iOS-Build 5', () => {
    assert.equal(GRATIS_GRENZE, 3);
    assert.equal(PRODUKT_ID, 'pro_unbegrenzt');
    assert.equal(LETZTER_BEZAHLTER_IOS_BUILD, 5);
});

test('Stichtag iPhone: 10.01.2027 zählt in jeder Zeitzone noch mit, 11.01.2027 nicht mehr', () => {
    assert.equal(STICHTAG_GRENZE_IOS_MS, Date.UTC(2027, 0, 11, 12, 0, 0), 'Grenze 11.01.2027 12:00 UTC');
    // 10.01.2027 23:59 in Samoa (UTC-11) = 11.01.2027 10:59 UTC
    assert.ok(Date.UTC(2027, 0, 11, 10, 59) < STICHTAG_GRENZE_IOS_MS);
    // 10.01.2027 23:59 in Berlin
    assert.ok(Date.UTC(2027, 0, 10, 22, 59) < STICHTAG_GRENZE_IOS_MS);
    // 11.01.2027 14:00 in Berlin = 13:00 UTC
    assert.ok(Date.UTC(2027, 0, 11, 13, 0) >= STICHTAG_GRENZE_IOS_MS);
    // Früheste echte Kaufzeit iPhone: 01.01.2026
    assert.equal(FRUEHESTES_ECHTES_KAUFDATUM_MS, Date.UTC(2026, 0, 1));
});

// ---------- Grenze ----------

test('darfAnlegen: kostenlos 1., 2. und 3. Eintrag ja, 4. nein; Pro immer', () => {
    assert.equal(darfAnlegen(false, 0), true);
    assert.equal(darfAnlegen(false, 1), true);
    assert.equal(darfAnlegen(false, 2), true);
    assert.equal(darfAnlegen(false, 3), false);
    assert.equal(darfAnlegen(false, 50), false);
    assert.equal(darfAnlegen(true, 3), true);
    assert.equal(darfAnlegen(true, 500), true);
});

// ---------- Erster Start: Daten einer älteren Version ----------

test('hatAltdaten: Abo-Dateien und Einstellungen älterer Versionen zählen, Pro-Status selbst nicht', () => {
    assert.equal(hatAltdaten(['abos.json'], []), true);
    assert.equal(hatAltdaten(['abos-kopie.json'], []), true);
    assert.equal(hatAltdaten(['abos-beschaedigt-20261201.json'], []), true);
    assert.equal(hatAltdaten([], ['abo-warner:absender-daten']), true);
    assert.equal(hatAltdaten([], ['abo-warner:sprache']), true);
    assert.equal(hatAltdaten([], ['abo-warner:hauptwaehrung']), true);
    assert.equal(hatAltdaten([PRO_DATEI], [PRO_SPEICHER_KEY]), false);
    assert.equal(hatAltdaten([], []), false);
    assert.equal(hatAltdaten(['irgendwas.txt'], ['fremd:key']), false);
});

test('deuteZustand: kaputte oder fremde Inhalte werden verworfen', () => {
    assert.equal(deuteZustand(null), null);
    assert.equal(deuteZustand(''), null);
    assert.equal(deuteZustand('{kaputt'), null);
    assert.equal(deuteZustand('[]'), null);
    assert.equal(deuteZustand('{"version":2}'), null);
    const z = deuteZustand(JSON.stringify({ ...leererZustand(new Date(0)), bestand: 'ja', kauf: true }));
    assert.equal(z.bestand, false, 'nur echtes true zählt');
    assert.equal(z.kauf, true);
});

// ---------- Apple ----------

const iosBeleg = (umgebung, version, datum, extra = {}) => ({
    kaufAktiv: false, widerrufen: false, belegStatus: 'ok',
    beleg: { umgebung, urspruenglicheVersion: version, urspruenglichesKaufdatum: datum }, ...extra
});

test('Apple: Kaufbeleg vor dem Stichtag oder bezahlter Build -> Bestandskäufer', () => {
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '6', VOR_STICHTAG)).bestandGrund, 'beleg');
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '5', NACH_STICHTAG)).bestandGrund, 'beleg');
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '1', NACH_STICHTAG)).bestandGrund, 'beleg');
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '6', NACH_STICHTAG)).bestandGrund, null);
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '12', NACH_STICHTAG)).bestandGrund, null);
});

test('Apple: Testumgebung (TestFlight, App-Prüfung) zählt nie als Bestandskäufer', () => {
    // Apple liefert dort immer "1.0" und ein Platzhalter-Datum (2013).
    for (const umgebung of ['Sandbox', 'Xcode']) {
        const a = werteStoreAus('ios', iosBeleg(umgebung, '1.0', Date.UTC(2013, 7, 1)));
        assert.equal(a.bestandGrund, null, umgebung);
        assert.equal(a.belegKlar, true, `${umgebung}: Prüfer sehen die kostenlose Version`);
    }
});

test('Apple: ohne gültigen Kaufbeleg ist der Stand unklar (iOS 15, Fehler, ungeprüft)', () => {
    for (const belegStatus of ['nichtVerfuegbar', 'fehler', 'ungeprueft']) {
        const a = werteStoreAus('ios', { kaufAktiv: false, widerrufen: false, belegStatus });
        assert.equal(a.belegKlar, false, belegStatus);
        assert.equal(a.bestandGrund, null);
    }
});

test('Apple: unsinnige Werte im Beleg machen niemanden zum Bestandskäufer', () => {
    assert.equal(werteStoreAus('ios', iosBeleg('Production', 'abc', NACH_STICHTAG)).bestandGrund, null);
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '', 0)).bestandGrund, null);
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '6', -5)).bestandGrund, null);
});

// ---------- Google ----------

test('Google: beim Update zählt nur eine Spur einer älteren Version, nie das Datum allein; werteStoreAus entscheidet darüber nicht', () => {
    const grund = (ersteInstallation, x = { vorherBenutzt: true }) => pruefeHerkunft({ ersteInstallation, letzteAktualisierung: Date.UTC(2027, 2, 5), ...x });
    assert.deepEqual(grund(VOR_STICHTAG), { klar: true, grund: 'frueher' });
    assert.deepEqual(grund(VOR_STICHTAG, { altdaten: true, vorherBenutzt: true }), { klar: true, grund: 'daten' });
    assert.deepEqual(grund(VOR_STICHTAG, {}), { klar: true, grund: null }, 'Datum allein');
    assert.deepEqual(grund(NACH_STICHTAG), { klar: true, grund: null });
    assert.deepEqual(grund(0), { klar: false, grund: null }, 'keine Zeiten: nicht entschieden');
    assert.equal(werteStoreAus('android', { kaufAktiv: false, ersteInstallation: VOR_STICHTAG, letzteAktualisierung: NACH_STICHTAG }).bestandGrund, null);
});

test('Google: Play Store antwortet nicht (kaufAktiv null) -> unklar', () => {
    const a = werteStoreAus('android', { kaufAktiv: null, ersteInstallation: NACH_STICHTAG });
    const { klar } = fuehreZusammen(leererZustand(), a, 'android');
    assert.equal(klar, false);
});

// ---------- Entscheidung ----------

test('berechnePro: Browser, Bestand, Kauf = Pro; unklar nur auf dem iPhone; klar ohne alles = kostenlos', () => {
    const leer = leererZustand();
    assert.deepEqual(berechnePro('web', leer, true), { pro: true, grund: 'web' });
    assert.deepEqual(berechnePro('ios', { ...leer, bestand: true }, true), { pro: true, grund: 'bestand' });
    assert.deepEqual(berechnePro('android', { ...leer, kauf: true }, true), { pro: true, grund: 'kauf' });
    assert.deepEqual(berechnePro('ios', leer, false), { pro: true, grund: 'unklar' });
    assert.deepEqual(berechnePro('android', leer, false), { pro: false, grund: 'unklar' });
    assert.deepEqual(berechnePro('android', leer, true), { pro: false, grund: 'kostenlos' });
});

test('Rückerstattung Apple: nur ein gemeldeter Widerruf entzieht den Kauf', () => {
    const gekauft = { ...leererZustand(), kauf: true };
    const ohneKauf = werteStoreAus('ios', { ...iosBeleg('Production', '9', NACH_STICHTAG), kaufAktiv: false, widerrufen: false });
    assert.equal(fuehreZusammen(gekauft, ohneKauf, 'ios').zustand.kauf, true, 'kein Kauf in der Liste ist kein Widerruf');
    const widerruf = werteStoreAus('ios', { ...iosBeleg('Production', '9', NACH_STICHTAG), kaufAktiv: false, widerrufen: true });
    assert.equal(fuehreZusammen(gekauft, widerruf, 'ios').zustand.kauf, false);
});

test('Google: eine einzelne leere oder fehlende Antwort nimmt einen Kauf nicht weg (F3; Erstattung siehe fix2-221.test.js)', () => {
    let z = { ...leererZustand(), kauf: true };
    const leer = werteStoreAus('android', { kaufAktiv: false, ersteInstallation: NACH_STICHTAG });
    for (let i = 0; i < 10; i++) z = fuehreZusammen(z, leer).zustand;
    assert.equal(z.kauf, true, 'anderes Konto / erstattet: Google meldet es nicht ausdrücklich');
    assert.equal('leereAntworten' in z, false, 'kein Zähler mehr');
    // Unbekannt (Store nicht erreichbar) ebenso
    let y = { ...leererZustand(), kauf: true };
    for (let i = 0; i < 5; i++) y = fuehreZusammen(y, werteStoreAus('android', { kaufAktiv: null, ersteInstallation: NACH_STICHTAG })).zustand;
    assert.equal(y.kauf, true);
    // Alter Zähler aus der ersten 2.1.0-Fassung wird ignoriert und entfernt
    const alt = deuteZustand(JSON.stringify({ ...leererZustand(), kauf: true, leereAntworten: 1 }));
    const danach = fuehreZusammen(alt, leer).zustand;
    assert.equal(danach.kauf, true);
    assert.equal('leereAntworten' in danach, false);
});

test('Bestand bleibt dauerhaft, egal was der Store später meldet', () => {
    let z = { ...leererZustand(), bestand: true, grund: 'daten' };
    z = fuehreZusammen(z, werteStoreAus('ios', { ...iosBeleg('Production', '9', NACH_STICHTAG), widerrufen: true }), 'ios').zustand;
    z = fuehreZusammen(z, werteStoreAus('android', { kaufAktiv: false, ersteInstallation: NACH_STICHTAG }), 'android').zustand;
    assert.equal(z.bestand, true);
    assert.equal(berechnePro('ios', z, true).pro, true);
});

// ---------- Laufzeit mit nachgebauten Dateien, Speicher und Store ----------

function geraet({ dateien = {}, lokal = {} } = {}) {
    return {
        dateien: {
            daten: { ...dateien },
            async lies(name) { return Object.hasOwn(this.daten, name) ? this.daten[name] : null; },
            async schreibe(name, text) { this.daten[name] = text; },
            async liste() { return Object.keys(this.daten); }
        },
        lokal: {
            daten: { ...lokal },
            lies(key) { return Object.hasOwn(this.daten, key) ? this.daten[key] : null; },
            schreibe(key, wert) { this.daten[key] = String(wert); },
            schluessel() { return Object.keys(this.daten); }
        }
    };
}

function fakeStore(statusAntwort, extra = {}) {
    const store = {
        aufrufe: [],
        callback: null,
        status: async () => (typeof statusAntwort === 'function' ? statusAntwort() : statusAntwort),
        produkt: async () => ({ preis: '4,99 €' }),
        kaufe: async () => ({ ergebnis: 'gekauft' }),
        wiederherstellen: async () => ({ kaufAktiv: false, widerrufen: false }),
        beiAenderung(cb) { this.callback = cb; },
        ...extra
    };
    return store;
}

const neuIos = () => iosBeleg('Production', '7', NACH_STICHTAG);
// Frische Installation: Android setzt beide Zeiten gleich. Update: die zweite ist neuer.
const neuAndroid = () => ({ kaufAktiv: false, ersteInstallation: NACH_STICHTAG, letzteAktualisierung: NACH_STICHTAG });
// Update einer Version vor 2.1.0, die schon einmal offen war (Spur hält das Kauf-Plugin fest).
const updateAndroid = (ersteInstallation) => ({ kaufAktiv: false, ersteInstallation, letzteAktualisierung: Date.UTC(2027, 2, 5), vorherBenutzt: true });

async function starte(plattform, g, store, optionen = {}) {
    const v = erzeugeProVerwaltung({ plattform, dateien: g.dateien, lokal: g.lokal, store, zeitlimitMs: 50, ...optionen });
    await v.starte();
    await v.warteAufPruefung(500);
    return v;
}

test('Update von 2.0.x mit Abos: sofort Pro (auch offline), Danke-Hinweis fällig, Stand gespeichert', async () => {
    const g = geraet({ dateien: { 'abos.json': '[{"id":"a"}]' } });
    const offline = fakeStore(() => new Promise(() => {})); // antwortet nie
    const v = await starte('ios', g, offline);
    const info = v.info();
    assert.equal(info.pro, true);
    assert.equal(info.grund, 'bestand');
    assert.equal(info.dankFaellig, true);
    assert.equal(JSON.parse(g.dateien.daten[PRO_DATEI]).grund, 'daten');
    assert.equal(JSON.parse(g.lokal.daten[PRO_SPEICHER_KEY]).bestand, true);
});

test('Update von 2.0.x nur mit Einstellungen (keine Abos): ebenfalls Pro', async () => {
    const g = geraet({ lokal: { 'abo-warner:sprache': 'en' } });
    const v = await starte('android', g, fakeStore(updateAndroid(VOR_STICHTAG)));
    assert.equal(v.info().grund, 'bestand');
});

test('Neuer Nutzer (iPhone, nach dem Stichtag): kostenlos, auch nach dem Anlegen von Abos und Neustart', async () => {
    const g = geraet();
    const v = await starte('ios', g, fakeStore(neuIos()));
    assert.deepEqual([v.info().pro, v.info().grund, v.info().geprueft], [false, 'kostenlos', true]);
    // Er legt Abos an und startet neu: Das darf ihn nicht zum Bestandskäufer machen.
    g.dateien.daten['abos.json'] = '[{"id":"a"},{"id":"b"},{"id":"c"}]';
    g.lokal.daten['abo-warner:sprache'] = 'de';
    const v2 = await starte('ios', g, fakeStore(neuIos()));
    assert.equal(v2.info().grund, 'kostenlos');
});

test('Neuer Nutzer Android nach dem Stichtag: kostenlos', async () => {
    const v = await starte('android', geraet(), fakeStore(neuAndroid()));
    assert.equal(v.info().grund, 'kostenlos');
});

test('Android: vor dem Stichtag installiert und benutzt, jetzt Update, ohne Daten -> Pro, aber kein Danke (K6)', async () => {
    const v = await starte('android', geraet(), fakeStore(updateAndroid(VOR_STICHTAG)));
    assert.equal(v.info().grund, 'bestand');
    assert.equal(v.info().dankFaellig, false, 'Installationsdatum zeigt nicht sicher einen Kauf vor der Umstellung');
});

test('Apple-Prüfer / TestFlight (Sandbox): frische Installation ist kostenlos und sieht den Kauf', async () => {
    const v = await starte('ios', geraet(), fakeStore(iosBeleg('Sandbox', '1.0', Date.UTC(2013, 7, 1))));
    assert.equal(v.info().grund, 'kostenlos');
});

test('Store antwortet nicht oder wirft: iPhone wie Pro, Android Grenze 3 (Entscheidung 24.12.2026)', async () => {
    const nie = await starte('ios', geraet(), fakeStore(() => new Promise(() => {})));
    assert.deepEqual([nie.info().pro, nie.info().grund], [true, 'unklar']);
    const fehler = await starte('android', geraet(), fakeStore(() => { throw new Error('offline'); }));
    assert.deepEqual([fehler.info().pro, fehler.info().grund], [false, 'unklar']);
});

test('iOS 15 (kein Kaufbeleg): Pro', async () => {
    const v = await starte('ios', geraet(), fakeStore({ kaufAktiv: false, widerrufen: false, belegStatus: 'nichtVerfuegbar' }));
    assert.deepEqual([v.info().pro, v.info().grund], [true, 'unklar']);
});

test('Offline gestartet, später erreichbar: Bestandskäufer wird nachträglich erkannt', async () => {
    let online = false;
    const store = fakeStore(() => (online ? iosBeleg('Production', '4', VOR_STICHTAG) : Promise.reject(new Error('offline'))));
    const v = await starte('ios', geraet(), store);
    assert.equal(v.info().grund, 'unklar');
    online = true;
    await v.pruefeErneut();
    assert.equal(v.info().grund, 'bestand');
});

test('Kauf: gekauft -> Pro und gespeichert; abgebrochen/ausstehend bleibt kostenlos; Fehler -> "fehler"', async () => {
    const g = geraet();
    const v = await starte('android', g, fakeStore(neuAndroid()));
    assert.equal(await v.kaufe(), 'gekauft');
    assert.equal(v.info().grund, 'kauf');
    assert.equal(JSON.parse(g.dateien.daten[PRO_DATEI]).kauf, true);

    for (const ergebnis of ['abgebrochen', 'ausstehend']) {
        const w = await starte('android', geraet(), fakeStore(neuAndroid(), { kaufe: async () => ({ ergebnis }) }));
        assert.equal(await w.kaufe(), ergebnis);
        assert.equal(w.info().grund, 'kostenlos');
    }
    const kaputt = await starte('ios', geraet(), fakeStore(neuIos(), { kaufe: async () => { throw new Error('x'); } }));
    assert.equal(await kaputt.kaufe(), 'fehler');
    const unbekannt = await starte('ios', geraet(), fakeStore(neuIos(), { kaufe: async () => ({ ergebnis: 'komisch' }) }));
    assert.equal(await unbekannt.kaufe(), 'fehler');
});

test('Kauf bleibt nach Neustart offline erhalten', async () => {
    const g = geraet();
    const v = await starte('ios', g, fakeStore(neuIos()));
    await v.kaufe();
    const offline = await starte('ios', g, fakeStore(() => Promise.reject(new Error('offline'))));
    assert.deepEqual([offline.info().pro, offline.info().grund], [true, 'kauf']);
});

test('Wiederherstellen: gefunden -> Pro; nicht gefunden -> false; Store nicht erreichbar -> Fehler', async () => {
    const gefunden = await starte('ios', geraet(), fakeStore(neuIos(), { wiederherstellen: async () => ({ kaufAktiv: true, widerrufen: false }) }));
    assert.equal(await gefunden.wiederherstellen(), true);
    assert.equal(gefunden.info().grund, 'kauf');

    const nichts = await starte('android', geraet(), fakeStore(neuAndroid()));
    assert.equal(await nichts.wiederherstellen(), false);
    assert.equal(nichts.info().grund, 'kostenlos');

    const offline = await starte('ios', geraet(), fakeStore(neuIos(), { wiederherstellen: async () => { throw new Error('offline'); } }));
    await assert.rejects(() => offline.wiederherstellen());
});

test('Wiederherstellen auf neuem iPhone: Kaufbeleg der App macht zum Bestandskäufer', async () => {
    let antwort = Promise.reject(new Error('offline'));
    antwort.catch(() => {});
    const store = fakeStore(() => antwort);
    const v = await starte('ios', geraet(), store);
    antwort = iosBeleg('Production', '3', VOR_STICHTAG);
    assert.equal(await v.wiederherstellen(), true);
    assert.equal(v.info().grund, 'bestand');
});

test('Kauf-Ereignis von außen (Familie gibt frei, Apple erstattet)', async () => {
    const store = fakeStore(neuIos());
    const v = await starte('ios', geraet(), store);
    const meldungen = [];
    v.beobachte((info) => meldungen.push(info.grund));
    await store.callback({ kaufAktiv: true, widerrufen: false });
    assert.equal(v.info().grund, 'kauf');
    await store.callback({ kaufAktiv: false, widerrufen: true });
    assert.equal(v.info().grund, 'kostenlos', 'der Stand bleibt klar, nur der Kauf ist weg');
    assert.deepEqual(meldungen, ['kauf', 'kostenlos']);
});

test('Danke-Hinweis nur einmal', async () => {
    const g = geraet({ dateien: { 'abos.json': '[]' } });
    const v = await starte('android', g, fakeStore({ ...updateAndroid(VOR_STICHTAG), altdaten: true }));
    assert.equal(v.info().dankFaellig, true);
    await v.merkeDankGezeigt();
    const v2 = await starte('android', g, fakeStore(neuAndroid()));
    assert.equal(v2.info().dankFaellig, false);
    assert.equal(v2.info().grund, 'bestand');
});

test('Gespeicherter Stand: kaputte Datei -> Kopie im lokalen Speicher gilt', async () => {
    const g = geraet();
    const v = await starte('ios', g, fakeStore(neuIos()));
    await v.kaufe();
    g.dateien.daten[PRO_DATEI] = '{kaputt';
    const v2 = await starte('ios', g, fakeStore(() => Promise.reject(new Error('offline'))));
    assert.equal(v2.info().grund, 'kauf');
});

test('Speichern schlägt fehl: kein Absturz, Pro-Stand gilt trotzdem für diese Sitzung', async () => {
    const g = geraet({ dateien: { 'abos.json': '[]' } });
    g.dateien.schreibe = async () => { throw new Error('voll'); };
    g.lokal.schreibe = () => { throw new Error('voll'); };
    const v = await starte('ios', g, fakeStore(neuIos()));
    assert.equal(v.info().grund, 'bestand');
});

test('Preis kommt nur aus dem Store', async () => {
    const v = await starte('ios', geraet(), fakeStore(neuIos(), { produkt: async () => ({ preis: '5,49 €' }) }));
    assert.equal(await v.preis(), '5,49 €');
    const leer = await starte('ios', geraet(), fakeStore(neuIos(), { produkt: async () => ({ preis: '' }) }));
    await assert.rejects(() => leer.preis());
    const web = erzeugeProVerwaltung({ plattform: 'web', dateien: geraet().dateien, lokal: geraet().lokal });
    await web.starte();
    assert.equal(web.info().grund, 'web');
    const webAlt = erzeugeProVerwaltung({ plattform: 'web', ...geraet({ lokal: { 'abo-warner:sprache': 'de' } }) });
    await webAlt.starte();
    assert.equal(webAlt.info().dankFaellig, false, 'kein Danke-Hinweis im Browser');
    await assert.rejects(() => web.preis());
});

// ---------- Texte und Projektdateien ----------

const PRO_SCHLUESSEL = Object.keys(SPRACHEN.de).filter((k) => k.startsWith('pro.'));

test('Texte: alle Pro-Texte in allen 5 Sprachen, Preis nur als Platzhalter', () => {
    assert.ok(PRO_SCHLUESSEL.length >= 25);
    for (const [code, texte] of Object.entries(SPRACHEN)) {
        for (const k of PRO_SCHLUESSEL) assert.ok(typeof texte[k] === 'string' && texte[k].trim(), `${code} ${k}`);
        assert.ok(texte['pro.kaufen'].includes('{preis}'), code);
        assert.ok(texte['pro.text'].includes('{grenze}'), code);
        assert.ok(texte['pro.statusKostenlos'].includes('{grenze}') && texte['pro.statusKostenlos'].includes('{anzahl}'), code);
        // Ab 2.2.0: Hilfe als Fragenliste (<details>), Pro-Frage = die mit {grenze}.
        const proHilfe = texte['hilfe.inhalt'].split('<details').find((frage) => frage.includes('{grenze}'));
        assert.ok(proHilfe.includes('{grenze}'), `${code}: Hilfe nimmt die Grenze aus dem Code (K5)`);
        assert.ok(!/\b3\b/.test(proHilfe), `${code}: keine feste 3 mehr in der Hilfe`);
        assert.ok(/App Store/.test(texte['datenschutz.inhalt']) && /Google Play/.test(texte['datenschutz.inhalt']), `${code}: Datenschutz nennt den Kauf`);
    }
});

test('Kauf-Knopf heißt in Deutsch "Unbegrenzt freischalten – [Preis]"', () => {
    assert.equal(SPRACHEN.de['pro.kaufen'], 'Unbegrenzt freischalten – {preis}');
});

test('Kein fester Preis im App-Code', () => {
    const dateien = fs.readdirSync('src').filter((n) => n.endsWith('.js')).map((n) => `src/${n}`)
        .concat(fs.readdirSync('src/i18n').map((n) => `src/i18n/${n}`), ['src/index.html']);
    for (const datei of dateien) {
        assert.ok(!/(^|[^0-9])4[,.]99/.test(fs.readFileSync(datei, 'utf8')), datei);
    }
});

test('Projektdateien: package.json 2.1.0, Android 2.2.1 mit versionCode Store 13, iOS 2.1.0 Build 7, Produkt-ID in beiden Plugins', () => {
    assert.equal(JSON.parse(fs.readFileSync('package.json', 'utf8')).version, '2.1.0');
    const gradle = fs.readFileSync('android/app/build.gradle', 'utf8');
    assert.match(gradle, /def storeVersionCode = 13\b/);
    assert.match(gradle, /versionCode kaufTest \? storeVersionCode - 1 : storeVersionCode/);
    assert.match(gradle, /versionName kaufTest \? "2\.2\.1-kauftest" : "2\.2\.1"/);
    assert.match(gradle, /com\.android\.billingclient:billing:/);
    const pbx = fs.readFileSync('ios/App/App.xcodeproj/project.pbxproj', 'utf8');
    assert.equal((pbx.match(/MARKETING_VERSION = 2\.1\.0;/g) || []).length, 2);
    assert.equal((pbx.match(/CURRENT_PROJECT_VERSION = 7;/g) || []).length, 2);
    assert.match(pbx, /CAFE00012F00000000000001 \/\* KaufPlugin\.swift in Sources \*\/ = \{isa = PBXBuildFile; fileRef = CAFE00012F00000000000002 /);
    assert.match(pbx, /CAFE00012F00000000000002 \/\* KaufPlugin\.swift \*\/ = \{isa = PBXFileReference; [^\n]*path = KaufPlugin\.swift;/);
    assert.match(pbx, /\t\t\t\tCAFE00012F00000000000002 \/\* KaufPlugin\.swift \*\/,/, 'in der Gruppe App');
    assert.match(pbx, /\t\t\t\tCAFE00012F00000000000001 \/\* KaufPlugin\.swift in Sources \*\/,/, 'in den Quellen');
    // Jede Objekt-ID nur einmal definiert
    const ids = [...pbx.matchAll(/^\t\t([0-9A-F]{24}) \/\*[^*]*\*\/ = \{/gm)].map((m) => m[1]);
    assert.ok(ids.length > 30, 'IDs gefunden');
    assert.equal(new Set(ids).size, ids.length, 'doppelte Objekt-ID im Xcode-Projekt');
    assert.match(fs.readFileSync('ios/App/App/KaufPlugin.swift', 'utf8'), /"pro_unbegrenzt"/);
    assert.match(fs.readFileSync('android/app/src/main/java/com/abowarner/pro/KaufPlugin.java', 'utf8'), /"pro_unbegrenzt"/);
    assert.match(fs.readFileSync('ios/App/App/SceneDelegate.swift', 'utf8'), /registerPluginInstance\(KaufPlugin\(\)\)/);
    assert.match(fs.readFileSync('android/app/src/main/java/com/abowarner/pro/MainActivity.java', 'utf8'), /registerPlugin\(KaufPlugin\.class\)/);
});

test('Android: Internet-Berechtigung wird im Manifest entfernt', () => {
    const manifest = fs.readFileSync('android/app/src/main/AndroidManifest.xml', 'utf8');
    assert.match(manifest, /<uses-permission android:name="android\.permission\.INTERNET" tools:node="remove" \/>/);
    assert.match(manifest, /xmlns:tools="http:\/\/schemas\.android\.com\/tools"/);
});


// ---------- Neu 22.12.2026: Stichtag 10.01.2027, Schutz für Apples App-Prüfung ----------

test('Apple: Umgebung "Production", Build "1.0", Datum 01.08.2013 (Testwerte) -> kostenlos, Stand klar', () => {
    const a = werteStoreAus('ios', iosBeleg('Production', '1.0', 1375340400000));
    assert.equal(a.bestandGrund, null, 'zu früh: auch Build 1 zählt nicht');
    assert.equal(a.belegKlar, true, 'klar -> kostenlos, Prüfer sieht den Kauf');
});

test('Apple: Production, Build 3, gekauft 15.12.2026 -> Pro (Bestand)', () => {
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '3', Date.UTC(2026, 11, 15))).bestandGrund, 'beleg');
});

test('Apple: unbekannter Umgebungstext, echtes Datum -> Pro (im Zweifel für den Käufer)', () => {
    for (const umgebung of ['production', 'PRODUCTION', 'Unbekannt', '', undefined, null]) {
        assert.equal(werteStoreAus('ios', iosBeleg(umgebung, '9', Date.UTC(2026, 11, 15))).bestandGrund, 'beleg', String(umgebung));
    }
    // Sandbox/Xcode in jeder Schreibweise zählen nie, auch mit echtem Datum
    for (const umgebung of ['Sandbox', 'sandbox', ' Xcode ', 'XCODE']) {
        assert.equal(werteStoreAus('ios', iosBeleg(umgebung, '3', Date.UTC(2026, 11, 15))).bestandGrund, null, umgebung);
    }
});

test('Apple: Kaufdatum fehlt oder unlesbar -> Buildnummer entscheidet', () => {
    for (const datum of [undefined, null, '', 'abc', NaN, 0, -5]) {
        assert.equal(werteStoreAus('ios', iosBeleg('Production', '4', datum)).bestandGrund, 'beleg', `Build 4, Datum ${datum}`);
        assert.equal(werteStoreAus('ios', iosBeleg('Production', '6', datum)).bestandGrund, null, `Build 6, Datum ${datum}`);
    }
});

test('Apple: Als bezahlter Build zählt nur eine reine ganze Zahl, nie ein Wert mit Punkt (Runde 3, K2)', () => {
    const NACH = Date.UTC(2027, 0, 20, 12, 0, 0);   // nach der Stichtag-Grenze
    const GEKAUFT = Date.UTC(2026, 11, 15, 12, 0, 0); // 15.12.2026
    // Vorgaben aus dem Auftrag
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '2.1.0', NACH)).bestandGrund, null, '"2.1.0" nach dem Stichtag = kostenlos');
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '2.0.1', GEKAUFT)).bestandGrund, 'beleg', '"2.0.1" gekauft 15.12.2026 = Pro (über das Datum)');
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '3', NACH)).bestandGrund, 'beleg', '"3" nach dem Stichtag = Pro');
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '6', NACH)).bestandGrund, null, '"6" nach dem Stichtag = kostenlos');
    // Weitere Werte mit Punkt nach dem Stichtag: nie bezahlter Build
    for (const version of ['1.0', '2.0.1', '5.0', '1.', '.5', '3.1']) {
        assert.equal(werteStoreAus('ios', iosBeleg('Production', version, NACH)).bestandGrund, null, `"${version}" nach dem Stichtag`);
    }
    // Reine ganze Zahlen 1 bis 5 (auch mit Leerzeichen) zählen
    for (const version of ['1', '2', '4', '5', ' 5 ']) {
        assert.equal(werteStoreAus('ios', iosBeleg('Production', version, NACH)).bestandGrund, 'beleg', `"${version}" nach dem Stichtag`);
    }
    // Ohne lesbares Datum: "1.0" (Apples Testwert) ist kein bezahlter Build mehr, "4" schon
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '1.0', undefined)).bestandGrund, null, '"1.0" ohne Datum');
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '2.1.0', null)).bestandGrund, null, '"2.1.0" ohne Datum');
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '4', null)).bestandGrund, 'beleg', '"4" ohne Datum');
    // Kaufdatum vor dem Stichtag: bisherige Käufer weiter Pro, egal was als Version kommt
    for (const version of ['2.0.1', '2.1.0', '1.0', '6', '', undefined]) {
        assert.equal(werteStoreAus('ios', iosBeleg('Production', version, GEKAUFT)).bestandGrund, 'beleg', `"${version}" gekauft 15.12.2026`);
    }
});

test('Apple: neuer Nutzer mit Version "2.1.0" nach dem Stichtag: ganzer Ablauf kostenlos', async () => {
    const v = await starte('ios', geraet(), fakeStore(iosBeleg('Production', '2.1.0', Date.UTC(2027, 0, 20, 12, 0, 0))));
    assert.equal(v.info().pro, false);
    assert.equal(v.info().grund, 'kostenlos');
});

test('Apple: Kaufdatum genau 01.01.2026 00:00 UTC zählt nicht, eine Millisekunde später schon', () => {
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '9', FRUEHESTES_ECHTES_KAUFDATUM_MS)).bestandGrund, null);
    assert.equal(werteStoreAus('ios', iosBeleg('Production', '9', FRUEHESTES_ECHTES_KAUFDATUM_MS + 1)).bestandGrund, 'beleg');
});

test('Stichtag iPhone: gekauft am 10.01.2027 -> Pro, am 12.01.2027 -> kostenlos', async () => {
    // 10.01.2027 23:59 in Samoa (UTC-11), Berlin mittags und 00:01 in Kiritimati (UTC+14)
    for (const datum of [Date.UTC(2027, 0, 11, 10, 59), Date.UTC(2027, 0, 10, 11, 0), Date.UTC(2027, 0, 9, 10, 1)]) {
        const v = await starte('ios', geraet(), fakeStore(iosBeleg('Production', '6', datum)));
        assert.deepEqual([v.info().pro, v.info().grund], [true, 'bestand'], new Date(datum).toISOString());
    }
    for (const datum of [Date.UTC(2027, 0, 12, 0, 0), Date.UTC(2027, 0, 12, 23, 0)]) {
        const v = await starte('ios', geraet(), fakeStore(iosBeleg('Production', '6', datum)));
        assert.deepEqual([v.info().pro, v.info().grund], [false, 'kostenlos'], new Date(datum).toISOString());
    }
});

// ---------- Neu 23.12.2026: Android-Stichtag vorgezogen auf 26.12.2026 (Entscheidung Jens) ----------

test('Stichtag Android: Spur zählt nur bei Installation bis 26.12.2026 (in jeder Zeitzone), ab 27.12.2026 nicht mehr', () => {
    const grund = (ersteInstallation) => pruefeHerkunft({ ersteInstallation, letzteAktualisierung: Date.UTC(2027, 2, 5), vorherBenutzt: true }).grund;
    assert.equal(STICHTAG_GRENZE_ANDROID_MS, Date.UTC(2026, 11, 27, 12, 0, 0), 'Grenze 27.12.2026 12:00 UTC');
    assert.equal(grund(Date.UTC(2026, 11, 27, 11, 59)), 'frueher', '26.12. 23:59 UTC-12');
    assert.equal(grund(Date.UTC(2026, 11, 27, 12, 0)), null, '27.12. 00:00 UTC-12');
    assert.equal(grund(Date.UTC(2026, 11, 26, 9, 59)), 'frueher', '26.12. 23:59 UTC+14');
    assert.equal(grund(Date.UTC(2026, 11, 26, 10, 0)), 'frueher', '27.12. 00:00 UTC+14 (zählt noch: Grenze ist die späteste Zeitzone)');
    assert.equal(grund(Date.UTC(2026, 11, 26, 22, 59)), 'frueher', '26.12. 23:59 Berlin');
    // Der iPhone-Stichtag gilt für Android nicht mehr
    assert.equal(grund(Date.UTC(2027, 0, 5, 12, 0)), null, '05.01.2027');
    assert.ok(STICHTAG_GRENZE_ANDROID_MS < STICHTAG_GRENZE_IOS_MS);
});

test('Stichtag Android, Update: installiert am 26.12.2026 -> Pro, am 28.12.2026 -> kostenlos', async () => {
    for (const datum of [Date.UTC(2026, 11, 26, 0, 0), Date.UTC(2026, 11, 26, 11, 0), Date.UTC(2026, 11, 27, 11, 59)]) {
        const v = await starte('android', geraet(), fakeStore(updateAndroid(datum)));
        assert.deepEqual([v.info().pro, v.info().grund], [true, 'bestand'], new Date(datum).toISOString());
    }
    for (const datum of [Date.UTC(2026, 11, 28, 0, 0), Date.UTC(2026, 11, 28, 23, 0), Date.UTC(2027, 0, 5, 12, 0)]) {
        const v = await starte('android', geraet(), fakeStore(updateAndroid(datum)));
        assert.deepEqual([v.info().pro, v.info().grund], [false, 'kostenlos'], new Date(datum).toISOString());
    }
});

test('Stichtag Android: am 05.01.2027 mit schon gespeichertem Bestand (Update von 2.1.0) -> bleibt Pro', async () => {
    // 2.1.0 hat den Bestand mit dem alten Stichtag erkannt und gespeichert (z.B. Installation am 02.01.2027).
    const gespeichert = JSON.stringify({ version: 1, bestand: true, grund: 'installation', kauf: false, dankGezeigt: false, angelegtAm: '2027-01-02T10:00:00.000Z' });
    const g = geraet({ dateien: { 'pro-status.json': gespeichert }, lokal: { 'abo-warner:pro-status': gespeichert } });
    const v = await starte('android', g, fakeStore({ kaufAktiv: false, ersteInstallation: Date.UTC(2027, 0, 5, 12, 0) }));
    assert.deepEqual([v.info().pro, v.info().grund], [true, 'bestand']);
    assert.equal(JSON.parse(g.dateien.daten['pro-status.json']).bestand, true, 'Bestand bleibt gespeichert');
    // Auch nur aus der Kopie im lokalen Speicher
    const g2 = geraet({ lokal: { 'abo-warner:pro-status': gespeichert } });
    const v2 = await starte('android', g2, fakeStore({ kaufAktiv: false, ersteInstallation: Date.UTC(2027, 0, 5, 12, 0) }));
    assert.deepEqual([v2.info().pro, v2.info().grund], [true, 'bestand']);
});

test('Stichtag iPhone bleibt 10.01.2027: gekauft am 05.01.2027 -> Pro, am 12.01.2027 -> kostenlos', async () => {
    const pro = await starte('ios', geraet(), fakeStore(iosBeleg('Production', '6', Date.UTC(2027, 0, 5, 12, 0))));
    assert.deepEqual([pro.info().pro, pro.info().grund], [true, 'bestand']);
    const frei = await starte('ios', geraet(), fakeStore(iosBeleg('Production', '6', Date.UTC(2027, 0, 12, 12, 0))));
    assert.deepEqual([frei.info().pro, frei.info().grund], [false, 'kostenlos']);
});

test('Apple-Prüfer mit Testwerten unter "Production": ganzer Ablauf kostenlos, 4. Eintrag gesperrt', async () => {
    const v = await starte('ios', geraet(), fakeStore(iosBeleg('Production', '1.0', 1375340400000)));
    assert.deepEqual([v.info().pro, v.info().grund], [false, 'kostenlos']);
    assert.equal(darfAnlegen(v.info().pro, 3), false);
});
