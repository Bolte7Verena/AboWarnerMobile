# Bericht iPhone-Update 2.2.1 (Build 8)

Stand 25.12.2026, Zweig `update-2.2.1-ios`. Nichts gebaut, nichts hochgeladen, nichts eingereicht, in App Store Connect nichts geändert (nur gelesen).

## 1. Ursache des Funds

**Deine Vermutung stimmt.** Hatte Apple nicht klar geantwortet, galt der Stand als „unklar“, und „unklar“ zählte auf dem iPhone wie Pro (`berechnePro` in `src/pro.js`). Deshalb ging das 4. Abo ohne Kauf-Fenster.

**Warum fehlte die klare Antwort?** Am wahrscheinlichsten fehlte der **Kaufbeleg**. Die Kaufabfrage meldet immer „Kauf ja“ oder „Kauf nein“. Der Beleg kann fehlen, zum Beispiel wenn das iPhone beim App Store nicht angemeldet ist oder das Netz fehlt. „Käufe wiederherstellen“ meldet beim App Store an, danach war der Beleg da. Das passt zu dem, was du gesehen hast.

**Nicht bewiesen:** Ob Apple einen Fehler gemeldet hat oder nur länger als 15 Sekunden brauchte, lässt sich nachträglich nicht feststellen. 2.1.0 fragte Kauf und Beleg zusammen ab. Hing eins von beiden, fehlte beides. Das ist jetzt getrennt.

## 2. Was geändert ist

**Grenze bei unklarem Stand**
- Unklar, offline, Fehler, Zeitlimit oder Abbruch heißt jetzt: 3 Einträge. Gespeichertes Pro gilt auch offline.
- Die App fragt von allein nach: beim Start, beim Zurückkehren und vor dem 4. Eintrag. Laut Apples Anleitung geschieht das ohne Anmeldefenster. Eines kommt nur über „Käufe wiederherstellen“.
- Kaufen wartet höchstens 90 Sekunden. Beim Wiederherstellen wartet die App je Schritt höchstens 90 Sekunden, zusammen also höchstens 3 Minuten. Wird ein Kauf später fertig, gilt Pro trotzdem.
- Einträge werden nie gelöscht oder versteckt. Sicherungen mit mehr als 3 Einträgen brauchen Pro, wie auf Android.

**Pro nur für echte Käufer**
- Der Stichtag ist fürs iPhone weg, die Handy-Uhr spielt keine Rolle.
- Es zählt Apples geprüfter Beleg: Build 1 bis 7 ist bezahlt, ab Build 8 nicht. Sandbox, Xcode und „1.0“ zählen nie.
- Update von 2.0.1 bis 2.1.0: Pro bleibt, auch offline. Ausnahme: siehe Abschnitt 5.

**Weitere Wege zu geschenktem Pro, jetzt zu**

| Weg | Jetzt |
|---|---|
| Testkauf aus TestFlight, danach Store-Version | gilt nur in TestFlight |
| Alte Einträge in TestFlight | Tester sieht trotzdem das Kauf-Fenster |
| Pro-Datei kaputt oder verloren, eigene Einträge da | zählt nicht mehr als „alter Käufer“; sonst korrigiert Apples Beleg |
| Eintrag ohne gespeicherten Pro-Stand | Speichern wird abgelehnt |
| Speichern oder Sicherung an der Oberfläche vorbei | wird direkt vor dem Schreiben geprüft |
| 2.1.0 nur in TestFlight benutzt, iOS 15 | zählt nicht als Kauf |

**Restfehler:** Lässt sich ein Kauf nicht speichern, versucht es die App nach 1, 5 und 30 Sekunden und beim Zurückkehren noch einmal. Das gilt auch für Android, dort aber erst mit dem nächsten Paket. „1,2,3“ wird mit Hinweis abgelehnt.

**Texte:** Hinweis mit Apple-Bestellnummer an kontakt@appvektor.com, Hilfe und Datenschutz angepasst, 5 Sprachen. Auf dem iPhone steht nichts mehr zu Android oder Google, weil Apple das nicht erlaubt (Regel 2.3.10).

**Vorbereitet:** iOS 2.2.1 Build 8. Build 8 war am 25.12.2026 bei Apple noch frei, vorhanden sind 1 bis 7. Dazu `codemagic.yaml`, `store-texte-2.2.1-ios.md` und `pruefnotiz-2.2.1-ios.md`. Der Zweig `update-2.1.0` ist unverändert.

## 3. Deine beiden Fragen

**a) iOS 15:** Diese Geräte liefern keinen Kaufbeleg. Wer aktualisiert, behält Pro. Wer neu installiert, hat die Grenze 3 und muss sich melden. Das ist gebaut.

**b) Jemand bezahlt, während Build 8 schon live, der Preis aber noch nicht 0 ist:** Der Beleg nennt dann Build 8, genau wie später bei den kostenlosen Nutzern. Sicher unterscheiden lässt sich das heute nicht, deshalb nicht gebaut. Mein Vorschlag:
1. 2.2.1 freigeben und rund einen Tag warten, bis sie überall verteilt ist. Dann sofort den Preis auf 0 stellen. So bleibt das Fenster klein.
2. Wer in dieser Zeit kauft, bekommt Pro über den Support (Abschnitt 4).
3. Im nächsten Update kann die App Apples Kaufdatum mit dem dann bekannten Zeitpunkt der Umstellung vergleichen.

**Wichtig:** Den Preis nie vorher auf 0 stellen. Sonst laden Leute einen Build bis 7 kostenlos und haben für immer Pro.

## 4. So geben wir einem Käufer Pro

Am einfachsten mit einem **Gratis-Angebotscode** für `pro_unbegrenzt` (App Store Connect, Einmal-Codes). Der Käufer schickt die Apple-Bestellnummer, wir schicken einen Code. Er löst ihn im App Store ein, und Pro kommt von allein in die App.
- Geht erst, wenn App und In-App-Kauf von Apple freigegeben sind. Codes gelten höchstens 6 Monate.
- Vorher selbst testen: In Apples Forum meldet ein Entwickler Fehler bei Gratis-Codes für Einmalkäufe.
- Die alten Promo-Codes für In-App-Käufe gibt es seit 26.03.2026 nicht mehr.

## 5. Geprüft und nicht geprüft

**Geprüft (am PC)**
- 635 automatische Tests, alle bestanden, auch die für Android. Davon 35 neue fürs iPhone. Gegenprobe: 30 davon fallen mit dem alten Code durch. Die anderen 5 prüfen, was schon vorher ging und so bleiben soll.
- Alte Tests, die die frühere iPhone-Regel, Version oder den früheren Wortlaut festhielten, wurden einzeln angepasst.
- iPhone-Ablauf im Browser mit nachgebautem App Store: alle Prüfungen im letzten Lauf bestanden. Dabei auch Updates mit den echten alten Web-Teilen von 2.0.2 und 2.1.0. 2.0.1 und 2.0.3 sind nur als Test nachgestellt.
- Neue Texte in 5 Sprachen bei 320, 360 und 390 px automatisch vermessen. Die Bilder habe ich angesehen und dabei einen doppelten Hinweis gefunden und entfernt.
- Alle Android-Prüfwerkzeuge und der Rundgang durch die ganze App bestanden.
- Codemagic-Prüfschritt ausgeführt: richtig läuft durch; falscher Zweig, falsche Version und falscher Build brechen ab.

**Auffällig:** Die Prüfung „Anmeldung abgebrochen: keine Meldung“ fiel im Browserlauf einmal durch, danach in 14 Läufen nie wieder. Ursache unklar. Bitte am iPhone mitprüfen.

**Nur am echten iPhone prüfbar** (Swift läuft hier nicht, die Datei ist zweimal gelesen, aber nie übersetzt)
1. Build 8 lässt sich bei Codemagic übersetzen.
2. Erste Installation über TestFlight: Das 4. Abo öffnet das Kauf-Fenster, auch im Flugmodus.
3. Beim Start, Zurückkehren und 4. Eintrag springt kein Anmeldefenster auf, auch wenn das iPhone beim App Store abgemeldet ist. Einzelne Entwickler berichten von Ausnahmen.
4. „Käufe wiederherstellen“: einmal anmelden, einmal abbrechen (dann keine Meldung).
5. Testkauf, danach Flugmodus und Neustart: Pro bleibt. App löschen und neu laden: Pro kommt von allein.
6. Kauf-Fenster von Apple länger als 90 Sekunden offen lassen, dann kaufen: Pro kommt trotzdem.
7. Update von der gekauften 2.0.3 auf 2.2.1: Pro bleibt. Das geht erst mit der echten Store-Version, TestFlight zählt nie als Kauf.
8. Ein Gerät mit iOS 15, falls vorhanden.

**Bekannte Restfälle**
- 2.1.0 bekam nie eine Antwort von Apple, und das Update startet offline: Pro fehlt, bis Apple einmal antwortet. Alle Einträge bleiben.
- Wer ein ganzes iPhone samt gespeichertem Kauf auf ein Gerät mit anderem Apple-Account überträgt, kann Pro dort behalten. Selten, nicht gelöst.
- Sind beim Kauf beide Speicherorte defekt und wird die App sofort beendet, muss der Store den Kauf beim nächsten Start neu melden.

## 6. Offen

- Codemagic für Build 8 starten (deine Freigabe). Der alte Ablauf „iOS – Update 2.0.3“ in derselben Datei zählt noch hoch, bricht aber wegen der falschen Version ab. Bitte nicht benutzen.
- Datenschutz auf der Webseite um den iPhone-Teil ergänzen.
- Angebotscode anlegen und testen.
- „Neu in dieser Version“ geht davon aus, dass 2.1.0 nicht vorher erscheint.
- Im Temp-Ordner liegen zwei ältere Browser-Testordner, nicht aus diesem Auftrag: `awp-cdp` (21.12.) und `awp-eigen13579348238787803917` (24.12.). Ich habe sie nicht gelöscht.

Bereit zum Prüfen.
