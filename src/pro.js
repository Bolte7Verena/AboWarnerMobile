/**
 * pro.js | Kostenlos und Pro (ab 2.1.0).
 *
 * - Kostenlos: bis zu GRATIS_GRENZE Einträge (Abos und Verträge), alle Funktionen.
 * - Pro: einmaliger In-App-Kauf "pro_unbegrenzt" (nicht verbrauchbar), unbegrenzt
 *   viele Einträge. Der Preis kommt immer aus dem Store, nie aus dem Code.
 * - Bestandskäufer (App vor dem Stichtag 31.01.2027 erhalten) sind automatisch Pro:
 *     iPhone:  Apples Kaufbeleg (AppTransaction): ursprüngliches Kaufdatum vor dem
 *              Stichtag oder ursprüngliche Buildnummer <= 5 (alle bezahlten Builds).
 *              In Apples Testumgebung (TestFlight, App-Prüfung) liefert Apple immer
 *              "1.0" und ein Platzhalter-Datum, deshalb zählt der Beleg dort nicht.
 *     Android: erstes Installationsdatum der App auf diesem Gerät vor dem Stichtag.
 *     Beide:   Markierung beim ersten Start von 2.1.0, wenn schon Daten einer
 *              älteren Version auf dem Gerät liegen.
 *   Einmal erkannt, bleibt "Bestand" dauerhaft.
 * - Unklar (offline, Store antwortet nicht, iOS 15 ohne Kaufbeleg): wie Pro.
 * - Ein Kauf wird nur entzogen, wenn der Store das wirklich meldet: Apple mit
 *   Widerrufsdatum; Google, wenn eine erfolgreiche Abfrage den Kauf zweimal
 *   hintereinander nicht mehr enthält (erstattete Käufe fallen dort heraus).
 * - Nie wird ein Eintrag gelöscht oder versteckt. Gesperrt ist nur das Anlegen.
 *
 * Alles bleibt auf dem Gerät: Der Zustand liegt in pro-status.json (Datenordner
 * der App) und als Kopie im lokalen Speicher des WebViews.
 *
 * Ohne DOM und Capacitor; Dateien, lokaler Speicher und Store werden übergeben
 * (per Unit-Test prüfbar, siehe tests/pro.test.js).
 */

export const GRATIS_GRENZE = 3;
export const PRODUKT_ID = 'pro_unbegrenzt';
// Stichtag 31.01.2027 einschließlich, in jeder Zeitzone: bis 01.02.2027 12:00 UTC.
export const STICHTAG_GRENZE_MS = Date.UTC(2027, 1, 1, 12, 0, 0);
export const LETZTER_BEZAHLTER_IOS_BUILD = 5;
export const PRO_DATEI = 'pro-status.json';
export const PRO_SPEICHER_KEY = 'abo-warner:pro-status';
const LEERE_ANTWORTEN_BIS_ENTZUG = 2;
const STORE_ZEITLIMIT_MS = 15000;

export function darfAnlegen(pro, anzahl) {
    return pro === true || anzahl < GRATIS_GRENZE;
}

export function leererZustand(jetzt = new Date()) {
    return { version: 1, bestand: false, grund: null, kauf: false, dankGezeigt: false, leereAntworten: 0, angelegtAm: jetzt.toISOString() };
}

// Gespeicherter Text -> Zustand, oder null wenn unbrauchbar.
export function deuteZustand(text) {
    if (typeof text !== 'string' || !text.trim()) return null;
    let daten;
    try {
        daten = JSON.parse(text);
    } catch (error) {
        return null;
    }
    if (!daten || typeof daten !== 'object' || Array.isArray(daten) || daten.version !== 1) return null;
    return {
        version: 1,
        bestand: daten.bestand === true,
        grund: typeof daten.grund === 'string' ? daten.grund : null,
        kauf: daten.kauf === true,
        dankGezeigt: daten.dankGezeigt === true,
        leereAntworten: Number.isInteger(daten.leereAntworten) && daten.leereAntworten > 0 ? daten.leereAntworten : 0,
        angelegtAm: typeof daten.angelegtAm === 'string' ? daten.angelegtAm : ''
    };
}

// Liegen schon Daten einer älteren Version auf dem Gerät? (2.0.1: abos.json und
// Absender; ab 2.0.2 zusätzlich Sicherheitskopie, Sprache, Hauptwährung.)
export function hatAltdaten(dateinamen = [], speicherSchluessel = []) {
    return dateinamen.some((name) => /^abos.*\.json$/i.test(String(name)))
        || speicherSchluessel.some((key) => String(key).startsWith('abo-warner:') && key !== PRO_SPEICHER_KEY);
}

// Ursprüngliche iOS-Buildnummer ("5", "1.0") -> Zahl vor dem ersten Punkt, sonst NaN.
function buildNummer(wert) {
    const treffer = /^\s*(\d+)(\.\d+)*\s*$/.exec(String(wert ?? ''));
    return treffer ? Number(treffer[1]) : NaN;
}

// Antwort des nativen Plugins auswerten.
//   iOS:     { kaufAktiv, widerrufen, belegStatus: 'ok'|'ungeprueft'|'fehler'|'nichtVerfuegbar',
//              beleg: { umgebung, urspruenglicheVersion, urspruenglichesKaufdatum } }
//   Android: { kaufAktiv: true|false|null, ersteInstallation }
// Ergebnis: { bestandGrund, kauf: true|false|null, widerrufen, belegKlar }
export function werteStoreAus(plattform, antwort = {}) {
    const kauf = antwort.kaufAktiv === true ? true : (antwort.kaufAktiv === false ? false : null);
    if (plattform === 'ios') {
        const beleg = antwort.beleg;
        const belegKlar = antwort.belegStatus === 'ok' && !!beleg && typeof beleg === 'object';
        let bestandGrund = null;
        if (belegKlar && beleg.umgebung === 'Production') {
            const datum = Number(beleg.urspruenglichesKaufdatum);
            const build = buildNummer(beleg.urspruenglicheVersion);
            const vorStichtag = Number.isFinite(datum) && datum > 0 && datum < STICHTAG_GRENZE_MS;
            const bezahlterBuild = Number.isFinite(build) && build <= LETZTER_BEZAHLTER_IOS_BUILD;
            if (vorStichtag || bezahlterBuild) bestandGrund = 'beleg';
        }
        return { bestandGrund, kauf, widerrufen: antwort.widerrufen === true, belegKlar };
    }
    if (plattform === 'android') {
        const erste = Number(antwort.ersteInstallation);
        const belegKlar = Number.isFinite(erste) && erste > 0;
        return { bestandGrund: belegKlar && erste < STICHTAG_GRENZE_MS ? 'installation' : null, kauf, widerrufen: false, belegKlar };
    }
    return { bestandGrund: null, kauf: null, widerrufen: false, belegKlar: false };
}

// Auswertung in den gespeicherten Zustand übernehmen. Liefert { zustand, klar }.
export function fuehreZusammen(zustand, auswertung, plattform) {
    const neu = { ...zustand };
    if (auswertung.bestandGrund && !neu.bestand) {
        neu.bestand = true;
        neu.grund = auswertung.bestandGrund;
    }
    if (auswertung.kauf === true) {
        neu.kauf = true;
        neu.leereAntworten = 0;
    } else if (auswertung.widerrufen) {
        neu.kauf = false;
        neu.leereAntworten = 0;
    } else if (plattform === 'android' && auswertung.kauf === false && neu.kauf) {
        neu.leereAntworten = (neu.leereAntworten || 0) + 1;
        if (neu.leereAntworten >= LEERE_ANTWORTEN_BIS_ENTZUG) {
            neu.kauf = false;
            neu.leereAntworten = 0;
        }
    }
    return { zustand: neu, klar: auswertung.belegKlar && auswertung.kauf !== null };
}

// { pro, grund: 'web'|'bestand'|'kauf'|'unklar'|'kostenlos' }
export function berechnePro(plattform, zustand, klar) {
    if (plattform !== 'ios' && plattform !== 'android') return { pro: true, grund: 'web' };
    if (zustand.bestand) return { pro: true, grund: 'bestand' };
    if (zustand.kauf) return { pro: true, grund: 'kauf' };
    if (!klar) return { pro: true, grund: 'unklar' };
    return { pro: false, grund: 'kostenlos' };
}

function mitZeitlimit(versprechen, ms) {
    let timer;
    return Promise.race([
        versprechen,
        new Promise((_, ablehnen) => { timer = setTimeout(() => ablehnen(new Error('Zeitlimit')), ms); })
    ]).finally(() => clearTimeout(timer));
}

/**
 * Pro-Verwaltung zur Laufzeit.
 *   dateien: { lies(name) -> Text|null, schreibe(name, text), liste() -> [Dateinamen] }
 *   lokal:   { lies(key) -> Text|null, schreibe(key, text), schluessel() -> [Keys] }
 *   store:   null (Browser) oder { status(), produkt() -> { preis }, kaufe() -> { ergebnis },
 *            wiederherstellen() -> { kaufAktiv, widerrufen }, beiAenderung(callback) }
 */
export function erzeugeProVerwaltung({ plattform, dateien, lokal, store = null, jetzt = () => new Date(), zeitlimitMs = STORE_ZEITLIMIT_MS }) {
    let zustand = leererZustand(jetzt());
    let klar = false;
    let geprueft = false;
    let laufendePruefung = Promise.resolve();
    const beobachter = new Set();

    function info() {
        const nativ = plattform === 'ios' || plattform === 'android';
        return { ...berechnePro(plattform, zustand, klar), bestand: zustand.bestand, geprueft, dankFaellig: nativ && zustand.bestand && !zustand.dankGezeigt };
    }

    function melde() {
        const aktuell = info();
        beobachter.forEach((callback) => {
            try {
                callback(aktuell);
            } catch (error) {
                // Anzeige-Fehler dürfen den Status nicht stören.
            }
        });
    }

    async function ladeZustand() {
        try {
            const ausDatei = deuteZustand(await dateien.lies(PRO_DATEI));
            if (ausDatei) return ausDatei;
        } catch (error) {
            // weiter mit der Kopie
        }
        try {
            return deuteZustand(lokal.lies(PRO_SPEICHER_KEY));
        } catch (error) {
            return null;
        }
    }

    // Beide Ablagen, Fehler werden geschluckt: Im Zweifel wird beim nächsten Start
    // neu erkannt, und das fällt immer zugunsten des Nutzers aus.
    async function speichereZustand() {
        const text = JSON.stringify(zustand);
        try {
            await dateien.schreibe(PRO_DATEI, text);
        } catch (error) {
            // Kopie unten reicht
        }
        try {
            lokal.schreibe(PRO_SPEICHER_KEY, text);
        } catch (error) {
            // Datei oben reicht
        }
    }

    // nurKauf: Ereignis ohne Kaufbeleg (Kauf-Meldung, Wiederherstellen) – ändert "klar" nicht.
    async function uebernimm(auswertung, nurKauf = false) {
        const ergebnis = fuehreZusammen(zustand, auswertung, plattform);
        zustand = ergebnis.zustand;
        if (!nurKauf) klar = ergebnis.klar;
        await speichereZustand();
    }

    async function pruefeStore() {
        if (!store) {
            geprueft = true;
            melde();
            return;
        }
        try {
            const antwort = await mitZeitlimit(store.status(), zeitlimitMs);
            await uebernimm(werteStoreAus(plattform, antwort || {}));
        } catch (error) {
            klar = false;
        }
        geprueft = true;
        melde();
    }

    async function starte() {
        const geladen = await ladeZustand();
        if (geladen) {
            zustand = geladen;
        } else {
            // Erster Start von 2.1.0 (oder neuer) auf diesem Gerät.
            zustand = leererZustand(jetzt());
            try {
                const namen = await dateien.liste();
                const keys = lokal.schluessel();
                if (hatAltdaten(namen, keys)) {
                    zustand.bestand = true;
                    zustand.grund = 'daten';
                }
            } catch (error) {
                // Nicht feststellbar: Der Store-Abgleich unten entscheidet.
            }
            await speichereZustand();
        }
        if (store && typeof store.beiAenderung === 'function') {
            store.beiAenderung(async (ereignis = {}) => {
                await uebernimm({ bestandGrund: null, kauf: ereignis.kaufAktiv === true ? true : null, widerrufen: ereignis.widerrufen === true, belegKlar: false }, true);
                melde();
            });
        }
        melde();
        laufendePruefung = pruefeStore();
        return info();
    }

    return {
        starte,
        info,
        beobachte(callback) {
            beobachter.add(callback);
            return () => beobachter.delete(callback);
        },
        // Wartet höchstens ms auf die laufende Store-Prüfung.
        async warteAufPruefung(ms) {
            try {
                await mitZeitlimit(laufendePruefung, ms);
            } catch (error) {
                // Zeit abgelaufen: Stand wie er ist
            }
            return info();
        },
        // Erneut beim Store nachfragen, solange der Stand unklar ist (z.B. beim Zurückkehren in die App).
        pruefeErneut() {
            if (!klar && store) laufendePruefung = pruefeStore();
            return laufendePruefung;
        },
        async preis() {
            if (!store) throw new Error('Kein Store');
            const antwort = await mitZeitlimit(store.produkt(), zeitlimitMs);
            if (!antwort || typeof antwort.preis !== 'string' || !antwort.preis.trim()) throw new Error('Kein Preis');
            return antwort.preis;
        },
        // 'gekauft' | 'abgebrochen' | 'ausstehend' | 'fehler'
        async kaufe() {
            if (!store) return 'fehler';
            let ergebnis;
            try {
                ergebnis = (await store.kaufe())?.ergebnis;
            } catch (error) {
                return 'fehler';
            }
            if (ergebnis === 'gekauft') {
                zustand = { ...zustand, kauf: true, leereAntworten: 0 };
                await speichereZustand();
                melde();
                return 'gekauft';
            }
            return ['abgebrochen', 'ausstehend'].includes(ergebnis) ? ergebnis : 'fehler';
        },
        // true, wenn danach Pro gilt (Kauf oder Bestand). Wirft, wenn der Store nicht erreichbar war.
        async wiederherstellen() {
            if (!store) throw new Error('Kein Store');
            const antwort = await store.wiederherstellen();
            await uebernimm({ bestandGrund: null, kauf: antwort?.kaufAktiv === true ? true : null, widerrufen: antwort?.widerrufen === true, belegKlar: false }, true);
            // Kaufbeleg und Installationsdatum gleich mit abgleichen (z.B. neues iPhone, beim Start offline).
            laufendePruefung = pruefeStore();
            await laufendePruefung;
            return zustand.bestand || zustand.kauf;
        },
        async merkeDankGezeigt() {
            zustand = { ...zustand, dankGezeigt: true };
            await speichereZustand();
        }
    };
}
