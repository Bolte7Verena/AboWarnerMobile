/**
 * fix2-220.test.js | 2.2.0, Behebung der Funde aus PRUEFBERICHT-2.2.0-RUNDE2.md.
 * Lauf: npm test
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SPRACHEN, t, setzeSprache } from '../src/i18n.js';
import {
    leererStand, leseStand, schreibeStand, ergaenzeErstenEintrag, ermittleErinnerung, letzteSicherungInfo, merkeAenderung
} from '../src/sicherungsstand.js';

const LANG = Object.keys(SPRACHEN);
const lies = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const inSprache = (lang, fn) => { setzeSprache(lang); try { return fn(); } finally { setzeSprache('de'); } };
const tag = (j, m, d, h = 12) => new Date(j, m - 1, d, h).getTime();

// ---------- Fund 1: Update von 2.1.0, keine falsche Behauptung "nicht gesichert" ----------

test('Fund 1: 2.1.0 mit alten Einträgen, dann 2.2.0: keine Erinnerung beim ersten Start, nach 60 Tagen neutral', () => {
    // 2.1.0 kannte keinen Sicherungsstand: Speicher leer, Einträge über ein Jahr alt.
    const abos = [{ id: 'abo_' + tag(2025, 10, 1) }, { id: 'abo_' + tag(2026, 2, 14) }];
    const erster = tag(2026, 12, 28, 9);
    let stand = leseStand(null);
    stand = ergaenzeErstenEintrag(stand, abos, erster);
    assert.equal(ermittleErinnerung(stand, abos.length, erster), null, 'erster Start');
    // gespeichert und wieder gelesen (wie in api.js)
    stand = leseStand(schreibeStand(stand));
    // ein späterer Start ergänzt nichts mehr
    assert.equal(ergaenzeErstenEintrag(stand, abos, tag(2027, 1, 5)).ersterEintrag, erster);
    assert.equal(ermittleErinnerung(stand, abos.length, tag(2027, 2, 25)), null, '59 Tage');
    const e = ermittleErinnerung(stand, abos.length, tag(2027, 2, 26));
    assert.deepEqual(e, { art: 'nie', tage: 60 });
    // Zeile "Letzte Sicherung": kein Datum bekannt
    assert.equal(letzteSicherungInfo(stand, tag(2027, 2, 26)), null);
});

test('Fund 1: neuer Nutzer ohne Sicherung: 60 Tage nach dem ersten Eintrag (wie bisher)', () => {
    const s = merkeAenderung(leererStand(), tag(2027, 1, 1));
    assert.equal(ermittleErinnerung(s, 1, tag(2027, 3, 1)), null);
    assert.equal(ermittleErinnerung(s, 1, tag(2027, 3, 2)).art, 'nie');
});

test('Fund 1: Texte bei unbekanntem Stand sind neutral, ohne Tage und ohne "nicht gesichert"', () => {
    const verboten = {
        de: /noch nicht gesichert|nur auf diesem Handy|Noch keine Sicherung/i,
        en: /not backed up|only on this phone|No backup on this device yet/i,
        es: /aún no tienen copia|solo están en este móvil|Aún no hay/i,
        fr: /pas encore sauvegardés|uniquement sur ce téléphone|pour l’instant/i,
        pt: /ainda não têm backup|apenas neste celular|Ainda não há backup/i
    };
    for (const lang of LANG) {
        for (const k of ['daten.letzteNie', 'erinnerung.nieTitel', 'erinnerung.nieText']) {
            const s = inSprache(lang, () => t(k, { anzahl: 345 }));
            assert.doesNotMatch(s, /345|\{anzahl\}/, `${lang} ${k}: keine Tage`);
            assert.doesNotMatch(s, verboten[lang], `${lang} ${k}`);
        }
    }
    assert.equal(inSprache('de', () => t('daten.letzteNie')), 'Auf diesem Gerät ist keine Sicherung vermerkt.');
    // Hilfe: kein "noch nie gesichert" mehr
    assert.doesNotMatch(lies('src/i18n/de.js'), /Hast du noch nie gesichert/);
    assert.doesNotMatch(lies('src/i18n/en.js'), /If you have never backed up/);
});

// ---------- Fund 2: Hilfe beschreibt die Ersparnis wie die App ----------

test('Fund 2: Hilfe sagt nicht mehr „zählt erst ab dem Vertragsende“, sondern was die Summe zeigt', () => {
    const alt = /zählt sie erst ab dem Vertragsende|only count from its end date|cuenta a partir de su fecha de fin|ne compte qu’à partir de sa date de fin|só conta a partir da data de término/;
    const neu = {
        de: /wie viel du weniger zahlst, sobald alle beendet sind/,
        en: /how much less you’ll pay once all of them have ended/,
        es: /cuánto pagarás de menos cuando todos hayan terminado/,
        fr: /combien vous paierez en moins une fois tous les contrats terminés/,
        pt: /quanto vai pagar a menos quando todos tiverem terminado/
    };
    for (const lang of LANG) {
        const hilfe = inSprache(lang, () => t('hilfe.inhalt'));
        assert.doesNotMatch(hilfe, alt, lang);
        assert.match(hilfe, neu[lang], lang);
    }
    // Die App schreibt in diesem Fall „…sobald alle gekündigten Verträge beendet sind“ (unverändert)
    assert.match(inSprache('de', () => t('ersparnis.summeLaufend', { anzahl: 2, betrag: '1 €' })), /sobald alle gekündigten Verträge beendet sind/);
});

// ---------- Fund 3: Dateiname des Nachfass-Schreibens ----------

test('Fund 3: Nachfass-PDF heißt „Bitte um …“, nicht wie die Bestätigung selbst', () => {
    const soll = { de: 'Bitte-um-Kuendigungsbestaetigung', en: 'Request-cancellation-confirmation', es: 'Solicitud-confirmacion-cancelacion', fr: 'Demande-confirmation-resiliation', pt: 'Pedido-confirmacao-cancelamento' };
    for (const lang of LANG) {
        const name = SPRACHEN[lang]['datei.nachfass'];
        assert.equal(name, soll[lang], lang);
        assert.match(name, /^[A-Za-z-]+$/, `${lang}: nur Buchstaben und Bindestrich`);
        assert.notEqual(name, SPRACHEN[lang]['datei.schreiben'], lang);
    }
});

// ---------- Fund 4: EN/ES/FR/PT nach dem Doppelpunkt klein (außer Eigennamen) ----------

test('Fund 4: nach dem Doppelpunkt klein in EN, ES, FR, PT (Hilfe, Datenschutz, Betreff)', () => {
    const eigen = /^(Apple|Google|Android|iPhone|iPad|Jens|AppVektor|Abo-Warner|Pro|Plano|Empresa)/;
    for (const lang of ['en', 'es', 'fr', 'pt']) {
        for (const [k, v] of Object.entries(SPRACHEN[lang])) {
            for (const m of String(v).matchAll(/([^\s<>]+)[ \u00a0\u202f]?:(?:<\/strong>)? ([A-ZÁÉÍÓÚÀÂÊÔÇ][A-Za-zÀ-ÿ’-]*)/g)) {
                if (eigen.test(m[2]) || /^(Owner|owner|Titular|titular|Propriétaire|propriétaire|Proprietário|proprietário|ex\.)$/.test(m[1])) continue;
                assert.fail(`${lang} ${k}: „${m[0]}“`);
            }
        }
    }
    assert.equal(inSprache('en', () => t('mail.betreff', { datum: '1' })), 'Abo-Warner Pro: backup from 1');
    // Deutsch bleibt groß (ganze Sätze nach dem Doppelpunkt)
    assert.match(inSprache('de', () => t('hilfe.inhalt')), /Android:<\/strong> Mit/);
});

// ---------- Fund 5: Deutsch einheitlich „z.B.“ ----------

test('Fund 5: Deutsch überall „z.B.“, kein „z. B.“', () => {
    for (const [k, v] of Object.entries(SPRACHEN.de)) assert.doesNotMatch(String(v), /z\.[ \u00a0\u202f]B\./, k);
    assert.ok(Object.values(SPRACHEN.de).some((v) => String(v).includes('z.B.')));
});

// ---------- Fund 6: Deutsch „…“ mit Leerzeichen davor ----------

test('Fund 6: Deutsch Auslassungspunkte mit Leerzeichen („Abos suchen …“)', () => {
    assert.equal(SPRACHEN.de['suche.platzhalter'], 'Abos suchen …');
    for (const [k, v] of Object.entries(SPRACHEN.de)) assert.doesNotMatch(String(v), /[A-Za-zäöüßÄÖÜ]…/, k);
});

// ---------- Fund 7: Datenschutz mit den Begriffen der App ----------

test('Fund 7: Datenschutz FR „stockage local“, ES/FR/PT „frecuencia/fréquence/frequência“, PT ohne Doppelung', () => {
    const ds = (lang) => inSprache(lang, () => t('datenschutz.inhalt'));
    assert.doesNotMatch(ds('fr'), /mémoire locale/);
    assert.doesNotMatch(ds('es'), /periodicidad/);
    assert.doesNotMatch(ds('fr'), /périodicité/);
    assert.doesNotMatch(ds('pt'), /periodicidade/);
    assert.match(ds('es'), /la moneda, la frecuencia/);
    assert.match(ds('fr'), /la devise, la fréquence/);
    assert.match(ds('pt'), /a moeda, a frequência/);
    assert.doesNotMatch(ds('pt'), /o app guarda no armazenamento local do app/);
});

// ---------- Fund 8: PT „nada para fazer backup“ ----------

test('Fund 8: PT „Ainda não há nada para fazer backup.“', () => {
    assert.equal(SPRACHEN.pt['daten.nichtsZuSichern'], 'Ainda não há nada para fazer backup. Adicione primeiro uma entrada.');
});

// ---------- Fund 9: Hilfe in kurzen Schritten ----------

const hilfeFragen = (lang) => SPRACHEN[lang]['hilfe.inhalt'].split(/<details/).slice(1);
const hilfeSchritte = (frage) => [...frage.matchAll(/<(li|p)>([\s\S]*?)<\/\1>/g)]
    .map((x) => x[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
function hilfeSaetze(text) {
    // Punkte in Zitaten („…“, “…”, «…») und Abkürzungen beenden keinen Satz.
    let s = text.replace(/„[^“]*“|“[^”]*”|«[^»]*»/g, (m) => m.replace(/[.!?]/g, '§'));
    s = s.replace(/z\.B\.|bzw\.|e\.g\.|p\. ej\.|p\. ex\.|ca\./g, (m) => m.replace(/\./g, '§'));
    return s.split(/(?<=[.!?])\s+/).filter((x) => /\p{L}/u.test(x));
}
const woerter = (satz) => satz.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

test('Fund 9: Hilfe: höchstens 4 Schritte je Antwort, je Schritt höchstens 2 kurze Sätze, keine Semikolons', () => {
    for (const lang of LANG) {
        const grenze = lang === 'de' || lang === 'en' ? 22 : 24;
        const fragen = hilfeFragen(lang);
        assert.equal(fragen.length, 12, lang);
        fragen.forEach((f, i) => {
            const schritte = hilfeSchritte(f);
            assert.ok(schritte.length <= 4, `${lang} F${i + 1}: ${schritte.length} Schritte`);
            schritte.forEach((s, j) => {
                assert.ok(!s.includes(';'), `${lang} F${i + 1}.${j + 1} Semikolon`);
                const z = hilfeSaetze(s);
                assert.ok(z.length <= 2, `${lang} F${i + 1}.${j + 1}: ${z.length} Sätze`);
                for (const satz of z) assert.ok(woerter(satz) <= grenze, `${lang} F${i + 1}.${j + 1}: ${woerter(satz)} Wörter`);
            });
        });
    }
});

test('Fund 9: Hilfe: kein Inhalt verloren, alle Sprachen gleich aufgebaut', () => {
    const de = hilfeFragen('de').map((f) => hilfeSchritte(f).length);
    for (const lang of LANG) {
        const h = SPRACHEN[lang]['hilfe.inhalt'];
        assert.deepEqual(hilfeFragen(lang).map((f) => hilfeSchritte(f).length), de, lang);
        assert.equal(h.split('kontakt@appvektor.com').length - 1, 2, lang);
        for (const muss of ['GPA.', '{grenze}', '14', ' 7 ', '60', 'hilfe-punkt rot', 'hilfe-punkt grau']) assert.ok(h.includes(muss), `${lang}: ${muss}`);
    }
    // Beispiele aus den umgeschriebenen Schritten
    const h = (l) => SPRACHEN[l]['hilfe.inhalt'];
    assert.match(h('de'), /denn die App verschickt nichts\./);
    assert.match(h('en'), /since the app sends nothing itself\./);
    assert.match(h('es'), /porque la app no envía nada por sí misma\./);
    assert.match(h('fr'), /car l’application n’envoie rien elle-même\./);
    assert.match(h('pt'), /pois o app não envia nada sozinho\./);
    assert.match(h('de'), /Kauf vor der Umstellung/);
    assert.match(h('en'), /purchase from before the switch/);
});

// ---------- Fund 10: EN „not even us“ ----------

test('Fund 10: EN Hilfe „no one, including us, can bring your subscriptions back“', () => {
    const h = SPRACHEN.en['hilfe.inhalt'];
    assert.doesNotMatch(h, /not even us/);
    assert.match(h, /no one, including us, can bring your subscriptions back: they were stored only on your phone\./);
});

// ---------- Fund 17: UTF-16 ohne BOM mit Leerraum vor der Klammer ----------

import { pruefeSicherung, dekodiereDatei } from '../src/sicherung.js';

const alsUtf16 = (text, be) => new Uint8Array([...text].flatMap((z) => {
    const c = z.charCodeAt(0); return be ? [c >> 8, c & 255] : [c & 255, c >> 8];
}));

test('Fund 17: UTF-16 ohne BOM wird auch nach Leerzeichen, Tab oder Zeilenumbruch erkannt', () => {
    const abo = { id: 'abo_1', name: 'Fitnessstudio Ü – sehr langer Name mit Umlauten äöüß', kosten: 1234567.89, waehrung: 'EUR', turnus: 'Monatlich', kategorie: 'Sport', naechsteZahlung: '2028-02-29', kuendigungsfristTage: 30 };
    const json = JSON.stringify([abo], null, 2);
    setzeSprache('de');
    for (const vorne of ['', ' ', '\r\n', '\n\t  ', '\r\n\r\n']) {
        for (const be of [false, true]) {
            const r = pruefeSicherung(dekodiereDatei(alsUtf16(vorne + json, be)));
            assert.ok(r.ok, `${JSON.stringify(vorne)} ${be ? 'BE' : 'LE'}: ${r.meldung}`);
            assert.equal(r.abos[0].name, abo.name);
            assert.equal(r.abos[0].naechsteZahlung, '2028-02-29');
        }
        // auch ein Objekt mit "abos"
        const obj = JSON.stringify({ app: 'abo-warner-pro', version: 2, abos: [abo], ersparnis: [] });
        assert.ok(pruefeSicherung(dekodiereDatei(alsUtf16(vorne + obj, false))).ok);
    }
    // UTF-8 mit Leerraum davor bleibt UTF-8
    assert.ok(pruefeSicherung(dekodiereDatei(new TextEncoder().encode('\r\n  ' + json))).ok);
    // nur Leerraum in UTF-16 oder leere Datei: verständliche Ablehnung, kein Absturz
    assert.equal(pruefeSicherung(dekodiereDatei(alsUtf16('  \r\n', false))).ok, false);
    assert.equal(pruefeSicherung(dekodiereDatei(new Uint8Array(0))).ok, false);
    assert.equal(pruefeSicherung(dekodiereDatei(new Uint8Array([0x20]))).ok, false);
    // UTF-16, aber kein JSON: abgelehnt
    assert.equal(pruefeSicherung(dekodiereDatei(alsUtf16('  Hallo', false))).ok, false);
});

// ---------- Fund 18: Uhr war vorgestellt ----------

import { begrenzeAufJetzt, merkeSicherung, merkeSpaeter } from '../src/sicherungsstand.js';

test('Fund 18: Zeiten in der Zukunft gelten als jetzt, „Später“ höchstens 14 Tage', () => {
    const zukunft = tag(2027, 6, 1);
    const jetzt = tag(2026, 12, 25, 10);
    // Sicherung und Änderung mit vorgestellter Uhr, dann Uhr richtig gestellt
    const roh = schreibeStand({ letzteSicherung: zukunft, weg: 'mail', letzteAenderung: zukunft, ersterEintrag: zukunft, spaeterBis: tag(2030, 1, 1) });
    const s1 = leseStand(roh, jetzt);
    assert.equal(s1.letzteSicherung, jetzt);
    assert.equal(s1.letzteAenderung, jetzt);
    assert.equal(s1.ersterEintrag, jetzt);
    assert.equal(s1.spaeterBis, merkeSpaeter(leererStand(), jetzt).spaeterBis);
    assert.equal(s1.weg, 'mail');
    assert.deepEqual(letzteSicherungInfo(s1, jetzt), { tage: 0, weg: 'mail' });
    // gespeichert (api.js schreibt den begrenzten Stand zurück), über den Jahreswechsel weiter
    const s2 = leseStand(schreibeStand(s1), tag(2027, 1, 4, 10));
    assert.deepEqual(letzteSicherungInfo(s2, tag(2027, 1, 4, 10)), { tage: 10, weg: 'mail' });
    // „Später“ endet nach 14 Tagen, nicht erst 2030
    const ohneSicherung = leseStand(schreibeStand({ ersterEintrag: tag(2026, 9, 1), spaeterBis: tag(2030, 1, 1) }), jetzt);
    assert.equal(ermittleErinnerung(ohneSicherung, 3, tag(2027, 1, 7, 10)), null, 'noch in den 14 Tagen');
    assert.equal(ermittleErinnerung(ohneSicherung, 3, tag(2027, 1, 8, 11))?.art, 'nie', 'nach 14 Tagen');
    // Zeitumstellung (28.03.2027): 14 Kalendertage
    const fr = tag(2027, 3, 20, 10);
    const s3 = leseStand(schreibeStand({ spaeterBis: tag(2029, 1, 1) }), fr);
    assert.equal(new Date(s3.spaeterBis).getDate(), 3);
    assert.equal(new Date(s3.spaeterBis).getHours(), 10);
});

test('Fund 18: richtige Zeiten bleiben unverändert, ohne jetzt wird nichts begrenzt', () => {
    const jetzt = tag(2028, 2, 29, 12);
    let s = merkeSicherung(leererStand(), tag(2028, 1, 31), 'datei');
    s = merkeAenderung(s, tag(2028, 2, 1));
    s = merkeSpaeter(s, tag(2028, 2, 20));
    const text = schreibeStand(s);
    assert.deepEqual(leseStand(text, jetzt), leseStand(text));
    assert.deepEqual(begrenzeAufJetzt(s, jetzt), s);
    assert.deepEqual(begrenzeAufJetzt(leererStand(), jetzt), leererStand());
    // ohne jetzt: alter Aufruf bleibt wie bisher
    const zukunft = schreibeStand({ letzteSicherung: tag(2030, 1, 1) });
    assert.equal(leseStand(zukunft).letzteSicherung, tag(2030, 1, 1));
    // api.js liest mit jetzt und schreibt den begrenzten Stand zurück
    const api = lies('src/api.js');
    assert.match(api, /leseStand\(text, Date\.now\(\)\)/);
    assert.match(api, /lokal\.schreibe\(SICHERUNGSSTAND_KEY, schreibeStand\(stand\)\)/);
});

// ---------- Nachtrag: Hilfe „frühestens 60 Tage“ ----------

test('Hilfe: ohne vermerkte Sicherung „frühestens“ 60 Tage nach dem ersten Eintrag (5 Sprachen)', () => {
    const erwartet = {
        de: 'Ist keine Sicherung vermerkt, frühestens 60 Tage nach dem ersten Eintrag.',
        en: 'If no backup is recorded, at the earliest 60 days after your first entry.',
        es: 'Si no consta ninguna copia, como muy pronto 60 días después de tu primera entrada.',
        fr: 'Si aucune sauvegarde n’est connue, au plus tôt 60 jours après votre première entrée.',
        pt: 'Se nenhum backup estiver registrado, no mínimo 60 dias depois do seu primeiro cadastro.'
    };
    for (const lang of LANG) assert.ok(SPRACHEN[lang]['hilfe.inhalt'].includes(erwartet[lang]), lang);
});
