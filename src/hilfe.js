/**
 * hilfe.js | Öffnet/schließt die Hilfe-Seite (Knopf "Hilfe" oben rechts).
 * Der Inhalt ist rein statisch (siehe index.html, #hilfe-modal-overlay): ab 2.2.0
 * eine Liste von Fragen als <details>/<summary>, die Antwort klappt beim Antippen auf
 * (von Vorleseprogrammen als "ausgeklappt/eingeklappt" angesagt).
 */

export function initHilfe() {
    const overlay = document.getElementById('hilfe-modal-overlay');
    const dialog = overlay.querySelector('.modal-dialog');

    function oeffne() {
        // Jedes Mal mit eingeklappten Fragen beginnen.
        overlay.querySelectorAll('details.hilfe-frage[open]').forEach((frage) => { frage.open = false; });
        overlay.hidden = false;
        dialog.scrollTop = 0;
        document.getElementById('btn-hilfe-schliessen').focus();
    }

    function schliesse() {
        overlay.hidden = true;
        document.getElementById('btn-hilfe').focus();
    }

    document.getElementById('btn-hilfe').addEventListener('click', oeffne);
    document.getElementById('btn-hilfe-schliessen').addEventListener('click', schliesse);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) schliesse();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !overlay.hidden) schliesse();
    });
}
