# Aufräum-Liste, Teil 1 (Stand 24.12.2026)

**Es wurde nichts gelöscht, verschoben oder geändert.** Neu ist nur diese Datei.

## Summe „Kann weg“

| | Dateien | Platz |
|---|---|---|
| Laufwerk C: | 264.953 | 34,7 GB |
| Laufwerk G: | 56.637 | 5,81 GB |
| **Zusammen** | **321.590** | **40,51 GB** |

Der größte Teil (34,87 GB) sind Reste meiner eigenen Prüfungen im Temp-Ordner.

## Vor dem Löschen wichtig

1. **Der Papierkorb ist für C: zu klein.** Er fasst dort 14,2 GB, es kommen aber 34,7 GB zusammen. Was nicht passt, löscht Windows endgültig oder verdrängt Älteres aus dem Papierkorb. Auf G: reicht der Platz (25,9 GB für 5,81 GB). Vorschlag für C: in drei Portionen löschen und den Papierkorb dazwischen leeren. Vorher nachsehen, ob dort noch etwas liegt, das du brauchst.
2. **Platz wird erst frei, wenn der Papierkorb geleert ist.**
3. **Vier Verknüpfungen zeigen auf das echte `G:\AboWarnerMobile\node_modules`.** Beim Löschen könnten sonst die echten Dateien mitgehen. Zuerst nur diese Verknüpfungen entfernen:
   - `TEMP\claude\s\332938244944\scratchpad\node_modules`
   - `TEMP\claude\s\332938244944\scratchpad\kopie\node_modules`
   - `TEMP\claude\s\966976308023\scratchpad\bau\node_modules`
   - `TEMP\claude\s\966976308023\scratchpad\kopie\node_modules`
4. **Andere Claude-Chats vorher schließen.** Ihre Arbeitsordner stehen mit auf der Liste. Außerdem läuft noch ein Java-Programm aus `G:\dev-tools`, vermutlich vom Android-Bau. Es kann `android\app\build` sperren.
5. **`G:\AboWarnerMobile-fix-zoom` ist bei Git angemeldet.** Nach dem Löschen einmal `git worktree prune` ausführen. Der Zweig bleibt erhalten.
6. **`G:\AboWarner`:** Bisher galt „bleibt unangetastet“. Mit deiner Freigabe für die zwei Ordner in 1c hebst du das dafür auf.

## Warum VS Code über 3000 offene Änderungen zeigt

Es sind **3475 neue Dateien, die Git nicht kennt**. An gesicherten Dateien ist nichts geändert.

| Anteil | Dateien |
|---|---|
| `store-screenshots`: zwei Browser-Testprofile in `_skript` | 1241 |
| `store-screenshots`: Bilder, Skripte und Übersichten | 2233 |
| `store-assets\PRUEFBERICHT-2.2.1-FIX3.md` | 1 |

Der Ordner `store-screenshots` soll absichtlich nicht in Git, steht aber nicht in der `.gitignore`. Deshalb zählt VS Code jede Datei darin einzeln.

**Lösung (nach Freigabe):**
1. Die Zeile `store-screenshots/` in die `.gitignore` eintragen.
2. `PRUEFBERICHT-2.2.1-FIX3.md` und diese Liste in Git sichern. Der Prüfbericht ist bisher **nirgends gesichert**.

Danach zeigt VS Code 0 offene Änderungen. Das wirkt auch, ohne dass etwas gelöscht wird.

---

## 1. Kann weg

„In Git: nein“ heißt: Nach dem Leeren des Papierkorbs ist die Datei weg. Schlüssel, Zertifikate oder Zugangsdaten habe ich in diesen Pfaden nach Dateinamen gesucht und keine gefunden.

### 1a. Alte Pakete und Test-APKs

| Pfad | Dateien | Größe | Datum | Warum | In Git? |
|---|---|---|---|---|---|
| `G:\AboWarnerMobile\builds\AWP-Test-2026-11-16.apk` | 1 | 39,3 MB | 16.11.2026 | Alte Test-APK | nein |
| `C:\Users\Jens\Downloads\AWP-Test-2026-11-16.apk` | 1 | 39,3 MB | 16.11.2026 | Dieselbe Test-APK noch einmal (gleiche Prüfsumme) | nein |
| `G:\AboWarnerMobile\builds\AWP-Test-2026-11-22.apk` | 1 | 39,4 MB | 22.11.2026 | Alte Test-APK | nein |
| `G:\AboWarnerMobile\builds\AWP-Test-2026-11-22-1853.apk` | 1 | 39,2 MB | 22.11.2026 | Alte Test-APK | nein |
| `G:\AboWarnerMobile\builds\AWP-Test-2026-11-22-2048.apk` | 1 | 39,2 MB | 22.11.2026 | Alte Test-APK | nein |
| `G:\AboWarnerMobile\builds\AWP-Test-2026-11-22-2118.apk` | 1 | 39,2 MB | 22.11.2026 | Alte Test-APK | nein |
| `G:\AboWarnerMobile\builds\AboWarnerPro-release-signed-v1.apk` | 1 | 2,6 MB | 18.10.2026 | Version 1.0, steht nicht in deiner Liste der veröffentlichten Pakete | nein |
| `G:\AboWarnerMobile\builds\AboWarnerPro-release-v1.aab` | 1 | 3 MB | 18.10.2026 | wie oben | nein |
| `G:\Users\Jens\Desktop\AboWarnerPro-release-v1.aab` | 1 | 3 MB | 22.10.2026 | Zweites v1-Paket auf dem alten Desktop (anderer Bau, nicht gleich) | nein |
| `G:\AboWarnerMobile\builds\AboWarnerPro-2.1.0-kauftest-vc4.aab` | 1 | 21,2 MB | 21.12.2026 | Kauf-Test, nur interner Test, bestanden am 22.12.2026 | nein |
| `G:\AboWarnerMobile\builds\AboWarnerPro-2.1.0-release-vc6.aab` | 1 | 21,3 MB | 22.12.2026 | Ersetzt durch vc7 | nein |
| `G:\AboWarnerMobile\builds\AboWarnerPro-2.1.0-release-vc7.aab` | 1 | 21,3 MB | 22.12.2026 | Ersetzt durch vc8 | nein |
| `G:\AboWarnerMobile\builds\AboWarnerPro-2.2.0-release-vc9.aab` | 1 | 21,3 MB | 24.12.2026 | Nur interner Test, ersetzt durch vc10 | nein |
| `G:\AboWarnerMobile\builds\AboWarnerPro-2.2.1-release-vc11.aab` | 1 | 21,3 MB | 24.12.2026 | Ersetzt durch vc12 | nein |
| `G:\AboWarnerMobile\builds\AboWarnerPro-2.2.1-release-vc12.aab` | 1 | 21,3 MB | 24.12.2026 | Ersetzt durch vc13 | nein |
| `G:\AboWarnerMobile\builds\AboWarnerPro-2.2.1-release-vc13.aab` | 1 | 21,3 MB | 24.12.2026 | Ersetzt durch vc14 | nein |
| `G:\AboWarnerMobile\builds\_alt` | 5 | 106,3 MB | 22.12.2026 | vc5 und 4 ersetzte Stände von vc6, nie veröffentlicht | nein |
| **Zwischensumme** | **21** | **499,5 MB** | | | |

### 1b. Alte Screenshots

| Pfad | Dateien | Größe | Datum | Warum | In Git? |
|---|---|---|---|---|---|
| `G:\AboWarnerMobile\store-screenshots\_skript\prof-15300` | 708 | 190,4 MB | 01.12.2026 | Browser-Testprofil, keine Bilder | nein |
| `G:\AboWarnerMobile\store-screenshots\_skript\prof-9736` | 533 | 68,3 MB | 01.12.2026 | Browser-Testprofil, keine Bilder | nein |
| `G:\AboWarnerMobile\store-screenshots\_alt-2026-11-22` | 137 | 90,2 MB | 27.11.2026 | Altes Archiv, enthält echte Marken (offener Punkt in der FUNKTIONSLISTE) | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01` | 92 | 63,9 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-b` | 92 | 63,7 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-c` | 92 | 63,7 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-d` | 92 | 63,8 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-e` | 92 | 63,3 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-f` | 92 | 63,3 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-g` | 92 | 63,3 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-h` | 92 | 63,3 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-i` | 115 | 78,8 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-j` | 19 | 13,9 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-k` | 115 | 79 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-l` | 115 | 79 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-m` | 115 | 79,1 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-n` | 115 | 79,1 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-01-o` | 115 | 79,1 MB | 01.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-03` | 75 | 60,3 MB | 03.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-03-b` | 75 | 60,3 MB | 03.12.2026 | Zwischenstand der Bilder für 2.0.x, ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\_neu-2026-12-03-c` | 75 | 60,3 MB | 03.12.2026 | Alle 75 Bilder liegen gleich in `fastlane\appstore-2.0.3` | ja (gleiche Bilder) |
| `G:\AboWarnerMobile\store-screenshots\de-DE, en-US, es-ES, fr-FR, pt-BR` | 120 | 79,8 MB | 03.12.2026 | Bilder für 2.0.x, ersetzt durch `2.1.0` | 75 von 120 ja, Rest nein |
| `G:\AboWarnerMobile\store-screenshots\apple` | 100 | 71,7 MB | 27.11.2026 | Apple-Bilder vom 27.11., ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\google-play` | 35 | 16,2 MB | 27.11.2026 | Google-Bilder vom 27.11., ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\google-2.0.2` | 20 | 14 MB | 27.11.2026 | Google-Bilder für 2.0.2, seit 22.12. durch `2.1.0` ersetzt | nein |
| `G:\AboWarnerMobile\store-screenshots\uebersicht.html` | 1 | 29 KB | 01.12.2026 | Übersicht der alten Bilder | nein |
| `G:\Users\Jens\Downloads\AboWarnerMobile_13_artifacts` | 10 | 16,7 MB | 19.10.2026 | Alte Apple-Bilder; alle 9 liegen gleich in `G:\Upload-Ordner für Apple` | nein |
| `G:\Users\Jens\Downloads\AboWarnerMobile_13_artifacts.zip` | 1 | 16,5 MB | 19.10.2026 | Heruntergeladenes Archiv dazu | nein |
| **Zwischensumme** | **3.335** | **1,7 GB** | | | |

### 1c. Bau-Reste und alte Projektkopien

| Pfad | Dateien | Größe | Datum | Warum | In Git? |
|---|---|---|---|---|---|
| `G:\AboWarnerMobile\android\app\build` | 1.577 | 204,8 MB | 24.12.2026 | Bau-Ausgabe; das Paket darin ist gleich mit vc14 in `builds`. `tools\pruefen-kauf.mjs` braucht den Ordner: danach vor dem nächsten Kauf-Prüflauf einmal neu bauen | nein (entsteht beim Bauen neu) |
| `G:\AboWarnerMobile\android\build` | 1 | 0,1 MB | 22.10.2026 | Bau-Bericht vom Oktober | nein (entsteht beim Bauen neu) |
| `G:\AboWarnerMobile\android\.gradle` | 15 | 18,7 MB | 24.12.2026 | Bau-Zwischenspeicher | nein (entsteht beim Bauen neu) |
| `G:\awp-build-2.1.0` | 10.044 | 276,6 MB | 21.12.2026 | Umgeleiteter Bau-Ordner vom 21.12., kein Verweis mehr im Projekt | nein (entsteht beim Bauen neu) |
| `G:\AboWarnerMobile-fix-zoom` | 2.443 | 43 MB | 16.11.2026 | Zweite Arbeitskopie für 2.0.1. Keine offenen Änderungen. FUNKTIONSLISTE Zeile 581 nennt den Ordner noch | ja (Zweig `fix-2.0.1-zoom`, auch auf GitHub) |
| `G:\minimalist-landing-gen-main\.output` | 71 | 3,2 MB | 24.12.2026 | Bau-Ausgabe der Webseite | nein (entsteht beim Bauen neu) |
| `G:\AboWarner\release` | 80 | 803,3 MB | 05.08.2026 | Fertige Windows-App (exe, appx) aus dem verworfenen Projekt | nein (aus dem Quellcode neu baubar) |
| `G:\AboWarner\node_modules` | 5.328 | 537,1 MB | 01.08.2026 | Nachladbare Pakete des Windows-Projekts | nein (per `npm install` neu ladbar) |
| `G:\dev-tools\jdk17.zip` | 1 | 182 MB | 01.08.2026 | Installationsarchiv, entpackt vorhanden in `jdk-extracted` | nein (neu ladbar) |
| `G:\dev-tools\jdk21.zip` | 1 | 195,6 MB | 01.08.2026 | Installationsarchiv, entpackt vorhanden in `jdk-extracted` | nein (neu ladbar) |
| `G:\dev-tools\android-cmdline-tools.zip` | 1 | 136,4 MB | 01.08.2026 | Installationsarchiv, entpackt vorhanden in `android-sdk` | nein (neu ladbar) |
| `G:\Users\Jens\.gradle` | 31.982 | 1,11 GB | 22.10.2026 | Bau-Zwischenspeicher vom alten Windows; benutzt wird der auf C: | nein (neu ladbar) |
| `G:\no_backup` | 1 | 1 KB | 24.12.2026 | Versehentliche Testdatei vom Kauf-Nachbau | nein |
| `C:\no_backup` | 1 | 1 KB | 24.12.2026 | wie oben | nein |
| **Zwischensumme** | **51.546** | **3,45 GB** | | | |

### 1d. Meine Prüfreste im Temp-Ordner

`TEMP` steht für `C:\Users\Jens\AppData\Local\Temp`.

| Pfad | Dateien | Größe | Datum | Warum | In Git? |
|---|---|---|---|---|---|
| `TEMP\awp-web-*` | 64.819 | 7,77 GB | 23.12.2026 | Browser-Testprofile (103 Ordner) | nein |
| `TEMP\awp-eigen-*` | 44.276 | 6,08 GB | 24.12.2026 | Browser-Testprofile (110 Ordner) | nein |
| `TEMP\awp-pruefen-*` | 26.488 | 4,87 GB | 24.12.2026 | Browser-Testprofile (43 Ordner) | nein |
| `TEMP\awp-221-*` | 32.867 | 4,75 GB | 24.12.2026 | Browser-Testprofile (62 Ordner) | nein |
| `TEMP\awp-lilly-*` | 24.185 | 3,02 GB | 24.12.2026 | Browser-Testprofile (54 Ordner) | nein |
| `TEMP\awp-b2-*, -r8-*, -k-*, -appbild-*, -bogen-*, -fg-*, -f1-*, -pdf-*, -r8fix-*, -fuss-*, -vg-*, -r8k-*, -s-*, -f16-*` | 13.399 | 1,76 GB | 24.12.2026 | Browser-Testprofile (53 Ordner) | nein |
| `TEMP\r7-*, aus-*, s-*` | 6.952 | 586,4 MB | 22.12.2026 | Browser-Testprofile (14 Ordner) | nein |
| `TEMP\HeadlessChrome*` | 522 | 175,9 MB | 24.12.2026 | Reste unsichtbarer Testbrowser (173 Ordner) | nein |
| `TEMP\awp-kauf*` | 8 | 1 KB | 24.12.2026 | Reste vom Kauf-Nachbau (8 Ordner) | nein |
| `TEMP\playwright*` | 354 | 152,9 MB | 23.12.2026 | Reste von Browsertests (11 Ordner) | nein |
| `TEMP\claude\s\026956701586` | 203 | 124,8 MB | 22.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\062267092780` | 23 | 2,7 MB | 22.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\111562716210` | 18 | 49,9 MB | 22.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\200318615950` | 948 | 184,1 MB | 21.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\332938244944` | 5.459 | 936,2 MB | 24.12.2026 | **Achtung Verknüpfung, siehe Warnung.** Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\344507135698` | 1 | 56 KB | 23.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\389895044542` | 474 | 134 MB | 22.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\436312358040` | 6.578 | 994,9 MB | 22.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\541163362776` | 419 | 18,6 MB | 23.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\763107624153` | 1.266 | 294,7 MB | 23.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\792326262207` | 1.278 | 84,5 MB | 21.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\956591648457` | 1.216 | 203,8 MB | 24.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\959674074402` | 1.935 | 240,9 MB | 22.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\966976308023` | 9.450 | 739 MB | 24.12.2026 | **Achtung Verknüpfung, siehe Warnung.** Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\971148887840` | 16.849 | 860 MB | 24.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\980209977779` | 511 | 84,1 MB | 22.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\s\984374957408` | 3.839 | 614,8 MB | 24.12.2026 | Arbeitsordner einer früheren Prüfung: Kopien, entpackte Pakete, Prüfbilder | nein, Wegwerf-Skripte darin nur hier |
| `TEMP\claude\b3c455f7b127e989\612c002c-…` | 598 | 80,8 MB | 21.12.2026 | Arbeitsordner vom 21.12. | nein, wie oben |
| `TEMP\p.mjs, p2–p10.mjs, claude_s_parity.mjs, legal220.ts, res.ts, nachfass.txt, x.txt, gradle-vc7.log` | 16 | 0,3 MB | 24.12.2026 | Einmal-Skripte und Protokolle | nein |
| `G:\Users\Jens\AppData\Local\Temp\claude\c--AboWarnerMobile\3d20a32f-2cf8-43bf-80eb-c2effd999e98\scratchpad\chr` | 1.039 | 130,9 MB | 01.11.2026 | Browser-Testprofil vom alten Windows | nein |
| `G:\Users\Jens\AppData\Local\Temp\claude\c--AboWarnerMobile\3d20a32f-2cf8-43bf-80eb-c2effd999e98\scratchpad\chr2` | 574 | 66,9 MB | 01.11.2026 | Browser-Testprofil vom alten Windows | nein |
| `G:\Users\Jens\AppData\Local\Temp\claude\c--AboWarnerMobile\3d20a32f-2cf8-43bf-80eb-c2effd999e98\scratchpad\pw` | 124 | 13 MB | 03.11.2026 | Testwerkzeug vom alten Windows | nein |
| **Zwischensumme** | **266.688** | **34,87 GB** | | | |

Dazu kommen 299 leere Ordnergerüste in `TEMP` ohne Dateien (`awp-chrome-*`, `cdp-*`, `chl-*`, `chs`, `chv-*`). Sie belegen praktisch keinen Platz und können mit weg.

**Verweise auf Dateien aus Abschnitt 1:** Nur ein Werkzeug braucht etwas davon: `tools\pruefen-kauf.mjs` liest aus `android\app\build`. Der Ordner entsteht beim nächsten Android-Bau neu. Sonst fand ich in Werkzeugen, Tests und Bau-Dateien keinen Verweis. Genannt werden einige alte Pakete und Ordner nur noch als Text in `FUNKTIONSLISTE.md`, `MOBILE_STATUS.md` und alten Berichten. Der Quellcode zu den Paketen ab 2.0.2 liegt in Git, die Pakete selbst nicht.

---

## 2. Unsicher

| Pfad | Größe | Was dagegen spricht |
|---|---|---|
| `G:\AboWarner` ohne `release` und `node_modules` (Quellcode der Windows-App) | 1,6 MB | **Nicht in Git, einzige gefundene Kopie.** Vorschlag: behalten |
| `G:\Users\Jens\AppData\Roaming\abo-warner` und `abo-warner-pro` | 12 MB | Daten der alten Windows-App. Darin liegt eine `abos.json`, vielleicht mit deinen echten Abos. Nicht geöffnet |
| `C:\Users\Jens\Downloads\abo-warner-export-2026-12-21.json` | 1 KB | Vielleicht deine Datensicherung. Nicht geöffnet |
| Berichte zu 2.1.0 und 2.2.0 (`BERICHT-*`, `PRUEFBERICHT-*` im Hauptordner und in `store-assets`) | unter 1 MB | Alle in Git. FUNKTIONSLISTE, Quellcode und Tests nennen viele davon, und die zu 2.1.0 betreffen auch iOS. Vorschlag: behalten |
| `store-assets\store-texte.md`, `google-uebersetzungen`, `webseite-vorschau` | 3,2 MB | Überholt, aber in Git und in Berichten genannt. Bringt kaum Platz |
| `store-screenshots\_skript` ohne die zwei Testprofile | unter 0,1 MB | Altes Bilder-Skript, nicht in Git. Der Nachfolger `tools\store-bilder` ist in Git, `BERICHT-IOS-KAUF.md` nennt das alte |
| `TEMP\claude\s\305318440363` | 404,6 MB | `BERICHT-RUNDE9.md` verweist auf die Prüfbilder darin. Betrifft 2.1.0 |
| `G:\Upload-Ordner für Apple` | 22 MB | Bilder der ersten Version, überholt. Von dir angelegt, nicht in Git |
| `G:\AboWarnerPro Foto` | 4,9 MB | Handy-Fotos von dir. Alle liegen gleich in `G:\Users\Jens\Pictures\appvektor\Abo Warner Pro` |
| `G:\video für apple` | 19 MB | Das Video liegt gleich in `C:\Users\Jens\Downloads`. Eine der beiden Kopien reicht |
| Alte Store-Entwürfe in `G:\Users\Jens\Downloads` (`phone*`, `shot*`, `tablet*`, `iPhone-0*`, `awp_icon_512.png`, `feature_graphic_1024x500.jpg`) | rund 10 MB | Überholt, mindestens eines nennt im Dateinamen eine echte Marke. Liegt zwischen privaten Dateien |
| `G:\Users\Jens\Downloads\minimalist-landing-gen-main.zip` | 0,1 MB | Ältester Stand der Webseite (Juli), älter als die Git-Geschichte |
| `G:\dev-tools\jdk-extracted\jdk-17.0.20+8` | 303 MB | Eingestellt ist JDK 21. `MOBILE_STATUS.md` nennt JDK 17 noch für den Bau |
| `ios\App\App.xcodeproj\project.pbxproj.bak-vor-uitests` | 15 KB | Sicherung vor einem iOS-Umbau, nicht in Git |
| `F:\Users\Jens\AppData\Local\Temp\awp-*` | nicht gemessen | 263 Prüfreste auf der alten Windows-Platte. Für F: gilt bisher „nicht löschen“ |
| `TEMP\*.tmp`, `scoped_dir*`, `chrome_chrome_*`, `miniflare-*`, `node-compile-cache`, `vscode-stable-user-x64`, `wct*.tmp` | rund 0,6 GB | Von Chrome, Windows, VS Code und anderen Programmen. Nicht sicher meine. Besser über die Windows-Datenträgerbereinigung |
| `G:\Users\Jens\AppData\Local\Temp\claude\…\kopie-vor-*` | rund 3 MB | Sicherungskopien einer anderen Webseite, vermutlich zum Buch. Gehört nicht zu diesem Projekt |

---

## 3. Bleibt

- Quellcode, Git-Ordner, `tests`, `tools`, `node_modules` in beiden Projekten
- Alles mit Schlüsseln und Zertifikaten: `C:\Users\Jens\.secrets`, Upload-Schlüssel und `keystore.properties` in `android`, `G:\dev-tools\certs`
- `FUNKTIONSLISTE.md`, `PLAN-KOSTENLOS.md`, `CLAUDE.md`, `MOBILE_STATUS.md`
- Store-Texte 2.1.0, 2.2.0 und 2.2.1. Zwei Tests lesen die Dateien zu 2.2.0 und 2.2.1
- Store-Bilder `store-screenshots\2.1.0` (132 Dateien). **Nicht in Git, nur auf G:.** Eine zweite Kopie wäre gut
- `store-screenshots\kuendigungsschreiben-pruefen.md` (Aufgabe noch offen)
- `fastlane\appstore-2.0.3` (wird vom Fastfile benutzt)
- Alle Berichte zu 2.2.1
- Pakete vc2, vc8, vc10 und vc14
- Alles zu iOS 2.1.0 (Build 7): `ios`, `codemagic.yaml`, Prüfnotiz, `apple-review`, `apple-zustand`
- `G:\dev-tools` mit Android SDK und JDK 21, `C:\Users\Jens\.gradle`
- `G:\appvektor-landing`, `G:\abo-warner-www-redirect`, `G:\Werbevideo`, die Werbevideos in den Downloads
- Buch, Fotos, private Dateien und alle anderen Projekte

`C:\AboWarnerMobile`, `C:\AboWarner` und `C:\minimalist-landing-gen-main` gibt es nicht mehr.

---

**Nächster Schritt:** Ich warte auf deine Freigabe. Du kannst ganze Blöcke freigeben (1a, 1b, 1c, 1d) oder einzelne Zeilen ausnehmen.
