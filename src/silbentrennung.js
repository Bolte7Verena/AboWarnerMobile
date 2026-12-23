/**
 * silbentrennung.js | Trennung langer Wörter bei großer Systemschrift (ab 2.2.0,
 * Prüfbericht Runde 1, Funde 3, 5, 6).
 *
 * - Nur bei vergrößerter Schrift: Ein unsichtbares Prüfkästchen von 1em Breite zeigt, wie
 *   groß die Schrift gerade ist (Android: Schriftgröße des Systems). Über 17 px bekommt
 *   <html> die Klasse "grosse-schrift". Bei normaler Schrift ändert sich nichts.
 * - Dann trennt CSS (hyphens: auto) und zusätzlich setzt diese Datei weiche Trennstellen
 *   (U+00AD) in feste lange Wörter der App-Texte, an den Silbengrenzen aus WOERTER. So wird
 *   auch ohne Trennwörterbuch des Geräts richtig mit Strich getrennt.
 * - Nur in Textknoten der Seite, nie in Eingabefeldern, Textfeldern, Auswahllisten oder
 *   Elementen mit data-ohne-trennung. Texte für PDF, Schreiben, Mail, Teilen und Sicherung
 *   entstehen aus den Daten und den Sprachdateien, nie aus der Seite: Dort kommt kein
 *   Trennzeichen hinein. Wird die Schrift wieder normal, werden alle Trennstellen entfernt.
 */

export const GRENZE_PX = 17;
const SHY = '\u00AD';

// Feste lange Wörter der App-Texte, die bei großer Schrift nicht in eine Zeile passen,
// mit ihren Trennstellen ("|"). Geschrieben wie im Text; Groß-/Kleinschreibung zählt.
export const WOERTER = [
    // Deutsch
    'Daten|schutz|er|klä|rung',
    'Kün|di|gungs|frist', 'Kün|di|gungs|fris|ten',
    'Kün|di|gungs|schrei|ben',
    'Test|zeit|raum',
    'wie|der|her|stel|len',
    'Kün|di|gungs|be|stä|ti|gung', 'Ver|trags|be|stä|ti|gung', 'Ein|gangs|be|stä|ti|gung',
    'wie|der|her|ge|stellt', 'Wie|der|her|stel|lung', 'wie|der|her|zu|stel|len',
    'Da|ten|schutz|an|fra|gen', 'Da|ten|schutz|be|stim|mun|gen', 'Da|ten|ver|ar|bei|tung',
    'Te|le|kom|mu|ni|ka|ti|on', 'In|ter|net|ver|bin|dung', 'Be|wer|tungs|fens|ter',
    // Portugiesisch
    'can|ce|la|men|to',
    // Spanisch
    'Te|le|co|mu|ni|ca|cio|nes',
];

const AUSLASSEN = 'input, textarea, select, option, script, style, [data-ohne-trennung]';

let tabelle = null;
let muster = null;

function baue() {
    tabelle = new Map();
    for (const eintrag of WOERTER) tabelle.set(eintrag.replace(/\|/g, ''), eintrag.replace(/\|/g, SHY));
    const woerter = [...tabelle.keys()].sort((a, b) => b.length - a.length).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    // Ganze Wörter (auch am Wortanfang groß oder klein, wie im Text), Buchstaben aller 5 Sprachen.
    muster = woerter.length ? new RegExp(`(?<![\\p{L}\\u00AD])(${woerter.join('|')})(?![\\p{L}\\u00AD])`, 'gu') : null;
}

// Fügt die Trennstellen in einen Text ein (ohne vorhandene doppelt zu setzen).
export function trenne(text) {
    if (!tabelle) baue();
    const ohne = entferne(text);
    if (!muster) return ohne;
    return ohne.replace(muster, (w) => tabelle.get(w) || w);
}

export function entferne(text) {
    return text.includes(SHY) ? text.split(SHY).join('') : text;
}

function textknoten(wurzel, fn) {
    if (!wurzel) return;
    if (wurzel.nodeType === Node.TEXT_NODE) {
        if (!wurzel.parentElement || !wurzel.parentElement.closest(AUSLASSEN)) fn(wurzel);
        return;
    }
    if (wurzel.nodeType !== Node.ELEMENT_NODE && wurzel.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return;
    if (wurzel.nodeType === Node.ELEMENT_NODE && wurzel.closest(AUSLASSEN)) return;
    const gang = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT, {
        acceptNode: (k) => (k.parentElement && k.parentElement.closest(AUSLASSEN) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
    });
    for (let k = gang.nextNode(); k; k = gang.nextNode()) fn(k);
}

// Mailadressen: Umbruchstelle nach dem "@" (<wbr>), damit nicht mitten im Namen umbrochen wird.
// Kopiert wird die Adresse unverändert; beim Zurück auf normale Schrift wird das <wbr> entfernt.
const UMBRUCH_ATTR = 'data-awp-umbruch';
function setzeMailUmbruch(k) {
    const i = k.data.indexOf('@');
    if (i < 1 || i === k.data.length - 1 || !/[\p{L}\p{N}]/u.test(k.data[i + 1])) return;
    const rest = k.splitText(i + 1);
    const wbr = document.createElement('wbr');
    wbr.setAttribute(UMBRUCH_ATTR, '');
    rest.parentNode.insertBefore(wbr, rest);
}

function setzeTrennung(wurzel) {
    const mail = [];
    textknoten(wurzel, (k) => {
        const neu = trenne(k.data);
        if (neu !== k.data) k.data = neu;
        if (k.data.includes('@')) mail.push(k);
    });
    mail.forEach(setzeMailUmbruch);
}

function entferneTrennung(wurzel) {
    textknoten(wurzel, (k) => {
        if (k.data.includes(SHY)) k.data = entferne(k.data);
    });
    for (const wbr of wurzel.querySelectorAll('wbr[' + UMBRUCH_ATTR + ']')) {
        const eltern = wbr.parentNode;
        wbr.remove();
        eltern.normalize();
    }
}

export function initSilbentrennung() {
    if (typeof document === 'undefined' || !document.body) return;
    const probe = document.createElement('div');
    probe.setAttribute('aria-hidden', 'true');
    probe.setAttribute('data-ohne-trennung', '');
    probe.style.cssText = 'position:absolute;left:-9999px;top:0;width:1em;height:0;overflow:hidden;visibility:hidden;pointer-events:none;font-size:1rem;';
    document.body.appendChild(probe);

    let aktiv = false;
    let offen = new Set();
    let geplant = false;
    const beobachter = new MutationObserver((liste) => {
        if (!aktiv) return;
        for (const m of liste) {
            if (m.type === 'characterData') offen.add(m.target);
            else m.addedNodes.forEach((k) => offen.add(k));
        }
        if (geplant) return;
        geplant = true;
        // Gleich nach der Änderung, noch vor dem Zeichnen.
        queueMicrotask(() => {
            geplant = false;
            const knoten = offen;
            offen = new Set();
            if (aktiv) knoten.forEach((k) => { if (k.isConnected) setzeTrennung(k); });
        });
    });

    function pruefe() {
        const gross = probe.getBoundingClientRect().width > GRENZE_PX;
        if (gross === aktiv) return;
        aktiv = gross;
        document.documentElement.classList.toggle('grosse-schrift', gross);
        if (gross) {
            setzeTrennung(document.body);
            beobachter.observe(document.body, { childList: true, subtree: true, characterData: true });
        } else {
            beobachter.disconnect();
            offen = new Set();
            entferneTrennung(document.body);
        }
    }

    if (typeof ResizeObserver === 'function') new ResizeObserver(pruefe).observe(probe);
    window.addEventListener('resize', pruefe);
    document.addEventListener('visibilitychange', pruefe);
    pruefe();
}
