/**
 * zahltexte.test.js | Runde-8-Korrekturen: Sätze mit eingesetzten Zahlen
 * (Einzahl/Mehrzahl), Hinweis für Bestandskäufer, PDF „jederzeit“ es/pt.
 * Lauf: npm test
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { t, tAnzahl, setzeSprache } from '../src/i18n.js';
import { pruefeSicherung } from '../src/sicherung.js';
import { PdfDokument } from '../src/pdf.js';
import { erzeugeUebersichtPdf } from '../src/uebersicht-pdf.js';

const SPRACHEN = ['de', 'en', 'es', 'fr', 'pt'];

// Wie app.js stelleSicherungWiederHer() die Rückfrage zusammensetzt.
function rueckfrage(neu, vorhanden) {
    const anzahl = (n) => tAnzahl('anzahl.abos', n);
    return t('daten.enthaelt', { anzahl: anzahl(neu) })
        + (vorhanden > 0
            ? tAnzahl('daten.werdenErsetzt', vorhanden, { anzahl: anzahl(vorhanden) })
            : t('daten.keineVorhanden'));
}

const ERWARTET_EINS = {
    de: 'Die Sicherung enthält 2 Abos. Dein aktuelles Abo wird dadurch ersetzt.',
    en: 'The backup contains 2 subscriptions. Your current subscription will be replaced.',
    es: 'La copia de seguridad contiene 2 suscripciones. Tu suscripción actual se reemplazará.',
    fr: 'La sauvegarde contient 2 abonnements. Votre abonnement actuel sera remplacé.',
    pt: 'O backup contém 2 assinaturas. Sua assinatura atual será substituída.'
};

test('Rückfrage Wiederherstellen: bei genau 1 vorhandenen Abo Einzahl in allen Sprachen', () => {
    for (const l of SPRACHEN) {
        setzeSprache(l);
        assert.equal(rueckfrage(2, 1), ERWARTET_EINS[l], l);
        // Mehrzahl bleibt, Zahl steht drin
        assert.match(rueckfrage(1, 2), /\b2\b/, l);
        assert.ok(rueckfrage(1, 2).endsWith(t('daten.werdenErsetzt', { anzahl: tAnzahl('anzahl.abos', 2) })), l);
    }
    setzeSprache('de');
    assert.equal(rueckfrage(1, 0), 'Die Sicherung enthält 1 Abo. Zurzeit sind keine Abos gespeichert.');
    assert.equal(rueckfrage(3, 2), 'Die Sicherung enthält 3 Abos. Deine aktuellen 2 Abos werden dadurch ersetzt.');
});

const GUT = { name: 'A', kosten: 5, waehrung: 'EUR', turnus: 'Monatlich', naechsteZahlung: '2027-03-01', kategorie: 'Sonstiges', kuendigungsfristTage: 0 };
const ERWARTET_BESCHAEDIGT = {
    de: 'Die Sicherung ist beschädigt: 1 von 2 Einträgen ist unvollständig.',
    en: 'The backup is damaged: 1 of 2 entries is incomplete.',
    es: 'La copia de seguridad está dañada: 1 de 2 entradas está incompleta.',
    fr: 'La sauvegarde est endommagée\u00a0: 1 entrée sur 2 est incomplète.',
    pt: 'O backup está danificado: 1 de 2 registros está incompleto.'
};

test('Sicherung beschädigt: 1 unvollständiger Eintrag in Einzahl, 2 in Mehrzahl', () => {
    for (const l of SPRACHEN) {
        setzeSprache(l);
        const eins = pruefeSicherung(JSON.stringify([{ ...GUT, id: 'a' }, { name: '' }]));
        assert.equal(eins.ok, false, l);
        assert.ok(eins.meldung.startsWith(ERWARTET_BESCHAEDIGT[l] + ' '), `${l}: ${eins.meldung}`);
        const zwei = pruefeSicherung(JSON.stringify([{ ...GUT, id: 'a' }, { name: '' }, { kosten: 'x' }]));
        assert.ok(zwei.meldung.startsWith(t('sicherung.beschaedigt', { ungueltig: 2, gesamt: 3 })), l);
        assert.match(zwei.meldung, /\b2\b.*\b3\b/, l);
    }
    setzeSprache('de');
});

test('Kein Pro-Kauf gefunden: Hinweis für Bestandskäufer mit Mailadresse (iOS und Android, alle Sprachen)', () => {
    for (const l of SPRACHEN) {
        setzeSprache(l);
        for (const k of ['pro.nichtGefundenIos', 'pro.nichtGefundenAndroid']) {
            assert.ok(t(k).includes('kontakt@appvektor.com'), `${l} ${k}`);
        }
    }
    setzeSprache('de');
});

test('Hilfe „Kostenlos oder Pro?“: Hinweis für Bestandskäufer mit Mailadresse als letzter Punkt der Antwort', () => {
    for (const l of SPRACHEN) {
        setzeSprache(l);
        const hilfe = t('hilfe.inhalt');
        // Ab 2.2.0: Fragenliste, die Pro-Frage ist die mit {grenze}.
        const start = hilfe.indexOf('{grenze}');
        const ende = hilfe.indexOf('</details>', start);
        const abschnitt = hilfe.slice(start, ende);
        const punkte = abschnitt.match(/<li>[\s\S]*?<\/li>/g);
        assert.ok(punkte[punkte.length - 1].includes('kontakt@appvektor.com'), l);
        assert.ok(/vor der Umstellung|before the switch|antes del cambio|avant le passage|antes da mudança/.test(punkte[punkte.length - 1]), l);
    }
    setzeSprache('de');
});

test('PDF „jederzeit“: es/pt neu, passt in allen Sprachen ungekürzt in die Spalte (A4 und Letter)', () => {
    setzeSprache('es');
    assert.equal(t('pdf.jederzeit'), 'en cualquier momento');
    setzeSprache('pt');
    assert.equal(t('pdf.jederzeit'), 'a qualquer momento');
    const pdf = new PdfDokument();
    for (const l of SPRACHEN) {
        setzeSprache(l);
        for (const breite of [842, 792]) {
            // Spalte „Kündigung bis“: A4 115 pt breit, 4 pt Abstand je Seite (uebersicht-pdf.js)
            const spalte = 115 * (breite - 80) / (842 - 80) - 8;
            assert.ok(pdf.textBreite(t('pdf.jederzeit'), 9.5) <= spalte, `${l} ${breite}`);
        }
        // Und im fertigen PDF steht der Text vollständig (ohne „…“)
        const abo = { id: 'x', name: 'Test', kosten: 5, waehrung: 'EUR', turnus: 'Monatlich', naechsteZahlung: '2027-03-01', kategorie: 'Sonstiges', jederzeitKuendbar: true, kuendigungsfristTage: 0 };
        for (const papier of [{ name: 'A4', breite: 842, hoehe: 595 }, { name: 'Letter', breite: 792, hoehe: 612 }]) {
            const text = String.fromCharCode(...erzeugeUebersichtPdf([abo], new Date(2027, 1, 1), papier));
            // PDF schreibt Latin-1-Zeichen als Oktal (à → \\340)
            const kodiert = t('pdf.jederzeit').replace(/[\u00a0-\u00ff]/g, (c) => '\\' + c.charCodeAt(0).toString(8));
            assert.ok(text.includes(`(${kodiert})`), `${l} ${papier.name}`);
        }
    }
    setzeSprache('de');
});
