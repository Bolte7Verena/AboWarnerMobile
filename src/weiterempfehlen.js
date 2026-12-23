/**
 * weiterempfehlen.js | Knopf "App weiterempfehlen" in der Fußzeile (ab 2.2.0).
 * Öffnet nur das normale Teilen-Menü des Handys mit einem kurzen Text und der
 * Adresse der Webseite (window.api.weiterempfehlen). Kein Aufploppen, keine
 * Belohnung, keine neue Berechtigung; die App erfährt nicht, ob und mit wem
 * geteilt wurde. Der Text nennt keinen Preis (stimmt vor und nach der Umstellung).
 */

let laeuft = false;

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
