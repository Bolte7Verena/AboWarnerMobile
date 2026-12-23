# Bericht 2.2.0, Auftrag 2

Stand 23.12.2026, Zweig `update-2.2.0`. Keine Versionsnummer geändert, kein Store-Paket gebaut, nichts hochgeladen, Codemagic nicht gestartet, keine Webseite veröffentlicht, nichts nach master, main oder update-2.1.0 gemergt, kein Force-Push.

## 1. Gebaut

| Punkt | Inhalt | Commit |
|---|---|---|
| Stichtag | Android 26.12.2026 einschließlich (Grenze 27.12.2026 12:00 UTC), iPhone bleibt 10.01.2027; gespeicherter Bestand bleibt; PLAN-KOSTENLOS, Kommentare nachgezogen (alte Berichte unverändert) | 6aadfd2 |
| Bestätigung da? | Datum beim Markieren als gekündigt; nach 14 Tagen Nachfrage beim Start (Ja / Nein / Später) und lokale Mitteilung um 9:00 (nur wenn Mitteilungen erlaubt); Ja = Haken „Bestätigung erhalten“ (jederzeit setz- und entfernbar); Nein = Nachfass-Schreiben (kopieren oder PDF), erneute Frage nach 14 Tagen; Später = 7 Tage; zurückgenommen oder gelöscht = keine Nachfrage; alte Kündigungen ohne Datum: keine Nachfrage, Haken geht | bd1c561 |
| Ersparnis | „Du sparst X im Jahr“ (läuft der Vertrag noch: „ab Vertragsende“, nichts als schon gespart behauptet); Summe in der Übersicht in der Hauptwährung, „ca.“ bei Umrechnung; Rücknahme zieht ab; gelöschte Kündigung bleibt (Archiv ohne Namen); Kosten 0 = nichts; nichts doppelt, auch nach Wiederherstellen | bd1c561 |
| Bewertung | nur iPhone: Apple-Fenster ohne eigenen Text; ≥ 3 Einträge, ≥ 21 Tage nach dem ersten, höchstens alle 120 Tage, nur direkt nach Speichern mit geschlossenem Formular, nie mit anderem Hinweis; Uhr zurückgestellt = keine Anfrage | bd1c561 |
| Weiterempfehlen | dezenter Knopf beim AppVektor-Link; Teilen-Menü mit kurzem Text und https://abo-warner-pro.com; kein Preis, kein „kostenlos“, keine Berechtigung | bd1c561 |
| Start | höchstens ein Hinweis: Danke, Fristen, Bestätigung da?, alte Sicherung | bd1c561 |
| Sicherung | neue Felder und Ersparnis-Archiv; alte Sicherungen (reine Liste) bleiben lesbar | bd1c561 |
| Hilfe, Datenschutz | neue Frage „Was passiert nach dem Kündigen?“; Datenschutz um Kündigungen/Ersparnis, Bewertung, Weiterempfehlen ergänzt; 5 Sprachen | bd1c561 |
| Store-Texte | store-assets/store-texte-2.2.0.md, 5 Sprachen, mit „Neu in dieser Version“ (Google ≤ 500: 346 / 352 / 364 / 403 / 363 Zeichen); kein Preis, kein „kostenlos“, keine Marken; nichts eingetragen | 833384f |
| Webseite | abo-warner-pro.com Datenschutz, 5 Sprachen (siehe Abschnitt 5) | eigenes Repo |

Nebenbei behoben (derselbe Fehlertyp überall gesucht):

- **Danke und Fristen gleichzeitig:** Kam die Store-Antwort während des Aufbaus der Liste, erschienen beide Hinweise zusammen. Behoben in `dankAktiv()`.
- **Große Schrift (200 %, 320 px):** Karten, Formular, Fenster-Knöpfe und Hinweistitel liefen über den Rand. Sie brechen jetzt in allen Ansichten um.

## 2. Geprüft

- `npm test`: **479 von 479** bestanden. Darin enthalten:
  - Stichtag Android 26.12., 28.12. und 05.01. mit gespeichertem Bestand; iPhone 05.01. und 12.01.
  - Zeitumstellung, Jahreswechsel, zurückgestellte Uhr.
  - Zeitzonen Berlin, New York, São Paulo, Auckland, Kiritimati, Pago Pago.
  - Sätze mit Zahlen für 0, 1, 2 und viele.
  - Sicherung und Wiederherstellung, ohne Doppelzählung.
- `tools/pruefen-220b.mjs`: **446 von 446**.
  - Neue Ansichten in 5 Sprachen bei 320, 360 und 390 px, dazu große Schrift.
  - Abläufe für Android und iPhone mit nachgebildeten Plugins.
  - Startreihenfolge der Hinweise; keine Seitenfehler.
- `tools/pruefen-220.mjs` (Auftrag 1) nach den CSS-Änderungen: **389 von 389**.
- Bildtafeln in 5 Sprachen angesehen: Karte mit Haken, Ersparnis-Zeile, Meldung nach dem Kündigen, Nachfrage, Nachfass-Schreiben.

## 3. Nur am echten Handy prüfbar (nicht geprüft)

- iPhone:
  - `BewertungPlugin.swift` ist **nicht kompiliert** (kein Xcode hier). Das passiert erst im nächsten Codemagic-Build.
  - Ob das Bewertungsfenster von Apple erscheint, entscheidet Apple. In TestFlight erscheint es nie.
- Mitteilung „Bestätigung da?“ zur richtigen Zeit, auch nach Neustart des Handys.
- Teilen-Menü „App weiterempfehlen“ auf Android und iPhone.
- Systemschriftgröße, TalkBack und VoiceOver.
- Android ist nicht neu kompiliert, weil sich am Java-Code nichts geändert hat.

## 4. Bewertungs-Bibliothek bei Android: nicht eingebaut

- **Berechtigungen:** Die Bibliothek für In-App-Bewertungen bringt laut ihrem Manifest keine Berechtigung mit.
- **Datenerhebung:** Googles Dokumentation (developer.android.com/guide/playcore/in-app-review, Abschnitt „Data Safety“, Teil „In-app Reviews“) nennt als erhobene Daten „User-entered data (rating and free-text review)“. Diese Daten werden als öffentliche Bewertung im Play Store verwendet. Ob die App dafür etwas angeben muss, überlässt Google ausdrücklich dem Entwickler („you are solely responsible …“).
- **Folge:** „Keine Daten erhoben“ lässt sich damit nicht sicher bestätigen.
- **Ergebnis:** Laut Auftrag habe ich Android nicht eingebaut. Die Regeln in `src/bewertung.js` lassen nur `ios` zu, Android fragt nie.

## 5. Webseite abo-warner-pro.com (G:\minimalist-landing-gen-main)

- **Live-Zweig ist `datenschutz-2.1.0`.** Das steht in BERICHT-FIX-WEB-APP.md; main ist älter. Davon habe ich `datenschutz-2.2.0` angelegt:
  - **b3fcc88:** Datenschutz für App 2.2.0 in 5 Sprachen, sinngleich zur App:
    - Sicherung auch per E-Mail: Die App verschickt nichts selbst, die Datei liegt danach im Postfach.
    - Angaben für die Erinnerung an eine Sicherung.
    - Kündigungen, Bestätigung und Ersparnis, mit Mitteilung nach 14 Tagen und Archiv ohne Namen.
    - Bitte um Bewertung, nur iPhone und iPad; auf Android gibt es sie nicht.
    - App weiterempfehlen.
    - Liste der gespeicherten Angaben und Speicherdauer ergänzt; Stand 23.12.2026.
  - **bd9d409 und 340a00d:** Auf den Rechtsseiten brechen lange Wörter jetzt um, ebenso Kopfzeile und Fußzeilen-Links. Das betrifft auch live: Dort ist „Datenschutzerklärung“ bei 320 px 12 px breiter als der Bildschirm, und mit großer Schrift ragen Links über den Rand.
- In `kostenlos-pro` übernommen (f3d7ced, ohne Konflikte). Beide Zweige sind gepusht.
- Geprüft auf beiden Zweigen:
  - `npx tsc --noEmit` ohne Fehler; `npm run build` läuft.
  - eslint meldet nur Windows-Zeilenenden (␍), die gab es vorher auch schon.
  - 144 von 144 Inhaltsprüfungen: neue Absätze in 5 Sprachen, je 320, 360 und 390 px; FR mit geschützten Leerzeichen.
  - Datenschutz und Impressum in 5 Sprachen bei 320, 360 und 390 px, mit normaler und 200 % Schrift: keine Überbreite.
- Die lokale Arbeitskopie steht wieder auf `datenschutz-2.1.0` (live).
- Veröffentlichen erst, wenn 2.2.0 im Store ist (Entscheidung Jens). Vorgehen wie in BERICHT-DATENSCHUTZ-WEB.md: `npm run build`, dann deployen.

## 6. Unklar

- **Startseite bei 200 % Schrift:** Kopfzeile (Logo, Sprachknopf) und Beispielkarte ragen über den Rand, auch live und auf kostenlos-pro. Nicht geändert, weil das ein Umbau der Startseite wäre. Entscheidung Jens.
- **Funktionstexte und FAQ der Webseite** (`resources.ts`) nennen die neuen Funktionen noch nicht. Der Auftrag nannte nur den Datenschutztext.
- **FR-Schlüsselwörter (2.1.0):** 97 Zeichen, aber 103 Bytes. Apple nennt 100 Bytes als Grenze, App Store Connect hat das Feld am 22.12. trotzdem angenommen. Unverändert übernommen; bitte beim Eintragen auf eine Fehlermeldung achten.
- **Mitteilungen:** Die App fragt wie bisher beim ersten Start nach der Erlaubnis. Für „Bestätigung da?“ kommt keine neue Abfrage dazu. Ist die Erlaubnis nicht erteilt, gibt es nur die Nachfrage in der App.
- **Android-Stichtag:** Wer zwischen 27.12.2026 und der Veröffentlichung von 2.2.0 die alte Version 2.1.0 installiert, behält Pro auch nach dem Update. Jens hat am 23.12.2026 entschieden: in Ordnung.
- **Apple-Grenzen für Store-Texte:** Ein Hilfsprogramm hat die Grenzen am 23.12. nachgelesen. Bei Apple konnte es den Wortlaut nicht bestätigen. Die Texte liegen weit unter allen Grenzen.

## 7. Ergänzung (23.12.2026): „App bewerten“

**Gebaut:**
- Dezenter Knopf „App bewerten“ direkt neben „App weiterempfehlen“, Android und iPhone, 5 Sprachen:
  - de „App bewerten“
  - en „Rate this app“
  - es „Valorar la app“
  - fr „Évaluer l’application“
  - pt „Avaliar o app“
- Er öffnet nur die Seite der App im Store, über ein eigenes kleines Plugin „StoreSeite“:
  - Android (`StoreSeitePlugin.java`): erst `market://details?id=com.abowarner.pro`, ersatzweise `https://play.google.com/store/apps/details?id=com.abowarner.pro`.
  - iPhone (`StoreSeitePlugin.swift`): `https://apps.apple.com/app/id6824655836?action=write-review`.
  - Die Adressen stehen fest im Plugin, auch im Testpaket mit der Endung .test.
- Keine Bibliothek, keine neue Berechtigung (Manifest unverändert), kein Aufploppen, kein eigener Text, keine Bitte um eine gute Bewertung.
- Lässt sich der Store nicht öffnen, kommt eine kurze Meldung, zum Beispiel „Store lässt sich nicht öffnen – … Du findest die App dort auch über die Suche.“
- Das automatische Apple-Fenster bleibt wie gebaut, nur auf dem iPhone. Bei Android bleibt es wie entschieden ohne Bewertungs-Bibliothek.
- Datenschutz: ein Satz in der App und auf der Webseite in 5 Sprachen. Der Knopf öffnet nur die Store-Seite, Apple bzw. Google verarbeiten, was man dort tut, und die App erfährt davon nichts.
  - Webseite: datenschutz-2.2.0 1864aca, übernommen in kostenlos-pro 1709d0d, beide gepusht.
  - Nicht veröffentlicht. Die Arbeitskopie steht wieder auf datenschutz-2.1.0 (live).

**Geprüft:**
- `npm test`: 483 von 483. Neu sind Prüfungen für Texte, Platz des Knopfs, Adressen, fehlende Bibliothek und Berechtigung sowie die Einbindung in Android und iPhone.
  - Ein alter Test verbot jeden Sprachschlüssel mit „bewert“. Er erlaubt jetzt genau die drei Schlüssel des Knopfs; ein eigener Text vor Apples Fenster bleibt verboten.
- `tools/pruefen-220b.mjs`: 522 von 522. Knopf in 5 Sprachen bei 320, 360 und 390 px. Store geht auf: keine Meldung, kein Apple-Fenster. Store geht nicht auf oder Fehler: genau eine Meldung, Layout geprüft. Dazu ein iPhone-Durchgang.
- `tools/pruefen-220.mjs`: 389 von 389.
- Fußzeile mit großer Schrift in 5 Sprachen bei 320, 360 und 390 px: Der Knopf liegt ganz im Bild, die Seite ist nicht breiter als der Bildschirm. Bilder angesehen.
- Webseite: `tsc` ohne Fehler, Build läuft, 159 von 159 Inhaltsprüfungen.
- `StoreSeitePlugin.java` kompiliert (compileReleaseJavaWithJavac).
  - Gradle meldete danach einen Fehler, weil es die alte Datei `android/build/reports/problems/problems-report.html` nicht ersetzen durfte (Datei ist schreibgeschützt). Das betrifft nur diesen Gradle-Bericht, die Klassen sind erzeugt.

**Nicht geprüft (nur am echten Handy):**
- `StoreSeitePlugin.swift` ist nicht kompiliert (kein Xcode hier).
- Ob sich die Play-Store-App bzw. der App Store direkt beim Bewerten öffnet.
- Verhalten auf einem Android-Handy ohne Play Store; dort muss die Webadresse im Browser aufgehen.
- Ob iOS den Ausweichfall je meldet; das ist praktisch nur ohne App Store denkbar.

---

## Nachtrag (23.12.2026, nach Prüfbericht 2.2.0 Runde 1)

Der Text oben bleibt unverändert. Eine Angabe stimmt nicht mit dem Prüfstand überein:

- **„Große Schrift (200 %, 320 px): … Sie brechen jetzt in allen Ansichten um“ (Abschnitt 1) und „dazu große Schrift“ (Abschnitt 2):** Gemessen wurde mit derselben Messung wie in Auftrag 1. Sie verglich mit `innerWidth`, und Chrome macht die Seite bei der Handy-Nachbildung breiter, sobald Inhalt übersteht. Die Messung sah dadurch keinen Überlauf. Außerdem war die Kopfzeile ausdrücklich ausgenommen. Tatsächlich überdeckte das Logo den Sprach-Knopf, die Kacheln ragten über den Rand, Felder waren abgeschnitten und Wörter brachen ohne Trennstrich (Prüfbericht Runde 1, Funde 1 bis 6 und 12). Die Zahlen 446 von 446 und 389 von 389 sind mit dieser Messung entstanden.

Was behoben wurde und wie es geprüft ist, steht in `BERICHT-2.2.0-FIX1.md`.
