# Korrekturen nach der Prüfung von 2.1.0

Stand: 21.12.2026 · Lilly · Branch `update-2.1.0` (lokal committet, nicht gepusht, nicht gemergt)
Grundlage: PRUEFBERICHT-2.1.0.md (Funde F1–F5, K1–K6)

## Kurzfassung

| Fund | Was jetzt gilt | Stand |
|---|---|---|
| F1 | Android-Kauf-Test-Build: Schalter `AWP_KAUF_TEST=ja` nur beim Bauen; Test-Build versionCode 4, Store-Build versionCode 5 | behoben |
| F2 | Codemagic „iOS – Build, Sign & TestFlight“ baut fest 2.1.0 / Build 6 und bricht sonst ab | behoben |
| F3 | Android nimmt Pro nie über leere Abfragen weg (auch nicht über „Käufe wiederherstellen“) | behoben, mit Folge (siehe unten) |
| F4 | Hilfe in 5 Sprachen: Android-Bestandskäufer ohne Google-Sicherung schreiben an kontakt@appvektor.com mit GPA-Bestellnummer | behoben |
| F5 | Stichtag 31.01.2027 knapp | kein Code, bleibt offen |
| K1 | Escape im Pro-Dialog schließt nicht mehr das Formular dahinter | behoben |
| K2 | Abgebrochene Apple-Anmeldung zeigt keine falsche Meldung mehr | behoben |
| K3 | Android-Kauf bleibt nicht mehr hängen | behoben |
| K4 | Pro, wenn beide Pro-Ablagen verloren | bewusst so gelassen |
| K5 | Grenze in der Hilfe kommt aus dem Code | behoben |
| K6 | Danke-Hinweis nur noch bei Daten aus einer älteren Version | behoben |

`play-services-location` ist wie gewünscht **nicht** ausgeschlossen.

## 1. Was geändert wurde

### F1: Kauf-Test-Build für Android
- **Problem:** Bis zum 01.02.2027 ist jede Android-Installation automatisch Pro, also war der Kauf nicht testbar.
- **Lösung:** Ein Schalter, der **nur beim Bauen** gesetzt wird: Umgebungsvariable `AWP_KAUF_TEST=ja`. Nur der genaue Wert `ja` schaltet ein (`JA`, `1` usw. schalten nicht ein, geprüft).
  - Im Code steht der Schalter nirgends fest auf „an“. Ein Test prüft das bei jedem `npm test`.
  - Mit Schalter: Das erste Installationsdatum zählt nicht. Daten einer älteren Version (2.0.x) machen weiterhin zum Bestandskäufer. So bleibt auch Testplan G2 prüfbar.
  - Mit Schalter: versionCode **4**, Versionsname **„2.1.0-kauftest“**, und unten in der App steht in Gelb **„KAUF-TEST-BUILD – nicht für den Store“**.
  - Ohne Schalter (Store-Build): versionCode **5**, Versionsname „2.1.0“, alles wie gehabt.
- **Dateien:** `android/app/build.gradle`, `KaufPlugin.java` (meldet `kaufTest`), `src/pro.js`, `src/pro-dialog.js` (Hinweis unten).
- **Wichtig:** Der versionCode 4 aus der Entscheidung vom 21.12. gehört jetzt dem Test-Build. Der Store-Build hat 5. In PLAN-KOSTENLOS.md als Nachtrag vermerkt.

### F2: Feste iOS-Buildnummer 6
- **Wo:** Nur der bewährte Ablauf „iOS – Build, Sign & TestFlight“ in `codemagic.yaml` ist angepasst. Es gibt keinen neuen Ablauf und keine zusätzlichen Schritte, es bleiben 6 Schritte.
- **Schritt „Build-Nummer hochzählen“:** Er heißt jetzt „Version und Build prüfen“. Er zählt nichts mehr hoch, sondern liest Version und Build aus dem Projekt. Ist das nicht genau 2.1.0 / 6, **bricht der Lauf vor dem Bauen ab**. Ohne gebautes Paket kann nichts zu Apple gehen.
- **Schritt „IPA bauen“:** prüft zusätzlich das fertige Paket. Hat es nicht 2.1.0 / 6, wird es **gelöscht** und der Lauf abgebrochen.
- **Warum Löschen:** Die Codemagic-Doku sagt nicht, ob nach einem fehlgeschlagenen Schritt trotzdem hochgeladen wird. Mit dem Löschen ist das egal.
- **Für spätere Versionen:** Jede neue iOS-Version braucht eine neue Buildnummer. Sie muss im Projekt **und** in diesen beiden Prüfungen geändert werden, und sie muss größer als 5 sein.
- **Nicht angefasst:** Der Ablauf „ios-update-2-0-3“ zählt weiter hoch. Für 2.1.0 ist er nicht nutzbar, denn er bricht wegen seiner Versionsprüfung (2.0.3) ab.

### F3: Android nimmt Pro nie weg
- **Was jetzt gilt:** Ein gespeicherter Kauf geht nur verloren, wenn der Store eine Erstattung **ausdrücklich** meldet. Das gilt für jeden Weg: anderes Konto, keine Verbindung, auch nach 10 Starts, auch über „Käufe wiederherstellen“.
- **Belegt in Googles Doku:** Erstattungen werden nur an einen **Server** gemeldet (Voided Purchases API, Echtzeit-Benachrichtigungen). Auf dem Handy gibt es kein solches Signal. Quellen:
  - developer.android.com/google/play/billing/security
  - developers.google.com/android-publisher/voided-purchases
  - developer.android.com/google/play/billing/rtdn-reference
- **Folge:** Wer auf Android Pro kauft und das Geld zurückbekommt, **behält Pro**. Ändern ließe sich das nur mit einem eigenen Server. Das widerspricht „keine fremden Dienste, kein Server“.
- **iPhone:** Hier bleibt es wie vorher: Pro geht nur bei einem ausdrücklichen Widerruf von Apple.
- **Dateien:** `src/pro.js` (Zähler „leere Antworten“ entfernt, alte Zählerstände werden ignoriert), `KaufPlugin.java` (Kommentar, meldet nie „widerrufen“).

### F4: Hilfetext (5 Sprachen)
- **Die drei Absätze im Abschnitt „Kostenlos oder Pro?“:**
  - **iPhone:** unverändert „Käufe wiederherstellen“. Nur „neues Handy“ heißt jetzt „neues iPhone“.
  - **Android neu:** Mit Google-Sicherung ist Pro normalerweise wieder da. Ohne Google-Sicherung erkennt die App das nicht, dann an kontakt@appvektor.com schreiben, mit der Bestellnummer aus der Kaufbestätigung von Google Play (beginnt mit „GPA.“).
  - **Neu für alle:** Wer Pro in der App gekauft hat, tippt auf jedem Gerät auf „Käufe wiederherstellen“, mit demselben Apple-Account bzw. Google-Konto.
- **Sprachen:** Französisch mit geschützten Leerzeichen wie im Rest der Datei. Knopf- und Abschnittsnamen stimmen in allen 5 Sprachen mit der App überein (per Test geprüft).
- **Dateien:** `src/i18n/de.js`, `en.js`, `es.js`, `fr.js`, `pt.js`.
- **Kira:** Bitte die neuen Sätze in ES/FR/PT inhaltlich prüfen.

### K1: Escape im Pro-Dialog
- **Änderung:** Der Pro-Dialog fängt Escape jetzt zuerst ab (auf `window`, Capture-Phase). Das Formular dahinter bleibt mit allen Eingaben offen. Ein zweites Escape schließt das Formular wie bisher.
- **Datei:** `src/pro-dialog.js`.

### K2: Abgebrochene Apple-Anmeldung
- **Änderung:** Bricht man beim Wiederherstellen die Apple-Anmeldung ab, meldet StoreKit `userCancelled`. Die App zeigt dann **keine** Meldung mehr, wie bei einem abgebrochenen Kauf. Echte Verbindungsfehler zeigen weiter „Keine Verbindung zum App Store“.
- **Dateien:** `ios/App/App/KaufPlugin.swift`, `src/pro.js`, `src/pro-dialog.js`.

### K3: Android-Kauf hängt nicht mehr
- **Änderung:** Kommt nach dem Schließen von Googles Kauf-Fenster keine Antwort, fragt die App nach 3 Sekunden selbst bei Google nach. Das Ergebnis ist dann „gekauft“, „ausstehend“ oder sonst „Fehler“. Der Dialog bleibt nie mehr dauerhaft auf „Einen Moment …“ stehen.
- **Später:** Kommt Googles Antwort später doch noch, wird Pro trotzdem freigeschaltet (wie bisher über das Kauf-Ereignis).
- **Kleiner Nebeneffekt:** Hat jemand abgebrochen und Googles Antwort ging verloren, steht „Der Kauf hat nicht geklappt“ statt gar nichts.
- **Datei:** `KaufPlugin.java`.

### K5: Grenze in der Hilfe
- **Änderung:** In allen 5 Sprachen steht `{grenze}`. Beim Anzeigen wird die Zahl aus `src/pro.js` eingesetzt.
- **Dateien:** `src/i18n.js` und die 5 Sprachdateien.

### K6: Danke-Hinweis
- **Änderung:** Der Hinweis erscheint nur noch, wenn beim ersten Start von 2.1.0 schon Daten einer älteren Version da waren (Abos oder Einstellungen aus 2.0.x).
- **Kein Hinweis mehr bei Installationsdatum oder Apple-Kaufbeleg allein:** Diese zeigen nicht sicher, dass jemand vor der Umstellung gekauft hat. Pro bekommen diese Nutzer aber weiterhin.
- **Datei:** `src/pro.js`.

## 2. Anleitung: Android Kauf-Test-Build und danach Store-Build

### Einmalig vorher
1. Den Ordner `G:\AboWarnerMobile\android\app\build` **als Administrator löschen**. Darin liegt eine gesperrte Datei vom 22.10.2026 (alter Rechner), die das Verpacken des Bundles verhindert („Zugriff verweigert“). Der Ordner wird beim nächsten Bauen neu angelegt.
2. Das alte Bundle `builds\AboWarnerPro-2.1.0-release-vc4.aab` **nicht** hochladen. Es enthält die Korrekturen nicht, und versionCode 4 gehört jetzt dem Test-Build.
3. `android\keystore.properties` muss vorhanden sein (wie bei 2.0.2), sonst ist das Bundle nicht signiert.

### A) Kauf-Test-Build (versionCode 4, nur interner Test)
In Git Bash:
```
cd /g/AboWarnerMobile
export AWP_KAUF_TEST=ja
unset AWP_TEST_STAND
node build.mjs
npx cap sync android
cd android
./gradlew bundleRelease --no-problems-report
cp app/build/outputs/bundle/release/app-release.aab ../builds/AboWarnerPro-2.1.0-kauftest-vc4.aab
```
(In PowerShell statt `export`: `$env:AWP_KAUF_TEST = "ja"`.)

Kontrolle:
- Gradle schreibt „ACHTUNG: KAUF-TEST-BUILD …“ ins Protokoll.
- In der Play Console steht nach dem Hochladen **4 (2.1.0-kauftest)**.
- In der App steht unten in Gelb „KAUF-TEST-BUILD – nicht für den Store“.

So wird getestet:
- Nur in den **internen Test** hochladen, Lizenztester eintragen.
- Vorher die App auf dem Testhandy **deinstallieren**. Sonst machen die alten Daten das Handy zum Bestandskäufer. Ausnahme: Man will genau das testen (G2).
- Damit sind prüfbar: Grenze 3, Kauf, Abbruch, ausstehende Zahlung, Wiederherstellen, Kaufbestätigung bei Google (G1, G4–G7, G13).
- **Diesen Release nie in die Produktion übernehmen** („Release hochstufen“ in der Play Console nicht benutzen).

### B) Store-Build (versionCode 6, für die Produktion; Stand 22.12.2026, vorher 5)
Neues Git-Bash-Fenster oder die Variablen ausdrücklich löschen:
```
cd /g/AboWarnerMobile
unset AWP_KAUF_TEST
unset AWP_TEST_STAND
node build.mjs
npx cap sync android
cd android
./gradlew bundleRelease --no-problems-report
cp app/build/outputs/bundle/release/app-release.aab ../builds/AboWarnerPro-2.1.0-release-vc6.aab
```
(In PowerShell: `Remove-Item Env:AWP_KAUF_TEST -ErrorAction SilentlyContinue`.)

Kontrolle:
- **Keine** „ACHTUNG“-Zeile im Protokoll.
- Play Console zeigt **6 (2.1.0)**.
- Unten in der App steht **kein** gelber Hinweis.

Weil 6 größer als 4 und 5 ist, ersetzt der Store-Build auf den Testhandys automatisch den Test-Build. (Seit 22.12.2026 ist `storeVersionCode` 6: ein neuer Kauf-Test-Build bekäme 5. Das alte Store-Bundle vc5 liegt in builds/_alt und wird nicht hochgeladen.)

### Noch ein Test-Build nötig?
In `android/app/build.gradle` den Wert `storeVersionCode` um 1 erhöhen (z. B. 6). Dann bekommt der Test-Build 5 und der Store-Build 6. Google nimmt jeden versionCode nur einmal an.

### iPhone
- Auf Codemagic den Ablauf **„iOS – Build, Sign & TestFlight“** auf dem Branch `update-2.1.0` starten.
- Er baut 2.1.0 mit Build 7 oder bricht ab (seit 22.12.2026, vorher Build 6).
- Ein zweiter Lauf mit derselben Nummer scheitert bei Apple, weil die Nummer schon vergeben ist. Für einen neuen TestFlight-Build muss die Nummer im Projekt und in den beiden Prüfungen um 1 erhöht werden.

## 3. Geprüft
- **Alle automatischen Tests:** 396 von 396 grün.
  - Darin `tests/pro-pruefung.test.js` mit allen **21 Fällen** der ersten Prüfung und **20 neuen Tests** zu F1–F4, K1–K3, K5 und K6.
  - In `tests/pro.test.js` wurden 4 Tests an das neue, gewünschte Verhalten angepasst (F3, K6, K5, versionCodes).
- **Gegenprobe:** Die neuen Tests laufen gegen den Stand **vor** den Korrekturen und 16 der 20 neuen Tests scheitern dort. Sie prüfen also wirklich die Korrekturen. Die übrigen 4 prüfen Verhalten, das schon vorher stimmte (keine Verbindung, Kauf-Ereignis, iPhone-Widerruf, französische Leerzeichen).
- **Ergebnisse der alten Fälle jetzt:**
  - A5 und A6 (anderes Konto, 2× Wiederherstellen) bleiben jetzt Pro.
  - A4 (Android vor dem Stichtag) bleibt im Store-Build Pro, im Test-Build ist es kostenlos.
  - Alle anderen alten Fälle unverändert.
- **Android übersetzt:** in beiden Modi fehlerfrei. Store-Build: versionCode 5, „2.1.0“, Schalter aus. Test-Build: versionCode 4, „2.1.0-kauftest“, Schalter an. Wert „JA“: Schalter aus.
- **Android Release:** R8 (Code-Verkleinerung) ist mit dem neuen Code durchgelaufen, das Kauf-Plugin samt Rückfall ist im fertigen Code enthalten.
- **Codemagic:**
  - YAML gültig, Schritte unverändert 6.
  - Versionsprüfung lokal durchgespielt: bei 2.1.0 / 6 läuft sie durch, bei Build 7 Abbruch, bei gemischten Nummern Abbruch.
- **Browser (360 px):**
  - Escape im Pro-Dialog: Dialog zu, Formular offen, Eingabe erhalten. Ein zweites Escape schließt das Formular.
  - Abgebrochene Anmeldung: keine Meldung, im Dialog und in der Statuszeile.
  - Hilfe in 5 Sprachen: Zahl 3 eingesetzt, Support-Adresse und GPA vorhanden, nichts ragt heraus (24 Prüfungen, Bildschirmfotos DE und FR selbst angesehen).
- **Code-Durchsicht:** Alle Änderungen danach noch einmal vollständig gelesen.

## 4. Nicht geprüft
- **iOS:** Den Swift-Code (K2) konnte ich nicht übersetzen (kein Mac). Die Fehlerart `StoreKitError.userCancelled` ist von Apple für `AppStore.sync()` dokumentiert. Ob alles übersetzt, zeigt erst der Codemagic-Lauf.
- **Codemagic:** Die Prüfung des fertigen Pakets (Entpacken, PlistBuddy) läuft nur auf dem Mac und ist nicht ausprobiert. Die Prüfung vor dem Bauen ist lokal durchgespielt.
- **Android-Bundle:** Das komplette Bundle ließ sich wegen der gesperrten Datei nicht verpacken (siehe Anleitung, Schritt 1). Übersetzen und R8 liefen.
- **Echte Käufe:** auf keinem Handy ausprobiert, auch nicht der Rückfall aus K3.
- **Google-Sicherung:** Der Hilfetext sagt, mit Google-Sicherung sei Pro „normalerweise“ wieder da. Das ist **nicht auf einem Handy geprüft**.
- **Kauf-Test-Hinweis:** Der gelbe Hinweis unten ist nur im Code geprüft, nicht im Browser (dort gibt es keinen Store).
- **Kira:** Die rechtliche und sprachliche Prüfung der neuen Texte steht aus.

## 5. Offen / zu entscheiden
- **F5 Stichtag:** Den Preis vor dem 31.01.2027 auf kostenlos stellen oder rechtzeitig ein Update mit neuem Datum.
- **Folge von F3:** Erstattete Android-Käufe behalten Pro (siehe oben). Bitte bestätigen, dass das so in Ordnung ist.
- **Altes Bundle:** `builds/AboWarnerPro-2.1.0-release-vc4.aab` nicht hochladen (habe es nicht gelöscht).
- **Gesperrter Build-Ordner:** `android/app/build` als Administrator löschen.
- **Erster Prüfbericht:** `PRUEFBERICHT-2.1.0.md` liegt weiter nur als Datei vor und ist nicht committet (so war es gewünscht).
