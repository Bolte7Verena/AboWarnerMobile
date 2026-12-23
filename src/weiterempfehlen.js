/**
 * weiterempfehlen.js | Knopf "App weiterempfehlen" in der Fußzeile (ab 2.2.0).
 * Öffnet nur das normale Teilen-Menü des Handys mit einem kurzen Text und der
 * Adresse der Webseite (window.api.weiterempfehlen). Kein Aufploppen, keine
 * Belohnung, keine neue Berechtigung; die App erfährt nicht, ob und mit wem
 * geteilt wurde. Der Text nennt keinen Preis (stimmt vor und nach der Umstellung).
 *
 * Daneben "App bewerten" (ab 2.2.0): öffnet nur die Seite der App im Store
 * (window.api.bewerten). Kein eigener Text, keine Bitte um eine gute Bewertung,
 * kein Aufploppen. Geht der Store nicht auf, kommt eine kurze Meldung.
 */

import { t } from './i18n.js';
import { zeigeMeldung } from './bestaetigung.js';

let laeuft = false;
let bewertenLaeuft = false;

export function initAppBewerten() {
    const knopf = document.getElementById('btn-app-bewerten');
    if (!knopf) return;
    knopf.addEventListener('click', async () => {
        if (bewertenLaeuft) return;
        bewertenLaeuft = true;
        try {
            const { geoeffnet } = await window.api.bewerten();
            if (!geoeffnet) await zeigeMeldung({ titel: t('bewerten.fehlerTitel'), text: t('bewerten.fehlerText') });
        } finally {
            bewertenLaeuft = false;
        }
    });
}

export function initWeiterempfehlen() {
    const knopf = document.getElementById('btn-weiterempfehlen');
    if (!knopf) return;
    knopf.addEventListener('click', async () => {
        if (laeuft) return;
        laeuft = true;
        try {
            await window.api.weiterempfehlen();
        } catch (error) {
            // Teilen-Menü nicht verfügbar: still bleiben, es ist nur ein Angebot.
            console.warn('Teilen-Menü konnte nicht geöffnet werden:', error);
        } finally {
            laeuft = false;
        }
    });
}
