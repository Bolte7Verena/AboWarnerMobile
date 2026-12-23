# Bericht Version 2.2.0 – Auftrag 1 (23.12.2026)

Zweig: `update-2.2.0`, angelegt vom Stand `update-2.1.0` (ffe6283). `update-2.1.0` und `master` sind nicht verändert.
Keine Versionsnummer geändert, kein Store-Paket gebaut, nichts hochgeladen, nichts eingereicht.
Alle Texte in Deutsch, Englisch, Spanisch, Französisch und Portugiesisch.

---

## 1. Was gebaut wurde

### 1.1 Hilfe neu geordnet

- **Hilfe-Knopf oben rechts** zeigt jetzt ein Fragezeichen und das Wort: „Hilfe“ / „Help“ / „Ayuda“ / „Aide“ / „Ajuda“.
  Bei 320 px Breite bleibt er in allen 5 Sprachen einzeilig. Der App-Name „Abo-Warner Pro“ wird dabei nicht gekürzt.
  Das Vorleseprogramm liest den sichtbaren Text vor; eine abweichende unsichtbare Beschriftung gibt es nicht mehr.
- **Hilfe als Liste von Fragen.** Antippen öffnet die Antwort. Die Antwort hat höchstens 4 kurze Schritte in einfacher Sprache.
  Beim Öffnen der Hilfe sind alle Fragen zu.
  Reihenfolge:
  1. Ich habe ein neues Handy, was nun?
  2. Meine Daten sind weg, was nun?
  3. Wie sichere ich meine Daten?
  4. Was kann ich alles eintragen?
  5. Wie trage ich etwas ein?
  6. Wie kündige ich?
  7. Wann erinnert mich die App?
  8. Kostenlos oder Pro?
  9. bis 11. Die bisherigen weiteren Inhalte, eingeordnet: Kündigungsfrist, Farben der Karten, Währung.
- **Alle bisherigen Inhalte sind erhalten.** Der Satz „Am letzten Tag…“ steht jetzt unter „Wann erinnert mich die App?“ statt doppelt. Unter „Kostenlos oder Pro?“ steht als letzter Punkt der Hinweis für Bestandskäufer mit kontakt@appvektor.com.
- **Bedienung:** Die Fragen sind echte Aufklapp-Elemente (`details`/`summary`). Das Vorleseprogramm sagt deshalb „eingeklappt/ausgeklappt“ an. Sie lassen sich mit der Tastatur öffnen und haben einen sichtbaren Fokusrahmen. Jede Frage ist mindestens 44 px hoch.

### 1.2 Erster Start / leere Liste

- Ist noch nichts eingetragen, zeigt die Liste eine Karte statt nur „Keine Abos“:
  - Überschrift „Was kostet dich regelmäßig Geld?“
  - Text: „Trag hier alles ein, was regelmäßig abgebucht wird, nicht nur Streaming-Abos.“
  - Beispiele als Schildchen: Miete, Strom, Handy, Versicherung, Fitnessstudio, Streaming. Keine echten Marken, auch nicht in den anderen 4 Sprachen.
  - „Kein Bankzugang, kein Internet: Alles bleibt auf deinem Handy.“
  - Knopf „Ersten Eintrag anlegen“: Er öffnet nur das normale Formular „Neues Abo“.
- Die Karte legt keine Beispieldaten an. Deshalb zählt nichts auf die 3 kostenlosen Einträge.
- Bei einer Suche oder einem Filter ohne Treffer erscheint weiter der bisherige kurze Text.

### 1.3 Per E-Mail sichern

- **Neuer Knopf „Per E-Mail sichern“** steht als erster Knopf in „Daten sichern“.
  - Die App erstellt dieselbe Sicherungsdatei wie bei „Sicherung erstellen“: `abo-warner-export-JJJJ-MM-TT.json`, gleiches Format.
  - Diese Datei übergibt sie als Anhang an das Mailprogramm.
  - Betreff ist vorausgefüllt, z. B. „Abo-Warner Pro: Sicherung vom 23.12.2026“.
  - Der Text ist vorausgefüllt mit der Anzahl der Einträge, dem Datum und 3 Schritten zum Wiederherstellen: Datei aus der Mail herunterladen, „Sicherung wiederherstellen“ antippen, Datei auswählen.
  - Der Text warnt, dass die Abos auf dem Handy dabei ersetzt werden.
  - Der Text weist darauf hin, dass die Datei Vertragsdaten enthält.
- **Die App verschickt nichts selbst.** Sie öffnet nur das Mailprogramm; abschicken muss man selbst.
  - Android: Die App öffnet das Mailprogramm über das System (Intent). Bei mehreren Mail-Apps erscheint eine Auswahl.
  - iPhone: Es öffnet sich das Mail-Fenster des Systems (MFMailComposeViewController).
- **Keine neue Berechtigung.**
  - Android: Die Internet-Berechtigung bleibt ausdrücklich entfernt.
  - Neu ist nur ein `<queries>`-Eintrag für „mailto“. Er ist keine Berechtigung. Android 11 und neuer braucht ihn, damit die App sehen darf, ob eine Mail-App installiert ist.
  - Der Test prüft: Die einzige Berechtigungszeile im Manifest ist das Entfernen von INTERNET.
  - iPhone: keine neue Berechtigung, kein Eintrag in Info.plist.
- **Kein Mailprogramm vorhanden:**
  - Die App zeigt „Kein Mailprogramm gefunden“ mit einer kurzen Erklärung.
  - Der Knopf „Teilen-Menü öffnen“ öffnet das normale Teilen-Menü mit derselben Datei, demselben Betreff und demselben Text.
- **Hinweis unter den Knöpfen:** „Per E-Mail: Die Datei enthält deine Vertragsdaten und liegt danach in deinem Postfach. Die App verschickt nichts selbst.“
- **Zeile „Letzte Sicherung“** unter den Knöpfen, für beide Wege:
  - Mögliche Anzeigen: „Noch keine Sicherung auf diesem Gerät.“, „Letzte Sicherung: heute / gestern / vor X Tagen“.
  - Dahinter steht „(per E-Mail)“ oder „(als Datei)“.
  - Gezählt wird in Kalendertagen nach Ortszeit.
- **Was als Sicherung zählt:**
  - Mail-Fenster abgebrochen: zählt nicht.
  - iPhone, als Entwurf gespeichert: zählt nicht. Die App meldet das.
  - Fehler: zählt nicht.
  - Teilen-Menü abgebrochen: zählt nicht.
  - iPhone, „Gesendet“ gemeldet: zählt.
  - Android, Übergabe an die Mail-App: zählt. Android meldet nicht zuverlässig, ob die Mail abgeschickt wurde. Deshalb zählt die App, sobald eine Mail-App geöffnet wurde. Wer die App-Auswahl ohne Wahl schließt, bekommt nichts gezählt.
  - Die Meldung lautet nur „Sicherung an dein Mailprogramm übergeben…“ und behauptet nie, die Mail sei verschickt.
- **Erinnerung beim Start:**
  - Ist die letzte Sicherung 60 Tage oder älter und wurde seitdem etwas geändert, erscheint unten „Deine letzte Sicherung ist X Tage alt“. Sie hat die Knöpfe „Später“ und „Per E-Mail sichern“.
  - „Später“ schweigt 14 Tage lang.
  - Nie gesichert: 60 Tage nach dem ersten Eintrag erscheint „Deine Abos sind noch nicht gesichert“ mit eigenem Text.
  - Bei Altdaten ohne gespeichertes Datum des ersten Eintrags nimmt die App das älteste Erstelldatum aus den Einträgen.
  - Ohne Einträge erscheint keine Erinnerung.
  - Nach einem Wiederherstellen beginnt die Zählung neu.
  - Die Erinnerung erscheint nie gleichzeitig mit dem Fristen-Hinweis. Fristen gehen vor, ebenso der Danke-Dialog für Bestandskäufer und offene Fenster.
- **Wiederherstellen aus der Mail-Datei:**
  - Die Dateiauswahl ist nicht mehr auf „.json“ beschränkt.
    - Android: ganz ohne Filter.
    - iPhone: JSON, Text und „unbekannter Typ“, aber keine Fotos, damit die Dateien-App erscheint.
  - Ob es eine Sicherung ist, prüft der Inhalt.
  - Gelesen werden: UTF-8 mit und ohne BOM, UTF-16 (beide Byte-Reihenfolgen, mit und ohne BOM), Windows-1252 als Rückfall und Windows-Zeilenenden.
  - Damit ist auch eine Datei lesbar, die ein Mailprogramm z. B. in `ATT00001 abo-warner-export.json.txt` umbenannt hat.
- **Alte Sicherungen** (2.0.1-Format, Format mit `abos`, volle Sicherung) sind weiter lesbar. Das ist im Test geprüft.

### 1.4 Datenschutz in der App

- Die Datenschutzerklärung in der App ist in allen 5 Sprachen um den Absatz „Sichern (freiwillig)“ ergänzt:
  - Die App übergibt die Datei nur an das gewählte Mailprogramm oder Teilen-Menü und verschickt nichts selbst.
  - Danach liegt die Datei im Postfach. Dafür gilt der Datenschutz des Mail-Anbieters.
  - Auf dem Gerät merkt sich die App nur Datum und Weg der letzten Sicherung sowie die Erinnerungsdaten.
- Abschnitt 5 (Speicherdauer) nennt jetzt, dass Mails mit Sicherung im Postfach bleiben, bis man sie selbst löscht.

### 1.5 Bei der Prüfung gefunden und sofort behoben

- **Spanisch, 320 px:** Mit „Ayuda“ wurde der App-Name gekürzt („Abo-Warner P…“). Unter 360 px sind jetzt die Abstände im Kopf kleiner. Danach geprüft: in allen 5 Sprachen bei 320 px vollständig.
- **Große Schrift (200 %) bei 320 px:** Mehrere Stellen ragten über den Rand oder wurden sehr eng:
  - die Knöpfe „Neues Abo“, „Sicherung wiederherstellen“ und „Übersicht als PDF“,
  - die Links in der Fußzeile,
  - fett gesetzte Wörter in der Hilfe,
  - das App-Symbol im Kopf (wurde gestaucht).

  Behoben: Knöpfe und Fußzeile brechen um. Die Abstände in Fenstern und Hilfe haben eine Obergrenze nach Bildschirmbreite; bei normaler Schrift bleibt alles wie vorher. Das Symbol wird nicht mehr gestaucht.
- **Altes Hilfe-Prüfmuster:** Ein bestehender Test hätte nach dem Umbau nichts mehr geprüft, weil die Überschrift „Kostenlos oder Pro?“ nicht mehr als `<h3>` existiert. Er sucht jetzt die passende Frage.

---

## 2. Was geprüft wurde

- **Alle Tests: 444 von 444 bestanden** (`npm test`). Neu ist `tests/version-220.test.js` mit 28 Tests. Er prüft:
  - Erinnerungsregeln: 59/60 Tage, nie gesichert, „Später“ 14 Tage, Zurücksetzen nach Wiederherstellen.
  - Zeitumstellung, Jahreswechsel und 29.02.
  - Datum des ersten Eintrags aus alten IDs.
  - Alle Textkodierungen und Zeilenenden.
  - Alte Sicherungsformate.
  - Neue Texte in 5 Sprachen mit Platzhaltern; geschützte Leerzeichen im Französischen.
  - Reihenfolge der Hilfe, höchstens 4 Schritte, Bestandskäufer-Hinweis.
  - Beispiele ohne echte Marken; die leere Liste legt nichts an.
  - Datenschutz.
  - Android-Berechtigungen; Einbindung des iPhone-Plugins; was als Sicherung zählt; Fristen gehen vor.
- **Browserprüfung: 389 von 389 Prüfungen bestanden** (`tools/pruefen-220.mjs`, Chrome ohne Fenster, Android- und iPhone-Plugins nachgebildet).
  - Jede Ansicht in 5 Sprachen bei 320, 360 und 390 px, jeweils mit Prüfung auf Überlauf und abgeschnittenen Text:
    - leere Liste,
    - Kopf mit Hilfe-Knopf,
    - „Daten sichern“,
    - Hilfe zu und ganz offen,
    - Meldung „Kein Mailprogramm“,
    - Erinnerung,
    - Liste mit Einträgen.
  - Hilfe mit der Tastatur geöffnet (Enter auf der ersten Frage).
  - Abläufe auf Android und iPhone:
    - Mail abgebrochen, Entwurf, Fehler, übergeben/gesendet,
    - Teilen-Menü abgebrochen und erfolgreich,
    - „Sicherung erstellen“ abgebrochen, Fehler und erfolgreich,
    - Löschen zählt als Änderung.
  - Wiederherstellen einer umbenannten UTF-16-Datei `.json.txt` mit Windows-Zeilenenden und Umlaut.
  - Erinnerungen: Fristen gehen vor; nie gesichert nach 61 Tagen ja, nach 59 Tagen nein; der Knopf in der Erinnerung sichert per Mail.
  - Große Schrift 200 % bei 320 px in 5 Sprachen.
- **Alle Bildschirmbilder angesehen** (Übersichtstafeln je Ansicht, 5 Sprachen × 3 Breiten). Gefundene Fehler stehen unter 1.5.
- **Android:** `MailSicherungPlugin.java` kompiliert (`gradle compileDebugJavaWithJavac`).
- **Sonderfälle:** Zeitumstellung, Jahreswechsel, 29.02., Datum in der Zukunft, kaputte gespeicherte Werte, sehr alte und ungültige IDs, 0 Einträge und lange französische und portugiesische Texte.

## 3. Nicht geprüft / nur auf einem echten Handy prüfbar

- **iPhone-Plugin `MailSicherungPlugin.swift` ist nicht kompiliert.** Auf diesem Rechner gibt es kein Xcode. Das muss der nächste Codemagic-Build zeigen.
- **Echte Mail-Apps:**
  - Android: Gmail, Samsung E-Mail, Outlook und andere.
  - iPhone: Apple Mail.
  - Zu prüfen: Kommt der Anhang an, mit richtigem Namen? Stehen Betreff und Text drin? Erscheint bei mehreren Mail-Apps die Auswahl?
- **Erkennung „abgebrochen“ auf Android.** Sie stützt sich darauf, ob die App beim Öffnen der Mail-App in den Hintergrund ging, weil Android kein verlässliches Ergebnis meldet. Wie sie sich mit echten Mail-Apps verhält, ist nicht geprüft.
  Bekannte Grenze: Wer die Mail-App öffnet und dort erst später abbricht, bekommt die Sicherung trotzdem gezählt.
- **iPhone ohne eingerichtetes Mail-Konto:** Erscheint die Meldung „Kein Mailprogramm“ mit dem Teilen-Menü?
- **Wiederherstellen aus einer echten Mail.** Anhang in Gmail bzw. Apple Mail herunterladen, dann in der App „Sicherung wiederherstellen“: Ist die Datei in der Auswahl sichtbar und auswählbar? Das betrifft vor allem den Ordner „Downloads“ auf Android und die Dateien-App auf dem iPhone.
- **TalkBack und VoiceOver:** Ansage der Hilfe-Fragen („eingeklappt/ausgeklappt“), des Hilfe-Knopfs und der Erinnerung. Im Browser sind nur der Aufbau und die Bedienung mit der Tastatur geprüft.
- **Große Systemschrift:**
  - Android: Laut Android-Dokumentation folgt das WebView der Schriftgröße des Systems. Auf dem Handy ist das nicht geprüft.
  - iPhone: Ob die App der Textgröße des Systems folgt, ist nicht geprüft. Nach meinem Kenntnisstand tut das WebView es ohne Zusatzcode nicht (Ursache unklar, bitte auf dem iPhone ansehen).
  - Bei 200 % kürzt der Kopf den App-Namen. Der Hilfe-Knopf bleibt sichtbar und bedienbar.
- **Bildschirmbilder** sind aus Chrome auf Windows. Die Schriftdarstellung auf echten Handys kann leicht abweichen.

## 4. Was auf den Webseiten geändert werden müsste (nicht verändert)

**abo-warner-pro.com** (G:\minimalist-landing-gen-main, `src/lib/i18n/legal-texts.ts`, alle 5 Sprachen):

- **Datenschutz, Absatz zum Teilen** („Wenn du eine Sicherung, eine Übersicht als PDF … teilst …“, DE Zeile 157), ab Version 2.2.0 ergänzen:
  - „Per E-Mail sichern“ übergibt die Sicherungsdatei mit vorausgefülltem Betreff und Text an das Mailprogramm, das du auswählst.
  - Die App verschickt nichts selbst.
  - Nach dem Absenden liegt die Datei mit deinen Vertragsdaten in deinem Postfach. Dafür gelten die Datenschutzhinweise deines Mail-Anbieters.
- **Datenschutz, gespeicherte Daten:** Die App merkt sich auf dem Gerät Datum und Weg (Datei oder E-Mail) der letzten Sicherung, das Datum der letzten Änderung und des ersten Eintrags sowie „Später“ für die Erinnerung. Diese Daten werden nicht übertragen.
- **Datenschutz, Speicherdauer** (DE Zeile 169): Mails mit Sicherung bleiben im Postfach, bis du sie löschst.

**abo-warner-pro.com, Funktionsseite und Fragen** (`src/lib/i18n/resources.ts`, 5 Sprachen):

- Die Funktion „Sicherung und PDF“ (DE Zeile 111–112) und die Aufzählung (DE Zeile 134) um „Per E-Mail sichern“ ergänzen. Ebenso die Erinnerung an eine alte Sicherung.
- Gegebenenfalls in der Frage zum Datenschutz (DE Zeile 166) einen Satz ergänzen: Die Sicherung per E-Mail ist freiwillig und geht über dein eigenes Mailprogramm.

**appvektor.com:**

- Kein Pflicht-Änderungsbedarf gefunden. Der Produkttext nennt die Sicherung nicht.
- Optional: in einem Satz „Sicherung per E-Mail“ erwähnen.

**Store-Texte** (nicht Teil dieses Auftrags, nur zur Erinnerung für Auftrag 2):

- „Neu in dieser Version“ für 2.2.0 schreiben: neue Hilfe, Sicherung per E-Mail, Erinnerung.
- In den Datenschutzangaben bei Apple und Google ändert sich nichts. Die App erhebt und überträgt weiter keine Daten.

## 5. Dateien

- Neu:
  - `src/sicherungsstand.js` (Regeln für den Sicherungsstand)
  - `src/sicherungserinnerung.js` (Erinnerung beim Start)
  - `android/app/src/main/java/com/abowarner/pro/MailSicherungPlugin.java`
  - `ios/App/App/MailSicherungPlugin.swift`
  - `tests/version-220.test.js`
  - `tools/pruefen-220.mjs`
- Geändert:
  - `src/api.js`, `src/app.js`, `src/index.js`, `src/index.html`, `src/style.css`, `src/hilfe.js`, `src/sicherung.js`, `src/faelligkeitshinweis.js`
  - `src/i18n/*.js` (5 Sprachen)
  - `android/app/src/main/AndroidManifest.xml` (nur `<queries>`), `MainActivity.java`
  - `ios/App/App/SceneDelegate.swift`, `ios/App/App.xcodeproj/project.pbxproj`
  - 4 bestehende Tests (an die neue Hilfe angepasst)

---

## Nachtrag (23.12.2026, nach Prüfbericht 2.2.0 Runde 1)

Der Text oben bleibt unverändert. Drei Angaben stimmen nicht mit dem Prüfstand überein:

- **Große Schrift (Abschnitte 1.5 und 2):** Geprüft wurde nur bei 320 px. Die Messung verglich mit `innerWidth`. Chrome macht die Seite bei der Handy-Nachbildung aber breiter, sobald Inhalt übersteht. Dadurch fand die Messung nie etwas, das über den Rand ragte. Tatsächlich überdeckte das Logo den Sprach-Knopf, die Kacheln oben ragten über den Rand, und Datums- und Auswahlfelder waren abgeschnitten (Prüfbericht Runde 1, Funde 1, 2, 4 und 12).
- **„Bei 200 % kürzt der Kopf den App-Namen“ (Abschnitt 3):** Das war nicht alles: Das Logo überdeckte den Sprach-Knopf (Fund 1).
- **„0 Einträge“ geprüft (Abschnitt 2, Sonderfälle):** Trotzdem blieb unentdeckt, dass „Per E-Mail sichern“ und „Sicherung erstellen“ bei 0 Einträgen eine Sicherung melden, die sich nicht wiederherstellen lässt (Fund 8).
- **Erkennung „abgebrochen“ auf Android (Abschnitt 3):** Nicht genannt war, dass schon die Home-Taste oder das Ausschalten des Bildschirms bei offener Mail-App-Auswahl als Sicherung zählte (Fund 9).

Was behoben wurde und wie es geprüft ist, steht in `BERICHT-2.2.0-FIX1.md`.
