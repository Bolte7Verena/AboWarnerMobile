/**
 * fix3-221.test.js | Punkte aus store-assets/PRUEFBERICHT-2.2.1-FIX2.md (BERICHT-2.2.1-FIX3.md).
 * Fehler 1: Gekauftes Pro endet erst nach 3 Zählungen mit je mindestens 24 Stunden Abstand.
 * Fehler 3: Mit Pro sperrt eine defekte pro-status.json das Eintragen nicht.
 * Fehler 5: Hilfe. Dazu Datenschutz und Version.
 * Gegenprobe: Mit dem Code von vc13 (Commit 8deae1c) fallen alle Tests durch.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { build } from 'esbuild';
import * as pro from '../src/pro.js';

const STUNDE = 3600000;
const TAG = 24 * STUNDE;
const KEY = 'abo-warner:pro-status';
const INST = Date.UTC(2027, 0, 5, 9);
const SPRACHEN = ['de', 'en', 'es', 'fr', 'pt'];

// Ein Handy: echte Zeit (laeuft), Uhr des Nutzers (uhr, frei verstellbar), Zeitpunkt des Einschaltens.
function handy() {
    const h = { f: {}, l: {}, laeuft: 0, an: -5000, neustarts: 3, uhr: INST, messpunkt: true };
    h.warte = (ms) => { h.laeuft += ms; h.uhr += ms; };
    h.neustart = () => { h.an = h.laeuft; h.neustarts++; };
    h.stand = () => JSON.parse(h.f['pro-status.json']);
    return h;
}

const ok = (kauf, preis = true) => ({ kauf, preis });
const LEER = ok(false);
const DA = ok(true);

async function start(h, { kauf, preis = true, haengt = false, wirft = false, preisHaengt = false } = LEER) {
    const inst = { ersteInstallation: INST, letzteAktualisierung: INST, altdaten: false, vorherBenutzt: false, festgehalten: true, kaufTest: false };
    const v = pro.erzeugeProVerwaltung({
        plattform: 'android', zeitlimitMs: 20, installationZeitlimitMs: 20, jetzt: () => new Date(h.uhr),
        dateien: { lies: async (n) => h.f[n] ?? null, schreibe: async (n, t) => { h.f[n] = t; }, liste: async () => Object.keys(h.f) },
        lokal: { lies: (k) => h.l[k] ?? null, schreibe: (k, t) => { h.l[k] = t; }, schluessel: () => Object.keys(h.l) },
        store: {
            installation: async () => inst,
            status: async () => {
                if (haengt) await new Promise(() => {});
                if (wirft) throw new Error('Play Store');
                return { ...inst, kaufAktiv: kauf, ...(h.messpunkt ? { laufzeit: h.laeuft - h.an, neustarts: h.messpunkt === 'ohneNeustarts' ? -1 : h.neustarts } : {}) };
            },
            produkt: async () => { if (preisHaengt) await new Promise(() => {}); if (!preis) throw new Error('offline'); return { preis: '1,00' }; },
            kaufe: async () => ({ ergebnis: 'gekauft' }), wiederherstellen: async () => ({ kaufAktiv: kauf === true }), beiAenderung() {}
        }
    });
    const echt = Date.now; // Die Regel darf die Uhr des Geräts nicht benutzen.
    Date.now = () => h.uhr;
    try {
        await v.starte();
        await v.warteAufPruefung(500);
    } finally {
        Date.now = echt;
    }
    return v;
}
const grund = async (h, o) => (await start(h, o)).info().grund;
async function gekauft() {
    const h = handy();
    assert.equal(await grund(h, DA), 'kauf');
    return h;
}

// ======================= Fehler 1 =======================

test('Fehler 1: 20 schnelle Starts bei einer Google-Störung mit leerer Liste: Pro bleibt', async () => {
    const h = await gekauft();
    for (let i = 0; i < 20; i++) { h.warte(1000); assert.equal(await grund(h), 'kauf', `Start ${i + 1}`); }
});

test('Fehler 1: Ende genau bei der 3. Zählung, je mindestens 24 Stunden; viele Starts am selben Tag zählen einmal', async () => {
    const h = await gekauft();
    assert.equal(await grund(h), 'kauf', '1. Zählung');
    for (const zaehlung of [2, 3]) {
        for (let i = 0; i < 23; i++) { h.warte(STUNDE); assert.equal(await grund(h), 'kauf', `vor Zählung ${zaehlung}, Stunde ${i + 1}`); }
        h.warte(STUNDE - 1);
        assert.equal(await grund(h), 'kauf', `vor Zählung ${zaehlung}: 1 ms zu früh`);
        h.warte(1);
        assert.equal(await grund(h), zaehlung === 2 ? 'kauf' : 'kostenlos', `Zählung ${zaehlung}`);
    }
    assert.equal('kaufLeer' in h.stand() || 'kaufLeerSeit' in h.stand(), false, 'Zählung aufgeräumt');
    assert.equal(await grund(h, DA), 'kauf', 'Kauf wieder da: sofort Pro');
    for (let i = 0; i < 5; i++) assert.equal(await grund(h), 'kauf', 'danach beginnt alles von vorn');
});

test('Fehler 1: offline, langsam und Play-Store-Fehler zählen nie', async () => {
    const h = await gekauft();
    await start(h);
    h.warte(TAG);
    await start(h); // 2. Zählung
    assert.equal(await grund(h), 'kauf', 'zweiter Start am selben Tag');
    for (const nie of [ok(null), ok(null, false), ok(false, false), { wirft: true }, { haengt: true }, { kauf: false, preisHaengt: true }]) {
        for (let i = 0; i < 3; i++) { h.warte(2 * TAG); assert.equal(await grund(h, nie), 'kauf', JSON.stringify(nie)); }
        assert.equal(h.stand().kaufLeer, 2, JSON.stringify(nie));
    }
    assert.equal(await grund(h), 'kostenlos', 'erst die nächste echte Antwort ist die 3. Zählung');
});

test('Fehler 1: Kauf zwischendurch gefunden: Zählung beginnt von vorn', async () => {
    const h = await gekauft();
    for (let runde = 0; runde < 3; runde++) {
        await start(h); h.warte(TAG); await start(h); h.warte(TAG);
        assert.equal(await grund(h, DA), 'kauf');
        assert.equal('kaufLeer' in h.stand(), false);
        for (let i = 0; i < 4; i++) assert.equal(await grund(h), 'kauf', `Runde ${runde}, schneller Start ${i}`);
        await start(h, DA);
    }
});

test('Fehler 1: verstellte Uhr nimmt durch schnelle Starts kein Pro und hält die Zählung nicht an', async () => {
    const spruenge = [[TAG, TAG, TAG], [3650 * TAG, -7300 * TAG, 3650 * TAG], [-400 * TAG, 400 * TAG, TAG], [40 * TAG, 40 * TAG, 40 * TAG, -120 * TAG]];
    for (const folge of spruenge) {
        const h = await gekauft();
        await start(h);
        for (let runde = 0; runde < 3; runde++) for (const s of folge) { h.uhr += s; h.warte(1000); assert.equal(await grund(h), 'kauf', JSON.stringify(folge.map((x) => x / TAG))); }
        // Uhr bleibt falsch (weit zurück): Nach echten 2 mal 24 Stunden endet Pro trotzdem.
        h.uhr = Date.UTC(1990, 0, 1);
        h.warte(TAG); assert.equal(await grund(h), 'kauf');
        h.warte(TAG); assert.equal(await grund(h), 'kostenlos', 'Zählung steht nicht still');
    }
});

test('Fehler 1: Neustarts des Handys: schnelle Neustarts zählen nicht, sichere Zeit wird zusammengezählt', async () => {
    for (const art of [true, 'ohneNeustarts']) {
        const h = await gekauft();
        h.messpunkt = art;
        await start(h);
        for (let i = 0; i < 10; i++) { h.neustart(); h.uhr += 30 * TAG; h.warte(60000); assert.equal(await grund(h), 'kauf', `Neustart ${i}`); }
        // Jeden Abend aus: morgens an, nach 13 Stunden geöffnet. Sicher sind je 13 Stunden.
        const verlauf = [];
        for (let tag = 0; tag < 5; tag++) { h.warte(11 * STUNDE); h.neustart(); h.warte(13 * STUNDE); verlauf.push(await grund(h)); }
        assert.equal(verlauf[0], 'kauf');
        // Ohne Neustartzähler ist nur sicher, was über die letzte Laufzeit hinausgeht: langsamer, nie schneller.
        assert.equal(verlauf[3], art === true ? 'kostenlos' : 'kauf', verlauf.join());
    }
});

test('Fehler 1: ohne Messpunkt nie zählen; Zähler aus vc13 beendet Pro nicht', async () => {
    const h = await gekauft();
    h.messpunkt = false;
    for (let i = 0; i < 6; i++) { h.warte(2 * TAG); assert.equal(await grund(h), 'kauf'); }
    h.messpunkt = true;
    h.f['pro-status.json'] = h.l[KEY] = JSON.stringify({ ...h.stand(), kaufLeer: 2 });
    for (let i = 0; i < 4; i++) assert.equal(await grund(h), 'kauf', 'Stand aus vc13 mit 2 Zählungen');
});

// ======================= Fehler 3 (echte api.js) =======================

const NACHBAU = `
const g = () => globalThis.__awp3;
export const Capacitor = { isNativePlatform: () => true, getPlatform: () => 'android' };
export const registerPlugin = (name) => (name === 'Kauf' ? g().kauf : {});
export const Directory = { Data: 'DATA', Cache: 'CACHE' };
export const Encoding = { UTF8: 'utf8' };
export const Share = {};
export const Filesystem = {
    readFile: async ({ path }) => { if (path === 'pro-status.json' && g().defekt.lesen) throw new Error('E/A-Fehler'); if (!(path in g().f)) { const e = new Error('File does not exist'); e.code = 'OS-PLUG-FILE-0008'; throw e; } return { data: g().f[path] }; },
    writeFile: async ({ path, data }) => { if (path.startsWith('pro-status') && g().defekt.schreiben) throw new Error('E/A-Fehler'); g().f[path] = data; },
    rename: async ({ from, to }) => { g().f[to] = g().f[from]; delete g().f[from]; },
    readdir: async () => ({ files: Object.keys(g().f).map((name) => ({ name })) })
};`;
const gebaut = build({
    entryPoints: ['src/api.js'], bundle: true, format: 'iife', write: false, logLevel: 'silent',
    plugins: [{ name: 'nachbau', setup(b) { b.onResolve({ filter: /^@capacitor\// }, () => ({ path: 'capacitor', namespace: 'nachbau' })); b.onLoad({ filter: /.*/, namespace: 'nachbau' }, () => ({ contents: NACHBAU })); } }]
}).then((x) => x.outputFiles[0].text);
async function app(f, l, defekt, kauf) {
    const inst = { ersteInstallation: INST, letzteAktualisierung: INST, altdaten: false, vorherBenutzt: false, festgehalten: true, kaufTest: false, laufzeit: 1000, neustarts: 1 };
    globalThis.__awp3 = { f, defekt, kauf: { installation: async () => inst, status: async () => ({ ...inst, kaufAktiv: kauf }), produkt: async () => ({ preis: '1,00' }), addListener() {} } };
    const localStorage = { getItem: (k) => l[k] ?? null, setItem: (k, t) => { l[k] = String(t); }, removeItem: (k) => { delete l[k]; }, key: (i) => Object.keys(l)[i], get length() { return Object.keys(l).length; } };
    const window = {};
    new Function('window', 'localStorage', await gebaut)(window, localStorage);
    await window.api.pro.starte();
    await window.api.pro.warteAufPruefung(200);
    return window.api;
}
const abo = (n) => ({ id: `id${n}`, name: `Streaming-Abo ${n}`, kosten: 5, waehrung: 'EUR', turnus: 'Monatlich', naechsteZahlung: '2027-06-01' });

test('Fehler 3: mit Pro (gekauft und alter Käufer) sperrt eine defekte pro-status.json nicht; ohne Pro bleibt die Sperre (Loch 9)', async () => {
    const faelle = [{ lesen: true }, { schreiben: true }, { lesen: true, schreiben: true }];
    for (const defekt of faelle) for (const wer of ['gekauft', 'bestand']) {
        const f = { 'pro-status.json': 'kaputt{' };
        const l = wer === 'bestand' ? { [KEY]: JSON.stringify({ version: 1, bestand: true, grund: 'installation', kauf: false, angelegtAm: '' }) } : {};
        const api = await app(f, l, defekt, wer === 'gekauft');
        assert.equal(api.pro.info().pro, true);
        for (let i = 1; i <= 5; i++) await api.saveAbo(abo(i));
        assert.equal(JSON.parse(f['abos.json']).length, 5, `${wer}, ${JSON.stringify(defekt)}`);
    }
    for (const defekt of faelle.slice(1)) {
        const f = {};
        const api = await app(f, {}, defekt, false);
        await assert.rejects(() => api.saveAbo(abo(1)));
        assert.equal(f['abos.json'], undefined, 'ohne Pro kein Eintrag ohne Pro-Stand');
    }
});

// ======================= Fehler 5, Datenschutz, Version =======================

const TEXTE = {
    de: ['Käufe wiederherstellen', 'Sicherung wiederherstellen', /endet Pro, auf Android auch bei dauerhaft anderem Google-Konto.*richtigen Konto ist Pro sofort zurück/, /wann das zuletzt gezählt wurde \(gemessen an Laufzeit und Neustarts/, 'neues Handy, was nun?'],
    en: ['Restore purchases', 'Restore backup', /ends Pro, as does permanently using another Google Account on Android.*restores Pro immediately/, /when this was last counted \(measured by the device’s running time and restarts/, 'new phone. What now?'],
    es: ['Restaurar compras', 'Restaurar copia de seguridad', /Pro termina.*usando siempre otra cuenta de Google.*cuenta correcta vuelve enseguida/, /cuándo se contó por última vez \(medido por el tiempo de funcionamiento y los reinicios/, 'móvil nuevo. ¿Y ahora qué?'],
    fr: ['Restaurer les achats', 'Restaurer une sauvegarde', /Pro prend fin.*usage durable d’un autre compte Google.*bon compte rétablit aussitôt Pro/, /quand cela a été compté pour la dernière fois \(mesuré d’après la durée de fonctionnement et les redémarrages/, 'nouveau téléphone. Que faire'],
    pt: ['Restaurar compras', 'Restaurar backup', /Pro termina.*usando sempre outra Conta do Google.*conta certa volta imediatamente/, /quando isso foi contado pela última vez \(medido pelo tempo de funcionamento e pelas reinicializações/, 'celular novo. E agora?']
};
for (const l of SPRACHEN) test(`Fehler 5 und Datenschutz (${l}): anderes Google-Konto, Käufe vor Sicherung, Zeitpunkt der letzten Zählung`, () => {
    const [kauf, sicherung, konto, zeit, frage] = TEXTE[l];
    const quelle = fs.readFileSync(`src/i18n/${l}.js`, 'utf8');
    const ab = quelle.indexOf(`${frage}`, quelle.indexOf('hilfe-frage'));
    const antwort = quelle.slice(ab, quelle.indexOf('</ol>', ab));
    assert.ok(antwort.includes(kauf) && antwort.indexOf(kauf) < antwort.indexOf(sicherung), 'Reihenfolge der Schritte');
    assert.equal((antwort.match(/<li>/g) || []).length, 4);
    const text = quelle.replace(/<\/?span[^>]*>/g, ''); // ab 2.2.1 iPhone: Android-Teile sind markiert
    assert.match(text, konto);
    assert.match(text, zeit);
});

test('Version: vc14 ist 2.2.1, das Kauf-Plugin liefert den Messpunkt unabhängig von der Uhr', () => {
    const gradle = fs.readFileSync('android/app/build.gradle', 'utf8');
    assert.match(gradle, /def storeVersionCode = 14\b/);
    assert.match(gradle, /versionName kaufTest \? "2\.2\.1-kauftest" : "2\.2\.1"/);
    const java = fs.readFileSync('android/app/src/main/java/com/abowarner/pro/KaufPlugin.java', 'utf8');
    assert.match(java, /put\("laufzeit", SystemClock\.elapsedRealtime\(\)\)/);
    assert.doesNotMatch(java, /currentTimeMillis/);
});
