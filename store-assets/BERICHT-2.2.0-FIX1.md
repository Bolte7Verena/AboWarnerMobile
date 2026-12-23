# Bericht 2.2.0 – Fix 1 (Behebung Prüfbericht Runde 1)

Stand: 23.12.2026. Grundlage: `store-assets/PRUEFBERICHT-2.2.0-RUNDE1.md` (26 Funde).
App: Zweig `update-2.2.0`. Webseite: Zweig `datenschutz-2.2.0`, übernommen in `kostenlos-pro`.

Nicht geändert:
- keine Versionsnummer, kein Store-Paket;
- nichts hochgeladen, eingereicht oder veröffentlicht;
- Codemagic nicht gestartet;
- kein Merge nach main, master oder update-2.1.0, kein Force-Push.

Der Ordner der Webseite steht am Ende wieder auf `datenschutz-2.1.0` (sauber).

## Alle 26 Funde

Alle 26 Funde sind behoben. Es gibt keine „Später“-Liste.

| Nr. | Fund | Wie behoben | Commit |
|---|---|---|---|
| 1 | Kopfzeile bei 200 %: Logo über dem Sprach-Knopf, Name weg | Kopfzeile bricht um, keine feste Höhe, Name bleibt lesbar; bei normaler Schrift gleiche Maße | 145c458 |
| 2 | Kacheln oben zerfallen, Beträge abgeschnitten | `stats-grid` mit auto-fit und min(); bei normaler Schrift bei 320/360/390 Pixel für Pixel gleich (vorher/nachher verglichen) | 145c458 |
| 3 | Seitentitel bricht mitten im Wort | Titelgröße mit min(); bei großer Schrift `hyphens:auto` + `-webkit-hyphens` und weiche Trennstellen | 145c458, 2bdf3a2 |
| 4 | Bearbeiten-Formular: Schalter-Text, Datum, Turnus abgeschnitten | Bei großer Schrift Zeilen untereinander, Felder schmaler gepolstert, Datums-Symbol kleiner, Auswahllisten höchstens 5vw | 145c458, 2bdf3a2 |
| 5 | Kartenname von der Preisspalte zerdrückt | Container-Regeln für die Karte (Preis rutscht unter den Namen, wenn zu eng) | 145c458 |
| 6 | Lange Wörter brechen ohne Trennstrich | `src/silbentrennung.js`, siehe Abschnitt „Trennung bei großer Schrift“ | 145c458, 2bdf3a2 |
| 7 | FR-Meldung öffnet gescrollt, Titel verdeckt | `fokussiereOhneSprung`: Fokus ohne Scrollen, Fenster beginnt oben; gilt für Meldung, Rückfrage, Pro-Fenster und Sprachwahl | ac7f965 |
| 8 | „Per E-Mail sichern“ bei 0 Einträgen meldet Erfolg | Siehe Abschnitt „Fund 8“ | ab8ad19 |
| 9 | Android: Home-Taste bei offener Mail-App-Auswahl zählt als Sicherung | Siehe Abschnitt „Fund 9“ | 2998b63 |
| 10 | Bearbeiten speichert eine alte Fassung | Siehe Abschnitt „Fund 10“ | 44a2c3f |
| 11 | Hilfe: Antworten keine kurzen Schritte | 12 Fragen bleiben, auch „Was passiert nach dem Kündigen?“ als eigene Frage; je Antwort höchstens 4 Schritte, je Schritt höchstens 2 Sätze mit höchstens 24 Wörtern; Inhalt vollständig; 5 Sprachen; Tests bleiben bei 12 | 818a16f |
| 12 | Prüfwerkzeuge sehen Überlauf nicht | Siehe Abschnitt „Fund 12“ | f3d7a33, 8f6b5e9 |
| 13 | ES/PT: zwei Verben, ein Objekt | „pierdes el móvil o cambias de móvil“ / „perder o celular ou trocar de aparelho“ | d6fbf3a |
| 14 | „Kündigung zurücknehmen?“: Abbrechen-Knopf doppeldeutig | Siehe Abschnitt „Fund 14“ | 86e917e |
| 15 | EN Gegenwart statt Zukunft | „you’ll save“ / „you’ll pay“ | c6ffd77 |
| 16 | FR „date de … jours“ | „remonte à {anzahl} jours“ (Erinnerung und Hilfe) | a0ee3fe |
| 17 | Mail-Betreff groß nach Doppelpunkt (FR/ES/PT) | Klein geschrieben; Betreff in App, Hilfe und Store-Texten gleich | 1830e96 |
| 18 | ES „(voluntario)“ | „(opcional)“ in App und Webseite | 3134b70; Web 830c374 |
| 19 | DE „Mail-Programm“ | Einheitlich „Mailprogramm“ | e46141c |
| 20 | PT „fornecedor“ für zwei Firmen | Siehe Abschnitt „Fund 20“ | 8a23b45 |
| 21 | Archiv enthält auch die interne Nummer | Datenschutz in App und Webseite nennt sie (5 Sprachen, gleicher Sinn) | e9a9f6c; Web 254f5bc |
| 22 | FR-Schlüsselwörter 103 Byte | Ohne „budget“: 90 Zeichen, 96 Byte; nachgemessen: DE 97, EN 98, ES 98, PT 100 Byte | c42a3b9 |
| 23 | Webseite kennt 2.2.0 nicht | Siehe Abschnitt „Fund 23“ | Web 38705c1 |
| 24 | Startseite bei 200 % läuft über | Siehe Abschnitt „Fund 24“ | Web 77449cc |
| 25 | Lokale Build-Ordner veraltet | `npm run sync`: Android- und iOS-Ordner jetzt gleich `www` (Stand 2.2.0); Ordner sind git-ignoriert. `cap sync` schrieb unter Windows Rückwärtsstriche in `ios/App/CapApp-SPM/Package.swift`; das ist zurückgesetzt, weil es den iOS-Build brechen würde | kein Commit nötig |
| 26 | Berichte Auftrag 1 und 2 weichen ab | Datierter Nachtrag in beiden Berichten, alter Text bleibt | 1c6f4fa |

Weitere Commits:
- 0c6ba5c: `tools/pruefen-220.mjs` prüft „ohne Mailprogramm“ jetzt mit einem Eintrag, weil seit Fund 8 eine leere Liste nicht gesichert wird.
- Webseite, Übernahme in `kostenlos-pro`: Merge 76052d6.
  - Ein Konflikt im Schlussaufruf ist gelöst: Untertitel von kostenlos-pro und Titel mit weicher Trennstelle.

### Fund 8: nichts zu sichern

- Die Meldung „Noch nichts zu sichern. Leg zuerst einen Eintrag an.“ erscheint, und es entsteht keine Datei. Sie gilt für:
  - „Per E-Mail sichern“;
  - „Sicherung erstellen“;
  - eine Liste, in der nur das Archiv Einträge hat (zählt als nichts zu sichern).
- „Übersicht als PDF“ meldet bei leerer Liste „Noch nichts für die Übersicht…“.
- Beide Texte gibt es in 5 Sprachen.
- Doppeltes Tippen startet keine zweite Sicherung.

### Fund 9: Android-Mail-App-Auswahl

- PendingIntent mit FLAG_MUTABLE und explizitem Intent (`setPackage`).
- Empfänger mit RECEIVER_NOT_EXPORTED; er wird danach wieder abgemeldet.
- Gibt es nur eine Mail-App, wird sie direkt geöffnet und zählt als gewählt.
- Eine späte Meldung geht nicht verloren: Die App wartet 1500 ms darauf.
- Keine neue Berechtigung.

### Fund 10: Bearbeiten speichert alte Fassung

- Speichern und Kündigen lesen den Eintrag vorher frisch.
- Übernommen werden nur die Formularfelder.
- Ist der Eintrag weg, wird nichts angelegt: Das Formular geht zu und die Liste wird neu gezeichnet.
- Zurücknehmen, Haken und Löschen sind geprüft. Sie lasen schon frisch, deshalb gibt es dort keine Änderung.

### Fund 12: Prüfwerkzeuge

Die Layoutprüfung:
- misst gegen die eingestellte Breite;
- prüft Überdeckung, abgeschnittene Felder und Platzhalter, mitten im Wort zerbrochene Wörter und auch Zahlen.

Dabei kam heraus: Die Content-Security-Policy der App blockierte `<style>`. Das Abschalten der Trennung in der Prüfung wirkte deshalb nie.
- Jetzt läuft es über eine adoptierte Formatvorlage.
- Belegt: berechnetes `hyphens` ist danach „manual“.

### Fund 14: Nein-Knöpfe

- Eindeutige Nein-Knöpfe in 5 Sprachen: `zuruecknehmen.nein` und `gekuendigt.nein`.
- Die anderen Kündigungs-Fenster sind geprüft.

### Fund 20: „fornecedor“ (PT)

- App: Der Datenschutz nennt beim Kauf „AppVektor“.
- Derselbe Fehler auf DE, EN und ES ist mitbehoben.
- Webseite: Dort steht schon „Recebemos …“ (wir = AppVektor). Das hat denselben Sinn, deshalb ist keine Änderung nötig.

### Fund 23: Webseite für 2.2.0

- Texte aus Anhang A, jeder Satz gegen die App geprüft.
- Knopf-Namen wie nach Fund 14.
- Neue Funktionskarte „Kündigung im Blick“.
- Zwei neue FAQ:
  - „Was passiert nach dem Kündigen?“ steht nach „Kann ich Verträge direkt kündigen?“.
  - „Wie sichere ich meine Daten?“ steht vor dem Preisblock.
  - In kostenlos-pro steht sie damit vor „Wie bekomme ich Pro auf ein neues Handy?“, aber nicht direkt davor, damit der Preisblock zusammenbleibt.

### Fund 24: Webseite bei 200 %

- Eine Probe von 1rem setzt `html.grosse-schrift`. Nur dann greifen:
  - Grenzen für Schrift und Abstände;
  - Container-Regeln für Karten;
  - Umbruch nach „@“.
- Bei normaler Schrift ist die Startseite unverändert, außer DE: weiche Trennstelle in „wieder­kehrenden“ und „Datenschutz­erklärung“ (siehe Zusatzfunde).

## Trennung bei großer Schrift (Funde 3, 5, 6)

- Ein unsichtbares Prüfkästchen von 1em zeigt, ob die Schrift größer als 17 px ist. Nur dann:
  - setzt die App die Klasse `grosse-schrift`;
  - gilt `hyphens:auto` / `-webkit-hyphens:auto`;
  - werden Schriftgrößen höchstens 6,75vw groß (`--rem-text`).
- In feste lange Wörter kommen weiche Trennstellen. Das sind alle App-Wörter ab 17 Buchstaben in DE und ES, dazu PT „cancelamento“.
- Nach „@“ kommt eine Umbruchstelle.
- Die Trennstellen stehen nur in Textknoten der Seite, nie in Eingabefeldern.
- PDF, Schreiben, Mail, Teilen und Sicherung entstehen aus Daten und Sprachdateien, nie aus der Seite. Ein Test belegt das: Keine Sprachdatei enthält U+00AD, und kein Programmteil liest Seitentext.
- Bei normaler Schrift werden alle Trennstellen wieder entfernt.

## Zusatzfunde (gleicher Fehlertyp, mitbehoben)

- **Abgeschnittene Platzhalter, schon bei normaler Schrift und 320 px:**
  - Suche (z. B. „Abos durchsuchen oder filtern…“ → „Abos suchen…“);
  - Kosten („z.B. 12,99“ → nur Betrag);
  - FR Name;
  - ES/PT PLZ/Ort.
  - Die Platzhaltertexte sind auch bei normaler Schrift kürzer.
- **Kündigungsschreiben, Absender:** Straße und PLZ/Ort stehen immer untereinander. Vorher war das Beispiel auch bei normaler Schrift abgeschnitten (alte Fassung: Befund in allen 15 Schreiben-Ansichten).
- **Pro-Fenster:** Bei normaler Schrift stand „€“ in DE und PT bei 320 px allein in der Zeile. Der Preis hat jetzt geschützte Leerzeichen.
- **Bei 200 %:**
  - „Kündigungsbestätigung“ zerbrach im Nachfrage-Titel;
  - Auswahllisten im Bearbeiten-Formular waren abgeschnitten (ES/FR/PT „Jederzeit kündbar“).
- **Webseite, Rechtsseiten:** Wörter zerbrachen schon bei normaler Schrift. Behoben mit weicher Trennstelle im DE-Titel und Grenzen bei großer Schrift.
- **Webseite, 404:** Die Zahl zerfiel bei 200 % in „40/4“. Die Prüfung prüft jetzt auch Zahlen.

## Geprüft

**App**
- `npm test`: 499 von 499 bestanden.
  - Darin `tests/fix1-220.test.js` mit 16 Tests zu Funden 3/5/6, 9, 11, 13–22. Jeder davon war vor der Behebung rot.
- `tools/pruefen-220.mjs`: 469 von 469.
- `tools/pruefen-220b.mjs`: 582 von 582.
  - Beide laufen mit der strengen Layoutprüfung.
  - Ihr erster Lauf zeigte 3 Funde („Kündigungsbestätigung“) und 9 Funde (Auswahllisten). Beide sind behoben, siehe 2bdf3a2.
- `tools/pruefen-fix1.mjs` (Funde 7, 8, 10, 14 im Browser):
  - neuer Code: 122 von 122;
  - alter Code (vor ab8ad19/44a2c3f/ac7f965): 68 Fehler.
  - Der Haken-Fall war auch vorher grün, weil er schon frisch las.
- Fund 12: Die strenge Prüfung meldete am alten Stand 144 Ansichten mit Befund bei 200 %. Am neuen Stand sind es 0.
- Alle Ansichten, 5 Sprachen × 320/360/390 px, 200 %:
  - 181 Bilder, 0 Ansichten mit Befund, keine Seitenfehler;
  - enthalten: Liste, neuer Eintrag, Bearbeiten, Kündigungsschreiben, Nachfass, Pro-Fenster, Datenschutz, Hilfe, Hinweise, Meldungen.
- Dieselben Ansichten bei normaler Schrift, alter gegen neuen Stand:
  - 162 Bilder pixelgleich;
  - 15 Schreiben-Ansichten anders (Absender untereinander, gewollt);
  - 2 Pro-Fenster anders (DE/PT 320 px, Preis, gewollt);
  - 1 Ansicht mit 0 Pixeln über der Schwelle.
  - Nach den letzten Änderungen: 180 von 180 Bildern gleich dem abgenommenen Stand.
- Bilder angesehen:
  - 200 %: Liste, neuer Eintrag, Kündigungsschreiben ganz, Pro-Fenster in 5 Sprachen bei 320 px;
  - Bearbeiten ES 390 und FR 320 px.
- Android:
  - `compileDebugJavaWithJavac` ohne Fehler.
  - Zusammengeführtes Manifest: ACCESS_NETWORK_STATE, POST_NOTIFICATIONS, RECEIVE_BOOT_COMPLETED, WAKE_LOCK, BILLING, dazu `DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`.
  - Die letzte stammt laut Merge-Bericht aus der Bibliothek `androidx.core 1.17.0` und ist an die App gebunden. Fix 1 hat kein Manifest und keine Abhängigkeit geändert, also gibt es keine neue Berechtigung.
- **Kauf, Stichtag, Update von 2.1.0:**
  - Fix 1 ändert `src/pro.js` und die Kauf-Plugins nicht; keine `pro.*`-Texte.
  - `pro-dialog.js` ändert nur den Fokus und die geschützten Leerzeichen im angezeigten Preis.
  - Die Tests zu Kauf, Stichtag und Update 2.1.0 → 2.2.0 (`pro.test.js`, `pro-pruefung.test.js`, `version-220*.test.js`) sind grün.
- Fund 25: `www` gegen beide nativen Ordner ist rekursiv gleich (ohne die Cordova-Dateien von Capacitor). Darin stehen der Stichtag und die neuen Texte.

**Webseite**, beide Zweige `datenschutz-2.2.0` und `kostenlos-pro`:
- `tsc` 0 Fehler, Build ok.
- Strenge Messung: je 120 von 120 Ansichten ohne Befund, 0 Seitenfehler.
  - 4 Seiten × 5 Sprachen × 320/360/390 px × 100/200 %;
  - die Sprache wird in jeder Ansicht geprüft.
- Normale Schrift: 56 von 60 Bildern pixelgleich zum Stand vor Fund 24 (mit neuen Texten).
  - Abweichend: DE Start 320/360 (Trennstelle im Schlussaufruf) und DE Datenschutz 320 (Trennstelle im Titel), gewollt.
  - de-390 Start weicht nur ab, wenn die Trennung abgeschaltet ist; ohne Abschalten ist es gleich.
- Bilder angesehen:
  - Startseite oben und Mitte bei 200 % in 5 Sprachen;
  - Rechtsseiten bei 200 %;
  - kostenlos-pro unten bei 200 %.
- eslint: nur schon vorhandene Hinweise (prettier/Zeilenenden).

## Nicht geprüft

- **Fund 9 auf echtem Android-Gerät:** eine oder mehrere Mail-Apps, Home-Taste, Bildschirm aus, späte Meldung. Geprüft sind nur der Quelltext (Test) und das Kompilieren.
- **iPhone/iOS:** nichts gebaut, kein Xcode hier.
- **Echte Systemschriftgröße:** Ob die 1em-Probe auf einem echten Android (textZoom) und iPhone gleich anspringt wie im Browser mit 200 %, ist offen.
- **Preis aus Google Play / App Store:** Ob das echte Preisformat (z. B. mit geschütztem oder schmalem Leerzeichen) im Kauf-Knopf so umbricht wie geprüft, ist nicht auf echtem Gerät geprüft.
- **Trennwörterbuch:** Chrome lädt das Wörterbuch für `hyphens:auto` je Sprache unterschiedlich. Auf Geräten ohne Wörterbuch trennen nur die festen Trennstellen. In der Prüfung lief beides fehlerfrei; auf echten Geräten ist es nicht geprüft.
- **Screenreader:** TalkBack und VoiceOver mit den weichen Trennstellen sind nicht geprüft.
