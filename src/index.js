/**
 * index.js | Zentrale Startrampe (mobile Version).
 * Struktur identisch zur Windows-App — einziger Unterschied: api.js wird
 * zuerst importiert (Seiteneffekt: setzt window.api), da es dort per
 * Electron-Preload/contextBridge bereits vor Skriptausführung bereitstand.
 */

/* global __TEST_STAND__ */
import './api.js';
import { initSprache, wendeAufDokumentAn } from './i18n.js';
import { zeigeAbos, neuesAboSpeichern, initDatenSichern, aktualisiereBeiNeuemTag, sicherePerMail, beantworteNachfrage, frageBewertungNachSpeichern, zeigeOffeneSicherungsfrageFallsNoetig } from './app.js';
import { zeigeSicherungsErinnerungFallsNoetig } from './sicherungserinnerung.js';
import { zeigeBestaetigungsNachfrageFallsNoetig } from './bestaetigungsnachfrage.js';
import { initWeiterempfehlen, initAppBewerten } from './weiterempfehlen.js';
import { initDatePicker } from './datepicker.js';
import { initBetragsfeld } from './betragsfeld.js';
import { loescheFeldFehler, initFristAuswahl } from './pflichtfelder.js';
import { zeigeFaelligkeitshinweisFallsNoetig, planeFaelligkeitsBenachrichtigungen } from './faelligkeitshinweis.js';
import { initRechtliches } from './rechtliches.js';
import { initHilfe } from './hilfe.js';
import { initSprachwahl } from './sprachwahl.js';
import { initFotoEinlesen } from './texterkennung.js';
import { seedDemoDatenFallsNoetig } from './demo-seed.js';
import { initPro, pruefeNeuenEintrag, zeigeDankFallsFaellig, dankAktiv } from './pro-dialog.js';
import { initSilbentrennung } from './silbentrennung.js';

// Globales Binding für UI-Elemente
window.zeigeAbos = zeigeAbos;
window.neuesAboSpeichern = neuesAboSpeichern;

// iOS: Nach dem Auf- und Zugehen der Tastatur kann die WebView seitlich bzw. nach
// unten verschoben bleiben. Die Seite selbst scrollt nie (body overflow: hidden,
// gescrollt wird nur .main) – darum die Fensterposition immer auf 0/0 zurücksetzen,
// sobald kein Eingabefeld mehr aktiv ist, und seitlich sofort.
function setzeAnsichtZurueck() {
    const aktiv = document.activeElement;
    const tipptGerade = aktiv && aktiv.matches && aktiv.matches('input, select, textarea');
    if (window.scrollX !== 0 || document.documentElement.scrollLeft !== 0 || document.body.scrollLeft !== 0) {
        window.scrollTo(0, tipptGerade ? window.scrollY : 0);
        document.documentElement.scrollLeft = 0;
        document.body.scrollLeft = 0;
    }
    if (!tipptGerade && window.scrollY !== 0) {
        window.scrollTo(0, 0);
    }
}
document.addEventListener('focusout', () => setTimeout(setzeAnsichtZurueck, 120));
window.addEventListener('scroll', setzeAnsichtZurueck, { passive: true });
window.addEventListener('resize', setzeAnsichtZurueck);
if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', setzeAnsichtZurueck);
}

document.addEventListener('DOMContentLoaded', async () => {
    try {
        // 0. Sprache bestimmen (Einstellung bzw. Handysprache) und alle
        // statischen Texte aus der Sprachdatei einsetzen — vor allem anderen,
        // damit nie eine leere Oberfläche zu sehen ist.
        initSprache();
        wendeAufDokumentAn();
        // Große Systemschrift: lange Wörter mit Trennstrich (nur dann, siehe silbentrennung.js).
        initSilbentrennung();

        // Kostenlos / Pro (pro.js): zuerst, bevor irgendetwas Neues gespeichert wird –
        // beim ersten Start von 2.1.0 erkennt die App daran Daten einer älteren Version.
        // Die Nachfrage beim Store läuft im Hintergrund weiter.
        try {
            await window.api.pro.starte();
        } catch (proFehler) {
            console.error('Pro-Status konnte nicht geladen werden:', proFehler);
        }

        // 1. Lokalisierung über den Capacitor-Adapter abrufen
        const config = await window.api.getLocaleConfig();
        window.appConfig = config;

        // 2. Währungsauswahl: Vorbelegt wird sie in zeigeAbos() mit der Hauptwährung.

        // 3. UI-Ereignisse verdrahten
        const modalOverlay = document.getElementById('abo-modal-overlay');
        const aboForm = document.getElementById('abo-form');

        // Ab GRATIS_GRENZE Einträgen ohne Pro erscheint statt des Formulars der Pro-Dialog.
        let pruefeGerade = false;
        async function oeffneAboModal() {
            if (pruefeGerade) return;
            pruefeGerade = true;
            let darf = true;
            try {
                darf = await pruefeNeuenEintrag();
            } catch (error) {
                // Im Zweifel nie sperren.
            } finally {
                pruefeGerade = false;
            }
            if (!darf) return;
            modalOverlay.hidden = false;
            document.getElementById('input-name').focus();
        }

        function schliesseAboModal() {
            modalOverlay.hidden = true;
            aboForm.reset();
        }

        const gleicheFristAn = initFristAuswahl(document.getElementById('input-frist-einheit'), document.getElementById('input-frist'));

        // "Weitere Angaben (optional)" beim nächsten Öffnen wieder zugeklappt,
        // damit das Formular einfach bleibt (Felder leert reset() selbst).
        aboForm.addEventListener('reset', () => {
            document.getElementById('form-fehler').textContent = '';
            loescheFeldFehler(aboForm);
            // reset() setzt die Auswahl erst nach diesem Ereignis zurück.
            setTimeout(gleicheFristAn, 0);
            document.getElementById('weitere-angaben').open = false;
            document.getElementById('probe-datum-gruppe').hidden = true;
        });

        // Probeabo: Datum nur zeigen, wenn der Schalter an ist.
        const probeSchalter = document.getElementById('input-probe');
        probeSchalter.addEventListener('change', () => {
            document.getElementById('probe-datum-gruppe').hidden = !probeSchalter.checked;
        });

        document.getElementById('btn-neues-abo').addEventListener('click', oeffneAboModal);
        document.getElementById('btn-modal-schliessen').addEventListener('click', schliesseAboModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) schliesseAboModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modalOverlay.hidden) schliesseAboModal();
        });

        document.getElementById('btn-speichern').addEventListener('click', async (e) => {
            e.preventDefault();
            if (await neuesAboSpeichern()) {
                schliesseAboModal();
                // Nur iPhone, nur unter den Bedingungen in bewertung.js (ab 2.2.0).
                frageBewertungNachSpeichern();
            }
        });
        document.getElementById('input-suche').addEventListener('input', () => zeigeAbos());
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) return;
            aktualisiereBeiNeuemTag();
            // Pro steht noch nicht fest (z.B. beim Start offline): erneut nachfragen.
            window.api.pro.pruefeErneut();
        });
        initRechtliches();
        initDatenSichern();
        initHilfe();
        initSprachwahl();
        initPro();
        initWeiterempfehlen();
        initAppBewerten();

        initBetragsfeld(document.getElementById('input-kosten'));

        const zahlungsDatum = initDatePicker({
            inputEl: document.getElementById('input-datum'),
            hiddenEl: document.getElementById('input-datum-iso'),
            wrapEl: document.querySelector('.date-input-wrap'),
            popoverEl: document.getElementById('date-picker-popover'),
            formEl: document.getElementById('abo-form')
        });
        initDatePicker({
            inputEl: document.getElementById('input-probe-datum'),
            hiddenEl: document.getElementById('input-probe-datum-iso'),
            wrapEl: document.getElementById('input-probe-datum').closest('.date-input-wrap'),
            popoverEl: document.getElementById('probe-date-picker-popover'),
            formEl: document.getElementById('abo-form')
        });
        initFotoEinlesen({ datumsauswahl: zahlungsDatum });

        // Nur in Test-Apps: Stand in der Fußzeile (siehe build.mjs).
        if (__TEST_STAND__) {
            const stand = document.createElement('p');
            stand.className = 'test-stand';
            stand.textContent = `AWP Test – ${__TEST_STAND__}`;
            document.querySelector('.site-footer').appendChild(stand);
        }

        // 4. Nur für automatisierte Store-Screenshots (siehe demo-seed.js):
        // feste Demo-Abos anlegen, bevor die Liste gerendert wird. Das Flag
        // wird ausschließlich von SceneDelegate.swift für Fastlane-Snapshot-
        // Läufe gesetzt, für echte Nutzer bleibt dieser Zweig inaktiv.
        if (window.__UITEST_SEED_DEMO_DATA__) {
            await seedDemoDatenFallsNoetig();
        }

        // 5. Erst jetzt: App-UI rendern
        const alleAbos = await zeigeAbos();

        // 6. Hinweise beim Start (ab 2.2.0 immer höchstens einer), in dieser Reihenfolge:
        //    Danke-Hinweis für Bestandskäufer, offene Frage "Mail abgeschickt?" (Android, nur
        //    wenn die App beendet wurde, während Mail-App oder Teilen-Menü offen waren),
        //    Fristen, "Bestätigung da?", alte Sicherung.
        //    Was nicht drankommt, erscheint bei einem späteren Start.
        // Der Danke-Hinweis kann schon offen sein (Store hat während zeigeAbos geantwortet),
        // ebenso eine andere Meldung (z.B. Abo-Datei beschädigt): dann kein weiterer Hinweis.
        let dankFaellig = dankAktiv() || !!document.querySelector('.modal-overlay:not([hidden])');
        try {
            dankFaellig = dankFaellig || window.api.pro.info().dankFaellig === true;
        } catch (proFehler) {
            // Pro-Stand unbekannt: wie ohne Danke-Hinweis.
        }

        // Fälligkeitshinweis: bewusst in einem EIGENEN try/catch, getrennt
        // vom restlichen Start-Ablauf. So kann ein Fehler an anderer Stelle
        // (z.B. bei der weiter unten folgenden nativen Benachrichtigungs-
        // Berechtigungsabfrage) den Hinweis niemals stillschweigend
        // unterdrücken — beide Plattformen sollen sich hier identisch
        // verhalten, unabhängig davon, was sonst noch im Start-Ablauf passiert.
        let hinweisGezeigt = dankFaellig;
        // Offene Frage zur Sicherung (Android, ab 2.2.0 vc10): kommt einmal, gleich nach dem
        // Neustart, weil sie zu dem gehört, was der Nutzer gerade getan hat. Ein Fristen-Hinweis
        // kommt dann beim nächsten Start (die Mitteilungen zu Fristen sind davon unberührt).
        if (!hinweisGezeigt) {
            try {
                hinweisGezeigt = zeigeOffeneSicherungsfrageFallsNoetig();
            } catch (frageFehler) {
                console.error('Frage zur Sicherung konnte nicht angezeigt werden:', frageFehler);
            }
        }
        if (!hinweisGezeigt) {
            try {
                hinweisGezeigt = zeigeFaelligkeitshinweisFallsNoetig(alleAbos);
            } catch (hinweisFehler) {
                console.error('Fälligkeitshinweis konnte nicht angezeigt werden:', hinweisFehler);
            }
        }

        // 6a. "Ist die Kündigungsbestätigung da?" (ab 2.2.0): nur ohne Danke und Fristen.
        if (!hinweisGezeigt) {
            try {
                hinweisGezeigt = zeigeBestaetigungsNachfrageFallsNoetig(alleAbos, { antworte: beantworteNachfrage });
            } catch (nachfrageFehler) {
                console.error('Nachfrage zur Kündigungsbestätigung konnte nicht angezeigt werden:', nachfrageFehler);
            }
        }

        // 6b. Erinnerung an eine Sicherung (ab 2.2.0): nur, wenn kein anderer Hinweis kam.
        // Wird trotzdem immer aufgerufen: Sie merkt sich beim ersten Start den Beginn der Einträge.
        try {
            zeigeSicherungsErinnerungFallsNoetig(alleAbos, { fristHinweisGezeigt: hinweisGezeigt, sichern: sicherePerMail });
        } catch (erinnerungFehler) {
            console.error('Sicherungs-Erinnerung konnte nicht angezeigt werden:', erinnerungFehler);
        }

        // 7. Native Benachrichtigungen (nur mobil) — läuft unabhängig vom
        // Toast oben und darf dessen Anzeige nicht beeinflussen können.
        if (!window.api.speicherGesperrt()) planeFaelligkeitsBenachrichtigungen(alleAbos);

        zeigeDankFallsFaellig();
    } catch (error) {
        console.error('Fataler Startfehler:', error);
    }
});
