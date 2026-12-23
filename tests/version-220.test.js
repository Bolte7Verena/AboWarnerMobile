/**
 * version-220.test.js | 2.2.0, Auftrag 1: Hilfe als Fragenliste, leere Liste,
 * Per E-Mail sichern, letzte Sicherung, Erinnerung, Einlesen aus Mail-Dateien.
 * Lauf: npm test
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SPRACHEN, t, setzeSprache } from '../src/i18n.js';
import { pruefeSicherung, dekodiereDatei, sicherungsInhalt } from '../src/sicherung.js';
import {
    leseStand, schreibeStand, leererStand, kalenderTage, aeltesteIdZeit, ergaenzeErstenEintrag,
    merkeAenderung, merkeSicherung, merkeWiederherstellung, merkeSpaeter, letzteSicherungInfo, ermittleErinnerung,
    ERINNERUNG_NACH_TAGEN, SPAETER_TAGE
} from '../src/sicherungsstand.js';

const LANG = Object.keys(SPRACHEN);
const lies = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const tag = (j, m, d, h = 12) => new Date(j, m - 1, d, h, 0, 0).getTime();
const MARKEN = /netflix|spotify|disney|youtube|microsoft|amazon|\bprime\b|apple music|icloud\+|dazn|\bsky\b|telekom|vodafone|o2\b|adobe|dropbox|hbo|paramount|deezer|tidal|audible|mcfit|fitx|allianz|ergo\b|huk|check24|vattenfall|e\.on\b|\beon\b/i;

// ---------- Sicherungsstand: Regeln ----------

test('Stand: leer/kaputt = nie gesichert, nichts bricht', () => {
    for (const roh of [null, '', 'kaputt{', '[]', '"x"', '{"letzteSicherung":"gestern"}', '{"letzteSicherung":-5}', '{"letzteSicherung":Infinity}']) {
        const s = leseStand(roh);
        assert.equal(s.letzteSicherung, null, String(roh));
    }
    const s = leseStand(schreibeStand(merkeSicherung(leererStand(), 1700000000000, 'mail')));
    assert.equal(s.letzteSicherung, 1700000000000);
    assert.equal(s.weg, 'mail');
    assert.equal(leseStand('{"letzteSicherung":1700000000000,"weg":"quatsch"}').weg, 'datei');
});

test('Erinnerung: ohne Einträge nie', () => {
    const s = { ...leererStand(), ersterEintrag: tag(2026, 1, 1) };
    assert.equal(ermittleErinnerung(s, 0, tag(2026, 12, 1)), null);
});

test('Erinnerung: letzte Sicherung 59 Tage alt = nein, 60 Tage + Änderung = ja, 60 Tage ohne Änderung = nein', () => {
    const gesichert = tag(2026, 3, 1);
    let s = merkeSicherung(merkeAenderung(leererStand(), tag(2026, 2, 20)), gesichert, 'datei');
    // keine Änderung seit der Sicherung
    assert.equal(ermittleErinnerung(s, 2, tag(2026, 4, 30)), null, '60 Tage, nichts geändert');
    s = merkeAenderung(s, tag(2026, 3, 5));
    assert.equal(ermittleErinnerung(s, 2, tag(2026, 4, 29)), null, '59 Tage');
    assert.deepEqual(ermittleErinnerung(s, 2, tag(2026, 4, 30)), { art: 'alt', tage: 60 });
    assert.deepEqual(ermittleErinnerung(s, 2, tag(2026, 9, 1)), { art: 'alt', tage: 184 });
});

test('Erinnerung: nie gesichert = 60 Tage nach dem ersten Eintrag', () => {
    const s = merkeAenderung(leererStand(), tag(2026, 1, 10));
    assert.equal(s.ersterEintrag, tag(2026, 1, 10));
    assert.equal(ermittleErinnerung(s, 1, tag(2026, 3, 10)), null, '59 Tage');
    assert.deepEqual(ermittleErinnerung(s, 1, tag(2026, 3, 11)), { art: 'nie', tage: 60 });
    // weitere Änderungen verschieben den ersten Eintrag nicht
    assert.equal(merkeAenderung(s, tag(2026, 2, 1)).ersterEintrag, tag(2026, 1, 10));
});

test('Erinnerung: "Später" = 14 Tage Ruhe, danach wieder', () => {
    let s = merkeAenderung(leererStand(), tag(2026, 1, 1));
    const jetzt = tag(2026, 6, 1);
    assert.ok(ermittleErinnerung(s, 1, jetzt));
    s = merkeSpaeter(s, jetzt);
    assert.equal(SPAETER_TAGE, 14);
    assert.equal(ermittleErinnerung(s, 1, tag(2026, 6, 14, 23)), null, 'Tag 13');
    assert.equal(ermittleErinnerung(s, 1, tag(2026, 6, 15, 11)), null, 'kurz vor 14 Tagen');
    assert.ok(ermittleErinnerung(s, 1, tag(2026, 6, 15, 13)), 'nach 14 Tagen');
});

test('Sicherung nach der Erinnerung: keine Erinnerung mehr, bis wieder 60 Tage + Änderung', () => {
    let s = merkeAenderung(leererStand(), tag(2026, 1, 1));
    s = merkeSicherung(s, tag(2026, 6, 1), 'mail');
    assert.equal(ermittleErinnerung(s, 1, tag(2026, 6, 2)), null);
    s = merkeAenderung(s, tag(2026, 6, 3));
    assert.equal(ermittleErinnerung(s, 1, tag(2026, 7, 30)), null, '59 Tage');
    assert.equal(ermittleErinnerung(s, 1, tag(2026, 7, 31)).art, 'alt');
});

test('Wiederherstellen auf neuem Handy: keine sofortige Erinnerung, Uhr beginnt neu', () => {
    const s = merkeWiederherstellung(leererStand(), tag(2026, 12, 1));
    assert.equal(ermittleErinnerung(s, 5, tag(2026, 12, 2)), null);
    assert.equal(ermittleErinnerung(s, 5, tag(2027, 1, 30)).art, 'nie');
    // ergänzt nicht aus alten Abo-IDs, weil schon ein Beginn gesetzt ist
    assert.equal(ergaenzeErstenEintrag(s, [{ id: 'abo_1700000000000' }], tag(2026, 12, 2)).ersterEintrag, tag(2026, 12, 1));
});

test('Erster Start mit 2.2.0: die 60 Tage beginnen jetzt, nicht beim ältesten Eintrag (Runde 2, Fund 1)', () => {
    const jetzt = tag(2026, 12, 23);
    const abos = [{ id: 'abo_' + tag(2026, 6, 1) }, { id: 'demo_1' }, { id: 'abo_' + tag(2026, 3, 15) }, { id: 'abo_99' }, { id: 'abo_' + (jetzt + 86400000) }, { id: 42 }];
    // aeltesteIdZeit bleibt für die Bewertung, unplausible IDs zählen nicht
    assert.equal(aeltesteIdZeit(abos, jetzt), tag(2026, 3, 15));
    const s = ergaenzeErstenEintrag(leererStand(), abos, jetzt);
    assert.equal(s.ersterEintrag, jetzt);
    assert.equal(ermittleErinnerung(s, abos.length, jetzt), null);
    assert.equal(ermittleErinnerung(s, abos.length, tag(2027, 2, 20)), null); // 59 Tage
    assert.deepEqual(ermittleErinnerung(s, abos.length, tag(2027, 2, 21)), { art: 'nie', tage: 60 });
    // nur fremde IDs (z.B. aus einer Sicherung): ab jetzt
    assert.equal(ergaenzeErstenEintrag(leererStand(), [{ id: 'x' }], jetzt).ersterEintrag, jetzt);
    // keine Einträge: nichts ergänzen
    assert.equal(ergaenzeErstenEintrag(leererStand(), [], jetzt).ersterEintrag, null);
});

test('Kalendertage: Sommer-/Winterzeit, Jahreswechsel, 29. Februar, Uhrzeit egal', () => {
    assert.equal(kalenderTage(tag(2026, 3, 28, 23), tag(2026, 3, 30, 0)), 2, 'Sommerzeit');
    assert.equal(kalenderTage(tag(2026, 10, 24, 1), tag(2026, 10, 26, 23)), 2, 'Winterzeit');
    assert.equal(kalenderTage(tag(2026, 12, 31, 23), tag(2027, 1, 1, 0)), 1, 'Jahreswechsel');
    assert.equal(kalenderTage(tag(2028, 2, 28), tag(2028, 3, 1)), 2, 'Schaltjahr');
    assert.equal(kalenderTage(tag(2027, 2, 28), tag(2027, 3, 1)), 1);
    assert.equal(kalenderTage(tag(2026, 5, 5, 0), tag(2026, 5, 5, 23)), 0);
    // "Später" am 29.02. -> 14.03.
    const s = merkeSpaeter(leererStand(), tag(2028, 2, 29));
    assert.equal(new Date(s.spaeterBis).getDate(), 14);
    assert.equal(new Date(s.spaeterBis).getMonth(), 2);
});

test('Letzte Sicherung: heute/gestern/X Tage, Uhr zurückgestellt = heute', () => {
    const s = merkeSicherung(leererStand(), tag(2026, 12, 20, 22), 'mail');
    assert.deepEqual(letzteSicherungInfo(s, tag(2026, 12, 20, 23)), { tage: 0, weg: 'mail' });
    assert.deepEqual(letzteSicherungInfo(s, tag(2026, 12, 21, 1)), { tage: 1, weg: 'mail' });
    assert.deepEqual(letzteSicherungInfo(s, tag(2027, 1, 3)), { tage: 14, weg: 'mail' });
    assert.deepEqual(letzteSicherungInfo(s, tag(2026, 12, 1)), { tage: 0, weg: 'mail' });
    assert.equal(letzteSicherungInfo(leererStand(), tag(2026, 12, 1)), null);
    assert.equal(ERINNERUNG_NACH_TAGEN, 60);
});

// ---------- Einlesen von Dateien aus Mailprogrammen ----------

const ABO = { id: 'abo_1', name: 'Fitnessstudio Ü', kosten: 29.9, waehrung: 'EUR', turnus: 'Monatlich', kategorie: 'Sport', naechsteZahlung: '2027-01-15', kuendigungsfristTage: 30 };
const JSON_TEXT = JSON.stringify([ABO], null, 2);

function utf16(text, be, bom) {
    const out = [];
    if (bom) out.push(...(be ? [0xFE, 0xFF] : [0xFF, 0xFE]));
    for (let i = 0; i < text.length; i++) {
        const c = text.charCodeAt(i);
        out.push(...(be ? [c >> 8, c & 255] : [c & 255, c >> 8]));
    }
    return new Uint8Array(out);
}

test('Datei aus der Mail: UTF-8, UTF-8 mit BOM, UTF-16 (mit/ohne BOM), Windows-1252, Windows-Zeilenenden', () => {
    const utf8 = new TextEncoder().encode(JSON_TEXT);
    const varianten = {
        'utf-8': utf8,
        'utf-8 BOM': new Uint8Array([0xEF, 0xBB, 0xBF, ...utf8]),
        'utf-16le BOM': utf16(JSON_TEXT, false, true),
        'utf-16be BOM': utf16(JSON_TEXT, true, true),
        'utf-16le': utf16(JSON_TEXT, false, false),
        'utf-16be': utf16(JSON_TEXT, true, false),
        'windows-1252': new Uint8Array([...JSON_TEXT].map((z) => (z === 'Ü' ? 0xDC : z.charCodeAt(0)))),
        'CRLF': new TextEncoder().encode(JSON_TEXT.replace(/\n/g, '\r\n'))
    };
    setzeSprache('de');
    for (const [name, bytes] of Object.entries(varianten)) {
        const ergebnis = pruefeSicherung(dekodiereDatei(bytes));
        assert.ok(ergebnis.ok, `${name}: ${ergebnis.meldung}`);
        assert.equal(ergebnis.abos[0].name, 'Fitnessstudio Ü', name);
    }
    // ArrayBuffer statt Uint8Array
    assert.ok(pruefeSicherung(dekodiereDatei(utf8.buffer)).ok);
});

test('Alte Sicherungen bleiben lesbar (2.0.1-Format, Objekt mit "abos", 2.1.0 mit allen Feldern)', () => {
    setzeSprache('de');
    const alt201 = '[{"id":"abo_1731000000000","name":"Musik-Abo","kosten":"9.99","waehrung":"EUR","turnus":"Monatlich","kategorie":"Musik","naechsteZahlung":"2026-12-01","kuendigungsfristTage":14}]';
    assert.ok(pruefeSicherung(alt201).ok);
    assert.ok(pruefeSicherung(JSON.stringify({ abos: [ABO] })).ok);
    const voll = { ...ABO, kuendigungsfristEinheit: 'monate', kuendigungsfristAnzahl: 1, vertragsnummer: 'V1', kundennummer: 'K1', vertragspartner: 'Musterfirma', probeabo: true, probeEndeAm: '2027-01-01', gekuendigt: true, gekuendigtZum: '2027-02-01' };
    const r = pruefeSicherung(JSON.stringify([voll]));
    assert.ok(r.ok);
    assert.equal(r.abos[0].vertragspartner, 'Musterfirma');
    // Sicherungsformat: ohne gelöschte Kündigungen weiter genau das JSON-Array (ab 2.2.0
    // sonst ein Objekt mit "abos", siehe tests/version-220b.test.js)
    assert.match(lies('src/api.js'), /data: sicherungsInhalt\(abos, holeArchiv\(\)\)/);
    assert.equal(sicherungsInhalt([voll], []), JSON.stringify([voll], null, 2));
});

test('Wiederherstellen: Dateiauswahl nicht auf .json beschränkt, Android ganz ohne Filter, Inhalt entscheidet', () => {
    const html = lies('src/index.html');
    const accept = /id="input-sicherung-datei" accept="([^"]*)"/.exec(html)[1].split(',');
    for (const typ of ['.json', 'application/json', 'text/plain', 'application/octet-stream']) assert.ok(accept.includes(typ), typ);
    assert.ok(!accept.some((typ) => typ.startsWith('image/')), 'keine Bild-Typen (sonst Foto-Menü auf dem iPhone)');
    assert.match(lies('src/app.js'), /plattform\(\) === 'android'\) dateiInput\.removeAttribute\('accept'\)/);
    assert.match(lies('src/app.js'), /dekodiereDatei\(new Uint8Array\(await datei\.arrayBuffer\(\)\)\)/);
    // eine falsche Datei (z.B. Mail als Text) wird verständlich abgelehnt
    setzeSprache('de');
    assert.equal(pruefeSicherung('Hallo, im Anhang ist deine Sicherung').ok, false);
});

// ---------- Texte in allen 5 Sprachen ----------

const NEUE_SCHLUESSEL = Object.keys(SPRACHEN.de).filter((k) => /^(leer|mail|erinnerung)\./.test(k) || /^daten\.(perMail|mailHinweis|letzte|weg|mail|keinMail|teilenMenue)/.test(k));

test('Neue Texte: in allen 5 Sprachen vorhanden, gleiche Platzhalter, nicht leer', () => {
    assert.ok(NEUE_SCHLUESSEL.length >= 25, String(NEUE_SCHLUESSEL.length));
    const ph = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join();
    for (const l of LANG) {
        for (const k of NEUE_SCHLUESSEL) {
            assert.ok(typeof SPRACHEN[l][k] === 'string' && SPRACHEN[l][k].trim(), `${l} ${k}`);
            assert.equal(ph(SPRACHEN[l][k]), ph(SPRACHEN.de[k]), `${l} ${k}`);
        }
    }
});

test('Mail: Betreff und Text erklären das Wiederherstellen mit den echten Namen aus der App', () => {
    for (const l of LANG) {
        setzeSprache(l);
        const text = t('mail.text', { anzahl: '2', datum: '01.01.2027' });
        assert.ok(text.includes(t('daten.wiederherstellen')), `${l}: Knopfname`);
        assert.ok(text.includes(t('daten.titel')), `${l}: Bereichsname`);
        assert.match(text, /\n1\. [\s\S]*\n2\. [\s\S]*\n3\. /, `${l}: drei Schritte`);
        assert.ok(t('mail.betreff', { datum: 'X' }).startsWith('Abo-Warner Pro'), l);
        assert.ok(!/verschickt|sent\b|enviad|envoyé|enviado/i.test(t('daten.mailUebergeben').split(/[.?!]/)[0]), `${l}: behauptet nicht, die Mail sei verschickt`);
    }
    setzeSprache('de');
});

test('Hinweis zur Mail: Vertragsdaten und Postfach, in allen Sprachen', () => {
    const woerter = { de: ['Vertragsdaten', 'Postfach'], en: ['contract details', 'mailbox'], es: ['contratos', 'buzón'], fr: ['contrats', 'boîte mail'], pt: ['contratos', 'caixa de e-mail'] };
    for (const l of LANG) for (const w of woerter[l]) assert.ok(SPRACHEN[l]['daten.mailHinweis'].includes(w), `${l}: ${w}`);
});

test('Französisch: geschützte Leerzeichen in allen neuen Texten', () => {
    for (const k of [...NEUE_SCHLUESSEL, 'hilfe.inhalt', 'datenschutz.inhalt', 'daten.text']) {
        assert.doesNotMatch(SPRACHEN.fr[k], / [:;?!»]|« /, k);
    }
});

// ---------- Hilfe ----------

const FRAGEN_DE = [
    'Ich habe ein neues Handy, was nun?',
    'Meine Daten sind weg, was nun?',
    'Wie sichere ich meine Daten?',
    'Was kann ich alles eintragen?',
    'Wie trage ich etwas ein?',
    'Wie kündige ich?',
    'Wann erinnert mich die App?',
    'Kostenlos oder Pro?'
];
const fragen = (html) => [...html.matchAll(/<details class="hilfe-frage">\s*<summary>([\s\S]*?)<\/summary>\s*<div class="hilfe-antwort">([\s\S]*?)<\/div>\s*<\/details>/g)].map((m) => ({ frage: m[1].trim(), antwort: m[2] }));

test('Hilfe: Fragen in der verlangten Reihenfolge, danach die übrigen Inhalte', () => {
    const de = fragen(SPRACHEN.de['hilfe.inhalt']);
    assert.deepEqual(de.slice(0, 8).map((f) => f.frage), FRAGEN_DE);
    // Ab 2.2.0 (Auftrag 2) kommt "Was passiert nach dem Kündigen?" dazu.
    assert.deepEqual(de.slice(8).map((f) => f.frage), ['Was passiert nach dem Kündigen?', 'Was bedeutet die Frist?', 'Was bedeuten Rot, Gelb und Grün?', 'In welcher Währung stehen die Summen?']);
    for (const l of LANG) {
        const html = SPRACHEN[l]['hilfe.inhalt'];
        assert.equal(fragen(html).length, 12, l);
        assert.equal((html.match(/<details/g) || []).length, 12, `${l}: alles steckt in Fragen`);
        assert.ok(!html.includes('<h3>'), `${l}: keine alten Überschriften`);
        assert.match(html, /hilfe-schluss/, `${l}: "Noch Fragen?" am Ende`);
    }
});

test('Hilfe: höchstens 4 Schritte je Antwort', () => {
    for (const l of LANG) {
        for (const { frage, antwort } of fragen(SPRACHEN[l]['hilfe.inhalt'])) {
            for (const liste of antwort.match(/<(ol|ul)[\s\S]*?<\/\1>/g) || []) {
                assert.ok((liste.match(/<li/g) || []).length <= 4, `${l}: ${frage}`);
            }
        }
    }
});

test('Hilfe: Knopf- und Bereichsnamen stimmen mit der App überein (alle Sprachen)', () => {
    for (const l of LANG) {
        const s = SPRACHEN[l];
        const f = fragen(s['hilfe.inhalt']);
        const text = (i) => f[i].antwort;
        assert.ok(text(0).includes(s['daten.perMail']) && text(0).includes(s['daten.wiederherstellen']) && text(0).includes(s['pro.wiederherstellen']), `${l}: neues Handy`);
        assert.ok(text(0).includes(f[1].frage), `${l}: Verweis auf "Daten weg"`);
        assert.ok(text(2).includes(s['daten.perMail']) && text(2).includes(s['daten.erstellen']) && text(2).includes(s['daten.pdf']), `${l}: sichern`);
        assert.ok(text(4).includes(s['knopf.neuesAbo']) && text(4).includes(s['neu.speichern']) && text(4).includes(s['foto.knopf']) && text(4).includes(s['einheit.jederzeit']), `${l}: eintragen`);
        assert.ok(text(3).includes(s['feld.probe']) && text(3).includes(s['neu.weitere'].replace(/ \(.*\)$/, '')), `${l}: was eintragen`);
        assert.ok(text(5).includes(s['knopf.kuendigen']) && text(5).includes(s['brief.markieren']), `${l}: kündigen`);
        // Betreff der Mail, wie man ihn im Postfach sucht ("Abo-Warner Pro: Sicherung")
        const betreff = s['mail.betreff'].replace(/\s*\S+\s*\{datum\}$/, '');
        assert.ok(text(1).includes(betreff), `${l}: Suche nach "${betreff}"`);
        assert.ok(text(1).includes('abo-warner-export'), `${l}: Dateiname`);
        assert.match(text(6), /60/, `${l}: Sicherungs-Erinnerung`);
        assert.match(text(6), /\b7\b/, `${l}: Frist-Erinnerung`);
        assert.match(text(6), /\b3\b/, `${l}: Probezeit-Erinnerung`);
    }
});

test('Hilfe: Hinweis für Bestandskäufer mit kontakt@appvektor.com und GPA bleibt erhalten', () => {
    for (const l of LANG) {
        const pro = fragen(SPRACHEN[l]['hilfe.inhalt'])[7].antwort;
        assert.ok(pro.includes('{grenze}'), l);
        assert.equal((pro.match(/kontakt@appvektor\.com/g) || []).length, 2, l);
        assert.match(pro, /GPA\./, l);
    }
});

// ---------- Leere Liste ----------

test('Leere Liste: 6 Beispiele ohne echte Marken, auch Streaming, Satz zu Bank/Internet/Handy', () => {
    const satz = { de: /Bank.*Internet.*Handy/, en: /bank.*internet.*phone/i, es: /banco.*internet.*móvil/, fr: /bancaire.*Internet.*téléphone/, pt: /banco.*internet.*celular/ };
    for (const l of LANG) {
        const beispiele = SPRACHEN[l]['leer.beispiele'].split(',');
        assert.equal(beispiele.length, 6, l);
        assert.ok(beispiele.includes('Streaming'), l);
        for (const k of ['leer.titel', 'leer.text', 'leer.beispiele', 'leer.privat', 'leer.knopf']) assert.doesNotMatch(SPRACHEN[l][k], MARKEN, `${l} ${k}`);
        assert.match(SPRACHEN[l]['leer.privat'], satz[l], l);
    }
});

test('Leere Liste legt nichts an (zählt nicht auf die kostenlosen Einträge)', () => {
    const app = lies('src/app.js');
    const fn = app.slice(app.indexOf('function erzeugeLeereListe'), app.indexOf('function erzeugeAboKachel'));
    assert.doesNotMatch(fn, /saveAbo|ersetzeAlleAbos|updateAbo/);
    assert.match(fn, /btn-neues-abo'\)\.click\(\)/, 'Knopf öffnet nur das normale Formular (mit Pro-Prüfung)');
});

// ---------- Datenschutz ----------

test('Datenschutz in allen Sprachen: Per E-Mail sichern, Postfach, gespeicherter Sicherungsstand, "Später"', () => {
    for (const l of LANG) {
        const ds = SPRACHEN[l]['datenschutz.inhalt'];
        assert.ok(ds.includes(SPRACHEN[l]['daten.perMail']), `${l}: Knopfname`);
        assert.ok(ds.includes(SPRACHEN[l]['daten.erstellen']), `${l}: Sicherung erstellen`);
        assert.ok(ds.includes(SPRACHEN[l]['erinnerung.spaeter']), `${l}: Später`);
        assert.ok(ds.indexOf(SPRACHEN[l]['daten.perMail']) < ds.indexOf('<h3>3.'), `${l}: unter Abschnitt 2`);
        const s5 = ds.slice(ds.indexOf('<h3>5.'), ds.indexOf('<h3>6.'));
        assert.match(s5, /Postfach|mailbox|buzón|boîte mail|caixa de e-mail/, `${l}: Speicherdauer`);
    }
});

// ---------- Keine neue Berechtigung, Plugins eingebunden ----------

test('Android: keine neue Berechtigung, Internet bleibt entfernt, Mailprogramme nur über <queries>', () => {
    const m = lies('android/app/src/main/AndroidManifest.xml');
    const rechte = [...m.matchAll(/<uses-permission[^>]*android:name="([^"]+)"[^>]*>/g)].map((x) => x[0]);
    assert.deepEqual(rechte, ['<uses-permission android:name="android.permission.INTERNET" tools:node="remove" />']);
    assert.match(m, /<action android:name="android\.intent\.action\.SENDTO" \/>\s*<data android:scheme="mailto" \/>/);
    assert.match(lies('android/app/src/main/java/com/abowarner/pro/MainActivity.java'), /registerPlugin\(MailSicherungPlugin\.class\)/);
    const plugin = lies('android/app/src/main/java/com/abowarner/pro/MailSicherungPlugin.java');
    assert.doesNotMatch(plugin, /java\.net|HttpURLConnection|okhttp|Socket/);
    assert.match(plugin, /getCacheDir\(\)/);
});

test('iPhone: Plugin eingebunden (Projekt + Bridge), kein Netzwerkcode, keine neue Info.plist-Berechtigung', () => {
    const pbx = lies('ios/App/App.xcodeproj/project.pbxproj');
    assert.equal((pbx.match(/MailSicherungPlugin\.swift in Sources/g) || []).length, 2);
    assert.equal((pbx.match(/path = MailSicherungPlugin\.swift;/g) || []).length, 1);
    assert.match(lies('ios/App/App/SceneDelegate.swift'), /registerPluginInstance\(MailSicherungPlugin\(\)\)/);
    const swift = lies('ios/App/App/MailSicherungPlugin.swift');
    assert.match(swift, /MFMailComposeViewController/);
    assert.doesNotMatch(swift, /URLSession|NWConnection/);
    assert.match(swift, /\.cachesDirectory/);
    const plist = lies('ios/App/App/Info.plist');
    assert.doesNotMatch(plist, /NSContacts|LSApplicationQueriesSchemes/);
});

test('Sicherung zählt nur, wenn das Handy kein Abbrechen meldet (Code-Prüfung api.js)', () => {
    const api = lies('src/api.js');
    assert.match(api, /if \(ergebnis\.erfolgreich\) aendereStand\(\(stand\) => merkeSicherung\(stand, Date\.now\(\), 'datei'\)\)/);
    assert.match(api, /if \(ergebnis === 'uebergeben'\) aendereStand\(\(stand\) => merkeSicherung\(stand, Date\.now\(\), 'mail'\)\)/);
    assert.match(api, /antwort\?\.ergebnis === 'entwurf' \? 'entwurf' : 'abgebrochen'/);
});

test('Erinnerung nicht gleichzeitig mit dem Fristen-Hinweis (Code-Prüfung)', () => {
    const e = lies('src/sicherungserinnerung.js');
    assert.match(e, /if \(!erinnerung \|\| fristHinweisGezeigt\) return false;/);
    assert.match(lies('src/index.js'), /hinweisGezeigt = zeigeFaelligkeitshinweisFallsNoetig\(alleAbos\)/);
    assert.match(lies('src/index.js'), /zeigeSicherungsErinnerungFallsNoetig\(alleAbos, \{ fristHinweisGezeigt: hinweisGezeigt,/);
    assert.match(lies('src/faelligkeitshinweis.js'), /if \(roteAbos\.length === 0\) return false;/);
});
