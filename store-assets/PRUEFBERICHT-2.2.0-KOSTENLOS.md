Kann auf kostenlos gestellt werden.

---

# Prüfbericht 2.2.0: Umstellung auf kostenlos (Android)

Geprüft am 24.12.2026 von Lilly. Reiner Prüfauftrag: An Code, Texten und Tests wurde nichts geändert, kein Paket gebaut, nichts hochgeladen.

## Vor dem Klick in der Play Console

1. **2.2.0 (versionCode 10) muss für 100 % der Nutzer ausgerollt und im Play Store sichtbar sein.** Sonst bekommen neue Nutzer noch 2.1.0. Dort gilt ein späterer Stichtag (10.01.2027), und sie hätten Pro gratis für immer.
2. **Das Produkt `pro_unbegrenzt` muss aktiv sein**, mit Preis in allen Ländern, in denen es die App gibt. Sonst kann nach dem 3. Eintrag niemand kaufen.
3. **Spätestens am 26.12.2026 umstellen, besser früher am Tag.** Eine Preisänderung kann laut Google einige Stunden dauern. Wer die App erst ab dem 27.12.2026, 13:00 Uhr deutscher Zeit, installiert und noch bezahlt, bekommt Pro nicht automatisch. Wird es später, vorher Bescheid sagen: Dann passt der Stichtag nicht mehr.
4. **Kostenlos ist endgültig.** Google lässt den Weg zurück zu „kostenpflichtig“ für diese App nicht zu (Quelle 1).

Wer die App zwischen Umstellung und Stichtag kostenlos lädt, bekommt Pro geschenkt. Das ist im Plan so gewollt.

## Fehler, die vor dem Umstellen behoben sein müssen

Keine.

Ein Fund verstößt aber gegen die Vorgabe „kein geschenktes Pro“: K1, gleich hier unten. Ich halte ihn nicht für einen Grund zu warten. Er braucht eine langsame Zahlungsart und einen zweiten Tipp, schadet keinem ehrlichen Käufer und lässt sich auch nach der Umstellung per Update beheben. Eine Korrektur vorher könnte dagegen den Stichtag 26.12. gefährden.

## Kleinere Fehler

**K1. Pro ohne Bezahlung, wenn eine Zahlung noch aussteht** (im nächsten Update zuerst beheben)
- Stelle: `android/app/src/main/java/com/abowarner/pro/KaufPlugin.java`, Zeile 295–296 und Zeile 392.
- Ablauf: Jemand kauft mit einer langsamen Zahlungsart, zum Beispiel bar im Laden. Die App meldet richtig „ausstehend“. Tippt die Person noch einmal auf „Kaufen“, antwortet Google „gehört dir schon“. Die App wertet das ohne Nachfrage als bezahlt und schaltet Pro dauerhaft frei, auch wenn nie bezahlt wird.
- Belegt: Das Verhalten der App habe ich mit dem gebauten Code gegen einen nachgebauten Play Store ausgeführt. Dass Google in diesem Fall wirklich so antwortet, berichten mehrere Entwickler (Quellen 2 und 3). Auf einem echten Handy habe ich es nicht geprüft.
- Lösung: Bei dieser Antwort zuerst die Käufe abfragen und nur bei „bezahlt“ freischalten. Das empfiehlt auch Google (Quelle 4).

**K2. Ausstehende Zahlung wird bezahlt, während die App nur im Hintergrund liegt**
- Stelle: `src/pro.js`, Zeile 318–322.
- Beim Zurückkehren fragt die App nicht noch einmal nach. Pro kommt erst nach einem Neustart der App oder über „Käufe wiederherstellen“. Der Kauf geht nicht verloren.

**K3. Verbindung zum Play Store reißt mitten im Aufbau ab**
- Stelle: `KaufPlugin.java`, Zeile 93–126 (Zeile 122–124 ist leer).
- Kaufen und Wiederherstellen bleiben dann bis zum Neustart der App bei „Einen Moment …“ stehen, und solange gilt keine Grenze. Nur im Nachbau gezeigt; ob und wie oft es auf Handys vorkommt, ist unklar.

**K4. Bestätigung des Kaufs an Google wird spät wiederholt**
- Stelle: `KaufPlugin.java`, Zeile 157–163.
- Scheitert die Bestätigung, versucht es die App erst beim nächsten Start wieder. Startet jemand die App drei Tage lang nicht neu, erstattet Google den Kauf. Pro bleibt auf dem Handy trotzdem aktiv.

**K5. Falsch gestellte Uhr bei der Installation**
- Stelle: `src/pro.js`, Zeile 137–143.
- Wer die Uhr vor der Installation zurückstellt, bekommt Pro geschenkt. Umgekehrt wird ein alter Käufer ohne vorhandene Daten nicht erkannt, wenn seine Uhr bei der Installation zu weit vorging.

**K6. Hilfetext nennt nur das iPhone**
- Stelle: Hilfe „Kostenlos oder Pro?“ in allen 5 Sprachen, zum Beispiel `src/i18n/de.js`, Zeile 564.
- Dort steht, alte Käufer bekämen Pro auf einem neuen iPhone oder nach dem Neuinstallieren über „Käufe wiederherstellen“. Auf Android klappt das für alte Käufer nicht. Die Mailadresse für diesen Fall steht aber dabei.

**K7. Kaufen-Knopf eng auf sehr schmalen Handys**
- Auf Deutsch und Portugiesisch ist der Knopf bei 320 px Breite zweizeilig, der Text sitzt knapp am Rand. Alles ist lesbar.

**K8. Veralteter Kommentar** in `android/app/build.gradle` („Store-Build 9, Kauf-Test-Build 8“). Ohne Wirkung.

### Kein Fehler, sondern so entschieden (PLAN-KOSTENLOS.md)

- Kann die App den Play Store nicht erreichen und kennt den Stand noch nicht, gilt keine Grenze. Sobald der Stand klar ist, greift sie.
- Eine Sicherung wird immer ganz eingespielt, auch mit mehr als 3 Einträgen. Wer die Datei von Hand ergänzt, umgeht so die Grenze.
- Android nimmt Pro nie wieder weg, auch nicht nach einer Erstattung.

---

## Paket und Quellcode

Geprüftes Paket: `builds\AboWarnerPro-2.2.0-release-vc10.aab`, versionCode 10, Version 2.2.0
SHA-256: `2faa343f21818f30bc1b2cad1935d082ec9ddaa073d2fc0a29feb28cea3313cb`

**Das Paket passt zu Commit `351cd41`** (24.12.2026, 03:43 Uhr). Die beiden späteren Commits (`1868414`, `9e0d5d6`) ändern nur Berichte und die Funktionsliste.

Im Paket selbst steht kein Commit. Ich habe ihn deshalb durch Vergleich bestimmt:
- App-Code, Startseite, Schriften und Texterkennung sind gleich mit einem frischen Bau aus dem Quellcode.
- Die Gestaltungsdatei und zwei Lizenztexte unterscheiden sich nur in den Zeilenenden.
- Der Kauf-Teil für Android ergibt neu übersetzt denselben Code.

## Alle Punkte einzeln

**Ausgeführt** heißt: Ich habe die App aus dem Paket im Browser bedient (Play Store nachgebaut) oder den gebauten Kauf-Teil gegen einen nachgebauten Play Store laufen lassen. Ein echtes Handy war nicht angeschlossen.

### 1. Grenze von 3 Einträgen

| Punkt | Ergebnis | Wie geprüft |
|---|---|---|
| 1 bis 3 Einträge speicherbar, beim 4. kommt das Kauf-Fenster | In Ordnung | Ausgeführt |
| Grenze gilt nach Neustart | In Ordnung | Ausgeführt |
| Antwortet der Store langsam, sperrt die App beim Speichern; Eingaben bleiben stehen | In Ordnung | Ausgeführt |
| Mehrfach schnell „Speichern“ tippen legt nur 1 Eintrag an | In Ordnung | Ausgeführt |
| Foto einlesen füllt nur das Formular, kein Weg an der Grenze vorbei | In Ordnung | Ausgeführt |
| Bearbeiten geht auch bei 3 Einträgen | In Ordnung | Ausgeführt |
| Löschen gibt einen Platz frei | In Ordnung | Ausgeführt |
| Gekündigte Einträge zählen mit | In Ordnung | Ausgeführt |
| Sicherung mit mehr als 3: alles da, bearbeitbar, löschbar; neue gesperrt; kein Pro dadurch | In Ordnung | Ausgeführt |
| Keine weiteren Wege, Einträge anzulegen | Nur Formular und Sicherung | Nur gelesen |

### 2. Kauf

| Punkt | Ergebnis | Wie geprüft |
|---|---|---|
| Produkt `pro_unbegrenzt`, Einmalkauf, kein Abo | In Ordnung | Ausgeführt |
| Preis kommt vom Store, nichts fest eingetragen | In Ordnung | Ausgeführt |
| Pro sofort nach dem Kauf, bleibt ohne Internet und nach Neustart | In Ordnung | Ausgeführt |
| Kauf wird bei Google bestätigt | In Ordnung, siehe K4 | Ausgeführt |
| Neues Handy mit gleichem Konto: Pro automatisch | In Ordnung | Ausgeführt |
| „Käufe wiederherstellen“: gefunden, nicht gefunden, keine Verbindung | In Ordnung | Ausgeführt |
| Abbruch, Ablehnung, Fehler, kein Internet, kein Play Store, Produkt fehlt: kein Pro durch den Kaufversuch | In Ordnung | Ausgeführt |
| Zahlung ausstehend: zunächst kein Pro | In Ordnung, siehe K2 | Ausgeführt |
| Zahlung ausstehend und nochmal „Kaufen“ | **Fehler K1** | Ausgeführt; Googles Antwort nur aus Quellen |
| Verbindung reißt beim Aufbau ab | **Fehler K3** | Ausgeführt |
| Test-Schalter im Paket aus | In Ordnung, fest aus | Im Paket nachgesehen |
| Kauf-Berechtigung (BILLING) im Paket | Vorhanden | Im Paket nachgesehen |
| Echter Kauf bei Google | – | Nicht prüfbar |

### 3. Stichtag und alte Käufer

| Punkt | Ergebnis | Wie geprüft |
|---|---|---|
| Installiert bis 26.12.2026, in jeder Zeitzone: Pro | In Ordnung | Ausgeführt |
| Genaue Grenze: 27.12.2026, 12:00 UTC (13:00 Uhr deutsche Zeit) | Davor Pro, ab dann kostenlos | Ausgeführt |
| Update von 2.0.2 und 2.1.0 (echte alte Pakete), mit und ohne Einträge | Pro bleibt | Ausgeführt |
| Update von 2.0.1 und älter | Gleicher Weg wie 2.0.2 | Nur gelesen |
| Alter Käufer, neues Handy, mit Google-Sicherung | Pro bleibt | Ausgeführt, Sicherung nachgestellt |
| Alter Käufer, neues Handy oder neu installiert nach dem Stichtag, ohne Google-Sicherung | Kein Pro; muss sich per Mail melden | Ausgeführt |
| Uhr nach der Installation verstellt | Ändert nichts | Ausgeführt |
| Uhr vor der Installation verstellt | Siehe K5 | Ausgeführt |
| Hängt etwas daran, dass die App kostenpflichtig ist? | Nichts gefunden, auch keine Lizenzprüfung | Code und Paket nachgesehen |

Zum alten Käufer ohne Google-Sicherung: Das Kauf-Fenster selbst erwähnt ihn nicht. Den Hinweis auf die Mailadresse sieht er erst nach „Käufe wiederherstellen“ oder in der Hilfe. Seine Einträge aus einer eigenen Sicherung bleiben alle erhalten.

### 4. Texte in 5 Sprachen

| Punkt | Ergebnis | Wie geprüft |
|---|---|---|
| Zahl 3, „einmal kaufen, kein Abo“, kein fester Preis | In allen Sprachen richtig | Ausgeführt und gelesen |
| Sätze mit 0, 1, 2, 3 und 4 Einträgen (dazu 5) | In allen Sprachen richtig | Ausgeführt und gelesen |
| Kauf-Fenster bei 320 und 360 px Breite | Nichts abgeschnitten, siehe K7 | Ausgeführt, Bilder angesehen |
| Hilfe | Richtig bis auf K6 | Gelesen |
| Datenschutz | Passt zum Kauf | Gelesen |
| Store-Texte 2.2.0 | Nennen weder „kostenlos“ noch Preise, passen vor und nach der Umstellung | Gelesen |

## Tests

| Test | Ergebnis |
|---|---|
| `npm test` | 532 von 532 |
| pruefen-220 | 476 von 476 |
| pruefen-220b | 586 von 586 (Wiederholung) |
| fix1 | 122 von 122 |
| mail | 662 von 662 |
| Java-Test MailZieleTest | 8 von 8 |
| Eigene Browser-Prüfungen | 108 von 108, keine Skriptfehler |

Bei pruefen-220b fiel im ersten Lauf 1 von 586 Prüfungen durch: Auf Portugiesisch mit großer Schrift war „Pesquisar…“ im Suchfeld abgeschnitten. Da liefen mehrere Tests gleichzeitig. Allein wiederholt war alles grün. Ursache unklar, mit dem Kauf hat die Stelle nichts zu tun.

## Nur in der Play Console prüfbar

- 2.2.0 ist zu 100 % ausgerollt und freigegeben.
- `pro_unbegrenzt` ist aktiv, mit Preis in allen Ländern.
- Das hochgeladene Paket ist genau diese Datei (versionCode 10).
- Es gibt einen Weg, alten Käufern Pro zu geben, die sich per Mail melden (zum Beispiel Promo-Codes für `pro_unbegrenzt`).

## Nur am echten Handy prüfbar

- Echter Kauf mit versionCode 10 aus dem Play Store: Preis, Bezahlen, Pro sofort, Pro nach Neustart und im Flugmodus.
- „Käufe wiederherstellen“ nach dem Neuinstallieren.
- K1 mit Googles langsamer Testkarte: ausstehend lassen, dann noch einmal „Kaufen“ tippen.
- Update von 2.1.0 auf 2.2.0 über den Play Store.
- Übernahme durch die Google-Sicherung auf ein neues Handy.

Bis zum Stichtag hat jede neue Installation automatisch Pro. Die Grenze und das Kauf-Fenster lassen sich mit dem Store-Paket am Handy deshalb erst ab dem 27.12.2026, 13:00 Uhr, mit einer neuen Installation sehen.

## Quellen

1. Google, Preise und Umstellung auf kostenlos: https://support.google.com/googleplay/android-developer/answer/6334373
2. Entwicklerbericht zu ausstehenden Käufen: https://stackoverflow.com/questions/59347726
3. Entwicklerbericht zu ausstehenden Käufen: https://github.com/flutter/flutter/issues/57373
4. Google, Umgang mit Fehlern beim Kauf: https://developer.android.com/google/play/billing/errors
