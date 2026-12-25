/**
 * pro-dialog.js | Oberfläche für Kostenlos / Pro (ab 2.1.0).
 *
 * - Pro-Dialog: erscheint statt des Formulars, wenn schon GRATIS_GRENZE Einträge
 *   da sind und Pro fehlt. Preis kommt aus dem Store. Auch, wenn eine Sicherung
 *   mehr Einträge enthält, als ohne Pro erlaubt sind.
 * - Statuszeile unter "Daten sichern": Stand, "Unbegrenzt freischalten",
 *   "Käufe wiederherstellen" (Pflicht bei Apple).
 * - Einmaliger Danke-Hinweis für Bestandskäufer.
 * Die Regeln selbst stehen in pro.js.
 */

import { t } from './i18n.js';
import { GRATIS_GRENZE, darfAnlegen, darfWiederherstellen } from './pro.js';
import { zeigeMeldung, fokussiereOhneSprung } from './bestaetigung.js';

let anzahlEintraege = 0;

const verwaltung = () => window.api.pro;

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Plattformabhängige Texte ("App Store" / "Google Play").
function tPlattform(schluessel, werte) {
    return t(`${schluessel}${window.api.plattform() === 'ios' ? 'Ios' : 'Android'}`, werte);
}

// Hat der Store (noch) nicht geantwortet, gilt die Grenze trotzdem (pro.js). Nach dem
// Versuch zeigt die Statuszeile das auch, beim Start noch nicht (ein Käufer sähe kurz "kostenlos").
function giltAlsKostenlos(info) {
    return info.grund === 'kostenlos' || (info.grund === 'unklar' && !info.pro && info.geprueft);
}

function zeichneStatus() {
    const bereich = document.getElementById('pro-bereich');
    if (!bereich) return;
    const info = verwaltung().info();
    bereich.hidden = info.grund === 'web';
    const textEl = document.getElementById('pro-status-text');
    let text = '';
    // Über der Grenze (z. B. Sicherung eingespielt oder Kauf erstattet) kein "5 von 3".
    if (giltAlsKostenlos(info)) {
        text = anzahlEintraege > GRATIS_GRENZE
            ? t('pro.statusUeberGrenze', { anzahl: anzahlEintraege })
            : t('pro.statusKostenlos', { anzahl: anzahlEintraege, grenze: GRATIS_GRENZE });
    }
    else if (info.grund === 'bestand' || info.grund === 'kauf') text = t('pro.statusPro');
    textEl.textContent = text;
    textEl.hidden = !text;
    document.getElementById('btn-pro-freischalten').hidden = !giltAlsKostenlos(info);
    document.getElementById('btn-pro-wiederherstellen').hidden = info.grund === 'bestand' || info.grund === 'kauf';
}

// Von zeigeAbos nach jedem Neuzeichnen: Anzahl aller Einträge.
export function setzeAnzahlEintraege(anzahl) {
    anzahlEintraege = anzahl;
    zeichneStatus();
}

// Gemeinsam für Dialog und Statuszeile. Liefert { pro, meldung }.
// Anmeldung beim Store abgebrochen: keine Meldung (wie beim abgebrochenen Kauf).
async function stelleKaeufeWiederHer() {
    try {
        const pro = await verwaltung().wiederherstellen();
        return { pro, meldung: pro ? t('pro.wiederhergestellt') : tPlattform('pro.nichtGefunden') };
    } catch (error) {
        if (error && error.abgebrochen === true) return { pro: false, meldung: '' };
        if (error && error.ausstehend === true) return { pro: false, meldung: t('pro.ausstehendAndroid') };
        return { pro: false, meldung: tPlattform('pro.nichtErreichbar') };
    }
}

// Liefert true, wenn danach Pro gilt. text: Erklärung, warum Pro nötig ist.
export function zeigeProDialog(text = t('pro.text', { grenze: GRATIS_GRENZE })) {
    return new Promise((resolve) => {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay bestaetigung-overlay pro-overlay';
        overlay.innerHTML = `
            <div class="glass-strong modal-dialog bestaetigung-dialog pro-dialog" role="dialog" aria-modal="true" aria-labelledby="pro-dialog-titel">
                <h2 class="modal-title" id="pro-dialog-titel">${escapeHtml(t('pro.titel'))}</h2>
                <p class="bestaetigung-text">${escapeHtml(text)}</p>
                <p class="bestaetigung-text">${escapeHtml(t('pro.zusatz'))}</p>
                ${window.api.plattform() === 'ios' ? `<p class="bestaetigung-text pro-schon-gekauft">${escapeHtml(t('pro.schonGekauftIos'))}</p>` : ''}
                <p class="pro-dialog-meldung" aria-live="polite"></p>
                <div class="pro-dialog-aktionen">
                    <button type="button" class="btn btn-primary pro-kaufen-btn" disabled>${escapeHtml(t('pro.preisLaedt'))}</button>
                    <button type="button" class="btn btn-outline btn-sm pro-wiederherstellen-btn">${escapeHtml(t('pro.wiederherstellen'))}</button>
                    <button type="button" class="btn btn-outline btn-sm pro-nicht-jetzt-btn">${escapeHtml(t('pro.nichtJetzt'))}</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        const kaufenBtn = overlay.querySelector('.pro-kaufen-btn');
        const wiederherstellenBtn = overlay.querySelector('.pro-wiederherstellen-btn');
        const nichtJetztBtn = overlay.querySelector('.pro-nicht-jetzt-btn');
        const meldungEl = overlay.querySelector('.pro-dialog-meldung');
        let preis = null;
        let beschaeftigt = false;
        let kauft = false;
        const ios = window.api.plattform() === 'ios';
        let beendet = false;

        function setzeKaufenKnopf() {
            // Preis nie in sich umbrechen (Betrag / Währungszeichen): Leerzeichen darin werden geschützt.
            kaufenBtn.textContent = preis ? t('pro.kaufen', { preis: String(preis).replace(/\s/g, '\u00A0') }) : t('pro.kaufenOhnePreis');
            kaufenBtn.disabled = beschaeftigt || !preis;
        }

        function setzeBeschaeftigt(wert) {
            beschaeftigt = wert;
            wiederherstellenBtn.disabled = wert;
            nichtJetztBtn.disabled = wert;
            setzeKaufenKnopf();
            if (wert) kaufenBtn.textContent = t('pro.bitteWarten');
        }

        function beenden(ergebnis) {
            if (beendet) return;
            beendet = true;
            window.removeEventListener('keydown', escHandler, true);
            nichtMehrBeobachten();
            overlay.remove();
            resolve(ergebnis);
        }

        // Pro steht fest, während dieser Dialog offen ist (ausstehende Zahlung bestätigt oder der
        // Store antwortet erst jetzt): Dialog schließen, einen Kauf melden. iPhone: auch während die
        // App noch auf das Ende des Kaufs wartet.
        const nichtMehrBeobachten = verwaltung().beobachte((info) => {
            if (beendet || (beschaeftigt && !(ios && kauft)) || !['kauf', 'bestand'].includes(info.grund)) return;
            beenden(true);
            if (info.grund === 'kauf') zeigeMeldung({ titel: t('pro.erfolgTitel'), text: t('pro.erfolgText'), knopfText: t('pro.weiter') });
        });

        // Escape schließt nur diesen Dialog. Abgefangen auf window in der Capture-Phase,
        // also bevor der Escape-Handler des Formulars (index.js, auf document) ihn sieht:
        // Ein offenes Formular dahinter bleibt mit allen Eingaben stehen.
        function escHandler(e) {
            if (e.key !== 'Escape') return;
            e.stopPropagation();
            if (!beschaeftigt) beenden(false);
        }
        window.addEventListener('keydown', escHandler, true);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay && !beschaeftigt) beenden(false);
        });
        nichtJetztBtn.addEventListener('click', () => beenden(false));

        kaufenBtn.addEventListener('click', async () => {
            if (beschaeftigt || !preis) return;
            meldungEl.textContent = '';
            setzeBeschaeftigt(true);
            kauft = true;
            const ergebnis = await verwaltung().kaufe();
            kauft = false;
            if (beendet) return; // iPhone: oben schon geschlossen und gemeldet
            setzeBeschaeftigt(false);
            // Der Kauf kann auch währenddessen als Ereignis angekommen sein.
            const schonPro = verwaltung().info().grund === 'kauf';
            if (ergebnis === 'gekauft' || schonPro) {
                beenden(true);
                await zeigeMeldung({ titel: t('pro.erfolgTitel'), text: t('pro.erfolgText'), knopfText: t('pro.weiter') });
                return;
            }
            if (ergebnis === 'ausstehend') meldungEl.textContent = t(window.api.plattform() === 'android' ? 'pro.ausstehendAndroid' : 'pro.ausstehend');
            else if (ergebnis === 'ungeprueft') meldungEl.textContent = t('pro.kaufUngeprueft');
            else if (ergebnis === 'fehler') meldungEl.textContent = t('pro.fehler');
            // abgebrochen: keine Meldung, Dialog bleibt offen
        });

        wiederherstellenBtn.addEventListener('click', async () => {
            if (beschaeftigt) return;
            meldungEl.textContent = '';
            setzeBeschaeftigt(true);
            const { pro, meldung } = await stelleKaeufeWiederHer();
            setzeBeschaeftigt(false);
            if (pro) {
                beenden(true);
                await zeigeMeldung({ titel: t('pro.erfolgTitel'), text: meldung, knopfText: t('pro.weiter') });
                return;
            }
            meldungEl.textContent = meldung;
        });

        fokussiereOhneSprung(nichtJetztBtn);
        verwaltung().preis().then((wert) => {
            preis = wert;
            setzeKaufenKnopf();
        }).catch(() => {
            preis = null;
            setzeKaufenKnopf();
            if (!meldungEl.textContent) meldungEl.textContent = t('pro.preisFehler');
        });
    });
}

async function frageNach(info) {
    if (window.api.plattform() === 'ios') verwaltung().pruefeErneut();
    else if (info.geprueft) return info;
    return verwaltung().warteAufPruefung(3000);
}

// Vor dem Öffnen des Formulars "Neues Abo" und vor dem Speichern: true = darf anlegen.
export async function pruefeNeuenEintrag() {
    let info = verwaltung().info();
    if (info.pro && info.grund !== 'unklar') return true;
    const anzahl = (await window.api.loadAbos()).length;
    if (anzahl < GRATIS_GRENZE) return true;
    // Der Store hat noch nicht geantwortet: kurz warten. Danach gilt die Grenze, auch wenn er nie
    // antwortet. iPhone: Vorher immer noch einmal fragen (ohne Anmeldefenster).
    info = await frageNach(info);
    if (darfAnlegen(info.pro, anzahl)) return true;
    return zeigeProDialog();
}

// Vor dem Wiederherstellen einer Sicherung: true = darf ersetzen.
// Ohne Pro ändert sich nichts, weder die Einträge noch die Datei.
export async function pruefeWiederherstellung(neu, anzahlText) {
    const darf = async (info) => darfWiederherstellen(window.api.plattform(), info.pro, neu, (await window.api.loadAbos()).length);
    let info = verwaltung().info();
    if (await darf(info)) return true;
    info = await frageNach(info);
    if (await darf(info)) return true;
    if (!(await zeigeProDialog(tPlattform('pro.textSicherung', { anzahl: anzahlText, grenze: GRATIS_GRENZE })))) return false;
    // Erst die Danke-Meldung schließen lassen, dann fragt die App, ob ersetzt werden soll.
    while (document.querySelector('.bestaetigung-overlay')) await new Promise((weiter) => { setTimeout(weiter, 100); });
    return true;
}

// Einmaliger Danke-Hinweis für Bestandskäufer. Ist gerade ein Fenster offen,
// beim nächsten Start.
let dankLaeuft = false;

// true, solange der Danke-Hinweis offen ist (oder gerade geöffnet wird). Die Hinweise beim
// Start (index.js) warten dann bis zum nächsten Start: Kommt die Antwort des Stores schon,
// während die Liste gezeichnet wird, ist der Danke-Hinweis bereits gezeigt und gemerkt.
export function dankAktiv() {
    return dankLaeuft;
}

export async function zeigeDankFallsFaellig() {
    if (dankLaeuft) return;
    const info = verwaltung().info();
    if (!info.dankFaellig) return;
    // Ab 2.2.0 nie zusammen mit einem anderen Hinweis (z.B. wenn der Store erst nach
    // dem Start antwortet und schon der Fristen-Hinweis steht): dann beim nächsten Start.
    if (document.querySelector('.modal-overlay:not([hidden]), .faelligkeit-toast')) return;
    dankLaeuft = true;
    try {
        await verwaltung().merkeDankGezeigt();
        await zeigeMeldung({ titel: t('pro.dankTitel'), text: t('pro.dankText') });
    } finally {
        dankLaeuft = false;
    }
}

// Nur im Android-Kauf-Test-Build (AWP_KAUF_TEST=ja beim Bauen): deutlicher Hinweis
// in der Fußzeile, damit dieser Build nie mit der Store-Version verwechselt wird.
function zeigeKaufTestHinweis() {
    if (!verwaltung().info().kaufTest || document.getElementById('kauf-test-hinweis')) return;
    const footer = document.querySelector('.site-footer');
    if (!footer) return;
    const hinweis = document.createElement('p');
    hinweis.id = 'kauf-test-hinweis';
    hinweis.className = 'test-stand';
    hinweis.textContent = 'KAUF-TEST-BUILD – nicht für den Store';
    footer.appendChild(hinweis);
}

export function initPro() {
    document.getElementById('btn-pro-freischalten').addEventListener('click', () => zeigeProDialog());
    document.getElementById('btn-pro-wiederherstellen').addEventListener('click', async (e) => {
        const knopf = e.currentTarget;
        const meldungEl = document.getElementById('pro-meldung');
        knopf.disabled = true;
        meldungEl.textContent = '';
        const { meldung } = await stelleKaeufeWiederHer();
        knopf.disabled = false;
        meldungEl.textContent = meldung;
    });
    verwaltung().beobachte(() => {
        zeichneStatus();
        zeigeKaufTestHinweis();
        zeigeDankFallsFaellig();
    });
    zeichneStatus();
    zeigeKaufTestHinweis();
}
