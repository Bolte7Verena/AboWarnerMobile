/**
 * api.js | Capacitor-Adapter — mobiles Gegenstück zu src/core/preload.js
 * der Windows-Electron-App.
 *
 * Bildet exakt dieselbe window.api-Schnittstelle nach (loadAbos/saveAbo/
 * deleteAbo/updateAbo/exportAbos/exportPdf/getLocaleConfig), damit
 * app.js, kuendigungsschreiben.js und index.js unverändert aus der
 * Desktop-Version übernommen werden können — nur die Implementierung
 * dahinter ist mobil-typisch (Capacitor Filesystem/Share statt Node fs/IPC).
 */

import { Capacitor, registerPlugin } from '@capacitor/core';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { waehrungFuerLand } from './waehrungen.js';
import { geraeteRegion } from './region.js';
import { erzeugeSpeicher } from './speicher.js';
import { t, tAnzahl, formatiereDatum as formatiereDatumAnzeige } from './i18n.js';
import { erzeugeProVerwaltung, darfAnlegen, darfWiederherstellen } from './pro.js';
import { SICHERUNGSSTAND_KEY, leseStand, schreibeStand, ergaenzeErstenEintrag, merkeAenderung, merkeSicherung, merkeWiederherstellung, merkeSpaeter, letzteSicherungInfo, ermittleErinnerung } from './sicherungsstand.js';
import { formatiereDatumISO } from './calculator.js';
import { sicherungsInhalt } from './sicherung.js';
import { ERSPARNIS_KEY, leseArchiv, archivNachLoeschen, fuehreArchiveZusammen } from './ersparnis.js';
import { BEWERTUNG_KEY, leseBewertungsStand, ersterEintragZeit, darfBewertungAnfragen } from './bewertung.js';
import { SICHERUNGSFRAGE_KEY, schreibeFrage, leseFrage, vermerkeAntwort } from './sicherungsfrage.js';

// Eigenes, in der App enthaltenes Plugin (kein Fremdpaket): Texterkennung auf
// dem Gerät. iOS: ios/App/App/TextErkennungPlugin.swift (Apple Vision),
// Android: android/app/src/main/java/com/abowarner/pro/TextErkennungPlugin.java
// (Tesseract, Sprachdaten fest in der App). Kein Internet, kein Server.
const TextErkennung = registerPlugin('TextErkennung');

// Eigenes Plugin für den In-App-Kauf "pro_unbegrenzt" (ab 2.1.0):
// iOS: ios/App/App/KaufPlugin.swift (StoreKit 2),
// Android: android/app/src/main/java/com/abowarner/pro/KaufPlugin.java (Google Play Billing).
// Kein fremder Dienst, kein eigener Server. Regeln siehe pro.js.
const Kauf = registerPlugin('Kauf');

// Eigenes Plugin "Per E-Mail sichern" (ab 2.2.0): übergibt die Sicherungsdatei als
// Anhang an ein Mailprogramm. iOS: ios/App/App/MailSicherungPlugin.swift (MessageUI,
// meldet gesendet/Entwurf/abgebrochen). Android (ab vc10): android/.../MailSicherungPlugin.java
// liefert die Mail-Apps für das eigene Auswahlfenster (mailauswahl.js) und öffnet genau
// die gewählte Activity; ob verschickt wurde, fragt danach die App (sicherungsfrage.js).
// Die App verschickt nichts selbst, keine neue Berechtigung.
const MailSicherung = registerPlugin('MailSicherung');

// Eigenes Plugin "Bitte um Bewertung" (ab 2.2.0), nur iPhone: ruft das offizielle
// Bewertungsfenster von Apple auf (ios/App/App/BewertungPlugin.swift, StoreKit).
// Ob und wann es erscheint, entscheidet Apple. Android: bewusst nicht eingebaut
// (Begründung in store-assets/BERICHT-2.2.0-AUFTRAG2.md).
const Bewertung = registerPlugin('Bewertung');

// Eigenes Plugin "App bewerten" (ab 2.2.0), Android und iPhone: öffnet nur die Seite der App
// im Store (android/.../StoreSeitePlugin.java, ios/App/App/StoreSeitePlugin.swift; Adressen
// stehen dort fest). Keine Bibliothek, keine Berechtigung.
const StoreSeite = registerPlugin('StoreSeite');

// Adresse für "App weiterempfehlen" (ab 2.2.0).
export const WEBSEITE = 'https://abo-warner-pro.com';

// Dateizugriff für speicher.js: app-eigenes, dauerhaftes Datenverzeichnis.
const dateien = {
    // null nur, wenn es die Datei wirklich nicht gibt (erster Start). Jeder
    // andere Lesefehler wird weitergereicht, damit nichts überschrieben wird.
    async lies(name) {
        try {
            return String((await Filesystem.readFile({ path: name, directory: Directory.Data, encoding: Encoding.UTF8 })).data);
        } catch (error) {
            if (error?.code === 'OS-PLUG-FILE-0008' || /does not exist/i.test(error?.message || '')) return null;
            const { files } = await Filesystem.readdir({ path: '', directory: Directory.Data });
            if (!files.some((datei) => datei.name === name)) return null;
            throw error;
        }
    },
    schreibe: (name, text) => Filesystem.writeFile({ path: name, directory: Directory.Data, data: text, encoding: Encoding.UTF8 }),
    benenneUm: (von, nach) => Filesystem.rename({ from: von, to: nach, directory: Directory.Data, toDirectory: Directory.Data }),
    // Namen aller Dateien im Datenordner (für die Erkennung "Daten einer älteren Version").
    liste: async () => (await Filesystem.readdir({ path: '', directory: Directory.Data })).files.map((datei) => datei.name)
};

// Lokaler Speicher des WebViews (Sprache, Hauptwährung, Absender, Pro-Status).
const lokal = {
    lies: (key) => localStorage.getItem(key),
    schreibe: (key, wert) => localStorage.setItem(key, wert),
    schluessel: () => {
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i));
        return keys;
    }
};

const kaufStore = Capacitor.isNativePlatform() ? {
    status: () => Kauf.status(),
    // Nur Android (ab 2.2.1): War vorher eine ältere Version da? Siehe pruefeHerkunft in pro.js.
    ...(Capacitor.getPlatform() === 'android' ? { installation: () => Kauf.installation() } : {}),
    // Nur iPhone (ab 2.2.1): Apples Kaufbeleg, getrennt vom Kaufstand (KaufPlugin.swift).
    ...(Capacitor.getPlatform() === 'ios' ? { beleg: (optionen) => Kauf.beleg(optionen) } : {}),
    produkt: () => Kauf.produkt(),
    kaufe: () => Kauf.kaufe(),
    wiederherstellen: () => Kauf.wiederherstellen(),
    beiAenderung: (callback) => { Kauf.addListener('kaufGeaendert', callback); }
} : null;

// Kostenlos bis 3 Einträge / Pro (siehe pro.js). Im Browser (kein Store) ohne Grenze.
const pro = erzeugeProVerwaltung({
    plattform: Capacitor.isNativePlatform() ? Capacitor.getPlatform() : 'web',
    dateien,
    lokal,
    store: kaufStore
});

const speicher = erzeugeSpeicher(dateien);

// --- Sicherungsstand (ab 2.2.0, siehe sicherungsstand.js): nur im lokalen Speicher ---
function holeStand() {
    try {
        const text = lokal.lies(SICHERUNGSSTAND_KEY);
        const stand = leseStand(text, Date.now());
        // Zeiten aus der Zukunft (Uhr war vorgestellt) gleich begrenzt zurückschreiben,
        // sonst stünde bei jedem Lesen wieder "heute".
        if (text && schreibeStand(stand) !== schreibeStand(leseStand(text))) {
            try { lokal.schreibe(SICHERUNGSSTAND_KEY, schreibeStand(stand)); } catch (error) { /* Zusatzfunktion */ }
        }
        return stand;
    } catch (error) {
        return leseStand('');
    }
}

function aendereStand(aenderung) {
    try {
        lokal.schreibe(SICHERUNGSSTAND_KEY, schreibeStand(aenderung(holeStand())));
    } catch (error) {
        // Zusatzfunktion: ein voller Speicher darf nichts anderes stören.
    }
}

// Nach jeder erfolgreichen Änderung der Einträge mitschreiben (für die Erinnerung).
async function mitAenderung(vorgang) {
    const ergebnis = await vorgang();
    aendereStand((stand) => merkeAenderung(stand, Date.now()));
    return ergebnis;
}

// --- Offene Frage "Abgeschickt / gespeichert?" (Android, siehe sicherungsfrage.js) ---
const istAndroid = () => Capacitor.getPlatform() === 'android';

function setzeFrage(weg) {
    try {
        lokal.schreibe(SICHERUNGSFRAGE_KEY, schreibeFrage(weg, Date.now()));
    } catch (error) {
        // Zusatzfunktion: ohne gemerkte Frage wird nur nach einem Neustart nicht gefragt.
    }
}

function loescheFrage() {
    try {
        localStorage.removeItem(SICHERUNGSFRAGE_KEY);
    } catch (error) {
        // nichts zu tun
    }
}

function schaueFrage() {
    try {
        return leseFrage(lokal.lies(SICHERUNGSFRAGE_KEY), Date.now());
    } catch (error) {
        return null;
    }
}

// Offene Frage lesen und dabei entfernen: Sie wird höchstens einmal gestellt.
function nimmFrage() {
    const frage = schaueFrage();
    loescheFrage();
    return frage;
}

// --- Ersparnis-Archiv (ab 2.2.0, siehe ersparnis.js): gelöschte Kündigungen ---
function holeArchiv() {
    try {
        return leseArchiv(lokal.lies(ERSPARNIS_KEY));
    } catch (error) {
        return [];
    }
}

function schreibeArchiv(archiv) {
    try {
        lokal.schreibe(ERSPARNIS_KEY, JSON.stringify(archiv));
    } catch (error) {
        // Zusatzfunktion: ein voller Speicher darf das Löschen nicht verhindern.
    }
}

// --- Bitte um Bewertung (ab 2.2.0, siehe bewertung.js) ---
function holeBewertungsStand() {
    try {
        return leseBewertungsStand(lokal.lies(BEWERTUNG_KEY));
    } catch (error) {
        return leseBewertungsStand('');
    }
}

function sicherungsDateiname() {
    return `abo-warner-export-${formatiereDatumISO(new Date())}.json`;
}

// Schreibt die normale Sicherungsdatei in den Cache-Ordner. Rückgabe: { dateiname, anzahl }.
async function schreibeSicherungsdatei() {
    const abos = await ladeFuerAusgabe();
    const dateiname = sicherungsDateiname();
    await Filesystem.writeFile({
        path: dateiname,
        directory: Directory.Cache,
        data: sicherungsInhalt(abos, holeArchiv()),
        encoding: Encoding.UTF8
    });
    return { dateiname, anzahl: abos.length };
}

// Für Sicherung und PDF: nie eine leere Datei erzeugen, nur weil die Abos
// gerade nicht lesbar sind.
async function ladeFuerAusgabe() {
    const abos = await speicher.lade();
    if (speicher.istGesperrt() && abos.length === 0) throw new Error('Abo-Datei nicht lesbar');
    return abos;
}

// Mobile Geräte kennen keinen "Speichern unter"-Dialog mit Zielpfad — das
// dortige Äquivalent ist das native Share-Sheet (Datei per Mail/Dateien-App/
// Messenger etc. weiterreichen). Eine Datei wird zuerst ins Cache-Verzeichnis
// geschrieben, danach übers Share-Sheet angeboten.
async function teileDatei(dateiname, titel, text) {
    try {
        const { uri } = await Filesystem.getUri({ path: dateiname, directory: Directory.Cache });
        await Share.share(text ? { title: titel, text, url: uri } : { title: titel, url: uri });
        return { erfolgreich: true, pfad: dateiname };
    } catch (error) {
        // Vom Nutzer geschlossen: Normalfall, kein Fehlertext. Alles andere wird
        // gemeldet — sonst glaubt man, die Sicherung sei erstellt.
        if (/cancel/i.test(error?.message || '')) return { erfolgreich: false, abgebrochen: true };
        throw error;
    }
}

// Sicherungsdatei über das Teilen-Menü (Sicherung erstellen, Andere App).
async function teileSicherung(dateiname, titel, text) {
    if (!istAndroid()) {
        const ergebnis = await teileDatei(dateiname, titel, text);
        if (ergebnis.erfolgreich) aendereStand((stand) => merkeSicherung(stand, Date.now(), 'datei'));
        return ergebnis;
    }
    setzeFrage('datei');
    let ergebnis;
    try {
        ergebnis = await teileDatei(dateiname, titel, text);
    } catch (error) {
        loescheFrage();
        throw error;
    }
    if (!ergebnis.erfolgreich) {
        loescheFrage();
        return ergebnis;
    }
    return { ...ergebnis, frage: true };
}

window.api = {
    loadAbos: () => speicher.lade(),

    // Kostenlos / Pro (siehe pro.js).
    pro,
    plattform: () => (Capacitor.isNativePlatform() ? Capacitor.getPlatform() : 'web'),

    // Zustand des Speichers (siehe speicher.js): einmalige Meldung für den
    // Nutzer bzw. true, solange die Abos nicht sicher gelesen werden können.
    speicherMeldung: () => speicher.holeMeldung(),
    speicherGesperrt: () => speicher.istGesperrt(),

    // saveAbo/deleteAbo/updateAbo werfen einen Fehler, wenn nicht gespeichert
    // werden konnte. Die Oberfläche muss ihn anzeigen.
    // Letzte Sicherung der Gratis-Grenze, unabhängig vom Weg in der Oberfläche: gezählt wird
    // direkt vor dem Schreiben. Vorher muss der Pro-Stand auf dem Gerät liegen (pro.js).
    saveAbo: (neuesAbo) => mitAenderung(async () => {
        await pro.sichereStand();
        return speicher.aendere((abos) => {
            if (!darfAnlegen(pro.info().pro, abos.length)) throw new Error('Grenze der kostenlosen Version');
            return [...abos, neuesAbo];
        });
    }),

    // Gelöschte Kündigung: ihre Ersparnis bleibt im Archiv (erst nach dem Speichern).
    deleteAbo: (id) => mitAenderung(async () => {
        let geloescht = null;
        const ergebnis = await speicher.aendere((abos) => {
            geloescht = abos.find((abo) => abo.id === id) || null;
            return abos.filter((abo) => abo.id !== id);
        });
        if (geloescht) schreibeArchiv(archivNachLoeschen(holeArchiv(), geloescht));
        return ergebnis;
    }),

    // Ersparnis-Archiv für die Übersicht (siehe ersparnis.js).
    ersparnisArchiv: () => holeArchiv(),

    updateAbo: (aktualisiertesAbo) => mitAenderung(() => speicher.aendere((abos) => {
        if (!abos.some((abo) => abo.id === aktualisiertesAbo.id)) throw new Error('Abo nicht gefunden');
        return abos.map((abo) => (abo.id === aktualisiertesAbo.id ? aktualisiertesAbo : abo));
    })),

    // "Sicherung erstellen": Datei über das Teilen-Menü.
    // iPhone: zählt, wenn das System kein Abbrechen meldet.
    // Android: Das Teilen-Menü meldet nur, dass eine App gewählt wurde, nicht ob gespeichert
    // wurde. Dann { frage: true }: Die Oberfläche fragt, erst ein "Ja" zählt (siehe sicherungsfrage.js).
    exportAbos: async () => {
        const { dateiname } = await schreibeSicherungsdatei();
        return teileSicherung(dateiname, t('teilen.export'));
    },

    // "Per E-Mail sichern" (ab 2.2.0): dieselbe Sicherungsdatei als Anhang an das
    // Mailprogramm, Betreff und Text erklären das Wiederherstellen. Rückgabe:
    //   { ergebnis: 'uebergeben' }      an das Mailprogramm übergeben (zählt als Sicherung)
    //   { ergebnis: 'entwurf' }         nur als Entwurf gespeichert (iPhone), zählt nicht
    //   { ergebnis: 'abgebrochen' }     zählt nicht
    //   { ergebnis: 'keinMailprogramm', dateiname }  -> Teilen-Menü anbieten (teileSicherungsMail)
    // Die App verschickt nichts selbst.
    //   { ergebnis: 'auswahl', dateiname, ziele }  (Android) -> eigenes Auswahlfenster, dann oeffneMailZiel
    sicherePerMail: async () => {
        const { dateiname, anzahl } = await schreibeSicherungsdatei();
        if (!Capacitor.isNativePlatform()) return { ergebnis: 'keinMailprogramm', dateiname };
        if (istAndroid()) {
            const antwort = await MailSicherung.ziele();
            return { ergebnis: 'auswahl', dateiname, ziele: Array.isArray(antwort?.ziele) ? antwort.ziele : [] };
        }
        const datum = formatiereDatumISO(new Date());
        let antwort;
        try {
            antwort = await MailSicherung.sende({
                dateiname,
                betreff: t('mail.betreff', { datum: formatiereDatumAnzeige(datum) }),
                text: t('mail.text', { anzahl: tAnzahl('anzahl.abos', anzahl), datum: formatiereDatumAnzeige(datum) }),
                auswahlTitel: t('mail.auswahl')
            });
        } catch (error) {
            if (error?.code === 'KEIN_MAILPROGRAMM') return { ergebnis: 'keinMailprogramm', dateiname };
            throw error;
        }
        const ergebnis = antwort?.ergebnis === 'gesendet' || antwort?.ergebnis === 'uebergeben' ? 'uebergeben'
            : antwort?.ergebnis === 'entwurf' ? 'entwurf' : 'abgebrochen';
        if (ergebnis === 'uebergeben') aendereStand((stand) => merkeSicherung(stand, Date.now(), 'mail'));
        return { ergebnis };
    },

    // Android: die im Auswahlfenster gewählte Mail-App öffnen (genaue Activity), mit Anhang,
    // Betreff und Text. Vorher wird die Frage "Hast du die Mail abgeschickt?" gemerkt, damit
    // sie auch nach einem Neustart kommt. Rückgabe:
    //   { ergebnis: 'zurueck' }         Nutzer ist zurück -> Oberfläche stellt die Frage
    //   { ergebnis: 'nichtOeffenbar' }  App ließ sich nicht öffnen, nichts gemerkt
    oeffneMailZiel: async (ziel, dateiname) => {
        const datum = formatiereDatumAnzeige(formatiereDatumISO(new Date()));
        const abos = await ladeFuerAusgabe();
        setzeFrage('mail');
        try {
            await MailSicherung.oeffne({
                paket: ziel.paket,
                activity: ziel.activity,
                dateiname,
                betreff: t('mail.betreff', { datum }),
                text: t('mail.text', { anzahl: tAnzahl('anzahl.abos', abos.length), datum })
            });
        } catch (error) {
            loescheFrage();
            if (error?.code === 'NICHT_OEFFENBAR') return { ergebnis: 'nichtOeffenbar' };
            throw error;
        }
        return { ergebnis: 'zurueck' };
    },

    // "Andere App" bzw. kein Mailprogramm: dieselbe Datei über das normale Teilen-Menü
    // (alle Apps), mit Betreff und Text. Zählen wie bei "Sicherung erstellen".
    teileSicherungsMail: async (dateiname) => {
        const datum = formatiereDatumAnzeige(formatiereDatumISO(new Date()));
        const abos = await ladeFuerAusgabe();
        return teileSicherung(dateiname, t('mail.betreff', { datum }),
            t('mail.text', { anzahl: tAnzahl('anzahl.abos', abos.length), datum }));
    },

    // Offene Frage "Abgeschickt / gespeichert?" (Android): nimm() liefert sie und entfernt sie
    // (höchstens einmal), vermerke(frage) zählt sie nach einem "Ja" als Sicherung.
    sicherungsfrage: {
        offen: () => schaueFrage() !== null,
        nimm: () => nimmFrage(),
        vermerke: (frage) => aendereStand((stand) => vermerkeAntwort(stand, frage))
    },

    // Sicherungsstand für die Oberfläche (siehe sicherungsstand.js).
    sicherung: {
        letzte: () => letzteSicherungInfo(holeStand(), Date.now()),
        // Beim Start: Beginn ergänzen, dann prüfen, ob eine Erinnerung fällig ist.
        erinnerung: (abos) => {
            aendereStand((stand) => ergaenzeErstenEintrag(stand, abos, Date.now()));
            return ermittleErinnerung(holeStand(), abos.length, Date.now());
        },
        spaeter: () => aendereStand((stand) => merkeSpaeter(stand, Date.now()))
    },

    // "Sicherung wiederherstellen": ersetzt den kompletten Bestand. Die
    // Prüfung der Datei (sicherung.js) ist vorher bereits erfolgt. Als
    // zusätzliches Sicherheitsnetz wird der bisherige Bestand vorher in
    // einer eigenen Datei im App-Datenverzeichnis abgelegt (überschreibt nur
    // die vorherige dieser Art, wird nirgendwohin übertragen).
    // ersparnis: gelöschte Kündigungen aus der Sicherung (ab 2.2.0), werden mit den
    // vorhandenen zusammengeführt (jede id nur einmal, siehe ersparnis.js).
    ersetzeAlleAbos: async (neueAbos, ersparnis = []) => {
        await pro.sichereStand();
        const ergebnis = await speicher.ersetze(neueAbos, (bisherige) => {
            // Wie bei saveAbo: letzte Sicherung der Gratis-Grenze, noch ist nichts ersetzt.
            if (!darfWiederherstellen(window.api.plattform(), pro.info().pro, neueAbos.length, bisherige.length)) throw new Error('Grenze der kostenlosen Version');
            return dateien.schreibe('abos-vor-wiederherstellung.json', JSON.stringify(bisherige, null, 2));
        });
        aendereStand((stand) => merkeWiederherstellung(stand, Date.now()));
        if (ersparnis.length > 0) schreibeArchiv(fuehreArchiveZusammen(holeArchiv(), ersparnis));
        return ergebnis;
    },

    // Bitte um Bewertung (ab 2.2.0): fragt Apples Fenster an, wenn die Regeln in
    // bewertung.js es erlauben. Rückgabe: true, wenn angefragt wurde.
    bewertung: {
        anfragen: async (abos) => {
            const jetzt = Date.now();
            const plattform = Capacitor.isNativePlatform() ? Capacitor.getPlatform() : 'web';
            const darf = darfBewertungAnfragen({
                plattform,
                anzahl: abos.length,
                ersterEintrag: ersterEintragZeit(abos, holeStand().ersterEintrag, jetzt),
                letzteAnfrage: holeBewertungsStand().letzteAnfrage,
                jetzt
            });
            if (!darf) return false;
            // Zuerst merken: Auch wenn Apple das Fenster nicht zeigt, erst in 120 Tagen wieder.
            try {
                lokal.schreibe(BEWERTUNG_KEY, JSON.stringify({ letzteAnfrage: jetzt }));
            } catch (error) {
                return false;
            }
            await Bewertung.anfragen();
            return true;
        }
    },

    // "App weiterempfehlen" (ab 2.2.0): normales Teilen-Menü mit Text und Adresse.
    // Abbrechen ist kein Fehler.
    weiterempfehlen: async () => {
        const inhalt = { title: t('empfehlen.titel'), text: t('empfehlen.text'), url: WEBSEITE };
        try {
            if (Capacitor.isNativePlatform()) {
                await Share.share({ ...inhalt, dialogTitle: t('empfehlen.titel') });
            } else if (navigator.share) {
                await navigator.share(inhalt);
            } else {
                return { erfolgreich: false, nichtVerfuegbar: true };
            }
            return { erfolgreich: true };
        } catch (error) {
            if (/cancel|abort/i.test(`${error?.name || ''} ${error?.message || ''}`)) return { erfolgreich: false, abgebrochen: true };
            throw error;
        }
    },

    // "App bewerten" (ab 2.2.0): öffnet die Seite der App im Store. { geoeffnet: false },
    // wenn das nicht geht (auch im Browser); dann zeigt die App eine kurze Meldung.
    bewerten: async () => {
        if (!Capacitor.isNativePlatform()) return { geoeffnet: false };
        try {
            const antwort = await StoreSeite.oeffnen();
            return { geoeffnet: antwort?.geoeffnet === true };
        } catch (error) {
            console.warn('Store-Seite konnte nicht geöffnet werden:', error);
            return { geoeffnet: false };
        }
    },

    // "Übersicht als PDF": bytes ist die lokal erzeugte PDF-Datei (Uint8Array).
    // Binärdaten erwartet Capacitor Filesystem als Base64 (ohne encoding).
    loadAbosFuerPdf: () => ladeFuerAusgabe(),

    exportPdf: async (bytes, dateiname, titel = t('teilen.pdf')) => {
        let binaer = '';
        const BLOCK = 0x8000;
        for (let i = 0; i < bytes.length; i += BLOCK) {
            binaer += String.fromCharCode.apply(null, bytes.subarray(i, i + BLOCK));
        }
        await Filesystem.writeFile({ path: dateiname, directory: Directory.Cache, data: btoa(binaer) });
        return teileDatei(dateiname, titel);
    },

    // "Per Foto einlesen": bildBase64 = verkleinertes JPEG (nur im Speicher),
    // sprachen = z.B. ['de', 'en', 'es', 'fr', 'pt'] (App-Sprache zuerst).
    // Rückgabe: erkannte Textzeilen. Im Browser gibt es keine Texterkennung.
    erkenneText: async (bildBase64, sprachen) => {
        if (!Capacitor.isNativePlatform()) {
            const fehler = new Error('Texterkennung nur in der App');
            fehler.code = 'NICHT_VERFUEGBAR';
            throw fehler;
        }
        const ergebnis = await TextErkennung.erkenne({ bild: bildBase64, sprachen });
        return Array.isArray(ergebnis.zeilen) ? ergebnis.zeilen : [];
    },

    // Zwischendateien der Kamera löschen (z.B. wenn das Bild nicht lesbar war).
    raeumeFotoAuf: async () => {
        if (Capacitor.isNativePlatform()) await TextErkennung.aufraeumen();
    },

    // Mobiles Gegenstück zu app.getLocale()/app.getLocaleCountryCode() im
    // Electron-Main-Prozess: navigator.language liefert im WebView die
    // Geräte-/System-Spracheinstellung (z.B. "de-DE").
    getLocaleConfig: async () => {
        const locale = navigator.language || 'de-DE';
        const [sprachCode] = locale.split('-');
        const waehrung = waehrungFuerLand(geraeteRegion());
        return { sprache: sprachCode || 'de', waehrung, daten: {} };
    }
};
