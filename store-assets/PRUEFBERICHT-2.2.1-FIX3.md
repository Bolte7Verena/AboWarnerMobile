Kann eingereicht werden.

# Prüfbericht 2.2.1 (versionCode 14), Android

Geprüft am 24.12.2026. Zweig `update-2.2.1` (Commit 001d8d0), Paket `builds/AboWarnerPro-2.2.1-release-vc14.aab`. Am Projekt wurde nichts geändert, dieser Bericht ist die einzige neue Datei.

**Ergebnis:** Der Grund für das letzte Nein ist behoben: Schnelle Starts während einer Google-Störung beenden Pro nicht mehr. Gefunden habe ich drei kleine Fehler. Keiner löscht Einträge.

**Zur Abwägung für Jens:** Streng gelesen berühren Fehler 1 und 2 zwei Vorgaben aus dem Auftrag („kein geschenktes Pro“ und „offline verliert niemand Pro“). Beide brauchen aber zusätzlich einen Speicherfehler auf dem Handy. Fehler 2 behebt sich beim nächsten Start mit Internet selbst. Deshalb halte ich sie nicht für einen Hinderungsgrund.

## Fehler nach Wichtigkeit

### 1. Käufer mit Speicherfehler beim Kauf ist offline kurz ohne Pro (niedrig, schon in vc13)

- **Stelle:** `src/pro.js`, Zeilen 319–331 (`ladeZustand`) und 335–347 (`speichereZustand`)
- **Ablauf:** In `pro-status.json` steht „kostenlos“. Beim Kauf lässt sich die Datei nicht überschreiben, zum Beispiel weil der Speicher voll ist. Der Kauf landet dann nur in der lokalen Kopie. Beim nächsten Start gilt wieder die alte Datei. Ohne Internet ist die App dann kostenlos.
- **Folge:** Ab 3 Einträgen sind neue gesperrt. Vorhandene Einträge bleiben.
- **Zurück kommt Pro** beim nächsten Start mit Internet, sobald Google den Kauf meldet.
- **Lösungsidee:** Beide Ablagen lesen und den neueren Stand nehmen. Dafür einen Zeitstempel oder Zähler mitspeichern.

### 2. Geschenktes Pro auf einem zweiten Handy möglich (niedrig, sehr theoretisch, neu durch vc14)

- **Stelle:** `src/pro.js`, Zeilen 352–366 (`sichereStand`, vor allem Zeile 364) zusammen mit 191–206 (`pruefeHerkunft`)
- **Ablauf:** Ein echter Käufer hat eine dauerhaft nicht beschreibbare `pro-status.json` und darf seit vc14 trotzdem eintragen. Seine Einträge kommen über die Google-Sicherung auf ein anderes Handy. Fehlen dort die Pro-Datei und die lokale Kopie, hält die App die Einträge für Daten eines alten Käufers und gibt Pro.
- **Nachgewiesen** im nachgebauten Handy: vc14 gibt Pro, vc13 nicht. Ist die lokale Kopie mit übertragen, gibt es auch in vc14 kein Pro.
- **Einordnung:** Braucht einen echten Kauf, eine dauerhaft defekte Datei und eine unvollständige Sicherung. Einen Weg, das gezielt auszulösen, habe ich nicht gefunden.
- **Lösungsidee:** Beim Anlegen eines Eintrags zusätzlich in den Abo-Daten vermerken, dass er aus 2.2.1 oder neuer stammt.

### 3. Vertippter Betrag wird umgedeutet statt abgelehnt (niedrig, schon in vc13)

- **Stelle:** `src/betragsfeld.js`, Zeile 32, und `src/calculator.js`, Zeilen 383–386
- **Ablauf:** Auf Englisch wird „1.2.3“ als 12.30 gespeichert und „12.34.56“ als 1234.56. Auf Deutsch wird „1,2,3“ zu 12,30.
- **Ursache:** Das Feld ordnet die Trennzeichen beim Tippen um. Danach prüft `parseBetrag` nicht mehr, ob die Tausendergruppen drei Ziffern haben. Der vorhandene Test (`tests/sonderfaelle.test.js`, Zeile 65) prüft nur `parseBetrag` allein und bemerkt das deshalb nicht.
- **Folge:** Nur bei Tippfehlern. Der umgeordnete Betrag steht sichtbar im Feld.
- **Lösungsidee:** Bei Punkt und Komma im selben Betrag Dreiergruppen verlangen, sonst nachfragen.

### Hinweis: `tools/rundgang.mjs` deckt nicht alles ab

Es fehlen unter anderem Suche, Filter, weitere Zahlungsrhythmen, Frist in Wochen, Monaten oder jederzeit, Einschreiben, „Bestätigung da?“, Nachfass-Schreiben, Ersparnis, Sicherungs-Erinnerung, beschädigte Abo-Datei und voller Speicher. Einen Teil davon prüfen andere vorhandene Tests. Ich habe die Lücken mit einem eigenen Rundgang geprüft (siehe unten).

`BERICHT-2.2.1-FIX3.md` nennt für den Rundgang 553 Prüfungen, bei mir waren es 555. Alle bestanden.

## Ausgeführt

Die Browserläufe liefen in Chrome mit einem nachgebauten Handy und nachgebautem Play Store, meine eigenen mit dem Web-Teil aus dem Paket. Das ersetzt kein echtes Handy.

### Vorhandene Tests: alle bestanden

| Test | Ergebnis |
|---|---|
| `node --test` | 601 von 601 |
| Android-Test `MailZieleTest` | 8 von 8 |
| `pruefen-kauf` | 72 von 72 |
| `pruefen-220` | 476 von 476 |
| `pruefen-220b` | 586 von 586 |
| `pruefen-221`, alle 10 Gruppen | 283 von 283 |
| `pruefen-221`, `grenze` und `wege` nochmals mit langsamem Play Store | 27 von 27 |
| fix1 | 122 von 122 |
| mail | 662 von 662 |
| fix3 | 33 von 33 |
| `rundgang`, 5 Sprachen, 320 und 360 px | 555 von 555 |

### Eigene Prüfungen

| Auftrag | Geprüft | Ergebnis |
|---|---|---|
| 1 Rundgang | Lücken von `rundgang.mjs`, 5 Sprachen, 320 und 360 px | 455 von 455 |
| 1 Aussehen | 145 Bilder bei 320 px angesehen, 29 je Sprache | nichts abgeschnitten, keine falsche Sprache |
| 2 `KaufPlugin.java` | Neustartzähler fehlt, ist unsinnig oder wirft einen Fehler; Start, Status, Kauf, Wiederherstellen | 36 von 36 |
| 3 Erstattung | 3767 zufällige Verläufe mit 49.876 Starts: schnelle Starts, Störung, Neustarts, falsche Uhr, offline | 0 Verstöße |
| 4 Update | alte Web-Teile von 2.0.2, 2.1.0 und 2.2.0; 0, 1, 3 und 12 Einträge; online, offline, 2.2.1 übersprungen | 119 von 119 |
| 5 Kauf | alle Fälle aus dem Auftrag, dazu fehlende oder falsche Laufzeit | 26 von 26 |
| 6 Löcher | alle 13 nachgeprüft, neue gesucht, auch mit defekter Pro-Datei | 35 von 35; die 13 sind zu |
| 7 Sicherung | mit und ohne Pro, kaputte Dateien, voller Speicher, nach Erstattung | 25 von 25 |

- **Erstattung:** Pro endet erst nach drei Zählungen mit je mindestens 24 Stunden Abstand. Kommt der Kauf zurück, ist Pro sofort da. Einträge und Erinnerungen blieben in allen Fällen.
- **Zwei meiner Skripte liefen beim ersten Mal nicht sauber durch.** Bei der Sicherung (2 Meldungen) war mein Vergleich zu streng, nur die Reihenfolge der Felder war anders. Beim englischen Rundgang (6 Meldungen) war Fehler 3 die Ursache. Danach habe ich dort eine andere Fehleingabe verwendet und wiederholt.
- **Fehler 1 und 2** habe ich gesondert nachgestellt. Sie sind in „35 von 35“ nicht als bestanden versteckt.

### Paket

| Punkt | Ergebnis |
|---|---|
| SHA-256 | stimmt: `d7b31d4d1201a61266e56f7765bef8534e3007dd82be7d0b9bad35dfcd8bf5e6` |
| Version | 2.2.1, versionCode 14, ab Android 7 (API 24), Ziel API 36 |
| Signatur | gleiches Zertifikat wie vc10 |
| Test-Schalter | aus |
| Berechtigungen | wie vc10, kein INTERNET |
| Web-Teil | gleich dem Quellstand (Unterschiede nur bei Zeilenenden und Pfadkommentaren meines Nachbaus) |
| Android-Programmcode | byte-gleich mit meinem eigenen Bau aus dem Quellstand |

### Texte

- Alle 370 Texte sind in allen 5 Sprachen vorhanden, die Platzhalter stimmen überein.
- Versionshinweise (Grenze 500): de 390, en 376, es 406, fr 452, pt 424 Zeichen.
- Beschreibung (Grenze 4000): de 3451, en 3240, es 3346, fr 3767, pt 3283 Zeichen.
- Eine Suche nach einer Liste bekannter Marken fand nichts.

## Nur gelesen

- **Android-Versionen:** Den Neustartzähler gibt es laut Android-SDK seit API 24, das ist die älteste unterstützte Version. Die Laufzeit gibt es seit API 1.
- **Texte in 5 Sprachen:** Pro-Texte der App, Hilfe zu Pro und neuem Handy, Datenschutz zum Kauf in der App und im Webseiten-Zweig `datenschutz-2.2.0`. Sie passen zum Verhalten und zueinander.
- **Hilfe:** Ganz gelesen nur auf Deutsch, in den anderen Sprachen nur die genannten Teile.

## Nicht prüfbar

- Echter Kauf, echte Erstattung und das Verhalten von Google bei einer echten Störung
- Laufzeit und Neustartzähler auf echten Handys
- Update über den Play Store
- Echte Google-Sicherung auf ein zweites Handy
- Texterkennung, Benachrichtigungen und Mail-Apps auf einem echten Handy
- Ob versionCode 14 in der Play Console noch frei ist
