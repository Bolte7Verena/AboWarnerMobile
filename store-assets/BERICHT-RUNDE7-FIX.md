# Bericht: Korrekturen aus Runde 7 – Abo-Warner Pro 2.1.0

Stand 22.12.2026. Grundlage: PRUEFBERICHT-2.1.0-RUNDE7.md (Funde 1–19).
Nichts in die Stores geladen, nichts eingereicht, Codemagic nicht gestartet, kein Force-Push, nichts nach master, kostenlos-pro nicht veröffentlicht.

Abkürzungen: **App** = AboWarnerMobile (Zweig update-2.1.0), **AWP** = abo-warner-pro.com (minimalist-landing-gen-main, Zweig datenschutz-2.1.0), **AV** = appvektor.com (appvektor-landing, Zweig sprachen), **WT** = wieticktkiwirklich.com (wie-tickt-ki-wirklich, Zweig main), **KP** = Zweig kostenlos-pro.

Wo ich jeweils gesucht habe (gilt für jeden Fund, wenn nichts anderes dasteht): App src/ (alle 5 Sprachen) und www, Store-Texte, die Quelltexte der 3 Webseiten, beide KP-Zweige und die Live-Seiten (104 Ansichten).

## Commits

| Ort | Commit | Inhalt |
|---|---|---|
| App | e684cb3 | DE Hilfe: Komma vor „bevor“ |
| App | 92bf829 | Store-Texte: „zahlst nicht noch einmal“, Kopfsatz zu den Suchwörtern |
| App | d2c9d3a | Striche „–“ in den App-Texten aller 5 Sprachen |
| App | 1ca3239 | Werkzeug Produktbild: gestellte Uhr AWP_BILD_HEUTE |
| App | 9d55833 | Fälligkeitshinweis: Strich „–“ statt „—“ |
| AWP | c38b239 | EN Datenschutz: „data center“ (Teil A, Runde 7) |
| AWP | 054b869 | Funde 4–12 |
| AWP KP | c41f80a | Merge aus datenschutz-2.1.0 + Funde 3, 18, 19 |
| AV | 5f077b9 | Funde 8, 10, 11, 12, 13, 14, 15 (gleiche Fehlertypen) |
| AV KP | ee38e60 | Merge aus sprachen + Funde 18, 19 |
| WT | bda5282 | Funde 11, 16, 17 |

Alles gepusht.

## Funde

| Nr. | Behoben | Wo | Zusätzlich gefunden und behoben |
|---|---|---|---|
| 1 FR-Suchwörter | bleibt so (Auftrag) | Über die API gelesen: fr-FR stimmt mit der Datei überein, 97 Zeichen / 103 Bytes, vollständig gespeichert | – |
| 2 Kopfsatz | ja, 92bf829 | Nur der Kopfsatz, jetzt mit dem Hinweis auf die bewussten Einzahlformen | – |
| 3 „zahlst nicht noch einmal“ | ja, 92bf829 / c41f80a | Store-Text DE (239 Zeichen); bei Apple de-DE „Neu in dieser Version“ aktualisiert; FAQ auf AWP KP | Sonst nirgends vorhanden (App, AV, KP gesucht) |
| 4 „Excel“ | ja, 054b869 | resources.ts → „ersetzt deine Tabelle“ | Markensuche über alle 3 Seiten, beide KP-Zweige, App und Store-Texte: nur Treffer, die keine Marken sind (CSS „sky“, norwegisch „sky“, „Telekommunikation“, „word“, „notion“) |
| 5 EN „Sport“ | ja, 054b869 | Kategorie und Beschriftung jetzt „Sports“ | – |
| 6 FR FAQ-Frage | ja, 054b869 | FR „Quand l’application m’envoie-t-elle un rappel ?“; die Antwort passt | EN „When does the app send me a reminder?“ und PT „Quando o app me envia um lembrete?“ (hatten denselben Sinnfehler) |
| 7 Komma vor „bevor“ | ja, e684cb3 / 054b869 | AWP 4 Stellen | App-Hilfe DE (de.js) |
| 8 Markenhinweis Englisch | ja, 054b869 / 5f077b9 | AWP: neuer Schlüssel footer.trademarks in 7 Sprachblöcken | AV hatte denselben Fehler: fuss.marken in 5 Sprachen |
| 9 Titel/Beschreibung auf „/“ | ja, 054b869 | Werden auf „/“ in der gespeicherten Sprache gesetzt | AV: siehe Fund 13 |
| 10 ES-Abzeichen | ja, 054b869 / 5f077b9 | Alt-Text „Consíguelo en el App Store“ | AV Work.tsx; Rechtstexte ES auf AWP und AV |
| 11 Artikelangaben | ja, 054b869 / 5f077b9 / bda5282 | EN „Art. 6(1)(f)/(b) GDPR“ | ES „letra b) del RGPD“, FR „point b)“, PT „alínea b)“ auf AWP und AV; EN auch auf AV und WT |
| 12 Striche | ja, 054b869 / 5f077b9 / d2c9d3a / 9d55833 | AWP: „—“ → „–“ in DE/EN/NO/FR/PT, auch in den Dashboard-Bausteinen; JA unverändert | App: alle 5 Sprachen (15 Stellen) und der Fälligkeitshinweis. AV: de/es/fr „–“, en/pt „—“ (je Sprache der Strich, der schon überwog; FR Gleichstand, „–“ gewählt). Die Anschrift „c/o Flexdienst – #21882“ bleibt so. WT: der Text je Sprache war schon einheitlich |
| 13 AV „/“ Beschreibung | ja, 5f077b9 | starte.tsx setzt auf „/“ Beschreibung und lang | – |
| 14 Produktbild | ja, 1ca3239 / 5f077b9 | Neu erzeugt mit AWP_BILD_HEUTE=2027-12-27: früheste Frist 01.01.2028, keine Marken; das Live-Bild ist das neue | Alle Bilder auf den Seiten angesehen: nur dieses Bild zeigt Daten (og-image ist das Logo) |
| 15 lang pt-BR | ja, 5f077b9 | htmlLang() für Vorab-Seiten und Laufzeit; Test angepasst | AWP und WT hatten schon pt-BR |
| 16 WT britisch | ja, bda5282 | „go/went around in circles“ (3×), „give(s) up on it all“, „realizing“, „February 1, 2021“ | – |
| 17 WT Beschreibung | ja, bda5282 | Alle 10 Rechtsseiten | – |
| 18 PT „€ 4,99“ | ja, c41f80a / ee38e60 | AWP KP war schon so; AV KP „Pro € 4,99 uma vez“ | – |
| 19 ES/PT Pro-Hinweis | ja, c41f80a / ee38e60 | Wortlaut wie vorgegeben auf beiden KP-Zweigen | AWP KP: auch FAQ („Para añadir sin límite…“ / „Para adicionar sem limite…“) und CTA („Sin/Sem limite de entradas: Pro por …“) |

## Apple (App Store Connect API, Version 2.1.0, Status PREPARE_FOR_SUBMISSION)

- de-DE „Neu in dieser Version“: PATCH mit Antwort 200. Wieder gelesen: gleich wie in der Datei, enthält „zahlst nicht noch einmal“.
- fr-FR Suchwörter: nur gelesen, nicht geändert (Fund 1).
- Sonst nichts bei Apple geändert. Die übrigen Felder hatten keinen Fehler aus Runde 7.

## Google – für Jens zum Eintragen (Play Console)

| Sprache | Feld | Alt | Neu |
|---|---|---|---|
| de-DE | Versionshinweise („Was ist neu“), Zeile 3 | • Du hast die App schon gekauft? Dann hast du Pro automatisch und zahlst nichts noch einmal. | • Du hast die App schon gekauft? Dann hast du Pro automatisch und zahlst nicht noch einmal. |

Andere Google-Felder sind nicht betroffen.

## Android-Bundle vc6

`builds/AboWarnerPro-2.1.0-release-vc6.aab`
**SHA-256: 73040231d938a68c9076d4da21665dc1164da2200db113ffcf50348b6ea55119**

Ersetzt (alle unter builds/_alt/…-vc6-ERSETZT-….aab, nicht hochladen):
- 73f0892f (Runde 6)
- a043d731 und 7b5703ff (Zwischenstände dieser Runde)

Geprüft im Bundle:
- Manifest Byte für Byte gleich wie beim alten vc6 (versionCode 6, „2.1.0“, kein INTERNET).
- Kauf-Test-Schalter aus (const 0).
- www gleich wie der Build; nur die Cordova-Dateien weichen ab, wie immer.
- Kein „—“ mehr im Fälligkeitshinweis.
- „7 Tage, bevor“ ist drin.
- jarsigner: „JAR-Datei verifiziert“, gleiches Zertifikat (SHA256 19:72:C2:4C:…).

iOS: unverändert 2.1.0 / Build 7, nicht neu übersetzt.

## Tests

- App: **406 von 406 grün** (nach dem letzten Code-Commit 9d55833).
- AV: 12 von 12 grün (Zweige sprachen und kostenlos-pro).
- AWP: tsc ohne Fehler, Build auf beiden Zweigen gelungen. eslint meldet nur die alten Zeilenende-Meldungen (CRLF, „Delete ␍“), keine neuen Fehler.
- WT: Seiten neu erzeugt.

## Live

| Seite | Zweig / Commit | Cloudflare-Version |
|---|---|---|
| abo-warner-pro.com | datenschutz-2.1.0 / 054b869 | ec119ed5-4e51-404e-86e5-6e6564c71793 |
| appvektor.com | sprachen / 5f077b9 | dc489ca8-1572-4589-9d4c-288c0208486e |
| wieticktkiwirklich.com | main / bda5282 | b8778c75-b65b-46f5-a248-1a6a53780cdc |

Nachkontrolle im Browser (52 Adressen × 2 Breiten = 104 Ansichten):
- Kein Überlauf, keine abgeschnittenen Inhalte, keine kaputten Bilder, keine Fehler.
- Alle Einzelprüfungen zu den Funden in Ordnung.
- 44 Links liefern alle 200.

Die lokalen Ordner stehen auf den Live-Zweigen, sind sauber und gepusht.

## Nur nachgesehen: feste Daten in store-screenshots/ (nicht geändert)

Die Bilder zeigen Daten relativ zum Tag, an dem sie erzeugt wurden (_skript/daten.mjs). Heute ist der 22.12.2026.

| Lauf | Dateien (Beispiele) | Gezeigte Daten | Abgelaufen? |
|---|---|---|---|
| 27.11.2026 | apple/de/iphone_6.9_1320x2868/02_abo-liste.png, google-play/de/02_abo-liste.png (ebenso apple/{en,es,fr,pt}, google-play, google-2.0.2) | Kündigung bis 02.12.2026; Zahlungen 02.12. / 05.12. / 08.12. / 10.12.2026; Handy-Frist 08.12.2026; Cloud-Frist 05.11.2027 | ja, außer 05.11.2027 |
| 01.12.2026 | de-DE/01, 02, 05, 06_…_google-handy.png | Kündigung bis 06.12.2026; Zahlungen 06.12. bis 21.12.2026; Probezeit endet 07.12.2026; Brief vom 01.12.2026 „bis zum 06.12.2026“ | ja |
| 01.12.2026 | 04_abo-anlegen_google-handy.png / 08_foto-einlesen_google-handy.png | Nächste Zahlung 20.12.2026 / 22.12.2026 | ja / heute |
| 01.12.2026 | en-US/02_abo-liste_google-handy.png | Cancel by 12/06/2026, 12/12/2026; 11/09/2027 | ja, außer 11/09/2027 |
| 03.12.2026 | de-DE/02_abo-liste_iphone-6.9.png (ebenso *_ipad-13) | Kündigung bis 08.12.2026; Zahlungen 08.12. bis 16.12.2026; Handy 14.12.2026; Cloud 11.11.2027 | ja, außer 11.11.2027 |

Fast alle Daten aus Dezember 2026 sind schon vorbei. Nur die Fristen im November 2027 gelten noch. Mit AWP_BILD_HEUTE (siehe Fund 14) lassen sich die Bilder mit späteren Daten neu erzeugen, wenn Jens das will.

## Nicht geprüft

- Kein Einbau auf einem Gerät, kein iOS-Build (Codemagic nicht gestartet).
- Play Console und App Store Connect nicht in der Oberfläche angesehen; Apple nur über die API.
- Keine Prüfung durch Muttersprachler (ES, FR, PT, NO, JA).
- KP-Zweige nur gebaut, nicht im Browser angesehen (nicht veröffentlicht).
- In store-screenshots/ nicht jedes Bild einzeln angesehen: weitere Sprachen nur stichprobenhaft, iPad, Vorstellungsgrafik und die _neu-*-Ordner nicht. Die Daten dort sind aus dem Lauf-Datum abgeleitet.
- eslint auf AWP: die alten CRLF-Meldungen verdecken die Ausgabe; neue Fehler habe ich nur über tsc und den Build ausgeschlossen.
