/**
 * sicherungsstand.js | Wann wurde zuletzt gesichert, und ist eine Erinnerung fällig? (ab 2.2.0)
 *
 * Reine Funktionen ohne DOM/Capacitor (per Unit-Test prüfbar). Gespeichert wird nur
 * auf dem Gerät (lokaler Speicher der App), unter SICHERUNGSSTAND_KEY als JSON:
 *   letzteSicherung  Zeitpunkt (ms) der letzten Sicherung, die das Handy als erfolgt
 *                    gemeldet hat ("Sicherung erstellen" oder "Per E-Mail sichern")
 *   weg              'datei' | 'mail' – Weg der letzten Sicherung
 *   letzteAenderung  Zeitpunkt der letzten Änderung an den Einträgen
 *   ersterEintrag    ab wann die Einträge auf diesem Gerät ungesichert sein können
 *                    (erster Eintrag bzw. Wiederherstellung einer Sicherung)
 *   spaeterBis       nach "Später": bis dahin keine Erinnerung
 *
 * Regeln (Auftrag 2.2.0):
 *   - Erinnerung, wenn die letzte Sicherung mindestens 60 Tage alt ist UND seitdem
 *     etwas geändert wurde.
 *   - Keine Sicherung vermerkt: Erinnerung 60 Tage nach dem ersten Eintrag bzw. nach dem
 *     ersten Start mit 2.2.0 (neutraler Text, die App behauptet nicht "nie gesichert").
 *   - "Später": 14 Tage Ruhe.
 *   - Ohne Einträge nie.
 * Tage zählen nach Kalendertagen in der Zeitzone des Geräts (Sommer-/Winterzeit egal).
 */

export const SICHERUNGSSTAND_KEY = 'abo-warner:sicherungsstand';
export const ERINNERUNG_NACH_TAGEN = 60;
export const SPAETER_TAGE = 14;

// Frühester glaubwürdiger Zeitstempel in einer Abo-ID ("abo_1700000000000"):
// 2020-01-01, die App gibt es erst seit 2026.
const FRUEHESTE_ID_ZEIT = Date.UTC(2020, 0, 1);

function zahlOderNull(wert) {
    return typeof wert === 'number' && Number.isFinite(wert) && wert > 0 ? wert : null;
}

export function leererStand() {
    return { letzteSicherung: null, weg: null, letzteAenderung: null, ersterEintrag: null, spaeterBis: null };
}

// Text aus dem Speicher -> sauberer Stand. Kaputtes wird verworfen (dann gilt "keine Sicherung vermerkt").
// Mit jetzt (ms) werden Zeiten in der Zukunft begrenzt, siehe begrenzeAufJetzt.
export function leseStand(text, jetzt) {
    const stand = leererStand();
    if (typeof text !== 'string' || text === '') return stand;
    let roh;
    try {
        roh = JSON.parse(text);
    } catch (error) {
        return stand;
    }
    if (!roh || typeof roh !== 'object' || Array.isArray(roh)) return stand;
    stand.letzteSicherung = zahlOderNull(roh.letzteSicherung);
    stand.weg = stand.letzteSicherung && (roh.weg === 'mail' || roh.weg === 'datei') ? roh.weg : (stand.letzteSicherung ? 'datei' : null);
    stand.letzteAenderung = zahlOderNull(roh.letzteAenderung);
    stand.ersterEintrag = zahlOderNull(roh.ersterEintrag);
    stand.spaeterBis = zahlOderNull(roh.spaeterBis);
    return zahlOderNull(jetzt) ? begrenzeAufJetzt(stand, jetzt) : stand;
}

// War die Uhr des Geräts vorgestellt, liegen gemerkte Zeiten in der Zukunft. Sie gelten
// dann als "jetzt" ("Später" höchstens 14 Tage ab jetzt). Sonst stünde nach dem
// Richtigstellen wochenlang "heute", und die Erinnerung bliebe stumm
// (Prüfbericht 2.2.0 Runde 2, Fund 18).
export function begrenzeAufJetzt(stand, jetzt) {
    const bis = (wert, grenze) => (wert !== null && wert > grenze ? grenze : wert);
    const spaeterGrenze = merkeSpaeter(leererStand(), jetzt).spaeterBis;
    return {
        ...stand,
        letzteSicherung: bis(stand.letzteSicherung, jetzt),
        letzteAenderung: bis(stand.letzteAenderung, jetzt),
        ersterEintrag: bis(stand.ersterEintrag, jetzt),
        spaeterBis: bis(stand.spaeterBis, spaeterGrenze)
    };
}

export function schreibeStand(stand) {
    return JSON.stringify(stand);
}

// Ganze Kalendertage von "von" bis "bis" (beides ms), in der Zeitzone des Geräts.
export function kalenderTage(von, bis) {
    const a = new Date(von);
    const b = new Date(bis);
    const tagA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    const tagB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
    return Math.round((tagB - tagA) / 86400000);
}

// Ältester Zeitstempel aus den Abo-IDs ("abo_<ms>"), sonst null.
export function aeltesteIdZeit(abos, jetzt) {
    let aelteste = null;
    for (const abo of Array.isArray(abos) ? abos : []) {
        const treffer = /^abo_(\d{12,14})$/.exec(String(abo?.id ?? ''));
        if (!treffer) continue;
        const zeit = Number(treffer[1]);
        if (zeit < FRUEHESTE_ID_ZEIT || zeit > jetzt) continue;
        if (aelteste === null || zeit < aelteste) aelteste = zeit;
    }
    return aelteste;
}

// Beim Start: Gibt es schon Einträge, aber noch keinen Beginn (z.B. erster Start nach
// dem Update auf 2.2.0), beginnen die 60 Tage jetzt. Nicht ab dem ältesten Eintrag: 2.1.0 hat
// sich nicht gemerkt, ob gesichert wurde, die App darf also nichts Gegenteiliges annehmen
// (Prüfbericht 2.2.0 Runde 2, Fund 1).
export function ergaenzeErstenEintrag(stand, abos, jetzt) {
    if (stand.ersterEintrag || !Array.isArray(abos) || abos.length === 0) return stand;
    return { ...stand, ersterEintrag: jetzt };
}

export function merkeAenderung(stand, jetzt) {
    return { ...stand, letzteAenderung: jetzt, ersterEintrag: stand.ersterEintrag || jetzt };
}

export function merkeSicherung(stand, jetzt, weg) {
    return { ...stand, letzteSicherung: jetzt, weg: weg === 'mail' ? 'mail' : 'datei' };
}

// Eine Sicherung wurde eingespielt: Der Bestand entspricht dieser Datei. Die Uhr für
// "noch nicht gesichert" beginnt neu (sonst käme auf einem neuen Handy sofort die
// Erinnerung, weil die Abo-IDs alt sind).
export function merkeWiederherstellung(stand, jetzt) {
    return { ...stand, letzteAenderung: jetzt, ersterEintrag: jetzt };
}

export function merkeSpaeter(stand, jetzt) {
    const d = new Date(jetzt);
    d.setDate(d.getDate() + SPAETER_TAGE);
    return { ...stand, spaeterBis: d.getTime() };
}

// Für die Zeile "Letzte Sicherung: …": null = noch nie, sonst { tage, weg }.
export function letzteSicherungInfo(stand, jetzt) {
    if (!stand.letzteSicherung) return null;
    return { tage: Math.max(0, kalenderTage(stand.letzteSicherung, jetzt)), weg: stand.weg || 'datei' };
}

// null = keine Erinnerung; { art: 'alt', tage } = letzte Sicherung zu alt;
// { art: 'nie', tage } = keine Sicherung vermerkt (unbekannt, ob je gesichert wurde),
//   Beginn vor "tage" Tagen. Die Texte dazu sind neutral, siehe erinnerung.nie*.
export function ermittleErinnerung(stand, anzahlEintraege, jetzt) {
    if (!(anzahlEintraege > 0)) return null;
    if (stand.spaeterBis && jetzt < stand.spaeterBis) return null;
    if (stand.letzteSicherung) {
        const tage = kalenderTage(stand.letzteSicherung, jetzt);
        const geaendert = stand.letzteAenderung !== null && stand.letzteAenderung > stand.letzteSicherung;
        return tage >= ERINNERUNG_NACH_TAGEN && geaendert ? { art: 'alt', tage } : null;
    }
    if (!stand.ersterEintrag) return null;
    const tage = kalenderTage(stand.ersterEintrag, jetzt);
    return tage >= ERINNERUNG_NACH_TAGEN ? { art: 'nie', tage } : null;
}
