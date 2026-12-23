/**
 * sicherungserinnerung.js | Ruhiger Hinweis beim App-Start (ab 2.2.0):
 * "Deine letzte Sicherung ist X Tage alt" bzw. "Keine Sicherung vermerkt",
 * mit "Per E-Mail sichern" und "Später" (dann 14 Tage Ruhe).
 * Wann er fällig ist, entscheidet sicherungsstand.js (über window.api.sicherung).
 * Nie gleichzeitig mit dem Fristen-Hinweis, einer Meldung oder dem Danke-Hinweis:
 * Fristen gehen vor, die Erinnerung kommt dann beim nächsten Start.
 */

import { t } from './i18n.js';

const ICON_SICHERN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/></svg>';

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// alleAbos: aktuelle Einträge; fristHinweisGezeigt: true, wenn gerade der Fristen-Hinweis
// erschienen ist; sichern: Funktion, die "Per E-Mail sichern" ausführt.
// Rückgabe: true, wenn der Hinweis angezeigt wurde.
export function zeigeSicherungsErinnerungFallsNoetig(alleAbos, { fristHinweisGezeigt = false, sichern }) {
    // Immer zuerst: ergänzt beim ersten Start mit 2.2.0 den Beginn der Einträge.
    const erinnerung = window.api.sicherung.erinnerung(alleAbos);
    if (!erinnerung || fristHinweisGezeigt) return false;
    if (window.api.speicherGesperrt()) return false;
    if (document.querySelector('.faelligkeit-toast, .sicherung-toast, .modal-overlay:not([hidden])')) return false;
    try {
        if (window.api.pro.info().dankFaellig) return false;
    } catch (error) {
        // Pro-Stand unbekannt: Erinnerung trotzdem zeigen.
    }

    const titel = erinnerung.art === 'alt' ? 'erinnerung.altTitel' : 'erinnerung.nieTitel';
    const text = erinnerung.art === 'alt' ? 'erinnerung.altText' : 'erinnerung.nieText';
    const toast = document.createElement('section');
    toast.className = 'glass-strong faelligkeit-toast sicherung-toast';
    toast.setAttribute('aria-labelledby', 'sicherung-toast-titel');
    toast.innerHTML = `
        <div class="faelligkeit-toast-header">
            <div class="faelligkeit-toast-icon sicherung-toast-icon">${ICON_SICHERN}</div>
            <h2 class="faelligkeit-toast-title" id="sicherung-toast-titel">${escapeHtml(t(titel, { anzahl: erinnerung.tage }))}</h2>
        </div>
        <p class="sicherung-toast-text" role="status">${escapeHtml(t(text, { anzahl: erinnerung.tage }))}</p>
        <div class="sicherung-toast-aktionen">
            <button type="button" class="btn btn-outline btn-sm sicherung-toast-spaeter">${escapeHtml(t('erinnerung.spaeter'))}</button>
            <button type="button" class="btn btn-primary btn-sm sicherung-toast-sichern">${escapeHtml(t('daten.perMail'))}</button>
        </div>
    `;
    document.body.appendChild(toast);

    toast.querySelector('.sicherung-toast-spaeter').addEventListener('click', () => {
        window.api.sicherung.spaeter();
        toast.remove();
    });
    toast.querySelector('.sicherung-toast-sichern').addEventListener('click', () => {
        toast.remove();
        sichern();
    });
    return true;
}
