/**
 * pro-pruefung.test.js | Unabhängige Prüfung von Kostenlos / Pro (2.1.0).
 *
 * Teil 1: die 21 Fälle aus der Prüfung vom 21.12.2026 (PRUEFBERICHT-2.1.0.md),
 *         mit dem Verhalten NACH den Korrekturen (F3: A5/A6 behalten Pro).
 * Teil 2: neue Fälle für die Korrekturen F1-F4 und K1, K2, K3, K5, K6
 *         (PRUEFBERICHT-2.1.0-FIX.md).
 * Lauf: npm test
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { erzeugeProVerwaltung, werteStoreAus, pruefeHerkunft, GRATIS_GRENZE } from '../src/pro.js';
import { SPRACHEN, t, setzeSprache } from '../src/i18n.js';

const VOR = Date.UTC(2026, 5, 1);
const NACH = Date.UTC(2027, 2, 1);
const nie = () => new Promise(() => {});

function geraet(dateien = {}, lokal = {}) {
    const files = { ...dateien };
    const ls = { ...lokal };
    return {
        files,
        ls,
        dateien: {
            lies: async (n) => (Object.hasOwn(files, n) ? files[n] : null),
            schreibe: async (n, text) => { files[n] = text; },
            liste: async () => Object.keys(files)
        },
        lokal: {
            lies: (k) => (Object.hasOwn(ls, k) ? ls[k] : null),
            schreibe: (k, v) => { ls[k] = String(v); },
            schluessel: () => Object.keys(ls)
        }
    };
}

function verwaltung(plattform, g, store) {
    return erzeugeProVerwaltung({ plattform, dateien: g.dateien, lokal: g.lokal, store, zeitlimitMs: 50 });
}

async function lauf(plattform, g, store) {
    const v = verwaltung(plattform, g, store);
    await v.starte();
    await v.warteAufPruefung(500);
    return v;
}

// Ab 2.2.1: ohne weitere Angabe eine frische Installation (beide Zeiten gleich, so setzt Android sie).
const android = (kaufAktiv, ersteInstallation, extra = {}) => ({ status: async () => ({ kaufAktiv, ersteInstallation, letzteAktualisierung: ersteInstallation, ...extra }) });
const UPDATE = { letzteAktualisierung: Date.UTC(2027, 2, 5) };
const GEKAUFT = Date.UTC(2026, 11, 10); // 2.0.x gekauft
// Spuren einer Version vor 2.1.0, wie das Kauf-Plugin sie vor dem ersten Start ab 2.2.1 festhält.
const MIT_DATEN = { ...UPDATE, altdaten: true, vorherBenutzt: true };
const BENUTZT = { ...UPDATE, vorherBenutzt: true };
const beleg = (umgebung, version, datum) => ({ kaufAktiv: false, widerrufen: false, belegStatus: 'ok', beleg: { umgebung, urspruenglicheVersion: version, urspruenglichesKaufdatum: datum } });
const ios = (antwort) => ({ status: async () => antwort });
const lies = (datei) => fs.readFileSync(datei, 'utf8');

// ======================= Teil 1: die 21 Fälle der Prüfung =======================

test('A1 Android Bestandskäufer mit Daten, Store hängt -> Pro (Bestand)', async () => {
    const v = await lauf('android', geraet({ 'abos.json': '[]' }), { installation: async () => ({ ersteInstallation: GEKAUFT, ...MIT_DATEN }), status: nie });
    assert.deepEqual([v.info().pro, v.info().grund], [true, 'bestand']);
});

test('A2 Android neu nach Stichtag, Store hängt -> unklar, Grenze 3 gilt (Entscheidung 24.12.2026)', async () => {
    const v = await lauf('android', geraet(), { status: nie });
    assert.deepEqual([v.info().pro, v.info().grund], [false, 'unklar']);
});

test('A3 Android neu nach Stichtag, online, kein Kauf -> kostenlos', async () => {
    const v = await lauf('android', geraet(), android(false, NACH));
    assert.deepEqual([v.info().pro, v.info().grund], [false, 'kostenlos']);
});

test('A4 Android (Store-Build): Update zählt nur mit Spur einer älteren Version, frisch und Datum allein nie (ab 2.2.1)', async () => {
    const v = await lauf('android', geraet(), android(false, Date.UTC(2026, 11, 21), BENUTZT));
    assert.deepEqual([v.info().pro, v.info().grund], [true, 'bestand']);
    const nurDatum = await lauf('android', geraet(), android(false, Date.UTC(2026, 11, 21), UPDATE));
    assert.deepEqual([nurDatum.info().pro, nurDatum.info().grund], [false, 'kostenlos']);
    const frisch = await lauf('android', geraet(), android(false, Date.UTC(2026, 11, 21)));
    assert.deepEqual([frisch.info().pro, frisch.info().grund], [false, 'kostenlos']);
});

test('A5 (3 Fälle) Android gekauft, danach 2 Starts mit anderem Play-Konto -> bleibt Pro (F3)', async () => {
    const g = geraet();
    const v1 = await lauf('android', g, android(true, NACH));
    assert.deepEqual([v1.info().pro, v1.info().grund], [true, 'kauf'], 'gekauft');
    const v2 = await lauf('android', g, android(false, NACH));
    assert.deepEqual([v2.info().pro, v2.info().grund], [true, 'kauf'], 'Start 2');
    const v3 = await lauf('android', g, android(false, NACH));
    assert.deepEqual([v3.info().pro, v3.info().grund], [true, 'kauf'], 'Start 3');
});

test('A6 (3 Fälle) Android gekauft, 2x "Käufe wiederherstellen" mit falschem Konto -> bleibt Pro (F3)', async () => {
    const g = geraet();
    const v1 = await lauf('android', g, android(true, NACH));
    assert.equal(v1.info().grund, 'kauf', 'gekauft');
    const store = { ...android(false, NACH), wiederherstellen: async () => ({ kaufAktiv: false, widerrufen: false }) };
    const v = await lauf('android', g, store);
    assert.equal(await v.wiederherstellen(), true, '1x');
    assert.equal(await v.wiederherstellen(), true, '2x');
    assert.equal(v.info().grund, 'kauf');
});

test('I1 iOS Sandbox/TestFlight frisch -> kostenlos (Prüfer sieht den Kauf)', async () => {
    const v = await lauf('ios', geraet(), ios(beleg('Sandbox', '1.0', VOR)));
    assert.deepEqual([v.info().pro, v.info().grund], [false, 'kostenlos']);
});

test('I2 iOS Production, Build 7 -> Pro (Bestand), Build 9 trotz frühem Datum nicht (ab 2.2.1)', async () => {
    const v = await lauf('ios', geraet(), ios(beleg('Production', '7', VOR)));
    assert.equal(v.info().grund, 'bestand');
    const neu = await lauf('ios', geraet(), ios(beleg('Production', '9', VOR)));
    assert.equal(neu.info().grund, 'kostenlos');
});

test('I3 iOS Production, neu, Build 8 -> kostenlos', async () => {
    const v = await lauf('ios', geraet(), ios(beleg('Production', '8', NACH)));
    assert.equal(v.info().grund, 'kostenlos');
});

test('I4 iOS Production, Build 1 nach Stichtag -> Pro: deshalb muss der Build fest 8 sein (F2)', async () => {
    const v = await lauf('ios', geraet(), ios(beleg('Production', '1', NACH)));
    assert.equal(v.info().grund, 'bestand', 'Regel unverändert; abgesichert über die feste Buildnummer in Codemagic');
});

test('I5 iOS 15 ohne Kaufbeleg, frisch -> kostenlos (ab 2.2.1)', async () => {
    const v = await lauf('ios', geraet(), ios({ kaufAktiv: false, widerrufen: false, belegStatus: 'nichtVerfuegbar' }));
    assert.deepEqual([v.info().pro, v.info().grund], [false, 'kostenlos']);
});

test('I6 iOS Bestandskäufer + gemeldete Erstattung -> bleibt Pro (Bestand)', async () => {
    const v = await lauf('ios', geraet({ 'abos.json': '[]' }), ios({ ...beleg('Production', '5', NACH), widerrufen: true }));
    assert.equal(v.info().grund, 'bestand');
});

test('J1 (2 Fälle) Gratis-Nutzer; beide Pro-Ablagen verloren + Daten da -> kein Pro (ab 2.2.1 vc13)', async () => {
    const g = geraet();
    const v1 = await lauf('android', g, android(false, NACH));
    assert.equal(v1.info().grund, 'kostenlos');
    g.files['abos.json'] = '[]';
    delete g.files['pro-status.json'];
    delete g.ls['abo-warner:pro-status'];
    const v2 = await lauf('android', g, android(false, NACH)); // Das Plugin hatte vor dem ersten Start nichts vorgefunden.
    assert.equal(v2.info().grund, 'kostenlos');
});

test('S (3 Fälle) Android-Stichtag einschließlich 26.12.2026 in jeder Zeitzone, ab 2.2.1 nur für Updates mit Spur', () => {
    const grund = (ersteInstallation) => pruefeHerkunft({ ersteInstallation, ...BENUTZT }).grund;
    assert.equal(grund(Date.UTC(2026, 11, 27, 11, 59)), 'frueher', '26.12. 23:59 UTC-12');
    assert.equal(grund(Date.UTC(2026, 11, 27, 12, 0)), null, '27.12. 00:00 UTC-12');
    assert.equal(grund(Date.UTC(2026, 11, 26, 10, 0)), 'frueher', '27.12. 00:00 UTC+14');
});

// ======================= Teil 2: Korrekturen =======================

// ---------- F1: Kauf-Test-Build ----------

test('F1 Kauf-Test-Build: vor dem Stichtag installiert, ohne Daten -> kostenlos (Kauf prüfbar)', async () => {
    const v = await lauf('android', geraet(), android(false, Date.UTC(2026, 11, 21), { kaufTest: true }));
    assert.deepEqual([v.info().pro, v.info().grund, v.info().kaufTest], [false, 'kostenlos', true]);
});

test('F1 Kauf-Test-Build: Grenze 3, Kauf, danach unbegrenzt', async () => {
    const g = geraet();
    const store = { ...android(false, VOR, { kaufTest: true }), kaufe: async () => ({ ergebnis: 'gekauft' }) };
    const v = await lauf('android', g, store);
    assert.equal(v.info().pro, false);
    assert.equal(await v.kaufe(), 'gekauft');
    assert.deepEqual([v.info().pro, v.info().grund], [true, 'kauf']);
});

test('F1 Kauf-Test-Build: Abbruch und ausstehende Zahlung ändern nichts', async () => {
    for (const ergebnis of ['abgebrochen', 'ausstehend']) {
        const v = await lauf('android', geraet(), { ...android(false, VOR, { kaufTest: true }), kaufe: async () => ({ ergebnis }) });
        assert.equal(await v.kaufe(), ergebnis);
        assert.equal(v.info().pro, false, ergebnis);
    }
});

test('F1 Kauf-Test-Build: Wiederherstellen findet den Kauf', async () => {
    const v = await lauf('android', geraet(), { ...android(false, VOR, { kaufTest: true }), wiederherstellen: async () => ({ kaufAktiv: true, widerrufen: false }) });
    assert.equal(await v.wiederherstellen(), true);
    assert.equal(v.info().grund, 'kauf');
});

test('F1 Kauf-Test-Build: Daten einer älteren Version machen weiterhin zum Bestandskäufer (Testplan G2)', async () => {
    const v = await lauf('android', geraet({ 'abos.json': '[]' }), android(false, GEKAUFT, { ...MIT_DATEN, kaufTest: true }));
    assert.equal(v.info().grund, 'bestand');
});

test('F1 Store-Build (kaufTest fehlt oder false): „schon benutzt“ zählt beim Update; Kauf-Test ignoriert es', () => {
    const grund = (extra) => pruefeHerkunft({ ersteInstallation: GEKAUFT, ...BENUTZT, ...extra }).grund;
    assert.equal(grund({}), 'frueher');
    assert.equal(grund({ kaufTest: false }), 'frueher');
    assert.equal(grund({ kaufTest: 'true' }), 'frueher', 'nur echtes true');
    assert.equal(grund({ kaufTest: true }), null);
    assert.equal(werteStoreAus('ios', { ...beleg('Production', '5', VOR), kaufTest: true }).bestandGrund, 'beleg', 'iPhone kennt keinen Kauf-Test');
});

test('F1 Schalter nur beim Bauen: build.gradle liest AWP_KAUF_TEST, nichts steht fest auf "an"', () => {
    const gradle = lies('android/app/build.gradle');
    assert.match(gradle, /def kaufTest = System\.getenv\("AWP_KAUF_TEST"\) == "ja"/);
    assert.match(gradle, /buildConfigField "boolean", "KAUF_TEST", kaufTest \? "true" : "false"/);
    assert.match(gradle, /buildConfig true/);
    assert.doesNotMatch(gradle, /"KAUF_TEST", "true"/);
    assert.doesNotMatch(gradle, /def kaufTest = true/);
    // Store-Build hat den höheren versionCode
    assert.match(gradle, /versionCode kaufTest \? storeVersionCode - 1 : storeVersionCode/);
    const java = lies('android/app/src/main/java/com/abowarner/pro/KaufPlugin.java');
    assert.match(java, /antwort\.put\("kaufTest", BuildConfig\.KAUF_TEST\)/);
    assert.doesNotMatch(java, /"kaufTest", true/);
    assert.doesNotMatch(lies('src/pro.js'), /kaufTest\s*=\s*true/);
});

test('F1 Kauf-Test-Build ist in der App sichtbar gekennzeichnet', () => {
    const dialog = lies('src/pro-dialog.js');
    assert.match(dialog, /KAUF-TEST-BUILD – nicht für den Store/);
    assert.match(dialog, /if \(!verwaltung\(\)\.info\(\)\.kaufTest/);
});

// ---------- F2: feste iOS-Buildnummer ----------

test('F2 Codemagic "iOS – Build, Sign & TestFlight": fest 2.2.1 / Build 8 vom Zweig update-2.2.1-ios, kein Hochzählen, Abbruch sonst', () => {
    const yaml = lies('codemagic.yaml');
    const start = yaml.indexOf('  ios-app-store:');
    const ende = yaml.indexOf('\n  ios-screenshots:');
    assert.ok(start >= 0 && ende > start);
    const ablauf = yaml.slice(start, ende);
    assert.match(ablauf, /name: iOS – Build, Sign & TestFlight/);
    assert.doesNotMatch(ablauf, /agvtool/, 'keine Nummer setzen');
    assert.doesNotMatch(ablauf, /get-latest-build-number/, 'kein "letzte + 1"');
    assert.equal((ablauf.match(/ERWARTET_BUILD="8"/g) || []).length, 2, 'vor dem Bauen und im fertigen Paket');
    assert.equal((ablauf.match(/ERWARTET_VERSION="2\.2\.1"/g) || []).length, 2);
    assert.match(ablauf, /ERWARTET_BRANCH="update-2\.2\.1-ios"/);
    assert.equal((ablauf.match(/exit 1/g) || []).length >= 4, true);
    assert.match(ablauf, /rm -f build\/ios\/ipa\/\*\.ipa/, 'falsches Paket wird gelöscht');
    assert.equal((ablauf.match(/- name: /g) || []).length, 6, 'gleich viele Schritte wie vorher');
    // Projekt passt dazu
    const pbx = lies('ios/App/App.xcodeproj/project.pbxproj');
    assert.deepEqual([...new Set([...pbx.matchAll(/CURRENT_PROJECT_VERSION = (\d+);/g)].map((m) => m[1]))], ['8']);
    assert.deepEqual([...new Set([...pbx.matchAll(/MARKETING_VERSION = ([\d.]+);/g)].map((m) => m[1]))], ['2.2.1']);
});

// ---------- F3: leere Antworten, solange der Play Store nicht nachweislich erreichbar ist ----------
// (Kein Preis = nicht erreichbar. Erreichbar und dreimal kein Kauf = erstattet, siehe fix2-221.test.js.)

test('F3 Android: auch nach 10 Starts ohne Kauf in der Abfrage bleibt Pro, solange kein Preis kommt (offline)', async () => {
    const g = geraet();
    await lauf('android', g, android(true, NACH));
    let v;
    for (let i = 0; i < 10; i++) v = await lauf('android', g, android(false, NACH));
    assert.deepEqual([v.info().pro, v.info().grund], [true, 'kauf']);
});

test('F3 Android: keine Verbindung (null) nimmt Pro nicht weg', async () => {
    const g = geraet();
    await lauf('android', g, android(true, NACH));
    const v = await lauf('android', g, android(null, NACH));
    assert.equal(v.info().grund, 'kauf');
});

test('F3 Android: Kauf-Ereignis ohne Kauf nimmt Pro nicht weg; das Plugin meldet nie "widerrufen"', async () => {
    const g = geraet();
    const store = android(true, NACH);
    store.beiAenderung = (cb) => { store.cb = cb; };
    const v = await lauf('android', g, store);
    await store.cb({ kaufAktiv: false, widerrufen: false });
    assert.equal(v.info().grund, 'kauf');
    assert.doesNotMatch(lies('android/app/src/main/java/com/abowarner/pro/KaufPlugin.java'), /"widerrufen", true/);
});

test('F3 iOS: ein echter Kauf geht nur bei ausdrücklichem Widerruf von Apple', async () => {
    const g = geraet();
    const store = ios({ ...beleg('Production', '8', NACH), kaufAktiv: true, kaufUmgebung: 'Production' });
    const v1 = await lauf('ios', g, store);
    assert.equal(v1.info().grund, 'kauf');
    const v2 = await lauf('ios', g, ios(beleg('Production', '8', NACH)));
    assert.equal(v2.info().grund, 'kauf', 'kein Kauf in der Liste ist kein Widerruf');
    const v3 = await lauf('ios', g, ios({ ...beleg('Production', '8', NACH), widerrufen: true }));
    assert.equal(v3.info().grund, 'kostenlos');
});

// ---------- F4: Hilfetext ----------

test('F4 Hilfe in allen 5 Sprachen: Android-Bestandskäufer ohne Google-Sicherung -> Support mit GPA-Bestellnummer', () => {
    for (const [code, texte] of Object.entries(SPRACHEN)) {
        // Ab 2.2.0: Hilfe als Fragenliste (<details>), Pro-Frage = die mit {grenze}.
        const proHilfe = texte['hilfe.inhalt'].split('<details').find((frage) => frage.includes('{grenze}'));
        assert.ok(proHilfe && !proHilfe.includes('</details>', proHilfe.indexOf('</details>') + 1), code);
        assert.match(proHilfe, /Android/, code);
        assert.match(proHilfe, /kontakt@appvektor\.com/, code);
        assert.match(proHilfe, /GPA\./, code);
        assert.match(proHilfe, /Google Play/, code);
        assert.match(proHilfe, /iPhone/, `${code}: iPhone-Hinweis bleibt`);
        assert.ok(proHilfe.includes(texte['pro.wiederherstellen']), `${code}: Knopfname "${texte['pro.wiederherstellen']}" stimmt`);
        assert.ok(proHilfe.includes(texte['daten.titel']), `${code}: Abschnittsname "${texte['daten.titel']}" stimmt`);
        assert.ok(proHilfe.includes(texte['pro.freischalten']), `${code}: Knopfname "${texte['pro.freischalten']}" stimmt`);
    }
});

test('F4 Französisch: geschützte Leerzeichen wie im Rest der Datei', () => {
    const proHilfe = SPRACHEN.fr['hilfe.inhalt'].split('<details').find((frage) => frage.includes('{grenze}'));
    assert.doesNotMatch(proHilfe, /« | »| :/, 'normale Leerzeichen an Guillemets oder vor Doppelpunkt');
});

// ---------- K1, K2, K3 ----------

test('K1 Escape im Pro-Dialog: auf window in der Capture-Phase abgefangen, Formular dahinter bleibt', () => {
    const dialog = lies('src/pro-dialog.js');
    assert.match(dialog, /window\.addEventListener\('keydown', escHandler, true\)/);
    assert.match(dialog, /window\.removeEventListener\('keydown', escHandler, true\)/);
    assert.match(dialog, /e\.stopPropagation\(\)/);
    assert.doesNotMatch(dialog, /document\.addEventListener\('keydown', escHandler\)/);
    // Formular-Handler hängt an document (Bubble-Phase) und kommt damit nach window/capture
    assert.match(lies('src/index.js'), /document\.addEventListener\('keydown', \(e\) => \{\s*if \(e\.key === 'Escape' && !modalOverlay\.hidden\) schliesseAboModal\(\);/);
});

test('K2 Wiederherstellen: Anmeldung abgebrochen -> eigener Fehler, keine Verbindungsmeldung', async () => {
    const v = await lauf('ios', geraet(), { ...ios(beleg('Production', '8', NACH)), wiederherstellen: async () => ({ abgebrochen: true }) });
    await assert.rejects(() => v.wiederherstellen(), (fehler) => fehler.abgebrochen === true);
    assert.equal(v.info().grund, 'kostenlos', 'nichts geändert');
    const offline = await lauf('ios', geraet(), { ...ios(beleg('Production', '8', NACH)), wiederherstellen: async () => { throw new Error('offline'); } });
    await assert.rejects(() => offline.wiederherstellen(), (fehler) => fehler.abgebrochen !== true);
    assert.match(lies('src/pro-dialog.js'), /if \(error && error\.abgebrochen === true\) return \{ pro: false, meldung: '' \};/);
    assert.match(lies('ios/App/App/KaufPlugin.swift'), /case \.userCancelled = storeFehler/);
});

test('K3 Android: Kauf hängt nie, Rückfall beim Zurückkehren in die App', () => {
    const java = lies('android/app/src/main/java/com/abowarner/pro/KaufPlugin.java');
    assert.match(java, /protected void handleOnResume\(\)/);
    assert.match(java, /haupt\.postDelayed\(/);
    assert.match(java, /kaufFensterOffen = false;/, 'wird beim Abschluss zurückgesetzt');
    assert.match(java, /frageStand\(stand -> beendeKauf\(offen, stand\.gekauft \? "gekauft" : stand\.ausstehend \? "ausstehend" : "fehler"\)\);/);
});

// ---------- K5, K6 ----------

test('K5 Hilfe: Grenze kommt aus dem Code und wird beim Anzeigen eingesetzt', () => {
    assert.match(lies('src/i18n.js'), /t\(el\.dataset\.i18nHtml, \{ grenze: GRATIS_GRENZE \}\)/);
    for (const code of Object.keys(SPRACHEN)) {
        setzeSprache(code);
        const text = t('hilfe.inhalt', { grenze: GRATIS_GRENZE });
        assert.ok(!text.includes('{grenze}'), code);
        assert.ok(text.split('<h3>').slice(-2)[0].includes(String(GRATIS_GRENZE)), code);
    }
    setzeSprache('de');
});

test('K6 Danke-Hinweis: nur bei Daten einer älteren Version, nicht bei Installationsdatum oder Kaufbeleg allein', async () => {
    const mitDaten = await lauf('android', geraet({ 'abos.json': '[]' }), android(false, GEKAUFT, MIT_DATEN));
    assert.equal(mitDaten.info().dankFaellig, true, 'Daten aus 2.0.x');
    const nurDatum = await lauf('android', geraet(), android(false, GEKAUFT, BENUTZT));
    assert.deepEqual([nurDatum.info().pro, nurDatum.info().dankFaellig], [true, false], 'Android schon benutzt, ohne Einträge');
    const nurBeleg = await lauf('ios', geraet(), ios(beleg('Production', '5', VOR)));
    assert.deepEqual([nurBeleg.info().pro, nurBeleg.info().dankFaellig], [true, false], 'iPhone Kaufbeleg');
    const einstellungen = await lauf('ios', geraet({}, { 'abo-warner:sprache': 'de' }), ios(beleg('Production', '5', VOR)));
    assert.equal(einstellungen.info().dankFaellig, true, 'nur Einstellungen aus 2.0.x');
});
