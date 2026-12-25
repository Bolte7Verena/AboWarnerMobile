/**
 * pro.js | Kostenlos und Pro (ab 2.1.0).
 *
 * - Kostenlos: bis zu GRATIS_GRENZE Einträge (Abos und Verträge), alle Funktionen.
 * - Pro: einmaliger In-App-Kauf "pro_unbegrenzt" (nicht verbrauchbar), unbegrenzt
 *   viele Einträge. Der Preis kommt immer aus dem Store, nie aus dem Code.
 * - Bestandskäufer sind automatisch Pro:
 *     iPhone (ab 2.2.1, Entscheidung Jens, 25.12.2026: kein Stichtag, nie die Handy-Uhr):
 *              Es zählt nur Apples geprüfter Kaufbeleg (AppTransaction, ab iOS 16). Nennt er als
 *              ersten Build eine ganze Zahl bis LETZTER_BEZAHLTER_IOS_BUILD, wurde die App bezahlt.
 *              - Testumgebung (TestFlight, Xcode, App-Prüfung) zählt nie: Umgebung nicht
 *                "Production", Version "1.0" oder Kaufdatum bis 01.01.2026 (Apples Platzhalter
 *                ist der 01.08.2013). Ein gespeicherter Bestand ruht dort (testbeleg), damit
 *                Tester und Prüfer das Kauf-Fenster sehen.
 *              - Daten einer Version vor 2.1.0 beim ersten Start geben Pro sofort, auch offline.
 *                Nennt der Beleg später einen Build, der nie bezahlt war, endet es wieder.
 *              - iOS 15 kennt keinen Kaufbeleg: Dort zählen diese Daten oder ein Pro-Stand, den
 *                2.1.0 angelegt hat (2.1.0 gab es nur zu kaufen). Sonst hilft der Support.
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
 *   Einmal erkannt, bleibt "Bestand" gespeichert.
 * - Unklar (Store hat noch nie geantwortet), beide Plattformen: Grenze 3 wie kostenlos.
 *     Android: Einmal festgestellt, gilt "kostenlos" auch ohne Play Store weiter (kaufGeprueft).
 *     iPhone:  Die App fragt beim Start, beim Zurückkehren und vor dem 4. Eintrag von selbst
 *              nach, ohne Anmeldefenster. Eine späte Antwort zählt immer noch.
 * - Ein Kauf wird nur entzogen, wenn der Store eine Erstattung meldet:
 *   Apple mit Widerrufsdatum. Ein Testkauf (TestFlight) zählt nur, solange Apple ihn meldet, und
 *   gilt nicht in der Store-Version. Google meldet Erstattungen auf dem Gerät nicht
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
 * - Gespeichert wird doppelt, mit laufender Nummer (nr). Beim Laden gilt der neuere Stand: Ließ sich
 *   beim Kauf eine Ablage nicht schreiben, fehlt Pro danach auch offline nicht.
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
// Stichtag nur für Android: 26.12.2026 einschließlich, in jeder Zeitzone (der Tag endet zuletzt in
// UTC-12) -> Grenze 27.12.2026 12:00 UTC.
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
// Alle Builds bis einschließlich 7 (2.0.1 bis 2.1.0) gab es nur zu kaufen. Build 8 (2.2.1) ist der
// erste, der auch kostenlos geladen werden kann.
export const LETZTER_BEZAHLTER_IOS_BUILD = 7;
export const PRO_DATEI = 'pro-status.json';
export const PRO_SPEICHER_KEY = 'abo-warner:pro-status';
const STORE_ZEITLIMIT_MS = 15000;
const INSTALLATION_ZEITLIMIT_MS = 3000;
// iPhone: Kaufen und Wiederherstellen warten höchstens so lange (Passwort, Bestätigung der Bank).
// Was danach noch ankommt, zählt trotzdem.
const KAUF_ZEITLIMIT_MS = 90000;
// Abstände, in denen ein Kauf, der sich nicht speichern ließ, erneut gespeichert wird.
const SPEICHER_VERSUCHE_MS = [1000, 5000, 30000];

export function darfAnlegen(pro, anzahl) {
    return pro === true || anzahl < GRATIS_GRENZE;
}

// Sicherung wiederherstellen (iPhone ab 2.2.1 wie Android): Ohne Pro nie mehr Einträge als die Grenze.
// Wer schon mehr hat (z.B. aus 2.2.0), darf gleich viele zurückholen.
export function darfWiederherstellen(plattform, pro, neu, vorhanden) {
    return (plattform !== 'android' && plattform !== 'ios') || pro === true || neu <= Math.max(GRATIS_GRENZE, vorhanden);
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
        // Laufende Nummer (ab 2.2.1 iPhone bzw. der nächsten Android-Version).
        ...(Number(daten.nr) > 0 ? { nr: Number(daten.nr) } : {}),
        // Nur iPhone: Der Stand stammt aus 2.1.0; Bestand ist bestätigt; zuletzt Testumgebung;
        // der Kauf ist echt bzw. ein Testkauf (fehlt beides: aus 2.1.0).
        ...(daten.aus210 === true ? { aus210: true } : {}),
        ...(daten.bestaetigt === true ? { bestaetigt: true } : {}),
        ...(daten.testbeleg === true ? { testbeleg: true } : {}),
        ...(daten.kaufArt === 'echt' || daten.kaufArt === 'test' ? { kaufArt: daten.kaufArt } : {}),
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
// Absender; ab 2.0.2 zusätzlich Sicherheitskopie, Sprache, Hauptwährung.) Liegt schon ein Pro-Stand
// da, auch ein unlesbarer, war hier bereits 2.1.0 oder neuer: Dann sagen die Daten nichts mehr aus.
export function hatAltdaten(dateinamen = [], speicherSchluessel = []) {
    if (dateinamen.includes(PRO_DATEI) || speicherSchluessel.includes(PRO_SPEICHER_KEY)) return false;
    return dateinamen.some((name) => /^abos.*\.json$/i.test(String(name)))
        || speicherSchluessel.some((key) => String(key).startsWith('abo-warner:'));
}

// Ursprüngliche iOS-Buildnummer -> Zahl, nur bei einer reinen ganzen Zahl ("5").
// Werte mit Punkt ("1.0" aus Apples Testumgebung, "2.0.1", "2.1.0") ergeben NaN und
// zählen nie als bezahlter Build: Eine Versionsnummer wie "2.1.0" ergäbe sonst 2 <= 5,
// und jeder neue Nutzer wäre für immer Pro.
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
//   iOS:     { kaufAktiv, widerrufen, kaufUmgebung, testInstallation, belegStatus: 'ok'|'ungeprueft'|
//              'fehler'|'nichtVerfuegbar', beleg: { umgebung, urspruenglicheVersion, urspruenglichesKaufdatum } }
//            Kauf und Beleg kommen getrennt; was noch fehlt, fehlt auch hier.
//   Android: { kaufAktiv: true|false|null, Angaben wie bei pruefeHerkunft }
//            Über die Herkunft entscheidet hier nichts mehr (ab 2.2.1, siehe pruefeHerkunft).
// Ergebnis: { bestandGrund, kauf: true|false|null, widerrufen, belegKlar, kaufTest }, auf dem iPhone dazu
//   test (true/false, undefined = unbekannt), nieBezahlt (Beleg nennt einen Build nach dem letzten
//   bezahlten), ohneBeleg (iOS 15), kaufArt ('echt'|'test'|undefined)
export function werteStoreAus(plattform, antwort = {}) {
    const kauf = antwort.kaufAktiv === true ? true : (antwort.kaufAktiv === false ? false : null);
    if (plattform === 'ios') {
        const mitBeleg = antwort.belegStatus === 'ok' && !!antwort.beleg && typeof antwort.beleg === 'object';
        const beleg = mitBeleg ? antwort.beleg : {};
        const ohneBeleg = antwort.belegStatus === 'nichtVerfuegbar';
        const umgebung = String(beleg.umgebung ?? '').trim().toLowerCase();
        const datum = Number(beleg.urspruenglichesKaufdatum);
        const testDatum = Number.isFinite(datum) && datum > 0 && datum <= FRUEHESTES_ECHTES_KAUFDATUM_MS;
        const testBeleg = mitBeleg && (umgebung === 'sandbox' || umgebung === 'xcode'
            || String(beleg.urspruenglicheVersion ?? '').trim() === '1.0' || testDatum);
        // Ohne Beleg zeigt nur die Art der Installation, ob es TestFlight ist (sofort und offline).
        const test = antwort.testInstallation === true || testBeleg ? true : (mitBeleg || ohneBeleg ? false : undefined);
        const echterBeleg = mitBeleg && test === false && umgebung === 'production';
        const build = echterBeleg ? buildNummer(beleg.urspruenglicheVersion) : NaN;
        const kaufUmgebung = String(antwort.kaufUmgebung ?? '').trim().toLowerCase();
        return {
            bestandGrund: build >= 1 && build <= LETZTER_BEZAHLTER_IOS_BUILD ? 'beleg' : null,
            kauf, widerrufen: antwort.widerrufen === true, kaufTest: false,
            belegKlar: ohneBeleg || echterBeleg || (mitBeleg && test === true),
            test, ohneBeleg, nieBezahlt: build > LETZTER_BEZAHLTER_IOS_BUILD,
            kaufArt: antwort.testInstallation === true || (kaufUmgebung && kaufUmgebung !== 'production') ? 'test' : (kaufUmgebung ? 'echt' : undefined)
        };
    }
    if (plattform === 'android') {
        return { bestandGrund: null, kauf, widerrufen: false, belegKlar: true, kaufTest: antwort.kaufTest === true };
    }
    return { bestandGrund: null, kauf: null, widerrufen: false, belegKlar: false, kaufTest: false };
}

// Auswertung in den gespeicherten Zustand übernehmen. Liefert { zustand, klar }.
// Ein gespeicherter Kauf geht hier nur durch einen ausdrücklich gemeldeten Widerruf verloren
// (nur Apple) oder als Testkauf, den Apple nicht mehr meldet; für Android siehe pruefeErstattung in
// erzeugeProVerwaltung.
export function fuehreZusammen(zustand, auswertung) {
    let neu = { ...zustand };
    delete neu.leereAntworten; // Zähler aus der ersten Fassung von 2.1.0, nicht mehr benutzt
    if (auswertung.bestandGrund && !neu.bestand) {
        neu.bestand = true;
        neu.grund = auswertung.bestandGrund;
    }
    // iPhone (auf Android fehlen diese Angaben)
    if (auswertung.bestandGrund) neu.bestaetigt = true;
    if (auswertung.test === true) {
        neu.testbeleg = true;
        delete neu.aus210; // 2.1.0 lief hier als Test, war also nicht gekauft
    } else if (auswertung.test === false) delete neu.testbeleg;
    if (auswertung.ohneBeleg && !neu.testbeleg) {
        // iOS 15: Mehr als die Spuren auf dem Gerät gibt es nicht.
        if (neu.aus210 && !neu.bestand) { neu.bestand = true; neu.grund = 'frueher'; }
        if (neu.bestand) neu.bestaetigt = true;
    }
    if (auswertung.nieBezahlt) {
        neu.bestand = false;
        neu.grund = null;
        delete neu.bestaetigt;
        delete neu.aus210;
    }
    if (auswertung.kauf === true) {
        neu = { ...ohneZaehlung(neu), kauf: true };
        if (auswertung.kaufArt) neu.kaufArt = auswertung.kaufArt;
    } else if (auswertung.widerrufen === true) {
        neu.kauf = false;
        delete neu.kaufArt;
    } else if (auswertung.kauf === false && neu.kauf) {
        // Testkauf: gilt nur, solange Apple ihn meldet. Ohne Angabe (aus 2.1.0): In der Store-Version
        // war 2.1.0 schon bezahlt, dort hat also niemand echt gekauft, ohne Bestand zu sein.
        const testkauf = neu.kaufArt === 'test' || (!neu.kaufArt && auswertung.test === false && auswertung.belegKlar && !auswertung.ohneBeleg);
        if (testkauf) { neu.kauf = false; delete neu.kaufArt; }
    }
    return { zustand: neu, klar: auswertung.belegKlar && auswertung.kauf !== null };
}

// { pro, grund: 'web'|'bestand'|'kauf'|'unklar'|'kostenlos' }
export function berechnePro(plattform, zustand, klar) {
    if (plattform !== 'ios' && plattform !== 'android') return { pro: true, grund: 'web' };
    // In Apples Testumgebung ruht der Bestand (nur iPhone).
    if (zustand.bestand && !zustand.testbeleg) return { pro: true, grund: 'bestand' };
    if (zustand.kauf) return { pro: true, grund: 'kauf' };
    if (!klar) return { pro: false, grund: 'unklar' };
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
 *            beleg({ nachfragen }) (nur iPhone: Apples Kaufbeleg; nachfragen = Apple darf ein
 *            Anmeldefenster zeigen, nur nach einem Tipp auf "Käufe wiederherstellen"),
 *            installation() (nur Android, antwortet sofort und ohne Play Store) }
 *            Auf Android nennt status() auch den Messpunkt, siehe deuteMesspunkt.
 */
export function erzeugeProVerwaltung({ plattform, dateien, lokal, store = null, jetzt = () => new Date(), zeitlimitMs = STORE_ZEITLIMIT_MS, installationZeitlimitMs = INSTALLATION_ZEITLIMIT_MS, kaufZeitlimitMs = KAUF_ZEITLIMIT_MS, speicherVersucheMs = SPEICHER_VERSUCHE_MS }) {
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
    // Nur iPhone:
    const ios = plattform === 'ios';
    let frageLaeuft = false;
    let kaufNummer = 0; // Steigt mit jedem bestätigten Kauf: Ältere Antworten nehmen ihn nicht weg.
    // Beide:
    let schreibKette = Promise.resolve();
    let ungesichert = false; // Der letzte Stand steht in keiner der beiden Ablagen sicher.
    const beobachter = new Set();

    function info() {
        const nativ = plattform === 'ios' || plattform === 'android';
        // Danke nur bei Daten einer älteren Version (siehe oben).
        const dankFaellig = nativ && zustand.bestand && zustand.grund === 'daten' && !zustand.dankGezeigt
            && (!ios || (zustand.bestaetigt === true && !zustand.testbeleg));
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

    // Der neuere der beiden Stände, bei Gleichstand die Datei.
    async function ladeZustand() {
        let ausDatei = null;
        let ausKopie = null;
        try {
            ausDatei = deuteZustand(await dateien.lies(PRO_DATEI));
        } catch (error) {
            // weiter mit der Kopie
        }
        try {
            ausKopie = deuteZustand(lokal.lies(PRO_SPEICHER_KEY));
        } catch (error) {
            // weiter mit der Datei
        }
        if (!ausDatei || !ausKopie) return ausDatei || ausKopie;
        return (ausKopie.nr || 0) > (ausDatei.nr || 0) ? ausKopie : ausDatei;
    }

    // Beide Ablagen, Fehler werden geschluckt. Ohne gespeicherten Stand legt die App keine Einträge
    // an (sichereStand), sonst sähen sie später wie Daten einer alten Version aus.
    // Immer nacheinander: So steht nie ein älterer Stand über einem neueren.
    function speichereZustand() {
        const aufgabe = async () => {
            zustand.nr = (zustand.nr || 0) + 1;
            const text = JSON.stringify(zustand);
            let gesichert = false;
            try {
                await dateien.schreibe(PRO_DATEI, text);
                gesichert = true;
            } catch (error) {
                // Kopie unten reicht
            }
            try {
                lokal.schreibe(PRO_SPEICHER_KEY, text);
                gesichert = true;
            } catch (error) {
                // Datei oben reicht
            }
            ungesichert = !gesichert;
        };
        schreibKette = schreibKette.then(aufgabe, aufgabe);
        return schreibKette;
    }

    // Nach einem Kauf: Ging gar nichts zu speichern (z.B. Speicher voll), in Abständen noch einmal.
    async function speichereKauf() {
        await speichereZustand();
        const nochmal = (i) => {
            if (!ungesichert || i >= speicherVersucheMs.length) return;
            const timer = setTimeout(async () => {
                if (ungesichert) await speichereZustand();
                nochmal(i + 1);
            }, speicherVersucheMs[i]);
            timer?.unref?.(); // nur in Node: hält die Tests nicht auf
        };
        nochmal(0);
    }

    // Vor jedem neuen Eintrag (iPhone ab 2.2.1): Der Pro-Stand muss auf dem Gerät liegen (z.B. war beim ersten
    // Start der Speicher voll). Wirft, wenn er sich nicht speichern lässt; dann auch kein Eintrag.
    // Gilt Pro, sperrt eine defekte Datei nie: Es wird nur versucht, sie neu zu schreiben.
    async function sichereStand() {
        if (plattform !== 'android' && !ios) return;
        const liegt = async () => !!deuteZustand(await dateien.lies(PRO_DATEI));
        await schreibKette; // nie einen älteren Stand über einen gerade geschriebenen legen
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
        if (auswertung.kauf === true) {
            if (!kaufBestaetigt) kaufNummer++;
            kaufBestaetigt = true;
        }
        if (!nurKauf) {
            // Hat der Store in dieser Sitzung einmal geantwortet, macht eine spätere Abfrage ohne
            // Verbindung den Stand nicht wieder unklar.
            klar = klar || ergebnis.klar;
            antwortDa = antwortDa || ergebnis.klar;
            if (plattform === 'android' && ergebnis.klar) zustand.kaufGeprueft = true;
            kaufTest = auswertung.kaufTest === true;
        }
        await (auswertung.kauf === true ? speichereKauf() : speichereZustand());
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

    // iPhone: Kauf und Kaufbeleg getrennt abfragen. Hängt eines, zählt das andere sofort. Gewartet wird
    // höchstens limit; was danach noch kommt, wird trotzdem übernommen.
    async function frageApple({ nachfragen = false, limit = zeitlimitMs } = {}) {
        const nummer = kaufNummer;
        let antwort = {};
        const teil = async (frage) => {
            const neu = (await frage()) || {};
            antwort = { ...antwort, ...neu };
            const auswertung = werteStoreAus('ios', antwort);
            if (nummer !== kaufNummer && auswertung.kauf !== true) {
                // Inzwischen gekauft: Diese Antwort ist älter als der Kauf.
                auswertung.kauf = null;
                auswertung.widerrufen = false;
            }
            await uebernimm(auswertung);
            melde();
        };
        const fragen = [teil(() => store.status())];
        if (typeof store.beleg === 'function') fragen.push(teil(() => store.beleg({ nachfragen })));
        frageLaeuft = true;
        await mitZeitlimit(Promise.allSettled(fragen), limit).catch(() => {});
        frageLaeuft = false;
        geprueft = true;
        melde();
    }

    async function pruefeStore() {
        if (store && ios) {
            await frageApple();
            return;
        }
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
            // Android: Der Stand bleibt, wie er war.
        }
        geprueft = true;
        melde();
        if (auswertung) await pruefeErstattung(auswertung, messung);
    }

    const artDesKaufs = (antwort) => (ios ? { kaufArt: werteStoreAus('ios', antwort).kaufArt } : {});

    async function starte() {
        const geladen = await ladeZustand();
        const android = plattform === 'android' && !!store;
        if (geladen) {
            standGeladen = true;
            zustand = geladen;
            // iPhone: Ohne laufende Nummer hat 2.1.0 diesen Stand angelegt.
            if (ios && !geladen.nr) {
                zustand = { ...zustand, aus210: true };
                await speichereZustand();
            }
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
                // iPhone, erster Start von 2.1.0 oder neuer auf diesem Gerät. Der Kaufbeleg bestätigt
                // oder widerlegt das, sobald Apple antwortet.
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
                await uebernimm({ bestandGrund: null, kauf: ereignis.kaufAktiv === true ? true : null, widerrufen: ereignis.widerrufen === true, belegKlar: false, ...artDesKaufs(ereignis) }, true);
                melde();
            });
        }
        melde();
        laufendePruefung = pruefeStore();
        return info();
    }

    // iPhone: Käufe abgleichen (Apple zeigt dabei ein Anmeldefenster), danach den Kaufbeleg fragen.
    async function stelleAppleWiederHer() {
        const abgleich = (async () => {
            const antwort = await store.wiederherstellen();
            if (antwort?.abgebrochen !== true) {
                await uebernimm({ bestandGrund: null, kauf: antwort?.kaufAktiv === true ? true : null, widerrufen: antwort?.widerrufen === true, belegKlar: false, ...artDesKaufs(antwort || {}) }, true);
                melde();
            }
            return antwort;
        })();
        let fehler = null;
        try {
            const antwort = await mitZeitlimit(abgleich, kaufZeitlimitMs);
            if (antwort?.abgebrochen === true) {
                fehler = new Error('Abgebrochen');
                fehler.abgebrochen = true;
            }
        } catch (error) {
            fehler = error;
        }
        // Auch wenn der Abgleich scheiterte: Vielleicht kennt Apple den Kauf auf dem Gerät schon.
        laufendePruefung = frageApple({ nachfragen: !fehler, limit: fehler ? zeitlimitMs : kaufZeitlimitMs });
        await laufendePruefung;
        if (info().pro) return true;
        if (fehler) throw fehler;
        return false;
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
        // (z.B. beim Zurückkehren in die App). iPhone: solange Pro nicht feststeht, auch vor dem 4. Eintrag.
        pruefeErneut() {
            if (ungesichert) speichereZustand();
            if (ios) {
                if (store && !frageLaeuft && !(klar && info().pro)) laufendePruefung = pruefeStore();
                return laufendePruefung;
            }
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
            // Verbucht wird der Kauf hier drin, also auch, wenn er erst nach dem Zeitlimit fertig wird.
            const kauf = (async () => {
                const antwort = await store.kaufe();
                if (antwort?.ergebnis === 'gekauft') {
                    zustand = { ...ohneZaehlung(zustand), kauf: true };
                    if (ios) {
                        const { kaufArt } = artDesKaufs(antwort);
                        if (kaufArt) zustand.kaufArt = kaufArt;
                        else delete zustand.kaufArt;
                    }
                    kaufNummer++;
                    kaufBestaetigt = true;
                    await speichereKauf();
                    melde();
                }
                return antwort?.ergebnis;
            })();
            let ergebnis;
            try {
                ergebnis = await (ios ? mitZeitlimit(kauf, kaufZeitlimitMs) : kauf);
            } catch (error) {
                // iPhone, Zeitlimit: Der Kauf läuft vielleicht noch, Pro kommt dann von selbst.
                return ios && error?.message === 'Zeitlimit' ? 'ausstehend' : 'fehler';
            }
            if (ergebnis === 'gekauft') return 'gekauft';
            return ['abgebrochen', 'ausstehend', 'ungeprueft'].includes(ergebnis) ? ergebnis : 'fehler';
        },
        // true, wenn danach Pro gilt (Kauf oder Bestand). Wirft, wenn der Store nicht
        // erreichbar war; hat der Nutzer die Anmeldung beim Store abgebrochen, trägt
        // der Fehler abgebrochen = true (dann keine Meldung zeigen). Steht die Zahlung noch
        // aus (nur Android), trägt er ausstehend = true.
        async wiederherstellen() {
            if (!store) throw new Error('Kein Store');
            if (ios) return stelleAppleWiederHer();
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
