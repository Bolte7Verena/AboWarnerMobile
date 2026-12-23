/**
 * pro.js | Kostenlos und Pro (ab 2.1.0).
 *
 * - Kostenlos: bis zu GRATIS_GRENZE Einträge (Abos und Verträge), alle Funktionen.
 * - Pro: einmaliger In-App-Kauf "pro_unbegrenzt" (nicht verbrauchbar), unbegrenzt
 *   viele Einträge. Der Preis kommt immer aus dem Store, nie aus dem Code.
 * - Bestandskäufer (App vor dem Stichtag erhalten) sind automatisch Pro. Stichtag je Plattform
 *   (Entscheidung Jens, 23.12.2026): iPhone 10.01.2027, Android 26.12.2026, jeweils einschließlich:
 *     iPhone:  Apples Kaufbeleg (AppTransaction): ursprüngliches Kaufdatum vor dem
 *              Stichtag oder ursprüngliche Buildnummer <= 5 (alle bezahlten Builds).
 *              In Apples Testumgebung (TestFlight) liefert Apple immer "1.0" und das
 *              Datum 01.08.2013. Deshalb zählt der Beleg nicht
 *              - bei der Umgebung "Sandbox" oder "Xcode" (sonst schon, auch bei einem
 *                unerwarteten Text: im Zweifel für den Käufer), und
 *              - wenn das Kaufdatum am oder vor dem 01.01.2026 liegt. So früh kann
 *                niemand gekauft haben (erstes iOS-Projekt 08/2026, Start 11/2026).
 *                Das schützt auch die App-Prüfung, falls Apple dort nicht "Sandbox"
 *                meldet (Bericht BERICHT-IOS-KAUF.md). Der Stand ist dann klar: kostenlos.
 *              Fehlt das Kaufdatum oder ist es unlesbar, entscheidet die Buildnummer.
 *              Als Buildnummer zählt nur eine reine ganze Zahl ("1" bis "5"); Werte mit
 *              Punkt ("1.0", "2.1.0") zählen nie als bezahlter Build.
 *     Android: erstes Installationsdatum der App auf diesem Gerät vor dem Android-Stichtag.
 *              Ausnahme Kauf-Test-Build (beim Bauen gesetzt, AWP_KAUF_TEST=ja, siehe
 *              android/app/build.gradle): dort zählt das Installationsdatum nicht,
 *              damit Kauf, Grenze und Wiederherstellen im internen Test prüfbar sind.
 *     Beide:   Markierung beim ersten Start von 2.1.0, wenn schon Daten einer
 *              älteren Version auf dem Gerät liegen.
 *   Einmal erkannt, bleibt "Bestand" dauerhaft (gespeichert), auch nach einem Update, z.B.
 *   von 2.1.0 (damals Stichtag 10.01.2027 für beide) auf 2.2.0.
 * - Unklar (offline, Store antwortet nicht, iOS 15 ohne Kaufbeleg): wie Pro.
 * - Ein Kauf wird nur entzogen, wenn der Store eine Erstattung ausdrücklich meldet:
 *   Apple mit Widerrufsdatum. Google meldet Erstattungen auf dem Gerät nie
 *   ausdrücklich (nur über einen eigenen Server, den es hier nicht gibt). Eine
 *   leere Antwort kann auch ein anderes Google-Konto oder fehlende Verbindung
 *   bedeuten, deshalb nimmt sie Pro auf Android nie weg.
 * - Danke-Hinweis nur für Nutzer, die beim ersten Start von 2.1.0 schon Daten einer
 *   älteren (bezahlten) Version hatten. Kaufbeleg/Installationsdatum allein zeigen
 *   nicht sicher, dass vor der Umstellung gekauft wurde.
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
// Stichtag einschließlich, in jeder Zeitzone (der Tag endet zuletzt in UTC-12, also am
// Folgetag 12:00 UTC). Zwei getrennte Werte (Entscheidung Jens, 23.12.2026):
// iPhone: 10.01.2027 einschließlich -> Grenze 11.01.2027 12:00 UTC.
export const STICHTAG_GRENZE_IOS_MS = Date.UTC(2027, 0, 11, 12, 0, 0);
// Android: 26.12.2026 einschließlich -> Grenze 27.12.2026 12:00 UTC.
export const STICHTAG_GRENZE_ANDROID_MS = Date.UTC(2026, 11, 27, 12, 0, 0);
// iPhone: Ein Kaufbeleg mit Kaufdatum am oder vor diesem Zeitpunkt ist kein echter Kauf
// (Apples Testumgebung meldet 01.08.2013). Kaufdatum muss danach liegen.
export const FRUEHESTES_ECHTES_KAUFDATUM_MS = Date.UTC(2026, 0, 1, 0, 0, 0);
const TEST_UMGEBUNGEN = ['sandbox', 'xcode'];
export const LETZTER_BEZAHLTER_IOS_BUILD = 5;
export const PRO_DATEI = 'pro-status.json';
export const PRO_SPEICHER_KEY = 'abo-warner:pro-status';
const STORE_ZEITLIMIT_MS = 15000;

export function darfAnlegen(pro, anzahl) {
    return pro === true || anzahl < GRATIS_GRENZE;
}

export function leererZustand(jetzt = new Date()) {
    return { version: 1, bestand: false, grund: null, kauf: false, dankGezeigt: false, angelegtAm: jetzt.toISOString() };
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
        angelegtAm: typeof daten.angelegtAm === 'string' ? daten.angelegtAm : ''
    };
}

// Liegen schon Daten einer älteren Version auf dem Gerät? (2.0.1: abos.json und
// Absender; ab 2.0.2 zusätzlich Sicherheitskopie, Sprache, Hauptwährung.)
export function hatAltdaten(dateinamen = [], speicherSchluessel = []) {
    return dateinamen.some((name) => /^abos.*\.json$/i.test(String(name)))
        || speicherSchluessel.some((key) => String(key).startsWith('abo-warner:') && key !== PRO_SPEICHER_KEY);
}

// Ursprüngliche iOS-Buildnummer -> Zahl, nur bei einer reinen ganzen Zahl ("5").
// Werte mit Punkt ("1.0" aus Apples Testumgebung, "2.0.1", "2.1.0") ergeben NaN und
// zählen nie als bezahlter Build: Eine Versionsnummer wie "2.1.0" ergäbe sonst 2 <= 5,
// und jeder neue Nutzer wäre für immer Pro. Bisherige Käufer erkennt das Kaufdatum.
function buildNummer(wert) {
    const treffer = /^\s*(\d+)\s*$/.exec(String(wert ?? ''));
    return treffer ? Number(treffer[1]) : NaN;
}

// Antwort des nativen Plugins auswerten.
//   iOS:     { kaufAktiv, widerrufen, belegStatus: 'ok'|'ungeprueft'|'fehler'|'nichtVerfuegbar',
//              beleg: { umgebung, urspruenglicheVersion, urspruenglichesKaufdatum } }
//   Android: { kaufAktiv: true|false|null, ersteInstallation, kaufTest }
// Ergebnis: { bestandGrund, kauf: true|false|null, widerrufen, belegKlar, kaufTest }
export function werteStoreAus(plattform, antwort = {}) {
    const kauf = antwort.kaufAktiv === true ? true : (antwort.kaufAktiv === false ? false : null);
    if (plattform === 'ios') {
        const beleg = antwort.beleg;
        const belegKlar = antwort.belegStatus === 'ok' && !!beleg && typeof beleg === 'object';
        let bestandGrund = null;
        const testUmgebung = belegKlar && TEST_UMGEBUNGEN.includes(String(beleg.umgebung ?? '').trim().toLowerCase());
        if (belegKlar && !testUmgebung) {
            // Kaufdatum fehlt (null, leer) oder ist unlesbar -> nur die Buildnummer entscheidet.
            const rohDatum = beleg.urspruenglichesKaufdatum;
            const datum = rohDatum === null || rohDatum === undefined || rohDatum === '' ? NaN : Number(rohDatum);
            const datumLesbar = Number.isFinite(datum) && datum > 0;
            const build = buildNummer(beleg.urspruenglicheVersion);
            const bezahlterBuild = Number.isFinite(build) && build <= LETZTER_BEZAHLTER_IOS_BUILD;
            if (datumLesbar) {
                // Zu früh = Testbeleg: kein Bestand, auch nicht über die Buildnummer.
                if (datum > FRUEHESTES_ECHTES_KAUFDATUM_MS && (datum < STICHTAG_GRENZE_IOS_MS || bezahlterBuild)) bestandGrund = 'beleg';
            } else if (bezahlterBuild) {
                bestandGrund = 'beleg';
            }
        }
        return { bestandGrund, kauf, widerrufen: antwort.widerrufen === true, belegKlar, kaufTest: false };
    }
    if (plattform === 'android') {
        // Kauf-Test-Build: Installationsdatum zählt nicht (nur Daten einer älteren Version).
        if (antwort.kaufTest === true) return { bestandGrund: null, kauf, widerrufen: false, belegKlar: true, kaufTest: true };
        const erste = Number(antwort.ersteInstallation);
        const belegKlar = Number.isFinite(erste) && erste > 0;
        return { bestandGrund: belegKlar && erste < STICHTAG_GRENZE_ANDROID_MS ? 'installation' : null, kauf, widerrufen: false, belegKlar, kaufTest: false };
    }
    return { bestandGrund: null, kauf: null, widerrufen: false, belegKlar: false, kaufTest: false };
}

// Auswertung in den gespeicherten Zustand übernehmen. Liefert { zustand, klar }.
// Ein gespeicherter Kauf geht nur durch einen ausdrücklich gemeldeten Widerruf
// verloren (nur Apple meldet so etwas); "kein Kauf gefunden" ändert ihn nie.
export function fuehreZusammen(zustand, auswertung) {
    const neu = { ...zustand };
    delete neu.leereAntworten; // Zähler aus der ersten Fassung von 2.1.0, nicht mehr benutzt
    if (auswertung.bestandGrund && !neu.bestand) {
        neu.bestand = true;
        neu.grund = auswertung.bestandGrund;
    }
    if (auswertung.kauf === true) {
        neu.kauf = true;
    } else if (auswertung.widerrufen === true) {
        neu.kauf = false;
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
    let kaufTest = false;
    let laufendePruefung = Promise.resolve();
    const beobachter = new Set();

    function info() {
        const nativ = plattform === 'ios' || plattform === 'android';
        // Danke nur bei Daten einer älteren Version (siehe oben).
        const dankFaellig = nativ && zustand.bestand && zustand.grund === 'daten' && !zustand.dankGezeigt;
        return { ...berechnePro(plattform, zustand, klar), bestand: zustand.bestand, geprueft, dankFaellig, kaufTest };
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
        const ergebnis = fuehreZusammen(zustand, auswertung);
        zustand = ergebnis.zustand;
        if (!nurKauf) {
            klar = ergebnis.klar;
            kaufTest = auswertung.kaufTest === true;
        }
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
                zustand = { ...zustand, kauf: true };
                await speichereZustand();
                melde();
                return 'gekauft';
            }
            return ['abgebrochen', 'ausstehend'].includes(ergebnis) ? ergebnis : 'fehler';
        },
        // true, wenn danach Pro gilt (Kauf oder Bestand). Wirft, wenn der Store nicht
        // erreichbar war; hat der Nutzer die Anmeldung beim Store abgebrochen, trägt
        // der Fehler abgebrochen = true (dann keine Meldung zeigen).
        async wiederherstellen() {
            if (!store) throw new Error('Kein Store');
            const antwort = await store.wiederherstellen();
            if (antwort?.abgebrochen === true) {
                const abbruch = new Error('Abgebrochen');
                abbruch.abgebrochen = true;
                throw abbruch;
            }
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
