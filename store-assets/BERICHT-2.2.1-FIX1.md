Fertig.

# Bericht 2.2.1, Behebung des Prüfberichts (nur Android, vc12)

**Nachtrag 24.12.2026:** vc12 wurde nie veröffentlicht und ist durch vc13 ersetzt. Die offenen Punkte 1 und 3 sind dort geschlossen. Das Eintragen von `ERSCHEINEN_221_MS` entfällt. Es gilt `BERICHT-2.2.1-FIX2.md`.

Stand 24.12.2026, Zweig `update-2.2.1`. Fehler 1 bis 8 aus `PRUEFBERICHT-2.2.1.md` sind bearbeitet, Reste stehen unter „Was offen bleibt“. Nichts hochgeladen, nichts eingereicht, Webseite nicht veröffentlicht. Auf einem echten Handy ist noch nichts geprüft.

**Paket:** `builds/AboWarnerPro-2.2.1-release-vc12.aab` (22.334.159 Bytes), Version 2.2.1, versionCode 12, gebaut aus Commit `864e703`
**SHA-256:** `4345ae4641d4dead0a159174ef63cd30065aff4552e5b3a2ab06c50e3d067452`

## Zuerst wichtig

**Vor dem Bau der nächsten Version (z. B. 2.2.2) muss der echte Zeitpunkt eingetragen werden, zu dem 2.2.1 bei Google Play erschienen ist** (`ERSCHEINEN_221_MS` in `src/pro.js`). Heute ist er noch nicht bekannt. Vergessen lässt es sich nicht: Ab versionCode 13 schlägt sonst ein Test fehl. Für 2.2.1 selbst spielt der Wert keine Rolle.

## Was geändert wurde

| Fehler | Jetzt |
|---|---|
| **1** Zahlen im Text | In allen 5 Sprachen gelöscht. Weitere solche Zahlen gibt es in den Sprachdateien und Store-Texten nicht. Ein neuer Test sucht danach. Auch im Webseiten-Zweig gelöscht. |
| **2** Pro nach späterem Update | Ohne jede Spur einer älteren Version gibt es ab der Version nach 2.2.1 nur noch Pro, wenn die App vor dem Erscheinen von 2.2.1 installiert wurde. Fälle a und b sind damit zu. Fall c ist zum Teil zu, siehe unten. |
| **3** Abgebrochener erster Start | Die App hält beim allerersten Start sofort fest, was sie vorgefunden hat, bevor man etwas eintragen kann. Danach zählt immer dieser erste Start. |
| **4** Langsamer Play Store | Ohne festgestelltes Pro gehen nie mehr als 3 Einträge. Beim 4. wartet die App höchstens 3 Sekunden, dann kommt das Kauf-Fenster. Die Eingaben bleiben stehen. Findet Google Play den Kauf erst danach, schließt sich das Fenster von selbst und der Eintrag wird gespeichert. |
| **7** Kein Play Store | „Kostenlos“ gilt weiter, wenn es einmal festgestellt ist. Wer Pro hat, behält es auch ohne Play Store und Internet. Ist noch nichts festgestellt, gehen 3 Einträge. `PLAN-KOSTENLOS.md` ist angepasst. |
| **6** Käufer ohne Spuren | In `BERICHT-2.2.1.md` richtiggestellt, dazu die anderen falschen Stellen. |
| **8** Texte | Französisch mit geschützten Leerzeichen, Portugiesisch „Chega de espera interminável“, Hilfesätze Englisch und Portugiesisch. |
| **5** Webseite | Zweig `datenschutz-2.2.0` in 5 Sprachen vervollständigt (Commit `c582dd7`, auf GitHub, nicht veröffentlicht). |

Zusätzlich:
- Der Datenschutztext in der App und auf der Webseite nennt jetzt auch, was die App beim ersten Start festhält. Das geht über den Vorschlag im Prüfbericht hinaus, weil diese Angaben neu gespeichert werden.
- Antwortet Google Play beim Start nicht, zeigt die Statuszeile danach „… von 3 Einträgen genutzt“ und den Kauf-Knopf. Vorher stand dort nichts.
- Der wackelige Test wartet jetzt auf das Fenster. Er liegt als `tools/pruefen-221.mjs` fest im Projekt.
- Auf dem iPhone gelten die alten Pro-Regeln weiter: Bei unklarem Stand gibt es dort keine Grenze. Die Textänderungen kommen dort mit dem nächsten iPhone-Build.

## Was ausgeführt wurde

Alle Browserläufe liefen mit dem Web-Teil aus dem fertigen Paket. Play Store und Installationszeiten waren nachgebaut.

| Prüfung | Ergebnis |
|---|---|
| `npm test` | 572 von 572 (20 neu) |
| `pruefen-kauf`, Kauf-Teil gegen nachgebauten Play Store | 64 von 64 (10 neu) |
| pruefen-220 / 220b / fix1 / mail | 476, 586, 122 und 662, alle bestanden |
| Java-Tests MailZieleTest | 8 von 8 |
| `pruefen-221` (Grenze, Kauf, Updates, langsamer Store, Texte) | 230 von 230 |
| Rundgang durch die ganze App, 5 Sprachen, 320 und 360 px | 250 von 250 |
| Webseite: Typprüfung und Probebau | ohne Fehler |

**Gegenprobe:** Mit dem Code von vc11 fallen 12 der 20 neuen Tests durch, darunter die zu Fehler 1, 2, 3, 7 und 8. Die übrigen 8 prüfen vor allem, dass alte Käufer nichts verlieren und das iPhone gleich bleibt. Die bestehen vorher wie nachher.

**Der alte Ausreißer:** Mit künstlich verzögertem Speicherzugriff (400 Millisekunden) besteht der umgebaute Test, 97 von 97.

### Fehler 4 im Einzelnen

Play Store antwortet nach 1, 2,5, 5, 9 und 14 Sekunden: jedes Mal genau 3 Einträge. In vc11 waren es bei 9 Sekunden 4 und bei 14 Sekunden 5. Zehnmal Speichern ohne Antwort ergibt ein einziges Kauf-Fenster nach etwa 3 Sekunden.

### Alte Käufer

Zuerst liefen die echten alten Pakete 2.0.2, 2.1.0 und 2.2.0, danach das neue mit denselben Daten.

| Fall | Uhr richtig | zurück | vor |
|---|---|---|---|
| Update von 2.0.2, mit und ohne Einträge | Pro | Pro | Pro |
| Update von 2.1.0 | Pro | Pro | Pro |
| Update von 2.2.0, vor dem 27.12. installiert | Pro | Pro | Pro, wenn die Uhr beim Update wieder stimmt |
| Neues Handy mit Google-Sicherung aus 2.0.2 (mit Eintrag), 2.1.0 oder 2.2.0 | Pro | Pro | Pro |
| Update auf 2.2.1 zweimal vor der Antwort abgebrochen | Pro | Pro | Pro |
| 2.2.1 übersprungen, direkt auf die nächste Version | Pro | Pro | Pro |

- **2.2.0 bei den letzten zwei Zeilen:** Bei „vor“ war dort die Uhr richtig, die Installation mit vorgestellter Uhr habe ich für 2.2.0 nur beim normalen Update und in den Regeltests geprüft.
- **Ohne Google-Sicherung** auf einem neuen Handy gibt es kein Pro. Das ist dasselbe wie eine frische Installation (ausgeführt, Uhr richtig, zurück und vor). Es hilft nur die Mail mit Bestellnummer.
- **In 2.2.0 gekauft:** Pro bleibt, auch offline und mit anderem Google-Konto.

### Paket

- Version 2.2.1 und versionCode 12 direkt im Paket gelesen
- Test-Schalter aus (`KAUF_TEST = false` in den Bau-Dateien)
- Signatur gültig, gleiches Zertifikat wie vc10 (`19:72:C2:4C…22:04:2B`)
- Berechtigungen wie vc10: BILLING vorhanden, kein INTERNET
- Web-Teil gleich dem frisch gebauten Stand, keine sinnlosen Zahlen mehr darin

## Was offen bleibt

### Ohne Internet nicht ganz lösbar

1. **Fall c, Rest:** Jemand stellt die Uhr vor der Installation auf ein Datum zwischen dem 01.08.2026 und dem Erscheinen von 2.2.1, wartet das nächste Update ab und löscht dann die App-Daten. Er bekommt Pro, weil er genau wie ein alter Käufer aussieht. Mit 2.2.1 allein geht es nicht. Frühere Daten (z. B. 2020) und eine vorgestellte Uhr sind gesperrt.
2. **Die Kehrseite:** Ein alter Käufer, dessen Uhr bei der Installation so falsch ging und der ab der nächsten Version die App-Daten löscht, verliert Pro. Es hilft die Mail mit Bestellnummer. Mit 2.2.1 selbst passiert das nicht.
3. **2.2.0 kostenlos geladen, Uhr beim Update ein paar Tage zurückgestellt:** Weiterhin Pro, im Zweifel für den Käufer.
4. **Käufer mit 2.2.0, dessen Uhr dauerhaft weit vorgeht:** Weiterhin kein Pro, nur per Mail.
5. **Käufer mit 2.0.2 ohne jeden Eintrag, neues Handy:** Kein Pro, nur per Mail (Fehler 6).

### Nur am echten Handy oder in der Play Console prüfbar

- echter Kauf, langsame Testkarte, Handy mit abgeschaltetem Play Store
- Update über den Play Store mit echten Installationszeiten, echte Google-Sicherung
- ob die Notiz vom ersten Start auf einem echten Gerät richtig liegt (geprüft mit nachgebautem Android)
- ob versionCode 12 in der Play Console frei ist

Die Liste zum Testen am Handy in `BERICHT-2.2.1.md` gilt weiter. Neu dazu: Flugmodus an, 2.2.1 frisch starten, 3 Einträge anlegen. Beim 4. muss das Kauf-Fenster kommen.

### Für dich zu entscheiden

- **vc12 hochladen.** Bis 2.2.1 im Store ist, bekommen neue Nutzer von 2.2.0 bis 27.12.2026, 13:00 Uhr deutscher Zeit, weiter Pro geschenkt.
- **Webseite veröffentlichen**, am besten zusammen mit 2.2.1. Die Live-Seite ist noch auf dem Stand 2.1.0.
- **Webseiten-Zweig `kostenlos-pro`:** Dort stehen die sinnlosen Zahlen noch. Er war nicht Teil des Auftrags. Vor einer Veröffentlichung muss `datenschutz-2.2.0` dort neu eingespielt werden.
