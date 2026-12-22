/**
 * runde9-texte.test.js | Runde-9-Korrekturen:
 * - F1: Statuszeile ohne Pro bei mehr als 3 Einträgen (kein „5 von 3“)
 * - G12: Karte am Zahltag „Zahlung heute · Frist …“ statt „0 Tage bis Zahlung“
 * - G13: Rückfrage beim Wiederherstellen ohne vorhandene Abos
 * Lauf: npm test
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SPRACHEN as ALLE, t, tAnzahl, setzeSprache } from '../src/i18n.js';
import { GRATIS_GRENZE } from '../src/pro.js';

const SPRACHEN = ['de', 'en', 'es', 'fr', 'pt'];
const lies = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const NBSP = '\u00a0';

// Wie pro-dialog.js zeichneStatus() die Zeile für "kostenlos" bildet.
function statuszeile(anzahl) {
    return anzahl > GRATIS_GRENZE
        ? t('pro.statusUeberGrenze', { anzahl })
        : t('pro.statusKostenlos', { anzahl, grenze: GRATIS_GRENZE });
}

const UEBER = {
    de: 'Kostenlose Version: 5 Einträge gespeichert. Neue Einträge nur mit Pro.',
    en: 'Free version: 5 entries saved. Add more with Pro.',
    es: 'Versión gratuita: 5 entradas guardadas. Para añadir más, necesitas Pro.',
    fr: `Version gratuite${NBSP}: 5 entrées enregistrées. Pour en ajouter d’autres, passez à Pro.`,
    pt: 'Versão gratuita: 5 itens salvos. Para adicionar mais, use o Pro.'
};

test('F1: Statuszeile 0–3 wie bisher „x von 3“, ab 4 eigener Satz ohne „von 3“', () => {
    for (const l of SPRACHEN) {
        setzeSprache(l);
        for (const n of [0, 1, 2, 3]) {
            assert.equal(statuszeile(n), t('pro.statusKostenlos', { anzahl: n, grenze: 3 }), `${l} ${n}`);
            assert.match(statuszeile(n), new RegExp(`\\b${n}\\b.*\\b3\\b`), `${l} ${n}`);
        }
        assert.equal(statuszeile(5), UEBER[l], l);
        for (const n of [4, 12, 40]) {
            const s = statuszeile(n);
            assert.ok(s.includes(String(n)), `${l} ${n}: ${s}`);
            assert.doesNotMatch(s, /\b3\b/, `${l} ${n}: ${s}`);
            assert.doesNotMatch(s, /[{}]/, `${l} ${n}: ${s}`);
        }
    }
    setzeSprache('de');
});

test('F1: pro-dialog.js wählt den Satz über der Grenze', () => {
    const quelle = lies('src/pro-dialog.js');
    assert.match(quelle, /anzahlEintraege > GRATIS_GRENZE\s*\?\s*t\('pro\.statusUeberGrenze', \{ anzahl: anzahlEintraege \}\)\s*:\s*t\('pro\.statusKostenlos'/);
});

// Wie app.js erzeugeStatusPill() den grauen Hinweis für Abos mit Frist bildet.
function pill(tage, frist) {
    return tage === 0
        ? t('karte.zahlungHeute', { frist })
        : tAnzahl('karte.tageBisZahlung', tage, { tage, frist });
}

const HEUTE = {
    de: 'Zahlung heute · Frist 1 Woche',
    en: 'Payment today · notice period 1 week',
    es: 'Pago hoy · plazo 1 semana',
    fr: 'Paiement aujourd’hui · préavis 1 semaine',
    pt: 'Pagamento hoje · prazo 1 semana'
};

test('G12: am Zahltag „Zahlung heute“, sonst Tage bis Zahlung in Einzahl/Mehrzahl', () => {
    for (const l of SPRACHEN) {
        setzeSprache(l);
        const frist = tAnzahl('frist.wochen', 1);
        assert.equal(pill(0, frist), HEUTE[l], l);
        assert.doesNotMatch(pill(0, frist), /^0 /, l);
        assert.ok(pill(1, frist).startsWith('1 '), l);
        assert.ok(pill(12, frist).startsWith('12 '), l);
        assert.notEqual(pill(1, frist).split(' ')[1], pill(2, frist).split(' ')[1], `${l}: Einzahl/Mehrzahl`);
    }
    setzeSprache('de');
    assert.match(lies('src/app.js'), /tageBisZahlung === 0\s*\?\s*t\('karte\.zahlungHeute', \{ frist: fristText\(abo\) \}\)/);
});

// Wie app.js stelleSicherungWiederHer() die Rückfrage aufbaut: Überschrift, Text, Knöpfe.
function rueckfrage(neu, vorhanden) {
    const anzahl = (n) => tAnzahl('anzahl.abos', n);
    const ersetzt = vorhanden > 0;
    return {
        titel: t(ersetzt ? 'daten.ersetzenTitel' : 'daten.wiederherstellenTitel'),
        text: t('daten.enthaelt', { anzahl: anzahl(neu) })
            + (ersetzt ? tAnzahl('daten.werdenErsetzt', vorhanden, { anzahl: anzahl(vorhanden) }) : t('daten.keineVorhanden')),
        knopf: t(ersetzt ? 'daten.ersetzen' : 'daten.wiederherstellenKnopf'),
        rot: ersetzt
    };
}

const OHNE = {
    de: ['Sicherung wiederherstellen?', 'Die Sicherung enthält 4 Abos. Zurzeit sind keine Abos gespeichert.', 'Wiederherstellen'],
    en: ['Restore backup?', 'The backup contains 4 subscriptions. No subscriptions are saved at the moment.', 'Restore'],
    es: ['¿Restaurar la copia de seguridad?', 'La copia de seguridad contiene 4 suscripciones. En este momento no hay suscripciones guardadas.', 'Restaurar'],
    fr: [`Restaurer la sauvegarde${NBSP}?`, 'La sauvegarde contient 4 abonnements. Aucun abonnement n’est enregistré pour le moment.', 'Restaurer'],
    pt: ['Restaurar o backup?', 'O backup contém 4 assinaturas. No momento não há assinaturas salvas.', 'Restaurar']
};

test('G13: ohne vorhandene Abos „Sicherung wiederherstellen?“, Knopf „Wiederherstellen“, kein roter Knopf', () => {
    for (const l of SPRACHEN) {
        setzeSprache(l);
        const r = rueckfrage(4, 0);
        assert.deepEqual([r.titel, r.text, r.knopf], OHNE[l], l);
        assert.equal(r.rot, false, l);
        // Mit vorhandenen Abos bleibt es beim Ersetzen (rot)
        for (const n of [1, 2, 3, 4, 12]) {
            const e = rueckfrage(4, n);
            assert.equal(e.titel, t('daten.ersetzenTitel'), `${l} ${n}`);
            assert.equal(e.knopf, t('daten.ersetzen'), `${l} ${n}`);
            assert.equal(e.rot, true, `${l} ${n}`);
            assert.doesNotMatch(e.text, /[{}]/, `${l} ${n}`);
        }
    }
    setzeSprache('de');
    const app = lies('src/app.js');
    assert.match(app, /titel: t\(ersetzt \? 'daten\.ersetzenTitel' : 'daten\.wiederherstellenTitel'\)/);
    assert.match(app, /bestaetigenText: t\(ersetzt \? 'daten\.ersetzen' : 'daten\.wiederherstellenKnopf'\)/);
    assert.match(app, /gefaehrlich: ersetzt\b/);
});

test('Neue Schlüssel in allen 5 Sprachen vorhanden, nicht leer, ohne fremde Platzhalter', () => {
    const neu = { 'pro.statusUeberGrenze': ['anzahl'], 'karte.zahlungHeute': ['frist'], 'daten.wiederherstellenTitel': [], 'daten.wiederherstellenKnopf': [] };
    for (const l of SPRACHEN) {
        for (const [k, erlaubt] of Object.entries(neu)) {
            const wert = ALLE[l][k];
            assert.equal(typeof wert, 'string', `${l} ${k}`);
            assert.ok(wert.trim().length > 0, `${l} ${k}`);
            const platz = [...wert.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
            assert.deepEqual(platz, erlaubt, `${l} ${k}`);
        }
    }
});
