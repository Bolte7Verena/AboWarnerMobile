// 2.2.0 vc10: eigene Mail-Auswahl (Android) und Rückfrage „Hast du die Mail abgeschickt?“.
// Befund auf dem Samsung (vc9): GMX/WEB.DE als „Android-System“ mit zweiter Auswahl, „Mehr“ leer,
// „Letzte Sicherung: heute (per E-Mail)“ schon nach der Wahl der App.
// Die Abläufe im Browser prüft tools/pruefen-mail.mjs, die Zielauswahl in Java
// android/app/src/test/java/com/abowarner/pro/MailZieleTest.java.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SICHERUNGSFRAGE_KEY, schreibeFrage, leseFrage, vermerkeAntwort, frageTexte } from '../src/sicherungsfrage.js';
import { bereinigeZiele } from '../src/mailauswahl.js';
import de from '../src/i18n/de.js';
import en from '../src/i18n/en.js';
import es from '../src/i18n/es.js';
import fr from '../src/i18n/fr.js';
import pt from '../src/i18n/pt.js';

const lies = (pfad) => fs.readFileSync(new URL('../' + pfad, import.meta.url), 'utf8');
const SPRACHEN = { de, en, es, fr, pt };
const PNG = 'data:image/png;base64,iVBORw0KGgo=';

// ---------- Offene Frage ----------

test('Frage: schreiben und lesen, nur Weg und Zeit', () => {
    const jetzt = Date.UTC(2026, 11, 24, 10);
    const text = schreibeFrage('mail', jetzt);
    assert.deepEqual(JSON.parse(text), { weg: 'mail', zeit: jetzt });
    assert.deepEqual(leseFrage(text, jetzt + 1000), { weg: 'mail', zeit: jetzt });
    assert.deepEqual(leseFrage(schreibeFrage('datei', jetzt), jetzt), { weg: 'datei', zeit: jetzt });
    assert.equal(SICHERUNGSFRAGE_KEY, 'abo-warner:sicherungsfrage');
    assert.throws(() => schreibeFrage('cloud', jetzt));
});

test('Frage: Kaputtes oder Fremdes gilt als keine Frage', () => {
    const jetzt = Date.UTC(2026, 11, 24, 10);
    for (const text of [null, '', 'x', '[]', 'null', '{}', '{"weg":"cloud","zeit":1}', '{"weg":"mail"}', '{"weg":"mail","zeit":"abc"}', '{"weg":"mail","zeit":-5}', '{"weg":"mail","zeit":0}']) {
        assert.equal(leseFrage(text, jetzt), null, String(text));
    }
});

test('Frage: Zeit in der Zukunft (Uhr vorgestellt) gilt als jetzt', () => {
    const jetzt = Date.UTC(2026, 11, 24, 10);
    assert.equal(leseFrage(schreibeFrage('mail', jetzt + 74 * 86400000), jetzt).zeit, jetzt);
});

test('Antwort „Ja“: Sicherung zum Zeitpunkt der Frage, neuere bleibt stehen', () => {
    const zeit = Date.UTC(2026, 11, 24, 10);
    const leer = { letzteSicherung: null, weg: null, letzteAenderung: zeit - 1000, ersterEintrag: zeit - 5000, spaeterBis: null };
    assert.deepEqual(vermerkeAntwort(leer, { weg: 'mail', zeit }), { ...leer, letzteSicherung: zeit, weg: 'mail' });
    assert.deepEqual(vermerkeAntwort(leer, { weg: 'datei', zeit }), { ...leer, letzteSicherung: zeit, weg: 'datei' });
    const neuer = { ...leer, letzteSicherung: zeit + 60000, weg: 'datei' };
    assert.deepEqual(vermerkeAntwort(neuer, { weg: 'mail', zeit }), neuer);
    const aelter = { ...leer, letzteSicherung: zeit - 86400000, weg: 'datei' };
    assert.equal(vermerkeAntwort(aelter, { weg: 'mail', zeit }).weg, 'mail');
    assert.equal(vermerkeAntwort(leer, null), leer);
});

test('Frage über den Jahreswechsel und am 29.02.: Zeitpunkt bleibt genau', () => {
    for (const zeit of [new Date(2026, 11, 31, 23, 59).getTime(), new Date(2028, 1, 29, 23, 30).getTime()]) {
        const frage = leseFrage(schreibeFrage('mail', zeit), zeit + 3600000);
        assert.equal(vermerkeAntwort({ letzteSicherung: null }, frage).letzteSicherung, zeit);
    }
});

test('Texte zur Frage: Mail fragt nach Abschicken, Datei nach Speichern oder Verschicken', () => {
    assert.deepEqual(frageTexte('mail'), { titel: 'frage.mailTitel', text: 'frage.mailText', ja: 'daten.mailVermerkt' });
    assert.deepEqual(frageTexte('datei'), { titel: 'frage.dateiTitel', text: 'frage.dateiText', ja: 'daten.dateiVermerkt' });
    assert.equal(de['frage.mailTitel'], 'Hast du die Mail abgeschickt?');
    assert.equal(de['frage.ja'], 'Ja');
    assert.equal(de['frage.nein'], 'Nein');
});

// ---------- Auswahlfenster: Einträge ----------

test('Auswahl: eine Mail-App', () => {
    const z = bereinigeZiele([{ paket: 'a.mail', activity: 'a.mail.Compose', name: 'Mail A', symbol: PNG }]);
    assert.deepEqual(z, [{ paket: 'a.mail', activity: 'a.mail.Compose', name: 'Mail A', ziel: '', symbol: PNG }]);
});

test('Auswahl: App mit zwei Zielen, die einzeln kommen, behält beide mit eigener Beschriftung', () => {
    const z = bereinigeZiele([
        { paket: 'x.mail', activity: 'x.Senden', name: 'Mail X', ziel: 'Als Mail versenden', symbol: PNG },
        { paket: 'x.mail', activity: 'x.Cloud', name: 'Mail X', ziel: 'In der Cloud speichern', symbol: PNG }
    ]);
    assert.deepEqual(z.map((e) => e.ziel), ['Als Mail versenden', 'In der Cloud speichern']);
    assert.deepEqual(z.map((e) => e.activity), ['x.Senden', 'x.Cloud']);
});

test('Auswahl: jedes Ziel genau einmal, viele Apps in gelieferter Reihenfolge', () => {
    const viele = Array.from({ length: 12 }, (_, i) => ({ paket: `p${i}`, activity: `p${i}.C`, name: `Mail ${i}` }));
    const z = bereinigeZiele([...viele, viele[3], { ...viele[5] }]);
    assert.equal(z.length, 12);
    assert.deepEqual(z.map((e) => e.name), viele.map((e) => e.name));
});

test('Auswahl: keine Mail-App, kaputte Antworten', () => {
    for (const roh of [undefined, null, 'x', {}, []]) assert.deepEqual(bereinigeZiele(roh), []);
    assert.deepEqual(bereinigeZiele([null, {}, { paket: 'a' }, { activity: 'b' }, { paket: '', activity: 'c' }, { paket: 1, activity: 2 }]), []);
});

test('Auswahl: fehlender Name zeigt das Paket, Symbol nur als eingebettetes PNG', () => {
    const z = bereinigeZiele([
        { paket: 'a.mail', activity: 'a.C', name: '  ', symbol: 'https://example.invalid/x.png' },
        { paket: 'b.mail', activity: 'b.C', name: 'B', symbol: 'data:image/png;base64,abc" onerror="x' },
        { paket: 'c.mail', activity: 'c.C', name: 'C', symbol: 'data:image/svg+xml;base64,PHN2Zz4=' }
    ]);
    assert.deepEqual(z.map((e) => [e.name, e.symbol]), [['a.mail', ''], ['B', ''], ['C', '']]);
});

// ---------- Texte in 5 Sprachen ----------

const NEUE_SCHLUESSEL = ['mailwahl.titel', 'mailwahl.text', 'mailwahl.keine', 'mailwahl.andere', 'mailwahl.nichtOeffenbar',
    'frage.mailTitel', 'frage.mailText', 'frage.dateiTitel', 'frage.dateiText', 'frage.ja', 'frage.nein',
    'daten.mailVermerkt', 'daten.dateiVermerkt', 'daten.nichtVermerkt'];

test('Neue Texte in allen 5 Sprachen, gleiche Platzhalter, keine Semikolons', () => {
    for (const [lang, s] of Object.entries(SPRACHEN)) {
        for (const k of NEUE_SCHLUESSEL) {
            assert.equal(typeof s[k], 'string', `${lang} ${k}`);
            assert.ok(s[k].trim().length > 0, `${lang} ${k}`);
            assert.ok(!s[k].includes(';'), `${lang} ${k}`);
            assert.deepEqual(s[k].match(/\{\w+\}/g) || [], de[k].match(/\{\w+\}/g) || [], `${lang} ${k}`);
        }
        // „Andere App“ wird im Text ohne Mail-App genau so zitiert wie der Knopf.
        assert.ok(s['mailwahl.keine'].includes(s['mailwahl.andere']), `${lang}: Zitat „Andere App“`);
        // Nein/Ja wie bei der Nachfrage zur Kündigungsbestätigung.
        assert.equal(s['frage.ja'], s['nachfrage.ja'], lang);
        assert.equal(s['frage.nein'], s['nachfrage.nein'], lang);
    }
});

test('FR: geschützte Leerzeichen vor ? und in « »', () => {
    for (const k of NEUE_SCHLUESSEL) {
        assert.doesNotMatch(fr[k], / [?:!]|« | »/, k);
    }
});

// ---------- Android-Plugin (Quelltext) ----------

test('Android: genaue Activity, kein System-Fenster mehr für Mail, Anhang nur für die gewählte App', () => {
    const java = lies('android/app/src/main/java/com/abowarner/pro/MailSicherungPlugin.java');
    assert.match(java, /intent\.setClassName\(gefunden\.paket, gefunden\.activity\)/);
    assert.doesNotMatch(java, /createChooser/);
    assert.doesNotMatch(java, /setPackage\(paket\);\s*\n\s*intent\.putExtra/);
    assert.match(java, /grantUriPermission\(gefunden\.paket, uri, Intent\.FLAG_GRANT_READ_URI_PERMISSION\)/);
    assert.match(java, /EXTRA_STREAM, uri/);
    assert.match(java, /EXTRA_SUBJECT, betreff/);
    // Nur ein Ziel, das ziele() auch anbietet.
    assert.match(java, /for \(Ziel ziel : mailZiele\(\)\) \{\s*if \(ziel\.paket\.equals\(paket\) && ziel\.activity\.equals\(activity\)\)/);
    // Mehrere Ziele: das mailto-Ziel, sonst einzeln mit eigener Beschriftung.
    assert.match(java, /return mail\.size\(\) == 1 \? mail : eindeutig;/);
    assert.match(java, /eintrag\.put\("ziel", String\.valueOf\(ziel\.info\.loadLabel\(pm\)\)\)/);
    // Lässt sich nicht öffnen: eigener Fehlercode.
    assert.match(java, /catch \(ActivityNotFoundException \| SecurityException e\)/);
    assert.match(java, /"NICHT_OEFFENBAR"/);
    // Ergebnis zählt nicht selbst: nur "zurueck".
    assert.match(java, /ergebnis\.put\("ergebnis", "zurueck"\)/);
    assert.doesNotMatch(java, /uebergeben/);
});

test('Android: keine neue Berechtigung, kein QUERY_ALL_PACKAGES, kein INTERNET', () => {
    const manifest = lies('android/app/src/main/AndroidManifest.xml');
    assert.deepEqual([...manifest.matchAll(/<uses-permission[^>]*android:name="([^"]+)"/g)].map((m) => m[1]).sort(), ['android.permission.INTERNET']);
    assert.match(manifest, /android\.permission\.INTERNET" tools:node="remove"/);
    assert.doesNotMatch(manifest, /QUERY_ALL_PACKAGES/);
    // Sichtbar sind nur Apps, die mailto: öffnen (und die Kamera).
    assert.match(manifest, /<action android:name="android\.intent\.action\.SENDTO" \/>\s*<data android:scheme="mailto" \/>/);
});

// ---------- Zählen erst nach „Ja“ (Quelltext api.js / app.js) ----------

test('Android zählt erst nach „Ja“: Mail, Andere App und Sicherung erstellen', () => {
    const api = lies('src/api.js');
    // Mail: Frage vor dem Öffnen merken, bei Fehler entfernen, kein merkeSicherung.
    const oeffne = api.slice(api.indexOf('oeffneMailZiel: async'), api.indexOf('teileSicherungsMail: async'));
    assert.match(oeffne, /setzeFrage\('mail'\);\s*try \{\s*await MailSicherung\.oeffne/);
    assert.match(oeffne, /catch \(error\) \{\s*loescheFrage\(\);/);
    assert.doesNotMatch(oeffne, /merkeSicherung/);
    // Teilen-Menü (Andere App, Sicherung erstellen): Android fragt, iPhone zählt wie bisher.
    const teilen = api.slice(api.indexOf('async function teileSicherung('), api.indexOf('window.api = {'));
    assert.match(teilen, /if \(!istAndroid\(\)\) \{\s*const ergebnis = await teileDatei[^]*?merkeSicherung\(stand, Date\.now\(\), 'datei'\)/);
    assert.match(teilen, /setzeFrage\('datei'\);/);
    assert.match(teilen, /return \{ \.\.\.ergebnis, frage: true \};/);
    assert.match(api, /exportAbos: async \(\) => \{\s*const \{ dateiname \} = await schreibeSicherungsdatei\(\);\s*return teileSicherung\(/);
    // iPhone: nur "gesendet" zählt (Entwurf und Abbruch nicht).
    assert.match(api, /const ergebnis = antwort\?\.ergebnis === 'gesendet' \|\| antwort\?\.ergebnis === 'uebergeben' \? 'uebergeben'/);
    const swift = lies('ios/App/App/MailSicherungPlugin.swift');
    assert.match(swift, /case \.sent:\s*call\.resolve\(\["ergebnis": "gesendet"\]\)/);
    assert.match(swift, /case \.saved:\s*call\.resolve\(\["ergebnis": "entwurf"\]\)/);
});

test('Frage höchstens einmal: beim Anzeigen entfernt, nur „Ja“ vermerkt', () => {
    const app = lies('src/app.js');
    const f = app.slice(app.indexOf('async function stelleSicherungsfrage()'), app.indexOf('export function zeigeOffeneSicherungsfrageFallsNoetig'));
    assert.match(f, /frage = window\.api\.sicherungsfrage\.nimm\(\);/);
    assert.match(f, /if \(ja\) \{\s*window\.api\.sicherungsfrage\.vermerke\(frage\);/);
    assert.equal((f.match(/vermerke\(/g) || []).length, 1);
    const api = lies('src/api.js');
    assert.match(api, /function nimmFrage\(\) \{\s*const frage = schaueFrage\(\);\s*loescheFrage\(\);\s*return frage;/);
});
