/**
 * kuendigungsbestaetigung.js | "Bestätigung da?" (ab 2.2.0). Reine Funktionen ohne DOM
 * (per Unit-Test prüfbar).
 *
 * Felder am Eintrag (wandern mit in die Sicherung, siehe sicherung.js):
 *   gekuendigtAm         'JJJJ-MM-TT' – Tag, an dem der Eintrag als gekündigt markiert wurde.
 *                        Fehlt bei Einträgen, die vor 2.2.0 gekündigt wurden: Dann fragt
 *                        die App nie nach (der Haken am Eintrag geht trotzdem).
 *   bestaetigt           true – Kündigungsbestätigung ist da (Haken am Eintrag).
 *   bestaetigungFrageAb  'JJJJ-MM-TT' – ab diesem Tag fragt die App beim Start nach
 *                        (und plant für diesen Tag um 9:00 Uhr eine Mitteilung).
 *
 * Regeln:
 *   markiert als gekündigt  -> Nachfrage 14 Tage später
 *   "Ja"                    -> bestaetigt, keine Nachfrage mehr
 *   "Nein"                  -> Nachfass-Schreiben, Nachfrage nach weiteren 14 Tagen
 *   "Später"                -> 7 Tage Ruhe
 *   Haken weggenommen       -> Nachfrage in 14 Tagen (nur mit gekuendigtAm)
 *   Kündigung zurückgenommen oder Eintrag gelöscht -> alles entfällt
 * Gerechnet wird in Kalendertagen nach Ortszeit (Zeitumstellung zählt nicht).
 */

import { parseDatumISO, formatiereDatumISO } from './calculator.js';

export const NACHFRAGE_NACH_TAGEN = 14;
export const SPAETER_TAGE = 7;

// 'JJJJ-MM-TT' + n Kalendertage (über den Monats- und Jahreswechsel, 29.02. inklusive).
export function plusTage(datum, tage) {
    const d = parseDatumISO(datum);
    if (!d) return '';
    d.setDate(d.getDate() + tage);
    return formatiereDatumISO(d);
}

const heuteISO = (heute) => formatiereDatumISO(heute);

export function markiereGekuendigt(abo, gekuendigtZum, heute = new Date()) {
    const neu = { ...abo, gekuendigt: true, gekuendigtZum, gekuendigtAm: heuteISO(heute), bestaetigungFrageAb: plusTage(heute, NACHFRAGE_NACH_TAGEN) };
    delete neu.bestaetigt;
    return neu;
}

// Kündigung zurückgenommen: Eintrag läuft wieder, Nachfrage und Mitteilung entfallen.
export function nimmKuendigungZurueck(abo) {
    const neu = { ...abo };
    for (const feld of ['gekuendigt', 'gekuendigtZum', 'gekuendigtAm', 'bestaetigt', 'bestaetigungFrageAb']) delete neu[feld];
    return neu;
}

// Haken am Eintrag setzen (true) oder wegnehmen (false).
export function setzeBestaetigt(abo, wert, heute = new Date()) {
    const neu = { ...abo };
    if (wert) {
        neu.bestaetigt = true;
        delete neu.bestaetigungFrageAb;
    } else {
        delete neu.bestaetigt;
        if (parseDatumISO(neu.gekuendigtAm)) neu.bestaetigungFrageAb = plusTage(heute, NACHFRAGE_NACH_TAGEN);
        else delete neu.bestaetigungFrageAb;
    }
    return neu;
}

// Antwort auf die Nachfrage: 'ja' | 'nein' | 'spaeter'.
export function beantworte(abo, antwort, heute = new Date()) {
    if (antwort === 'ja') return setzeBestaetigt(abo, true, heute);
    const tage = antwort === 'nein' ? NACHFRAGE_NACH_TAGEN : SPAETER_TAGE;
    return { ...abo, bestaetigungFrageAb: plusTage(heute, tage) };
}

// Wartet der Eintrag auf eine Bestätigung? (gekündigt mit Datum, Haken noch nicht gesetzt)
export function wartetAufBestaetigung(abo) {
    return !!abo && abo.gekuendigt === true && abo.bestaetigt !== true && !!parseDatumISO(abo.gekuendigtAm) && !!parseDatumISO(abo.bestaetigungFrageAb);
}

// Einträge, bei denen heute nachgefragt wird, früheste Nachfrage zuerst.
export function faelligeNachfragen(abos, heute = new Date()) {
    const tag = parseDatumISO(heute);
    return (abos || [])
        .filter((abo) => wartetAufBestaetigung(abo) && parseDatumISO(abo.bestaetigungFrageAb) <= tag)
        .sort((a, b) => parseDatumISO(a.bestaetigungFrageAb) - parseDatumISO(b.bestaetigungFrageAb) || String(a.id).localeCompare(String(b.id)));
}
