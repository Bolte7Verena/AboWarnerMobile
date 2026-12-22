# Prüfbericht 2.1.0, Runde 3: Schlussprüfung vor dem iPhone-Build

Stand: 22.12.2026 · Lilly (unabhängige Prüfung, die letzte Änderung ist nicht von mir) · Branch `update-2.1.0`, Stand 39b40ec
Am Code nichts geändert, nichts gebaut, nichts hochgeladen. Das Store-Bundle habe ich nur im Scratchpad entpackt und gelesen.

## Kurzfassung

- **Kein Fehler im Code gefunden, der das Release blockiert.**
- **Tests:** 404 von 404 grün.
- **Bundle vc5:** Alles stimmt (versionCode 5, Schalter aus, neues Datum, kein Internet, gleiche Signatur). Der Web-Teil im Bundle ist genau der heutige `src/pro.js`.
- **KaufPlugin.swift:** Ich habe keinen Schreibfehler und keinen falschen Apple-Befehl gefunden. Es ist alles iOS-15-verträglich, das Plugin ist angemeldet, und der Eintrag in `project.pbxproj` ist vollständig. Feldnamen und Millisekunden passen genau zu `pro.js`. **Ob es wirklich übersetzt, zeigt erst der Mac bei Codemagic.**
- **Codemagic:** Baut 2.1.0 / Build 6 und bricht bei jeder anderen Nummer ab. Es prüft aber **nicht den Branch**. Den muss Jens beim Start selbst wählen.
- **Zwei Punkte zum Ablauf, vorher beachten** (kein Codefehler, aber echte Folgen für Käufer): Zeitplan und Preis-Umstellung (V1), Branch-Wahl bei Codemagic (V2).
- Dazu 6 Kleinigkeiten.

## Bewertung

| Stufe | Bedeutung |
|---|---|
| **Blockiert Release** | So nicht veröffentlichen |
| **Vorher beachten** | Vor dem Build bzw. vor der Umstellung klären oder richtig bedienen |
| **Kleinigkeit** | Kann so bleiben, gut zu wissen |

**Blockiert Release:** keiner gefunden.

---

## 1. Letzte Änderung: Stichtag und iPhone-Kaufbeleg (`src/pro.js`)

Ich habe `werteStoreAus`, `fuehreZusammen`, `berechnePro` und den ganzen Start (`starte`, `ladeZustand`, `hatAltdaten`) selbst gelesen. Dazu habe ich die Startreihenfolge in `src/index.js` gelesen. Mit einem eigenen Prüfskript (Scratchpad, nicht im Projekt) habe ich die Fälle nachgestellt.

### Kann ein echter bisheriger Käufer Pro verlieren?

**Durch die letzte Änderung: nein, ich habe keinen Weg gefunden.**

- Ein gespeicherter Bestand wird nie zurückgenommen. `fuehreZusammen` setzt `bestand` nur auf „ja“, nie auf „nein“. Nachgestellt: Bestand, danach Testbeleg und danach Widerruf → bleibt Pro.
- **Echter iPhone-Käufer (Nov. 2026 bis Stichtag):** Umgebung „Production“, Kaufdatum zwischen 01.01.2026 und der Grenze → Bestand. Die neue Regel ist für Käufer **großzügiger** als vorher: Früher zählte nur der genaue Text „Production“, jetzt alles außer „Sandbox“ und „Xcode“.
- Die neue Sperre „Kaufdatum am oder vor dem 01.01.2026“ kann keinen echten Käufer treffen. Die App ist erst seit Nov. 2026 bei Apple (2.0.1 veröffentlicht laut Arbeitsnotizen am 24.11.2026). In iCloud- und Dateien-App ist der Datenordner nicht freigegeben (`Info.plist` hat kein `UIFileSharingEnabled`).
- **Neues iPhone / Neuinstallation:** Apple liefert den Beleg mit dem ursprünglichen Kaufdatum erneut. Das passt.
- **Kein Beleg** (iOS 15, nicht angemeldet, offline): „unklar“ = Pro, wie entschieden.
- **Startreihenfolge geprüft:** `pro.starte()` läuft in `src/index.js` vor allem anderen, was etwas speichert. `initSprache()` liest nur. Die Erkennung „Daten einer älteren Version“ sieht also wirklich nur alte Daten.

**Bekannt und im Plan beschrieben, nicht neu:** Auf Android verliert ein Käufer den Bestand, wenn er die App nach dem Stichtag neu installiert und keine Google-Sicherung zurückkommt. Das gilt auch, wenn er bei Google gekauft, aber erst nach dem Stichtag zum ersten Mal installiert hat. Google bietet dafür keine Abfrage. Der Ausweg ist der Support mit der GPA-Nummer (PLAN-KOSTENLOS.md, Abschnitt Google, Punkt 3).

### Kann ein neuer Nutzer nach dem 10.01. Pro geschenkt bekommen?

**Bei richtigem Ablauf nur am 11.01. bis 12:00 UTC (K1, so gewollt).** Danach nicht, außer in den unten genannten Ablauf-Fällen (V1).

Nachgestellt:

| Fall | Ergebnis |
|---|---|
| iPhone neu, Kaufdatum 11.01.2027 12:00 UTC genau, Build 6 | kostenlos ✓ |
| iPhone neu, 12.01.2027, Build 6 | kostenlos ✓ |
| TestFlight: Sandbox, „1.0“, 2013 | kostenlos ✓ |
| Apple-Prüfer: Production, „1.0“, 01.08.2013 | kostenlos ✓ |
| Android neu, installiert 12.01.2027 | kostenlos ✓ (Tests) |
| Neu, frischer Start ohne alte Daten | kostenlos ✓ |
| Beleg-Fehler / iOS 15 | „unklar“ = Pro, nicht gespeichert (wie entschieden) |

---

## 2. `ios/App/App/KaufPlugin.swift`

Abgeglichen mit den Capacitor-8-Quellen in `node_modules/@capacitor/ios` und mit den StoreKit-2-Befehlen.

**In Ordnung:**

- **Apple-Befehle:** Jeder Befehl ist richtig geschrieben und wird richtig benutzt: `Transaction.updates`, `Transaction.currentEntitlements`, `Transaction.latest(for:)`, `Product.products(for:)`, `purchase()`, `AppStore.sync()`, `StoreKitError.userCancelled`, `AppTransaction.shared` mit `environment`, `originalAppVersion` und `originalPurchaseDate`. Auch die Fälle `.verified`/`.unverified` und `.success`/`.userCancelled`/`.pending` sind richtig, ebenso `@unknown default`.
- **iOS 15:** Alles außer `AppTransaction` gibt es ab iOS 15. `AppTransaction` (ab iOS 16) steht korrekt in `if #available(iOS 16.0, *)`. Für iOS 15 wird `belegStatus: "nichtVerfuegbar"` gesendet, und das ergibt in `pro.js` „unklar“ = Pro.
- **Capacitor-Schnittstelle:** Das Plugin ist aufgebaut wie `TextErkennungPlugin.swift`, das schon läuft: `CAPPlugin, CAPBridgedPlugin`, dazu `identifier`, `jsName = "Kauf"` und 4 Methoden. `call.reject(Text, Code, Fehler)` passt zur Signatur in `CAPPluginCall.swift`. `override func load()` passt zu `-(void)load` in `CAPPlugin.h`. `notifyListeners` darf aus dem Hintergrund aufgerufen werden, weil Capacitor selbst auf den Hauptthread wechselt (`CapacitorBridge.swift`).
- **Anmeldung:** In `SceneDelegate.swift` steht `bridge?.registerPluginInstance(KaufPlugin())` im `capacitorDidLoad()`, wie bei der Texterkennung. `registerPluginInstance` ruft `load()` auf. Der Kauf-Hörer startet also gleich beim Start, wie Apple es verlangt.
- **`project.pbxproj`:** Die Datei ist an allen 4 nötigen Stellen eingetragen: Build-Datei, Datei-Verweis, Gruppe „App“ und Quellen des App-Ziels (nicht des Test-Ziels). Die IDs `CAFE…01/02` sind eindeutig. Mindest-iOS ist 15.0, Swift 5.0, ohne strenge Nebenläufigkeits-Prüfung. Deshalb gibt es bei `Task { … call … }` keinen Übersetzungsfehler.
- **Feldnamen und Datum genau wie in `pro.js`:**

| Swift sendet | `pro.js` liest | |
|---|---|---|
| `kaufAktiv` (Bool), `widerrufen` (Bool) | `antwort.kaufAktiv === true/false`, `antwort.widerrufen === true` | ✓ |
| `belegStatus`: `ok` / `ungeprueft` / `fehler` / `nichtVerfuegbar` | nur `=== 'ok'` gilt als klar | ✓ |
| `beleg.umgebung` = `environment.rawValue` („Production“, „Sandbox“, „Xcode“) | klein geschrieben gegen `sandbox`, `xcode` | ✓ |
| `beleg.urspruenglicheVersion` = `originalAppVersion` (Text) | `buildNummer()` | ✓ |
| `beleg.urspruenglichesKaufdatum` = `timeIntervalSince1970 * 1000` | Millisekunden, `Number(...)` | ✓ Millisekunden |
| `produkt` → `{ preis }` | `antwort.preis` | ✓ |
| `kaufe` → `{ ergebnis: gekauft/abgebrochen/ausstehend/fehler }` | dieselben 4 Werte | ✓ |
| `wiederherstellen` → `{ kaufAktiv, widerrufen }` oder `{ abgebrochen: true }` | dieselben Felder | ✓ |
| Ereignis `kaufGeaendert` `{ kaufAktiv, widerrufen }` | `src/api.js` Zeile 73, `pro.js` `beiAenderung` | ✓ |

**Kleinigkeiten:** K4 und K5 unten.

---

## 3. Codemagic „iOS – Build, Sign & TestFlight“ (`codemagic.yaml`)

- **Version und Build:** `project.pbxproj` hat überall `MARKETING_VERSION = 2.1.0` und `CURRENT_PROJECT_VERSION = 6`. `Info.plist` übernimmt beide Werte. Die Prüfung vor dem Bauen bricht bei jedem anderen Wert ab. Sie bricht auch ab, wenn zwei verschiedene Werte im Projekt stehen. Nach dem Bauen wird das fertige Paket noch einmal geprüft und bei Abweichung gelöscht. ✓
- **Schritte:** Gegen den letzten erfolgreichen Stand (master) verglichen. Gleich geblieben sind `npm ci`, `npm run build`, `npx cap sync ios`, `xcode-project use-profiles` und `xcode-project build-ipa`. Weggefallen ist nur „Build-Nummer hochzählen“. Neu sind nur die zwei Prüfungen. Sie sind noch nie gelaufen. Schlagen sie falsch an, bricht der Lauf ab. Das ist die sichere Richtung und kostet nur einen Versuch. ✓
- **Hochladen:** nur in TestFlight, nicht zur Prüfung (`submit_to_app_store: false`). ✓
- **Branch:** Auf GitHub steht `update-2.1.0` auf demselben Stand wie hier (39b40ec, mit `git ls-remote` nur gelesen). **Die Datei legt den Branch aber nicht fest** → V2.
- Der zweite Ablauf `ios-update-2-0-3` zählt noch hoch. Er bricht auf diesem Branch aber sofort ab, weil er Version 2.0.3 erwartet. Auch das ist ungefährlich. ✓

---

## 4. Store-Bundle `builds/AboWarnerPro-2.1.0-release-vc5.aab`

Selbst entpackt und mit `aapt2` und `dexdump` gelesen:

| Prüfung | Ergebnis |
|---|---|
| SHA-256 | 6632ee53…71559d, wie im Bericht ✓ |
| versionCode / Version | **5 / „2.1.0“** ✓ |
| Kauf-Test-Schalter | im übersetzten Code `"kaufTest"` mit `const/4 v3, #int 0` = **aus** ✓ |
| Neues Datum | `Date.UTC(2027, 0, 11, 12, 0, 0)` und `Date.UTC(2026, 0, 1, …)` drin, alter Wert `2027, 1, 1` **0-mal** ✓ |
| Web-Teil = heutiger Code | `index.js` im Bundle ist byte-gleich mit `www/index.js`. Alle 194 Codezeilen von `src/pro.js` stehen darin (abgesehen von den üblichen Umbenennungen durch esbuild) ✓ |
| Berechtigungen | BILLING, ACCESS_NETWORK_STATE, POST_NOTIFICATIONS, RECEIVE_BOOT_COMPLETED, WAKE_LOCK, eigene Empfänger-Berechtigung. **Kein INTERNET** ✓ |
| Signatur | „jar verified“, Zertifikat SHA-256 19:72:C2:4C:…:22:04:2B (Upload-Schlüssel wie 2.0.2) ✓ |

---

## 5. Tests

`npm test`: **404 Tests, 404 bestanden, 0 Fehler** (etwa 6 Sekunden).

---

## 6. Prüfnotiz `store-assets/pruefnotiz-2.1.0.md`

Jeden Schritt gegen `src/i18n/en.js`, `src/index.html`, `src/pflichtfelder.js` und `src/pro-dialog.js` geprüft:

- Diese Knopf- und Feldtexte stehen genau so in der App: „New subscription“, „Subscription name“, „Cost“, „Category“, „Next payment“, „Notice period“, „Cancel anytime“, „Save subscription“, „Unlimited subscriptions with Pro“, „Unlock unlimited – [price]“, „Restore purchases“, „Not now“, „Back up your data“ und „Pro unlocked“. ✓
- **Pflichtfelder:** Die 5 genannten Felder sind genau die Pflichtfelder in `pflichtfelder.js`. „Category“ ist leer vorbelegt und muss gewählt werden. Das stimmt mit der Notiz überein. ✓
- **Weg A:** Beim 4. Eintrag öffnet sich der Kauf-Dialog statt des Formulars (`pruefeNeuenEintrag`). ✓
- **Weg B:** „Back up your data“ ist der letzte Bereich der Hauptseite. „Unlock unlimited“ ist nur im Stand „kostenlos“ zu sehen. „Restore purchases“ ist versteckt, sobald Pro durch Bestand oder Kauf gilt. Das stimmt mit der Notiz überein. ✓
- Englischer Text: 1891 Zeichen (höchstens 4000). Keine echten Marken. ✓
- Kleinigkeit K6 unten.

---

## Funde

### V1: Zeitplan und Preis-Umstellung (vorher beachten)

**Datei:** keine (Ablauf). Es geht um `src/pro.js`, `STICHTAG_GRENZE_MS` und `LETZTER_BEZAHLTER_IOS_BUILD`.

**Was falsch laufen kann:** Der Code geht davon aus, dass 2.1.0 in beiden Stores live ist **und** der Preis auf 0 steht, bevor die Grenze am 11.01.2027 um 12:00 UTC kommt. Bis dahin sind es 19 Tage, mit Feiertagen, TestFlight-Test und Apples erster Prüfung eines In-App-Kaufs. Mit dem Prüfskript nachgestellt:

1. **2.1.0 ist live, kostet aber nach der Grenze noch Geld:** Wer 2.1.0 dann bezahlt, bekommt **kein** Pro (iPhone: Datum nach dem Stichtag, Build 6; Android: Installation nach dem Stichtag). Er hat für die App bezahlt und hat nur 3 Einträge.
2. **Preis ist schon 0, aber die alte Version (2.0.3, Build 5) ist noch die aktuelle:** Jeder, der dann gratis lädt, wird später Pro. Auf dem iPhone geschieht das über „Build ≤ 5“, und zwar **auch nach dem Stichtag**. Auf beiden Systemen geschieht es zusätzlich über „Daten einer älteren Version“, sobald er 2.0.3 benutzt hat.

**Was tun:** Den Preis erst auf 0 stellen, wenn 2.1.0 in dem jeweiligen Store live ist. Das muss vor dem 11.01.2027 geschehen. Gelingt das nicht, das Datum verschieben und neu bauen (iOS Build 7, Android versionCode 6). Das steht so schon im Plan, aber nicht als feste Reihenfolge.

### V2: Codemagic prüft den Branch nicht (vorher beachten)

**Datei:** `codemagic.yaml`

**Was falsch laufen kann:** Der Branch wird beim Start in Codemagic von Hand gewählt. Auf `master` hat derselbe Ablauf noch den alten Schritt „letzte Nummer + 1“. Ein Start auf `master` baut also 2.0.3 mit einer neuen Buildnummer und lädt sie in TestFlight. Käufer schadet das nicht, solange der Build nicht eingereicht wird. Aber es liegt dann ein falscher Build in TestFlight, und die Nummer ist womöglich verbraucht.

**Was tun:** Beim Start ausdrücklich **`update-2.1.0`** wählen. Optional (Kleinigkeit) könnte man im Prüfschritt zusätzlich `CM_BRANCH` prüfen.

### K1: Neue Nutzer am 11.01. bekommen noch Pro (Kleinigkeit, so entschieden)

**Datei:** `src/pro.js`, Zeile 47

Die Grenze 11.01.2027 12:00 UTC bedeutet: Der 10.01. zählt in jeder Zeitzone. Weiter östlich zählt deshalb auch ein Teil des 11.01. mit:

- in Deutschland bis 11.01. 13:00 Uhr
- in Japan bis 21:00 Uhr
- auf Kiritimati bis 12.01. 02:00 Uhr

Wer in dieser Zeit neu lädt, bekommt Pro. So steht es in Entscheidung 4 im Plan. Ich nenne es nur, weil die Frage „nach dem 10.01.“ lautete.

### K2: Die Build-Regel verlässt sich auf Apples Doku (Kleinigkeit)

**Datei:** `src/pro.js`, `buildNummer` und `werteStoreAus`

Laut Apple ist `originalAppVersion` auf dem iPhone die **Buildnummer** („6“). Würde Apple stattdessen die Versionsnummer liefern („2.1.0“), läse der Code daraus „2“. Das ist ≤ 5, und dann wäre jeder neue Nutzer für immer Pro (nachgestellt). Die Doku ist eindeutig, und der vorige Bericht hat sie wörtlich gelesen. Vor dem Live-Betrieb lässt es sich aber nicht prüfen, weil TestFlight immer „1.0“ liefert. Kein Handlungsbedarf vor dem Release. Nach der Umstellung lohnt ein Blick auf ein echtes neues iPhone (frisch geladen → muss „kostenlos“ zeigen).

### K3: Beide Ablagen kaputt → Bestand (Kleinigkeit)

**Datei:** `src/pro.js`, `starte` und `ladeZustand`

Sind `pro-status.json` **und** die Kopie im lokalen Speicher gleichzeitig unlesbar und liegen Abos auf dem Gerät, gilt der Nutzer als „Daten einer älteren Version“ und bekommt Pro. Das ist nachgestellt und trifft auch neue Nutzer. Es fällt bewusst zugunsten des Nutzers aus und ist sehr unwahrscheinlich, weil die Kopie direkt nach der Datei geschrieben wird. Nichts tun.

### K4: `purchase()` ohne Fensterangabe (Kleinigkeit, nicht belegt)

**Datei:** `ios/App/App/KaufPlugin.swift`, Zeile 117

Neuere iOS-Versionen bieten `purchase(confirmIn:)` mit Angabe des Fensters an. Ob das neueste Xcode die einfache Form als veraltet meldet, konnte ich ohne Mac nicht belegen. Höchstens wäre es eine Warnung, kein Fehler. Im TestFlight-Test darauf achten, dass Apples Kauf-Fenster wirklich erscheint.

### K5: Kauf-Meldung kurz nach dem Start kann verloren gehen (Kleinigkeit)

**Datei:** `ios/App/App/KaufPlugin.swift`, Zeilen 33–41

Der Hörer startet beim Laden des Plugins, die App-Seite hört aber erst in `pro.starte()` zu. Bringt Apple gleich beim Start eine Meldung, zum Beispiel eine freigegebene Kaufanfrage der Familie, kommt sie bei der Seite nicht an. Die Abfrage `status()` direkt danach liest den Kauf aber aus `currentEntitlements` und fängt das auf. Nichts tun.

### K6: Prüfnotiz, Weg B, Text verkürzt (Kleinigkeit)

**Datei:** `store-assets/pruefnotiz-2.1.0.md`, Zeile 33 (deutsch Zeile 70)

In der App steht „Free version: X of 3 entries used (subscriptions and contracts).“, die Notiz zitiert ohne den Klammerteil. Der Prüfer findet die Stelle trotzdem. Wer es wörtlich will, ergänzt die Klammer.

---

## Geprüft

- `src/pro.js` ganz gelesen, dazu den Diff der letzten Änderung (6d4cece → 39b40ec), `src/index.js` (Startreihenfolge), `src/api.js` (Plugin-Anbindung), `src/pro-dialog.js` (Sichtbarkeit der Knöpfe, 4. Eintrag), `src/i18n.js` und `src/waehrungen.js` (keine Speicherung vor dem Pro-Start).
- Eigenes Prüfskript mit diesen Fällen:
  - echte Käufer
  - Grenze genau 11.01. 12:00 UTC
  - Samoa/UTC−11 am 10.01. um 23:59
  - neuer Nutzer
  - Apple-Prüfer mit Testwerten und mit aktuellem Datum
  - TestFlight
  - Beleg-Fehler und iOS 15
  - Bestand nach Widerruf
  - bezahlter 2.1.0-Kauf nach dem Stichtag
  - Gratis-Download von Build 5
  - Versionsnummer statt Buildnummer
  - ganzer Start mit kaputter Statusdatei
- `KaufPlugin.swift`, `SceneDelegate.swift` und `project.pbxproj` gelesen und mit den Capacitor-8-Quellen abgeglichen.
- `codemagic.yaml` gelesen und gegen `master` verglichen. GitHub-Stand des Branches nur gelesen (`git ls-remote`).
- Bundle vc5 entpackt und mit `aapt2`, `dexdump`, `jarsigner` und `keytool` geprüft.
- `npm test`: 404 von 404.
- Prüfnotiz gegen Sprachdatei, Formular, Pflichtfelder und Pro-Dialog. Zeichen gezählt.

## Nicht geprüft (konnte ich nicht)

- **Ob `KaufPlugin.swift` übersetzt:** kein Mac. Die Datei lief noch nie. Erst der Codemagic-Lauf zeigt es.
- **Echtes Apple-Verhalten:**
  - welche Umgebung und welches Datum Apple bei der Prüfung meldet
  - ob `originalAppVersion` live wirklich die Buildnummer ist
  - ob ein neuer In-App-Kauf in TestFlight sofort lädt
- **App Store Connect:** ob Build 6 dort noch frei ist und ob `pro_unbegrenzt` angelegt ist. Ich habe nicht nachgesehen.
- **Codemagic selbst:** nicht gestartet. Ob Codemagic nach einem abgebrochenen Schritt sicher nichts veröffentlicht, habe ich nicht in der Doku nachgelesen. Hier verlasse ich mich darauf, dass ohne Paket nichts hochgeladen werden kann.
- **Bundle vc5 auf einem Handy:** nicht installiert.
- **Oberfläche im Browser:** nicht angesehen, weil sich seit Runde 2 kein Text und kein Layout geändert hat.
- **Englischer Text der Prüfnotiz:** nicht von einem Muttersprachler gelesen.
- **Test-Bundle vc4:** nicht geprüft (nicht verlangt). Es hat noch den alten Stichtag.
