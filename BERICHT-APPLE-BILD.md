# Bericht: K-R4-1, Sicherung von master und das Prüfbild für Apple

Stand: 22.12.2026 · Lilly · Branch `update-2.1.0`
`src/` ist unverändert. vc5 ist nicht neu gebaut, iOS nicht gebaut. Nichts gemergt, nichts in die Stores geladen.

## Kurzfassung

| Punkt | Stand |
|---|---|
| 1. K-R4-1: Meldung über die Warteschlange „bridge“ | **eingebaut** (noch nicht übersetzt, erst bei Codemagic) |
| 2. `master` zu GitHub | **gepusht** (65e59ed → 4dbe95e, ohne Force) |
| 3. Funktionsliste, Tests, Commit, Push | **erledigt**, 406 von 406 grün |
| 4. Prüfbild Kauf-Fenster, englisch | **fertig**: `store-assets/apple-review/pro-fenster-en.png` |

## 1. K-R4-1 (`ios/App/App/KaufPlugin.swift`)

**Vorher in den Quellen nachgesehen** (Capacitor 8.5.0):
- `bridge` ist im Plugin `id<CAPBridgeProtocol>` (`CAPPlugin.h`, Zeile 12). In `CAPBridgeProtocol` gibt es keine `dispatchQueue`. Die Warnung war also richtig.
- `CapacitorBridge` ist `open class` (Zeile 22). `dispatchQueue` ist `open private(set)` (Zeile 127). Die Eigenschaft ist damit von außen lesbar, ändern kann man sie nicht.
- `handleJSCall` führt jeden Aufruf aus der App-Seite auf genau dieser Warteschlange aus (Zeile 505), also auch `addListener`.

**Umgesetzt:**
- Neue Hilfsfunktion `meldeKaufGeaendert(_:)`. Sie holt `(self.bridge as? CapacitorBridge)?.dispatchQueue` und sendet darauf, mit schwachem `self` und `retainUntilConsumed: true`.
- Klappt die Umwandlung nicht, sendet sie wie bisher direkt. So geht keine Meldung verloren.
- Der Hörer auf `Transaction.updates` bleibt in `load()`, `finish()` bleibt ebenfalls.

**Folge:** Meldung und Anmelden laufen nacheinander auf derselben Warteschlange. Dadurch greifen sie nicht mehr gleichzeitig auf Capacitors Listen zu.

**Nicht geprüft:** Ob es übersetzt. Dafür gibt es hier keinen Mac, das zeigt erst der Codemagic-Lauf.

## 2. `master` gesichert

- Vor dem Push habe ich alle neuen Zeilen in `FUNKTIONSLISTE.md`, `CLAUDE.md` und `store-assets/store-texte.md` durchsucht: nach Passwort, Token, Schlüssel, Keystore, privaten Schlüsseln, E-Mail-Adressen und Links. Es gab keinen Treffer.
- `CLAUDE.md` enthält nur die Marken-Regel.
- Der Push war ein normaler Fast-Forward, ohne Force. GitHub zeigt jetzt 4dbe95e, gleich wie hier. Nichts gemergt.

## 3. Funktionsliste, Tests, Commits

- `FUNKTIONSLISTE.md`: K-R4-1 als umgebaut eingetragen, `master` als gesichert, das Prüfbild als erledigt.
- `npm test`: 406 von 406 grün.
- Den Diff vor jedem Commit selbst gelesen.
- Gepusht auf `update-2.1.0`.

## 4. Prüfbild für Apple

**Apples Vorgaben** (App Store Connect Help, Seite „In-App Purchase information“):
- Das Bild zeigt den angebotenen Kauf deutlich.
- Es dient nur der Prüfung und wird nicht im App Store gezeigt.
- Es muss einer der Screenshot-Vorgaben entsprechen, die die App unterstützt.
- Es lässt sich ersetzen, aber nicht löschen.
- Ein eigenes Pixelmaß nennt Apple dort nicht. Die allgemeinen Screenshot-Vorgaben verlangen JPEG oder PNG ohne Alpha-Kanal und Transparenz.

Ich habe deshalb das Format der vorhandenen iPhone-Screenshots genommen: 6,9 Zoll, 1320 × 2868.

Die Seiten habe ich über einen Abruf gelesen. Die Sätze oben sind eine Zusammenfassung davon, nicht wörtlich zitiert. Vor dem Hochladen zeigt App Store Connect selbst, ob das Bild angenommen wird.

**Fertiges Bild:** `store-assets/apple-review/pro-fenster-en.png`
- PNG, 1320 × 2868, RGB **ohne Alpha**
- SHA-256 61858bd8…daeae57

**Was es zeigt:** Das Kauf-Fenster der App auf Englisch:
- „Unlimited subscriptions with Pro“
- „Unlock unlimited – €4.99“, „Restore purchases“, „Not now“

Dahinter liegt unscharf die Hauptseite mit 3 neutralen Einträgen: „Gym membership“, „Cloud storage“, „Phone plan“. Oben ist eine neutrale Statusleiste mit 9:41 Uhr.

**Wie es entstanden ist (die App ist unverändert):**
- Neues Skript `tools/apple-pruefbild.mjs`. Es nimmt das fertige `www/`, das byte-gleich mit dem heutigen Stand ist (in Runde 4 geprüft), und lädt es in Chrome im iPhone-Format.
- Vor dem Laden der Seite setzt es im Browser die Plattform „ios“ und einen nachgebauten App Store.
- Der nachgebaute App Store antwortet wie Apples Testumgebung: Beleg „Sandbox“, also kostenlos. Als Preis liefert er „€4.99“.
- Dann legt das Skript 3 Einträge an und tippt auf „New subscription“. Das Kauf-Fenster der App öffnet sich wie beim 4. Eintrag.

**Geprüft:**
- Das Skript prüft selbst:
  - Stand „kostenlos“ und genau 3 Einträge.
  - Das Fenster ist ganz im Bild, alle 3 Knöpfe sind aktiv und nicht abgeschnitten, das Formular ist nicht offen.
  - Keine echten Marken auf der ganzen Seite, keine Fehler in der Seite.
  - Größe genau 1320 × 2868.
- Die Reihenfolge der Aufrufe war `addListener`, dann `status`, dann `produkt`, wie in `pro.js` vorgesehen.
- **Ich habe das Bild selbst angesehen:** Alle Texte sind vollständig und scharf, die Ränder sind frei, und es steht nichts darin, was nicht in der App steht.

**Bitte beachten:**
- **Preis:** Im echten Gerät kommt der Preis aus dem App Store, in der Schreibweise des jeweiligen Landes. „€4.99“ ist der geplante Basispreis von 4,99 € in englischer Schreibweise. Welchen Betrag und welche Schreibweise der Prüfer in seinem Land sieht, weiß ich nicht. Für die Prüfung ist das unerheblich, gezeigt werden soll das Angebot.
- **Die Einträge im Hintergrund** sind in US-Dollar, der Preis in Euro. Das ist durch die Unschärfe kaum zu sehen und stört die Aussage nicht.
- Das Bild stammt aus dem Browser, nicht von einem iPhone. Schrift und Ränder können auf dem Gerät leicht anders aussehen. Nach dem iPhone-Test in TestFlight vergleiche ich es mit dem echten Fenster. Ersetzen lässt es sich jederzeit.
- Hochladen in App Store Connect macht Jens (oder ich per API, nur auf ausdrücklichen Auftrag).

## Nicht geprüft

- Ob `KaufPlugin.swift` übersetzt (kein Mac).
- Ob App Store Connect das Bild annimmt (nicht hochgeladen).
- Wie das Kauf-Fenster auf einem echten iPhone aussieht.
