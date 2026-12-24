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
 *     Android (neue Regel ab 2.2.1, die App ist seit 24.12.2026 kostenlos): Eine frische
 *              Installation bekommt nie automatisch Pro, egal welches Datum das Handy zeigt.
 *              Beim ersten Start von 2.2.1 oder neuer prüft pruefeHerkunft genau einmal, ob
 *              die App schon vorher da war und Pro zusteht; das Ergebnis wird gespeichert
 *              (herkunftGeprueft) und gilt endgültig. Danach gibt es Pro nur noch durch
 *              einen echten Kauf. Was beim allerersten Start vorgefunden wurde, hält die App
 *              sofort fest (herkunftOffen, dazu eine Notiz des Kauf-Plugins). Bricht sie vor
 *              der Entscheidung ab, zählt weiter der erste Start, nicht das inzwischen
 *              Eingetragene. Ausnahme Kauf-Test-Build (AWP_KAUF_TEST=ja, siehe
 *              android/app/build.gradle): dort zählen die Angaben zur Installation nicht.
 *     Beide:   Markierung beim ersten Start von 2.1.0, wenn schon Daten einer
 *              älteren Version auf dem Gerät liegen.
 *   Einmal erkannt, bleibt "Bestand" dauerhaft (gespeichert), auch nach einem Update, z.B.
 *   von 2.1.0 (damals Stichtag 10.01.2027 für beide) auf 2.2.0.
 * - Unklar (Store hat noch nie geantwortet):
 *     iPhone:  wie Pro (auch iOS 15 ohne Kaufbeleg).
 *     Android (Entscheidung Jens, 24.12.2026): Grenze 3 wie kostenlos. Einmal festgestellt,
 *              gilt "kostenlos" auch ohne Play Store weiter (kaufGeprueft).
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
// Ab 2.2.1 zählt er nur noch für Updates, nie für frische Installationen (pruefeHerkunft).
export const STICHTAG_GRENZE_ANDROID_MS = Date.UTC(2026, 11, 27, 12, 0, 0);
// Vor diesem Zeitpunkt gab es 2.2.1 noch nicht. Zeigt ein Update ein früheres Datum, geht
// die Uhr des Handys gerade nach.
export const FRUEHESTES_UPDATE_221_MS = Date.UTC(2026, 11, 24, 12, 0, 0);
// Erster versionCode mit den Regeln ab 2.2.1. In ihm selbst stammt jedes Update von einer älteren
// Version. In späteren Versionen kann ein Update auch von einem kostenlosen 2.2.1 kommen: Dann
// muss die Installation vor dem Erscheinen von 2.2.1 liegen.
export const ERSTER_CODE_NEUE_REGEL = 12;
// Erscheinen von 2.2.1 bei Google Play. Zählt erst ab der nächsten Version. Jetzt steht hier der
// Zeitpunkt des Paketbaus (früher kann es nicht erschienen sein). VOR DER NÄCHSTEN VERSION den
// echten Zeitpunkt eintragen und ERSCHEINEN_221_EINGETRAGEN auf true setzen, sonst schlägt
// tests/fix1-221.test.js fehl.
export const ERSCHEINEN_221_MS = Date.UTC(2026, 11, 24, 18, 0, 0);
export const ERSCHEINEN_221_EINGETRAGEN = false;
// Davor gab es die App nicht (Projektbeginn 02.08.2026): Ein früheres Installationsdatum ist falsch.
export const APP_GIBT_ES_SEIT_MS = Date.UTC(2026, 7, 1, 0, 0, 0);
// Kleinerer Abstand zwischen erster Installation und letzter Aktualisierung = dieselbe Installation.
const GLEICHZEITIG_MS = 60 * 1000;
// Schreibt 2.2.0 bei jedem Start (src/sicherungsstand.js), 2.1.0 und älter nie.
const SPUR_220_KEY = 'abo-warner:sicherungsstand';
// iPhone: Ein Kaufbeleg mit Kaufdatum am oder vor diesem Zeitpunkt ist kein echter Kauf
// (Apples Testumgebung meldet 01.08.2013). Kaufdatum muss danach liegen.
export const FRUEHESTES_ECHTES_KAUFDATUM_MS = Date.UTC(2026, 0, 1, 0, 0, 0);
const TEST_UMGEBUNGEN = ['sandbox', 'xcode'];
export const LETZTER_BEZAHLTER_IOS_BUILD = 5;
export const PRO_DATEI = 'pro-status.json';
export const PRO_SPEICHER_KEY = 'abo-warner:pro-status';
const STORE_ZEITLIMIT_MS = 15000;
const INSTALLATION_ZEITLIMIT_MS = 3000;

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
        angelegtAm: typeof daten.angelegtAm === 'string' ? daten.angelegtAm : '',
        // Nur Android ab 2.2.1. Fehlt das Feld, stammt der Stand aus 2.1.0 oder 2.2.0.
        ...(daten.herkunftGeprueft === true ? { herkunftGeprueft: true } : {}),
        // Noch nicht entschieden: was der allererste Start von 2.2.1 vorgefunden hat.
        //   stand: Es gab einen Pro-Stand aus 2.1.0/2.2.0.  nur210: 2.2.0 lief hier nie.
        ...(daten.herkunftOffen && typeof daten.herkunftOffen === 'object'
            ? { herkunftOffen: { stand: daten.herkunftOffen.stand === true, nur210: daten.herkunftOffen.nur210 === true } } : {}),
        // Google Play hat schon einmal geantwortet.
        ...(daten.kaufGeprueft === true ? { kaufGeprueft: true } : {})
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

/**
 * Nur Android, ab 2.2.1: Steht einem Handy Pro zu, weil die App schon vor der Umstellung da war?
 * Wird beim ersten Start von 2.2.1 oder neuer einmal gefragt, bevor die App etwas speichert.
 *   gespeichert:  Pro-Stand aus 2.1.0/2.2.0 (deuteZustand) oder null
 *   schluessel:   Schlüssel im lokalen Speicher
 *   installation: { ersteInstallation, letzteAktualisierung, vorherBenutzt, versionCode, nebenprofil,
 *                   kaufTest } – die ersten vier hält das Plugin beim ersten Start ab 2.2.1 fest
 * Ergebnis: { klar, grund } – klar = false: Android hat keine Zeiten geliefert, später erneut fragen.
 *
 * Frische Installation: Android setzt beide Zeiten auf denselben Wert, auch wenn die Uhr falsch
 * geht. Ein Update ändert nur die zweite. Die Uhr spielt für diese Unterscheidung keine Rolle.
 * Liegt schon ein Pro-Stand mit Pro oder liegen Daten aus 2.0.x vor, ist das vorher entschieden
 * (starte()). Hier geht es nur um den Rest:
 */
export function pruefeHerkunft({ gespeichert = null, schluessel = [], installation = {} } = {}) {
    if (installation.kaufTest === true) return { klar: true, grund: null };
    const erste = Number(installation.ersteInstallation);
    const letzte = Number(installation.letzteAktualisierung);
    const zeitenDa = erste > 0 && letzte > 0;
    const spaetereVersion = Number(installation.versionCode) > ERSTER_CODE_NEUE_REGEL;

    if (gespeichert) {
        // 1. Schon vor dem Stichtag gestartet: gilt auch auf einem neuen Handy mit Google-Sicherung.
        const angelegt = Date.parse(gespeichert.angelegtAm);
        if (angelegt < STICHTAG_GRENZE_ANDROID_MS) return { klar: true, grund: 'frueher' };
        // 2. Stand aus 2.1.0, 2.2.0 lief nie: 2.1.0 gab es nur zu kaufen. Ohne Uhr entscheidbar.
        if (schluessel.includes(PRO_SPEICHER_KEY) && !schluessel.includes(SPUR_220_KEY)) return { klar: true, grund: 'frueher' };
    }
    if (!zeitenDa) return { klar: false, grund: null };
    // 3. Frische Installation: nie automatisch Pro.
    if (Math.abs(letzte - erste) <= GLEICHZEITIG_MS) return { klar: true, grund: null };
    if (!gespeichert) {
        // 4. Update, die App war schon offen, hat aber keinen Pro-Stand: 2.0.x, also gekauft.
        if (installation.vorherBenutzt === true) return { klar: true, grund: 'frueher' };
        // Zweites Nutzerkonto oder Arbeitsprofil ohne jede Spur: Die zweite Zeit kann zur
        // Installation eines anderen Kontos gehören. Zählt als frisch.
        if (installation.nebenprofil === true) return { klar: true, grund: null };
        // Ab der Version nach 2.2.1: Ohne jede Spur kann es auch ein kostenloses 2.2.1 gewesen sein
        // (nie geöffnet oder App-Daten gelöscht). Pro nur, wenn die Installation vor dem Erscheinen
        // von 2.2.1 liegt. Ein Datum vor der ersten Version der App ist eine falsche Uhr.
        if (spaetereVersion) {
            const alt = erste >= APP_GIBT_ES_SEIT_MS && erste < Math.min(ERSCHEINEN_221_MS, STICHTAG_GRENZE_ANDROID_MS);
            return { klar: true, grund: alt ? 'installation' : null };
        }
    }
    // 5. Update, installiert vor dem Stichtag.
    if (erste < STICHTAG_GRENZE_ANDROID_MS) return { klar: true, grund: 'installation' };
    // 6. "Erst aktualisiert, dann installiert" gibt es nicht: Die Uhr ging bei der Installation
    //    vor, das Installationsdatum sagt also nichts. Im Zweifel für den Käufer. Geht die Uhr
    //    gerade nachweislich nach, belegt der Vergleich nichts.
    if (erste > letzte && letzte >= FRUEHESTES_UPDATE_221_MS) return { klar: true, grund: 'installation' };
    // 7. Nach dem Stichtag kostenlos installiert.
    return { klar: true, grund: null };
}

// Antwort des nativen Plugins auswerten.
//   iOS:     { kaufAktiv, widerrufen, belegStatus: 'ok'|'ungeprueft'|'fehler'|'nichtVerfuegbar',
//              beleg: { umgebung, urspruenglicheVersion, urspruenglichesKaufdatum } }
//   Android: { kaufAktiv: true|false|null, kaufTest, Angaben wie bei pruefeHerkunft }
//            Die Installation entscheidet hier nichts mehr (ab 2.2.1, siehe pruefeHerkunft).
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
        return { bestandGrund: null, kauf, widerrufen: false, belegKlar: true, kaufTest: antwort.kaufTest === true };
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
    if (!klar) return { pro: plattform !== 'android', grund: 'unklar' };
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
 *            wiederherstellen() -> { kaufAktiv, ausstehend, widerrufen }, beiAenderung(callback),
 *            installation() (nur Android, antwortet sofort und ohne Play Store) }
 */
export function erzeugeProVerwaltung({ plattform, dateien, lokal, store = null, jetzt = () => new Date(), zeitlimitMs = STORE_ZEITLIMIT_MS, installationZeitlimitMs = INSTALLATION_ZEITLIMIT_MS }) {
    let zustand = leererZustand(jetzt());
    let klar = false;
    let geprueft = false;
    let antwortDa = false; // Store hat in dieser Sitzung geantwortet
    let kaufTest = false;
    let laufendePruefung = Promise.resolve();
    // Nur Android: Schlüssel im lokalen Speicher, bevor dieser Start etwas geschrieben hat.
    let schluesselBeimStart = [];
    let standVorUpdate = null;
    let fortgesetzt = false;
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
            // Android: Hat Google Play in dieser Sitzung einmal geantwortet, macht eine spätere
            // Abfrage ohne Verbindung den Stand nicht wieder unklar (das hieße: keine Grenze).
            klar = plattform === 'android' ? (klar || ergebnis.klar) : ergebnis.klar;
            antwortDa = antwortDa || ergebnis.klar;
            if (plattform === 'android' && ergebnis.klar) zustand.kaufGeprueft = true;
            kaufTest = auswertung.kaufTest === true;
        }
        await speichereZustand();
    }

    // Nur Android: einmalige Entscheidung beim ersten Start von 2.2.1 oder neuer.
    // Wer schon Pro hat, behält es; hier kann nur etwas dazukommen.
    async function entscheideHerkunft(antwort) {
        if (plattform !== 'android' || zustand.herkunftGeprueft) return;
        const installation = { ...(antwort || {}) };
        // Fortgesetzt nach einem Abbruch, und das Plugin konnte den ersten Start nicht festhalten:
        // Dann stammt "schon benutzt" von der abgebrochenen 2.2.1 selbst.
        if (fortgesetzt && installation.festgehalten !== true) installation.vorherBenutzt = false;
        const { klar: entschieden, grund } = pruefeHerkunft({ gespeichert: standVorUpdate, schluessel: schluesselBeimStart, installation });
        if (!entschieden) return;
        zustand = { ...zustand, herkunftGeprueft: true };
        delete zustand.herkunftOffen;
        if (grund && !zustand.bestand) {
            zustand.bestand = true;
            zustand.grund = grund;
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
            // Falls installation() beim Start nicht geantwortet hat: status() liefert dasselbe mit.
            await entscheideHerkunft(antwort);
            const auswertung = werteStoreAus(plattform, antwort || {});
            if (plattform === 'android' && !zustand.herkunftGeprueft) auswertung.belegKlar = false;
            await uebernimm(auswertung);
        } catch (error) {
            if (plattform !== 'android') klar = false;
        }
        geprueft = true;
        melde();
    }

    async function starte() {
        const geladen = await ladeZustand();
        let offen = null;
        if (plattform === 'android' && store && !geladen?.herkunftGeprueft) {
            offen = geladen?.herkunftOffen || null;
            if (offen) {
                // Abgebrochen, bevor entschieden war: Es zählt, was der erste Start vorgefunden hat.
                fortgesetzt = true;
                standVorUpdate = offen.stand ? geladen : null;
                schluesselBeimStart = offen.nur210 ? [PRO_SPEICHER_KEY] : [PRO_SPEICHER_KEY, SPUR_220_KEY];
            } else {
                standVorUpdate = geladen;
                try {
                    schluesselBeimStart = lokal.schluessel();
                } catch (error) {
                    schluesselBeimStart = [];
                }
                offen = {
                    stand: !!geladen,
                    nur210: !!geladen && schluesselBeimStart.includes(PRO_SPEICHER_KEY) && !schluesselBeimStart.includes(SPUR_220_KEY)
                };
            }
        }
        if (geladen) {
            zustand = geladen;
            // Einmal als kostenlos festgestellt, gilt das auch, solange Google Play nicht antwortet.
            klar = plattform === 'android' && geladen.herkunftGeprueft === true && geladen.kaufGeprueft === true;
            if (offen && !fortgesetzt) {
                zustand = { ...zustand, herkunftOffen: offen };
                await speichereZustand();
            }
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
            // Android: sofort festhalten, dass hier neu begonnen wurde und die Prüfung offen ist.
            if (offen) zustand.herkunftOffen = offen;
            await speichereZustand();
        }
        if (plattform === 'android' && store && !zustand.herkunftGeprueft && typeof store.installation === 'function') {
            // Kommt die Antwort erst nach dem Zeitlimit, wird sie trotzdem noch ausgewertet.
            // Sonst versucht es pruefeStore mit der Antwort von status() noch einmal.
            const entscheidung = (async () => {
                await entscheideHerkunft(await store.installation());
                melde();
            })();
            await mitZeitlimit(entscheidung, installationZeitlimitMs).catch(() => {});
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
        // Erneut beim Store nachfragen, solange er in dieser Sitzung nicht geantwortet hat
        // (z.B. beim Zurückkehren in die App).
        pruefeErneut() {
            if (!antwortDa && store) laufendePruefung = pruefeStore();
            return laufendePruefung;
        },
        async preis() {
            if (!store) throw new Error('Kein Store');
            const antwort = await mitZeitlimit(store.produkt(), zeitlimitMs);
            if (!antwort || typeof antwort.preis !== 'string' || !antwort.preis.trim()) throw new Error('Kein Preis');
            return antwort.preis;
        },
        // 'gekauft' | 'abgebrochen' | 'ausstehend' | 'ungeprueft' | 'fehler'
        // ungeprueft (nur Android): Google meldet einen vorhandenen Kauf, er ließ sich aber nicht prüfen.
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
            return ['abgebrochen', 'ausstehend', 'ungeprueft'].includes(ergebnis) ? ergebnis : 'fehler';
        },
        // true, wenn danach Pro gilt (Kauf oder Bestand). Wirft, wenn der Store nicht
        // erreichbar war; hat der Nutzer die Anmeldung beim Store abgebrochen, trägt
        // der Fehler abgebrochen = true (dann keine Meldung zeigen). Steht die Zahlung noch
        // aus (nur Android), trägt er ausstehend = true.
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
            if (antwort?.ausstehend === true && !zustand.bestand && !zustand.kauf) {
                const offen = new Error('Zahlung steht noch aus');
                offen.ausstehend = true;
                throw offen;
            }
            return zustand.bestand || zustand.kauf;
        },
        async merkeDankGezeigt() {
            zustand = { ...zustand, dankGezeigt: true };
            await speichereZustand();
        }
    };
}
