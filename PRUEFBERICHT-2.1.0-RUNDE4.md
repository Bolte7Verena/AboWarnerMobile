# Prüfbericht 2.1.0, Runde 4: Prüfung der Korrekturen aus Runde 3

Stand: 22.12.2026 · Lilly (unabhängige Prüfung, die Korrekturen sind nicht von mir) · Branch `update-2.1.0`, Stand 5f5cd4e
Am Code nichts geändert, nichts gebaut, nichts hochgeladen. Das Store-Bundle habe ich nur in einem neuen Ordner im Scratchpad entpackt und gelesen. Den Web-Teil habe ich zum Vergleich nur ins Scratchpad gebündelt, nicht nach `www/`.

Von Jens entschieden, kein Fund: K1 (Grenze 11.01.2027, 12:00 UTC) und K3 (kaputte Statusdatei, im Zweifel Pro).

## Kurzfassung

- **Kein Fehler, der das Release blockiert.**
- **Ein echter Fund zum Ablauf (V2 nur scheinbar behoben):** Der neue Branch-Check steht nur in der `codemagic.yaml` von `update-2.1.0`. Codemagic nimmt aber die `codemagic.yaml` aus dem gewählten Branch. Wer aus Versehen `master` startet, bekommt den alten Ablauf **ohne** diesen Check. Der Fall, gegen den V2 schützen sollte, ist also nicht abgedeckt. Bei Codemagic weiter selbst **`update-2.1.0`** wählen.
- **K2, K4, K5, K6, V1:** behoben. Neue Fehler habe ich dabei nicht gefunden.
- **KaufPlugin.swift:** Ich habe keinen Grund gefunden, warum es mit Xcode „latest“, Mindest-iOS 15 und Swift 5 nicht übersetzen sollte. Ein Beweis ist das nicht, das zeigt erst der Mac.
- **Alte, aufgehobene Kauf-Meldungen:** Sie setzen keinen dauerhaft falschen Stand (Begründung in Abschnitt 2).
- **Store-Bundle vc5:** alles in Ordnung. Der Web-Teil ist byte-gleich mit dem heutigen Stand.
- **Tests:** 406 von 406 grün.
- **GitHub:** `update-2.1.0` ist hier und auf GitHub gleich (5f5cd4e). Es liegen aber 5 nicht eingecheckte Dinge herum, und das lokale `master` ist 11 Commits weiter als GitHub (Abschnitt 5).

## Bewertung

| Stufe | Bedeutung |
|---|---|
| **Blockiert Release** | So nicht veröffentlichen |
| **Vorher beachten** | Vor dem Build richtig bedienen oder klären |
| **Kleinigkeit** | Kann so bleiben, gut zu wissen |

---

## 1. Diff seit 39b40ec: Sind die Punkte behoben?

Gelesen: alle 6 Commits (ec64203 bis 5f5cd4e), also `src/pro.js`, `tests/pro.test.js`, `KaufPlugin.swift`, `codemagic.yaml`, Prüfnotiz, Plan, Funktionsliste und `BERICHT-RUNDE3-FIX.md`.

| Punkt | Ergebnis |
|---|---|
| **K2** Build-Regel | **behoben.** `buildNummer` nimmt nur noch `/^\s*(\d+)\s*$/`. „2.1.0“, „1.0“ und „2.0.1“ ergeben keine Zahl mehr und zählen nie als bezahlter Build. Echte Käufer erkennt weiter das Kaufdatum (Zeile 124), daran hat sich nichts geändert. Weggefallen ist nur „Production + 1.0 ohne Datum = Pro“. Swift schickt das Datum aber immer mit (`originalPurchaseDate` ist bei Apple kein optionaler Wert), also trifft das keinen Käufer. Die bisherigen Builds 1–5 hatten reine Zahlen, weil Codemagic sie mit `agvtool new-version -all <Zahl>` gesetzt hat (`master:codemagic.yaml`, Zeile 47). |
| **K4** Kauf-Fenster | **behoben** (ab iOS 17, Einzelheiten in Abschnitt 2). |
| **K5** frühe Kauf-Meldung | **behoben** (`retainUntilConsumed: true`, Einzelheiten in Abschnitt 2). |
| **K6** Prüfnotiz | **behoben.** Der Text steht jetzt genau wie in `src/i18n/en.js` Zeile 185 und `de.js` Zeile 183, mit Klammerteil und Punkt. Der englische Block hat nachgezählt 1919 Zeichen (höchstens 4000). Keine echten Marken. |
| **V1** Preis-Reihenfolge | **behoben** (im Plan, Abschnitt F, Punkt 6). Der Text ist klar und richtig: erst live, dann Preis 0, spätestens 10.01.2027, sonst neues Datum und Build 7 / versionCode 6. |
| **V2** Branch bei Codemagic | **nur scheinbar behoben**, siehe Fund F1. |

**Neue Fehler durch die Korrekturen:** keiner, der etwas kaputt macht. Eine falsche Bemerkung in einem Test (K-R4-2) und ein irreführender Satz in der Funktionsliste (gehört zu F1).

---

## 2. `ios/App/App/KaufPlugin.swift`, Zeile für Zeile

Eingestellt sind: `xcode: latest` (`codemagic.yaml`, Zeile 18), `IPHONEOS_DEPLOYMENT_TARGET = 15.0` und `SWIFT_VERSION = 5.0` an allen Stellen in `project.pbxproj`. Es gibt keine Einstellung für strenge Nebenläufigkeit und keine für „Standard-Hauptthread“. Abgeglichen habe ich mit Capacitor 8.5.0 (`node_modules/@capacitor/ios`) und Apples Doku-Daten (developer.apple.com, JSON der Doku-Seiten).

### Was ich geprüft habe

| Stelle | Ergebnis |
|---|---|
| Z. 3 `import UIKit` | nötig für `UIWindowScene` und `UIApplication`. ✓ |
| Z. 43 `notifyListeners(_:data:retainUntilConsumed:)` | Gibt es genau so in `CAPPlugin.h`, Zeile 23. ✓ |
| Z. 114–123 `@MainActor private func aktuelleSzene()` | `bridge` ist `CAPBridgeProtocol?`, darin steht `viewController: UIViewController?` (`CAPBridgeProtocol.swift`, Zeile 6). `viewController?.view.window?.windowScene` ist gültige Schreibweise: `view` ist `UIView!` und wird in der Kette von selbst ausgepackt. `connectedScenes` und `activationState` gibt es ab iOS 13. Der Zugriff auf Fenster läuft auf dem Hauptthread, wie UIKit es verlangt. ✓ |
| Z. 128 `Task { @MainActor in … }` | Erlaubte Schreibweise. `Task` lässt `self` ohne „self.“ zu, deshalb ist der Aufruf `aktuelleSzene()` ohne „self.“ in Ordnung. `call` wird in den Task mitgenommen. Bei Swift 5 ohne strenge Prüfung meldet der Übersetzer dafür nichts, so wie schon bei `status()` und `produkt()`. ✓ |
| Z. 136–141 `let ergebnis: Product.PurchaseResult` + `if #available(iOS 17.0, *), let szene = …` | Erst Typ angeben und dann in beiden Zweigen setzen ist erlaubt. `#available` darf mit Komma und `let` in einer Bedingung stehen. Der Typname `Product.PurchaseResult` stimmt. ✓ |
| Z. 138 `purchase(confirmIn: szene)` | Laut Apple: `@MainActor func purchase(confirmIn scene: some UIScene, options: Set<Product.PurchaseOption> = [])`, ab iOS 17.0, nicht veraltet. Es gibt noch eine Form mit `UIViewController` (ab iOS 18.2). Die passt aber nicht zu `UIWindowScene`, deshalb ist der Aufruf eindeutig. Aufgerufen wird nur innerhalb von `#available(iOS 17.0, *)` und auf dem Hauptthread. ✓ |
| Z. 140 `purchase()` | Laut Apple ab iOS 15.0, ebenfalls `@MainActor`, **nicht veraltet**. Also auch keine Warnung bei iOS 15/16. ✓ |
| Rest (status, produkt, wiederherstellen) | seit Runde 3 unverändert und dort schon geprüft. ✓ |

**Mein Urteil:** Ich sehe keine Stelle, an der Xcode abbrechen müsste. Aber: Die Datei ist noch nie übersetzt worden, und ich kenne die genaue Xcode-Version nicht, die „latest“ am Tag des Laufs liefert.

### Kann eine aufgehobene, alte Kauf-Meldung später einen falschen Stand setzen?

In den Capacitor-Quellen nachgelesen (`CAPPlugin.m`, Zeilen 42–94):
- Capacitor hebt **alle** Meldungen auf, in der richtigen Reihenfolge (eine Liste, nicht nur die letzte).
- Beim ersten `addListener("kaufGeaendert")` stellt es alle zu und leert die Liste. Später kommt nichts Altes mehr nach.
- In `src/pro.js` meldet `starte()` zuerst den Hörer an (Zeile 286) und fragt erst danach `status()` ab (Zeile 292). Beide Aufrufe laufen in Capacitor 8 nacheinander über dieselbe Kette (`loadPluginImplementation().then`, `@capacitor/core`). Die alten Meldungen kommen also vor der frischen Statusabfrage an.

Was eine alte Meldung bewirken kann:
- **„Kauf aktiv“:** Sie setzt `kauf = true`. Das stimmt, denn Apple schickt sie nur für eine echte, signierte Transaktion ohne Widerruf.
- **„widerrufen“:** Sie setzt `kauf = false`. Kauft jemand danach neu, setzen die Statusabfrage beim Start und der Kauf selbst `kauf = true` wieder.
- **Bestandskäufer sind nie betroffen:** `bestand` wird von keiner Meldung angefasst (`fuehreZusammen`, Zeilen 147–155).

**Ergebnis:** Kein dauerhaft falscher Stand. Ein Sonderfall ist rein theoretisch: Apple meldet erst zu einem alten Kauf eine Erstattung und erst danach einen neuen Kauf. Dann könnte bis zum nächsten Start „kostenlos“ angezeigt werden. Das ging aber schon ohne Aufheben so und ist nicht neu.

**Kleinigkeit K-R4-1 (schon im Fix-Bericht genannt):** Die Meldung kommt aus einem Hintergrund-Task (`Task.detached`). `addListener` läuft auf Capacitors eigener Warteschlange. Beide fassen dieselbe Liste an, und die ist nicht gegen gleichzeitigen Zugriff geschützt. Folge: Kommt genau in der Millisekunde des App-Starts eine Kauf-Meldung, kann die App im schlimmsten Fall abstürzen. Das ist sehr unwahrscheinlich, und beim nächsten Start ist alles gut (die Statusabfrage liest den Kauf). Gleichzeitiges Lesen gab es auch vorher schon. Nichts tun, nur im TestFlight-Test die Augen offen halten.

---

## 3. `codemagic.yaml`

**Einrückung und Schreibweise:** Die Datei hat keine Tabs und keine Windows-Zeilenenden. Der Schritt steht mit 8 Leerzeichen, der Skriptblock mit 10, die neuen Zeilen genauso. Weil es hier kein YAML-Programm gibt, habe ich den Block mit einem kleinen eigenen Skript (Scratchpad) nach den YAML-Regeln für `|` herausgeschnitten. Mit `bash -n` geprüft: Syntax in Ordnung.

**Nachgespielt in Git Bash** (aus dem Projektordner, mit dem echten `project.pbxproj`):

| `CM_BRANCH` | Ergebnis |
|---|---|
| `update-2.1.0` (bash und sh) | läuft durch, zeigt 2.1.0 / 6, Exit 0 ✓ |
| `master` | „Falscher Branch (master) … Abbruch.“, Exit 1 ✓ |
| leer / gar nicht gesetzt | Abbruch, Exit 1 ✓ |
| `update-2.1.0 ` (Leerzeichen), `Update-2.1.0`, `update-2.1.0-x` | Abbruch, Exit 1 ✓ |

Das Skript selbst tut also genau, was es soll. **Aber:** siehe F1.

---

## 4. Store-Bundle `builds/AboWarnerPro-2.1.0-release-vc5.aab`

Selbst entpackt (neuer Ordner im Scratchpad) und mit `aapt2`, `dexdump`, `jarsigner` und `keytool` gelesen:

| Prüfung | Ergebnis |
|---|---|
| SHA-256 | 60c822bd…27a0ea, wie im Fix-Bericht ✓ |
| versionCode / Version | **5 / „2.1.0“** ✓ |
| Kauf-Test-Schalter | `"kaufTest"` mit `const/4 v3, #int 0` = **aus** ✓ |
| Neues Datum | `Date.UTC(2027, 0, 11, 12, 0, 0)` und `Date.UTC(2026, 0, 1, 0, 0, 0)` drin, alter Wert `Date.UTC(2027, 1, 1` **0-mal** ✓ |
| Neue Build-Regel | `/^\s*(\d+)\s*$/` drin, die alte Regel mit Punkt 0-mal ✓ |
| Web-Teil = heutiger Code | Ich habe `src/` vom Stand 5f5cd4e mit denselben Einstellungen wie `build.mjs` ins Scratchpad gebündelt: **byte-gleich** mit `index.js` im Bundle. `index.html` und `style.css` sind ebenfalls gleich. ✓ |
| Berechtigungen | BILLING, ACCESS_NETWORK_STATE, POST_NOTIFICATIONS, RECEIVE_BOOT_COMPLETED, WAKE_LOCK, eigene Empfänger-Berechtigung. **INTERNET 0-mal** ✓ |
| Signatur | „JAR-Datei verifiziert“, Zertifikat SHA-256 19:72:C2:4C:…:22:04:2B, wie bisher ✓ |

Hinweis: Das Bundle ist von 09:44, der Commit von K2 von 09:46. Das ist kein Fehler, denn der Inhalt ist nachweislich der heutige Stand (Vergleich oben).

---

## 5. Tests und Git-Stand

- `npm test`: **406 Tests, 406 bestanden, 0 Fehler** (etwa 6 Sekunden).
- `update-2.1.0`: hier und auf GitHub **5f5cd4e** (`git fetch` und `git ls-remote`, nur gelesen) ✓
- Im Code (`src/`) und in allen eingecheckten Dateien gibt es keine offenen Änderungen ✓

**Was herumliegt (nicht eingecheckt):**
- `PRUEFBERICHT-2.1.0.md`, `PRUEFBERICHT-2.1.0-RUNDE2.md`, `PRUEFBERICHT-2.1.0-RUNDE3.md`. Die Funktionsliste verweist auf diese Berichte, in Git fehlen sie aber. Dazu kommt jetzt dieser Bericht.
- `store-assets/google-uebersetzungen/` (EN, ES, FR, PT als .txt, dazu `kopieren.html`)
- `store-screenshots/` (`_alt-2026-11-22`, `_neu-2026-12-01`)

Kein Code ist dabei. Ob das so bleiben soll oder eingecheckt wird, entscheidet Jens. Ich habe nichts angefasst.

**Außerdem:** Das lokale `master` (4dbe95e) ist **11 Commits weiter** als `master` auf GitHub (65e59ed). Es sind nur Änderungen an `FUNKTIONSLISTE.md` (zum Beispiel „EU-Hinweis entfernt“ und Store-Badges). Die `codemagic.yaml` ist in beiden gleich alt. Für 2.1.0 ist das egal. Die Sicherung auf GitHub ist aber nicht aktuell.

---

## Funde

### F1: Der Branch-Check wirkt nicht beim Start auf `master` (vorher beachten)

**Datei:** `codemagic.yaml` (Branch `update-2.1.0`, Zeilen 46–53) und `FUNKTIONSLISTE.md` (Zeile „Seit 22.12.2026 bricht der Prüfschritt bei einem anderen Branch selbst ab“)

**Was falsch ist:** Codemagic baut mit der `codemagic.yaml` des Branches, den man beim Start wählt. Beleg aus diesem Projekt: Den Ablauf `ios-update-2-0-3` gibt es nur in den Branches `update-2.0.3` und `update-2.1.0`, nicht auf `master`. Laut Funktionsliste wurde er trotzdem gestartet. In der Codemagic-Doku steht nur „Branch und Ablauf im Startfenster wählen“, ausdrücklich beschrieben ist es dort nicht.

Wählt Jens also aus Versehen `master`, läuft die `master`-Fassung von „iOS – Build, Sign & TestFlight“. Dort steht kein Branch-Check und kein Versions-Check, sondern noch „Build-Nummer hochzählen“ (`master:codemagic.yaml`, Zeile 37–47). Der neue Check läuft nur, wenn der Branch sowieso `update-2.1.0` ist. Gefährlich wird es erst bei Branches, die später von `update-2.1.0` abzweigen, oder nach dem Merge. Dort bricht er ab, wie im Fix-Bericht schon vermerkt.

**Folge:** Der Fall aus Runde 3 (V2) ist genauso offen wie vorher. Ein Start auf `master` baut 2.0.3 mit der nächsten freien Nummer und lädt sie in TestFlight. Käufern schadet das nicht, solange der Build nicht eingereicht wird. Aber ein falscher Build liegt dann in TestFlight. Der Satz in der Funktionsliste wiegt in falscher Sicherheit.

**Was tun:**
- Beim Start weiter selbst **`update-2.1.0`** wählen.
- Den Satz in der Funktionsliste richtigstellen: Der Check schützt nur auf Branches, deren `codemagic.yaml` ihn enthält.
- Wer `master` wirklich absichern will, muss den Check auch in die `master`-Fassung bringen. Das widerspricht aber der Regel „master unangetastet“. Entscheidung Jens.

### K-R4-1: Gleichzeitiger Zugriff auf Capacitors Meldungsliste (Kleinigkeit)

**Datei:** `ios/App/App/KaufPlugin.swift`, Zeile 34–43. Einzelheiten stehen in Abschnitt 2. Folge: höchstens ein seltener Absturz genau beim Start, danach ist alles richtig. Nichts tun.

### K-R4-2: Falscher Kommentar im neuen Test (Kleinigkeit)

**Datei:** `tests/pro.test.js`, Zeile 486

Der Kommentar sagt „0 nicht über die Grenze hinaus“. Ein Test für „0“ fehlt aber, und der Code zählt „0“ als bezahlten Build (0 ≤ 5). Apple vergibt keinen Build „0“, weil Codemagic immer ab 1 gezählt hat. Folge: keine, nur ein irreführender Satz. Wer es sauber will, streicht den Halbsatz oder lässt nur 1–5 gelten.

### Nicht neu, nur zur Erinnerung

- Den Kauf ab iOS 17 im aktuellen Fenster habe ich nur gelesen. Ob Apples Kauf-Fenster wirklich erscheint, zeigt erst TestFlight.
- K1 und K3 bleiben, wie Jens entschieden hat.

---

## Geprüft

- Den ganzen Diff 39b40ec..5f5cd4e selbst gelesen, dazu `src/pro.js` ganz (Start, Hörer, Zusammenführen, Kauf, Wiederherstellen) und `src/api.js` (Anbindung).
- `KaufPlugin.swift` Zeile für Zeile, gegen Capacitor 8.5.0 (`CAPPlugin.h`, `CAPPlugin.m`, `CAPBridgeProtocol.swift`, `CapacitorBridge.swift`, `@capacitor/core` `addListener`) und Apples Doku-Daten zu allen 4 Formen von `purchase`.
- Swift-Einstellungen in `project.pbxproj` und `xcode: latest` in `codemagic.yaml`.
- `codemagic.yaml`: Tabs, Zeilenenden und Einrückung. Den Skriptblock herausgeschnitten, mit `bash -n` geprüft und mit 7 Branch-Werten in bash und sh nachgespielt. Die `master`-Fassung und die Abläufe je Branch verglichen.
- Bundle vc5: entpackt. Manifest mit `aapt2`, übersetzter Code mit `dexdump`, Signatur mit `jarsigner`/`keytool` gelesen, Web-Teil byte-genau gegen den heutigen Stand.
- Prüfnotiz gegen `en.js`/`de.js`, Zeichen gezählt.
- `npm test`: 406 von 406. `git status`, `git fetch`, `git ls-remote` (nur gelesen).

## Nicht geprüft (konnte ich nicht)

- **Ob `KaufPlugin.swift` wirklich übersetzt:** kein Mac. Welche Xcode-Version „latest“ beim Lauf liefert, weiß ich nicht. Erst der Codemagic-Lauf zeigt es.
- **Echtes Verhalten auf dem iPhone:** ob das Kauf-Fenster im richtigen Fenster erscheint und ob aufgehobene Meldungen (zum Beispiel eine freigegebene Kaufanfrage der Familie) ankommen.
- **Codemagic selbst:** nicht gestartet. Dass die `codemagic.yaml` aus dem gewählten Branch kommt, schließe ich aus der Projektgeschichte (`ios-update-2-0-3`). In der Doku steht es nicht ausdrücklich. Ob Codemagic nach einem abgebrochenen Skript sicher nichts zu App Store Connect hochlädt, sagt die Doku auch nicht wörtlich. Es gibt dann aber kein Paket zum Hochladen.
- **Ob Codemagic die Skripte mit bash oder sh ausführt:** nicht in der Doku gefunden. Der Check läuft in beiden gleich.
- **App Store Connect und Play Console:** nicht angesehen.
- **Bundle vc5 auf einem Handy:** nicht installiert. Test-Bundle vc4 nicht geprüft (nicht verlangt).
