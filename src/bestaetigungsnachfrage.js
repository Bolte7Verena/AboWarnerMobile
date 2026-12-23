/**
 * bestaetigungsnachfrage.js | Hinweis beim App-Start (ab 2.2.0):
 * "Ist die Kündigungsbestätigung da?" mit Ja / Nein / Später.
 * Welche Einträge dran sind, entscheidet kuendigungsbestaetigung.js
 * (14 Tage nach dem Markieren, nach "Nein" wieder 14, nach "Später" 7 Tage).
 * Je Start höchstens ein Eintrag (der früheste) und nie zusammen mit einem
 * anderen Hinweis: Reihenfolge Danke-Hinweis, Fristen, diese Nachfrage,
 * Sicherungs-Erinnerung (siehe index.js).
 */

import { t, formatiereDatum } from './i18n.js';
import { faelligeNachfragen } from './kuendigungsbestaetigung.js';

const ICON_POST = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// antworte(id, 'ja' | 'nein' | 'spaeter'): speichert die Antwort (app.js).
// Rückgabe: true, wenn der Hinweis angezeigt wurde.
export function zeigeBestaetigungsNachfrageFallsNoetig(alleAbos, { antworte, heute = new Date() }) {
    if (window.api.speicherGesperrt()) return false;
    if (document.querySelector('.faelligkeit-toast, .modal-overlay:not([hidden])')) return false;
    const [abo] = faelligeNachfragen(alleAbos, heute);
    if (!abo) return false;

    const toast = document.createElement('section');
    toast.className = 'glass-strong faelligkeit-toast sicherung-toast nachfrage-toast';
    toast.setAttribute('aria-labelledby', 'nachfrage-toast-titel');
    toast.innerHTML = `
        <div class="faelligkeit-toast-header">
            <div class="faelligkeit-toast-icon nachfrage-toast-icon">${ICON_POST}</div>
            <h2 class="faelligkeit-toast-title" id="nachfrage-toast-titel">${escapeHtml(t('nachfrage.titel'))}</h2>
        </div>
        <p class="sicherung-toast-text" role="status">${escapeHtml(t('nachfrage.text', { name: abo.name, datum: formatiereDatum(abo.gekuendigtAm) }))}</p>
        <div class="sicherung-toast-aktionen">
            <button type="button" class="btn btn-outline btn-sm nachfrage-spaeter">${escapeHtml(t('nachfrage.spaeter'))}</button>
            <button type="button" class="btn btn-outline btn-sm nachfrage-nein">${escapeHtml(t('nachfrage.nein'))}</button>
            <button type="button" class="btn btn-primary btn-sm nachfrage-ja">${escapeHtml(t('nachfrage.ja'))}</button>
        </div>
    `;
    document.body.appendChild(toast);

    let beantwortet = false;
    const knopf = (klasse, antwort) => toast.querySelector(klasse).addEventListener('click', () => {
        if (beantwortet) return;
        beantwortet = true;
        toast.remove();
        antworte(abo.id, antwort);
    });
    knopf('.nachfrage-ja', 'ja');
    knopf('.nachfrage-nein', 'nein');
    knopf('.nachfrage-spaeter', 'spaeter');
    return true;
}
