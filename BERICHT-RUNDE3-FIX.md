# Bericht: Korrekturen aus Prüfung Runde 3

Stand: 22.12.2026 · Lilly · Branch `update-2.1.0`
Grundlage: PRUEFBERICHT-2.1.0-RUNDE3.md. Der zweite Auftrag (alle Funde) ersetzt den ersten. K2 und K6 waren aus dem ersten Auftrag schon fertig und gehören hier dazu.

## Kurzfassung

| Punkt | Stand |
|---|---|
| K2 Build-Regel iPhone | **behoben** |
| K3 kaputte Statusdatei | **nicht eingebaut**: Ein echter Käufer könnte dabei Pro verlieren (Abschnitt K3). Entscheidung Jens |
| K4 Kauf-Fenster | **behoben** (ab iOS 17) |
| K5 Kauf-Meldung beim Start | **behoben** |
| K6 Prüfnotiz | **behoben** |
| V2 Codemagic-Branch | **behoben** |
| V1 Preis-Reihenfolge | **im Plan eingetragen** |
| K1 | bleibt, wie gewünscht |

- **Tests:** 406 von 406 grün (vorher 404; 2 neue Tests mit insgesamt 25 Prüfungen).
- **Store-Bundle vc5:** neu gebaut, das alte ist gelöscht. Im fertigen Bundle geprüft: alles in Ordnung (Abschnitt „Bundle“).
- **iOS:** nicht gebaut. Nichts gemergt, nichts hochgeladen.

## K2: Build-Regel nur bei reiner ganzer Zahl (`src/pro.js`)

- `buildNummer` nimmt jetzt nur noch eine reine ganze Zahl an („5“, auch mit Leerzeichen).
- Werte mit Punkt („1.0“, „2.0.1“, „2.1.0“, „5.0“) zählen nie als bezahlter Build.
- Die Erkennung über das Kaufdatum ist unverändert.

**Neue Tests** (`tests/pro.test.js`):

| Fall | Ergebnis |
|---|---|
| „2.1.0“ nach dem Stichtag | kostenlos |
| „2.0.1“ gekauft am 15.12.2026 | Pro |
| „3“ nach dem Stichtag | Pro |
| „6“ nach dem Stichtag | kostenlos |
| weitere Werte mit Punkt nach dem Stichtag: „1.0“, „2.0.1“, „5.0“, „1.“, „.5“, „3.1“ | kostenlos |
| „1“, „2“, „4“, „5“, „ 5 “ nach dem Stichtag | Pro |
| ohne Datum: „1.0“ und „2.1.0“ | kostenlos |
| ohne Datum: „4“ | Pro |
| Kaufdatum 15.12.2026 mit jeder Version (auch „2.1.0“, „6“, leer, fehlt) | Pro |
| ganzer Start: neuer Nutzer mit „2.1.0“ nach dem Stichtag | kostenlos |

**Verlieren echte Käufer dadurch Pro?** Nein. Ihr Kaufdatum liegt vor dem Stichtag, und das Datum entscheidet für sie. Swift schickt das Datum immer mit. Die Buildnummer zählt nur noch, wenn das Datum nach dem Stichtag liegt oder fehlt. Weggefallen ist nur „1.0“ ohne Datum, und diesen Wert liefert Apple nur in der Testumgebung.

## K3: Kaputte Statusdatei, nicht eingebaut

**Der gewünschte Umbau:** „Datei fehlt“ und „Datei kaputt“ unterscheiden. Bei „kaputt“ entscheidet nur der Store, die vorhandenen Abos zählen nicht.

**Dabei kann ein echter Käufer Pro verlieren:**

1. Ein Android-Käufer bekommt nach dem Stichtag ein neues Handy oder installiert die App neu.
2. Google stellt aus der Sicherung seine Abos und seine `pro-status.json` („Bestand“) wieder her.
3. Das erste Installationsdatum auf dem neuen Handy liegt nach dem Stichtag. Google kann auch nicht melden, dass er die App damals bezahlt hat. Für ihn gibt es also nur einen Nachweis: die Daten auf dem Gerät.
4. Sind jetzt `pro-status.json` und die Kopie im lokalen Speicher beide unlesbar, entscheidet nach dem Umbau nur der Store. Der sagt „kostenlos“, und der Käufer verliert Pro.

Dazu kommt: `dateien.lies` wirft auch bei einem **vorübergehenden** Lesefehler (`src/api.js`). Das sähe genauso aus wie „kaputt“. Würde die App dann den neuen Stand speichern, wäre der Bestand für immer weg.

Heute bekommt dieser Käufer über die vorhandenen Abos wieder Pro. Das ist genau der Fall K3, nur andersherum: Der Code kann einen neuen Nutzer mit kaputter Datei nicht von einem Käufer mit kaputter Datei unterscheiden.

**Deshalb nicht eingebaut**, wie verlangt.

**Mögliche Wege, Jens entscheidet:**
- **(a)** So lassen. Im Zweifel bekommt der Nutzer Pro. Der Fall ist sehr selten, weil die Kopie direkt nach der Datei geschrieben wird.
- **(b)** Nur auf dem iPhone einbauen. Dort hat jeder echte Käufer ab iOS 16 Apples Kaufbeleg mit dem Kaufdatum, und iOS 15 bleibt „unklar“ = Pro. Ich habe keinen iPhone-Fall gefunden, in dem ein Käufer verliert, habe es aber nicht gebaut. Dabei dürfte der neue Stand bei „kaputt“ nicht gespeichert werden, bevor der Store geantwortet hat.

## K4: Kauf-Fenster im aktuellen Fenster (`ios/App/App/KaufPlugin.swift`)

**In Apples Doku nachgelesen** (Doku-Daten von developer.apple.com):

| Form | Seit | Hinweis |
|---|---|---|
| `purchase(confirmIn: some UIScene, options:)` | **iOS 17.0** | `@MainActor` |
| `purchase(confirmIn: UIViewController, options:)` | iOS 18.2 | |
| `purchase(confirmIn: NSWindow, …)` | | nur macOS |

**Umgesetzt:**
- Ab iOS 17 nimmt die App die erste Form mit dem aktuellen Fenster. Das ist zuerst das Fenster der App-Ansicht (`bridge.viewController.view.window.windowScene`), sonst das aktive Fenster der App.
- Unter iOS 17 oder ohne Fenster nimmt sie wie bisher `purchase()`.
- Der Kauf läuft jetzt auf dem Hauptthread (`Task { @MainActor in … }`), weil Fenster und `purchase(confirmIn:)` das verlangen. Die Store-Abfragen warten dort nur, sie blockieren nichts.
- `import UIKit` ergänzt.

## K5: Kauf-Meldung direkt nach dem Start (`KaufPlugin.swift`)

**In den Capacitor-Quellen geprüft** (`node_modules/@capacitor/ios/Capacitor/Capacitor/CAPPlugin.m`):
- Mit `retainUntilConsumed: true` hebt Capacitor eine Meldung auf, solange noch niemand zuhört (Zeilen 82–94).
- Beim ersten `addListener` für dieses Ereignis stellt es alle aufgehobenen Meldungen zu und löscht sie (Zeilen 42–66).

Das löst das Problem. Die Meldung `kaufGeaendert` wird jetzt mit `retainUntilConsumed: true` gesendet. `pro.js` meldet seinen Hörer in `starte()` an und bekommt dann auch frühe Meldungen.

**Kleiner Rest, nicht geändert:** Capacitor schützt diese Liste nicht gegen gleichzeitigen Zugriff aus zwei Threads. Das ist bei Capacitors eigenen Plugins genauso. Geht etwas schief, fängt die Abfrage `status()` beim Start den Kauf trotzdem auf.

## K6: Prüfnotiz (`store-assets/pruefnotiz-2.1.0.md`)

Weg B steht jetzt genau wie in der App:
- Englisch: „Free version: X of 3 entries used (subscriptions and contracts).“
- Deutsch: „Kostenlose Version: X von 3 Einträgen genutzt (Abos und Verträge).“

Der englische Text hat jetzt 1922 Zeichen (höchstens 4000).

## V2: Codemagic prüft den Branch (`codemagic.yaml`)

- Die Branch-Variable heißt laut Codemagic-Doku („Built-in environment variables“) **`CM_BRANCH`**.
- Im vorhandenen Schritt „Version und Build prüfen“ steht jetzt am Anfang: Ist `CM_BRANCH` nicht `update-2.1.0`, bricht der Lauf ab.
- Es gibt keinen neuen Schritt, sonst ist nichts geändert.
- **Wichtig für später:** Wird 2.1.0 nach `master` gemergt, muss dieser Wert mitgeändert werden, sonst bricht der Lauf auf `master` ab.

## V1: Feste Preis-Reihenfolge (`PLAN-KOSTENLOS.md`, Abschnitt F, Punkt 6)

Eingetragen:
- Den Preis in einem Store erst auf 0 stellen, wenn 2.1.0 in genau diesem Store live ist, und spätestens am 10.01.2027.
- Der Grund steht dabei.
- Klappt das nicht: neues Datum, iOS Build 7, Android versionCode 6.

## Bundle `builds/AboWarnerPro-2.1.0-release-vc5.aab`

**Gebaut:**
- Altes vc5 gelöscht.
- In Git Bash `AWP_KAUF_TEST` und `AWP_TEST_STAND` gelöscht (sie waren vorher schon leer).
- `node build.mjs`, `npx cap sync android`, `./gradlew bundleRelease` → BUILD SUCCESSFUL, **keine** „ACHTUNG“-Zeile im Protokoll.

**Im fertigen Bundle geprüft** (entpackt in einem neuen Ordner im Scratchpad):

| Prüfung | Ergebnis |
|---|---|
| SHA-256 | 60c822bd…27a0ea |
| versionCode / Version | **5 / „2.1.0“** |
| Kauf-Test-Schalter | `"kaufTest"` mit `const/4 v3, #int 0` = **aus** |
| Datum | `Date.UTC(2027, 0, 11, 12, 0, 0)` und `Date.UTC(2026, 0, 1, …)` drin, alter Wert 0-mal |
| Neue Build-Regel | `/^\s*(\d+)\s*$/` drin; Web-Teil byte-gleich mit `www/index.js` |
| Berechtigungen | BILLING, ACCESS_NETWORK_STATE, POST_NOTIFICATIONS, RECEIVE_BOOT_COMPLETED, WAKE_LOCK, eigene Empfänger-Berechtigung. **INTERNET 0-mal** |
| Signatur | „jar verified“, Zertifikat 19:72:C2:4C:…:22:04:2B wie bisher |

Das Test-Bundle vc4 ist nicht neu gebaut (nicht verlangt).

## Geprüft

- 406 von 406 Tests grün.
- Den ganzen Diff selbst noch einmal gelesen: `src/pro.js`, `tests/pro.test.js`, `KaufPlugin.swift`, `codemagic.yaml`, Prüfnotiz und Plan.
- Swift-Schreibweisen gegen Apples Doku-Daten und die Capacitor-Quellen abgeglichen:
  - `notifyListeners(_:data:retainUntilConsumed:)`
  - `bridge?.viewController`
- Das Bundle wie in Runde 3 selbst ausgelesen.

## Nicht geprüft

- **Ob `KaufPlugin.swift` übersetzt:** kein Mac. Neu und noch nie übersetzt sind `Task { @MainActor in … }`, `purchase(confirmIn:)` mit `#available(iOS 17.0, *)` und `retainUntilConsumed`. Erst der Codemagic-Lauf zeigt es.
- Ob Apples Kauf-Fenster im echten Gerät im richtigen Fenster erscheint: erst im TestFlight-Test.
- Ob frühe Kauf-Meldungen wirklich ankommen (Familien-Kaufanfrage, die bei geschlossener App freigegeben wird): erst auf dem iPhone prüfbar.
- Der Branch-Abbruch bei Codemagic ist noch nie gelaufen. Ein YAML-Prüfprogramm gibt es auf diesem Rechner nicht. Die neuen Zeilen stehen mit derselben Einrückung im vorhandenen Skriptblock.
- Das neue vc5 ist nicht auf einem Handy installiert.
