# Prüfbericht Update 2.1.0 (kostenlos + Pro)

Stand: 21.12.2026 · Unabhängige Prüfung durch Lilly · Branch `update-2.1.0` (Commit e14891c), verglichen mit `update-2.0.3`

## 1. Push

Der Branch `update-2.1.0` ist auf GitHub (Stand e14891c). Gemergt wurde nichts, am Code wurde nichts geändert.

## 2. Funde

### Blockiert Release

**F1: Auf Android lässt sich der Kauf vor dem Stichtag gar nicht testen**
- **Datei:** [src/pro.js](src/pro.js) (Android-Teil von `werteStoreAus`)
- **Was falsch ist:** Jede Android-Installation vor dem 01.02.2027 gilt als Bestandskäufer und ist sofort Pro. Das gilt für Tester, Lizenztester und auch für Neuinstallationen. Mit dem Prüfskript nachgestellt: „heute neu installiert, online, kein Kauf“ ergibt Pro. Der Knopf „Unbegrenzt freischalten“ ist dann ausgeblendet. Die Test-App „AWP Test“ hat einen anderen Paketnamen und kann deshalb auch nicht kaufen.
- **Folge:** Die Testplan-Punkte G1, G4–G7 und G13 (Grenze, Kauf, Abbruch, ausstehende Zahlung, Wiederherstellen, Kaufbestätigung bei Google) sind auf Android vor der Veröffentlichung nicht machbar. Der Google-Kaufcode ginge ungetestet live. Klappt die Kaufbestätigung nicht, erstattet Google jeden Kauf nach 3 Tagen automatisch.
- **Möglicher Ausweg:** Ein Schalter nur im Test-Build, der das Installationsdatum nicht beachtet.

### Sollte vorher behoben werden

**F2: Die iOS-Buildnummer setzt Codemagic, nicht der Code. Im Störfall wird jeder neue iPhone-Nutzer Pro.**
- **Datei:** [codemagic.yaml](codemagic.yaml) (Zeilen 41–47 und 206–212), zusammen mit `LETZTER_BEZAHLTER_IOS_BUILD = 5` in [src/pro.js](src/pro.js)
- **Was falsch ist:** Codemagic nimmt „letzte Nummer bei Apple + 1“. Ob 2.1.0 wirklich Build 6 wird, steht also nicht fest. Kann Codemagic die letzte Nummer nicht abfragen, fängt es bei **1** an, und Apple nimmt Build 1 für die neue Version 2.1.0 an. Dann gilt jeder, der 2.1.0 neu lädt, als „bezahlter Build ≤ 5“ und hat für immer Pro. Im Prüfskript nachgestellt (Fall I4).
- **Dazu:** Für 2.1.0 gibt es noch keinen Codemagic-Ablauf. Der Ablauf für 2.0.3 bricht bei Version 2.1.0 absichtlich ab.

**F3: Android-Käufer mit mehreren Google-Konten verlieren Pro**
- **Datei:** [src/pro.js](src/pro.js) (`fuehreZusammen`, Zählung leerer Antworten) und [android/app/src/main/java/com/abowarner/pro/KaufPlugin.java](android/app/src/main/java/com/abowarner/pro/KaufPlugin.java) (`frageKaeufe`)
- **Was falsch ist:** Ist im Play Store gerade ein anderes Konto aktiv, sieht Google den Kauf nicht. Nach 2 App-Starts ist Pro weg. Schlimmer: 1 Start plus 1× „Käufe wiederherstellen“ reicht schon. Der Hilfe-Knopf nimmt Pro also weg, statt zu helfen (nachgestellt: Fälle A5 und A6).
- **Widerspruch:** Das passt nicht zu Entscheidung 10 („nur entziehen, wenn Google das wirklich meldet“).
- **Folge:** Einträge gehen nicht verloren, nur neue Einträge sind gesperrt. Mit dem richtigen Konto und „Wiederherstellen“ kommt Pro zurück.
- Bestandskäufer betrifft das nicht, deren Status bleibt immer.

**F4: Der Hilfetext verspricht Android-Bestandskäufern etwas, das nicht klappt**
- **Datei:** [src/i18n/de.js](src/i18n/de.js) und die anderen 4 Sprachen, Absatz „Hattest du die App schon vor der Umstellung …“
- **Was falsch ist:** Dort steht: auf neuem Handy oder nach Neuinstallation „Käufe wiederherstellen“ antippen. Bei Android findet das für Bestandskäufer nichts, denn es gibt keinen In-App-Kauf und das Installationsdatum ist neu. Ohne Google-Sicherung bleibt nur der Weg über den Support (Bestellnummer GPA…).

**F5: Der Stichtag ist knapp (Ablauf, kein Code)**
- **Was das Risiko ist:** Wird der Preis nicht vor dem 31.01.2027 auf kostenlos gestellt, gelten Leute, die danach die App noch kaufen, als neu. Sie müssten für Pro ein zweites Mal zahlen.
- **Zeitrahmen:** Bis dahin sind es rund 6 Wochen, mit Feiertagen und Apple-Prüfung.
- **Was zu tun ist:** Entweder Termin fest einplanen oder rechtzeitig ein Update mit neuem Datum.

### Kleinigkeiten

- **K1 (Formular-Eingaben verloren):** [src/index.js](src/index.js) (Zeile 125) und [src/pro-dialog.js](src/pro-dialog.js) (Zeile 114). Wer mit einer Hardware-Tastatur Escape im Pro-Dialog drückt, schließt auch das offene Formular dahinter, und die Eingaben sind weg. Das passiert nur, wenn der Dialog beim Speichern aufgeht.
- **K2 (falsche Meldung auf dem iPhone):** [ios/App/App/KaufPlugin.swift](ios/App/App/KaufPlugin.swift), `wiederherstellen`. Bricht man die Apple-Anmeldung ab, steht da „Keine Verbindung zum App Store“. Das ist die falsche Meldung.
- **K3 (Kauf hängt auf Android):** [KaufPlugin.java](android/app/src/main/java/com/abowarner/pro/KaufPlugin.java). Kommt von Google nach dem Kauf-Dialog keine Antwort, bleibt der laufende Kauf hängen. Jeder weitere Kaufversuch meldet dann „Fehler“, bis die App neu startet.
- **K4 (Gratis-Nutzer wird Pro):** [src/pro.js](src/pro.js). Gehen beide Ablagen des Pro-Status verloren (Datei und WebView-Speicher), wird ein Gratis-Nutzer mit Einträgen zum Bestandskäufer. Das fällt zugunsten des Nutzers aus und ist sehr unwahrscheinlich.
- **K5 (feste Zahl im Hilfetext):** In allen 5 Sprachen steht „3“ fest im Text statt der Zahl aus dem Code.
- **K6 (Danke-Hinweis):** Auf Android bekommt bis zum 01.02.2027 jeder Neuinstallierer den Text „Du hast Pro schon vor der Umstellung bekommen“.

## 3. Was in Ordnung ist (selbst im Code gelesen)

- **Gratis-Grenze:** 3 Einträge, alle zählen (auch gekündigte). Gesperrt wird nur das Anlegen, an zwei Stellen (Formular öffnen und Speichern). Nirgends wird ein Eintrag gelöscht oder versteckt.
- **Produkt:** `pro_unbegrenzt` auf beiden Plattformen. Android verbraucht den Kauf nie und bestätigt ihn bei jedem Start erneut.
- **Preis:** kommt nur aus dem Store (Apple `displayPrice`, Google formatierter Preis). Kein fester Preis im Code.
- **Version:** 2.1.0 überall. Android versionCode 4, im iOS-Projekt Build 6 (aber siehe F2).
- **Stichtag:** gilt einschließlich 31.01. in jeder Zeitzone (Grenzfälle UTC−12 und UTC+14 gerechnet).
- **Sonderfälle:** iOS 15, offline oder keine Antwort vom Store: jeweils Pro. Kauf abgebrochen: keine Meldung, nichts ändert sich. Ausstehende Zahlung: erst Pro, wenn bestätigt.
- **Erstattung bei Apple:** Pro wird nur mit Widerrufsdatum entzogen. Bestandskäufer behalten Pro in jedem Fall.
- **Bisherige Käufer mit Daten:** werden beim ersten Start sofort erkannt, auch ohne Internet.
- **Keine Internet-Berechtigung:** Im zusammengeführten Release-Manifest fehlt sie. Googles Protokolldienst ist zwar enthalten, kann ohne diese Berechtigung aber nichts senden.
- **Keine fremden Anbieter:** Nur Googles Kauf-Bibliothek. Sie bringt Google-eigene Bausteine mit: den Protokolldienst, Firebase-Encoder (nur Hilfscode, kein Firebase-Dienst) und Play-Services-Bausteine.
- **5 Sprachen:** je 25 neue Texte, Anrede einheitlich (Du, tú, vous, você). Die Namen der Abschnitte stimmen mit der Hilfe überein.
- **Tests:** 362 von 362 grün. Ein eigenes Prüfskript mit 21 Fällen lag nur vorübergehend im Scratchpad der Sitzung (nicht im Projekt).

## 4. play-services-location ausschließen

- **Was gefunden wurde:** Die Kauf-Bibliothek 9.2.1 wurde entpackt und durchsucht. Sie verweist **nirgends** auf `play-services-location`, sondern nur auf den Protokolldienst und eine Markierung aus `play-services-basement`. Das Location-Paket bringt keine Berechtigungen mit.
- **Ergebnis:** Ausschließen geht sehr wahrscheinlich, ohne den Kauf zu stören.
- **Nutzen:** Er ist klein. Die Release-Version wird schon verkleinert und lässt ungenutzten Code ohnehin weg. Der Vorteil wäre vor allem, dass der Baustein nicht mehr in Googles Bauteil-Liste der Play Console auftaucht.
- **Grenze:** Ob der Kauf danach wirklich läuft, zeigt erst ein echter Kauf auf dem Handy. Der geht vor dem Stichtag nicht (siehe F1).
- **Protokolldienst:** Den kann man **nicht** ausschließen, denn die Bibliothek ruft ihn direkt auf.

## 5. Nicht geprüft

- **iOS:** Der Code konnte nicht übersetzt werden (kein Mac), er geht erst über Codemagic.
- **Echte Käufe:** Nicht ausprobiert, weder auf dem iPhone noch auf Android.
- **Store-Konsolen:** Die tatsächlichen Buildnummern bei Apple und die Einstellungen in der Play Console wurden nicht angesehen.
- **Darstellung:** Die Oberfläche bei 360 px und in allen Sprachen wurde nicht im Browser angesehen. Im Browser ist der Pro-Bereich ausgeblendet.
- **Android-Sicherung:** Ob die automatische Android-Sicherung den Pro-Status auf einem neuen Handy wirklich zurückbringt, ist nicht geprüft.
- **Googles Protokolldienst:** Ob er auf einem anderen Weg Daten sendet, etwa über die Play-Store-App, lässt sich von hier nicht feststellen.
- **Recht:** Die rechtliche Prüfung des Datenschutztexts (Kira) und die Datenschutz-Formulare in den Stores sind offen.
