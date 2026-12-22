# Bericht: Korrekturen aus Prüfung Runde 4

Stand: 22.12.2026 · Lilly · Branch `update-2.1.0`
Grundlage: PRUEFBERICHT-2.1.0-RUNDE4.md. `src/` ist unverändert. Das Android-Bundle vc5 ist nicht neu gebaut. iOS ist nicht gebaut. Nichts gemergt, nichts in die Stores geladen.

## Kurzfassung

| Punkt | Stand |
|---|---|
| 1. K-R4-1 Hörer erst in `status()` starten | **nicht umgebaut**: Eine Annahme stimmt nicht (siehe unten) |
| 2. K-R4-2 Kommentar im Test | **behoben** |
| 3. F1 Satz in der Funktionsliste | **behoben** |
| 4. Sicherung | **eingecheckt** (Berichte, `store-assets/google-uebersetzungen/`). `master` **nicht gepusht**, weil dort mehr abweicht als `FUNKTIONSLISTE.md` |

**Tests:** 406 von 406 grün.

## 1. K-R4-1: nicht umgebaut

**Annahme A: Werden offene Käufe auch an einen später gestarteten Hörer geliefert? Stimmt nicht.**

Apples Doku zu `Transaction.updates` (developer.apple.com, Doku-Daten der Seite) sagt wörtlich:
- „If your app has unfinished transactions, the `Transaction.updates` listener receives them once, immediately after the app launches. Without the `Task` to listen for these transactions, your app may miss them.“
- „The `Transaction.updates` listener receives unfinished transactions just once at app launch, but you can use the `Transaction.unfinished` listener to get your app's unfinished transactions at any time.“
- Apple verlangt: den Hörer „as soon as your app launches“ starten.

Ob ein Hörer, der erst einige Sekunden später startet, die offenen Käufe trotzdem bekommt, steht dort nicht. Apple warnt sogar, dass sie dann verloren gehen können. Die Annahme ist also nicht belegt. Deshalb habe ich, wie verlangt, nichts umgebaut.

Was passieren könnte, wenn man es trotzdem umbaut: Eine Kaufanfrage der Familie wird freigegeben, während die App geschlossen ist. Beim nächsten Start würde sie dann womöglich nie abgeschlossen (`finish()` fehlt), und die App bekäme keine Meldung. Pro käme trotzdem, weil `status()` den Kauf aus `currentEntitlements` liest. Aber Apple würde die Transaktion immer wieder als offen führen, und Apple verlangt ausdrücklich, dass sie abgeschlossen wird.

**Annahme B: Ist `addListener` vor `status()` fertig? Stimmt.**

- In `@capacitor/core` laufen beide Aufrufe nacheinander über `loadPluginImplementation().then(...)`, in der Reihenfolge aus `pro.js` (erst `beiAenderung`, dann `status()`).
- In `CapacitorBridge.swift` (`handleJSCall`, Zeile 505) laufen alle Aufrufe über eine einzige Warteschlange `DispatchQueue(label: "bridge")` (Zeile 127). Diese Warteschlange arbeitet einen Aufruf nach dem anderen ab.
- `addListener` trägt den Hörer dort sofort ein (`CAPPlugin.m`, `addEventListener`). Erst danach beginnt `status()`.

**Vorschlag statt des Umbaus (nicht gebaut, Entscheidung Jens):**
- Den Hörer in `load()` lassen, so wie Apple es verlangt.
- Nur den Aufruf `notifyListeners(...)` mit `bridge?.dispatchQueue.async { ... }` auf dieselbe Warteschlange „bridge“ legen, auf der auch `addListener` läuft.
- Dann greifen Meldung und Anmelden nie gleichzeitig auf Capacitors Liste zu. `retainUntilConsumed: true` bleibt, damit frühe Meldungen nicht verloren gehen.

Das ist eine kleine Änderung in einer Zeile, sie muss aber wieder über Codemagic übersetzt werden. Bis dahin bleibt der Rest aus Runde 4: ein sehr seltener möglicher Absturz genau beim Start, danach stimmt alles.

## 2. K-R4-2: `tests/pro.test.js`, Zeile 487

Den Halbsatz „0 nicht über die Grenze hinaus“ gestrichen. Er stimmte nicht, denn der Code zählt „0“ als bezahlten Build. `src/pro.js` ist nicht geändert. In der Prüfung stand Zeile 486, der Kommentar steht aber in Zeile 487. Gemeint war dieselbe Stelle.

## 3. F1: `FUNKTIONSLISTE.md`

Den Satz „Seit 22.12.2026 bricht der Prüfschritt bei einem anderen Branch selbst ab“ ersetzt. Jetzt steht dort:
- Codemagic nimmt die `codemagic.yaml` des gewählten Branches.
- Der Branch-Check wirkt nur auf Branches, deren `codemagic.yaml` ihn enthält, also nicht auf `master`.
- Jens wählt `update-2.1.0` beim Start selbst. `master` bleibt unangetastet.

Weitere Änderungen an der Funktionsliste (nach der festen Regel, die Liste nach jedem Auftrag zu pflegen):
- K3 steht jetzt als **entschieden (bleibt so)** statt „Entscheidung offen“, zusammen mit K1.
- Neue Zeilen: Prüfung Runde 4, Korrekturen Runde 4, K-R4-1 offen (Vorschlag oben), lokales `master` nicht gepusht.

## 4. Sicherung

**Auf Zugangsdaten geprüft** (Suche nach Passwort, Token, Schlüssel, Keystore, privaten Schlüsseln, E-Mail und Ähnlichem, dazu die Treffer einzeln angesehen):
- In den Berichten steht nur der Dateiname `android\keystore.properties`, ohne Inhalt.
- Außerdem steht dort die Kennung des Apple-Schlüssels (737K3JKZZ7). Die steht schon in eingecheckten Dateien (`BERICHT-IOS-KAUF.md`, `FUNKTIONSLISTE.md`). Der Schlüssel selbst steht nirgends.
- In `store-assets/google-uebersetzungen/` stehen nur Store-Texte (EN, ES, FR, PT) und eine Kopierhilfe (`kopieren.html`). Die Kopierhilfe hat ein Skript, aber keine Links nach außen und keine Netzwerkaufrufe. Echte Marken stehen in keiner der Dateien.

**Eingecheckt in `update-2.1.0`:**
- `PRUEFBERICHT-2.1.0.md`, `PRUEFBERICHT-2.1.0-RUNDE2.md`, `PRUEFBERICHT-2.1.0-RUNDE3.md`, `PRUEFBERICHT-2.1.0-RUNDE4.md`
- `BERICHT-RUNDE4-FIX.md` (dieser Bericht)
- `store-assets/google-uebersetzungen/` (5 Dateien)
- Die übrigen `BERICHT-*`-Dateien und `PRUEFBERICHT-2.1.0-FIX.md` waren schon eingecheckt.

**Nicht eingecheckt:** `store-screenshots/`, wie verlangt.

**`master` nicht gepusht.** Das lokale `master` ist 11 Commits weiter als GitHub. Dabei weichen 3 Dateien ab, nicht nur eine:
- `FUNKTIONSLISTE.md`
- `CLAUDE.md` (7 Zeilen dazu)
- `store-assets/store-texte.md` (35 Zeilen geändert)

Die Bedingung „nur `FUNKTIONSLISTE.md`“ ist damit nicht erfüllt. Entscheidung Jens.

## Geprüft

- `npm test`: 406 von 406 grün.
- Den ganzen Diff vor dem Commit selbst gelesen: nur der Kommentar im Test, die Funktionsliste und neue Dateien. `src/`, `ios/`, `android/` und `codemagic.yaml` sind unverändert.
- Apples Doku zu `Transaction.updates`, `Transaction.unfinished` und `finish()`. Capacitor-Quellen (`@capacitor/core` `addListener`, `CapacitorBridge.swift`, `CAPPlugin.m`).

## Nicht geprüft

- Was ein später gestarteter `Transaction.updates`-Hörer auf einem echten iPhone wirklich bekommt. Das lässt sich nur auf dem Gerät zeigen, und Apples Doku rät davon ab.
- Der Vorschlag zu K-R4-1 ist nicht gebaut und nicht übersetzt.
