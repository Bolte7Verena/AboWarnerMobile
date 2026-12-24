/**
 * version-220b.test.js | 2.2.0, Auftrag 2: "Bestätigung da?", Ersparnis, Bitte um
 * Bewertung (nur iPhone), App weiterempfehlen, Hinweise beim Start (höchstens einer),
 * neue Felder in Sicherung und Wiederherstellung, Nachfass-Schreiben.
 * Lauf: npm test
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { SPRACHEN, t, setzeSprache, formatiereBetrag } from '../src/i18n.js';
import { pruefeSicherung, normalisiereAbo, sicherungsInhalt } from '../src/sicherung.js';
import {
    plusTage, markiereGekuendigt, nimmKuendigungZurueck, setzeBestaetigt, beantworte,
    wartetAufBestaetigung, faelligeNachfragen, NACHFRAGE_NACH_TAGEN, SPAETER_TAGE
} from '../src/kuendigungsbestaetigung.js';
import {
    jahresBetrag, ersparnisFuerAbo, archivEintrag, normalisiereArchiv, leseArchiv,
    archivNachLoeschen, fuehreArchiveZusammen, berechneErsparnis
} from '../src/ersparnis.js';
import { ersparnisText, gekuendigtMeldung } from '../src/ersparnistexte.js';
import { darfBewertungAnfragen, ersterEintragZeit, leseBewertungsStand, MIN_EINTRAEGE, MIN_TAGE_SEIT_ERSTEM_EINTRAG, MIN_TAGE_ZWISCHEN_ANFRAGEN } from '../src/bewertung.js';
import { berechneBenachrichtigungsPlan, hasheZuId } from '../src/benachrichtigungsplan.js';
import { briefBloecke, BRIEF_FASSUNGEN } from '../src/briefe.js';

const LANG = Object.keys(SPRACHEN);
const lies = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const MARKEN = /netflix|spotify|disney|youtube|microsoft|amazon|\bprime\b|apple music|icloud\+|dazn|\bsky\b|telekom|vodafone|o2\b|adobe|dropbox|hbo|paramount|deezer|tidal|audible|mcfit|fitx|allianz|ergo\b|huk|check24|vattenfall|e\.on\b|\beon\b/i;
const NEUE_SCHLUESSEL = [
    'karte.bestaetigt', 'zuruecknehmen.knopf', 'zuruecknehmen.titel', 'zuruecknehmen.text', 'zuruecknehmen.ja',
    'gekuendigt.gespeichertTitel', 'gekuendigt.sparst', 'gekuendigt.sparstAb', 'gekuendigt.nachfrage',
    'ersparnis.summe', 'ersparnis.summe.eins', 'ersparnis.summeLaufend', 'ersparnis.summeLaufend.eins',
    'nachfrage.titel', 'nachfrage.text', 'nachfrage.ja', 'nachfrage.nein', 'nachfrage.spaeter',
    'nachfass.titel', 'nachfass.hinweis', 'datei.nachfass', 'mitteilung.bestaetigungTitel', 'mitteilung.bestaetigungText',
    'empfehlen.knopf', 'empfehlen.titel', 'empfehlen.text'
];

const d = (j, m, t_, h = 12) => new Date(j, m - 1, t_, h, 0, 0);
// Geschützte Leerzeichen in Beträgen (Intl) für den Vergleich wie normale Leerzeichen.
const n = (text) => String(text).replace(/[\u00a0\u202f]/g, ' ');
const abo = (id, extra = {}) => ({ id, name: `Musik-Abo ${id}`, kosten: 9.99, waehrung: 'EUR', turnus: 'Monatlich', kategorie: 'Musik', naechsteZahlung: '2027-01-15', kuendigungsfristTage: 14, ...extra });

// ---------- "Bestätigung da?": Regeln ----------

test('Markieren speichert den Tag der Kündigung und fragt 14 Tage später nach', () => {
    const g = markiereGekuendigt(abo('a', { bestaetigt: true }), '2027-01-14', d(2026, 12, 23));
    assert.equal(g.gekuendigt, true);
    assert.equal(g.gekuendigtZum, '2027-01-14');
    assert.equal(g.gekuendigtAm, '2026-12-23');
    assert.equal(g.bestaetigungFrageAb, '2027-01-06', 'über den Jahreswechsel');
    assert.equal(g.bestaetigt, undefined, 'alter Haken fällt weg');
    assert.equal(NACHFRAGE_NACH_TAGEN, 14);
    assert.equal(SPAETER_TAGE, 7);
    assert.deepEqual(faelligeNachfragen([g], d(2027, 1, 5)), [], 'Tag 13: noch nicht');
    assert.deepEqual(faelligeNachfragen([g], d(2027, 1, 6, 0)).map((x) => x.id), ['a'], 'Tag 14 ab Mitternacht');
    assert.deepEqual(faelligeNachfragen([g], d(2027, 3, 1)).map((x) => x.id), ['a'], 'auch viel später noch');
});

test('Kalendertage: Monatsende, 29.02., 31., Sommer- und Winterzeit', () => {
    assert.equal(plusTage('2028-02-15', 14), '2028-02-29');
    assert.equal(plusTage('2028-02-29', 14), '2028-03-14');
    assert.equal(plusTage('2027-02-20', 14), '2027-03-06');
    assert.equal(plusTage('2027-01-31', 14), '2027-02-14');
    assert.equal(plusTage('2027-03-20', 14), '2027-04-03', 'über die Sommerzeit');
    assert.equal(plusTage('2027-10-25', 7), '2027-11-01', 'über die Winterzeit');
    assert.equal(plusTage('2026-12-31', 7), '2027-01-07');
    assert.equal(plusTage('kaputt', 14), '');
    // Markiert kurz vor Mitternacht bzw. kurz nach Mitternacht: zählt der Kalendertag
    assert.equal(markiereGekuendigt(abo('a'), '', new Date(2027, 2, 27, 23, 59)).bestaetigungFrageAb, '2027-04-10');
    assert.equal(markiereGekuendigt(abo('a'), '', new Date(2027, 2, 28, 0, 1)).bestaetigungFrageAb, '2027-04-11');
});

test('Ja / Nein / Später', () => {
    const g = markiereGekuendigt(abo('a'), '2027-02-01', d(2026, 12, 1));
    const ja = beantworte(g, 'ja', d(2026, 12, 15));
    assert.equal(ja.bestaetigt, true);
    assert.equal(ja.bestaetigungFrageAb, undefined);
    assert.equal(wartetAufBestaetigung(ja), false, 'keine weitere Nachfrage');
    assert.deepEqual(faelligeNachfragen([ja], d(2028, 1, 1)), []);
    const nein = beantworte(g, 'nein', d(2026, 12, 15));
    assert.equal(nein.bestaetigungFrageAb, '2026-12-29');
    assert.equal(nein.bestaetigt, undefined);
    assert.deepEqual(faelligeNachfragen([nein], d(2026, 12, 28)), []);
    assert.equal(faelligeNachfragen([nein], d(2026, 12, 29)).length, 1, 'nach weiteren 14 Tagen erneut');
    const spaeter = beantworte(g, 'spaeter', d(2026, 12, 15));
    assert.equal(spaeter.bestaetigungFrageAb, '2026-12-22');
    assert.deepEqual(faelligeNachfragen([spaeter], d(2026, 12, 21)), [], '7 Tage Ruhe');
    assert.equal(faelligeNachfragen([spaeter], d(2026, 12, 22)).length, 1);
});

test('Haken am Eintrag: setzen und wieder wegnehmen, auch bei alten Kündigungen ohne Datum', () => {
    const g = markiereGekuendigt(abo('a'), '2027-02-01', d(2026, 12, 1));
    const an = setzeBestaetigt(g, true, d(2026, 12, 3));
    assert.equal(an.bestaetigt, true);
    assert.equal(wartetAufBestaetigung(an), false);
    const aus = setzeBestaetigt(an, false, d(2026, 12, 4));
    assert.equal(aus.bestaetigt, undefined);
    assert.equal(aus.bestaetigungFrageAb, '2026-12-18', 'Nachfrage in 14 Tagen');
    // Vor 2.2.0 gekündigt: kein gekuendigtAm -> nie fragen, Haken geht trotzdem
    const alt = abo('alt', { gekuendigt: true, gekuendigtZum: '2026-11-01' });
    assert.equal(wartetAufBestaetigung(alt), false);
    assert.deepEqual(faelligeNachfragen([alt], d(2030, 1, 1)), []);
    const altAn = setzeBestaetigt(alt, true);
    assert.equal(altAn.bestaetigt, true);
    const altAus = setzeBestaetigt(altAn, false);
    assert.equal(altAus.bestaetigt, undefined);
    assert.equal(altAus.bestaetigungFrageAb, undefined, 'auch nach dem Wegnehmen keine Nachfrage');
    assert.deepEqual(faelligeNachfragen([altAus], d(2030, 1, 1)), []);
    assert.deepEqual(berechneBenachrichtigungsPlan([altAus], d(2026, 10, 1)).filter((n) => n.title === t('mitteilung.bestaetigungTitel')), []);
});

test('Kündigung zurückgenommen: Nachfrage, Haken und Mitteilung entfallen', () => {
    const g = setzeBestaetigt(markiereGekuendigt(abo('a'), '2027-02-01', d(2026, 12, 1)), false, d(2026, 12, 2));
    const zurueck = nimmKuendigungZurueck(g);
    for (const feld of ['gekuendigt', 'gekuendigtZum', 'gekuendigtAm', 'bestaetigt', 'bestaetigungFrageAb']) assert.equal(feld in zurueck, false, feld);
    assert.equal(zurueck.name, g.name);
    assert.deepEqual(faelligeNachfragen([zurueck], d(2027, 6, 1)), []);
    const plan = berechneBenachrichtigungsPlan([zurueck], d(2026, 12, 2, 10));
    assert.ok(!plan.some((n) => n.title === t('mitteilung.bestaetigungTitel')));
});

test('Mehrere fällig: der früheste zuerst, beim Start wird nur einer gezeigt', () => {
    const a = { ...markiereGekuendigt(abo('a'), '', d(2026, 12, 1)), bestaetigungFrageAb: '2026-12-20' };
    const b = { ...markiereGekuendigt(abo('b'), '', d(2026, 12, 1)), bestaetigungFrageAb: '2026-12-10' };
    const c = { ...markiereGekuendigt(abo('c'), '', d(2026, 12, 1)), bestaetigungFrageAb: '2027-01-10' };
    assert.deepEqual(faelligeNachfragen([a, b, c], d(2026, 12, 23)).map((x) => x.id), ['b', 'a']);
    const modul = lies('src/bestaetigungsnachfrage.js');
    assert.match(modul, /const \[abo\] = faelligeNachfragen\(alleAbos, heute\);/, 'nur der erste');
});

test('Uhr zurückgestellt: kein Absturz, keine falsche Nachfrage', () => {
    // Markiert am 23.12.2026, Uhr danach auf den 01.12.2026 zurückgestellt
    const g = markiereGekuendigt(abo('a'), '2027-01-14', d(2026, 12, 23));
    assert.deepEqual(faelligeNachfragen([g], d(2026, 12, 1)), []);
    // Kaputte Daten (z.B. aus einer bearbeiteten Datei) zählen nicht
    assert.equal(wartetAufBestaetigung({ ...g, bestaetigungFrageAb: 'morgen' }), false);
    assert.equal(wartetAufBestaetigung({ ...g, gekuendigtAm: '' }), false);
    assert.equal(wartetAufBestaetigung(null), false);
});

// ---------- Mitteilung ----------

test('Mitteilung "Bestätigung da?" am Tag der Nachfrage um 9:00, nur solange sie wartet', () => {
    setzeSprache('de');
    const g = markiereGekuendigt(abo('a', { name: 'Fitnessstudio' }), '2027-03-31', d(2026, 12, 23));
    const plan = berechneBenachrichtigungsPlan([g], d(2026, 12, 23, 15));
    const m = plan.filter((n) => n.title === 'Kündigungsbestätigung');
    assert.equal(m.length, 1);
    assert.equal(m[0].at.getFullYear(), 2027);
    assert.equal(m[0].at.getMonth(), 0);
    assert.equal(m[0].at.getDate(), 6);
    assert.equal(m[0].at.getHours(), 9);
    assert.equal(m[0].body, 'Fitnessstudio: Ist die Bestätigung deiner Kündigung angekommen?');
    assert.equal(m[0].id, hasheZuId('a#bestaetigung#2027-01-06'));
    // Vertragsende-Mitteilung bleibt daneben bestehen
    assert.ok(plan.some((n) => n.title === 'Vertragsende'));
    // Haken gesetzt: weg
    assert.equal(berechneBenachrichtigungsPlan([setzeBestaetigt(g, true)], d(2026, 12, 23, 15)).filter((n) => n.title === 'Kündigungsbestätigung').length, 0);
    // Tag der Nachfrage nach 9 Uhr oder vorbei: keine Mitteilung (dann fragt die App beim Start)
    assert.equal(berechneBenachrichtigungsPlan([g], d(2027, 1, 6, 9)).filter((n) => n.title === 'Kündigungsbestätigung').length, 0);
    assert.equal(berechneBenachrichtigungsPlan([g], d(2027, 1, 6, 8)).filter((n) => n.title === 'Kündigungsbestätigung').length, 1);
    // Nach "Später": neue ID, alte ersetzt
    const spaeter = beantworte(g, 'spaeter', d(2027, 1, 6));
    const neu = berechneBenachrichtigungsPlan([spaeter], d(2027, 1, 6, 10)).filter((n) => n.title === 'Kündigungsbestätigung');
    assert.equal(neu.length, 1);
    assert.equal(neu[0].at.getDate(), 13);
    // Gelöscht: Eintrag fehlt in der Liste -> nichts geplant
    assert.deepEqual(berechneBenachrichtigungsPlan([], d(2026, 12, 23)), []);
});

test('Mitteilung nur, wenn Mitteilungen erlaubt sind (dieselbe Planung wie die übrigen)', () => {
    const f = lies('src/faelligkeitshinweis.js');
    assert.match(f, /if \(berechtigung\.display !== 'granted'\) return;/);
    // keine zweite, eigene Planung für die Bestätigung
    assert.doesNotMatch(lies('src/bestaetigungsnachfrage.js'), /LocalNotifications/);
    assert.doesNotMatch(lies('src/app.js'), /LocalNotifications/);
});

// ---------- Ersparnis ----------

test('Jahreskosten je Turnus, Kosten 0 = nichts', () => {
    assert.equal(jahresBetrag(abo('a', { kosten: 9.99 })), 119.88);
    assert.equal(jahresBetrag(abo('a', { kosten: 30, turnus: 'Vierteljährlich' })), 120);
    assert.equal(jahresBetrag(abo('a', { kosten: 50, turnus: 'Halbjährlich' })), 100);
    assert.equal(jahresBetrag(abo('a', { kosten: 79, turnus: 'Jährlich' })), 79);
    assert.equal(jahresBetrag(abo('a', { kosten: 0 })), 0);
    assert.equal(jahresBetrag(abo('a', { kosten: 0.01 })), 0.12);
    assert.equal(jahresBetrag(abo('a', { kosten: 1e12 })), 1.2e13, 'große Beträge');
    assert.equal(jahresBetrag(abo('a', { turnus: 'Wöchentlich' })), 0);
    assert.equal(ersparnisFuerAbo(abo('a', { gekuendigt: true, kosten: 0 })), null);
    assert.equal(ersparnisFuerAbo(abo('a')), null, 'nicht gekündigt');
});

test('Läuft der Vertrag noch, wird nicht behauptet, dass schon gespart ist', () => {
    const heute = d(2026, 12, 23);
    assert.equal(ersparnisFuerAbo(abo('a', { gekuendigt: true, gekuendigtZum: '2027-01-14' }), heute).laufend, true);
    assert.equal(ersparnisFuerAbo(abo('a', { gekuendigt: true, gekuendigtZum: '2026-12-23' }), heute).laufend, true, 'endet heute: läuft noch');
    assert.equal(ersparnisFuerAbo(abo('a', { gekuendigt: true, gekuendigtZum: '2026-12-22' }), heute).laufend, false);
    assert.equal(ersparnisFuerAbo(abo('a', { gekuendigt: true }), heute).laufend, false, 'ohne Vertragsende: beendet');
    for (const l of LANG) {
        setzeSprache(l);
        const laufend = gekuendigtMeldung(abo('a', { gekuendigt: true, gekuendigtZum: '2027-01-14' }), heute);
        const vorbei = gekuendigtMeldung(abo('a', { gekuendigt: true, gekuendigtZum: '2026-12-01' }), heute);
        assert.ok(laufend.startsWith(t('gekuendigt.sparstAb', { betrag: '', datum: '' }).slice(0, 8)), `${l}: ${laufend}`);
        assert.ok(laufend.includes('14') && laufend.includes('2027'), `${l}: Datum und 14 Tage`);
        assert.ok(vorbei.startsWith(t('gekuendigt.sparst', { betrag: '' }).slice(0, 3)), `${l}: ${vorbei}`);
        const null_ = gekuendigtMeldung(abo('a', { gekuendigt: true, kosten: 0, gekuendigtZum: '2027-01-14' }), heute);
        assert.equal(null_, t('gekuendigt.nachfrage', { anzahl: 14 }), `${l}: Kosten 0 -> kein Betrag`);
    }
    setzeSprache('de');
    assert.equal(n(gekuendigtMeldung(abo('a', { gekuendigt: true, gekuendigtZum: '2027-01-14' }), heute)),
        'Ab dem Vertragsende am 14.01.2027 sparst du 119,88 € im Jahr. In 14 Tagen fragt die App nach, ob die Kündigungsbestätigung da ist.');
    assert.equal(n(gekuendigtMeldung(abo('a', { gekuendigt: true, gekuendigtZum: '2026-12-01' }), heute)),
        'Du sparst 119,88 € im Jahr. In 14 Tagen fragt die App nach, ob die Kündigungsbestätigung da ist.');
    // Betrag in der Währung des Eintrags (nicht umgerechnet)
    assert.match(n(gekuendigtMeldung(abo('a', { gekuendigt: true, waehrung: 'USD', gekuendigtZum: '2026-12-01' }), heute)), /119,88 \$/);
});

test('Summe aller Kündigungen: Hauptwährung, Umrechnung mit "ca.", 0 / 1 / 2 / viele', () => {
    const heute = d(2026, 12, 23);
    setzeSprache('de');
    const g = (id, extra) => abo(id, { gekuendigt: true, gekuendigtZum: '2026-12-01', ...extra });
    assert.equal(ersparnisText(berechneErsparnis([], [], 'EUR', heute), 'EUR'), '', '0: keine Zeile');
    assert.equal(ersparnisText(berechneErsparnis([abo('x')], [], 'EUR', heute), 'EUR'), '', 'nichts gekündigt');
    assert.equal(ersparnisText(berechneErsparnis([g('a', { kosten: 0 })], [], 'EUR', heute), 'EUR'), '', 'Kosten 0');
    assert.equal(n(ersparnisText(berechneErsparnis([g('a')], [], 'EUR', heute), 'EUR')), 'Durch deine Kündigung sparst du 119,88 € im Jahr.');
    assert.equal(n(ersparnisText(berechneErsparnis([g('a'), g('b', { kosten: 79, turnus: 'Jährlich' })], [], 'EUR', heute), 'EUR')), 'Durch deine 2 Kündigungen sparst du 198,88 € im Jahr.');
    const viele = Array.from({ length: 25 }, (_, i) => g(`v${i}`, { kosten: 5, turnus: 'Vierteljährlich' }));
    assert.equal(n(ersparnisText(berechneErsparnis(viele, [], 'EUR', heute), 'EUR')), 'Durch deine 25 Kündigungen sparst du 500,00 € im Jahr.');
    // Umrechnung
    const mitDollar = berechneErsparnis([g('a'), g('b', { waehrung: 'USD', kosten: 10 })], [], 'EUR', heute);
    assert.equal(mitDollar.umgerechnet, true);
    assert.match(ersparnisText(mitDollar, 'EUR'), /^Durch deine 2 Kündigungen sparst du ca\. \d/);
    // Unbekannte Währung: nicht eingerechnet, aber gesagt
    const fremd = berechneErsparnis([g('a'), g('b', { waehrung: 'XYZ' })], [], 'EUR', heute);
    assert.equal(fremd.anzahl, 1);
    assert.match(ersparnisText(fremd, 'EUR'), /Nicht eingerechnet: XYZ/);
    // Laufend
    assert.equal(n(ersparnisText(berechneErsparnis([g('a', { gekuendigtZum: '2027-01-14' })], [], 'EUR', heute), 'EUR')),
        'Durch deine Kündigung zahlst du 119,88 € weniger im Jahr, sobald der Vertrag endet.');
    assert.equal(n(ersparnisText(berechneErsparnis([g('a', { gekuendigtZum: '2027-01-14' }), g('b')], [], 'EUR', heute), 'EUR')),
        'Durch deine 2 Kündigungen zahlst du 239,76 € weniger im Jahr, sobald alle gekündigten Verträge beendet sind.');
});

test('Alle Sätze mit Zahlen in 5 Sprachen: 1, 2 und viele, mit und ohne "ca.", laufend und beendet', () => {
    const heute = d(2026, 12, 23);
    const g = (id, extra) => abo(id, { gekuendigt: true, gekuendigtZum: '2026-12-01', ...extra });
    const faelle = {
        eins: [g('a')],
        zwei: [g('a'), g('b')],
        viele: Array.from({ length: 12 }, (_, i) => g(`v${i}`)),
        ca: [g('a'), g('b', { waehrung: 'USD' })],
        laufendEins: [g('a', { gekuendigtZum: '2027-02-01' })],
        laufendViele: [g('a', { gekuendigtZum: '2027-02-01' }), g('b'), g('c')]
    };
    for (const l of LANG) {
        setzeSprache(l);
        for (const [fall, liste] of Object.entries(faelle)) {
            const text = ersparnisText(berechneErsparnis(liste, [], 'EUR', heute), 'EUR');
            assert.ok(text.length > 20, `${l} ${fall}`);
            assert.doesNotMatch(text, /\{|\}|undefined|NaN/, `${l} ${fall}: ${text}`);
            if (fall === 'eins' || fall === 'laufendEins') assert.doesNotMatch(text, / 1 /, `${l} ${fall}: keine "1 Kündigungen"`);
            if (fall === 'zwei') assert.match(text, / 2[\s\u00a0]/, `${l}: ${text}`);
            if (fall === 'viele') assert.match(text, / 12[\s\u00a0]/, `${l}: ${text}`);
            if (fall === 'ca') assert.ok(text.includes(t('summe.ca')), `${l}: ${text}`);
            else assert.ok(!text.includes(t('summe.ca')), `${l} ${fall}: ${text}`);
            const summe = berechneErsparnis(liste, [], 'EUR', heute).jahr;
            if (fall.startsWith('laufend')) assert.equal(text, t(fall === 'laufendEins' ? 'ersparnis.summeLaufend.eins' : 'ersparnis.summeLaufend', { anzahl: liste.length, betrag: formatiereBetrag(summe, 'EUR') }), `${l}: ${text}`);
            if (fall === 'eins') assert.equal(text, t('ersparnis.summe.eins', { betrag: formatiereBetrag(summe, 'EUR') }), l);
            if (fall === 'viele') assert.equal(text, t('ersparnis.summe', { anzahl: 12, betrag: formatiereBetrag(summe, 'EUR') }), l);
        }
    }
});

test('Gelöscht: Ersparnis bleibt; zurückgenommen: zieht ab; nichts doppelt', () => {
    const heute = d(2026, 12, 23);
    const g = abo('a', { gekuendigt: true, gekuendigtZum: '2026-12-01' });
    const n = abo('n');
    // Löschen eines gekündigten Eintrags -> Archiv
    let archiv = archivNachLoeschen([], g);
    assert.deepEqual(archiv, [{ id: 'a', kosten: 9.99, waehrung: 'EUR', turnus: 'Monatlich', ende: '2026-12-01' }]);
    assert.equal(berechneErsparnis([n], archiv, 'EUR', heute).jahr, 119.88);
    // Löschen eines nicht gekündigten Eintrags -> nichts
    assert.deepEqual(archivNachLoeschen(archiv, n), archiv);
    // Ein Eintrag mit derselben id taucht wieder auf (z.B. alte Sicherung): nur einmal
    assert.equal(berechneErsparnis([g], archiv, 'EUR', heute).jahr, 119.88);
    assert.equal(berechneErsparnis([g], archiv, 'EUR', heute).anzahl, 1);
    // ... und ist dort nicht mehr gekündigt: zählt gar nicht (der Eintrag geht vor)
    assert.equal(berechneErsparnis([nimmKuendigungZurueck(g)], archiv, 'EUR', heute).anzahl, 0);
    // Zurückgenommen (ohne Löschen)
    assert.equal(berechneErsparnis([nimmKuendigungZurueck(g)], [], 'EUR', heute).jahr, 0);
    // Wieder gelöscht, diesmal nicht gekündigt: aus dem Archiv entfernt
    archiv = archivNachLoeschen(archiv, nimmKuendigungZurueck(g));
    assert.deepEqual(archiv, []);
    // Zweimal löschen derselben id: nur einmal im Archiv
    archiv = archivNachLoeschen(archivNachLoeschen([], g), g);
    assert.equal(archiv.length, 1);
    // Kosten 0 kommen nicht ins Archiv
    assert.deepEqual(archivNachLoeschen([], { ...g, kosten: 0 }), []);
    assert.equal(archivEintrag({ ...g, gekuendigt: false }), null);
});

test('Sicherung und Wiederherstellung: Ersparnis wandert mit, nichts doppelt, alte Dateien lesbar', () => {
    const heute = d(2026, 12, 23);
    const g = markiereGekuendigt(abo('a'), '2026-12-01', d(2026, 11, 1));
    const b = setzeBestaetigt(markiereGekuendigt(abo('b'), '2027-03-01', d(2026, 12, 1)), true);
    const archiv = archivNachLoeschen([], abo('weg', { gekuendigt: true, kosten: 20, turnus: 'Jährlich' }));
    // Ohne Archiv: genau das alte Array-Format
    const ohne = sicherungsInhalt([g, b], []);
    assert.ok(Array.isArray(JSON.parse(ohne)));
    // Mit Archiv: Objekt, "abos" lesen auch ältere Versionen (2.0.2 bis 2.1.0 akzeptieren {abos})
    const mit = sicherungsInhalt([g, b], archiv);
    const daten = JSON.parse(mit);
    assert.equal(daten.app, 'abo-warner-pro');
    assert.equal(daten.version, 2);
    assert.equal(daten.abos.length, 2);
    assert.equal(daten.ersparnis.length, 1);
    // Archiv mit id eines noch vorhandenen Eintrags wird nicht mitgeschrieben
    assert.ok(Array.isArray(JSON.parse(sicherungsInhalt([g], archivNachLoeschen([], g)))));
    // Einlesen
    const r = pruefeSicherung(mit);
    assert.ok(r.ok);
    assert.deepEqual(r.ersparnis, archiv);
    assert.equal(r.abos[0].gekuendigtAm, '2026-11-01');
    assert.equal(r.abos[0].bestaetigungFrageAb, '2026-11-15');
    assert.equal(r.abos[1].bestaetigt, true);
    assert.equal(r.abos[1].bestaetigungFrageAb, undefined);
    // Ältere Datei (Array): ersparnis leer
    assert.deepEqual(pruefeSicherung(ohne).ersparnis, []);
    // Zusammenführen nach dem Wiederherstellen: jede id nur einmal
    const zusammen = fuehreArchiveZusammen(archiv, r.ersparnis);
    assert.equal(zusammen.length, 1);
    const summe = berechneErsparnis(r.abos, zusammen, 'EUR', heute);
    assert.equal(summe.anzahl, 3);
    assert.equal(summe.jahr, Math.round((119.88 + 119.88 + 20) * 100) / 100);
    // Zweimal dieselbe Sicherung einspielen: gleiche Summe
    const zweimal = fuehreArchiveZusammen(zusammen, r.ersparnis);
    assert.equal(berechneErsparnis(r.abos, zweimal, 'EUR', heute).jahr, summe.jahr);
    // Kaputtes Archiv in der Datei: Abos trotzdem lesbar, Archiv leer
    const kaputt = JSON.stringify({ abos: [g], ersparnis: 'quatsch' });
    assert.ok(pruefeSicherung(kaputt).ok);
    assert.deepEqual(pruefeSicherung(kaputt).ersparnis, []);
    assert.deepEqual(normalisiereArchiv([{ id: 'x', kosten: -5, turnus: 'Monatlich' }, { id: '', kosten: 5, turnus: 'Monatlich' }, { id: 'y', kosten: 5, turnus: 'Täglich' }, null, 7]), []);
    assert.deepEqual(leseArchiv('kaputt{'), []);
    assert.deepEqual(leseArchiv(''), []);
});

test('Neue Felder beim Einlesen: nur mit "gekündigt", Daten geprüft', () => {
    const basis = abo('a');
    assert.equal(normalisiereAbo({ ...basis, gekuendigtAm: '2026-12-01', bestaetigt: true, bestaetigungFrageAb: '2026-12-15' }).gekuendigtAm, undefined, 'nicht gekündigt: fällt weg');
    const n = normalisiereAbo({ ...basis, gekuendigt: true, gekuendigtAm: 'gestern', bestaetigungFrageAb: '2026-12-15' });
    assert.equal(n.gekuendigtAm, undefined);
    assert.equal(n.bestaetigungFrageAb, undefined, 'ohne gültiges gekuendigtAm keine Nachfrage');
    const h = normalisiereAbo({ ...basis, gekuendigt: true, bestaetigt: 'ja' });
    assert.equal(h.bestaetigt, undefined, 'nur true zählt');
    const ok = normalisiereAbo({ ...basis, gekuendigt: true, gekuendigtAm: '2026-12-01T10:00:00Z', bestaetigungFrageAb: '2026-12-15' });
    assert.equal(ok.gekuendigtAm, '2026-12-01');
    assert.equal(ok.bestaetigungFrageAb, '2026-12-15');
});

// ---------- Bitte um Bewertung ----------

test('Bewertung: nur iPhone, ab 3 Einträgen, 21 Tage nach dem ersten, höchstens alle 120 Tage', () => {
    const jetzt = d(2027, 3, 1).getTime();
    const vor = (tage) => { const x = d(2027, 3, 1); x.setDate(x.getDate() - tage); return x.getTime(); };
    const basis = { plattform: 'ios', anzahl: 3, ersterEintrag: vor(21), letzteAnfrage: null, jetzt };
    assert.equal(darfBewertungAnfragen(basis), true);
    assert.equal(darfBewertungAnfragen({ ...basis, plattform: 'android' }), false, 'Android: nicht eingebaut');
    assert.equal(darfBewertungAnfragen({ ...basis, plattform: 'web' }), false);
    assert.equal(darfBewertungAnfragen({ ...basis, anzahl: 2 }), false);
    assert.equal(darfBewertungAnfragen({ ...basis, anzahl: 0 }), false);
    assert.equal(darfBewertungAnfragen({ ...basis, anzahl: 250 }), true);
    assert.equal(darfBewertungAnfragen({ ...basis, ersterEintrag: vor(20) }), false);
    assert.equal(darfBewertungAnfragen({ ...basis, ersterEintrag: null }), false);
    assert.equal(darfBewertungAnfragen({ ...basis, letzteAnfrage: vor(119) }), false);
    assert.equal(darfBewertungAnfragen({ ...basis, letzteAnfrage: vor(120) }), true);
    assert.equal(MIN_EINTRAEGE, 3);
    assert.equal(MIN_TAGE_SEIT_ERSTEM_EINTRAG, 21);
    assert.equal(MIN_TAGE_ZWISCHEN_ANFRAGEN, 120);
});

test('Bewertung: Uhr zurückgestellt, Zeitumstellung, Jahreswechsel', () => {
    const jetzt = d(2027, 1, 5).getTime();
    // Letzte Anfrage "in der Zukunft" (Uhr zurückgestellt): nicht fragen
    assert.equal(darfBewertungAnfragen({ plattform: 'ios', anzahl: 5, ersterEintrag: d(2026, 1, 1).getTime(), letzteAnfrage: d(2027, 6, 1).getTime(), jetzt }), false);
    // Erster Eintrag "in der Zukunft": nicht fragen
    assert.equal(darfBewertungAnfragen({ plattform: 'ios', anzahl: 5, ersterEintrag: d(2027, 2, 1).getTime(), letzteAnfrage: null, jetzt }), false);
    // Über den Jahreswechsel: 15.12. + 21 Kalendertage = 05.01.
    assert.equal(darfBewertungAnfragen({ plattform: 'ios', anzahl: 3, ersterEintrag: d(2026, 12, 15, 23).getTime(), letzteAnfrage: null, jetzt: d(2027, 1, 5, 0).getTime() + 60000 }), true);
    assert.equal(darfBewertungAnfragen({ plattform: 'ios', anzahl: 3, ersterEintrag: d(2026, 12, 15, 23).getTime(), letzteAnfrage: null, jetzt: d(2027, 1, 4, 23).getTime() }), false);
    // Über die Sommerzeit (Stunde fehlt): 10.03. + 21 = 31.03.
    assert.equal(darfBewertungAnfragen({ plattform: 'ios', anzahl: 3, ersterEintrag: d(2027, 3, 10, 0).getTime() + 60000, letzteAnfrage: null, jetzt: d(2027, 3, 31, 0).getTime() + 60000 }), true);
    // Erster Eintrag: das frühere von Abo-ID und Sicherungsstand
    const abos = [{ id: `abo_${d(2026, 6, 1).getTime()}` }, { id: 'abo_kaputt' }];
    assert.equal(ersterEintragZeit(abos, d(2026, 9, 1).getTime(), jetzt), d(2026, 6, 1).getTime());
    assert.equal(ersterEintragZeit([], null, jetzt), null);
    assert.equal(ersterEintragZeit([], d(2026, 9, 1).getTime(), jetzt), d(2026, 9, 1).getTime());
    assert.deepEqual(leseBewertungsStand('kaputt'), { letzteAnfrage: null });
    assert.deepEqual(leseBewertungsStand('{"letzteAnfrage":-1}'), { letzteAnfrage: null });
});

test('Bewertung: nur nach dem Speichern eines neuen Eintrags, nie beim Start oder neben einem Hinweis', () => {
    const index = lies('src/index.js');
    const app = lies('src/app.js');
    // Einziger Aufruf: nach erfolgreichem Speichern und Schließen des Formulars
    assert.equal((index.match(/frageBewertungNachSpeichern\(\)/g) || []).length, 1);
    assert.match(index, /if \(await neuesAboSpeichern\(\)\) \{\s*schliesseAboModal\(\);[\s\S]{0,120}frageBewertungNachSpeichern\(\);/);
    assert.equal((app.match(/bewertung\.anfragen/g) || []).length, 1);
    const fn = app.slice(app.indexOf('export function frageBewertungNachSpeichern'));
    assert.match(fn, /document\.hidden/, 'nicht im Hintergrund');
    assert.match(fn, /\.faelligkeit-toast, \.modal-overlay:not\(\[hidden\]\)/, 'kein anderer Hinweis');
    assert.match(fn, /matches\('input, select, textarea'\)/, 'nicht beim Tippen');
    // Kein eigener Text: keine Sprachschlüssel für eine Bewertungsbitte. Erlaubt sind nur
    // der Knopf "App bewerten" und seine Fehlermeldung (Store-Seite, ab 2.2.0 Ergänzung).
    const KNOPF = ['bewerten.knopf', 'bewerten.fehlerTitel', 'bewerten.fehlerText'];
    for (const l of LANG) assert.deepEqual(Object.keys(SPRACHEN[l]).filter((k) => /bewert|rating|review/i.test(k)), KNOPF, l);
    assert.doesNotMatch(fn.slice(0, fn.indexOf('\n}\n')), /bewerten\./, 'Apple-Fenster ohne eigenen Text');
    // iPhone: offizielles Fenster von Apple, iOS 15 mit Ausweichweg
    const swift = lies('ios/App/App/BewertungPlugin.swift');
    assert.match(swift, /AppStore\.requestReview\(in: szene\)/);
    assert.match(swift, /SKStoreReviewController\.requestReview\(in: szene\)/);
    assert.match(swift, /#available\(iOS 16\.0, \*\)/);
    assert.match(lies('ios/App/App/SceneDelegate.swift'), /registerPluginInstance\(BewertungPlugin\(\)\)/);
    const pbx = lies('ios/App/App.xcodeproj/project.pbxproj');
    assert.equal((pbx.match(/BewertungPlugin\.swift/g) || []).length, (pbx.match(/MailSicherungPlugin\.swift/g) || []).length, 'eingetragen wie MailSicherung');
});

test('Android: keine Bewertungs-Bibliothek, keine neue Berechtigung', () => {
    const gradle = lies('android/app/build.gradle');
    assert.doesNotMatch(gradle, /play:review|play-review|com\.google\.android\.play:(review|core)/);
    assert.doesNotMatch(lies('package.json'), /rate|review/i);
    const manifest = lies('android/app/src/main/AndroidManifest.xml');
    const rechte = manifest.match(/<uses-permission[^>]*>/g) || [];
    assert.deepEqual(rechte, ['<uses-permission android:name="android.permission.INTERNET" tools:node="remove" />'], 'nur das Entfernen von INTERNET');
    assert.equal(fs.existsSync(new URL('../android/app/src/main/java/com/abowarner/pro/BewertungPlugin.java', import.meta.url)), false);
});

// ---------- App weiterempfehlen ----------

test('Weiterempfehlen: Teilen-Menü mit Text und Adresse, kein Preis, kein "kostenlos", keine Marken', () => {
    const preis = /\d+[,.]\d{2}|€|\$|£|R\$|kostenlos|gratis|gratuit|free\b|grátis|kostenpflichtig|preis|price|precio|prix|preço|pro\b.*unbegrenzt/i;
    for (const l of LANG) {
        const s = SPRACHEN[l];
        assert.doesNotMatch(s['empfehlen.text'], preis, l);
        assert.doesNotMatch(s['empfehlen.text'], MARKEN, l);
        assert.ok(s['empfehlen.text'].length <= 200, `${l}: kurz`);
        assert.ok(s['empfehlen.knopf'].length <= 30, `${l}: Knopf kurz`);
    }
    const api = lies('src/api.js');
    assert.match(api, /export const WEBSEITE = 'https:\/\/abo-warner-pro\.com';/);
    assert.match(api, /Share\.share\(\{ \.\.\.inhalt, dialogTitle: t\('empfehlen\.titel'\) \}\)/);
    const html = lies('src/index.html');
    const fuss = html.slice(html.indexOf('<div class="footer-von">'), html.indexOf('</footer>'));
    assert.match(fuss, /id="btn-weiterempfehlen"/, 'unten beim Bereich von AppVektor');
    const modul = lies('src/weiterempfehlen.js');
    assert.doesNotMatch(modul, /setTimeout|setInterval|localStorage/, 'kein Aufploppen, keine Belohnung');
});

// ---------- App bewerten (Store-Seite, Android und iPhone) ----------

test('App bewerten: Knopf neben Weiterempfehlen, kurze Texte, keine Bitte um gute Bewertung, kein Preis', () => {
    const bitte = /gut|gute|5 Sterne|Sterne|good|great|stars?\b|buena|estrellas|bonne|étoiles|boa|estrelas|bitte|please|por favor|s’il vous plaît|kostenlos|gratis|gratuit|free\b|grátis|€|\$/i;
    for (const l of LANG) {
        const s = SPRACHEN[l];
        for (const k of ['bewerten.knopf', 'bewerten.fehlerTitel', 'bewerten.fehlerText']) {
            assert.ok(typeof s[k] === 'string' && s[k].length > 3, `${l} ${k}`);
            assert.doesNotMatch(s[k], bitte, `${l} ${k}`);
            assert.doesNotMatch(s[k], MARKEN, `${l} ${k}`);
        }
        assert.ok(s['bewerten.knopf'].length <= 30, `${l}: Knopf kurz`);
        assert.ok(s['bewerten.fehlerText'].length <= 200, `${l}: Meldung kurz`);
        if (l === 'fr') assert.doesNotMatch(s['bewerten.fehlerText'] + s['bewerten.knopf'], / [:;?!»]|« /, 'FR: geschützte Leerzeichen');
    }
    const html = lies('src/index.html');
    const fuss = html.slice(html.indexOf('<div class="footer-von">'), html.indexOf('</footer>'));
    assert.match(fuss, /id="btn-weiterempfehlen"[^\n]*\n[^\n]*\n\s*<button type="button" id="btn-app-bewerten" class="footer-link-btn footer-empfehlen" data-i18n="bewerten\.knopf"><\/button>/, 'direkt neben Weiterempfehlen, gleich dezent');
    const modul = lies('src/weiterempfehlen.js');
    assert.doesNotMatch(modul, /setTimeout|setInterval|localStorage/, 'kein Aufploppen');
    assert.match(modul, /if \(!geoeffnet\) await zeigeMeldung\(\{ titel: t\('bewerten\.fehlerTitel'\), text: t\('bewerten\.fehlerText'\) \}\)/);
    assert.match(lies('src/index.js'), /initAppBewerten\(\);/);
    const api = lies('src/api.js');
    assert.match(api, /const StoreSeite = registerPlugin\('StoreSeite'\);/);
    assert.match(api, /if \(!Capacitor\.isNativePlatform\(\)\) return \{ geoeffnet: false \};/, 'Browser: Meldung statt nichts');
    assert.match(api, /return \{ geoeffnet: antwort\?\.geoeffnet === true \};/);
    // Das automatische Apple-Fenster bleibt wie gebaut (nur iPhone)
    assert.match(lies('src/bewertung.js'), /plattform !== 'ios'|plattform === 'ios'/);
});

test('App bewerten Android: nur market:// und ersatzweise Play-Webadresse, keine Bibliothek, keine Berechtigung', () => {
    const java = lies('android/app/src/main/java/com/abowarner/pro/StoreSeitePlugin.java');
    assert.match(java, /STORE_APP = "market:\/\/details\?id=com\.abowarner\.pro";/);
    assert.match(java, /STORE_WEB = "https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.abowarner\.pro";/);
    assert.match(java, /versuche\(STORE_APP\) \|\| versuche\(STORE_WEB\)/, 'erst Store-App, dann Webadresse');
    assert.match(java, /catch \(ActivityNotFoundException \| SecurityException e\)/);
    assert.doesNotMatch(java, /getString\(|getPackageName|review|ReviewManager|HttpURLConnection|URL\(/, 'feste Adressen, kein Netzwerk, keine Review-Bibliothek');
    assert.match(lies('android/app/src/main/java/com/abowarner/pro/MainActivity.java'), /registerPlugin\(StoreSeitePlugin\.class\);/);
    const gradle = lies('android/app/build.gradle');
    assert.doesNotMatch(gradle, /play:review|play-core|com\.google\.android\.play/, 'keine Bewertungs-Bibliothek');
    const manifest = lies('android/app/src/main/AndroidManifest.xml');
    assert.deepEqual(manifest.match(/<uses-permission[^>]*>/g) || [], ['<uses-permission android:name="android.permission.INTERNET" tools:node="remove" />']);
    assert.doesNotMatch(manifest, /market/, 'kein <queries> nötig');
});

test('App bewerten iPhone: nur die Seite im App Store zum Bewerten, eingebunden, kein StoreKit', () => {
    const swift = lies('ios/App/App/StoreSeitePlugin.swift');
    assert.match(swift, /static let adresse = "https:\/\/apps\.apple\.com\/app\/id6824655836\?action=write-review"/);
    assert.match(swift, /UIApplication\.shared\.open\(url, options: \[:\], completionHandler: \{ erfolg in\s*call\.resolve\(\["geoeffnet": erfolg\]\)/);
    assert.doesNotMatch(swift, /import StoreKit|URLSession|requestReview/);
    assert.match(lies('ios/App/App/SceneDelegate.swift'), /registerPluginInstance\(StoreSeitePlugin\(\)\)/);
    const pbx = lies('ios/App/App.xcodeproj/project.pbxproj');
    assert.equal((pbx.match(/StoreSeitePlugin\.swift in Sources/g) || []).length, 2);
    assert.equal((pbx.match(/path = StoreSeitePlugin\.swift;/g) || []).length, 1);
    assert.equal((pbx.match(/^\t\tA11E00032F00000000000001 /gm) || []).length, 1, 'ID nur einmal definiert');
    assert.equal((pbx.match(/^\t\tA11E00032F00000000000002 /gm) || []).length, 1, 'ID nur einmal definiert');
    // BewertungPlugin (Apple-Fenster) unverändert eingebunden
    assert.match(lies('ios/App/App/SceneDelegate.swift'), /registerPluginInstance\(BewertungPlugin\(\)\)/);
});

test('App bewerten: Satz im Datenschutz in 5 Sprachen', () => {
    for (const l of LANG) {
        const s = SPRACHEN[l];
        const ds = s['datenschutz.inhalt'];
        const knopf = s['bewerten.knopf'];
        assert.ok(ds.includes(knopf), `${l}: Knopfname im Datenschutz`);
        assert.match(ds, /App Store/, l);
        assert.match(ds, /Google Play/, l);
    }
});

// ---------- Hinweise beim Start ----------

test('Beim Start höchstens ein Hinweis: Danke, offene Frage zur Sicherung, Fristen, Bestätigung da?, alte Sicherung', () => {
    const index = lies('src/index.js');
    const start = index.slice(index.indexOf('// 6. Hinweise beim Start'), index.indexOf('// 7. Native Benachrichtigungen'));
    const pos = (muster) => start.search(muster);
    const danke = pos(/dankFaellig = dankFaellig \|\| window\.api\.pro\.info\(\)\.dankFaellig/);
    // Danke schon offen (Store hat während des Zeichnens geantwortet) oder eine andere Meldung offen
    assert.match(start, /let dankFaellig = dankAktiv\(\) \|\| !!document\.querySelector\('\.modal-overlay:not\(\[hidden\]\)'\);/);
    const frage = pos(/hinweisGezeigt = zeigeOffeneSicherungsfrageFallsNoetig\(\)/);
    const frist = pos(/hinweisGezeigt = zeigeFaelligkeitshinweisFallsNoetig/);
    const nachfrage = pos(/hinweisGezeigt = zeigeBestaetigungsNachfrageFallsNoetig/);
    const sicherung = pos(/zeigeSicherungsErinnerungFallsNoetig\(alleAbos, \{ fristHinweisGezeigt: hinweisGezeigt/);
    assert.ok(danke >= 0 && danke < frage && frage < frist && frist < nachfrage && nachfrage < sicherung, `${danke} ${frage} ${frist} ${nachfrage} ${sicherung}`);
    assert.match(start, /let hinweisGezeigt = dankFaellig;\s*(\/\/[^\n]*\n\s*)*if \(!hinweisGezeigt\) \{/);
    assert.equal((start.match(/if \(!hinweisGezeigt\)/g) || []).length, 3);
    // Danke kommt am Ende und nie neben einem Hinweis, auch nicht später über den Store
    assert.match(index, /zeigeDankFallsFaellig\(\);\s*\} catch/);
    assert.match(lies('src/pro-dialog.js'), /document\.querySelector\('\.modal-overlay:not\(\[hidden\]\), \.faelligkeit-toast'\)\) return;/);
    // Jeder Hinweis prüft selbst noch einmal
    assert.match(lies('src/bestaetigungsnachfrage.js'), /document\.querySelector\('\.faelligkeit-toast, \.modal-overlay:not\(\[hidden\]\)'\)\) return false;/);
    assert.match(lies('src/sicherungserinnerung.js'), /if \(!erinnerung \|\| fristHinweisGezeigt\) return false;/);
});

// ---------- Nachfass-Schreiben ----------

test('Nachfass-Schreiben in jeder Fassung: Datum der Kündigung, Bitte um Bestätigung und Vertragsende', () => {
    const angaben = { absender: ['Max Muster', 'Weg 1', '12345 Musterstadt', ''], empfaenger: 'Musterfirma', name: 'Max Muster', email: '', plzOrt: '12345 Musterstadt', vertrag: 'V-1', kunde: '', abo: 'Musik-Abo' };
    const ende = { de: /Vertrag endet/, 'en-GB': /contract ends/, 'en-US': /contract ends/, 'es-ES': /fecha de finalización/, 'es-LA': /fecha de terminación/, 'fr-FR': /date de fin/, 'fr-BE': /date de fin/, 'fr-CH': /date de fin/, 'fr-CA': /date de fin/, 'pt-BR': /data de encerramento/, 'pt-PT': /respetiva data/ };
    const kuendigung = briefBloecke('de', angaben, d(2026, 12, 23)).find((b) => b.art === 'kern').text;
    for (const f of BRIEF_FASSUNGEN) {
        const sprache = f.slice(0, 2);
        setzeSprache(sprache === 'en' || sprache === 'es' || sprache === 'fr' || sprache === 'pt' ? sprache : 'de');
        const b = briefBloecke(f, angaben, d(2026, 12, 23), false, { gekuendigtAm: d(2026, 12, 1) });
        const text = (art) => (b.find((x) => x.art === art) || { text: '' }).text;
        assert.match(text('kern'), /1(er)?[ .\/]|December 1|1 de dez|01\.12\.2026|01\/12\/2026/, `${f}: Datum: ${text('kern')}`);
        assert.match(text('kern'), /2026/, f);
        assert.match(text('bestaetigung'), ende[f], `${f}: ${text('bestaetigung')}`);
        assert.ok(text('betreff').includes('Musik-Abo') && text('betreff').includes('V-1'), f);
        assert.ok(b.some((x) => x.art === 'unterschrift'), f);
        // E-Mail nur, wenn angegeben
        const mitMail = briefBloecke(f, { ...angaben, email: 'max@example.org' }, d(2026, 12, 23), false, { gekuendigtAm: d(2026, 12, 1) });
        assert.ok(mitMail.find((x) => x.art === 'bestaetigung').text.includes('max@example.org'), f);
        assert.ok(!text('bestaetigung').includes('@'), f);
        // Ohne gespeichertes Datum: Satz ohne Datum, nichts kaputt
        const ohne = briefBloecke(f, angaben, d(2026, 12, 23), false, { gekuendigtAm: null }).find((x) => x.art === 'kern').text;
        assert.doesNotMatch(ohne, /undefined|null|\{|2026/, `${f}: ${ohne}`);
        assert.ok(/^[A-ZÀ-Ýa-zé]/.test(ohne), f);
    }
    setzeSprache('de');
    const de = briefBloecke('de', angaben, d(2026, 12, 23), false, { gekuendigtAm: d(2026, 12, 1) });
    assert.equal(de.find((x) => x.art === 'kern').text, 'am 01.12.2026 habe ich den oben genannten Vertrag gekündigt. Eine Bestätigung der Kündigung habe ich bisher nicht erhalten.');
    assert.notEqual(de.find((x) => x.art === 'kern').text, kuendigung);
    // Das normale Kündigungsschreiben bleibt unverändert
    assert.equal(briefBloecke('de', angaben, d(2026, 12, 23)).find((x) => x.art === 'kern').text, 'hiermit kündige ich den oben genannten Vertrag fristgerecht zum nächstmöglichen Zeitpunkt.');
});

test('Nachfass-Fenster: gleiches Fenster ohne "Als gekündigt markieren", kopieren und als PDF teilen', () => {
    const k = lies('src/kuendigungsschreiben.js');
    assert.match(k, /export function oeffneKuendigungsschreibenModal\(abo, \{ nachfass = false \} = \{\}\)/);
    assert.match(k, /\$\{nachfass \? '' : `<button type="button" class="btn btn-outline btn-sm mark-cancelled-btn">/);
    assert.match(k, /copy-btn/);
    assert.match(k, /export-schreiben-btn/);
    assert.match(lies('src/app.js'), /if \(neu && antwort === 'nein'\) oeffneKuendigungsschreibenModal\(neu, \{ nachfass: true \}\);/);
});

// ---------- Texte ----------

test('Neue Texte in allen 5 Sprachen, ohne Marken, Französisch mit geschützten Leerzeichen', () => {
    for (const l of LANG) {
        for (const k of NEUE_SCHLUESSEL) {
            assert.equal(typeof SPRACHEN[l][k], 'string', `${l} ${k}`);
            assert.ok(SPRACHEN[l][k].trim().length > 0, `${l} ${k}`);
            assert.doesNotMatch(SPRACHEN[l][k], MARKEN, `${l} ${k}`);
        }
        assert.doesNotMatch(SPRACHEN[l]['nachfrage.text'], /\{(?!name\}|datum\})/, l);
    }
    for (const k of [...NEUE_SCHLUESSEL, 'hilfe.inhalt', 'datenschutz.inhalt']) {
        assert.doesNotMatch(SPRACHEN.fr[k], / [:;?!»]|« /, `fr ${k}`);
    }
    // Dateiname ohne Sonderzeichen
    for (const l of LANG) assert.match(SPRACHEN[l]['datei.nachfass'], /^[A-Za-z-]+$/, l);
});

test('Hilfe: "Was passiert nach dem Kündigen?" mit den echten Knopfnamen; Datenschutz ergänzt', () => {
    const fragen = (html) => [...html.matchAll(/<details class="hilfe-frage">\s*<summary>([\s\S]*?)<\/summary>\s*<div class="hilfe-antwort">([\s\S]*?)<\/div>\s*<\/details>/g)].map((m) => ({ frage: m[1].trim(), antwort: m[2] }));
    for (const l of LANG) {
        const s = SPRACHEN[l];
        const f = fragen(s['hilfe.inhalt']);
        const neu = f[8].antwort;
        for (const k of ['karte.bestaetigt', 'nachfrage.ja', 'nachfrage.nein', 'nachfrage.spaeter', 'zuruecknehmen.knopf', 'knopf.bearbeiten', 'brief.markieren']) {
            assert.ok(neu.includes(s[k]), `${l}: ${k} "${s[k]}"`);
        }
        assert.match(neu, /\b14\b/, l);
        assert.match(neu, /\b7\b/, l);
        assert.ok(f[6].antwort.includes(f[8].frage), `${l}: Verweis aus "Wann erinnert"`);
        const ds = s['datenschutz.inhalt'];
        assert.ok(ds.includes(s['empfehlen.knopf']), `${l}: Weiterempfehlen`);
        assert.ok(ds.includes('abo-warner-pro.com'), l);
        assert.match(ds, /Apple/, l);
        assert.ok(ds.indexOf(s['empfehlen.knopf']) < ds.indexOf('<h3>3.'), `${l}: unter Abschnitt 2`);
        const s5 = ds.slice(ds.indexOf('<h3>5.'), ds.indexOf('<h3>6.'));
        assert.ok(s5.length > ds.slice(0, 10).length, l);
    }
});

// ---------- Zeitzonen (eigener Prozess je Zone) ----------

const PROGRAMM = `
const k = await import(process.env.BASIS + 'kuendigungsbestaetigung.js');
const e = await import(process.env.BASIS + 'ersparnis.js');
const b = await import(process.env.BASIS + 'benachrichtigungsplan.js');
const abo = { id: 'a', name: 'A', kosten: 10, waehrung: 'EUR', turnus: 'Monatlich', kategorie: 'Sport', naechsteZahlung: '2027-04-15', kuendigungsfristTage: 14 };
const g = k.markiereGekuendigt(abo, '2027-04-30', new Date(2027, 2, 20, 23, 30));
const plan = b.berechneBenachrichtigungsPlan([g], new Date(2027, 2, 20, 23, 45)).filter((n) => n.id === b.hasheZuId('a#bestaetigung#2027-04-03'));
const silvester = k.markiereGekuendigt(abo, '2027-01-31', new Date(2026, 11, 31, 23, 59));
console.log(JSON.stringify({
    am: g.gekuendigtAm,
    frageAb: g.bestaetigungFrageAb,
    tag13: k.faelligeNachfragen([g], new Date(2027, 3, 2, 23, 59)).length,
    tag14: k.faelligeNachfragen([g], new Date(2027, 3, 3, 0, 0)).length,
    mitteilung: plan.length === 1 && plan[0].at.getHours() === 9 && plan[0].at.getDate() === 3,
    silvester: silvester.bestaetigungFrageAb,
    laufendAmEnde: e.ersparnisFuerAbo(g, new Date(2027, 3, 30, 23, 59)).laufend,
    vorbeiDanach: e.ersparnisFuerAbo(g, new Date(2027, 4, 1, 0, 1)).laufend
}));
`;

for (const zone of ['Europe/Berlin', 'America/New_York', 'America/Sao_Paulo', 'Pacific/Auckland', 'Pacific/Kiritimati', 'Pacific/Pago_Pago']) {
    test(`Zeitzone ${zone}: Nachfrage am richtigen Tag, auch über Sommerzeit und Jahreswechsel`, () => {
        const lauf = spawnSync(process.execPath, ['--input-type=module', '-e', PROGRAMM], {
            encoding: 'utf8',
            env: { ...process.env, TZ: zone, BASIS: new URL('../src/', import.meta.url).href }
        });
        assert.equal(lauf.status, 0, lauf.stderr);
        assert.deepEqual(JSON.parse(lauf.stdout), {
            am: '2027-03-20', frageAb: '2027-04-03', tag13: 0, tag14: 1, mitteilung: true,
            silvester: '2027-01-14', laufendAmEnde: true, vorbeiDanach: false
        });
    });
}
