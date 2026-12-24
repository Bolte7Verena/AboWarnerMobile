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
 *     Android (ab 2.2.1, die App ist seit 24.12.2026 kostenlos; Entscheidung Jens, 24.12.2026:
 *              im Zweifel kein geschenktes Pro): Pro gibt es nur
 *              - mit einem Pro-Stand, den 2.1.0 oder 2.2.0 schon als Pro gespeichert hat,
 *              - mit einer echten Spur einer Version vor 2.1.0 (pruefeHerkunft) oder
 *              - mit einem bezahlten Kauf.
 *              Ein Installations- oder Aktualisierungsdatum allein gibt nie Pro; es kann eine
 *              Spur nur entkräften. Was 2.1.0/2.2.0 ohne Pro gespeichert haben, bleibt kostenlos.
 *              Die Spuren hält das Kauf-Plugin vor dem allerersten Start ab 2.2.1 fest, bevor
 *              die App selbst etwas schreibt. Entschieden wird genau einmal (herkunftGeprueft).
 *              Wer dadurch zu Unrecht kein Pro hat, schreibt dem Support (Hilfe in der App).
 *     iPhone:  auch die Markierung beim ersten Start von 2.1.0, wenn schon Daten einer
 *              älteren Version auf dem Gerät liegen.
 *   Einmal erkannt, bleibt "Bestand" dauerhaft (gespeichert), auch nach einem Update, z.B.
 *   von 2.1.0 (damals Stichtag 10.01.2027 für beide) auf 2.2.0.
 * - Unklar (Store hat noch nie geantwortet):
 *     iPhone:  wie Pro (auch iOS 15 ohne Kaufbeleg).
 *     Android (Entscheidung Jens, 24.12.2026): Grenze 3 wie kostenlos. Einmal festgestellt,
 *              gilt "kostenlos" auch ohne Play Store weiter (kaufGeprueft).
 * - Ein Kauf wird nur entzogen, wenn der Store eine Erstattung meldet:
 *   Apple mit Widerrufsdatum. Google meldet Erstattungen auf dem Gerät nicht
 *   ausdrücklich, der Kauf fehlt dann nur in der Abfrage. Deshalb endet ein gekauftes Pro auf
 *   Android, wenn Google Play ERSTATTET_NACH_MAL-mal hintereinander klar antwortet, dass es
 *   keinen Kauf gibt, und dabei erreichbar ist (Preis ladbar). Zwischen zwei Zählungen liegen
 *   mindestens ZAEHL_ABSTAND_MS, damit eine kurze Störung bei Google nie reicht. Gemessen wird das
 *   mit der Laufzeit des Handys, nicht mit Datum und Uhrzeit: Eine verstellte Uhr hat keinen Einfluss.
 *   Ohne Verbindung oder ohne Play Store wird nie gezählt. Findet Google Play den Kauf wieder, gilt
 *   Pro sofort, und die Zählung beginnt von vorn.
 * - Ein gekauftes Pro gilt auf Android nur für die Installation, in der es bestätigt wurde. Kommt
 *   der Stand über eine Sicherung oder Kopie auf ein anderes Handy, muss Google Play den Kauf dort
 *   erst bestätigen (gleiches Konto: von selbst).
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
// Ab 2.2.1 gibt er allein nie mehr Pro: Eine Spur einer älteren Version zählt nur, wenn die App
// davor installiert wurde (pruefeHerkunft).
export const STICHTAG_GRENZE_ANDROID_MS = Date.UTC(2026, 11, 27, 12, 0, 0);
// Vor diesem Zeitpunkt gab es 2.2.1 noch nicht. Zeigt ein Update ein früheres Datum, stimmt
// die Uhr des Handys nicht.
export const FRUEHESTES_UPDATE_221_MS = Date.UTC(2026, 11, 24, 12, 0, 0);
// Davor gab es die App nicht (Projektbeginn 02.08.2026): Ein früheres Installationsdatum ist falsch.
export const APP_GIBT_ES_SEIT_MS = Date.UTC(2026, 7, 1, 0, 0, 0);
// Kleinerer Abstand zwischen erster Installation und letzter Aktualisierung = frische Installation.
const GLEICHZEITIG_MS = 60 * 1000;
// Android: So oft hintereinander muss Google Play einen gespeicherten Kauf nicht kennen, mit
// mindestens diesem Abstand zwischen zwei Zählungen.
export const ERSTATTET_NACH_MAL = 3;
export const ZAEHL_ABSTAND_MS = 24 * 60 * 60 * 1000;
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

// Sicherung wiederherstellen (nur Android begrenzt): Ohne Pro nie mehr Einträge als die Grenze.
// Wer schon mehr hat (z.B. aus 2.2.0), darf gleich viele zurückholen.
export function darfWiederherstellen(plattform, pro, neu, vorhanden) {
    return plattform !== 'android' || pro === true || neu <= Math.max(GRATIS_GRENZE, vorhanden);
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
        // Nur Android ab 2.2.1. Fehlen beide Felder, stammt der Stand aus 2.1.0 oder 2.2.0.
        ...(daten.herkunftGeprueft === true ? { herkunftGeprueft: true } : {}),
        // Hier neu begonnen, über die Herkunft ist noch nicht entschieden.
        ...(daten.herkunftOffen ? { herkunftOffen: true } : {}),
        // Installationszeitpunkt der Installation, zu der dieser Stand gehört.
        ...(Number(daten.installation) > 0 ? { installation: Number(daten.installation) } : {}),
        // So oft hintereinander kannte Google Play den gespeicherten Kauf nicht. Zählt nur zusammen mit
        // dem Messpunkt (der Zähler aus vc13 hatte keinen und beginnt deshalb neu).
        ...(Number(daten.kaufLeer) > 0 && deuteMesspunkt(daten.kaufLeerSeit) ? {
            kaufLeer: Number(daten.kaufLeer),
            kaufLeerSeit: deuteMesspunkt(daten.kaufLeerSeit),
            kaufLeerMs: Number(daten.kaufLeerMs) > 0 ? Number(daten.kaufLeerMs) : 0
        } : {}),
        // Google Play hat schon einmal geantwortet.
        ...(daten.kaufGeprueft === true ? { kaufGeprueft: true } : {})
    };
}

// Messpunkt des Kauf-Plugins: { laufzeit: ms seit dem Einschalten des Handys (auch im Ruhezustand),
// neustarts: wie oft es schon eingeschaltet wurde (-1 = unbekannt) }. null = unbrauchbar.
export function deuteMesspunkt(wert) {
    const laufzeit = wert?.laufzeit;
    if (typeof laufzeit !== 'number' || !Number.isFinite(laufzeit) || laufzeit < 0) return null;
    return { laufzeit, neustarts: Number.isInteger(wert.neustarts) && wert.neustarts >= 0 ? wert.neustarts : -1 };
}

// So viele ms sind zwischen zwei Messpunkten sicher vergangen, nie mehr als wirklich. Wurde das Handy
// dazwischen neu gestartet, ist nur die Zeit seit dem Einschalten sicher.
export function sicherVergangen(alt, neu) {
    const neuGestartet = alt.neustarts !== neu.neustarts || neu.laufzeit < alt.laufzeit;
    return neuGestartet ? neu.laufzeit : neu.laufzeit - alt.laufzeit;
}

function ohneZaehlung(zustand) {
    const { kaufLeer, kaufLeerSeit, kaufLeerMs, ...rest } = zustand;
    return rest;
}

// Nur iPhone (Android: pruefeHerkunft): Liegen schon Daten einer älteren Version auf dem Gerät? (2.0.1: abos.json und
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
 * Nur Android, ab 2.2.1: War vor dem allerersten Start ab 2.2.1 schon eine bezahlte Version vor
 * 2.1.0 da? Wird nur gefragt, wenn es keinen Pro-Stand gibt (2.1.0 und 2.2.0 legen ihn sofort an).
 *   installation: { ersteInstallation, letzteAktualisierung, altdaten, vorherBenutzt, kaufTest },
 *     vom Plugin vor dem ersten Start ab 2.2.1 festgehalten:
 *     altdaten       Es lagen schon Einträge da, aber kein Pro-Stand.
 *     vorherBenutzt  Die App war schon einmal offen, ohne einen Pro-Stand anzulegen.
 * Ergebnis: { klar, grund } – klar = false: Android hat keine Zeiten geliefert, später erneut fragen.
 *
 * Im Zweifel kein Pro. Zeiten geben nie Pro, sie können eine Spur nur entkräften.
 */
export function pruefeHerkunft(installation = {}) {
    const erste = Number(installation.ersteInstallation);
    const letzte = Number(installation.letzteAktualisierung);
    if (!(erste > 0 && letzte > 0)) return { klar: false, grund: null };
    const daten = installation.altdaten === true;
    // Keine Spur. Der Kauf-Test-Build zählt nur echte Einträge, damit sich der Kauf prüfen lässt.
    if (!daten && (installation.vorherBenutzt !== true || installation.kaufTest === true)) return { klar: true, grund: null };
    // Frische Installation (Android setzt beide Zeiten gleich, bei jeder Uhr) mit alten Einträgen:
    // Google-Sicherung eines Käufers auf einem neuen Handy.
    if (Math.abs(letzte - erste) <= GLEICHZEITIG_MS) return { klar: true, grund: daten ? 'daten' : null };
    // Update: Die alte Version muss zu einer Zeit installiert worden sein, als es sie nur zu kaufen
    // gab, und das Update kann nicht vor dem Erscheinen von 2.2.1 liegen.
    const glaubhaft = erste >= APP_GIBT_ES_SEIT_MS && erste < STICHTAG_GRENZE_ANDROID_MS && letzte >= FRUEHESTES_UPDATE_221_MS;
    if (!glaubhaft) return { klar: true, grund: null };
    return { klar: true, grund: daten ? 'daten' : 'frueher' };
}

// Antwort des nativen Plugins auswerten.
//   iOS:     { kaufAktiv, widerrufen, belegStatus: 'ok'|'ungeprueft'|'fehler'|'nichtVerfuegbar',
//              beleg: { umgebung, urspruenglicheVersion, urspruenglichesKaufdatum } }
//   Android: { kaufAktiv: true|false|null, Angaben wie bei pruefeHerkunft }
//            Über die Herkunft entscheidet hier nichts mehr (ab 2.2.1, siehe pruefeHerkunft).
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
// Ein gespeicherter Kauf geht hier nur durch einen ausdrücklich gemeldeten Widerruf verloren
// (nur Apple); für Android siehe pruefeErstattung in erzeugeProVerwaltung.
export function fuehreZusammen(zustand, auswertung) {
    let neu = { ...zustand };
    delete neu.leereAntworten; // Zähler aus der ersten Fassung von 2.1.0, nicht mehr benutzt
    if (auswertung.bestandGrund && !neu.bestand) {
        neu.bestand = true;
        neu.grund = auswertung.bestandGrund;
    }
    if (auswertung.kauf === true) {
        neu = { ...ohneZaehlung(neu), kauf: true };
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
 *            Auf Android nennt status() auch den Messpunkt, siehe deuteMesspunkt.
 */
export function erzeugeProVerwaltung({ plattform, dateien, lokal, store = null, jetzt = () => new Date(), zeitlimitMs = STORE_ZEITLIMIT_MS, installationZeitlimitMs = INSTALLATION_ZEITLIMIT_MS }) {
    let zustand = leererZustand(jetzt());
    let klar = false;
    let geprueft = false;
    let antwortDa = false; // Store hat in dieser Sitzung geantwortet
    let kaufTest = false;
    let laufendePruefung = Promise.resolve();
    // Nur Android:
    let standGeladen = false; // Es gab beim Start schon einen Pro-Stand.
    let fortgesetzt = false; // Ein früherer Start ab 2.2.1 wurde vor der Entscheidung beendet.
    let kaufBestaetigt = false; // Google Play hat den Kauf in dieser Sitzung bestätigt.
    let leerGezaehlt = false;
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

    // Beide Ablagen, Fehler werden geschluckt. Auf Android legt die App ohne gespeicherten Stand
    // keine Einträge an (sichereStand), sonst sähen sie später wie Daten einer alten Version aus.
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

    // Android, vor jedem neuen Eintrag: Der Pro-Stand muss auf dem Gerät liegen (z.B. war beim ersten
    // Start der Speicher voll). Wirft, wenn er sich nicht speichern lässt; dann auch kein Eintrag.
    // Gilt Pro, sperrt eine defekte Datei nie: Es wird nur versucht, sie neu zu schreiben.
    async function sichereStand() {
        if (plattform !== 'android') return;
        const liegt = async () => !!deuteZustand(await dateien.lies(PRO_DATEI));
        try {
            if (await liegt()) return;
        } catch (error) {
            // neu schreiben
        }
        try {
            await dateien.schreibe(PRO_DATEI, JSON.stringify(zustand));
            if (!(await liegt())) throw new Error('Pro-Stand nicht gespeichert');
        } catch (error) {
            if (!info().pro) throw error;
        }
    }

    // nurKauf: Ereignis ohne Kaufbeleg (Kauf-Meldung, Wiederherstellen) – ändert "klar" nicht.
    async function uebernimm(auswertung, nurKauf = false) {
        const ergebnis = fuehreZusammen(zustand, auswertung);
        zustand = ergebnis.zustand;
        if (auswertung.kauf === true) kaufBestaetigt = true;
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

    // Nur Android: Angaben des Plugins zur Installation auswerten.
    async function verarbeiteInstallation(antwort) {
        if (plattform !== 'android') return;
        const installation = { ...(antwort || {}) };
        const vorher = JSON.stringify(zustand);
        const erste = Number(installation.ersteInstallation);
        // Stand aus einer anderen Installation (Sicherung, Kopie auf ein anderes Handy, neu
        // installiert): Ein Kauf gilt erst wieder, wenn Google Play ihn hier bestätigt.
        // Stände aus 2.1.0/2.2.0 kennen ihre Installation nicht; bei einer frischen Installation
        // können sie nur aus einer Sicherung stammen.
        if (erste > 0 && zustand.installation !== erste) {
            const frisch = Math.abs(Number(installation.letzteAktualisierung) - erste) <= GLEICHZEITIG_MS;
            const andere = standGeladen && (zustand.installation ? true : frisch);
            zustand = { ...zustand, installation: erste };
            if (andere && zustand.kauf && !kaufBestaetigt) {
                zustand = { ...ohneZaehlung(zustand), kauf: false };
                delete zustand.kaufGeprueft;
                klar = false;
            }
        }
        if (!zustand.herkunftGeprueft) {
            // Fortgesetzt nach einem Abbruch, und das Plugin konnte den ersten Start nicht
            // festhalten: Dann können die Spuren vom abgebrochenen Start selbst stammen.
            if (fortgesetzt && installation.festgehalten !== true) {
                installation.altdaten = false;
                installation.vorherBenutzt = false;
            }
            const { klar: entschieden, grund } = pruefeHerkunft(installation);
            if (entschieden) {
                zustand = { ...zustand, herkunftGeprueft: true };
                delete zustand.herkunftOffen;
                if (grund && !zustand.bestand) {
                    zustand.bestand = true;
                    zustand.grund = grund;
                }
            }
        }
        if (JSON.stringify(zustand) !== vorher) await speichereZustand();
    }

    // Nur Android: Ein gespeicherter Kauf, den Google Play nicht mehr kennt, wurde erstattet oder
    // gehört zu einem anderen Google-Konto. Gezählt wird nur, wenn Google Play wirklich erreichbar
    // ist: Offline kann die Abfrage leer sein, ein Preis kommt dann nicht. Die sicher vergangene Zeit
    // wird über mehrere Starts zusammengezählt, sonst käme jemand, der sein Handy täglich
    // ausschaltet, nie auf den Abstand.
    async function pruefeErstattung(auswertung, messung) {
        if (plattform !== 'android' || auswertung.kauf !== false || !zustand.kauf || leerGezaehlt) return;
        leerGezaehlt = true;
        try {
            const produkt = await mitZeitlimit(store.produkt(), zeitlimitMs);
            if (!produkt?.preis) return;
        } catch (error) {
            return;
        }
        if (kaufBestaetigt || !zustand.kauf) return;
        const jetztBei = deuteMesspunkt(messung);
        if (!jetztBei) return; // ohne verlässliche Zeit nie zählen
        const bisher = zustand.kaufLeer || 0;
        const vergangen = bisher ? zustand.kaufLeerMs + sicherVergangen(zustand.kaufLeerSeit, jetztBei) : 0;
        const zaehlt = !bisher || vergangen >= ZAEHL_ABSTAND_MS;
        if (zaehlt && bisher + 1 >= ERSTATTET_NACH_MAL) {
            zustand = { ...ohneZaehlung(zustand), kauf: false };
        } else {
            zustand = { ...zustand, kaufLeer: zaehlt ? bisher + 1 : bisher, kaufLeerSeit: jetztBei, kaufLeerMs: zaehlt ? 0 : vergangen };
        }
        await speichereZustand();
        melde();
    }

    async function pruefeStore() {
        if (!store) {
            geprueft = true;
            melde();
            return;
        }
        let auswertung = null;
        let messung = null;
        try {
            const antwort = await mitZeitlimit(store.status(), zeitlimitMs);
            // Falls installation() beim Start nicht geantwortet hat: status() liefert dasselbe mit.
            await verarbeiteInstallation(antwort);
            messung = antwort;
            auswertung = werteStoreAus(plattform, antwort || {});
            if (plattform === 'android' && !zustand.herkunftGeprueft) auswertung.belegKlar = false;
            await uebernimm(auswertung);
        } catch (error) {
            if (plattform !== 'android') klar = false;
        }
        geprueft = true;
        melde();
        if (auswertung) await pruefeErstattung(auswertung, messung);
    }

    async function starte() {
        const geladen = await ladeZustand();
        const android = plattform === 'android' && !!store;
        if (geladen) {
            standGeladen = true;
            zustand = geladen;
            // Einmal als kostenlos festgestellt, gilt das auch, solange Google Play nicht antwortet.
            klar = android && geladen.herkunftGeprueft === true && geladen.kaufGeprueft === true;
            fortgesetzt = android && geladen.herkunftOffen === true;
            if (android && !geladen.herkunftGeprueft && !fortgesetzt) {
                // Stand aus 2.1.0 oder 2.2.0: Pro bleibt Pro, alles andere bleibt kostenlos. Beide
                // haben einen Käufer bei richtiger Uhr sofort als Pro gespeichert.
                zustand = { ...zustand, herkunftGeprueft: true };
                await speichereZustand();
            }
        } else {
            zustand = leererZustand(jetzt());
            if (android) {
                // Sofort festhalten, dass hier neu begonnen wurde. Entschieden wird unten mit dem,
                // was das Plugin vor diesem Start vorgefunden hat.
                zustand.herkunftOffen = true;
            } else {
                // iPhone, erster Start von 2.1.0 oder neuer auf diesem Gerät.
                try {
                    if (hatAltdaten(await dateien.liste(), lokal.schluessel())) {
                        zustand.bestand = true;
                        zustand.grund = 'daten';
                    }
                } catch (error) {
                    // Nicht feststellbar: Der Store-Abgleich unten entscheidet.
                }
            }
            await speichereZustand();
        }
        if (android && typeof store.installation === 'function') {
            // Kommt die Antwort erst nach dem Zeitlimit, wird sie trotzdem noch ausgewertet.
            // Sonst versucht es pruefeStore mit der Antwort von status() noch einmal.
            const auswerten = (async () => {
                await verarbeiteInstallation(await store.installation());
                melde();
            })();
            await mitZeitlimit(auswerten, installationZeitlimitMs).catch(() => {});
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
        sichereStand,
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
                zustand = { ...ohneZaehlung(zustand), kauf: true };
                kaufBestaetigt = true;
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
