/**
 * statistik-filter.test.js | Übersichtskacheln (Anzahl, Kosten pro Monat/Jahr)
 * rechnen mit derselben gefilterten Liste wie die Abo-Liste (Suche + Kategorie).
 * Ohne Filter und Suche zählen alle Abos. Datumsangaben relativ zu heute.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { filtereAbos, berechneStatistiken } from '../src/calculator.js';

function inTagen(tage) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + tage);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const abo = (name, kategorie, kosten, turnus = 'Monatlich', extra = {}) => ({
    id: name, name, kategorie, kosten, waehrung: 'EUR', turnus,
    naechsteZahlung: inTagen(40), kuendigungsfristTage: 1, gekuendigt: false, ...extra
});

const ABOS = [
    abo('Film-Streaming', 'Streaming', 10),
    abo('Serien-Abo', 'Streaming', 15),
    abo('Fitnessstudio', 'Sport', 30),
    abo('Cloud-Speicher', 'Software', 120, 'Jährlich')
];

test('ohne Filter und Suche: Kacheln zählen alle Abos', () => {
    const sichtbar = filtereAbos(ABOS, '', 'Alle');
    assert.equal(sichtbar.length, 4);
    const s = berechneStatistiken(sichtbar, ABOS, 'EUR');
    assert.equal(s.aktiveAnzahl, 4);
    assert.equal(s.summen.monat, 10 + 15 + 30 + 10);
    assert.equal(s.summen.jahr, (10 + 15 + 30) * 12 + 120);
});

test('Kategorie-Filter aktiv: nur die Summe der gefilterten Abos', () => {
    const sichtbar = filtereAbos(ABOS, '', 'Streaming');
    assert.deepEqual(sichtbar.map((a) => a.name), ['Film-Streaming', 'Serien-Abo']);
    const s = berechneStatistiken(sichtbar, ABOS, 'EUR');
    assert.equal(s.aktiveAnzahl, 2);
    assert.equal(s.summen.monat, 25);
    assert.equal(s.summen.jahr, 300);
});

test('Suche aktiv (ohne Groß-/Kleinschreibung): nur die gefundenen Abos', () => {
    const sichtbar = filtereAbos(ABOS, 'FITNESS', 'Alle');
    const s = berechneStatistiken(sichtbar, ABOS, 'EUR');
    assert.equal(s.aktiveAnzahl, 1);
    assert.equal(s.summen.monat, 30);
    assert.equal(s.summen.jahr, 360);
});

test('Suche und Kategorie zusammen; kein Treffer ergibt 0', () => {
    assert.equal(berechneStatistiken(filtereAbos(ABOS, 'serien', 'Streaming'), ABOS, 'EUR').summen.monat, 15);
    const leer = berechneStatistiken(filtereAbos(ABOS, 'serien', 'Sport'), ABOS, 'EUR');
    assert.equal(leer.aktiveAnzahl, 0);
    assert.equal(leer.summen.monat, 0);
    assert.equal(leer.summen.jahr, 0);
});

test('beendete Verträge zählen auch im Filter nicht mit', () => {
    const mitBeendetem = [...ABOS, abo('Altes Streaming', 'Streaming', 99, 'Monatlich', { gekuendigt: true, gekuendigtZum: inTagen(-5) })];
    const s = berechneStatistiken(filtereAbos(mitBeendetem, '', 'Streaming'), mitBeendetem, 'EUR');
    assert.equal(s.aktiveAnzahl, 2);
    assert.equal(s.summen.monat, 25);
});

test('Fristen fällig zählt weiter über alle Abos, auch bei aktivem Filter', () => {
    // Zahlung in 40 Tagen, Frist 35 Tage: Kündigung nur noch 5 Tage möglich (rote Karte)
    const dringend = abo('Handyvertrag', 'Telekommunikation', 20, 'Monatlich', { naechsteZahlung: inTagen(40), kuendigungsfristTage: 35 });
    const alle = [...ABOS, dringend];
    const ohne = berechneStatistiken(filtereAbos(alle, '', 'Alle'), alle, 'EUR').kritischeAnzahl;
    const mit = berechneStatistiken(filtereAbos(alle, '', 'Streaming'), alle, 'EUR').kritischeAnzahl;
    assert.ok(ohne >= 1, 'Testdaten müssen eine dringende Frist enthalten');
    assert.equal(mit, ohne);
});
