/**
 * fix1-220.test.js | 2.2.0, Behebung der Funde aus PRUEFBERICHT-2.2.0-RUNDE1.md.
 * Jeder Test war vor der Behebung rot.
 * Lauf: npm test
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SPRACHEN, t, setzeSprache } from '../src/i18n.js';

const LANG = Object.keys(SPRACHEN);
const lies = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const inSprache = (lang, fn) => { setzeSprache(lang); try { return fn(); } finally { setzeSprache('de'); } };
const ohneTags = (s) => s.replace(/<[^>]+>/g, ' ');

test('Fund 13: ES/PT, kein gemeinsames Objekt für „perder“ und „cambiar/trocar“', () => {
    for (const lang of ['es', 'pt']) {
        for (const k of ['erinnerung.altText', 'erinnerung.nieText']) {
            const s = inSprache(lang, () => t(k, { anzahl: 60 }));
            assert.doesNotMatch(s, /si pierdes o cambias|se perder ou trocar/, `${lang} ${k}`);
        }
    }
    assert.match(inSprache('es', () => t('erinnerung.altText')), /si pierdes el móvil o cambias de móvil/);
    assert.match(inSprache('pt', () => t('erinnerung.altText')), /se você perder o celular ou trocar de aparelho/);
});

test('Fund 14: „Kündigung zurücknehmen?“ hat einen eindeutigen Nein-Knopf (5 Sprachen)', () => {
    const erwartet = { de: 'Gekündigt lassen', en: 'Keep canceled', es: 'Mantener la cancelación', fr: 'Garder la résiliation', pt: 'Manter o cancelamento' };
    for (const lang of LANG) {
        inSprache(lang, () => {
            assert.equal(t('zuruecknehmen.nein'), erwartet[lang], lang);
            assert.notEqual(t('zuruecknehmen.nein'), t('knopf.abbrechen'), lang);
            assert.notEqual(t('zuruecknehmen.ja'), t('zuruecknehmen.nein'), lang);
        });
    }
    assert.equal(inSprache('fr', () => t('zuruecknehmen.knopf')), 'Revenir sur la résiliation');
    assert.equal(inSprache('fr', () => t('zuruecknehmen.ja')), 'Revenir sur la résiliation');
    // Das Fenster nutzt den neuen Schlüssel.
    assert.match(lies('src/app.js'), /abbrechenText: t\('zuruecknehmen\.nein'\)/);
});

test('Fund 14: Fenster „Gekündigt zum“ hat keinen Knopf „Cancel/Cancelar“ neben dem Kündigen', () => {
    for (const lang of LANG) {
        inSprache(lang, () => {
            const nein = t('gekuendigt.nein');
            assert.ok(nein && nein !== 'gekuendigt.nein', lang);
            assert.doesNotMatch(nein, /^(Cancel|Cancelar|Annuler|Abbrechen)$/, lang);
        });
    }
    assert.match(lies('src/app.js'), /abbrechenText: t\('gekuendigt\.nein'\)/);
});

test('Fund 15: Englisch in der Zukunft', () => {
    setzeSprache('en');
    try {
        assert.match(t('gekuendigt.sparstAb'), /you’ll save/);
        assert.match(t('ersparnis.summeLaufend'), /you’ll pay/);
        assert.match(t('ersparnis.summeLaufend.eins'), /you’ll pay/);
    } finally { setzeSprache('de'); }
});

test('Fund 16: Französisch „remonte à“ statt „date de … jours“', () => {
    const fr = lies('src/i18n/fr.js');
    assert.doesNotMatch(fr, /date de \{anzahl\} jours|date de 60 jours|date de plus de 60 jours/);
    assert.match(inSprache('fr', () => t('erinnerung.altTitel', { anzahl: 60 })), /remonte à 60 jours/);
});

test('Fund 17: Mail-Betreff klein nach dem Doppelpunkt, in der Hilfe gleich', () => {
    const erwartet = {
        fr: 'Abo-Warner Pro\u00A0: sauvegarde du {datum}',
        es: 'Abo-Warner Pro: copia de seguridad del {datum}',
        pt: 'Abo-Warner Pro: backup de {datum}'
    };
    for (const [lang, soll] of Object.entries(erwartet)) {
        assert.equal(inSprache(lang, () => t('mail.betreff')), soll, lang);
        const hilfe = inSprache(lang, () => t('hilfe.inhalt'));
        const kopf = soll.replace(/ (du|del|de) \{datum\}$/, '');
        assert.ok(hilfe.includes(kopf), `${lang}: Hilfe nennt „${kopf}“`);
    }
});

test('Fund 18: ES Datenschutz „(opcional)“ statt „(voluntario)“', () => {
    assert.doesNotMatch(lies('src/i18n/es.js'), /voluntario/);
});

test('Fund 19: DE einheitlich „Mailprogramm“', () => {
    assert.doesNotMatch(lies('src/i18n/de.js'), /Mail-Programm/);
});

test('Fund 20: PT Datenschutz, beim Kauf ist die AppVektor gemeint, nicht „o fornecedor“', () => {
    const ds = inSprache('pt', () => t('datenschutz.inhalt'));
    assert.doesNotMatch(ds, /transmite dados ao fornecedor;/);
    assert.match(ds, /O app não transmite dados à AppVektor; da Apple ou do Google, a AppVektor recebe apenas/);
});

test('Fund 20 (gleicher Fehler in DE/EN/ES): Datenschutz nennt AppVektor, wo nicht der Vertragspartner gemeint ist', () => {
    const doppelt = { de: /an den Anbieter|erhält der Anbieter/, en: /to the provider|the provider only/, es: /al proveedor|el proveedor solo/, pt: /ao fornecedor;|o fornecedor recebe/ };
    for (const [lang, muster] of Object.entries(doppelt)) {
        const ds = inSprache(lang, () => t('datenschutz.inhalt'));
        assert.doesNotMatch(ds, muster, lang);
    }
});

test('Fund 21: Datenschutz nennt die interne Nummer im Archiv (5 Sprachen)', () => {
    const muster = { de: /eine interne Nummer dieser Kündigung/, en: /an internal number/, es: /un número interno/, fr: /un numéro interne/, pt: /um número interno/ };
    for (const lang of LANG) {
        const ds = ohneTags(inSprache(lang, () => t('datenschutz.inhalt')));
        assert.match(ds, muster[lang], lang);
    }
});

test('Fund 22: französische Schlüsselwörter höchstens 100 Byte, ohne „budget“', () => {
    const md = lies('store-assets/store-texte-2.2.0.md');
    const zeile = md.split('\n').find((z) => z.startsWith('abonnement,contrat'));
    assert.ok(zeile);
    assert.equal(zeile.trim(), 'abonnement,contrat,résilier,gérer,dépenses,rappel,préavis,essai,échéance,factures,paiement');
    assert.ok(Buffer.byteLength(zeile.trim(), 'utf8') <= 100);
});

// Fund 11: Hilfe bleibt bei 12 Fragen („Was passiert nach dem Kündigen?“ eigene Frage),
// jede Antwort höchstens 4 Schritte (Absätze und Aufzählungspunkte), je Schritt höchstens
// zwei kurze Sätze (höchstens 24 Wörter). In Anführungszeichen zählt kein Satzende.
const hilfeFragen = (html) => [...html.matchAll(/<details class="hilfe-frage">\s*<summary>([\s\S]*?)<\/summary>\s*<div class="hilfe-antwort">([\s\S]*?)<\/div>\s*<\/details>/g)].map((m) => ({ frage: m[1].trim(), antwort: m[2] }));
const nurText = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const schritte = (antwort) => [...antwort.matchAll(/<(li|p)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => nurText(m[2]));
const saetze = (s) => s
    .replace(/(„[^“]*“|«[^»]*»|“[^”]*”)/g, (q) => q.replace(/[.?!]/g, '§'))
    .replace(/\b(z\.\s?B|e\.\s?g|p\.\s?ej|p\.\s?ex|ca|aprox|env|approx|bzw|p)\./gi, '$1§')
    .split(/(?<=[.!?])\s+(?=[„“"«A-ZÄÖÜÉÈÀÁÍÓÚ¿¡0-9])/).filter(Boolean);
const woerter = (s) => s.split(/\s+/).filter((w) => /\p{L}|\d/u.test(w)).length;

test('Fund 11: Hilfe 12 Fragen, je Antwort höchstens 4 Schritte, je Schritt höchstens 2 kurze Sätze (5 Sprachen)', () => {
    const kuendigen = { de: 'Was passiert nach dem Kündigen?', en: 'What happens after I cancel?', es: '¿Qué pasa después de cancelar?', fr: 'Que se passe-t-il après la résiliation\u00A0?', pt: 'O que acontece depois de cancelar?' };
    for (const lang of LANG) {
        const f = hilfeFragen(SPRACHEN[lang]['hilfe.inhalt']);
        assert.equal(f.length, 12, lang);
        assert.equal(f[8].frage, kuendigen[lang], `${lang}: eigene Frage zum Kündigen`);
        for (const { frage, antwort } of f) {
            const s = schritte(antwort);
            assert.ok(s.length <= 4, `${lang} „${frage}“: ${s.length} Schritte`);
            for (const schritt of s) {
                const z = saetze(schritt);
                assert.ok(z.length <= 2, `${lang} „${frage}“: ${z.length} Sätze in „${schritt.slice(0, 60)}…“`);
                for (const satz of z) assert.ok(woerter(satz) <= 24, `${lang} „${frage}“: ${woerter(satz)} Wörter in „${satz.slice(0, 60)}…“`);
            }
        }
    }
});

test('Fund 9: Android „Per E-Mail sichern“ zählt nur eine gewählte Mail-App (Quelltext)', () => {
    const java = lies('android/app/src/main/java/com/abowarner/pro/MailSicherungPlugin.java');
    // Auswahl meldet die gewählte App über einen PendingIntent an einen eigenen Empfänger.
    assert.match(java, /Intent\.createChooser\([^;]*getIntentSender\(\)\)/);
    assert.match(java, /PendingIntent\.FLAG_MUTABLE/);
    assert.match(java, /meldung\.setPackage\(context\.getPackageName\(\)\)/, 'ausdrücklich nur an die eigene App');
    assert.match(java, /EXTRA_CHOSEN_COMPONENT/);
    assert.match(java, /RECEIVER_NOT_EXPORTED/);
    assert.match(java, /unregisterReceiver\(empfaenger\)/, 'nach Gebrauch abgemeldet');
    // Das bloße Verlassen der App (Home-Taste, Bildschirm aus) zählt nicht mehr.
    assert.doesNotMatch(java, /handleOnStop/);
    assert.doesNotMatch(java, /verlassen \|\|/);
    assert.match(java, /if \(gewaehlt \|\| result\.getResultCode\(\) == Activity\.RESULT_OK\)/);
    // Nur ein Mailprogramm: direkt öffnen, Start gilt als gewählt.
    assert.match(java, /start = ziele\.get\(0\);\s*\n\s*gewaehlt = true;/);
    // Meldung nach der Rückkehr geht nicht verloren: kurz warten.
    assert.match(java, /postDelayed\(wartenEnde, WARTEN_AUF_MELDUNG_MS\)/);
    assert.match(java, /if \(wartenderAufruf != null\) schliesseAb\(wartenderAufruf, true\)/);
    // Keine neue Berechtigung im eigenen Manifest.
    const manifest = lies('android/app/src/main/AndroidManifest.xml');
    assert.deepEqual([...manifest.matchAll(/<uses-permission[^>]*android:name="([^"]+)"/g)].map((m) => m[1]).sort(), ['android.permission.INTERNET']);
});

test('Funde 3/5/6: weiche Trennstellen nur auf der Seite, nie in Sprachdateien oder Ausgabetexten', async () => {
    const { trenne, entferne, WOERTER } = await import('../src/silbentrennung.js');
    // Trennen und Entfernen ergeben wieder genau den Text; doppeltes Trennen ändert nichts.
    for (const w of WOERTER) {
        const wort = w.replace(/\|/g, '');
        const getrennt = trenne(`Die ${wort}.`);
        assert.equal(getrennt, `Die ${w.replace(/\|/g, '\u00AD')}.`);
        assert.equal(trenne(getrennt), getrennt);
        assert.equal(entferne(getrennt), `Die ${wort}.`);
    }
    // Keine Trennstelle in den Quellen von PDF, Schreiben, Mail, Teilen und Sicherung.
    for (const lang of LANG) assert.ok(!lies(`src/i18n/${lang}.js`).includes('\u00AD'), `${lang}: Sprachdatei ohne U+00AD`);
    // Diese Texte entstehen aus Daten und Sprachdateien; kein Programmteil liest Text aus der Seite.
    for (const datei of fs.readdirSync(new URL('../src', import.meta.url)).filter((n) => n.endsWith('.js'))) {
        const code = lies(`src/${datei}`).replace(/\/\/.*$/gm, '');
        assert.ok(!/=\s*[\w.$()[\]'"#-]*\.(textContent|innerText)\b(?!\s*=)/.test(code), `${datei}: liest keinen Seitentext`);
    }
});

test('Funde 3/5: Platzhalter kurz genug für 320 px bei großer Schrift (5 Sprachen)', () => {
    for (const lang of LANG) {
        assert.equal(SPRACHEN[lang]['feld.kostenPlatzhalter'], '{betrag}', `${lang}: Kosten-Platzhalter nur der Betrag`);
        assert.ok(SPRACHEN[lang]['suche.platzhalter'].length <= 14, `${lang}: Such-Platzhalter höchstens 14 Zeichen`);
    }
});
