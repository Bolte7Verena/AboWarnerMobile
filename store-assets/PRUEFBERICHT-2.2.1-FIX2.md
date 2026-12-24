Kann nicht eingereicht werden.

# Prüfbericht 2.2.1 (versionCode 13), Android

Geprüft am 24.12.2026. Zweig `update-2.2.1`, Paket `builds/AboWarnerPro-2.2.1-release-vc13.aab`. Am Projekt wurde nichts geändert, dieser Bericht ist die einzige neue Datei.

**Der Grund:** Drei schnelle Starts während einer kurzen Google-Störung beenden ein gekauftes Pro (Fehler 1). Laut Auftrag darf das nie passieren. Einträge gehen dabei nicht verloren, und Pro kommt mit dem richtigen Konto sofort zurück. Die Behebung ist klein und betrifft nur `src/pro.js`.

**Zur Abwägung:** Solange 2.2.0 im Store ist, verschenkt sie Pro an neue Nutzer, bis zum 27.12.2026, 13:00 Uhr deutscher Zeit. Die Korrektur sollte deshalb schnell kommen. Sonst wurde nichts gefunden, was das Einreichen verhindert.

## Fehler nach Wichtigkeit

### 1. Kurze Google-Störung beendet gekauftes Pro (verhindert das Einreichen)

- **Stelle:** `src/pro.js`, Zeile 79 (`ERSTATTET_NACH_STARTS = 3`) und Zeilen 392–410 (`pruefeErstattung`)
- **Ablauf:** Pro ist gekauft. Google Play liefert kurz eine leere Kaufliste, der Preis ist aber abrufbar. Die App wird dreimal hintereinander gestartet. Im Test reichte dafür eine Sekunde: Pro, Pro, kostenlos.
- **Ursache:** Gezählt wird jeder Start, egal wie kurz der Abstand ist.
- **Folge:** Neue Einträge sind ab 3 gesperrt. Alle vorhandenen bleiben sichtbar und bearbeitbar, ihre Erinnerungen bleiben.
- **Zurück kommt Pro** bei der Rückkehr in die App, beim nächsten Start oder über „Käufe wiederherstellen“, sobald Google den Kauf wieder meldet.
- **Lösungsidee:** Den Zeitpunkt der letzten Zählung mitspeichern und nur zählen, wenn seitdem mindestens 24 Stunden vergangen sind. Dann braucht es drei leere Antworten an verschiedenen Tagen. Eine verstellte Uhr muss mitgetestet werden. Der Datenschutztext nennt bisher nur die Anzahl, der Zeitpunkt müsste in App und Webseite in 5 Sprachen dazu.

### 2. Alter Käufer verliert Pro, wenn 2.1.0 oder 2.2.0 nie eine Antwort vom Play Store bekam (mittel, selten)

- **Stelle:** `src/pro.js`, Zeilen 443–447
- **Ablauf:** App am 10.12. gekauft. 2.1.0 oder 2.2.0 wird geöffnet, der Play Store antwortet nie. Die alte Version behandelt den Nutzer wie Pro, speichert aber „nicht erkannt“. Nach dem Update ist die App kostenlos. Die 5 Einträge im Test blieben erhalten.
- **Ursache:** Die alten Versionen warten ohne Zeitgrenze auf den Play Store. 2.2.1 wertet deren gespeicherten Stand als kostenlos.
- **Einordnung:** Das ist die Kehrseite von Loch 6. Beide Fälle hinterlassen denselben Stand. Der Weg zum Support mit Kaufnachweis bleibt.
- **Lösungsidee:** Den Fall als Support-Fall annehmen und in der Support-Liste nennen. Eine automatische Lösung würde Loch 6 teilweise wieder öffnen. **Das muss Jens entscheiden.**

### 3. Pro-Nutzer kann nichts eintragen, wenn die Pro-Datei defekt ist (niedrig)

- **Stelle:** `src/pro.js`, Zeilen 321–331 (`sichereStand`)
- **Ablauf:** Nur `pro-status.json` lässt sich dauerhaft nicht lesen oder schreiben, der übrige Speicher geht. Dann wird jeder neue Eintrag abgelehnt, auch mit Pro. Es kommt eine Meldung, die Eingaben bleiben im Formular.
- **Einordnung:** Bei ganz vollem Speicher ließe sich ohnehin nichts speichern. Auf echten Handys ist der Fall sehr unwahrscheinlich.
- **Lösungsidee:** Bei geltendem Pro nicht sperren.

### 4. Eigene größere Sicherung lässt sich nach dem Löschen nicht mehr zurückholen (niedrig, folgt aus der Regel)

- **Stelle:** `src/pro.js`, Zeilen 96–98 (`darfWiederherstellen`)
- **Ablauf:** Jemand ohne Pro hat 6 Einträge und eine Sicherung davon. Er löscht einen Eintrag und will die Sicherung zurückholen. Es erscheint das Kauf-Fenster. Dasselbe gilt nach einer Erstattung.
- **Einordnung:** Die Datei bleibt unverändert, nach dem Kauf klappt es.
- **Lösungsidee:** So lassen.

### 5. Hilfe ist an zwei Stellen ungenau (niedrig, 5 Sprachen)

- **Stelle:** `src/i18n/de.js`, `en.js`, `es.js`, `fr.js`, `pt.js`, Hilfe zu Pro und zum neuen Handy
- Es steht nur da, dass Pro nach einer Erstattung endet. Es endet auch, wenn dauerhaft ein anderes Google-Konto benutzt wird.
- Beim neuen Handy steht „zuerst Pro“ in Schritt 3, „Käufe wiederherstellen“ aber erst in Schritt 4.
- **Lösungsidee:** Einen Halbsatz zum Google-Konto ergänzen und die Schritte tauschen.

## Ergebnis zu den 10 Punkten

| Punkt | Ergebnis |
|---|---|
| 1. Rundgang | Bestanden, 5 Sprachen, 320 und 360 px |
| 2. Update | Bestanden bis auf Fehler 2 |
| 3. Kauf | Bestanden (nachgebauter Play Store) |
| 4. Erstattungsregel | **Nicht bestanden**, Fehler 1. Offline, langsam und Play-Store-Fehler lösen nicht aus |
| 5. Sicherungsregel | Bestanden, Hinweis 4 |
| 6. Pro-Stand vor jedem Eintrag | Eingaben gehen nie verloren, ein Randfall sperrt (Fehler 3) |
| 7. Die 13 Löcher | Alle 13 zu, kein neues gefunden |
| 8. Texte | Passen zum Verhalten bis auf Hinweis 5, Zeichengrenzen eingehalten |
| 9. Paket | Bestanden |
| 10. Vorhandene Tests | Alle bestanden |

## Ausgeführt

Alle Browserläufe nutzten den Web-Teil aus dem Paket, in Chrome am PC mit nachgebauten Handy-Funktionen.

### Eigene Tests

| Prüfung | Ergebnis |
|---|---|
| Rundgang, neu geschrieben | 555 von 555 (111 je Sprache) |
| Update mit den echten alten Paketen | 2.0.2: 21 von 21. 2.1.0 und 2.2.0: je 24 von 25 (Fehler 2) |
| Kauf | 23 von 23 |
| Erstattungsregel | 23 von 24 (Fehler 1) |
| Sicherungsregel | 24 von 24 |
| Voller, langsamer und defekter Speicher | 17 von 17. Der Randfall aus Fehler 3 zeigte sich dabei |
| Die 13 Löcher und Suche nach neuen | 35 von 35 |

- **Rundgang:** Eintragen mit Kalender, Foto, Bearbeiten, Löschen, Gekündigt und zurückgenommen, Kündigungsschreiben mit PDF, Erinnerungen, Sicherung und Wiederherstellen, Hilfe, Sprache, Währung, Datenschutz, Impressum, Kontakt. 60 Bilder habe ich selbst angesehen. Die ersten Läufe zeigten Fehler meines Skripts. Diese sind geklärt und behoben, danach lief alles neu.
- **Update:** 0, 1, 3 und 12 Einträge, online und offline, 2.2.1 übersprungen, erster Start zweimal beendet, mit und ohne Google-Sicherung (nachgestellt). Ohne Google-Sicherung kommt Pro auf einem neuen Handy nicht wieder. Dasselbe gilt für 2.0.2 mit Google-Sicherung, aber ohne Einträge. Beides sind bekannte Support-Fälle.
- **Langsamer Speicher:** Bei 0,7 Sekunden je Zugriff dauert das Speichern 8,6 Sekunden. Acht Tipps ergeben trotzdem nur einen Eintrag.
- **Suche nach neuen Löchern:** sechs Einträge gleichzeitig, Wiederherstellen und Eintragen gleichzeitig, Ändern mit unbekannter Kennung, Handykopie einer kostenlosen App, beschädigter Pro-Stand, ausstehende Zahlung, verstellte Uhr. Es blieb immer bei höchstens 3 Einträgen ohne Pro.

### Vorhandene Tests

| Prüfung | Ergebnis |
|---|---|
| `node --test` | 587 von 587 |
| `pruefen-kauf` | 69 von 69 |
| `pruefen-220` / `220b` / `fix1` / `mail` | 476, 586, 122 und 662, alle bestanden |
| `pruefen-221`, alle Gruppen | 282 von 282 |
| `pruefen-221`, Grenze und Wege, langsamer Speicher | 27 von 27 |
| Java-Test `MailZieleTest` | 8 von 8 |

### Paket

- SHA-256 stimmt: `c334838a585c31431043cdf65bb0c3b01dffbbf84ee5046576c96fe622c77c43`.
- Version 2.2.1, versionCode 13. Signatur wie vc10.
- Das Manifest gleicht vc10 bis auf Version und versionCode. Kein INTERNET.
- Berechtigungen: Benachrichtigungen, Start nach Neustart, Wachhalten, Netzwerkstatus, Kauf und eine interne der App.
- Der Test-Schalter ist im Programmcode des Pakets aus.
- Der Web-Teil entspricht dem Quellstand. Der Android-Programmcode ist byte-gleich mit dem vorhandenen Bau-Ergebnis im Projekt. Einen eigenen neuen Bau habe ich nicht gemacht.

### Zeichen der Store-Texte (nachgezählt)

| | de | en | es | fr | pt | Grenze |
|---|---|---|---|---|---|---|
| Versionshinweise | 390 | 376 | 406 | 452 | 424 | 500 |
| Beschreibung | 3451 | 3240 | 3346 | 3767 | 3283 | 4000 |

## Nur gelesen

- App-Texte zu Pro, Hilfe, Impressum und Kontakt in 5 Sprachen
- Datenschutz der App: die Absätze zu Daten, Kauf, Weiterempfehlen und Diensten in 5 Sprachen
- Webseiten-Zweig `datenschutz-2.2.0`: die App-Abschnitte zu 2.1.0 bis 2.2.1. Beim Kauf und Pro-Stand sagen sie dasselbe wie die App
- `store-texte-2.2.1.md`
- `KaufPlugin.java` und die alten Fassungen aus 2.1.0 und 2.2.0

## Nicht prüfbar

- Echter Kauf, echte Erstattung und echtes Verhalten von Google Play bei einer Störung. Wie oft eine leere Liste dort vorkommt, ist unbekannt
- Update über den Play Store und echte Google-Sicherung auf ein zweites Handy
- Texterkennung, Benachrichtigungen und Mail-Apps auf einem echten Handy
- Ob versionCode 13 in der Play Console frei ist

Die unter „Noch offen“ in `BERICHT-2.2.1-FIX2.md` genannten Wege sind akzeptiert und hier nicht als Fehler gezählt.
