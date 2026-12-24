Fertig.

# Bericht 2.2.1, Fehler aus der letzten Prüfung behoben (nur Android, vc14)

Stand 24.12.2026, Zweig `update-2.2.1`. Nichts hochgeladen, nichts eingereicht, Webseite nicht veröffentlicht. Auf einem echten Handy ist noch nichts geprüft.

**Paket:** `builds/AboWarnerPro-2.2.1-release-vc14.aab` (22.336.924 Bytes), Version 2.2.1, versionCode 14, gebaut aus Commit `92c8cbd`
**SHA-256:** `d7b31d4d1201a61266e56f7765bef8534e3007dd82be7d0b9bad35dfcd8bf5e6`

## Zuerst wichtig

- **Die 24 Stunden werden nicht mit der Uhrzeit gemessen.** Die App nimmt die Laufzeit des Handys seit dem Einschalten. Die kann der Nutzer nicht verstellen, eine falsche Uhr hat also keinen Einfluss. Mit Datum und Uhrzeit hätte mehrmaliges Verstellen weiter zu schnell zählen können.
- **Folge:** Nach einem Neustart ist nur die Zeit seit dem Einschalten sicher. Die App zählt diese Zeiten über mehrere Starts zusammen. Schaltet jemand sein Handy täglich aus, endet Pro nach einer Erstattung deshalb später als nach 2 Tagen. Wer die App immer nur kurz nach dem Einschalten öffnet, behält Pro sehr lange. Der Fehler geht damit immer zugunsten des Käufers.
- **Dafür wurde auch das Android-Kauf-Plugin ergänzt.** Es liefert jetzt Laufzeit und Zahl der Neustarts. Eine neue Berechtigung braucht es nicht.

## Was geändert wurde

| Punkt | Änderung | Stelle |
|---|---|---|
| Fehler 1 | Gekauftes Pro endet erst, wenn Google Play den Kauf dreimal hintereinander nicht findet, mit je mindestens 24 Stunden Abstand. Offline, langsam und Play-Store-Fehler zählen nie. Wird der Kauf gefunden, ist Pro sofort da und die Zählung beginnt von vorn | `src/pro.js`, `KaufPlugin.java` |
| Fehler 3 | Gilt Pro, sperrt eine defekte `pro-status.json` das Eintragen nicht. Ohne Pro bleibt die Sperre (Loch 9) | `src/pro.js` |
| Fehler 5 | Hilfe in 5 Sprachen: anderes Google-Konto beendet Pro, mit dem richtigen ist es sofort zurück. Beim neuen Handy steht „Käufe wiederherstellen“ vor der Sicherung | `src/i18n/` |
| Fehler 2 | Kein Code. Aufgenommen in die Support-Liste unten und in `PLAN-KOSTENLOS.md` | |
| Fehler 4 | Bleibt so | |
| Datenschutz | App und Webseiten-Zweig `datenschutz-2.2.0` (Commit `7a597cd`, gepusht), 5 Sprachen: wann zuletzt gezählt wurde und wie gemessen wird | |
| Werkzeuge | Neu: `tools/rundgang.mjs`, `tools/rundgang-geruest.mjs`, `tools/pruefen-fix3.mjs` | |

Vorhandene Tests, die „3 Starts“ oder versionCode 13 fest erwarteten, wurden an die neue Regel angepasst: `tests/fix2-221.test.js`, `tests/pro.test.js`, `tools/pruefen-221.mjs`.

## Wer muss zum Support?

Alle mit Kaufnachweis (Bestellnummer „GPA.…“). **App vor der Umstellung gekauft, und:**

- **Neu in der Liste:** 2.1.0 oder 2.2.0 bekam auf dem Handy nie eine Antwort vom Play Store. Dort sah es wie Pro aus, nach dem Update ist die App kostenlos. Alle Einträge bleiben
- 2.1.0 oder 2.2.0 hatte Pro aus einem anderen Grund nicht erkannt, zum Beispiel wegen vorgestellter Uhr
- App-Daten gelöscht
- neu installiert oder neues Handy, ohne Google-Sicherung
- neues Handy mit Google-Sicherung aus 2.0.x, aber ohne einen einzigen Eintrag
- 2.0.x nie geöffnet
- 2.0.x benutzt, aber die Uhr ging bei der Installation oder beim Update deutlich falsch
- mit einer 2.0.x-Sicherung auf ein neues Handy gewechselt, die App dort aber erst nach einem weiteren Update zum ersten Mal geöffnet

Käufer von Pro in der App müssen nicht zum Support. Bei ihnen reicht das Google-Konto vom Kauf.

## Was ausgeführt wurde

Browserläufe mit dem Web-Teil aus dem fertigen Paket, in Chrome am PC mit nachgebautem Handy und Play Store.

| Prüfung | Ergebnis |
|---|---|
| `node --test` | 601 von 601 (14 neue in `tests/fix3-221.test.js`) |
| `pruefen-fix3` (neu) | 33 von 33 |
| Rundgang, 5 Sprachen, 320 und 360 px | 553 von 553 |
| `pruefen-221`, alle Gruppen | 283 von 283 |
| `pruefen-221`, Grenze und Wege, langsamer Speicher | 27 von 27 |
| `pruefen-220` / `220b` / `fix1` / `mail` | 476, 586, 122 und 662, alle bestanden |
| `pruefen-kauf` (Kauf-Plugin, nachgebauter Play Store) | 72 von 72 (3 neue) |
| Java-Test `MailZieleTest` | 8 von 8 |
| Eigene Prüfskripte der letzten Prüfung: Kauf, Sicherung, Speicher | 23, 24 und 17, alle bestanden |
| Löcher 1 bis 8, eigenes Skript der letzten Prüfung | 14 von 14 |
| Update mit den echten alten Paketen | 2.0.2: 21 von 21. 2.1.0 und 2.2.0: je 24 von 25 |
| Webseite: Typprüfung und Probebau | ohne Fehler |

**Die 2 Ausfälle beim Update** sind genau der Support-Fall aus Fehler 2. Er sollte nicht im Code geändert werden.

**Gegenprobe:** Alle 14 neuen Tests fallen mit dem Code von vc13 durch. Im Browser fallen mit dem Paket vc13 18 der 33 Prüfungen durch. Die übrigen 15 prüfen, dass Bisheriges gleich bleibt.

**Geprüft zu Fehler 1:** 20 schnelle Starts, eine Millisekunde vor Ablauf der 24 Stunden, Uhr vor und zurück in vier Reihenfolgen, dauerhaft falsche Uhr, schnelle Neustarts, tägliches Ausschalten, offline und Fehler über viele Tage, Kauf zwischendurch gefunden, Zählerstand aus vc13.

**Paket:** Signatur wie vc13. Test-Schalter im Programmcode aus. Das Manifest gleicht vc13 bis auf den versionCode, also keine neue Berechtigung und kein INTERNET. Der Web-Teil entspricht dem Quellstand.

## Was offen bleibt

**Nur am echten Handy oder in der Play Console prüfbar:**

- echter Kauf und echte Erstattung, danach 3 Zählungen über mindestens 2 Tage
- Laufzeit und Neustartzähler auf echten Geräten
- Update über den Play Store und Google-Sicherung auf ein zweites Handy
- ob versionCode 14 in der Play Console frei ist

**Für dich zu entscheiden:**

- **vc14 hochladen.** 2.2.0 verschenkt Pro an neue Nutzer bis zum 27.12.2026, 13:00 Uhr. vc13 nicht mehr hochladen.
- **Webseite veröffentlichen**, am besten zusammen mit 2.2.1. Der Zweig `kostenlos-pro` braucht vorher den neuen Stand von `datenschutz-2.2.0`.
