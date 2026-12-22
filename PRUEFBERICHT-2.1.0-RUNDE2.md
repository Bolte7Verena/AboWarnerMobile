# Prüfbericht 2.1.0 – Runde 2 (zweite unabhängige Prüfung)

Stand: 21.12.2026 · Lilly · Branch `update-2.1.0`, Commit ecf2f1a
Geprüft: `git diff update-2.0.3..update-2.1.0` (ganzer Umbau) und `e14891c..ecf2f1a` (nur die Korrekturen), dazu die beiden fertig gebauten Android-Bundles.
Am Code wurde nichts geändert. Committet wurde nichts.

## Kurzfassung

- **Push:** erledigt. `update-2.1.0` liegt auf GitHub (e14891c → ecf2f1a). Nichts gemergt.
- **F1 bis F4, K1, K2, K3, K5, K6:** Alle sind im Code wirklich behoben. Den Code habe ich selbst gelesen und mich nicht auf die Tests verlassen.
- **F1 im fertigen Store-Bundle:** Der Test-Schalter ist dort fest **aus**. Das habe ich direkt im übersetzten Code des Bundles nachgesehen.
- **F2:** Der Codemagic-Ablauf bricht ab, wenn Version oder Build nicht 2.1.0 / 6 sind. Ohne gebautes Paket kann nichts zu Apple gehen.
- **Beide Bundles gebaut:** Sie unterscheiden sich genau so, wie sie sollen, und sonst in nichts.
- **Release-Blocker:** keine gefunden.
- **Kleinigkeiten:** 5, siehe Abschnitt 4. Keine davon muss vor dem Release behoben werden. Zwei davon sind Abläufe, kein Code (K-R1, K-R2).

## 1. Push

`git push origin update-2.1.0`: e14891c..ecf2f1a. Der Branch ist jetzt gleich mit GitHub. Gemergt wurde nichts.

## 2. Sind die Funde wirklich behoben?

| Fund | Ergebnis | Woran ich das sehe |
|---|---|---|
| F1 Kauf auf Android nicht testbar | **behoben** | Abschnitt 3 (im Bundle geprüft) |
| F2 iOS-Buildnummer | **behoben** | Abschnitt 2.1 |
| F3 Android verliert Pro | **behoben** | `src/pro.js` `fuehreZusammen`: Der Kauf wird nur bei `widerrufen === true` auf false gesetzt. `KaufPlugin.java` sendet `widerrufen` überall nur als `false`. Eigenes Prüfskript: gekauft, danach 3 Starts mit anderem Konto plus „Wiederherstellen“: bleibt Pro. |
| F4 Hilfetext Android | **behoben** | Alle 5 Sprachen: eigener Android-Absatz mit kontakt@appvektor.com und „GPA.“. Die Adresse ist dieselbe wie im Impressum. |
| K1 Escape schließt Formular | **behoben** | `src/pro-dialog.js`: Escape wird auf `window` in der Capture-Phase abgefangen. Das passiert vor dem Handler in `src/index.js` auf `document`. Der Handler wird beim Schließen wieder entfernt. |
| K2 falsche Meldung iPhone | **behoben** (nicht übersetzt, kein Mac) | `KaufPlugin.swift`: `StoreKitError.userCancelled` ergibt `abgebrochen: true`. `pro.js` und `pro-dialog.js` zeigen dann keine Meldung. |
| K3 Kauf hängt auf Android | **behoben** | `KaufPlugin.java` `handleOnResume`: Nach 3 Sekunden fragt die App selbst nach. Danach wird der Kauf immer beendet. Neue Nebenwirkung siehe K-R3. |
| K5 feste Zahl | **behoben** | In allen 5 Sprachen steht `{grenze}`. `src/i18n.js` setzt `GRATIS_GRENZE` ein. Andere HTML-Texte haben keinen Platzhalter `{grenze}`, sie sind also nicht betroffen. |
| K6 Danke-Hinweis | **behoben** | `pro.js` `info()`: nur bei `grund === 'daten'`. Prüfskript: Neuinstallation ohne Daten zeigt keinen Danke-Hinweis. |

**Haben die Korrekturen neue Fehler eingebaut?** Ich habe keinen gefunden, der den Release blockiert. Die neuen Kleinigkeiten stehen in Abschnitt 4.

Wichtigste Gegenprobe: Ich habe geprüft, ob die App beim ersten Start schon selbst Daten anlegt, bevor die Pro-Prüfung läuft. Dann würde jede Neuinstallation als Bestandskäufer gelten. Das ist **nicht** der Fall:
- `initSprache()` liest nur.
- `erzeugeSpeicher()` schreibt beim Anlegen nichts.
- `pro.starte()` läuft vor allem anderen (`src/index.js`, Zeile 62).

### 2.1 F2 genauer: Bricht Codemagic wirklich ab?

**Ja.** Der Ablauf hat zwei Sperren in [codemagic.yaml](codemagic.yaml):

1. **Vor dem Bauen (Zeilen 37–58):**
   - Der Schritt liest alle Werte von `MARKETING_VERSION` und `CURRENT_PROJECT_VERSION` aus dem Projekt.
   - Im Projekt stehen genau 2 Stellen je Wert, beide mit 2.1.0 / 6. Ein Test-Ziel mit eigener Nummer, das die Prüfung immer scheitern ließe, gibt es nicht.
   - Ist eine Nummer anders, endet der Schritt mit `exit 1`. Es gibt kein `ignore_failure`.
   - `Info.plist` übernimmt beide Werte aus dem Projekt (`$(MARKETING_VERSION)`, `$(CURRENT_PROJECT_VERSION)`). Kein anderer Schritt ändert sie.
2. **Nach dem Bauen (Zeilen 60–80):**
   - Der Schritt liest Version und Build aus dem fertigen Paket.
   - Passen sie nicht, wird das Paket **gelöscht**, dann folgt `exit 1`.
   - Geht unterwegs etwas schief (Paket fehlt, Datei nicht lesbar), sind die Werte leer. Auch dann wird gelöscht und abgebrochen. Ein Fehler führt also immer zum Abbruch, nie zum Hochladen.

**Was die Codemagic-Doku sagt und was nicht:**
- Belegt: Der Ablauf läuft nur dann trotz Fehler weiter, wenn `ignore_failure: true` gesetzt ist. Das ist hier nicht gesetzt.
- Belegt: Der Standard-Ordner für das Paket ist `build/ios/ipa`. Genau dort prüft und löscht das Skript.
- **Nicht** belegt: Die Doku sagt nicht ausdrücklich, ob der App-Store-Upload nach einem Fehler übersprungen wird. Das ist hier egal:
  - Bei Abbruch vor dem Bauen gibt es gar kein Paket.
  - Bei Abbruch nach dem Bauen ist es gelöscht.
  - Auf der Codemagic-Maschine bleibt kein altes Paket liegen, zwischengespeichert werden nur npm und CocoaPods.

**Andere Abläufe in derselben Datei:**
- „ios-update-2-0-3“ zählt die Buildnummer zwar noch hoch, bricht bei 2.1.0 aber an seiner Versionsprüfung ab (Zeile 214–218).
- „ios-screenshots“ lädt nichts zu Apple hoch.

**Wie schlimm der Fall wäre, den F2 verhindert:** Mein Prüfskript zeigt es. Ein Beleg „Production, Build 1“ nach dem Stichtag macht den Nutzer für immer zu Pro (Fall I2). Die Sperre in Codemagic ist also wirklich nötig.

## 3. F1 im fertigen Store-Bundle

**Gebaut** genau nach der Anleitung im FIX-Bericht, in Git Bash, zuerst der Test-Build, dann der Store-Build. Beide liefen über denselben Gradle-Hintergrunddienst. Das ist der schwierigste Fall, weil er eine alte Variable hätte behalten können.

| | Kauf-Test-Build | Store-Build |
|---|---|---|
| Datei | `builds/AboWarnerPro-2.1.0-kauftest-vc4.aab` | `builds/AboWarnerPro-2.1.0-release-vc5.aab` |
| SHA-256 | 03f927f4…6ddd7a | 1e0d790e…18342b |
| „ACHTUNG: KAUF-TEST-BUILD“ im Protokoll | ja | nein |
| versionCode (im Bundle-Manifest) | **4** | **5** |
| versionName | **2.1.0-kauftest** | **2.1.0** |
| Paketname | com.abowarner.pro | com.abowarner.pro |
| Schalter im übersetzten Code | **`const/4 v3, #int 1`** (an) | **`const/4 v3, #int 0`** (aus) |
| INTERNET-Berechtigung | nein | nein |
| Signatur (SHA-256 des Zertifikats) | 19:72:C2:4C:…:22:04:2B | gleich, und gleich wie 2.0.2 |

**So habe ich geprüft:**
- Beide Bundles entpackt und den Code mit `dexdump` aus dem Android-SDK zerlegt.
- Der Code unterscheidet sich in **genau einer Anweisung**, nämlich dem Wert für `kaufTest` in `status()`. Sonst ist er Zeile für Zeile gleich.
- `kaufTest` kommt im Code des Store-Bundles nur an dieser einen Stelle vor.
- Der Web-Teil (`assets/public`, also die JavaScript-App) ist in beiden Bundles **gleich**. Er kann den Schalter nicht selbst setzen. Er übernimmt ihn nur, wenn der native Teil genau `true` meldet. Ein Text „true“ zählt nicht (Prüfskript, Fall A6).
- Sonst unterscheiden sich die Bundles nur im Manifest (versionCode/-name), in der Signatur und in Metadaten des Verkleinerungs-Werkzeugs.

**Gibt es einen Weg, auf dem der Schalter in der Store-Version an ist?**
- **Im Code:** nein. Der Schalter kommt nur aus der Umgebungsvariable beim Bauen. Im fertigen Store-Bundle steht er fest auf aus.
- **Variable bleibt versehentlich gesetzt:** Dann würde der „Store-Build“ zum Test-Build. Er hätte dann aber versionCode 4 und den Namen „2.1.0-kauftest“. Ist der Test-Build schon hochgeladen, lehnt Google eine zweite 4 ab. Die Variable ist auf diesem Rechner nicht dauerhaft gesetzt (Windows-Benutzer, System und Shell geprüft).
- **Vom Handy aus:** nein. Der Schalter wird nicht in `pro-status.json` gespeichert. Ein Handy, das vom Test-Build auf den Store-Build wechselt, verhält sich danach wie ein normales Store-Handy (Fall A8).
- **Über die Play Console:** ja, wenn jemand den Test-Release mit „Release hochstufen“ in die Produktion übernimmt. Das ist ein Ablauf, kein Code, siehe K-R1.

## 4. Funde

### Blockiert Release
Keine gefunden.

### Sollte vorher behoben werden
Keine gefunden.

### Kleinigkeiten

**K-R1: Der Test-Build kann in der Play Console in die Produktion hochgestuft werden (Ablauf)**
- **Wo:** Play Console. Dazu die Anleitung in `PRUEFBERICHT-2.1.0-FIX.md`, Abschnitt 2 A.
- **Was das Risiko ist:** Technisch hindert nichts daran, den internen Test-Release mit versionCode 4 in die Produktion zu übernehmen. Im FIX-Bericht steht dazu nur der Hinweis „nie hochstufen“.
- **Folge, falls es passiert:**
  - Android-Bestandskäufer ohne gespeicherte Daten gälten als kostenlos, bis versionCode 5 kommt.
  - Alle sähen „KAUF-TEST-BUILD“ in der Fußzeile.
  - Einträge gingen nicht verloren.
- **Vorschlag:** Beim Hochladen auf den Namen „2.1.0-kauftest“ achten. Den Produktions-Release immer neu anlegen und nie aus dem internen Test übernehmen.

**K-R2: Altes Bundle mit gleichem versionCode liegt noch im Ordner builds (Ablauf)**
- **Datei:** `builds/AboWarnerPro-2.1.0-release-vc4.aab`. Es ist der Stand vor den Korrekturen.
- **Was das Risiko ist:** Es liegt jetzt neben dem neuen `…-kauftest-vc4.aab`. Beide haben versionCode 4, das alte heißt aber „release“. Eine Verwechslung beim Hochladen ist leicht möglich. Das alte Bundle hat F3 noch nicht behoben und keinen Test-Schalter.
- **Vorschlag:** Das alte Bundle löschen oder umbenennen. Ich habe es nicht angefasst.

**K-R3: Android meldet in einem seltenen Fall „Der Kauf hat nicht geklappt“, obwohl der Kauf noch läuft (neu durch K3)**
- **Datei:** [KaufPlugin.java](android/app/src/main/java/com/abowarner/pro/KaufPlugin.java), `handleOnResume`, Zeilen 326–342.
- **Was falsch sein kann:** Kommt die App zurück in den Vordergrund, während Googles Antwort noch fehlt, fragt sie nach 3 Sekunden selbst nach. Kennt Google den Kauf bis dahin noch nicht, steht „Der Kauf hat nicht geklappt“.
  - Wird der Kauf danach doch noch „gekauft“, schaltet die App Pro trotzdem frei (Ereignis `kaufGeaendert`).
  - Wird er „ausstehend“ (z. B. Barzahlung), kommt kein Hinweis darauf. Pro kommt erst nach Bestätigung beim nächsten Start.
- **Wie wahrscheinlich:** Ob Android die App überhaupt in den Vordergrund holt, solange Googles Kauf-Fenster noch offen ist, konnte ich ohne Handy nicht prüfen. Es fällt nur beim echten Kauf-Test auf (Testplan G4/G6). Geld oder Einträge gehen nicht verloren.

**K-R4: Die Codemagic-Prüfung verlangt bei späteren Versionen nicht „größer als 5“**
- **Datei:** [codemagic.yaml](codemagic.yaml), Zeilen 44–45 und 67–68.
- **Was fehlt:** Für 2.1.0 ist alles richtig. Bei der nächsten Version stellt man aber die Nummer im Projekt und in beiden Prüfungen um. Würde jemand dort versehentlich eine Zahl von 1 bis 5 eintragen, liefe der Ablauf durch, und jeder neue iPhone-Nutzer wäre für immer Pro (siehe Fall I2).
- **Vorschlag für später:** zusätzlich „Build muss größer als `LETZTER_BEZAHLTER_IOS_BUILD` sein“ prüfen.

**K-R5: Funktionsliste ist durch den Push veraltet**
- **Datei:** [FUNKTIONSLISTE.md](FUNKTIONSLISTE.md), Zeile 318.
- **Was falsch ist:** Dort steht „Stand e14891c auf GitHub, Korrekturen nur lokal“. Seit heute ist ecf2f1a auf GitHub. Laut Auftrag habe ich nichts geändert.
- **Was zu tun ist:** Die Zeile beim nächsten Commit nachziehen. Dabei auch die neuen Bundle-Dateinamen eintragen.

## 5. Geprüft

- **Push:** Er ist angekommen, und der lokale Branch ist gleich mit GitHub.
- **Code:** Ich habe den Diff `update-2.0.3..update-2.1.0` selbst gelesen. Vollständig gelesen: `src/pro.js`, `src/pro-dialog.js`, `KaufPlugin.java`, `KaufPlugin.swift`, `codemagic.yaml`, `build.gradle`, das Manifest und die Startreihenfolge in `src/index.js`, `src/api.js` und `src/i18n.js`.
- **Tests:** `npm test` mit 396 von 396 grün. Darauf habe ich mich aber nicht gestützt.
- **Eigenes Prüfskript mit 18 Fällen gegen `src/pro.js`:** Es lag nur im Scratchpad und ist nicht im Projekt.
  - **Android Store-Build:**
    - neu installiert vor dem Stichtag: Pro
    - installiert nach dem Stichtag: kostenlos
  - **Android Test-Build:**
    - alt installiert, ohne Daten: kostenlos
    - mit Daten aus 2.0.x: Pro und Danke-Hinweis
    - Google nicht erreichbar: Pro
    - Kauf, danach 3× anderes Konto plus „Wiederherstellen“: bleibt Pro
  - **Android, Wechsel vom Test-Build auf den Store-Build:** Pro.
  - **iPhone:**
    - Production, Build 6, nach dem Stichtag: kostenlos
    - Build 1: Pro (deshalb ist die F2-Sperre nötig)
    - Sandbox/TestFlight: kostenlos, Apple-Prüfer finden also den Kauf
    - gekauft, dann Erstattung gemeldet: kostenlos
    - Anmeldung abgebrochen: kein Pro, keine Meldung
- **Beide Android-Bundles:** gebaut nach Anleitung, dann entpackt, zerlegt und verglichen (Abschnitt 3).
- **Berechtigungen:** gegenüber 2.0.2 neu sind BILLING und ACCESS_NETWORK_STATE. INTERNET fehlt in beiden Bundles.
- **Signatur:** gleiches Upload-Zertifikat wie 2.0.2.
- **Git:** Die Bundles liegen in `builds/`, und dieser Ordner ist in `.gitignore`. `android/app/build` taucht in `git status` nicht auf. Nichts committet.

## 6. Nicht geprüft

- **iOS:** Der Swift-Code (auch K2) ist nicht übersetzt, ich habe keinen Mac. `Task.detached` mit `[weak self]` könnte mit der neuesten Xcode-Version (`xcode: latest`) Warnungen oder Fehler zur Nebenläufigkeit bringen. Das zeigt erst der Codemagic-Lauf.
- **Codemagic:** Ich habe den Ablauf nicht laufen lassen. Die Prüfung nach dem Bauen (`unzip`, `PlistBuddy`) läuft nur auf dem Mac. Fällt sie unerwartet aus, bricht der Lauf ab. Das ist die sichere Richtung, kostet aber einen Lauf.
- **Apple:** Die tatsächlich vergebenen Buildnummern in App Store Connect habe ich nicht angesehen. Laut Funktionsliste ist 2.0.3 dort Build 5.
- **Play Console:** nicht angesehen. Dort ist nicht geprüft, ob die Builds angenommen werden und ob das Produkt `pro_unbegrenzt` schon angelegt ist.
- **Echte Käufe:** nicht ausprobiert, weder auf Android noch auf dem iPhone. Dazu gehören auch der 3-Sekunden-Rückfall aus K3 und das Bestätigen des Kaufs bei Google.
- **Google-Sicherung:** Der Satz „Pro ist normalerweise wieder da“ ist auf keinem Handy geprüft.
- **Support-Weg für Android-Bestandskäufer (GPA-Nummer → Promo-Code):** nicht ausprobiert.
- **Oberfläche:** nicht erneut im Browser oder auf dem Handy angesehen, auch nicht der gelbe Hinweis „KAUF-TEST-BUILD“. Diesen habe ich nur im Code geprüft.
- **Fremdsprachige Texte:** Bedeutung und Recht nicht geprüft. Das ist Kiras Teil.
