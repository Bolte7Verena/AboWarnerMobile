/**
 * mailauswahl.js | Eigenes Fenster "Mit welcher Mail-App?" (nur Android, ab 2.2.0 vc10)
 *
 * Statt des System-Teilen-Fensters zeigt die App die Mail-Apps selbst, mit Namen und
 * Symbol, wie sie das Plugin liefert (android/.../MailSicherungPlugin.java, ziele()):
 * - je App genau ein Ziel (die genaue Activity zum Verfassen einer Mail);
 * - lässt sich das nicht eindeutig bestimmen, ihre Ziele einzeln mit eigener Beschriftung.
 * Darunter "Andere App" (normales Teilen-Fenster) und "Abbrechen".
 * Ohne Mail-App: ein Satz dazu, "Andere App" und "Abbrechen".
 *
 * Rückgabe: { art: 'mail', ziel } | { art: 'andere' } | null (abgebrochen).
 */

import { t } from './i18n.js';
import { fokussiereOhneSprung } from './bestaetigung.js';

const ICON_MAIL = '<svg class="mailwahl-symbol mailwahl-symbol-leer" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Nur gültige Einträge, jedes Ziel (Paket + Activity) genau einmal, Reihenfolge bleibt.
export function bereinigeZiele(ziele) {
    if (!Array.isArray(ziele)) return [];
    const gesehen = new Set();
    const ergebnis = [];
    for (const z of ziele) {
        if (!z || typeof z.paket !== 'string' || typeof z.activity !== 'string' || !z.paket || !z.activity) continue;
        const schluessel = z.paket + '/' + z.activity;
        if (gesehen.has(schluessel)) continue;
        gesehen.add(schluessel);
        ergebnis.push({
            paket: z.paket,
            activity: z.activity,
            name: typeof z.name === 'string' && z.name.trim() ? z.name.trim() : z.paket,
            ziel: typeof z.ziel === 'string' && z.ziel.trim() ? z.ziel.trim() : '',
            // Nur ein eingebettetes PNG (vom Plugin erzeugt), nie eine Adresse.
            symbol: typeof z.symbol === 'string' && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(z.symbol) ? z.symbol : ''
        });
    }
    return ergebnis;
}

export function waehleMailApp(roheZiele) {
    const ziele = bereinigeZiele(roheZiele);
    return new Promise((resolve) => {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay mailwahl-overlay';
        const eintraege = ziele.map((z, i) => `
            <li>
                <button type="button" class="mailwahl-app" data-index="${i}">
                    ${z.symbol ? `<img class="mailwahl-symbol" src="${z.symbol}" alt="">` : ICON_MAIL}
                    <span class="mailwahl-beschriftung">
                        <span class="mailwahl-name">${escapeHtml(z.name)}</span>
                        ${z.ziel ? `<span class="mailwahl-ziel">${escapeHtml(z.ziel)}</span>` : ''}
                    </span>
                </button>
            </li>`).join('');
        overlay.innerHTML = `
            <div class="glass-strong modal-dialog mailwahl-dialog" role="dialog" aria-modal="true" aria-labelledby="mailwahl-titel" aria-describedby="mailwahl-text">
                <h2 class="modal-title" id="mailwahl-titel">${escapeHtml(t('mailwahl.titel'))}</h2>
                <p class="bestaetigung-text" id="mailwahl-text">${escapeHtml(t(ziele.length ? 'mailwahl.text' : 'mailwahl.keine'))}</p>
                ${ziele.length ? `<ul class="mailwahl-liste">${eintraege}</ul>` : ''}
                <div class="modal-aktionen mailwahl-aktionen">
                    <button type="button" class="btn btn-outline btn-sm mailwahl-abbrechen">${escapeHtml(t('knopf.abbrechen'))}</button>
                    <button type="button" class="btn btn-outline btn-sm mailwahl-andere">${escapeHtml(t('mailwahl.andere'))}</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        function beenden(ergebnis) {
            document.removeEventListener('keydown', escHandler);
            overlay.remove();
            resolve(ergebnis);
        }
        function escHandler(e) {
            if (e.key === 'Escape') beenden(null);
        }
        document.addEventListener('keydown', escHandler);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) beenden(null);
        });
        overlay.querySelector('.mailwahl-abbrechen').addEventListener('click', () => beenden(null));
        overlay.querySelector('.mailwahl-andere').addEventListener('click', () => beenden({ art: 'andere' }));
        overlay.querySelectorAll('.mailwahl-app').forEach((knopf) => {
            knopf.addEventListener('click', () => beenden({ art: 'mail', ziel: ziele[Number(knopf.dataset.index)] }));
        });
        fokussiereOhneSprung(overlay.querySelector('.mailwahl-app') || overlay.querySelector('.mailwahl-andere'));
    });
}
