/**
 * sicherungsfrage.js | "Hast du die Mail abgeschickt?" (Android, ab 2.2.0 vc10)
 *
 * Android meldet nicht, ob eine Mail verschickt oder eine Datei gespeichert wurde, nur
 * dass eine App geöffnet wurde. Bis vc9 zählte schon das als Sicherung. Jetzt merkt sich
 * die App vor dem Öffnen eine offene Frage und stellt sie, wenn der Nutzer zurückkommt.
 * Nur bei "Ja" gilt die Sicherung, mit dem Zeitpunkt, zu dem die App geöffnet wurde.
 * Wird die App inzwischen beendet, kommt die Frage einmal beim nächsten Start.
 *
 * Gespeichert im lokalen Speicher der App: nur Weg ("mail" oder "datei") und Zeitpunkt.
 * Die Frage wird beim Anzeigen entfernt, kommt also höchstens einmal.
 *
 * iPhone: Dort meldet das System selbst, ob gesendet bzw. gespeichert wurde. Keine Frage.
 */

export const SICHERUNGSFRAGE_KEY = 'abo-warner:sicherungsfrage';

const WEGE = ['mail', 'datei'];

export function schreibeFrage(weg, jetzt) {
    if (!WEGE.includes(weg)) throw new Error('Unbekannter Weg');
    return JSON.stringify({ weg, zeit: jetzt });
}

// Gespeicherte Frage lesen. Alles Unbekannte oder Kaputte gilt als "keine Frage".
// Ein Zeitpunkt in der Zukunft (Uhr war vorgestellt) gilt als jetzt.
export function leseFrage(text, jetzt) {
    if (!text) return null;
    let roh;
    try {
        roh = JSON.parse(text);
    } catch (error) {
        return null;
    }
    if (!roh || typeof roh !== 'object' || !WEGE.includes(roh.weg)) return null;
    const zeit = Number(roh.zeit);
    if (!Number.isFinite(zeit) || zeit <= 0) return null;
    return { weg: roh.weg, zeit: Number.isFinite(jetzt) ? Math.min(zeit, jetzt) : zeit };
}

// Antwort "Ja": Sicherung zum Zeitpunkt der Frage vermerken. Eine neuere Sicherung,
// die inzwischen auf anderem Weg vermerkt wurde, bleibt stehen.
export function vermerkeAntwort(stand, frage) {
    if (!frage) return stand;
    if (stand.letzteSicherung && stand.letzteSicherung > frage.zeit) return stand;
    return { ...stand, letzteSicherung: frage.zeit, weg: frage.weg };
}

// Welche Texte zur Frage gehören (Schlüssel in i18n).
export function frageTexte(weg) {
    return weg === 'mail'
        ? { titel: 'frage.mailTitel', text: 'frage.mailText', ja: 'daten.mailVermerkt' }
        : { titel: 'frage.dateiTitel', text: 'frage.dateiText', ja: 'daten.dateiVermerkt' };
}
