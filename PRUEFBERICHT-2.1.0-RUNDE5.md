# Prüfbericht 2.1.0, Runde 5: letzte Prüfung vor dem iPhone-Build

Stand: 22.12.2026 · Lilly (unabhängige Prüfung, die Änderung ist nicht von mir) · Branch `update-2.1.0`, Stand cb1d15b
Am Projekt nichts geändert, nichts gebaut, nichts hochgeladen. K1 und K3 sind entschieden und kein Fund.

## Ergebnis

**Kein Fehler gefunden. Aus meiner Sicht ist alles bereit für den Codemagic-Lauf „iOS – Build, Sign & TestFlight“ auf `update-2.1.0`.**

Ob `KaufPlugin.swift` wirklich übersetzt, zeigt nur der Mac. Den wichtigsten offenen Punkt aus Runde 4 habe ich aber diesmal belegt, nicht nur gelesen: die Sichtbarkeit von `dispatchQueue` im Capacitor, das Xcode tatsächlich verwendet (siehe 2).

## 1. Diff seit 5f5cd4e

7 Commits, 16 Dateien. **An der App hat sich nur `ios/App/App/KaufPlugin.swift` geändert** (+20 / −4).
- Unverändert sind `src/`, `android/`, `codemagic.yaml`, `SceneDelegate.swift`, `project.pbxproj`, `package.json` und `capacitor.config.json`.
- Alles andere sind Berichte, die Funktionsliste, Store-Texte, das Prüfbild (`store-assets/apple-review/`) und ein Werkzeug (`tools/apple-pruefbild.mjs`). Das Werkzeug ist nicht Teil des Builds (`npm run build` startet nur `build.mjs`).
- In `tests/pro.test.js` ist nur ein Kommentar geändert.

## 2. `KaufPlugin.swift`, `meldeKaufGeaendert`

**Welches Capacitor Xcode benutzt:** Das Projekt bindet Capacitor über Swift Package Manager ein (`ios/App/CapApp-SPM/Package.swift`), nicht über `node_modules`. Es ist `capacitor-swift-pm` in genau Version 8.5.0, als fertig übersetztes Paket (`Capacitor.xcframework`). Ich habe genau dieses Paket von GitHub ins Scratchpad geladen. Seine SHA-256 (357220fe…bba25130) stimmt mit der Prüfsumme in dessen `Package.swift` überein. Darin habe ich die öffentliche Schnittstelle (`arm64-apple-ios.swiftinterface`) gelesen.

**Übersetzt es? Ich sehe nichts, was dagegen spricht:**

| Stelle | Beleg | |
|---|---|---|
| `self.bridge` | `CAPPlugin.h` im Paket: `@property (weak, nullable) id<CAPBridgeProtocol> bridge`, in Swift also `CAPBridgeProtocol?` | ✓ |
| `as? CapacitorBridge` | Schnittstelle Zeile 518: `@objc open class CapacitorBridge : NSObject, CAPBridgeProtocol`. Die Umwandlung von einem optionalen Protokoll in eine öffentliche Klasse ist erlaubt. | ✓ |
| `.dispatchQueue` | Schnittstelle Zeile 572: `open var dispatchQueue: Dispatch.DispatchQueue { get }`. Von außen lesbar. | ✓ |
| `notifyListeners(_:data:retainUntilConsumed:)` | `CAPPlugin.h` im Paket, Zeile 23 | ✓ |
| `[weak self]` und `self?.` | übliche Schreibweise. Mit Swift 5 ohne strenge Nebenläufigkeits-Prüfung meldet der Übersetzer nichts für `daten` im Hintergrund-Abschnitt. | ✓ |
| Mindest-iOS 15 | Das Paket ist selbst für `ios15.0` übersetzt (`swift-module-flags`), mit Swift 6.2 im Modus Swift 5. Es werden keine neueren Befehle benutzt. | ✓ |
| `private func` aus `Task.detached` aufrufen | gleiche Klasse, mit `self?.`. Das ist erlaubt. | ✓ |

**Kann eine Meldung verloren gehen?** Nein, im normalen Betrieb nicht.
- Klappt die Umwandlung nicht, wird direkt gesendet.
- `retainUntilConsumed: true` bleibt. Hört die Seite noch nicht zu, hebt Capacitor die Meldung auf.
- Verloren ginge sie nur, wenn das Plugin vor dem Senden freigegeben würde (schwaches `self`). Das Plugin lebt aber so lange wie die Bridge, und ohne Plugin gibt es auch keinen Zuhörer.

**Kann eine Meldung doppelt kommen?** Nein. Es gibt entweder den Weg über die Warteschlange oder den direkten Weg, nie beide. Die Warteschlange arbeitet der Reihe nach, die Reihenfolge der Meldungen bleibt also erhalten.

**Kann ein Absturz entstehen?**
- **Hängen:** Nein, es wird nur `async` benutzt, nirgends `sync`.
- **Thread:** `notifyListeners` darf auf der Warteschlange „bridge“ laufen. Die Antwort an die Seite wechselt Capacitor selbst auf den Hauptthread (`CapacitorBridge.swift`, `DispatchQueue.main.async`).
- **Gleichzeitiger Zugriff mit `addListener`:** behoben. Beides läuft jetzt auf derselben Warteschlange (`handleJSCall`, Zeile 505).
- **Rest, nicht neu und kein Fund:** Lädt die Seite neu (`reset()` → `removeAllPluginListeners()`, auf dem Hauptthread, `WebViewDelegationHandler.swift`) genau in dem Moment, in dem Apple eine Kauf-Meldung schickt, greifen weiterhin zwei Threads auf dieselbe Liste zu. Das gilt in Capacitor für jedes Plugin und war schon vorher so. Es ist sehr unwahrscheinlich, und beim nächsten Start liest `status()` den Kauf wieder richtig.

## 3. Bereit für Codemagic

| Prüfung | Ergebnis |
|---|---|
| Version / Build in `project.pbxproj` | überall `MARKETING_VERSION = 2.1.0` und `CURRENT_PROJECT_VERSION = 6` (je 2 Stellen). `Info.plist` übernimmt beide Werte. `package.json`: 2.1.0. | ✓ |
| Prüfschritt aus `codemagic.yaml` | Seit Runde 4 unverändert. Mit `CM_BRANCH=update-2.1.0` in Git Bash nachgespielt: Er läuft durch (2.1.0 / 6, Exit 0). | ✓ |
| GitHub | `update-2.1.0` hier und auf GitHub **cb1d15b** (nach `git fetch`) | ✓ |
| Nicht eingecheckt | nur `store-screenshots/`, mit Absicht (Entscheidung Jens). Sonst nichts offen. | ✓ |

Beim Start in Codemagic weiterhin selbst **`update-2.1.0`** wählen (Runde 4, F1).

## 4. Tests

`npm test`: **406 von 406 grün**, 0 Fehler.

## Nicht geprüft

- **Das Übersetzen selbst:** kein Mac. Erst der Codemagic-Lauf zeigt es. Belegt sind die Schreibweisen gegen die echte Capacitor-Schnittstelle 8.5.0.
- **Welche Xcode-Version „latest“ liefert.** Das Capacitor-Paket ist mit Swift 6.2 gebaut. Ein älteres Xcode als 26 könnte es nicht lesen, das betrifft aber jedes Capacitor-8.5-Projekt und nicht diese Änderung.
- **Verhalten auf dem iPhone** (Kauf-Meldungen, Kauf-Fenster): erst im TestFlight-Test.
