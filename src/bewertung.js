/**
 * bewertung.js | Bitte um Bewertung (ab 2.2.0). Reine Entscheidung ohne DOM
 * (per Unit-Test prüfbar); angezeigt wird nur das offizielle Fenster von Apple.
 *
 * Android: bewusst NICHT eingebaut (Begründung: store-assets/BERICHT-2.2.0-AUFTRAG2.md).
 *
 * Regeln:
 *   - nur iPhone/iPad
 *   - mindestens 3 Einträge
 *   - frühestens 21 Kalendertage nach dem ersten Eintrag
 *   - höchstens einmal alle 120 Kalendertage angefragt (ob Apple das Fenster dann
 *     wirklich zeigt, entscheidet Apple: höchstens 3-mal in 365 Tagen)
 *   - Uhr zurückgestellt (letzte Anfrage liegt "in der Zukunft"): nicht fragen
 *   - wann: nur direkt nachdem ein neuer Eintrag gespeichert und das Formular zu ist,
 *     nie beim Start, nie beim Tippen, nie neben einem anderen Hinweis (prüft index.js)
 */

import { kalenderTage, aeltesteIdZeit } from './sicherungsstand.js';

export const BEWERTUNG_KEY = 'abo-warner:bewertung';
export const MIN_EINTRAEGE = 3;
export const MIN_TAGE_SEIT_ERSTEM_EINTRAG = 21;
export const MIN_TAGE_ZWISCHEN_ANFRAGEN = 120;

export function leseBewertungsStand(text) {
    try {
        const daten = JSON.parse(text || '{}');
        const letzte = Number(daten?.letzteAnfrage);
        return { letzteAnfrage: Number.isFinite(letzte) && letzte > 0 ? letzte : null };
    } catch (error) {
        return { letzteAnfrage: null };
    }
}

// Beginn der Nutzung: früheste bekannte Zeit (Sicherungsstand bzw. Erstelldatum der Einträge).
export function ersterEintragZeit(abos, ersterEintragStand, jetzt = Date.now()) {
    const werte = [aeltesteIdZeit(abos || [], jetzt), Number(ersterEintragStand)].filter((x) => Number.isFinite(x) && x > 0);
    return werte.length ? Math.min(...werte) : null;
}

export function darfBewertungAnfragen({ plattform, anzahl, ersterEintrag, letzteAnfrage, jetzt }) {
    if (plattform !== 'ios') return false;
    if (!(anzahl >= MIN_EINTRAEGE)) return false;
    if (!Number.isFinite(ersterEintrag) || ersterEintrag > jetzt) return false;
    if (kalenderTage(ersterEintrag, jetzt) < MIN_TAGE_SEIT_ERSTEM_EINTRAG) return false;
    if (letzteAnfrage) {
        if (letzteAnfrage > jetzt) return false;
        if (kalenderTage(letzteAnfrage, jetzt) < MIN_TAGE_ZWISCHEN_ANFRAGEN) return false;
    }
    return true;
}
