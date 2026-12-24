# Aufräum-Bericht (24.12.2026)

Grundlage: Freigabe von Jens zu Abschnitt 1 der `AUFRAEUM-LISTE.md`. Abschnitt 2, Abschnitt 3 und Laufwerk F: habe ich nicht angefasst.

## Ergebnis

| Block | Weg | Dateien | Größe | Wie |
|---|---|---|---|---|
| 1a Alte Pakete und Test-APKs | 17 von 17 Einträgen | 21 | 499 MB | Papierkorb |
| 1b Alte Screenshots | 32 von 32 | 3.335 | 1,70 GB | Papierkorb |
| 1c Bau-Reste und alte Kopien | 10 von 12 | 17.971 | 2,13 GB | Papierkorb |
| 1d Prüfreste | 967 von 967 | 266.688 | 34,87 GB | direkt gelöscht |

In 1c sind deine zwei Ausnahmen nicht mitgezählt. In 1d sind die 299 leeren Ordnergerüste enthalten.

**Freier Platz**

| Laufwerk | Vorher | Nachher | Gewinn |
|---|---|---|---|
| C: | 154,8 GB | 189,7 GB | **rund 35 GB** |
| G: | 404,8 GB | 405,0 GB | noch fast nichts |

Auf G: werden weitere rund 4,3 GB erst frei, wenn du den Papierkorb leerst. Ich habe ihn **nicht** geleert. Jeder Eintrag wurde nach dem Verschieben im Papierkorb nachgezählt: Dateizahl und Größe stimmen bei allen 59.

## Was liegen blieb

| Pfad | Größe | Warum |
|---|---|---|
| `G:\AboWarnerMobile\android\app\build` | 205 MB | Deine Ausnahme |
| `G:\AboWarnerMobile\android\.gradle` | 19 MB | Deine Ausnahme |
| `G:\Users\Jens\.gradle` | 1,11 GB | Enthält Pfade über 260 Zeichen. Die kann Windows nicht sicher in den Papierkorb legen. Nicht versucht |
| `G:\AboWarnerMobile\android\build` | 0,1 MB, 1 Datei | Windows lehnte das Verschieben ab („Diese Funktion wird vom System nicht unterstützt“). Ursache unklar |
| `TEMP\awp-cdp` und `TEMP\awp-eigen13579348238787803917` | zusammen 1 Datei | Reste von mir, standen aber nicht auf der Liste |

Gesperrte Dateien gab es in 1d keine. Fremde Programme habe ich nicht beendet.

## Ablauf

1. **Sicherung:** 132 Store-Bilder liegen jetzt auch in `C:\Users\Jens\Documents\AboWarner-Sicherung\store-screenshots-2.1.0`. Alle SHA-256-Prüfsummen sind gleich.
2. **Git:** `.gitignore`, Liste und Prüfbericht FIX3 gesichert und gepusht (97b3f76). VS Code zählt `store-screenshots` damit nicht mehr mit.
3. **Verknüpfungen:** Die vier auf `node_modules` sind entfernt. In allen Ordnern der Liste gab es keine weiteren. `node_modules` ist Datei für Datei gleich geblieben (6667 Dateien).
4. **`G:\AboWarnerMobile-fix-zoom`:** Der Zweig lag gleich auf GitHub (6845a36) und es war nichts offen. Danach `git worktree prune`. Der Zweig ist weiter da.
5. **`s-*`, `aus-*`, `r7-*`:** Alle 14 Treffer einzeln geprüft. Es waren ferngesteuerte Testprofile vom 22.12., und diese Namen stehen in meinen Prüfskripten.

## Damit es sauber bleibt

- **`CLAUDE.md`:** Neue feste Regel, dass jede Prüfung hinter sich aufräumt.
- **Werkzeuge:** Sechs entfernten ihr Browserprofil nie: `pruefen-220`, `-220b`, `-221`, `-fix1`, `-mail` und `webseite-appbild`. Dazu kam das Gerüst `rundgang-geruest`, das auch `rundgang` und `pruefen-fix3` benutzen. Drei weitere räumten auf, bei einem Abbruch aber nicht sicher.
- **Lösung:** Alle benutzen jetzt `tools/testprofil.mjs`. Das Profil verschwindet nach normalem Ende, nach einem Fehler und nach Abbruch.
- **`pruefen-kauf`:** Der Lauf ließ einen Ordner im Temp liegen, und vom Nachbau stammten die Ordner `C:\no_backup` und `G:\no_backup`. Beides ist behoben.

**Test der Werkzeuge** (nach jedem Lauf blieb nichts liegen)

| Werkzeug | Ergebnis |
|---|---|
| `pruefen-220` | 476 von 476 |
| `pruefen-220b` | 586 von 586 |
| `pruefen-221` (Gruppen grenze, kauf) | 47 von 47 |
| `pruefen-fix1` | 122 von 122 |
| `pruefen-fix3` | 33 von 33 |
| `pruefen-mail` | 662 von 662 |
| `pruefen-kauf` | 72 von 72 |
| `rundgang` (Deutsch) | 111 von 111 |
| `apple-pruefbild`, `webseite-appbild`, `vorstellungsgrafik`, `store-bilder/lauf` (die letzten zwei nur Deutsch) | ohne Fehler |
| Absichtlicher Fehler und nachgestellter Abbruch | Profil jeweils weg |

## Prüfungen danach

| Prüfung | Ergebnis |
|---|---|
| `npm test` | 601 von 601 bestanden |
| Paket vc14 | vorhanden, SHA-256 unverändert (d7b31d4d…cd8bf5e6) |
| Pakete vc2, vc8, vc10 | vorhanden |
| Upload-Schlüssel, `keystore.properties`, `dev-tools\certs` | am Platz, Größe und Datum unverändert, nicht geöffnet |
| `C:\Users\Jens\.secrets` | gleich viele Dateien wie vorher, nicht geöffnet |
| Store-Bilder 2.1.0 im Projekt | unverändert |
| Webseiten-Projekt | gleicher Zweig und Commit (a03c6ee), nichts offen. Nur `.output` ist weg, wie freigegeben. Es entsteht beim nächsten Bauen neu |

**Nicht geprüft:** Ein neuer Android-Bau und ein neuer Bau der Webseite. Echtes Strg+C im Fenster ist nur nachgestellt. `pruefen-221` lief nicht mit allen Gruppen, `rundgang` nicht in allen Sprachen.
