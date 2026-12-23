/**
 * ersparnis.js | "Du sparst X im Jahr" (ab 2.2.0). Reine Funktionen ohne DOM
 * (per Unit-Test prüfbar).
 *
 * - Ersparnis eines gekündigten Eintrags = seine Jahreskosten (Betrag x Zahlungen im Jahr),
 *   in seiner eigenen Währung. Kosten 0: keine Ersparnis.
 * - Summe aller Kündigungen in der Hauptwährung, umgerechnet wie die übrigen Summen
 *   (dann "ca."). Kündigung zurückgenommen: zählt nicht mehr (der Eintrag ist dann
 *   einfach nicht mehr gekündigt).
 * - Gekündigten Eintrag gelöscht: Seine Ersparnis bleibt in der Summe. Dafür merkt sich
 *   die App beim Löschen einen kleinen Eintrag im "Archiv" (id, Betrag, Währung, Turnus,
 *   Vertragsende). Das Archiv wandert mit in die Sicherung.
 * - Nie doppelt: Jede id zählt höchstens einmal. Gibt es den Eintrag (wieder), zählt nur
 *   er, nicht das Archiv (z.B. nach dem Wiederherstellen einer älteren Sicherung).
 * - Läuft ein gekündigter Vertrag noch (Vertragsende heute oder später), ist das Geld
 *   noch nicht gespart: laufend = true, die Texte sagen dann "ab Vertragsende".
 */

import { TURNUS_MONATE, Calculator, parseBetrag, parseDatumISO, formatiereDatumISO, MAX_BETRAG } from './calculator.js';
import { normalisiereWaehrung } from './waehrungen.js';

export const ERSPARNIS_KEY = 'abo-warner:ersparnis';

const runde = (x) => Math.round(x * 100) / 100;

// Jahreskosten in der eigenen Währung (0 bei Kosten 0 oder unbrauchbarem Betrag).
export function jahresBetrag(abo) {
    const kosten = parseBetrag(abo?.kosten);
    const monate = TURNUS_MONATE[abo?.turnus];
    if (!monate || !Number.isFinite(kosten) || kosten <= 0) return 0;
    return runde((kosten * 12) / monate);
}

// Läuft der gekündigte Vertrag heute noch? Ohne Vertragsende: beendet (wie überall in der App).
function laeuftNoch(ende, heute) {
    const e = parseDatumISO(ende);
    const h = parseDatumISO(heute);
    return !!e && !!h && e >= h;
}

// Für den Hinweis direkt nach dem Markieren: { betrag, waehrung, laufend, ende } oder null.
export function ersparnisFuerAbo(abo, heute = new Date()) {
    if (!abo || abo.gekuendigt !== true) return null;
    const betrag = jahresBetrag(abo);
    if (betrag <= 0) return null;
    return { betrag, waehrung: abo.waehrung, laufend: laeuftNoch(abo.gekuendigtZum, heute), ende: abo.gekuendigtZum || '' };
}

// Archiveintrag aus einem Eintrag (nur gekündigt und mit Kosten).
export function archivEintrag(abo) {
    if (!abo || abo.gekuendigt !== true || jahresBetrag(abo) <= 0) return null;
    const eintrag = { id: String(abo.id), kosten: parseBetrag(abo.kosten), waehrung: String(abo.waehrung || ''), turnus: abo.turnus };
    const ende = parseDatumISO(abo.gekuendigtZum);
    if (ende) eintrag.ende = formatiereDatumISO(ende);
    return eintrag;
}

// Einen Archiveintrag prüfen (aus Speicher oder Sicherung). Unbrauchbar: null.
export function normalisiereArchivEintrag(roh) {
    if (!roh || typeof roh !== 'object' || Array.isArray(roh)) return null;
    const id = typeof roh.id === 'string' || typeof roh.id === 'number' ? String(roh.id).trim() : '';
    const kosten = parseBetrag(typeof roh.kosten === 'number' ? roh.kosten : String(roh.kosten ?? ''));
    if (!id || !TURNUS_MONATE[roh.turnus] || !Number.isFinite(kosten) || kosten <= 0 || kosten > MAX_BETRAG) return null;
    const eintrag = { id, kosten, waehrung: typeof roh.waehrung === 'string' ? roh.waehrung.trim() : '', turnus: roh.turnus };
    const ende = parseDatumISO(roh.ende);
    if (ende) eintrag.ende = formatiereDatumISO(ende);
    return eintrag;
}

export function normalisiereArchiv(liste) {
    if (!Array.isArray(liste)) return [];
    const gesehen = new Set();
    const ergebnis = [];
    for (const roh of liste) {
        const eintrag = normalisiereArchivEintrag(roh);
        if (!eintrag || gesehen.has(eintrag.id)) continue;
        gesehen.add(eintrag.id);
        ergebnis.push(eintrag);
    }
    return ergebnis;
}

export function leseArchiv(text) {
    if (typeof text !== 'string' || !text.trim()) return [];
    try {
        return normalisiereArchiv(JSON.parse(text));
    } catch (error) {
        return [];
    }
}

// Beim Löschen: gekündigt mit Kosten -> merken (ersetzt einen alten Eintrag derselben id);
// sonst die id aus dem Archiv entfernen (sie darf nie wieder mitzählen).
export function archivNachLoeschen(archiv, abo) {
    const ohne = (archiv || []).filter((e) => e.id !== String(abo?.id));
    const eintrag = archivEintrag(abo);
    return eintrag ? [...ohne, eintrag] : ohne;
}

// Wiederherstellen: beide Archive zusammenführen, jede id nur einmal (vorhandene zuerst).
export function fuehreArchiveZusammen(vorhanden, ausSicherung) {
    return normalisiereArchiv([...(vorhanden || []), ...(ausSicherung || [])]);
}

// Summe aller Kündigungen: { jahr, umgerechnet, laufend, anzahl, nichtEnthalten }.
export function berechneErsparnis(abos, archiv, hauptwaehrung, heute = new Date()) {
    const ids = new Set((abos || []).map((abo) => String(abo.id)));
    const posten = [
        ...(abos || []).filter((abo) => abo.gekuendigt === true && jahresBetrag(abo) > 0)
            .map((abo) => ({ kosten: abo.kosten, waehrung: abo.waehrung, turnus: abo.turnus, ende: abo.gekuendigtZum })),
        ...normalisiereArchiv(archiv).filter((e) => !ids.has(e.id))
    ];
    let jahr = 0;
    let umgerechnet = false;
    let laufend = false;
    let anzahl = 0;
    const nichtEnthalten = new Set();
    for (const p of posten) {
        const wert = Calculator.konvertiere(jahresBetrag(p), p.waehrung, hauptwaehrung);
        if (wert === null) {
            nichtEnthalten.add(normalisiereWaehrung(p.waehrung));
            continue;
        }
        if (normalisiereWaehrung(p.waehrung) !== normalisiereWaehrung(hauptwaehrung)) umgerechnet = true;
        if (laeuftNoch(p.ende, heute)) laufend = true;
        jahr += wert;
        anzahl++;
    }
    return { jahr: runde(jahr), umgerechnet, laufend, anzahl, nichtEnthalten: [...nichtEnthalten] };
}
