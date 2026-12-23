/**
 * ersparnistexte.js | Sätze zur Ersparnis (ab 2.2.0), ohne DOM (per Unit-Test prüfbar).
 * Rechnen: ersparnis.js. Grundsatz: Solange ein gekündigter Vertrag noch läuft, wird
 * nicht behauptet, dass das Geld schon gespart ist.
 */

import { t, tAnzahl, formatiereBetrag, formatiereDatum } from './i18n.js';
import { ersparnisFuerAbo } from './ersparnis.js';
import { NACHFRAGE_NACH_TAGEN } from './kuendigungsbestaetigung.js';

// Zeile unter den Summen. Nichts zu sparen: '' (dann keine Zeile).
export function ersparnisText(ersparnis, hauptwaehrung) {
    if (!ersparnis || ersparnis.anzahl === 0 || !(ersparnis.jahr > 0)) return '';
    const zahl = formatiereBetrag(ersparnis.jahr, hauptwaehrung);
    const betrag = ersparnis.umgerechnet ? `${t('summe.ca')} ${zahl}` : zahl;
    const satz = tAnzahl(ersparnis.laufend ? 'ersparnis.summeLaufend' : 'ersparnis.summe', ersparnis.anzahl, { betrag });
    const ohne = ersparnis.nichtEnthalten.length > 0 ? ` ${t('summe.nichtEnthalten', { liste: ersparnis.nichtEnthalten.join(', ') })}` : '';
    return satz + ohne;
}

// Text nach dem Markieren als gekündigt: Ersparnis (nur mit Kosten, in der Währung des
// Eintrags) und Hinweis auf die Nachfrage. Läuft der Vertrag noch: "Ab dem Vertragsende ...".
export function gekuendigtMeldung(abo, heute = new Date()) {
    const ersparnis = ersparnisFuerAbo(abo, heute);
    const teile = [];
    if (ersparnis) {
        const betrag = formatiereBetrag(ersparnis.betrag, ersparnis.waehrung);
        teile.push(ersparnis.laufend
            ? t('gekuendigt.sparstAb', { betrag, datum: formatiereDatum(ersparnis.ende) })
            : t('gekuendigt.sparst', { betrag }));
    }
    teile.push(tAnzahl('gekuendigt.nachfrage', NACHFRAGE_NACH_TAGEN));
    return teile.join(' ');
}
