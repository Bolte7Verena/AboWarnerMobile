Fertig.

# Bericht 2.2.1, Schlupflöcher geschlossen (nur Android, vc13)

Stand 24.12.2026, Zweig `update-2.2.1`. Nichts hochgeladen, nichts eingereicht, Webseite nicht veröffentlicht. Auf einem echten Handy ist noch nichts geprüft.

**Paket:** `builds/AboWarnerPro-2.2.1-release-vc13.aab` (22.335.737 Bytes), Version 2.2.1, versionCode 13, gebaut aus Commit `8deae1c`
**SHA-256:** `c334838a585c31431043cdf65bb0c3b01dffbbf84ee5046576c96fe622c77c43`

## Zuerst wichtig

Vier Folgen der neuen Regeln merken auch ehrliche Nutzer:

1. **Alte Käufer, die „App-Daten löschen“ oder ohne Google-Sicherung neu installieren, haben danach kein Pro mehr.** Sie müssen dem Support schreiben. Wer in der App gekauft hat, ist nicht betroffen.
2. **Sicherungen mit mehr als 3 Einträgen brauchen auf Android jetzt Pro.** Sonst kommt das Kauf-Fenster. Die Datei und die vorhandenen Einträge bleiben unverändert.
3. **Gekauftes Pro kann enden.** Findet Google Play den Kauf bei 3 App-Starts hintereinander nicht und ist dabei erreichbar, gilt er als erstattet. Das trifft auch Käufer, die im Play Store dauerhaft ein anderes Google-Konto benutzen. Mit dem richtigen Konto ist Pro sofort wieder da. Offline zählt nie.
4. **Bis 2.2.1 im Store ist, verschenkt 2.2.0 weiter Pro,** längstens bis 27.12.2026, 13:00 Uhr deutscher Zeit. Mit zurückgestellter Uhr geht es auch danach, solange 2.2.0 die Store-Version ist.

## Die neue Regel

Pro gibt es auf Android nur noch auf drei Wegen:

- 2.1.0 oder 2.2.0 hat Pro schon gespeichert.
- Es gibt eine echte Spur einer Version vor 2.1.0: Einträge sind da oder die App wurde schon benutzt. Dazu muss das Datum passen.
- Es gibt einen bezahlten Kauf.

Ein Datum allein gibt nie Pro, auch in späteren Versionen nicht. `ERSCHEINEN_221_MS` und der Test dazu sind entfernt. Vor der nächsten Version muss nichts mehr eingetragen werden.

## Gefundene Schlupflöcher

### Zu

Jedes hat einen eigenen Test in `tests/fix2-221.test.js`, gleiche Nummer.

| Nr. | Loch | Jetzt |
|---|---|---|
| 1 | **Fall c:** Uhr vor der Installation zurückgestellt, nächstes Update, App-Daten gelöscht | Ohne Spur kein Pro |
| 2 | **Offener Punkt 3:** 2.2.0 kostenlos geladen, Uhr beim Update zurückgestellt | Was 2.2.0 als kostenlos gespeichert hat, bleibt kostenlos |
| 3 | 2.2.0 mit vorgestellter Uhr geladen, danach Uhr richtig und Update | Bleibt kostenlos |
| 4 | 2.2.0 mit zurückgestellter Uhr geladen, nie geöffnet oder Daten gelöscht, dann Update | Ohne Spur kein Pro |
| 5 | 2.2.1 mit zurückgestellter Uhr geladen, dieselbe Version neu eingespielt, erst dann geöffnet oder Daten gelöscht | Ohne Spur kein Pro |
| 6 | 2.2.0 gleich nach dem ersten Öffnen beendet. Der Stand sah dann aus wie von 2.1.0 | Bleibt kostenlos |
| 7 | 2.2.0 beendet, bevor irgendein Stand gespeichert war | Die Spur zählt nur bei Installation vor dem 27.12.2026 |
| 8 | 2.2.0 kostenlos, aber laut Uhr vor dem Stichtag zum ersten Mal gestartet | Bleibt kostenlos |
| 9 | Speicher beim ersten Start voll, danach Einträge angelegt. Beim Update sahen sie aus wie alte | Vor jedem neuen Eintrag muss der Pro-Stand auf dem Gerät liegen |
| 10 | Kauf erstattet, Pro behalten | Pro endet nach 3 Starts, Einträge bleiben |
| 11 | Gekauftes Pro per Sicherung oder Handykopie auf ein fremdes Handy | Google Play muss den Kauf dort erst bestätigen. Käufer brauchen auf einem neuen Handy also einmal Internet |
| 12 | Sicherungsdatei mit mehr als 3 Einträgen: von Hand geändert, fremd oder alt | Ohne Pro höchstens 3. Hat jemand schon mehr, höchstens gleich viele |
| 13 | Die Grenze wurde nur in der Oberfläche geprüft | Sie wird zusätzlich direkt vor dem Speichern geprüft |

### Geprüft, kein Loch

- **Foto einlesen** füllt nur das Formular. Gespeichert wird über denselben Weg wie sonst.
- **Bearbeiten** ändert nur vorhandene Einträge. **Gekündigte** Einträge zählen mit.
- **Löschen** hat kein Rückgängig. Die gelöschten Einträge kommen also nicht zusätzlich zurück.
- **Play Store aus oder langsam, Zahlung ausstehend, Kauf abgebrochen:** kein Pro, höchstens 3 Einträge.
- **Uhr während der Nutzung verstellt:** ändert nichts, die Entscheidung fällt nur einmal.
- **App beim ersten Start beendet:** nach jedem einzelnen Speicherschritt nachgestellt. Neue Nutzer bekommen nie Pro, alte Käufer verlieren es nie.

### Noch offen

| Weg | Warum offen |
|---|---|
| 2.2.0 aus dem Store laden, solange 2.2.1 nicht live ist (siehe oben) | 2.2.0 speichert Pro, und gespeichertes Pro soll nach deiner Vorgabe bleiben. Hilft nur: 2.2.1 bald veröffentlichen |
| Alte App-Datei (2.0.x bis 2.2.0) von Hand installieren, dabei die Uhr zurückstellen, dann aktualisieren | Sieht genauso aus wie ein echter alter Käufer. Ohne Server nicht zu unterscheiden |
| Geschenktes Pro eines alten Käufers per Handykopie auf ein anderes Handy | Google kennt diesen Kauf in der App nicht. Eine Sperre würde jeden alten Käufer beim Handywechsel treffen |
| Kauf erstatten lassen und danach immer offline bleiben | Offline lässt sich eine Erstattung nicht erkennen, und Käufer sollen offline Pro behalten |
| App-Daten am PC über eine Entwickler-Sicherung verändern (ältere Android-Versionen) | Braucht PC und Fachwissen. Nicht ausprobiert |
| Gerootetes Handy oder veränderte App | Nur genannt, wie gewünscht |

## Wer muss zum Support?

Alle mit Kaufnachweis (Bestellnummer „GPA.…“). Die Hilfe sagt das in 5 Sprachen, ebenso die Meldung nach „Käufe wiederherstellen“ und das neue Fenster zur Sicherung.

**App vor der Umstellung gekauft, und:**

- App-Daten gelöscht
- neu installiert oder neues Handy, ohne Google-Sicherung
- neues Handy mit Google-Sicherung aus 2.0.x, aber ohne einen einzigen Eintrag
- 2.0.x nie geöffnet
- 2.0.x benutzt, aber die Uhr ging bei der Installation oder beim Update deutlich falsch
- 2.1.0 oder 2.2.0 hatte Pro damals nicht erkannt, zum Beispiel wegen vorgestellter Uhr
- mit einer 2.0.x-Sicherung auf ein neues Handy gewechselt, die App dort aber erst nach einem weiteren Update zum ersten Mal geöffnet

**Nicht zum Support** müssen Käufer von Pro in der App. Bei ihnen reicht das Google-Konto, mit dem sie gekauft haben.

## Das bleibt wie verlangt

| Vorgabe | Ergebnis |
|---|---|
| Update von 2.0.2, 2.1.0 und 2.2.0 mit Pro, Uhr richtig | Pro bleibt, auch wenn 2.2.1 übersprungen wird und beim ersten Start offline |
| In der App gekauft | Pro bleibt offline (12 Starts geprüft). Nach „Daten löschen“ und Neuinstallation kommt es über Google Play zurück |
| Grenze erreicht | Einträge und Eingaben bleiben |
| Pro nach dem Update | Bleibt bei allen späteren Updates (4 hintereinander geprüft) |

## Was ausgeführt wurde

Play Store, Installationszeiten und Google-Sicherung waren nachgebaut. Für die Update-Fälle liefen im Browser zuerst die echten alten Pakete 2.0.2, 2.1.0 und 2.2.0.

| Prüfung | Ergebnis |
|---|---|
| `npm test` | 587 von 587 (21 neue in `fix2-221.test.js`) |
| `pruefen-kauf`, Kauf-Teil gegen nachgebauten Play Store | 69 von 69 |
| `pruefen-221` mit dem Web-Teil aus dem Paket | 282 von 282 |
| `pruefen-221`, Grenze und Wege mit künstlich verzögertem Speicher | 27 von 27, dreimal hintereinander |
| pruefen-220 / 220b / fix1 / mail | 476, 586, 122 und 662, alle bestanden |
| Java-Tests MailZieleTest | 8 von 8 |
| Webseite: Typprüfung und Probebau | ohne Fehler |

**Gegenprobe:** Mit dem Code von vc12 fallen alle 13 Loch-Tests durch, außerdem die 2 Regel-Tests und der Abbruch-Test. Die 5 übrigen prüfen, dass Käufer nichts verlieren und das iPhone gleich bleibt. Sie bestehen mit vc12 und mit vc13. Auch im Browser lässt vc12 die Sicherung mit 4 und 50 Einträgen durch und schenkt in Fall c Pro.

**Geänderte alte Tests:** Tests, die noch „im Zweifel Pro“ verlangten, prüfen jetzt die neue Regel. Sechs sind weggefallen oder zusammengelegt, weil es ihre Regel nicht mehr gibt, darunter der zu `ERSCHEINEN_221_MS`.

**Beim verzögerten Speicher** fielen zuerst zwei Prüfungen durch: Bearbeiten und der Knopf in der leeren Liste. Es lag am Test, nicht an der App: Er wartete fest 250 bzw. 400 Millisekunden, das Formular ging nach 464 auf. Er wartet jetzt, bis das Erwartete da ist. Die App wurde dafür nicht geändert.

**Nicht ausgeführt:** der frühere Rundgang durch die ganze App (250 Prüfungen). Das Skript dazu liegt nicht im Projekt.

**Paket geprüft:** Version 2.2.1 und versionCode 13 im Paket gelesen, Test-Schalter aus, Signatur gültig mit demselben Zertifikat wie vc10 (`19:72:C2:4C…22:04:2B`), BILLING vorhanden, kein INTERNET, Web-Teil gleich dem gebauten Stand.

## Texte

- **Hilfe** in 5 Sprachen: Kaufnachweis an den Support, Erstattung, Hinweis zu großen Sicherungen auf Android.
- **Datenschutz** in der App und im Webseiten-Zweig `datenschutz-2.2.0` (Commit `37f37e6`, auf GitHub, nicht veröffentlicht): was die App zusätzlich auf dem Gerät festhält. Die Versionsnummer speichert sie nicht mehr.
- **Versionshinweise** für Google in 5 Sprachen: eine Zeile zur Sicherungsgrenze ergänzt.
- `PLAN-KOSTENLOS.md`: Entscheidungen 4, 6, 8 und 10 angepasst.

Das iPhone verhält sich wie bisher. Die neuen Texte kommen dort mit dem nächsten iPhone-Build.

## Was offen bleibt

**Nur am echten Handy oder in der Play Console prüfbar:**

- echter Kauf, Erstattung in der Play Console und danach 3 Starts mit Internet
- Update über den Play Store mit echten Installationszeiten
- echte Google-Sicherung auf ein zweites Handy
- ob versionCode 13 in der Play Console frei ist

**Für dich zu entscheiden:**

- **vc13 hochladen.** Je früher, desto kürzer verschenkt 2.2.0 noch Pro.
- **Erstattungsregel:** Ich habe 3 Starts gewählt. Mehr Starts wären nachsichtiger bei anderem Google-Konto, weniger strenger bei Erstattungen.
- **Webseite veröffentlichen**, am besten zusammen mit 2.2.1. Der Zweig `kostenlos-pro` braucht vorher den neuen Stand von `datenschutz-2.2.0`.
