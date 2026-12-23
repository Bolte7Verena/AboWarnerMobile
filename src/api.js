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
import { erzeugeProVerwaltung } from './pro.js';
import { SICHERUNGSSTAND_KEY, leseStand, schreibeStand, ergaenzeErstenEintrag, merkeAenderung, merkeSicherung, merkeWiederherstellung, merkeSpaeter, letzteSicherungInfo, ermittleErinnerung } from './sicherungsstand.js';
import { formatiereDatumISO } from './calculator.js';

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
// Anhang an ein Mailprogramm. iOS: ios/App/App/MailSicherungPlugin.swift (MessageUI),
// Android: android/app/src/main/java/com/abowarner/pro/MailSicherungPlugin.java.
// Die App verschickt nichts selbst, keine neue Berechtigung.
const MailSicherung = registerPlugin('MailSicherung');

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
        return leseStand(lokal.lies(SICHERUNGSSTAND_KEY));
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

function sicherungsDateiname() {
    return `abo-warner-export-${formatiereDatumISO(new Date())}.json`;
}

// Schreibt die normale Sicherungsdatei (JSON-Liste der Abos, Format unverändert seit
// 2.0.1) in den Cache-Ordner. Rückgabe: { dateiname, anzahl }.
async function schreibeSicherungsdatei() {
    const abos = await ladeFuerAusgabe();
    const dateiname = sicherungsDateiname();
    await Filesystem.writeFile({
        path: dateiname,
        directory: Directory.Cache,
        data: JSON.stringify(abos, null, 2),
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
    saveAbo: (neuesAbo) => mitAenderung(() => speicher.aendere((abos) => [...abos, neuesAbo])),

    deleteAbo: (id) => mitAenderung(() => speicher.aendere((abos) => abos.filter((abo) => abo.id !== id))),

    updateAbo: (aktualisiertesAbo) => mitAenderung(() => speicher.aendere((abos) => {
        if (!abos.some((abo) => abo.id === aktualisiertesAbo.id)) throw new Error('Abo nicht gefunden');
        return abos.map((abo) => (abo.id === aktualisiertesAbo.id ? aktualisiertesAbo : abo));
    })),

    // "Sicherung erstellen": Datei über das Teilen-Menü. Zählt als Sicherung nur, wenn
    // das Handy kein Abbrechen meldet.
    exportAbos: async () => {
        const { dateiname } = await schreibeSicherungsdatei();
        const ergebnis = await teileDatei(dateiname, t('teilen.export'));
        if (ergebnis.erfolgreich) aendereStand((stand) => merkeSicherung(stand, Date.now(), 'datei'));
        return ergebnis;
    },

    // "Per E-Mail sichern" (ab 2.2.0): dieselbe Sicherungsdatei als Anhang an das
    // Mailprogramm, Betreff und Text erklären das Wiederherstellen. Rückgabe:
    //   { ergebnis: 'uebergeben' }      an das Mailprogramm übergeben (zählt als Sicherung)
    //   { ergebnis: 'entwurf' }         nur als Entwurf gespeichert (iPhone), zählt nicht
    //   { ergebnis: 'abgebrochen' }     zählt nicht
    //   { ergebnis: 'keinMailprogramm', dateiname }  -> Teilen-Menü anbieten (teileSicherungsMail)
    // Die App verschickt nichts selbst.
    sicherePerMail: async () => {
        const { dateiname, anzahl } = await schreibeSicherungsdatei();
        if (!Capacitor.isNativePlatform()) return { ergebnis: 'keinMailprogramm', dateiname };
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

    // Kein Mailprogramm: dieselbe Datei über das normale Teilen-Menü, mit Betreff und Text.
    teileSicherungsMail: async (dateiname) => {
        const datum = formatiereDatumAnzeige(formatiereDatumISO(new Date()));
        const abos = await ladeFuerAusgabe();
        const ergebnis = await teileDatei(dateiname, t('mail.betreff', { datum }),
            t('mail.text', { anzahl: tAnzahl('anzahl.abos', abos.length), datum }));
        if (ergebnis.erfolgreich) aendereStand((stand) => merkeSicherung(stand, Date.now(), 'datei'));
        return ergebnis;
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
    ersetzeAlleAbos: async (neueAbos) => {
        const ergebnis = await speicher.ersetze(neueAbos, (bisherige) =>
            dateien.schreibe('abos-vor-wiederherstellung.json', JSON.stringify(bisherige, null, 2)));
        aendereStand((stand) => merkeWiederherstellung(stand, Date.now()));
        return ergebnis;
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
