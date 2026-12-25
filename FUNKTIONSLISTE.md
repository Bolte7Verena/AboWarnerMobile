# Abo-Warner Pro – Funktionsliste

Die eine Übersicht für Jens, Kira und Lilly.
[x] = erledigt, [ ] = offen.
Lilly hält diese Liste nach jedem erledigten Auftrag aktuell.

Stand: 25.12.2026

---

## GRUNDREGEL

Alles wird für den weltweiten Markt gebaut. Jede App, jede Webseite und jedes Buch mindestens auf Deutsch UND Englisch, mit automatischer Spracherkennung und Umschalter. Weitere Sprachen nach Markt.

## FESTE REGEL: ECHTES IPHONE

Vor jeder Einreichung auf einem echten iPhone testen, nicht nur im Browser.

---

## STAND 15.11.2026 / NÄCHSTE SCHRITTE

**Neu am 15.11.2026**
- PC aufgerüstet: 12 GB RAM, Windows läuft jetzt auf einer SSD (C:). Die alte Windows-Platte heißt jetzt F: (alte Windows-Kopie, vorerst nicht löschen). G: ist unverändert G:. Node, Git, Java und Android-SDK werden weiter gefunden (alle auf G:).
- Fehler auf echtem iPhone (iPhone 17 Pro Max, iOS 26.6.1, Version 2.0.1 über TestFlight): Beim Antippen von Eingabefeldern zoomt iOS hinein, die App wird breiter als der Bildschirm und rechts abgeschnitten (sichtbar im Formular „Neues Abo"). Ursache: Schriftgröße der Eingabefelder 14px, iOS zoomt bei unter 16px. Muss in 2.0.1 (master) UND im Update behoben werden, bevor das Apple-Video gemacht wird (siehe Abschnitt 3 und 4).

**App (G:\AboWarnerMobile)**
- Zweig update-2.0.2 mit Paket 1 bis 5 fertig.
- Test-APK „AWP Test“ ist auf Jens' Handy installiert.
- [ ] Offen: Foto-Funktion und Übersetzungen auf dem Handy testen.

**appvektor.com (G:\appvektor-landing)**
- Zweig „sprachen“ mit 5 Sprachen fertig, NICHT veröffentlicht.
- Nächste Schritte in dieser Reihenfolge:
  1. [ ] Jens schaut die Vorschau an
  2. [x] Veralteten Produkttext zu Abo-Warner Pro korrigieren, in allen 5 Sprachen (15.11.2026, Commit 7519bfa im Zweig „sprachen“, nicht veröffentlicht)
  3. [x] „Wer steckt dahinter?“, Grundsatz „Fairer Preis“, echter App-Screenshot in der Produktkarte (15.11.2026, Commit a200dbe; zugeschnitten auf die Abo-Liste, größer, Commit c598679)
  4. [x] Neuen Cloudflare-API-Token auf diesem Rechner einrichten (15.11.2026, Benutzervariable CLOUDFLARE_API_TOKEN, wrangler whoami ok; Worker appvektor, tanstack-start-ts = abo-warner-pro.com, wieticktkiwirklich sichtbar)
  5. [x] Veröffentlicht (15.11.2026, Zweig sprachen, live geprüft)
  6. [x] Auf GitHub gesichert (16.11.2026, siehe Abschnitt „GitHub-Sicherung“)
  7. [ ] Link in der App auf die Sprach-Adressen umstellen (appvektor.com/de/, /en/, /es/, /fr/, /pt/)

**abo-warner-pro.com (G:\minimalist-landing-gen-main, Zweig main)**
- [x] Git eingerichtet, Ausgangsstand = live gesichert (15.11.2026, Commit 4051e31)
- [x] Login-Knopf entfernt, „Automatische Erkennung“ raus, Texte/FAQ/Preis auf den echten Stand der App, DE/EN/ES/FR/PT mit Sprachwähler (15.11.2026, Commit 1ca5b79, nicht veröffentlicht)
- [ ] Japanisch und Norwegisch liegen noch im Code (abgeschaltet, alte Texte mit „Automatischer Erkennung“) – Entscheidung Jens
- [x] Web-Werkzeug /dashboard versteckt (liefert „nicht gefunden“, Code bleibt), aus der Sitemap, Datenschutz angepasst (Entscheidung Jens, 15.11.2026, Commit e7dadbe)
- [x] Impressum und Datenschutz in DE/EN/ES/FR/PT mit „Im Zweifel gilt die deutsche Fassung“; Preis überall 4,99 €, auch auf Englisch (15.11.2026, Commit e7dadbe)
- [x] Veröffentlicht auf Worker tanstack-start-ts (15.11.2026, live geprüft: 5 Sprachen, Rechtsseiten, /dashboard = 404)
- [x] Tote Knöpfe („Bald in den Stores“ u. a.) zu schlichten Schildern „Bald für iPhone und Android“ in 5 Sprachen, live, geprüft auf 360/390 px (16.11.2026)
- [x] Auf GitHub gesichert (16.11.2026, siehe Abschnitt „GitHub-Sicherung“)
- [x] Texte auf Stand App 2.0.2, 5 Sprachen: 9 Funktionskarten, neue FAQ zu Erinnerungen und Währungen, falsche Aussagen korrigiert, „${NB}“-Fehler im Französischen behoben (26.11.2026, Commit 6ec5690)
- [x] Von Jens freigegeben, veröffentlicht (Worker tanstack-start-ts, Version d0904db0) und auf GitHub gesichert; live in 5 Sprachen geprüft (26.11.2026)

**wieticktkiwirklich.com (G:\wie-tickt-ki-wirklich, Zweig main)**
- [x] Git war schon da, Stand = live (Commit c0190e7)
- [x] DE/EN/ES/FR/PT mit Sprachwähler und eigenen Adressen (/en/ usw.), fremde Sprachen sagen „Buch erscheint auf Deutsch“ (15.11.2026, Commit cf948bf, nicht veröffentlicht)
- [x] Impressum und Datenschutz in DE/EN/ES/FR/PT mit „Im Zweifel gilt die deutsche Fassung“ (15.11.2026, Commit d359db2)
- [x] Veröffentlicht (15.11.2026, live geprüft: 5 Sprachen, Weiterleitung nach Browsersprache, Rechtsseiten)
- [x] Auf GitHub gesichert (16.11.2026, siehe Abschnitt „GitHub-Sicherung“)

**Danach**
- [x] abo-warner-pro.com auf eigene Adressen je Sprache umbauen (ist live: /de, /en, /es, /fr, /pt; geprüft 22.12.2026)

---

## 1. Version 2.0.1 (bei Apple freigegeben und veröffentlicht, Meldung 24.11.2026)

Geprüft im Code von master (Stand ab6372a).

**Abos anlegen und verwalten**
- [x] Neues Abo anlegen: Name, Kosten, Währung, Turnus, Kategorie, nächste Zahlung, Kündigungsfrist in Tagen
- [x] Turnus: monatlich, vierteljährlich, halbjährlich, jährlich
- [x] Kategorien im Formular: Streaming, Sport, Versicherung, Sonstiges
- [x] Währung wird nach Land des Handys vorgeschlagen, fremde Währungen werden für die Summen in Euro umgerechnet
- [x] Eigener Kalender zur Datumsauswahl
- [x] Abo bearbeiten und löschen (Löschen ohne Rückfrage)
- [x] Liegt die nächste Zahlung in der Vergangenheit, rückt das Datum automatisch auf die nächste Zahlung vor

**Übersicht**
- [x] Liste aller Abos mit Suche und Filter nach Kategorie
- [x] Vier Kacheln: aktive Abos, Kosten pro Monat, Kosten pro Jahr, Fristen fällig
- [x] Etikett je Abo: Kritisch (rot), Bald fällig (gelb), Sicher (grün), Gekündigt
  - gerechnet ab Tagen bis zur Zahlung: rot, wenn die Frist erreicht ist; gelb 14 Tage davor
- [x] Gekündigte Abos stehen am Ende der Liste

**Kündigen**
- [x] Knopf „Kündigen“ öffnet ein fertiges Kündigungsschreiben (nur Deutsch, „fristgerecht zum …“)
- [x] Absenderdaten (Name, Anschrift, E-Mail, Kundennummer) werden auf dem Handy gemerkt
- [x] Schreiben kopieren oder als Datei teilen
- [x] „Abo als gekündigt markieren“

**Erinnerungen**
- [x] Mitteilung 3 Tage vor jeder Zahlung („In 3 Tagen fällig“)
- [x] Hinweis beim App-Start für Abos, die in genau 3 Tagen fällig sind

**Daten**
- [x] Alles bleibt nur auf dem Handy, keine Datenübertragung, kein Tracking
- [x] Knopf „Exportieren“ auf jeder Karte: speichert alle Abos als Datei (Teilen-Menü)
- Nicht dabei: Sicherung wiederherstellen (kommt mit 2.0.2)

**Sonstiges**
- [x] Nur Deutsch
- [x] Datenschutz, Impressum, Kontakt in der App
- [x] Demo-Abos nur für die automatischen Store-Screenshots

---

## 2. Update 2.0.2 (Zweig update-2.0.2, seit 24.11.2026 auch master)

Geprüft im Code von update-2.0.2. Noch nicht in den Stores.

**Einreichung vorbereitet (24.11.2026)**
- [x] update-2.0.2 in master zusammengeführt (Fast-Forward) und auf GitHub gepusht
- [x] Version 2.0.2: iOS Buildnummer 4 im Projekt (Codemagic setzt beim Build selbst letzte Apple-Buildnummer + 1), Android versionCode 2 (2.0.1 hatte 1), versionName 2.0.2
- [x] Android-Bundle builds/AboWarnerPro-2.0.2-release-vc2.aab (signiert mit Upload-Schlüssel, versionCode 2 / 2.0.2, ohne gelben Teststempel; nicht hochgeladen)
- [ ] iOS: Codemagic-Workflow „iOS – Build, Sign & TestFlight“ auf Zweig master starten (Jens)
- [ ] 2.0.2 auf echtem iPhone über TestFlight prüfen (feste Regel), dann bei Apple einreichen
- [ ] AAB in der Play Console hochladen (Jens)

**Paket 1 – Abos und Kündigen**
- [x] Sicherheitsabfrage vor dem Löschen eines Abos
- [x] Datum überall im Format TT.MM.JJJJ (in anderen Sprachen nach Land)
- [x] Karte zeigt „Kündigung möglich bis [Datum]“ statt Kritisch/Bald fällig
- [x] Ist das Datum vorbei, zeigt die Karte die nächste Möglichkeit
- [x] Neue freiwillige Felder: Vertragsnummer, Kundennummer, Anbieter mit Anschrift
- [x] Diese Felder auch bei „Neues Abo“ (zugeklappt unter „Weitere Angaben“)
- [x] Kündigungsschreiben vereinfacht, Vertragsdaten werden automatisch übernommen
- [x] Gekündigte Abos laufen bis zum Vertragsende weiter („Gekündigt zum …“), Vorschlag für das Vertragsende
- [x] Kartenfarbe nach dem angezeigten Datum: rot ab 7 Tagen, gelb ab 30 Tagen vorher
- [x] Kachel „Fristen fällig“ zählt die roten Karten

**Paket 2 – Daten, PDF, Hilfe**
- [x] „Daten sichern“ unten in der App: Sicherung erstellen und Sicherung wiederherstellen
- [x] Wiederherstellen prüft die Datei vorher und fragt nach, die alten Abos werden vorher noch einmal gesichert
- [x] „Übersicht als PDF“: Liste aller Abos, wird komplett auf dem Handy erzeugt
- [x] Hilfe-Seite über das „?“ oben rechts, in einfacher Sprache
- [x] Unten „Von AppVektor“ mit Link zu appvektor.com

**Paket 3 – Erinnerungen**
- [x] Buch-Link entfernt
- [x] Datenschutz: Hinweis zum Link auf appvektor.com
- [x] Mitteilung 7 Tage vor „Kündigung möglich bis“: „[Name]: Kündigung nur noch bis [Datum] möglich.“
- [x] Gekündigte Abos: nur eine Mitteilung am letzten Tag: „[Name] endet heute.“
- [x] Hinweis beim App-Start: „Kündigungsfrist endet bald“ für alle roten Abos
- [x] Hilfetext angepasst

**Paket 4 – Englisch**
- [x] Alle Texte in einer Datei je Sprache (src/i18n/)
- [x] Komplette englische Fassung
- [x] Sprache automatisch nach Handysprache, zusätzlich wählbar über die Weltkugel oben rechts
- [x] Datum nach Land des Handys, Währungsanzeige unverändert
- [x] Englisches Kündigungsschreiben, neutral ohne deutsches Recht
- [x] Hilfe, Datenschutz, Impressum auf Englisch, mit „Im Zweifel gilt die deutsche Fassung“
- [x] Mitteilungen in der gewählten Sprache
- [x] Datenschutz nennt die neuen Felder (Vertragsnummer, Kundennummer, Anschrift, Absender)

**Paket 5 – Neue Funktionen und Sprachen**
- [x] Kündigungsfrist wahlweise in Tagen, Wochen oder Monaten (Monate als echte Kalendermonate)
- [x] Probeabo / Testzeitraum mit „Probezeit endet am“, Erinnerung 3 Tage vorher
- [x] Spanisch, Französisch, Portugiesisch (Brasilien), komplett mit Schreiben, Hilfe, Datenschutz, Impressum
- [x] Sprachwahl: Automatisch / Deutsch / English / Español / Français / Português
- [x] Abo per Foto einlesen: iPhone mit Apple Vision, Android mit Tesseract, nur auf dem Handy, ohne Internet
- [x] Foto: Werte werden nur vorgeschlagen, das Bild wird nicht gespeichert, Kamera/Fotos nur auf Knopfdruck
- [x] Foto: Erklärtexte für Kamera und Fotos auf dem iPhone in allen 5 Sprachen
- [x] Datenschutz in allen 5 Sprachen um die Foto-Funktion ergänzt
- [x] Test-App „AWP Test“ für Android, läuft neben der Store-Version

**Paket 6 – Feinschliff (16.11.2026)**
- [x] iPhone-Zoom-Fix aus 2.0.1 übernommen (Zoom aus, Tastatur-Plugin, kein seitlicher Überlauf)
- [x] Untertitel „Alles im Blick“ (EN Everything at a glance, ES Todo bajo control, FR Tout sous contrôle, PT Tudo sob controle)
- [x] Suchfeld-Platzhalter ohne Leerzeichen vor „…“
- [x] Layout 5 Sprachen bei 360/390 px: Titel max. 2 Zeilen, Felder bündig, kürzere Beschriftungen (PT „Frequência“, FR „Fréquence“ u. a.), Kachel-Texte nicht mehr abgeschnitten
- [x] Foto: Rechnungs-/Zahlungsdatum wird erkannt; liegt es in der Vergangenheit, schlägt die App die nächste Zahlung nach dem Turnus vor (änderbar)
- [x] Neue Test-APK gebaut: G:\AboWarnerMobile\builds\AWP-Test-2026-11-16.apk (installiert sich über die alte AWP Test, gleicher Debug-Schlüssel)
- [ ] Diese APK auf Jens' Handy testen (Foto mit Rechnung, Portugiesisch-Ansicht)

**Paket 7 – Korrekturen aus dem Screenshot-Lauf (22.11.2026)**
- [x] Foto: Anschrift wird auch mit „ust“, „vat“, „fax“, „bic“ im Wort erkannt (z. B. Industriestraße)
- [x] Beträge landesüblich: Englisch mit Punkt, Tausendertrennung in allen Sprachen (2.466,00 / 2,466.00 / 2 466,00)
- [x] Eingabe versteht alle Schreibweisen (1.299,99 / 1,299.99 / 1 299,99)
- [x] Französisch: kürzerer Suchtext „Rechercher un abonnement…“
- [x] Fußzeile scrollt mit statt dauerhaft Platz zu nehmen; weniger Leerraum über der Suche (Handy)
- [x] Karten: Preis immer rechts neben dem Namen, Trennlinie mit Abstand, drei Knöpfe in einer Zeile (geprüft ab 320 px)
- [x] Kündigungsschreiben: Textfeld nutzt die freie Höhe, Knöpfe bleiben sichtbar
- [x] Fristen-Hinweis beim Start deckend, auf dem Handy in voller Breite
- [x] Neue Test-APK gebaut: G:\AboWarnerMobile\builds\AWP-Test-2026-11-22.apk (Paket 7 bis 10, installiert sich über die alte AWP Test)
- [x] Erster Test auf dem Samsung S20 FE (22.11.2026): neun Befunde, bearbeitet in Paket 11. Warum „Seu monitoramento“ und 6,00 € angezeigt wurden, ist ungeklärt: Die APK von 17:42 enthält diesen Text nachweislich nicht und rechnet 6.99 und „6. 99“ richtig (ausgeführt und gemessen)
- [x] Zweiter Test auf dem S20 FE mit Stand 22.11.2026 18:53 0106b2a: fast alles in Ordnung, vier Punkte in Paket 12
- [x] Neue Test-APK mit sichtbarem Stand in der Fußzeile: G:\AboWarnerMobile\builds\AWP-Test-2026-11-22-1853.apk
- [x] Test-APK Paket 12: G:\AboWarnerMobile\builds\AWP-Test-2026-11-22-2048.apk
- [x] Dritter Test auf dem S20 FE mit Stand 22.11.2026 20:48 b490034: Vertragspartner, Schreiben, Erinnerung, Gekündigt-Anzeige in Ordnung; ein Punkt (Meldung bei fehlender Frist) in Paket 13
- [x] Test-APK Paket 13: G:\AboWarnerMobile\builds\AWP-Test-2026-11-22-2118.apk
- [ ] Test-APK Paket 13 auf Jens' Handy prüfen

**Paket 8 – Andere Länder (22.11.2026)**
- [x] Terminfehler Amerika behoben: Zahlungs- und Kündigungstermine nicht mehr einen Tag zu früh (nur update-2.0.2, nicht in 2.0.1; gespeicherte Daten waren immer richtig)
- [x] Datum im Format der App-Sprache und des Landes, nie in dem einer fremden Gerätesprache
- [x] Kalender beginnt je Land mit Sonntag, Montag oder Samstag
- [x] PDF in US-Letter in den USA und anderen Letter-Ländern, sonst A4
- [x] Währungssymbole landesüblich (29,90 € / €29.90 / R$ 29,90 / $29.90)
- [x] Hauptwährung wählbar (Weltkugel), automatisch nach den Abos und dem Land
- [x] Währung als Auswahlliste (62 Währungen) statt Freitext; alte und unbekannte Eingaben bleiben erhalten
- [x] Währungsnamen in der Auswahl fest hinterlegt für alle 62 Währungen in DE/EN/ES/FR/PT (CLDR), unabhängig von den Sprachdaten des Geräts; vorher stand auf manchen Handys z. B. „AOA – AOA“ (19.12.2026, src/waehrungsnamen.js, noch nicht in einem Build)
- [x] Umgerechnete Summen mit „ca.“, Kurse der EU-Kommission November 2026; nicht umrechenbare Währungen werden nicht mitgezählt und genannt
- [x] Foto: „$“ nach Land, mehr Währungen erkannt
- [x] Jahressumme nicht mehr aus dem gerundeten Monat gerechnet
- [x] Kündigungsschreiben je Land: Deutsch, Englisch (GB, USA), Spanisch (Spanien, Lateinamerika), Französisch (Frankreich, Belgien, Schweiz, Kanada), Portugiesisch (Brasilien, Portugal)
- [x] Französisch „jusqu’au“ statt „avant le“
- [x] Monatsende: Zahlungen am 29., 30. oder 31. landen in kurzen Monaten am Monatsletzten und danach wieder am richtigen Tag (nur update-2.0.2)
- [x] Kündigungsschreiben von Kira gegengelesen und angepasst (22.11.2026, Paket 10)
- [ ] Kündigungsschreiben von Muttersprachlern gegenlesen lassen (alle außer Deutsch; neu: Einschreiben-Vermerke in de, en, es, pt). Vorlage: store-screenshots/kuendigungsschreiben-pruefen.md (nur lokal)
- [ ] Kurse vor jedem Update auffrischen (src/waehrungen.js)

**Paket 9 – Amerikanisches Englisch und Fehlersuche (22.11.2026)**

- [x] Englische App-Fassung in amerikanischer Schreibweise (canceled, recognized, Telecom …); britische Geräte behalten „Town and postcode“
- [x] Karte: „1 Tag bis Zahlung“ statt „1 Tage“ (5 Sprachen)
- [x] Bleibt die App über Mitternacht offen, werden Termine und Erinnerungen beim Zurückkehren erneuert
- [x] Doppeltes Tippen auf „Speichern“ legt ein Abo nur einmal an
- [x] Eigene Kategorie aus einer Sicherung bleibt beim Bearbeiten erhalten (wurde vorher zu „Streaming“)
- [x] Sonderzeichen wie „&copy“ im Namen bleiben beim Bearbeiten unverändert
- [x] Unmögliche Beträge (unendlich, „1.2.3“) werden abgelehnt; ein kaputter Betrag macht die Summe nicht mehr leer
- [x] Frist „1e3“ wird als 1000 gelesen statt als 1
- [x] Sehr lange Namen: Dateiname des Schreibens gekürzt (Teilen schlug sonst fehl), Titel im Brief-Fenster bricht um
- [x] Sehr große Summen und PDF-Beträge werden kleiner geschrieben statt abgeschnitten; PDF kennt œ, ™, š, ž
- [x] Fehlermeldung im Formular verschwindet nach dem Schließen
- [x] Fremde Angaben in einer Sicherungsdatei (Turnus „constructor“) können die App nicht mehr aufhängen
- [ ] Offen: drei Nachkommastellen (KWD, TND): „1.250“ wird als 1250 gelesen
- [ ] Englischer Text in der App: von Muttersprachler (USA) gegenlesen lassen

**Paket 10 – Sicher speichern, Briefe, Frist (22.11.2026)**

- [x] Zweite Sicherheitskopie der Abo-Datei (abos-kopie.json): Ist die Hauptdatei beschädigt oder verschwunden, stellt die App die Abos beim Start wieder her und sagt es
- [x] Beschädigte Dateien werden aufgehoben und nie überschrieben; geht das nicht, ist Speichern gesperrt (mit Hinweis)
- [x] Jedes Speichern wird zurückgelesen und verglichen; schlägt es fehl, erscheint „Nicht gespeichert“, Eingaben bleiben im Formular (Anlegen, Bearbeiten, Löschen, Kündigen, Sprache/Währung, Absender)
- [x] Teilen: echter Fehler wird gemeldet (vorher wie „abgebrochen“ behandelt)
- [x] Gerätesicherung (iCloud/Google) und Sicherheitskopie im Datenschutztext in der App (5 Sprachen)
- [x] Kündigungsfrist bei der Eingabe höchstens 10 Jahre (3650 Tage, 520 Wochen, 120 Monate); alte Daten mit unsinniger Frist zeigen gelb „Frist prüfen“ statt grün „Sicher“
- [x] Schreiben: Schalter „Per Einschreiben“ (Standard aus), Vermerk nur dann, in allen 11 Fassungen
- [x] Schreiben: es-ES-Kernsatz, englischer Betreff „Cancellation – …“, deutsche Unterschriftslinie
- [x] Schreiben: Von Hand geänderter Text bleibt erhalten, wenn danach Absender oder Einschreiben geändert wird
- [x] Datenschutzseite auf abo-warner-pro.com um die zweite Sicherheitskopie und die aufgehobene beschädigte Datei ergänzt, 5 Sprachen (veröffentlicht 22.11.2026, Commit 260c296)

**Paket 11 – Rückmeldungen vom Handy (22.11.2026)**

- [x] Beträge: Punkt und Komma, Leerzeichen der Tastatur („6. 99“), fremde Ziffern und Währungszeichen davor werden verstanden; Unklares wird mit Hinweis abgelehnt, nie still gekürzt
- [x] Kostenfeld zeigt beim Tippen das Zeichen des Landes und nach dem Verlassen genau den Betrag, der gespeichert wird
- [x] Kündigungsschreiben wird als PDF geteilt (A4 oder US-Letter, fetter Betreff, Platz für die Unterschrift); Namen wie Łukasz oder Иван werden richtig gedruckt; Kopieren in die Zwischenablage bleibt
- [x] Foto: Anbieter und Anschrift aus Absenderzeile und mehrspaltiger Fußzeile; Bank, Zahlungsdienst und Empfänger zählen nicht; „Max Mustermann“ wird nicht mehr zur Marke „Max“
- [x] Foto: verliert die Texterkennung das Komma (29,99 → 299), wird der Betrag aus Netto und Steuer berechnet oder weggelassen
- [x] Foto: Turnus aus dem Abrechnungszeitraum, Datum auch aus „Datum: …“ auf Rechnungen
- [x] Kategorie: im Formular alle neun, neutral „Bitte wählen“; Foto schlägt sie aus dem Inhalt vor
- [x] Hilfe, App und Store-Texte: PDF-Übersicht nur zum Lesen und Drucken, Wiederherstellen nur mit der Sicherung; wer eine PDF als Sicherung wählt, bekommt eine klare Meldung
- [x] Alle Sprachen auf alte Textreste geprüft (Vergleich mit dem Stand vom 14.11.): keine
- [ ] Foto-Funktion mit echten Rechnungen auf dem Handy prüfen (hier nur mit selbst gebauten Beispielrechnungen und Tesseract am PC)

**Paket 12 – Vertragspartner, Währungszeichen, PDF-Übersicht (22.11.2026)**

- [x] Foto: Vertragspartner nur mit Beleg (Anschrift in der Absenderzeile, Registerangaben, Kontaktzeile darunter oder erkennbarer Empfänger weiter unten), sonst bleibt das Feld leer; nie die Anschrift des Empfängers, keine Wortreste wie „Ihre“ oder „Kundenreferenz“
- [x] Gemerkte eigene Anschrift wird nie Vertragspartner; ist sie schon gespeichert, lässt das Schreiben sie weg und warnt (5 Sprachen)
- [x] Tipp im Schreiben: Einzahl und Mehrzahl, Aufzählung mit „und“ (5 Sprachen)
- [x] Portugiesisch: Euro hinten („6,99 €“), Real vorn („R$ 6,99“); auf brasilianischen Geräten Euro landesüblich „€ 6,99“
- [x] PDF-Übersicht: Ł, Ş, Kyrillisch, Japanisch, Hebräisch und Emoji werden gezeichnet statt „?“ (dann Text in der PDF nicht markierbar); Emoji werden beim Kürzen nicht zerschnitten

**Paket 13 – Pflichtfelder**

- [x] Meldung nennt genau das fehlende oder falsche Feld, steht direkt am Feld und unter dem Knopf, Feld rot markiert, App scrollt hin; gilt für Neues Abo und Bearbeiten (5 Sprachen). Bei mehreren Feldern werden alle genannt
- [x] Markierung verschwindet, sobald das Feld geändert, per Kalender gewählt oder vom Foto ausgefüllt wird
- [x] Frist mit Nachkommastellen („2.5“) wird gemeldet statt still abgeschnitten
- [x] Auswahl „Jederzeit kündbar“ neben Tage/Wochen/Monate (5 Sprachen): Karte grün mit Hinweis auf die nächste Zahlung, keine Frist-Erinnerung, Probezeit erinnert weiter; auch in Schreiben, PDF-Übersicht, Sicherung und Hilfe. Vorhandene Abos (auch mit 0 Tagen) unverändert
- [x] Entscheidung: vorerst keine Erinnerung vor jeder Zahlung
- [x] Frist 0 und heute Zahlungstag: Vertragsende-Vorschlag ist jetzt der Tag vor der folgenden Zahlung (vorher gestern)

**Geprüft**
- [x] Keine Daten verlassen das Handy, kein Analytics-, Tracking- oder Werbe-SDK (14.11.2026)
- [x] Android-App ohne Internet-, Kamera- und Foto-Berechtigung

---

## 3. Noch offen für das Update

- [ ] iPhone-Zoom beim Antippen von Eingabefeldern: 16px allein reichte nicht (Build 2). Am 16.11.2026 vollständig behoben (Zoom aus, Tastatur-Plugin, seitlicher Überlauf, Ansicht springt zurück; Playwright-WebKit-Test 360/390/440 px ok), Commit 156568e in update-2.0.2 – Test auf echtem iPhone offen
- [ ] Foto-Funktion auf echtem iPhone testen (Codemagic-Build)
- [ ] Erkennungsqualität Tesseract auf Jens' Android-Handy testen
- [ ] Übersetzungen ES/FR/PT: Bedeutung prüfen (Kira anhand von Screenshots), Gegenleser optional später
- [x] Versionsnummer auf 2.0.2 setzen (24.11.2026)
- [x] Store-Screenshots erzeugt: 135 Bilder, 5 Sprachen, iPhone 6,9 und 6,3 Zoll, iPad 13 Zoll, Google Play (22.11.2026; DE/ES/FR mit Euro, EN mit Dollar im US-Format, PT mit Real; Ordner store-screenshots, nur lokal, nicht auf GitHub und nicht hochgeladen)
- [x] Store-Screenshots neu erzeugt ohne echte Markennamen (neutrale Musterdaten, 5 Sprachen), Gesten-Balken mit ruhigem Streifen; 135 Bilder, Markenprüfung je Bild 0 Treffer; Google-Auswahl in store-screenshots/google-2.0.2 (handy 7, tablet7 6, tablet10 6); alte Sätze in store-screenshots/_alt-2026-11-22 (27.11.2026)
- [x] Store-Screenshots für 2.0.2 neu in 5 Sprachen (de-DE, en-US, es-ES, fr-FR, pt-BR): je 23 Bilder (Google Handy 1080×1920: 8, iPhone 6,9 Zoll 1320×2868: 8, iPad 13 Zoll 2064×2752: 7) plus Vorstellungsgrafik 1024×500 je Sprache, neue Szene Kategoriefilter; Skript prüft jetzt angeschnittene Texte, Felder und Fensterkanten; jedes Bild einzeln geprüft (Sprache, Marken, Kanten, Pixelgröße, 24 Bit ohne Transparenz); Übersicht store-screenshots/uebersicht.html (01.12.2026, nur lokal, nicht hochgeladen)
- [x] Google Play: Handy-Screenshots (8) + Vorstellungsgrafik per API hochgeladen für de-DE, en-US, es-ES, es-419, es-US, fr-FR, fr-CA, pt-BR, pt-PT; Standardsprache von de-DE auf en-US umgestellt (en-US hat dafür dasselbe Icon wie de-DE bekommen, Prüfsumme gleich); en-GB/CA/AU/IN/SG/ZA ohne eigene Bilder (nutzen en-US); Texte unverändert; Skript tools/play-store-bilder.mjs, Schlüssel nur über GOOGLE_PLAY_JSON außerhalb des Projekts (02.12.2026)
- [ ] Google Play: Tablet-Screenshots (7 und 10 Zoll) im de-DE-Eintrag sind noch vom 27.11.2026

**Update 2.0.3 (Zweig update-2.0.3, 03.12.2026)**
- [x] Kosten-Kacheln (aktive Abos, Kosten pro Monat/Jahr) rechnen mit derselben gefilterten Liste wie die Abo-Liste (Suche + Kategorie); ohne Filter wie bisher alle Abos; "Fristen fällig" zählt weiter über alle Abos; 6 neue Tests (323 Tests grün)
- [x] Version 2.0.3: iOS Build 5, Android versionCode 3
- [x] Apple-Screenshots neu (iPhone 6,9" 8 Bilder, iPad 13" 7 Bilder, 5 Sprachen) mit neuen Filter-Summen; Skript prüft jetzt auch angeschnittene Kastenränder; jedes Bild einzeln geprüft
- [x] "Neu in dieser Version" in 5 Sprachen (fastlane/appstore-2.0.3/release_notes)
- [x] Codemagic-Workflow ios-update-2-0-3: Build + TestFlight, danach fastlane deliver: Version 2.0.3, Screenshots ersetzen und "Neu in dieser Version" nur für vorhandene Sprachen, nicht einreichen
- [x] Lauf #1 brach beim Store-Schritt ab ("invalid curve name": Schlüssel kam mit kaputtem Format an); behoben: Schlüssel wird als geprüfte .p8-Datei geschrieben, Store-Schritt läuft jetzt vor dem Build (04.12.2026)
- [x] ~~Workflow ios-update-2-0-3 erneut starten~~ entfällt: Build 5 kam über "iOS – Build, Sign & TestFlight"; Store-Seite per API mit eigenem Schlüssel 737K3JKZZ7 (liegt nur in C:\Users\Jens\.secrets) erledigt (04.12.2026)
- [x] App Store 2.0.3: Sprachen en-US, es-ES, fr-FR, pt-BR neu (de-DE vorhanden); Name, Untertitel, Beschreibung, Keywords, Werbetext, Support-/Marketing-URL je Sprache; Beschreibungen und Namen gleich den Google-Play-Texten; Werbetext EN/ES/FR/PT = Google-Kurzbeschreibung + Datenschutzsatz aus der Beschreibung; "Neu in dieser Version" je 1 Satz; je Sprache 8 iPhone-6,9"- und 7 iPad-13"-Bilder (de-DE: alte 7+6 ersetzt); Build 5 mit Version 2.0.3 verknüpft; nicht eingereicht (04.12.2026)
- [ ] Hauptsprache App Store auf en-US (am 22.12.2026 meldet Apple per API bereits en-US; wann und von wem umgestellt, ist unklar, bitte in App Store Connect ansehen): Apple lehnte zuvor ab (409 MISSING_SCREENSHOTS_PRIMARY_LOCALE: verlangt en-US-Bilder für jede Version, die Live-Versionen 2.0.1/2.0.2 haben kein en-US)
- [ ] Google Play: Handy-Screenshots 03_kategoriefilter zeigen noch die alten Summen (Filter-Bild für 2.0.3 nur bei Apple erneuert)
- [ ] Screenshots ansehen und freigeben (Jens, Kira)
- [x] Store-Texte in 5 Sprachen auf Stand 2.0.2 vorbereitet, mit Änderungsliste (22.11.2026, store-assets/store-texte.md, nicht hochgeladen)
- [x] Store-Texte: „Jederzeit kündbar“ in Beschreibung und „Was ist neu“ ergänzt, 5 Sprachen mit den Begriffen aus der App; alle Felder nachgezählt, alle innerhalb der Grenzen (24.11.2026)
- [x] Store-Texte: Kartenanzeige richtiggestellt („Kündigung möglich bis …“, „Jederzeit kündbar“, „Gekündigt zum …“), neu: Schreiben je Land, „Per Einschreiben“, Mitteilung am letzten Tag, Hilfe; veralteter Datenschutz-Hinweis entfernt; ES/FR „Was ist neu“ gekürzt; alle Felder innerhalb der Grenzen (24.11.2026)
- [x] Store-Texte: DE-Kurzbeschreibung nach Vorgabe Jens; Datenschutz-Zeile präzisiert (App speichert nur auf dem Gerät, überträgt nichts, keine Weitergabe an Dritte), 5 Sprachen; Beschreibungen ohne Gedankenstriche (26.11.2026)
- [ ] Store-Texte freigeben (Jens, Kira), ES/FR/PT gegenlesen lassen
- [x] Datenschutzseite auf abo-warner-pro.com in 5 Sprachen auf Stand 2.0.2 (neue Felder, Foto-Funktion, Link zu appvektor.com, Gerätesicherung; veröffentlicht 22.11.2026, Commit f35d757)
- [x] Play Console Datensicherheit geprüft (22.11.2026): „keine Daten erhoben, keine geteilt“ passt weiter; in der Console selbst noch von Jens zu vergleichen
- [ ] Hinweis an Apple in den Prüfnotizen (Link zu appvektor.com, in der App wird nichts verkauft)
- [ ] Anleitung für Tester, wie man ein Abo richtig einträgt
- [ ] Gesperrte Dateien vom alten Rechner bereinigen (ios/App/App.xcodeproj/project.pbxproj, android/build/reports/problems/problems-report.html) – als Administrator löschen, dann project.pbxproj mit `git checkout` wiederherstellen

---
**Update 2.1.0: Kostenlos + Pro (Zweig update-2.1.0, 21.12.2026; mit Korrekturen und Prüfung Runde 2 auf GitHub, nicht gemergt; nicht in die Stores hochgeladen)**
- [x] Plan PLAN-KOSTENLOS.md von Jens freigegeben (21.12.2026), Entscheidungen oben im Plan
- [x] Kostenlos bis 3 Einträge (Abos und Verträge, auch gekündigte), alle Funktionen; ab dem 4. erscheint statt des Formulars der Pro-Dialog; zweite Prüfung beim Speichern (Eingaben bleiben stehen)
- [x] Pro = Einmalkauf "pro_unbegrenzt" (nicht verbrauchbar), Knopf „Unbegrenzt freischalten – [Preis aus dem Store]“, nie fester Preis im Code
- [x] „Käufe wiederherstellen“ im Dialog und in der neuen Statuszeile unter „Daten sichern“
- [x] Bestandskäufer automatisch Pro (Stichtag 10.01.2027 einschließlich, vorher 31.01.2027, geändert 22.12.2026): iPhone über Apples Kaufbeleg (Kaufdatum vor Stichtag oder Build 1–5; zählt nicht bei Umgebung Sandbox/Xcode und nicht bei Kaufdatum bis 01.01.2026), Android über das erste Installationsdatum, beide zusätzlich über Daten einer älteren Version beim ersten Start; einmaliger Danke-Hinweis
- [x] Unklarer Stand (offline, Store antwortet nicht, iOS 15 ohne Beleg) = Pro, nie gesperrt; Kauf bleibt offline erhalten; Entzug nur bei gemeldeter Erstattung (nur Apple meldet das; Android nimmt Pro nie weg, seit Prüfung F3)
- [x] Eigene Plugins ohne Fremddienst: iOS StoreKit 2 (ios/App/App/KaufPlugin.swift), Android Google Play Billing 9.2.1 (KaufPlugin.java)
- [x] Android: Googles Kauf-Bibliothek bringt einen Google-Protokolldienst mit Internet-Berechtigung mit; Entscheidung Jens: Internet-Berechtigung per Manifest entfernt (im fertigen Paket geprüft: kein INTERNET; neu: BILLING, ACCESS_NETWORK_STATE)
- [x] Texte in DE/EN/ES/FR/PT: Dialog, Meldungen, Statuszeile, Hilfe-Abschnitt „Kostenlos oder Pro?“, Datenschutz-Absatz „In-App-Kauf“
- [x] Version 2.1.0: Android Store-Build versionCode 6, Kauf-Test-Build versionCode 5 („2.1.0-kauftest“), iOS Build fest 7 (22.12.2026; vorher 5 / 4 / 6, Prüfung F1/F2)
- [x] Tests: tests/pro.test.js (alle Tests grün), Browsertest mit nachgebautem Store (43 Prüfungen, 5 Sprachen, 320/360 px), Android-Release lokal gebaut
- [ ] Datenschutz-Absatz von Kira rechtlich prüfen lassen (App und Webseite, auch die neue Rechtsgrundlage auf der Webseite)
- [x] Datenschutzseite abo-warner-pro.com um den In-App-Kauf ergänzt, 5 Sprachen (22.12.2026, Zweig datenschutz-2.1.0, Commit 58cb85f; seit 22.12.2026 VERÖFFENTLICHT, live in 5 Sprachen geprüft; BERICHT-DATENSCHUTZ-WEB.md, BERICHT-FIX-WEB-APP.md). appvektor.com braucht nichts
- [x] abo-warner-pro.com live ohne echte Marken (22.12.2026, Zweig datenschutz-2.1.0, Commits 2021ea3 und 49c8681, veröffentlicht): Beispielkarte Streaming-Abo, Musik-Abo, Haftpflicht, Fitnessstudio mit 4 aktiven Abos; Leiste nur Kategorien; Jahresübersicht aus denselben vier Beträgen (1.150,56 €); verstecktes Dashboard (Erkennungsliste, Beispiel-Kontoauszug, Vorlagen) neutral; alle Sprachen. Preis und Kernaussage dort unverändert. Achtung: live = datenschutz-2.1.0, nicht main (main = 96933ac)
- [x] Paket vc5 untersucht: keine INTERNET-, Standort-, Kamera- oder Foto-Berechtigung; Play Billing 9.2.1 bringt Googles Protokolldienst (CCT) und play-services-location 19.0.0 mit, beide aus der App heraus wirkungslos; Google „Datensicherheit“: weiter „keine Daten erhoben“, Apple: „No, we do not collect data“ (Antworten je Frage im Bericht)
- [x] Datenschutz in der App, 5 Sprachen (22.12.2026, BERICHT-FIX-WEB-APP.md): „In-App-Kauf“ nennt jetzt den ganzen Stand von Pro (freigeschaltet, Grund, Danke-Hinweis, Anlegedatum), sinngleich zur Webseite; Abschnitt 2 richtiggestellt (Abos in einer Datei, Absender im lokalen Speicher der App); Hilfe gegen den Code geprüft, kein Fehler
- [x] Webseiten auf kostenlos + Pro umgestellt, je Zweig kostenlos-pro, gepusht, NICHT veröffentlicht (22.12.2026): abo-warner-pro.com (Startseite, Preiszeile, Abzeichen, FAQ mit 4 neuen Fragen, Titel, Beschreibung, Schema.org Preis 0; echte Marken in Vorschau und Logo-Leiste ersetzt; Commit 6e99bfd, enthält Teil A) und appvektor.com (Produkttext, „Fairer Preis“, „Wer steckt dahinter?“; Commit a2ac286); 5 Sprachen auf 360/390/1280 px geprüft; Vorschaubilder store-assets/webseite-vorschau/
- [x] Startseite kostenlos-pro (22.12.2026, abo-warner-pro.com f96c2fe, 0dfbb37, c95dae4, NICHT veröffentlicht): „Kostenlos laden. 3 Abos oder Verträge gratis, mit allen Funktionen.“ groß direkt über den Store-Knöpfen, „Pro für unbegrenzt viele: einmalig 4,99 €, kein Abo.“ kleiner darunter, auch im Schlussbereich; doppelte Preiszeile unter den Knöpfen entfernt; „4,99 €“ auf beiden Seiten mit geschütztem Leerzeichen (appvektor.com kostenlos-pro 939cefb); 360/390/1280 px in 5 Sprachen geprüft; Vorschaubilder store-assets/webseite-vorschau/ neu (Startseite Handy/PC, appvektor-Produktkarte Handy/PC)
- [ ] Teil B erst veröffentlichen, wenn der Preis auf 0 steht (Befehle in BERICHT-DATENSCHUTZ-WEB.md, Abschnitt 5)
- [x] appvektor.com: App-Bild in der Produktkarte durch ein neues Bild mit neutralen Musterdaten ersetzt (gleiches Format 952 × 834 JPEG, tools/webseite-appbild.mjs), live seit 22.12.2026 (Zweig sprachen 6c68fee, auch in kostenlos-pro)
- [x] Play Console: Produkt pro_unbegrenzt angelegt (belegt durch den Kauftest: Preis 4,99 € kam von Google)
- [ ] Jens: Produkt in App Store Connect anlegen (was dort nötig ist: BERICHT-IOS-KAUF.md, Frage 4)
- [x] Android-Kauftest auf echtem Gerät bestanden (22.12.2026, Kauf-Test-Build versionCode 4 „2.1.0-kauftest“, interner Test): 3er-Grenze, Preis 4,99 € von Google, Testkauf, Pro nach „Daten löschen“ automatisch wiederhergestellt, Sicherung zurückspielen
- [ ] Test auf echtem iPhone (TestFlight) nach Testplan G
- [x] iOS-Kaufprüfung untersucht, nur gelesen, kein Code geändert (BERICHT-IOS-KAUF.md, 22.12.2026): TestFlight-Tester bekommen Pro nicht automatisch; bei Apples App-Prüfung ist es nicht ausgeschlossen
- [x] Änderung aus BERICHT-IOS-KAUF.md (Frage 3) von Jens freigegeben und eingebaut: Beleg nur mit Kaufdatum nach 01.01.2026, nicht bei Sandbox/Xcode, ohne lesbares Datum entscheidet der Build; neuer Stichtag 10.01.2027; 8 neue Tests, 404 von 404 grün (22.12.2026, BERICHT-STICHTAG.md)
- [ ] iOS-Build 7 mit diesem Stand bei Codemagic bauen (noch nicht gebaut; Projekt und Prüfschritt stehen auf 7)
- [x] Prüfnotiz für Apple (store-assets/pruefnotiz-2.1.0.md, englischer Kasten) in Version 2.1.0 unter „App-Prüfungsinformationen → Notizen“ eingetragen; Kontaktdaten und „Anmeldung erforderlich: nein“ unverändert (22.12.2026)
- [x] App Store Connect per API (22.12.2026, BERICHT-APPLE-TEXTE.md): vorbereitete Version 2.0.4 in 2.1.0 umbenannt (keine zweite Version), Veröffentlichung von „automatisch“ auf manuell gestellt; Name, Untertitel, Schlüsselwörter, Werbetext, Beschreibung, „Neu in dieser Version“ für de-DE, en-US, es-ES, fr-FR, pt-BR aus store-assets/store-texte-2.1.0.md eingetragen und Zeichen für Zeichen zurückgelesen: alles gleich; Apple hat kein Feld abgelehnt. Weitere Sprachvarianten gibt es dort nicht. Nicht eingereicht, kein Build zugeordnet; Preis, Länder, Hauptsprache, Bilder, TestFlight, In-App-Kauf unverändert
- [x] Store-Texte 2.1.0 gegen den Code geprüft und nachgezählt: eine Korrektur, en-US „Free trials“ → „Trial periods“ (kein „kostenlos“ in keiner Sprache)
- [ ] Bei der Einreichung von 2.1.0: Build 7 zuordnen und den In-App-Kauf pro_unbegrenzt mitschicken (bei Apple angelegt, Zustand „bereit zur Einreichung“, nur gelesen 22.12.2026)
- [ ] Google Play: Store-Texte 2.1.0 noch nicht hochgeladen
- [x] Review-Screenshot Pro-Fenster, englisch: store-assets/apple-review/pro-fenster-en.png (22.12.2026, 1320 × 2868 PNG ohne Alpha, Preis „€4.99“; erstellt mit tools/apple-pruefbild.mjs aus dem fertigen www/ und einem nachgebauten App Store, App unverändert; BERICHT-APPLE-BILD.md). Nach dem iPhone-Test mit dem echten Fenster vergleichen; Hochladen in App Store Connect macht Jens
- [x] Unabhängige Prüfung (PRUEFBERICHT-2.1.0.md) und Korrekturen (PRUEFBERICHT-2.1.0-FIX.md), 21.12.2026: F1 Kauf-Test-Build für Android (Schalter nur beim Bauen), F2 Codemagic „iOS – Build, Sign & TestFlight“ fest 2.1.0 / Build 6 mit Abbruch, F3 Android nimmt Pro nie über leere Abfragen weg, F4 Hilfe: Android-Bestandskäufer ohne Google-Sicherung an kontakt@appvektor.com mit GPA-Bestellnummer (5 Sprachen), K1 Escape im Pro-Dialog schließt nicht mehr das Formular, K2 abgebrochene Apple-Anmeldung ohne falsche Meldung, K3 Android-Kauf hängt nicht mehr, K5 Grenze in der Hilfe aus dem Code, K6 Danke-Hinweis nur bei Daten aus 2.0.x; neue Tests tests/pro-pruefung.test.js
- [x] Zweite unabhängige Prüfung (PRUEFBERICHT-2.1.0-RUNDE2.md), 21.12.2026: F1–F4, K1, K2, K3, K5, K6 im Code behoben; kein Release-Blocker. F1 im fertigen Store-Bundle geprüft (Schalter fest aus, Code von Test- und Store-Bundle unterscheidet sich nur in diesem Wert). F2: Codemagic bricht bei Version/Build ≠ 2.1.0 / 6 ab, ohne Paket kein Upload. Entscheidungen Jens: erstattete Android-Käufe behalten Pro; versionCode 4 = Kauf-Test, 5 = Store, iOS fest Build 6
- [x] Dritte unabhängige Prüfung vor dem iPhone-Build (PRUEFBERICHT-2.1.0-RUNDE3.md), 22.12.2026: kein Release-Blocker; 404 von 404 grün; Bundle vc5 selbst nachgeprüft; KaufPlugin.swift passt zu pro.js (Feldnamen, Millisekunden), Übersetzen erst auf dem Mac. Vorher beachten: V1 Preis erst nach Veröffentlichung von 2.1.0 auf 0 und vor dem 11.01.2027 (sonst neues Datum + neuer Build), V2 bei Codemagic Branch update-2.1.0 wählen
- [ ] Codemagic „iOS – Build, Sign & TestFlight“ auf Branch **update-2.1.0** starten (nicht master: dort zählt der alte Ablauf noch hoch; Runde 3, V2). Codemagic nimmt die codemagic.yaml des gewählten Branches: Der Branch-Check (CM_BRANCH, seit 22.12.2026) wirkt nur auf Branches, deren codemagic.yaml ihn enthält, also nicht auf master. Jens wählt update-2.1.0 beim Start selbst; master bleibt unangetastet (Runde 4, F1)
- [x] Korrekturen aus Runde 3 (BERICHT-RUNDE3-FIX.md), 22.12.2026: K2 iPhone-Build-Regel nur bei reiner ganzer Zahl („2.1.0“, „1.0“ zählen nie als bezahlter Build); K4 Kauf-Bestätigung ab iOS 17 im aktuellen Fenster (purchase(confirmIn:)); K5 Kauf-Meldungen beim Start gehen nicht verloren (retainUntilConsumed); K6 Prüfnotiz mit Klammerteil; V2 Codemagic bricht bei anderem Branch ab; V1 feste Preis-Reihenfolge im Plan; 406 von 406 grün
- [x] K3 (kaputte Statusdatei) **bleibt so**: im Zweifel Pro, Käuferschutz (Entscheidung Jens, 22.12.2026; BERICHT-RUNDE3-FIX.md, Abschnitt K3). Ebenso K1 (Grenze 11.01.2027 12:00 UTC)
- [x] Vierte unabhängige Prüfung (PRUEFBERICHT-2.1.0-RUNDE4.md), 22.12.2026: kein Release-Blocker; K2, K4, K5, K6, V1 behoben; 406 von 406 grün; Bundle vc5 nachgeprüft (Web-Teil byte-gleich mit dem Stand); F1 Branch-Check wirkt nicht auf master
- [x] Korrekturen aus Runde 4 (BERICHT-RUNDE4-FIX.md), 22.12.2026: Kommentar in tests/pro.test.js richtiggestellt (K-R4-2), Satz zum Branch-Check oben richtiggestellt (F1), Prüfberichte und store-assets/google-uebersetzungen/ eingecheckt
- [x] K-R4-1 umgebaut (Freigabe Jens, 22.12.2026): KaufPlugin.swift sendet die Meldung kaufGeaendert über Capacitors Warteschlange "bridge" ((bridge as? CapacitorBridge)?.dispatchQueue), auf der auch addListener läuft; sonst wie bisher direkt. Hörer bleibt in load(), finish() und retainUntilConsumed bleiben. Noch nicht übersetzt (erst Codemagic)
- [x] Lokales master zur Sicherung zu GitHub gepusht (22.12.2026, 65e59ed → 4dbe95e, ohne Force; Freigabe Jens, vorher auf Zugangsdaten geprüft)
- [x] Ordner android/app/build von Jens gelöscht (gesperrte Datei vom alten Rechner)
- [x] Android-Bundles gebaut (21.12.2026, Upload-Schlüssel wie 2.0.2, kein INTERNET; nicht hochgeladen): Kauf-Test builds/AboWarnerPro-2.1.0-kauftest-vc4.aab (4 / „2.1.0-kauftest“, nur interner Test), Store builds/AboWarnerPro-2.1.0-release-vc5.aab (5 / „2.1.0“)
- [x] Store-Bundle vc5 neu gebaut mit Stichtag 10.01.2027 und neuer iPhone-Regel (22.12.2026, zuletzt nach den Korrekturen aus Runde 3: SHA-256 60c822bd…27a0ea; altes vc5 gelöscht; im Bundle geprüft: versionCode 5 / „2.1.0“, Kauf-Test-Schalter aus, neues Datum drin, kein INTERNET, gleiche Signatur; nicht hochgeladen). Das Test-Bundle vc4 ist unverändert und enthält noch den alten Stichtag; im Kauf-Test zählt das Installationsdatum aber nicht
- [x] ~~Store-Bundle vc6~~ **ERSETZT durch vc7 (22.12.2026 abends, s. u.) – vc6 nicht mehr hochladen**; Datei bleibt in builds/ liegen. Damals: Store-Bundle vc6 gebaut (22.12.2026, builds/AboWarnerPro-2.1.0-release-vc6.aab, SHA-256 73040231…ea55119, nach Runde-7-Fix neu gebaut; ersetzt sind ef7b9e3d (Runde 5), 73f0892f (Runde 6), a043d731 und 7b5703ff (Zwischenstände Runde 7), alle unter builds/_alt/…-vc6-ERSETZT-….aab): versionCode 6 / „2.1.0“, Kauf-Test-Schalter aus, gleiche Signatur, kein INTERNET, neuer Datenschutztext und neutrale Demo-Daten drin; nicht hochgeladen. vc5 nach builds/_alt verschoben (nicht hochladen)
- [x] Demo-Daten src/demo-seed.js neutral (Streaming-Abo, Fitnessstudio, Haftpflichtversicherung, Musik-Abo) und Platzhalter „z.B. Netflix“ im Formular in 5 Sprachen ersetzt (Entscheidung Jens 22.12.2026); 406 von 406 Tests grün
- [x] Korrekturen aus Runde 6 (store-assets/BERICHT-RUNDE6-FIX.md), 22.12.2026: Tests auf Store 6 / Kauf-Test 5 / iOS-Build 7; EN Apostroph, DE Anführungszeichen Datenschutz §6, FR durchgehend „éditeur“; vc6 neu gebaut (SHA-256 73f0892f…b420c2); **406 von 406 Tests grün** (nach dem letzten Code-Commit 0610361)
- [x] Webseiten Runde 6 (live, 22.12.2026): Facebook-Link überall entfernt, auch aus den Datenschutztexten (privates Profil, Entscheidung Jens); abo-warner-pro.com: FR „d’AppVektor“ und „(en allemand) :“, Jahreszahl der Jahresübersicht weg, Impressum/Datenschutz mit Titel und Beschreibung in der gewählten Sprache, PT „€ 4,99“, ES/PT „Seguro“, EN Apostroph; appvektor.com: amerikanische Schreibweise. In beide Zweige kostenlos-pro übernommen; dort zusätzlich ES/PT-Bereichsname wie in der App, PT „Conta Apple/Conta do Google“, FAQ Datensicherheit berichtigt (nicht veröffentlicht)
- [x] EN-Datenschutz abo-warner-pro.com: „data centre“ → „data center“, übrige britische Schreibweisen amerikanisch (22.12.2026, live)
- [x] Korrekturen aus Runde 7 (store-assets/BERICHT-RUNDE7-FIX.md), 22.12.2026: DE Komma vor „bevor“ (App + Webseite), „zahlst nicht noch einmal“ (Store-Text, Apple de-DE aktualisiert, FAQ kostenlos-pro), Striche je Sprache einheitlich (App 5 Sprachen, alle 3 Webseiten), Markenhinweis übersetzt, Art.-6-Schreibweise je Sprache, ES-Badge „Consíguelo“, „Excel“ → „Tabelle“, FAQ-Frage Erinnerung (EN/FR/PT), Startseite Titel/Beschreibung je Sprache, appvektor lang pt-BR, Produktbild mit gestellter Uhr (AWP_BILD_HEUTE, Fristen ab Ende 2027), wieticktkiwirklich EN amerikanisch + Beschreibungen der Rechtsseiten; kostenlos-pro: ES/PT Pro-Hinweis, PT „€ 4,99“; vc6 neu (SHA-256 73040231…ea55119); **406 von 406 Tests grün**
- [x] Store-Bilder 2.1.0 neu erstellt (store-assets/BERICHT-STORE-BILDER.md, 22.12.2026): gestellte Uhr 27.12.2027 (AWP_BILD_HEUTE), alle Fristen/Zahlungen ab 01.01.2028, Briefdatum 27.12.2027; gleiche Motive, Reihenfolge und Größen wie bisher (Apple-Stand per API nur gelesen: je Sprache 8 × iPhone 6,9" 1320 × 2868 + 7 × iPad 13" 2064 × 2752; Google: je Sprache 8 × Handy 1080 × 1920, de-DE zusätzlich 6 × 7" und 6 × 10" 2064 × 2688); 5 Sprachen, 132 Dateien unter store-screenshots/2.1.0/ (nur lokal, nicht auf GitHub), jedes Bild einzeln angesehen, kein Fehler, kein Preis/„kostenlos“/„Einmalkauf“, keine Marken; Vorstellungsgrafiken unverändert übernommen. Werkzeuge: tools/store-bilder/ (lauf, daten, ablegen), tools/apple-store-bilder-lesen.mjs (nur lesen). App-Code und vc6 unverändert
- [x] Store-Bilder 2.1.0 Korrektur (22.12.2026 abends, Bericht Abschnitt „Korrektur 22.12.2026 abends“): 10 Bilder ersetzt. Google-Vorstellungsgrafik alle 5 Sprachen neu mit tools/store-bilder/vorstellungsgrafik.mjs (AWP-Logo rund freigestellt ohne Kasten, Unterzeile 32 px statt ca. 7 px Abstand, Logo + Text gemeinsam mittig, 1024 × 500 24-Bit-PNG ohne Alpha, Schriften Poppins/Inter mit OFL in tools/store-bilder/schriften/); pt-BR-Text „Assinaturas e contratos sob controle.“ statt „à vista“; iPad 03_kategoriefilter alle 5 Sprachen ohne Fußzeile „© 2026 AppVektor“ (nur bei der Aufnahme ausgeblendet, App unverändert); ablegen.mjs kopiert die Grafik nicht mehr. ~~Offen: „à vista“ im pt-BR-Werbetext~~ → erledigt in Runde 8
- [x] Runde 8 (store-assets/BERICHT-RUNDE8.md, 22.12.2026): pt-BR-Werbetext „sob controle“ statt „à vista“ (141 Zeichen) in store-texte-2.1.0.md und App Store Connect 2.1.0 (zurückgelesen, sonst nichts geändert, nichts eingereicht). Neu geprüft: App-Texte 5 Sprachen, Verhalten kostenlos/Pro (52/52), Sicherung (17/17), Fristen/Kosten in 6 Zeitzonen (je 52/52), **406 von 406 Tests grün**, vc6 (Signatur, Version, Berechtigungen, Inhalt = aktueller Code), Store-Texte (Grenzen, Aussagen, ASC gleich Datei), 132 Store-Bilder (Format, Sprache, Inhalt). Ergebnis: vc6 einreichbar ja; 1 Fehler F1, 11 Geschmackspunkte
- [x] Runde-8-Fix (store-assets/BERICHT-RUNDE8-FIX.md, 22.12.2026 abends): F1 Rückfrage beim Wiederherstellen bei 1 Abo in Einzahl (daten.werdenErsetzt.eins, 5 Sprachen) und gleichartiger Fehler „1 von N Einträgen sind unvollständig“ (sicherung.beschaedigt.eins); G1 Hinweis für Bestandskäufer mit kontakt@appvektor.com in der Hilfe „Kostenlos oder Pro?“ und in „kein Pro-Kauf gefunden“ (iOS + Android); G2 PDF es/pt „en cualquier momento“ / „a qualquer momento“. Alle Zahlentexte mit 0/1/2 in 5 Sprachen durchgespielt, im Browser bei 320 px angesehen; **411 von 411 Tests grün**. G3–G11 bleiben (Entscheidung Jens)
- [x] ~~Store-Bundle vc7~~ **ERSETZT durch vc8 (22.12.2026 abends, s. u.) – vc7 nicht mehr hochladen**; Datei bleibt in builds/ liegen. Damals: builds/AboWarnerPro-2.1.0-release-vc7.aab, SHA-256 15daf687863287fad29d8ce705727ac6287c38f0654a8d00252a20f4f563030d, versionCode 7 / „2.1.0“, ersetzte vc6
- [x] Runde 9 (store-assets/BERICHT-RUNDE9.md, 22.12.2026 abends): letzte volle Prüfung 2.1.0 (Texte 5 Sprachen, Verhalten, vc7, Store-Texte, 132 Store-Bilder, GitHub-Stand); vc7 einreichbar ja; F1 Statuszeile „5 von 3 Einträgen genutzt“, G12–G14
- [x] Runde-9-Fix (store-assets/BERICHT-RUNDE9-FIX.md, 22.12.2026 abends): F1 ohne Pro bei mehr als 3 Einträgen eigener Satz „Kostenlose Version: 5 Einträge gespeichert. Neue Einträge nur mit Pro.“ (pro.statusUeberGrenze); G12 am Zahltag „Zahlung heute · Frist …“ (karte.zahlungHeute); G13 Wiederherstellen ohne vorhandene Abos: „Sicherung wiederherstellen?“, Knopf „Wiederherstellen“, nicht rot (daten.wiederherstellenTitel/-Knopf); je 5 Sprachen. Zahlentexte mit 0/1/2/3/4/12 durchgespielt, keine gleichartigen Fehler; 320 px im Browser angesehen; **416 von 416 Tests grün**. G14 bleibt (Entscheidung Jens)
- [x] Store-Bundle **vc8** gebaut (22.12.2026 abends, builds/AboWarnerPro-2.1.0-release-vc8.aab, SHA-256 3403e2ee69738c1609941f42fd05d919fd0d61bdb866ed9d034d9a40a5b79b75): versionCode 8 / „2.1.0“, Kauf-Test aus, Upload-Schlüssel wie 2.0.2; gegenüber vc7 nur index.js, versionCode und Signatur anders; nicht hochgeladen. **Ersetzt vc7.** Kauf-Test-Build wäre jetzt 7; iOS bleibt Build 7 (noch nicht gebaut)
- [x] Store-Bilder 2.1.0 hochladen (Apple 75, Google 40 + 12 Tablet + 5 Grafiken) – **Google erledigt 22.12.2026** (s. u.), **Apple erledigt 22.12.2026** (s. u.) – erst nach Prüfung durch Jens
  - Google: Versuch 22.12.2026 (store-assets/BERICHT-GOOGLE-BILDER.md, tools/play-store-bilder.mjs Modi lesen/hochladen/pruefen): 9 Sprachen hochgeladen, validate ohne Fehler, **Commit mit changesNotSentForReview=true von Google abgelehnt** („Changes are sent for review automatically…“), Edit verworfen, nicht ohne Parameter wiederholt. Nachgelesen: Bilder, Texte 2.1.0, Icon, Standardsprache en-US unverändert, also **noch alte Bilder in Google Play**. Offen: in der Play Console „Verwaltete Veröffentlichung“ ansehen.
  - Google: **hochgeladen und zur Prüfung gesendet** 22.12.2026 (Freigabe Jens, BERICHT-GOOGLE-BILDER.md zweiter Durchgang): 9 Sprachen je 8 Handy-Bilder + Vorstellungsgrafik, de-DE 6 + 6 Tablet; validate ohne Fehler, Commit ohne changesNotSentForReview erfolgreich (Edit 08320648403499203488), damit auch Produktionsrelease 8 (2.1.0) und Store-Texte 2.1.0 zur Prüfung. Nachgelesen: Bilder = Dateien (sha256), Texte, Icon, Standardsprache en-US, Tracks unverändert. Prüfstatus in der Console nicht gesehen. Hinweis fr-FR/fr-CA: API liefert normale statt geschützte Leerzeichen vor „:;?!“ (26 Stellen), Ursache unklar.
  - Apple: **hochgeladen, nicht eingereicht** 22.12.2026 (store-assets/BERICHT-APPLE-BILDER.md, tools/apple-store-bilder.mjs): Version 2.1.0 iOS (PREPARE_FOR_SUBMISSION), 5 Sprachen je 8 iPhone 6.9" (APP_IPHONE_67) + 7 iPad 13" (APP_IPAD_PRO_3GEN_129) = 75 Bilder ersetzt, alle COMPLETE, Reihenfolge und MD5 gleich den Dateien, keine alten übrig; Zustand vorher/nachher in store-assets/apple-zustand/. Einreichen offen (iPhone-Build 7, Test auf echtem iPhone).
- [x] Google Play: Länderpreise für pro_unbegrenzt Spanien/Frankreich angeglichen – laut Jens erledigt (Meldung 23.12.2026; Runde 6, F2)
- [ ] Google Play: USA/Brasilien weichen beim Preis von pro_unbegrenzt vom App Store ab (Runde 6, F2) – angleichen oder so lassen? Entscheidung Jens
- [ ] Entscheidung Jens: Markenliste der Foto-Erkennung (src/texterkennung-anbieter.js, texterkennung-auswertung.js) bleibt? Sie erkennt Anbieter auf Rechnungen und wird nie als Beispiel gezeigt; ersetzen würde die Erkennung verschlechtern
- [x] Altes Archiv store-screenshots/_alt-2026-11-22 (Bilder mit echten Marken) in den Papierkorb verschoben (24.12.2026)
- [x] Altes Bundle builds/AboWarnerPro-2.1.0-release-vc4.aab (Stand vor den Korrekturen) gelöscht (21.12.2026)
- [ ] Play Console: Kauf-Test-Release (versionCode 4) nie in die Produktion hochstufen; Produktions-Release mit versionCode 8 neu anlegen (builds/AboWarnerPro-2.1.0-release-vc8.aab, vc6 und vc7 ersetzt; Runde 2, K-R1)
- [ ] Später: Android-Kauf meldet evtl. „nicht geklappt“, obwohl Kauf noch läuft (beim Kauf-Test beobachten, Runde 2 K-R3); Codemagic-Prüfung für spätere Versionen um „Build größer als 5“ ergänzen (K-R4)
- [x] Webseiten („Einmalkauf 4,99 €“) für die Umstellung vorbereitet (Zweige kostenlos-pro, siehe oben); Store-Texte und Prüfnotiz bei Apple seit 22.12.2026 eingetragen
- [ ] Preis auf kostenlos erst nach Veröffentlichung von 2.1.0 und vor dem 10.01.2027 (der 10.01. zählt noch als Bestand); ab 2.2.0 gilt für Android der 26.12.2026 (Entscheidung Jens 23.12.2026), iPhone bleibt beim 10.01.2027

**Update 2.2.0 – Auftrag 1 (Zweig update-2.2.0 vom Stand update-2.1.0, 23.12.2026; Bericht store-assets/BERICHT-2.2.0-AUFTRAG1.md; keine Versionsnummer geändert, kein Store-Paket, nichts hochgeladen)**
- [x] Hilfe-Knopf mit Wort („Hilfe“/„Help“/„Ayuda“/„Aide“/„Ajuda“), bei 320 px in allen 5 Sprachen einzeilig, App-Name nicht gekürzt
- [x] Hilfe als Fragenliste zum Aufklappen, höchstens 4 Schritte je Antwort: neues Handy, Daten weg, sichern, was eintragen, wie eintragen, kündigen, wann erinnert, kostenlos oder Pro (mit Bestandskäufer-Hinweis kontakt@appvektor.com); danach Frist, Farben, Währung; nichts verloren
- [x] Leere Liste beim ersten Start: „Was kostet dich regelmäßig Geld?“, Beispiele Miete, Strom, Handy, Versicherung, Fitnessstudio, Streaming (keine Marken), „Kein Bankzugang, kein Internet: Alles bleibt auf deinem Handy.“, Knopf öffnet nur das Formular; keine Beispieldaten
- [x] „Per E-Mail sichern“: normale Sicherungsdatei als Anhang ans Mailprogramm, Betreff und Text mit Anleitung zum Wiederherstellen; App verschickt nichts selbst; keine neue Berechtigung (Android nur <queries> mailto, INTERNET bleibt entfernt); ohne Mailprogramm Meldung + Teilen-Menü; Hinweis auf Vertragsdaten im Postfach
- [x] „Letzte Sicherung: heute/gestern/vor X Tagen (per E-Mail/als Datei)“; Abbruch, Entwurf, Fehler zählen nicht
- [x] Erinnerung beim Start: letzte Sicherung ab 60 Tagen und seitdem geändert, oder nie gesichert 60 Tage nach erstem Eintrag; „Später“ = 14 Tage Ruhe; nie zusammen mit dem Fristen-Hinweis (Fristen gehen vor)
- [x] Wiederherstellen aus der Mail-Datei auch bei geändertem Namen/Typ (.txt, UTF-16, Windows-1252); Dateiauswahl nicht mehr auf .json beschränkt; alte Sicherungen weiter lesbar
- [x] Datenschutz in der App (5 Sprachen) um „Sichern (freiwillig)“ und Postfach ergänzt
- [x] Geprüft: 444 von 444 Tests, Browserprüfung 389 von 389 (tools/pruefen-220.mjs; 5 Sprachen × 320/360/390 px, große Schrift 200 %), alle Bilder angesehen; dabei behoben: Kopf Spanisch 320 px, Überläufe bei großer Schrift; Android-Plugin kompiliert
- [ ] Auf echtem Handy prüfen: echte Mail-Apps (Android, iPhone), Abbruch-Erkennung Android, iPhone ohne Mail-Konto, Wiederherstellen aus heruntergeladenem Anhang, TalkBack/VoiceOver, Systemschriftgröße (iPhone folgt ihr evtl. nicht)
- [ ] iPhone-Plugin MailSicherungPlugin.swift noch nicht kompiliert (kein Xcode hier) – nächster Codemagic-Build
- [x] Webseite abo-warner-pro.com, Datenschutz für 2.2.0 vorbereitet (in Auftrag 2 erledigt, siehe unten); NICHT veröffentlicht
- [ ] Webseite abo-warner-pro.com: Funktionstexte und FAQ (src/lib/i18n/resources.ts) um „Per E-Mail sichern“, Erinnerung, Bestätigung, Ersparnis ergänzen – nicht gemacht (Auftrag nannte nur den Datenschutztext)

**Update 2.2.0 – Auftrag 2 (gleicher Zweig update-2.2.0, 23.12.2026; Bericht store-assets/BERICHT-2.2.0-AUFTRAG2.md; keine Versionsnummer geändert, kein Store-Paket, nichts hochgeladen, nichts veröffentlicht)**
- [x] „Bestätigung da?“: Datum beim Markieren als gekündigt; nach 14 Tagen Nachfrage beim Start (Ja / Nein / Später) und lokale Mitteilung um 9:00, nur wenn Mitteilungen erlaubt; Ja = Haken „Bestätigung erhalten“ auf der Karte (jederzeit setz- und entfernbar); Nein = Nachfass-Schreiben (kopieren oder PDF, alle Brieffassungen), erneut nach 14 Tagen; Später = 7 Tage Ruhe; zurückgenommen oder gelöscht = keine Nachfrage/Mitteilung; alte Kündigungen ohne Datum: keine Nachfrage, Haken geht
- [x] Kündigung zurücknehmen (im Bearbeiten-Formular, mit Rückfrage)
- [x] Ersparnis: nach dem Markieren „Du sparst X im Jahr“ (läuft der Vertrag noch: „ab Vertragsende“); Summe in der Übersicht in der Hauptwährung, „ca.“ bei Umrechnung; zurückgenommen = abgezogen; gelöschte Kündigung bleibt (Archiv ohne Namen); Kosten 0 = nichts; nichts doppelt, auch nach Sichern/Wiederherstellen
- [x] Bitte um Bewertung nur iPhone (Apple-Fenster ohne eigenen Text; ≥ 3 Einträge, ≥ 21 Tage nach dem ersten, höchstens alle 120 Tage, nur nach Speichern mit geschlossenem Formular, nie mit anderem Hinweis); BewertungPlugin.swift
- [x] Bitte um Bewertung Android: bewusst NICHT eingebaut (Googles In-App-Review nennt erhobene Daten in der Datensicherheit; „keine Daten erhoben“ nicht belegbar); Entscheidung Jens 23.12.2026: bleibt so
- [x] „App bewerten“ (Ergänzung 23.12.2026): dezenter Knopf neben „App weiterempfehlen“, Android und iPhone, 5 Sprachen; öffnet nur die Store-Seite (Android market://details?id=com.abowarner.pro, ersatzweise https://play.google.com/store/apps/details?id=com.abowarner.pro; iPhone https://apps.apple.com/app/id6824655836?action=write-review); eigenes kleines Plugin StoreSeite (Java/Swift), keine Bibliothek, keine Berechtigung, kein Aufploppen, keine Bitte um gute Bewertung; geht der Store nicht auf: kurze Meldung; Apple-Fenster unverändert; Satz im Datenschutz (App, Webseite datenschutz-2.2.0 1864aca und kostenlos-pro 1709d0d, nicht veröffentlicht)
- [x] „App weiterempfehlen“: dezenter Knopf beim AppVektor-Link, Teilen-Menü mit kurzem Text und https://abo-warner-pro.com; kein Preis, kein „kostenlos“, keine Berechtigung
- [x] Stichtag Android 26.12.2026 einschließlich (Grenze 27.12.2026 12:00 UTC), iPhone bleibt 10.01.2027; gespeicherter Bestand bleibt; Tests; PLAN-KOSTENLOS nachgezogen
- [x] Start: höchstens ein Hinweis, Reihenfolge Danke, Fristen, „Bestätigung da?“, alte Sicherung (Danke-Wettlauf mit Fristen behoben)
- [x] Sicherung mit neuen Feldern und Ersparnis-Archiv; alte Sicherungen bleiben lesbar
- [x] Hilfe (neue Frage „Was passiert nach dem Kündigen?“) und Datenschutz in der App, 5 Sprachen
- [x] Große Schrift: Karten, Formular, Fenster-Knöpfe, Hinweise brechen um statt abzuschneiden (alle Ansichten)
- [x] Store-Texte 2.2.0 in 5 Sprachen vorbereitet (store-assets/store-texte-2.2.0.md), nichts eingetragen
- [x] abo-warner-pro.com: Datenschutz 2.2.0 in 5 Sprachen (Zweig datenschutz-2.2.0 von datenschutz-2.1.0 = live; b3fcc88, bd9d409, 340a00d; in kostenlos-pro übernommen f3d7ced), Rechtsseiten brechen bei 320 px und großer Schrift um; gepusht, NICHT veröffentlicht
- [x] Geprüft (nach der Ergänzung): 483 von 483 Tests, Browserprüfung tools/pruefen-220b.mjs 522 von 522 und tools/pruefen-220.mjs 389 von 389, Webseite 159 von 159 Inhaltsprüfungen; StoreSeitePlugin.java kompiliert
- [ ] Auf echtem Handy prüfen: Apple-Bewertungsfenster, Mitteilung „Bestätigung da?“, Teilen-Menü Weiterempfehlen, „App bewerten“ (Play-Store-App, Handy ohne Play Store, App Store), Systemschriftgröße; BewertungPlugin.swift und StoreSeitePlugin.swift noch nicht kompiliert (kein Xcode hier)
- [ ] Danach: Versionsnummer, Store-Paket, Store-Texte eintragen, Webseite veröffentlichen (Entscheidung Jens)

**Update 2.2.0 – Fix 1 (Behebung aller 26 Funde aus store-assets/PRUEFBERICHT-2.2.0-RUNDE1.md, gleicher Zweig, 23.12.2026; Bericht store-assets/BERICHT-2.2.0-FIX1.md; keine Versionsnummer geändert, kein Store-Paket, nichts hochgeladen, nichts veröffentlicht)**
- [x] Große Systemschrift (200 %) bei 320/360/390 px in 5 Sprachen ohne Überlauf: Kopfzeile bricht um (Name lesbar, Logo deckt nichts), Kacheln, Seitentitel, Bearbeiten-Formular, Kartenname, Fenster; lange Wörter mit Trennstrich (hyphens:auto und weiche Trennstellen nur auf der Seite, nie in PDF, Schreiben, Mail, Teilen, Sicherung); Auswahllisten, Platzhalter und Schrift bei großer Schrift auf die Bildschirmbreite begrenzt. Bei normaler Schrift sieht alles aus wie vorher, außer: Absenderfelder Straße und PLZ/Ort untereinander, Preis im Kauf-Knopf bricht nicht mehr („€“ allein)
- [x] Kürzere Platzhalter: Suche („Abos suchen…“ usw.), Kosten nur Betrag, FR Name, ES/PT PLZ/Ort (waren bei 320 px abgeschnitten)
- [x] Meldungen, Pro-Fenster, Sprachwahl öffnen oben mit dem Titel (kein Sprung zum Knopf)
- [x] Leere Liste: „Sicherung erstellen“, „Per E-Mail sichern“, „Übersicht als PDF“ sagen freundlich „Noch nichts zu sichern…“ (5 Sprachen) statt eine leere Datei zu machen
- [x] Android „Per E-Mail sichern“ zählt nur, wenn wirklich eine Mail-App gewählt wurde (Home-Taste / Bildschirm aus zählt nicht); keine neue Berechtigung (ab vc10 ersetzt: eigene Mail-Auswahl, gezählt wird erst nach „Ja“, siehe unten)
- [x] Bearbeiten speichern und Kündigen lesen den Eintrag frisch (kein Überschreiben von „Bestätigung erhalten“ usw., gelöschter Eintrag kommt nicht zurück)
- [x] Hilfe: 12 Fragen, jede Antwort höchstens 4 kurze Schritte (5 Sprachen)
- [x] Texte: ES/PT Sicherungs-Erinnerung, eindeutige Nein-Knöpfe in Kündigungs-Fenstern, EN Zukunft, FR „remonte à“, Mail-Betreff gleich in App/Hilfe/Store, ES „(opcional)“, DE „Mailprogramm“, Datenschutz nennt AppVektor und die interne Nummer im Archiv; FR Schlüsselwörter 96 Byte
- [x] Prüfwerkzeuge messen streng (Breite, Überdeckung, Felder, Platzhalter, Zahlen, Trennung wirklich aus)
- [x] Webseite (datenschutz-2.2.0 38705c1, 77449cc u. a.; kostenlos-pro 76052d6): Funktionen und FAQ für 2.2.0 (Anhang A), Startseite und Rechtsseiten bei 200 % ohne Überlauf; gepusht, NICHT veröffentlicht
- [x] Berichte Auftrag 1 und 2 mit datiertem Nachtrag
- [x] Geprüft: 499 von 499 Tests, pruefen-220 469/469, pruefen-220b 582/582, pruefen-fix1 122/122, eigene Ansichtenprüfung 181 Bilder ohne Befund (200 %), normale Schrift 180/180 Bilder gleich dem abgenommenen Stand; Android kompiliert, keine neue Berechtigung
- [ ] Auf echtem Handy prüfen: Mail-App-Auswahl Android (eine/mehrere Mail-Apps, Home-Taste), echte Systemschriftgröße Android/iPhone, Preisformat aus Google Play/App Store im Kauf-Knopf

**Update 2.2.0 – Fix 2 (Behebung aller 18 Funde aus store-assets/PRUEFBERICHT-2.2.0-RUNDE2.md, gleicher Zweig, 24.12.2026; Bericht store-assets/BERICHT-2.2.0-FIX2.md; keine Versionsnummer geändert, kein Store-Paket, nichts hochgeladen, nichts gepusht, nichts veröffentlicht)**
- [x] Sicherungs-Erinnerung nach dem Update von 2.1.0: Die 60 Tage zählen ab dem ersten Start mit 2.2.0, nicht ab dem ältesten Eintrag. Ist keine Sicherung vermerkt, sind alle Texte neutral: Zeile „Letzte Sicherung“ sagt „Auf diesem Gerät ist keine Sicherung vermerkt.“, die Erinnerung heißt „Keine Sicherung vermerkt“. Die App behauptet nirgends „nicht gesichert“ (5 Sprachen)
- [x] Vorgestellte Uhr: gemerkte Zeiten in der Zukunft gelten als jetzt, „Später“ höchstens 14 Tage ab jetzt (wird so gespeichert)
- [x] Wiederherstellen: UTF-16 ohne BOM auch mit Leerzeichen oder Zeilenumbruch vor der ersten Klammer
- [x] Hilfe: höchstens 4 Schritte je Antwort, höchstens 2 Sätze je Schritt, keine Semikolons (5 Sprachen, gleicher Inhalt); Ersparnis wie in der App beschrieben; EN „no one, including us“
- [x] Texte: Nachfass-PDF „Bitte-um-Kuendigungsbestaetigung“ (5 Sprachen); EN/ES/FR/PT nach dem Doppelpunkt klein; DE „z.B.“ und „Abos suchen …“; Datenschutz in der App mit den Begriffen der App (FR/ES/PT); PT „nada para fazer backup“
- [x] Store-Texte FR: „à votre propre adresse“, „revenir sur une résiliation“ (Beschreibung 3689 Zeichen, Was ist neu 407 Zeichen)
- [x] Prüfwerkzeug tools/layout-pruefung.mjs meldet Text, der aus seinem Kasten ragt
- [x] Webseite (datenschutz-2.2.0 c681f94, a413ebb, f94ecdf, 5d86fe9; in kostenlos-pro gemergt e75d0c1): Kontaktfenster bei 200 % im Bildschirm und scrollbar, FR-FAQ „résiliables à tout moment“, DE „Mailprogramm“, „z.B.“; NICHT gepusht, NICHT veröffentlicht
- [x] Geprüft: 515 von 515 Tests, pruefen-220 469/469, pruefen-220b 582/582, pruefen-fix1 122/122, Update 2.1.0 → 2.2.0 im Browser 41/41, Kontaktfenster je Zweig 301/301
- [ ] Auf echtem Handy prüfen: Update aus dem Store von 2.1.0 auf 2.2.0 (Erinnerung erst nach 60 Tagen), Datei in UTF-16 aus einem echten Mailprogramm

**Update 2.2.0 – Google-Paket vc9 (24.12.2026; Bericht store-assets/BERICHT-2.2.0-PAKET.md; nichts hochgeladen, nichts eingereicht, Codemagic nicht gestartet, Webseite nicht veröffentlicht)**
- [x] Hilfe: „Ist keine Sicherung vermerkt, frühestens 60 Tage nach dem ersten Eintrag.“ (5 Sprachen)
- [x] Prüfwerkzeug pruefen-220 rechnet Tage nach Kalendertagen (kein Fehlalarm kurz vor Mitternacht)
- [x] Android versionName 2.2.0, versionCode 9 (Kauf-Test künftig 8); iOS bleibt 2.1.0 Build 7
- [x] Paket builds/AboWarnerPro-2.2.0-release-vc9.aab, SHA-256 f409158116b93fb373b4ab339b892b58afcf1e83c836a918368e8bd82495e2ab; Upload-Schlüssel wie vc8, kein INTERNET, Web-Teil byte-gleich mit src, Kauf-Test aus, Stichtage 26.12.2026 / 10.01.2027
- [x] Webseite: FR-Kontaktfenster „Téléphone :“ mit geschütztem Leerzeichen (datenschutz-2.1.0, datenschutz-2.2.0, kostenlos-pro); datenschutz-2.1.0 zusätzlich mit Funden 13, 15 und „z.B.“
- [x] Gepusht (ohne Force): update-2.2.0, datenschutz-2.1.0, datenschutz-2.2.0, kostenlos-pro; ein Push veröffentlicht nichts (belegt, Live-Seite unverändert)
- [x] Geprüft: 516 von 516 Tests, pruefen-220 469/469, pruefen-220b 582/582, pruefen-fix1 122/122, Kontaktfenster datenschutz-2.2.0 und kostenlos-pro je 241/241
- [ ] Webseite datenschutz-2.1.0 (live): Kontaktfenster bei 200 % breiter als der Bildschirm, weil die Seite selbst bei 200 % zu breit ist (Fund 24 aus Runde 1 nur in 2.2.0/kostenlos-pro). Erledigt sich beim Veröffentlichen von datenschutz-2.2.0
- [x] vc9 im internen Test (Jens; Befund auf dem Samsung führte zu vc10)
- [ ] iPhone 2.2.0: Version und Build noch nicht geändert, nicht gebaut

**Update 2.2.0 – Eigene Mail-Auswahl und Rückfrage, Paket vc10 (24.12.2026; Bericht store-assets/BERICHT-2.2.0-MAILAUSWAHL.md; nichts hochgeladen, nichts eingereicht, Codemagic nicht gestartet, Webseite nicht veröffentlicht)**
- [x] Android „Per E-Mail sichern“: eigenes Fenster mit allen Mail-Apps (Name, Symbol, je einmal), öffnet die neue Mail direkt mit genauer Activity, Anhang, Betreff und Text; mehrdeutige Apps zeigen ihre Ziele einzeln mit eigener Beschriftung; „Andere App“ öffnet das normale Teilen-Fenster mit allen Apps; ohne Mail-App ein erklärender Satz; App nicht zu öffnen → Meldung
- [x] Android: gezählt wird erst nach „Ja“ auf „Hast du die Mail abgeschickt?“ bzw. „Hast du die Sicherung gespeichert oder verschickt?“ (Andere App, „Sicherung erstellen“); „Nein“ lässt den alten Stand
- [x] App zwischendurch beendet: Frage einmal beim nächsten Start, dann kein weiterer Hinweis bei diesem Start
- [x] iPhone unverändert, geprüft: nur „gesendet“ zählt
- [x] Keine neue Berechtigung, kein QUERY_ALL_PACKAGES, kein INTERNET
- [x] 14 neue Texte und Datenschutz (2 Sätze) in 5 Sprachen; Webseite datenschutz-2.2.0 (36961f2, Stand 24.12.2026) und kostenlos-pro (Merge 7fe50dd), gepusht, NICHT veröffentlicht; Hilfe und Store-Texte unverändert (stimmen weiter)
- [x] Neues Prüfwerkzeug tools/pruefen-mail.mjs (Abläufe und Ansichten 5 Sprachen × 320/360/390 px × 100/200 %), JUnit-Test MailZieleTest
- [x] Android versionName 2.2.0, versionCode 10 (Kauf-Test künftig 9 = vc9 im internen Test, vor einem Kauf-Test-Build die Regel anpassen)
- [x] Paket builds/AboWarnerPro-2.2.0-release-vc10.aab, SHA-256 2faa343f21818f30bc1b2cad1935d082ec9ddaa073d2fc0a29feb28cea3313cb; Manifest gegenüber vc9 nur versionCode anders, Upload-Schlüssel gleich, Kauf-Test aus
- [x] Prüfbericht Runde 3 (store-assets/PRUEFBERICHT-2.2.0-RUNDE3.md) im Zweig
- [x] Geprüft: 532 von 532 Tests, JUnit 8/8, pruefen-220 476/476, pruefen-220b 586/586, pruefen-fix1 122/122, pruefen-mail 662/662, Webseite /datenschutz 30/30
- [ ] Auf echtem Handy prüfen (Samsung): GMX Mail / WEB.DE Mail je einmal mit richtigem Namen, Mail öffnet direkt, Anhang lesbar; „Mehr“ unter „Andere App“; Frage nach echtem Beenden der App
- [x] vc10 in der Play Console in Produktion (24.12.2026, laut Jens)
- [ ] Webseite datenschutz-2.1.0 (live): DE bei 320 px „Datenschutzerklärung“ zu breit (Seite 332 px), „wiederkehrenden“ abgeschnitten (Runde 3); behoben in datenschutz-2.2.0/kostenlos-pro, erledigt sich beim Veröffentlichen

**Prüfung vor der Umstellung auf kostenlos (Android, 24.12.2026; Bericht store-assets/PRUEFBERICHT-2.2.0-KOSTENLOS.md; nur geprüft, nichts an Code, Texten oder Tests geändert)**
- [x] Paket vc10 geprüft (App-Code = Commit 351cd41): Grenze 3, Kauf, Stichtag, Texte in 5 Sprachen. Ergebnis: Kann auf kostenlos gestellt werden
- [ ] Vor dem Umstellen in der Play Console: 2.2.0 zu 100 % ausgerollt, pro_unbegrenzt aktiv mit Preis in allen Ländern
- [ ] App auf kostenlos stellen, spätestens am 26.12.2026 (Jens; endgültig)
- [x] In 2.2.1 behoben: K1 „gehört dir schon“ bei ausstehender Zahlung schaltet Pro ohne Bezahlung frei (KaufPlugin.java 295–296 und 392)
- [x] In 2.2.1 behoben: K2 bis K8 aus dem Bericht (Nachfrage beim Zurückkehren, abgerissene Verbindung, späte Bestätigung, Uhr bei der Installation, Hilfesatz zum iPhone, enger Kaufen-Knopf, alter Kommentar)
- [ ] Am echten Handy: echter Kauf, langsame Testkarte mit zweitem Tipp (K1), jetzt mit vc14

**Update 2.2.1 – Kauf und Pro-Regeln, nur Android, Paket vc11 (24.12.2026, Zweig update-2.2.1; Bericht store-assets/BERICHT-2.2.1.md; nichts hochgeladen, nichts eingereicht)**
- [x] K1: „gehört dir schon“ fragt erst die Käufe bei Google ab; Pro nur, wenn wirklich bezahlt ist; sonst „Zahlung steht noch aus“ oder eine verständliche Meldung
- [x] K2: Rückkehr in die App fragt Käufe neu ab, bezahlte Zahlung schaltet Pro ohne Neustart frei
- [x] K3: abgerissene Verbindung zu Google Play: neuer Versuch, feste Fristen, kein endloses „Einen Moment …“
- [x] K4: Kaufbestätigung an Google wird begrenzt wiederholt, auch beim Zurückkehren
- [x] K5: frische Installation bekommt nie mehr automatisch Pro, egal wie die Uhr steht; Updates, Google-Sicherung und echte Käufe behalten Pro
- [x] K6: Hilfe „Kostenlos oder Pro?“ trennt iPhone und Android; Datenschutz in der App um die neue Prüfung ergänzt (5 Sprachen)
- [x] K7: Kaufen-Knopf bei 320 px mit genug Rand; K8: Kommentar in build.gradle
- [x] Neues Prüfwerkzeug tools/pruefen-kauf.mjs (nachgebauter Play Store) und tests/kostenlos-221.test.js
- [x] Paket builds/AboWarnerPro-2.2.1-release-vc11.aab, SHA-256 c34dae82c4a8b48ae77cb6248c620e2430b00493f220acb16e053d5513114e2c; Kauf-Test aus
- [x] Versionshinweise in 5 Sprachen und ein neuer Satz für die Google-Beschreibung (store-assets/store-texte-2.2.1.md)
- [x] vc11 nicht ausgeliefert, ersetzt durch vc12

**Update 2.2.1 – Behebung des Prüfberichts, nur Android, Paket vc12 (24.12.2026, Zweig update-2.2.1; Bericht store-assets/BERICHT-2.2.1-FIX1.md; nichts hochgeladen, nichts eingereicht)**
- [x] Sinnlose Zahlen im Datenschutztext entfernt (5 Sprachen), Test dagegen
- [x] Kein geschenktes Pro mehr nach späteren Updates und nach „App-Daten löschen“
- [x] Erster Start wird sofort festgehalten; ein Abbruch führt nie zu Pro, alte Käufer verlieren dabei nichts
- [x] Grenze 3 gilt auch bei langsamem oder fehlendem Play Store; Eingaben bleiben stehen; wer Pro hat, behält es immer (iPhone unverändert)
- [x] Texte berichtigt (Store Französisch und Portugiesisch, Hilfe Englisch und Portugiesisch, Datenschutz in der App ergänzt)
- [x] Neuer Prüflauf tools/pruefen-221.mjs (wartet auf das Fenster statt feste Zeit) und tests/fix1-221.test.js
- [x] Paket builds/AboWarnerPro-2.2.1-release-vc12.aab, SHA-256 4345ae4641d4dead0a159174ef63cd30065aff4552e5b3a2ab06c50e3d067452; Kauf-Test aus
- [x] Webseite: Datenschutz 2.2.1 in 5 Sprachen vorbereitet (Zweig datenschutz-2.2.0, c582dd7), nicht veröffentlicht
- [x] vc12 nicht ausgeliefert, ersetzt durch vc13
- [ ] Webseite: datenschutz-2.2.0 veröffentlichen, am besten zusammen mit 2.2.1 (Entscheidung Jens)
- [ ] Webseiten-Zweig kostenlos-pro: enthält noch die alten Zahlen, vor dem Veröffentlichen datenschutz-2.2.0 neu einspielen
- [x] Entfallen (vc13): Zeitpunkt des Erscheinens von 2.2.1 in src/pro.js eintragen (ERSCHEINEN_221_MS gibt es nicht mehr)

**Update 2.2.1 – Schlupflöcher geschlossen, nur Android, Paket vc13 (24.12.2026, Zweig update-2.2.1; Bericht store-assets/BERICHT-2.2.1-FIX2.md; nichts hochgeladen, nichts eingereicht)**
- [x] Neue Regel (Entscheidung Jens): im Zweifel kein geschenktes Pro; ein Datum allein gibt nie Pro; was 2.1.0/2.2.0 als kostenlos gespeichert hat, bleibt kostenlos
- [x] 13 Schlupflöcher gefunden und geschlossen, je Loch ein Test (tests/fix2-221.test.js); Gegenprobe mit vc12: alle 13 fallen durch
- [x] Sicherung mit mehr als 3 Einträgen wiederherstellen: auf Android nur mit Pro, sonst Kauf-Fenster (iPhone unverändert)
- [x] Erstatteter Kauf: Pro endet nach 3 App-Starts, bei denen Google Play erreichbar ist und den Kauf nicht findet; Einträge bleiben; offline zählt nie
- [x] Gekauftes Pro auf einem anderen Handy gilt erst, wenn Google Play es bestätigt
- [x] Grenze 3 wird zusätzlich direkt vor dem Speichern geprüft
- [x] Hilfe, Datenschutz und Versionshinweise in 5 Sprachen angepasst; alte Käufer ohne Pro schreiben mit Kaufnachweis an den Support
- [x] Paket builds/AboWarnerPro-2.2.1-release-vc13.aab, SHA-256 c334838a585c31431043cdf65bb0c3b01dffbbf84ee5046576c96fe622c77c43; Kauf-Test aus
- [x] Webseite: Datenschutz zu vc13 in 5 Sprachen vorbereitet (Zweig datenschutz-2.2.0, 37f37e6), nicht veröffentlicht
- [x] vc13 nicht ausgeliefert, ersetzt durch vc14
- [x] Unabhängige Prüfung von vc13 (store-assets/PRUEFBERICHT-2.2.1-FIX2.md): 5 Fehler, vc13 nicht einreichen

**Update 2.2.1 – Fehler aus der Prüfung behoben, nur Android, Paket vc14 (24.12.2026, Zweig update-2.2.1; Bericht store-assets/BERICHT-2.2.1-FIX3.md; nichts hochgeladen, nichts eingereicht)**
- [x] Erstatteter Kauf: Pro endet erst, wenn Google Play den Kauf dreimal hintereinander nicht findet, je mindestens 24 Stunden Abstand, gemessen an der Laufzeit des Handys (verstellte Uhr egal); ersetzt die Regel „3 Starts“ aus vc13
- [x] Mit Pro sperrt eine defekte pro-status.json das Eintragen nicht mehr; ohne Pro bleibt die Sperre
- [x] Hilfe in 5 Sprachen: anderes Google-Konto beendet Pro; neues Handy: „Käufe wiederherstellen“ vor der Sicherung
- [x] Datenschutz in App und Webseiten-Zweig datenschutz-2.2.0 (7a597cd) in 5 Sprachen: Zeitpunkt der letzten Zählung; Webseite nicht veröffentlicht
- [x] Support-Fall aufgenommen (Bericht und PLAN-KOSTENLOS.md): 2.1.0/2.2.0 bekam nie eine Antwort vom Play Store
- [x] Tests tests/fix3-221.test.js (Gegenprobe mit vc13: alle 14 fallen durch), tools/pruefen-fix3.mjs, Rundgang fest in tools/rundgang.mjs
- [x] Paket builds/AboWarnerPro-2.2.1-release-vc14.aab, SHA-256 d7b31d4d1201a61266e56f7765bef8534e3007dd82be7d0b9bad35dfcd8bf5e6; Kauf-Test aus
- [ ] vc14 in der Play Console hochladen (Entscheidung Jens; bis dahin verschenkt 2.2.0 weiter Pro)
- [ ] Am echten Handy: echter Kauf, Erstattung und danach 3 Zählungen über mindestens 2 Tage, Google-Sicherung auf ein zweites Handy

**Aufräumen (24.12.2026; Liste store-assets/AUFRAEUM-LISTE.md, Bericht store-assets/AUFRAEUM-BERICHT.md)**
- [x] Alte Pakete, Test-APKs, Screenshots und Bau-Reste im Papierkorb, Prüfreste im Temp gelöscht. In builds/ liegen nur noch vc2, vc8, vc10 und vc14; ältere Einträge „bleibt in builds/ liegen“ gelten nicht mehr
- [x] store-screenshots/ in .gitignore; Kopie der Store-Bilder 2.1.0 in Dokumente\AboWarner-Sicherung
- [x] Prüfwerkzeuge löschen ihre Browser-Testprofile selbst (tools/testprofil.mjs), Regel in CLAUDE.md
- [ ] Papierkorb leeren (Jens), danach werden auf G: rund 4,3 GB frei

**iPhone-Update 2.2.1, Build 8 (25.12.2026, Zweig update-2.2.1-ios; Bericht store-assets/BERICHT-2.2.1-IOS.md; nichts gebaut, nichts hochgeladen, nichts eingereicht)**
- [x] Neue Regel (Entscheidung Jens): Antwortet Apple nicht, gilt auf dem iPhone die Grenze 3; gespeichertes Pro gilt offline weiter
- [x] Stichtag 10.01.2027 fürs iPhone entfernt; Pro automatisch nur mit Kaufbeleg bis Build 7, mit Daten aus 2.0.x oder mit einem Kauf; TestFlight, Sandbox und „1.0“ zählen nie
- [x] Kauf und Kaufbeleg werden getrennt abgefragt (KaufPlugin.swift, neue Methode beleg); die App fragt von allein nach, ein Anmeldefenster kommt nur über „Käufe wiederherstellen“
- [x] Kaufen und Wiederherstellen enden nach höchstens 90 Sekunden Wartezeit je Schritt; ein später fertiger Kauf zählt trotzdem
- [x] Sicherung mit mehr als 3 Einträgen: auf dem iPhone wie auf Android nur mit Pro
- [x] Hinweis für frühere Käufer mit Apple-Bestellnummer, 5 Sprachen; Hilfe und Datenschutz in der App zeigen auf dem iPhone nichts mehr zu Android
- [x] Restfehler aus PRUEFBERICHT-2.2.1-FIX3.md: Speicherfehler beim Kauf wird nachgeholt (auch Android, dort erst im nächsten Paket), Betrag „1,2,3“ wird abgelehnt
- [x] iOS 2.2.1 Build 8, codemagic.yaml bricht bei falscher Version, falschem Build oder falschem Zweig ab
- [x] store-assets/store-texte-2.2.1-ios.md (5 Sprachen) und store-assets/pruefnotiz-2.2.1-ios.md
- [x] Tests tests/ios-221.test.js (35), Browserlauf tools/pruefen-ios-221.mjs
- [ ] Build 8 bei Codemagic vom Zweig update-2.2.1-ios bauen (Freigabe Jens), danach Prüfliste am echten iPhone aus dem Bericht
- [ ] Erst wenn 2.2.1 live und überall verteilt ist: App bei Apple auf kostenlos stellen, nie vorher
- [ ] Gratis-Angebotscode für pro_unbegrenzt anlegen und testen (für Käufer, deren Pro nicht erkannt wird)
- [ ] Webseite: Datenschutz-Absatz zum In-App-Kauf für das iPhone nachziehen
- [x] Damit überholt: „Preis auf kostenlos … vor dem 10.01.2027“ und „iPhone bleibt beim 10.01.2027“ weiter oben


## 4. Vor dem Start in den Stores (kein App-Code, nur zur Übersicht)

- [ ] Apple: iPhone-Zoom in Version 2.0.1 – Build 2 hat es NICHT behoben; Build 3 mit vollständigem Fix im Zweig fix-2.0.1-zoom (6845a36, auf GitHub, 16.11.2026). Offen: Codemagic-Workflow „iOS – Build, Sign & TestFlight“ auf diesem Zweig starten, auf echtem iPhone prüfen – VOR dem Bildschirmvideo
- [ ] Apple: iPhone-Bildschirmvideo + Antworten auf Punkte 2–6 der Ablehnung (Guideline 2.1)
- [ ] Apple: DSA-Händlerprüfung neu einreichen (Antworten von María und Flexdienst abwarten)
- [ ] Google: Produktionsantrag frühestens ca. 24.11.2026 (12 Tester, 14 Tage)
- [x] 2.0.2 live bei Google Play (27.11.2026); offizielles Google-Play-Badge auf abo-warner-pro.com (Version 779e7943) und appvektor.com, 5 Sprachen, live geprüft; (30.11.2026)
- [x] App-Store-Badge daneben (offiziell, 5 Sprachen) mit Hinweis „In der EU in Kürze verfügbar“; alle „bald/in Prüfung“-Sätze zum iPhone entfernt; Apple-Markenhinweis; live geprüft, beide Links ok; auf GitHub (abo-warner-pro.com 0ffb927, appvektor.com b3969c1) (30.11.2026)
- [x] Apple-Freigabe auch in der EU (01.12.2026): EU-Hinweis auf beiden Seiten entfernt, 5 Sprachen, live geprüft, auf GitHub (f676474 / c667c3b)
- [ ] Google: Preise zurückstellen – Deutschland 0,09 EUR und Polen 0,39 PLN auf Endpreis 4,99 EUR
- [ ] Google: DSA-Händlerstatus angeben, Frist 1. Februar 2027
- [x] Upload-Schlüssel und keystore.properties auf USB-Stick sichern (15.11.2026, Intenso-Stick, Ordner AppVektor-Sicherung-2026-11-15, zusammen mit G:\Geschäftsunterlagen; Apple-Schlüssel .p8/Zertifikate nicht auf diesem Rechner gefunden)

---

## 5. Webseiten und Buch

- [x] appvektor.com in 5 Sprachen gebaut (Deutsch, Englisch, Spanisch, Französisch, Portugiesisch), wie in der App: automatische Erkennung nach Browsersprache, Umschalter (Weltkugel), Wahl wird gemerkt, Impressum und Datenschutz in allen Sprachen mit „Im Zweifel gilt die deutsche Fassung“ (14.11.2026, Projekt G:\appvektor-landing, Zweig sprachen, nur lokal)
- [x] appvektor.com: feste Adressen je Sprache (/de/, /en/, /es/, /fr/, /pt/ + /impressum, /datenschutz), Titel, Beschreibung und lang je Sprache für Google
- [x] appvektor.com: veröffentlicht (15.11.2026)
- [x] appvektor.com: Cloudflare-Token (CLOUDFLARE_API_TOKEN) auf dem neuen Rechner eingerichtet (15.11.2026)
- [x] appvektor.com: Projekt auf GitHub gesichert (16.11.2026)
- [x] appvektor.com: Produkttext zu Abo-Warner Pro in allen 5 Sprachen auf den aktuellen Stand gebracht: iPhone und Android, Einmalkauf 4,99 €, alles lokal, in Prüfung bei Apple und Google; Foto-Funktion bewusst nicht erwähnt (15.11.2026, Zweig sprachen, nur lokal)
- [ ] Link in der App zu appvektor.com öffnet die Seite in der gerade gewählten App-Sprache (Adressen stehen jetzt fest, z. B. appvektor.com/en/)
- [x] wieticktkiwirklich.com (Buchseite) in DE/EN/ES/FR/PT, fremde Sprachen mit Hinweis „Buch erscheint auf Deutsch“ (15.11.2026, nur lokal)
- [x] abo-warner-pro.com in DE/EN/ES/FR/PT, Texte passend zur App 2.0.1 (15.11.2026, nur lokal)
- [ ] Buch nach Fertigstellung ins Englische übersetzen (eigenes Projekt)
- [ ] Buch zuerst nur auf Deutsch veröffentlichen (Print-on-Demand, E-Book), um zu sehen, wie es läuft
- [ ] Buch weltweit: Amazon Kindle Translate prüfen (Beta nur auf Einladung, Deutsch → Englisch, danach weitere Sprachen; Rechte an der Übersetzung klären; nur E-Book)
- [ ] Hörbuch prüfen (eigener Schritt, echte Stimme oder KI-Stimme)

---

## GITHUB-SICHERUNG (Stand 16.11.2026)

Alle Repos privat, Konto Bolte7Verena. Anmeldung über den Git Credential Manager, kein Token in der Remote-URL. Vor dem ersten Push die komplette Historie auf Zugangsdaten geprüft (keine gefunden).

| Ordner auf dem Medion | GitHub-Repo | Zweige auf GitHub | Live-Seite |
|---|---|---|---|
| G:\AboWarnerMobile | Bolte7Verena/AboWarnerMobile | master (= update-2.0.2, Version 2.0.2), fix-2.0.1-zoom, update-2.0.2 | – (App) |
| G:\appvektor-landing | Bolte7Verena/appvektor-landing | sprachen (= live, Standardzweig), main (alter Stand vor den Sprachen) | appvektor.com (Worker appvektor) |
| G:\minimalist-landing-gen-main | Bolte7Verena/abo-warner-pro-landing | main, datenschutz-2.1.0 (= live seit 22.12.2026), kostenlos-pro (nicht veröffentlicht) | abo-warner-pro.com (Worker tanstack-start-ts) |
| G:\wie-tickt-ki-wirklich | Bolte7Verena/wieticktkiwirklich | main | wieticktkiwirklich.com (Worker wieticktkiwirklich) |
| G:\abo-warner-www-redirect | Bolte7Verena/abo-warner-www-redirect | main | www.abo-warner-pro.com → abo-warner-pro.com (Worker abo-warner-www-redirect; Code = live, 16.11.2026) |

---

## 6. Bewusst verworfen

- Windows-App (18.10.2026): wird nicht mehr gepflegt
- Japanisch und Norwegisch in der App (13.11.2026): vorerst nicht
- Link zur Buchseite in der App (13.11.2026): nur appvektor.com bleibt
- Automatische Verlängerung der Kündigungsfrist (14.11.2026): zu aufwendig, stattdessen Tage/Wochen/Monate
- Google ML Kit für Fotos (14.11.2026): sendet Nutzungsdaten an Google, stattdessen Tesseract

---

## 7. Ideen für später

- Weitere Sprachen, Märkte Naher Osten und China prüfen
