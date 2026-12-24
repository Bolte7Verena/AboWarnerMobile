Fertig.

# Bericht 2.2.1 (nur Android)

> **Nachtrag 24.12.2026:** Dieser Bericht beschreibt das Paket vc11. Es wurde nicht ausgeliefert und durch vc12 ersetzt, siehe `BERICHT-2.2.1-FIX1.md`. Mit *Richtigstellung* markierte Stellen waren falsch oder unvollständig (Prüfung: `PRUEFBERICHT-2.2.1.md`).

Stand: 24.12.2026, Zweig `update-2.2.1`. Alle Punkte K1 bis K8 sind umgesetzt. Nichts hochgeladen, nichts eingereicht, nichts in der Play Console geändert. Auf einem echten Handy ist noch nichts geprüft.

**Paket:** `builds/AboWarnerPro-2.2.1-release-vc11.aab` (22.331.632 Bytes), Version 2.2.1, versionCode 11, gebaut aus Commit `45bc440`
**SHA-256:** `c34dae82c4a8b48ae77cb6248c620e2430b00493f220acb16e053d5513114e2c`

## Zuerst wichtig

- **2.2.1 wirkt erst, wenn es im Store ist.** Wer bis zum 27.12.2026, 13:00 Uhr deutscher Zeit, noch 2.2.0 neu installiert und öffnet, bekommt Pro geschenkt und behält es auch nach dem Update.
- **Der Stichtag drängt damit weniger.** Mit 2.2.1 bekommt keine neue Installation mehr Pro geschenkt. *Richtigstellung: In vc11 galt das nur, solange kein weiteres Update kam und der erste Start nicht abgebrochen wurde. Behoben in vc12.* Wer die App nach dem Stichtag noch bezahlt lädt, bekommt aber auch keins. Der Preis muss also auf kostenlos stehen.

## Was geändert wurde

| Punkt | Jetzt |
|---|---|
| **K1** | Meldet Google „gehört dir schon“, fragt die App zuerst die Käufe ab. Pro gibt es nur, wenn Google den Kauf als bezahlt meldet. Steht die Zahlung aus: „Die Zahlung steht noch aus.“ Klappt die Abfrage nicht: verständliche Meldung, kein Pro. Auch „Käufe wiederherstellen“ sagt jetzt, wenn eine Zahlung aussteht. |
| **K2** | Beim Zurückkehren in die App fragt sie die Käufe neu ab. Eine inzwischen bezahlte Zahlung schaltet Pro ohne Neustart frei. Ist das Kauf-Fenster noch offen, schließt es sich mit der Danke-Meldung. |
| **K3** | Reißt die Verbindung beim Aufbau ab, folgt nach einer halben Sekunde ein zweiter Versuch. Danach ist Schluss mit einer Meldung. Jede Abfrage bei Google endet nach höchstens 14 Sekunden, jede Anfrage bekommt genau eine Antwort. |
| **K4** | Scheitert die Kaufbestätigung an Google, folgen bis zu 3 Wiederholungen (nach 2, 10 und 60 Sekunden), danach wieder beim Zurückkehren und bei jedem Start. |
| **K5** | Neue Regel, siehe unten. |
| **K6** | Die Hilfe trennt iPhone („Käufe wiederherstellen“) und Android (Google-Sicherung, sonst Mail mit Bestellnummer), in 5 Sprachen. |
| **K7** | Der Kaufen-Knopf wächst mit dem Text. Bei 320 px bleiben auf Deutsch und Portugiesisch oben und unten je 8 px Rand. |
| **K8** | Kommentar in `build.gradle` berichtigt. |

Alle Stellen, an denen Pro gesetzt wird, sind durchgesehen. Im Kauf-Teil für Android gibt es nur noch eine Stelle, die einen Kauf als bezahlt wertet, und sie verlangt Googles Zustand „bezahlt“ (PURCHASED).

Zusätzlich:
- Fällt die Verbindung während der Nutzung aus, hebt das die Grenze nicht mehr auf.
- Der Datenschutztext in der App nennt die neue Prüfung (5 Sprachen).
- Grenze 3, Produkt `pro_unbegrenzt` und der iPhone-Kaufcode sind unverändert.

## K5: Wer bekommt Pro?

Die App entscheidet das einmal, beim ersten Start von 2.2.1, und merkt es sich.

| Fall | Ergebnis |
|---|---|
| Frische Installation, Uhr richtig, zurück- oder vorgestellt | Kein Pro |
| Echter Kauf von `pro_unbegrenzt` | Pro |
| Update, Pro war schon da | Pro bleibt |
| Update von 2.0.x oder direkt von 2.1.0, bei jeder Uhr | Pro |
| Update von 2.2.0, installiert vor dem Stichtag | Pro |
| Alter Käufer mit Google-Sicherung auf neuem Handy, bei jeder Uhr | Pro, wenn in der Sicherung mindestens ein Eintrag, eine Einstellung oder ein Pro-Stand liegt |
| *Richtigstellung:* Käufer mit 2.0.2, der dort nie etwas eingetragen oder eingestellt hat, neues Handy mit Google-Sicherung | Kein Pro. 2.0.2 hinterlässt dann keine Spur, die Sicherung ist leer. Nur per Mail mit Bestellnummer |
| 2.2.0 nach dem Stichtag kostenlos installiert, dann Update | Kein Pro |

**So unterscheidet die App frisch und Update ohne die Uhr:** Android merkt sich, wann eine App installiert und wann sie zuletzt aktualisiert wurde. Bei einer frischen Installation sind beide Zeiten immer gleich, auch bei falscher Uhr. So steht es im Quellcode von Android (Quelle 1). Eine Version vor 2.2.0 erkennt die App daran, dass eine Notiz fehlt, die 2.2.0 bei jedem Start anlegt.

### Fälle, die technisch nicht sicher gehen

1. **Alter Käufer, der 2.2.0 benutzt hat und dessen Uhr dauerhaft weit vorgeht:** Hat 2.2.0 ihm deshalb kein Pro gegeben, sieht er genauso aus wie jemand, der 2.2.0 kostenlos geladen hat. Er bekommt kein Pro und muss sich per Mail melden. Stellt er die Uhr vor dem Update richtig, wird er erkannt.
2. **Kostenloser Nutzer von 2.2.0, der die Uhr beim Update ein paar Tage zurückstellt:** Er sieht aus wie ein Käufer, dessen Uhr früher vorging, und bekommt Pro. Hier gilt „im Zweifel für den alten Käufer“.
3. **Alter Käufer, neues Handy oder neu installiert, ohne Google-Sicherung** (*Richtigstellung:* oder mit einer Sicherung aus 2.0.2, in der nichts gespeichert war)**:** Google sagt der App nicht, wer sie früher bezahlt hat. Wie bisher nur per Mail mit Bestellnummer.
4. **2.2.0 mit zurückgestellter Uhr installiert:** Diese Nutzer hatten in 2.2.0 schon Pro und behalten es.

*Richtigstellung: gilt nur für vc11. Ab vc12 bleibt die Grenze 3 auch ohne Play Store, siehe `PLAN-KOSTENLOS.md`, Entscheidung 6.* Unverändert nach deiner Entscheidung Nr. 6: Hat ein Handy keinen erreichbaren Play Store, gilt keine Grenze, solange der Stand unklar ist. Das wird nicht als Pro gespeichert.

## Was wirklich ausgeführt wurde

| Prüfung | Ergebnis |
|---|---|
| `npm test` | 552 von 552 (20 neu) |
| `tools/pruefen-kauf.mjs`, gebauter Kauf-Teil gegen nachgebauten Play Store (neu) | 54 von 54 |
| pruefen-220 / 220b / fix1 / mail | 476, 586, 122 und 662, alle bestanden |
| Java-Tests MailZieleTest | 8 von 8 |
| Browser-Läufe mit nachgebautem Store (Grenze, Kauf, frische Installation, Updates, Texte) | 179 von 179 |

Die Browser-Prüfungen liefen mit dem Web-Teil aus dem fertigen Paket. Für die Updates habe ich zuerst die echten alten Pakete 2.0.2, 2.1.0 und 2.2.0 gestartet und dann 2.2.1 mit denselben Daten.

Deine verlangten Fälle:
- **„Ausstehend, dann nochmal Kaufen“:** ausgeführt, kein Pro, auch nicht nach Neustart.
- **„Ausstehend, dann bezahlt, App nur im Hintergrund“:** ausgeführt. Der Kauf-Teil meldet den Kauf beim Zurückkehren, die App schaltet auf diese Meldung hin frei. Beide Hälften sind einzeln geprüft, zusammen erst am echten Handy.
- **„Verbindung reißt beim Aufbau ab“:** ausgeführt, auch dauerhaft abgerissen, gar keine Antwort und doppelte Antworten.
- **K5 mit Uhr richtig, zurück- und vorgestellt:** alle Fälle aus der Tabelle ausgeführt. Die Zeiten, die Android liefert, waren dabei nachgestellt.

**Ein Ausreißer:** In einem Lauf vor dem Paketbau fiel bei „frisch, Uhr zurückgestellt“ die Prüfung zum 4. Eintrag durch. Direkt danach waren laut Protokoll genau 3 Einträge gespeichert und kein Pro aktiv, die Grenze hielt also. In 20 Wiederholungen, davon 16 unter Last, und im Lauf mit dem Paket trat es nicht mehr auf. Ursache unklar. *Richtigstellung: Es lag am Test, er wartete nur 250 Millisekunden auf das Fenster. Die App hielt die Grenze.*

## Paket geprüft

- Test-Schalter aus: im Bau `KAUF_TEST = false`, im fertigen Programmcode fest auf aus.
- Signiert mit demselben Upload-Schlüssel wie vc10 (Zertifikat `19:72:C2:4C…22:04:2B`).
- Gleiche Berechtigungen wie vc10: Kauf (BILLING) vorhanden, kein Internet.
- Web-Teil byte-gleich mit dem Quellcode, Archiv ohne Fehler.
- Ob versionCode 11 in der Play Console frei ist, kann ich nicht sehen.

## Nur am echten Handy prüfbar

Am besten im internen Test. Frische Installationen haben kein Pro mehr, deshalb geht das jetzt mit dem normalen Paket. Das Google-Konto darf Pro noch nicht gekauft haben.

1. Frisch installieren: 3 Einträge gehen, beim 4. kommt das Kauf-Fenster mit Preis.
2. Mit Googles langsamer Testkarte kaufen und noch einmal „Kaufen“ tippen: „Die Zahlung steht noch aus“, kein Pro.
3. App im Hintergrund lassen, bis die Zahlung durch ist, dann zurückkehren: Pro ist da.
4. Normaler Kauf, danach Neustart und Flugmodus: Pro bleibt.
5. Update von 2.2.0 mit Pro auf 2.2.1 über den Play Store: Pro bleibt.
6. Neues Handy mit Google-Sicherung: Pro ist da.
7. Frisch installieren mit zurückgestellter Uhr: kein Pro.

## Texte

- **App und Hilfe:** in 5 Sprachen geprüft und angepasst.
- **Store:** Der Satz „Dann hast du Pro automatisch“ stimmt nach einer Neuinstallation ohne Google-Sicherung nicht. Ein neuer Satz für Google Play liegt in 5 Sprachen in `store-texte-2.2.1.md`, zusammen mit den Versionshinweisen (alle unter 500 Zeichen).
- **Webseite, noch offen:** Der Datenschutztext dort braucht dieselbe Ergänzung wie in der App. Nicht geändert, weil nicht beauftragt.

## iPhone: nur nachgesehen, nichts geändert

- **K1, K2, K4:** Dieselben Fehler habe ich im iPhone-Kaufcode nicht gefunden. Pro gibt es nur für von Apple bestätigte Käufe, spätere Zahlungen meldet Apple von selbst, und eine Bestätigungsfrist wie bei Google gibt es nicht.
- **K3:** Kaufen und Wiederherstellen haben auf dem iPhone kein eigenes Zeitlimit. Antwortet Apple nie, bliebe „Einen Moment …“ stehen. Nur gelesen, nicht nachgestellt.
- **K5:** Auf dem iPhone zählt weiter Apples Kaufdatum bis 10.01.2027, nicht die Uhr des Handys. Wer bis dahin kostenlos lädt, bekommt dort Pro.
- Hilfe, Datenschutztext und Knopf nutzt auch das iPhone. Die Änderungen erscheinen dort mit dem nächsten iPhone-Build.

## Hinweis für später

Der Kauf-Test-Build bekäme automatisch versionCode 10, und der ist vergeben. Vor einem neuen Kauf-Test-Build die Nummern anpassen. Gebraucht wird er kaum noch, weil frische Installationen den Kauf jetzt immer zeigen.

## Quellen

1. Android-Quellcode, Installations- und Aktualisierungszeit: https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/services/core/java/com/android/server/pm/ScanPackageUtils.java
2. Google, Umgang mit Fehlern beim Kauf: https://developer.android.com/google/play/billing/errors
