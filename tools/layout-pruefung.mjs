// Gemeinsame Layout-Prüfung für die Prüfwerkzeuge (ab 2.2.0, Prüfbericht Runde 1, Fund 12).
//
// Gemessen wird gegen die EINGESTELLTE Bildschirmbreite, nicht gegen innerWidth: Mit
// Handy-Nachbildung macht Chrome die Seite bei zu breitem Inhalt selbst breiter
// (z.B. innerWidth 554 statt 320), dann fiele kein Überlauf mehr auf.
//
// Geprüft wird:
//  - Seite breiter als der Bildschirm, Elemente ragen links/rechts heraus
//  - abgeschnittener Text (overflow hidden/clip, auch "…")
//  - Text, der aus seinem Kasten über den Bildschirm oder einen abschneidenden Vorfahren ragt
//  - Datums- und Auswahlfelder, deren Inhalt nicht ganz zu sehen ist, und Platzhalter leerer Felder
//  - Knöpfe, Bilder und Felder, die sich gegenseitig überdecken
//  - Wörter und Zahlen (ab 3 Zeichen), die mitten im Wort umbrechen, außer an einem weichen
//    Trennzeichen (Chrome meldet den Trennstrich am Zeichen danach). Dafür wird die
//    automatische Silbentrennung kurz abgeschaltet: Sie hängt vom Gerät ab, auf dem
//    schlechtesten Gerät gibt es sie nicht.
// Rückgabe: Liste der Funde (leer = in Ordnung).
export function layoutPruefung(breite) {
    return `(() => {
    const w = ${Number(breite)}, aus = [];
    const sichtbar = (el) => { if (el.closest('[hidden]') || el.closest('script,style,svg,template')) return false; const zu = el.closest('details:not([open])'); if (zu && zu !== el && !el.closest('summary')) return false; const r = el.getBoundingClientRect(); if (!r.width || !r.height) return false; const s = getComputedStyle(el); return s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.01; };
    const name = (el) => (typeof el.className === 'string' && el.className.trim() ? el.className.trim().split(/\\s+/).slice(0, 2).join('.') : el.tagName.toLowerCase()) + (el.id ? '#' + el.id : '');
    const scrollt = (el) => { for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) { const s = getComputedStyle(p); if (/(auto|scroll)/.test(s.overflowX) && p.clientWidth < w) return true; } return false; };
    if (document.documentElement.scrollWidth > w + 0.5) aus.push('Seite breiter als Bildschirm: ' + document.documentElement.scrollWidth + ' > ' + w);
    const alle = [...document.querySelectorAll('body *')].filter(sichtbar);
    for (const el of alle) {
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        if ((r.right > w + 0.5 || r.left < -0.5) && !scrollt(el) && s.position !== 'fixed') aus.push('ragt raus: ' + name(el) + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
        if (el.children.length === 0 && el.textContent.trim() && /hidden|clip/.test(s.overflowX) && el.scrollWidth > el.clientWidth + 1) aus.push('abgeschnitten: ' + name(el) + ' "' + el.textContent.trim().slice(0, 40) + '"');
    }
    // Text, der aus seinem Kasten ragt (z.B. "white-space: nowrap" oder ein langes Wort bei
    // großer Schrift): Der Kasten bleibt schmal, ein Vorfahr mit "overflow: hidden" schneidet
    // den Text unsichtbar ab, scrollWidth bleibt gleich. Darum wird der Text selbst gemessen,
    // gegen den Bildschirm und den nächsten abschneidenden Vorfahren (Prüfbericht 2.2.0 Runde 2, Fund 16).
    const textBereich = document.createRange();
    for (const el of alle) {
        if (el.closest('.sr-only, [aria-hidden="true"]') || scrollt(el) || getComputedStyle(el).position === 'fixed') continue;
        const texte = [...el.childNodes].filter((k) => k.nodeType === 3 && k.data.trim());
        if (!texte.length) continue;
        let links = 0, rechts = w;
        for (let p = el; p && p !== document.documentElement; p = p.parentElement) {
            const ps = getComputedStyle(p);
            if (ps.overflowX !== 'visible' || ps.overflowY !== 'visible') { const pr = p.getBoundingClientRect(); links = Math.max(links, pr.left); rechts = Math.min(rechts, pr.right); break; }
        }
        for (const k of texte) {
            textBereich.selectNodeContents(k);
            const rs = [...textBereich.getClientRects()].filter((x) => x.width > 0);
            if (!rs.length) continue;
            const r0 = Math.max(...rs.map((x) => x.right)), l0 = Math.min(...rs.map((x) => x.left));
            if (r0 > rechts + 1 || l0 < links - 1) aus.push('Text ragt raus: ' + name(el) + ' "' + k.data.trim().slice(0, 40) + '" ' + Math.round(l0) + '..' + Math.round(r0) + ' statt ' + Math.round(links) + '..' + Math.round(rechts));
        }
    }
    // Datums- und Auswahlfelder: steht der ganze Inhalt im Feld?
    const leinwand = document.createElement('canvas').getContext('2d');
    for (const el of alle.filter((e) => e.matches('input[readonly], select'))) {
        const s = getComputedStyle(el);
        const text = el.tagName === 'SELECT' ? (el.options[el.selectedIndex]?.text || '') : el.value;
        if (!text) continue;
        leinwand.font = s.font;
        const platz = el.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
        if (leinwand.measureText(text).width > platz + 1) aus.push('Feld abgeschnitten: ' + name(el) + ' "' + text + '"');
    }
    // Platzhalter leerer Eingabefelder: ganz zu lesen?
    for (const el of alle.filter((e) => e.matches('input[placeholder]:not([type=hidden]), textarea[placeholder]'))) {
        if (el.value || !el.placeholder || el.tagName === 'TEXTAREA') continue;
        const s = getComputedStyle(el), sp = getComputedStyle(el, '::placeholder');
        leinwand.font = sp.font || s.font;
        const platz = el.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
        if (leinwand.measureText(el.placeholder).width > platz + 1) aus.push('Platzhalter abgeschnitten: ' + name(el) + ' "' + el.placeholder + '"');
    }
    // Überdeckung: Knöpfe, Links, Bilder und Felder derselben Ebene dürfen sich nicht überlappen.
    const ebene = (el) => el.closest('.modal-overlay, .faelligkeit-toast, .site-header') || document.body;
    const teile = alle.filter((e) => e.matches('button, a[href], img, input:not([type=hidden]), select, textarea, summary, .brand-icon') && e.getBoundingClientRect().width > 2);
    for (let i = 0; i < teile.length; i++) for (let j = i + 1; j < teile.length; j++) {
        const a = teile[i], b = teile[j];
        if (a.contains(b) || b.contains(a) || ebene(a) !== ebene(b)) continue;
        const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        const x = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left), y = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
        if (x > 2 && y > 2) aus.push('überdeckt: ' + name(a) + ' / ' + name(b));
    }
    // Wörter mitten im Wort umbrochen (ohne Silbentrennung des Geräts).
    // Als erzeugtes Stylesheet (adoptedStyleSheets): Ein <style>-Element würde die
    // Content-Security-Policy der App (style-src 'self') blockieren.
    const stil = new CSSStyleSheet();
    stil.replaceSync('*{hyphens:manual!important;-webkit-hyphens:manual!important}');
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, stil];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    let n;
    while ((n = walker.nextNode())) {
        const p = n.parentElement;
        if (!p || p.closest('textarea, input, select, option, script, style, svg, [hidden]') || !sichtbar(p)) continue;
        // Eingaben der Nutzer (Name des Eintrags): nur Wörter bis 14 Buchstaben, längere dürfen notfalls umbrechen.
        const nutzer = !!p.closest('.abo-name, .nachfrage-name');
        const re = /[\\p{L}\\p{N}\\u00AD]{3,}/gu;
        let m;
        while ((m = re.exec(n.data))) {
            const wort = m[0];
            if (nutzer && wort.replace(/\\u00AD/g, '').length > 14) continue;
            range.setStart(n, m.index); range.setEnd(n, m.index + wort.length);
            const tops = new Set([...range.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top)));
            if (tops.size < 2) continue;
            let vorher = null;
            for (let i = 0; i < wort.length; i++) {
                range.setStart(n, m.index + i); range.setEnd(n, m.index + i + 1);
                const z = [...range.getClientRects()].find((x) => x.width > 0);
                if (!z) continue;
                if (vorher !== null && z.top > vorher + 2) { if (!wort.slice(Math.max(0, i - 2), i + 1).includes('\\u00AD')) aus.push('Wort zerbrochen: ' + wort.replace(/\\u00AD/g, '') + ' (' + name(p) + ')'); break; }
                vorher = z.top;
            }
        }
    }
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== stil);
    return [...new Set(aus)].slice(0, 15);
})()`;
}
