# Bericht: Fehler aus dem Datenschutz-/Web-Bericht behoben, echte Marken entfernt

Stand 22.12.2026. Nichts in die Stores geladen, kostenlos-pro nirgends veröffentlicht, kein Force-Push, nichts nach master/main gemergt. Auf sprachen wurde nur Punkt 1 gemacht.

## 1. Was geändert wurde

| Nr. | Projekt / Zweig | Änderung | Commit | Live? |
|---|---|---|---|---|
| 1 | appvektor.com, sprachen | App-Bild in der Produktkarte neu: neutrale Musterdaten (Streaming-Abo, Haftpflichtversicherung, Musik-Abo), aktuelle Oberfläche, gleicher Ausschnitt, JPEG 952 × 834 (tools/webseite-appbild.mjs) | 6c68fee, in kostenlos-pro 3d9deec | **ja** |
| 2 | abo-warner-pro.com, datenschutz-2.1.0 | Beispielkarte: Streaming-Abo, Musik-Abo, Haftpflicht, Fitnessstudio; „Aktive Abos“ zählt die Liste (4); Leiste nur Kategorien; Jahresübersicht aus denselben vier Beträgen × 12 (Streaming 215,88 · Musik 239,88 · Versicherung 96,00 · Sport 598,80 = **1.150,56 €**); alle 7 Sprachen (auch die abgeschalteten JA/NO). Preis und Kernaussage unverändert. Zusammen mit dem Datenschutztext (58cb85f) veröffentlicht | 2021ea3 | **ja** |
| 12 | abo-warner-pro.com, datenschutz-2.1.0 | Verstecktes Dashboard (Seite liefert 404, Code war aber abrufbar): Erkennungsliste und Beispiel-Kontoauszug nur noch mit allgemeinen Begriffen | 49c8681 | **ja** |
| 3 | App, update-2.1.0 | src/demo-seed.js: Netflix → Streaming-Abo, Fitnessstudio FitLife → Fitnessstudio, Spotify Premium → Musik-Abo (Kategorie Musik); Kommentar im UI-Test. Zusätzlich sichtbar gefunden: Platzhalter „z.B. Netflix“ im Formular, 5 Sprachen → „z.B. Streaming-Abo“ usw. | 5da11d1, 252701f | – |
| 4 | App | Datenschutz „In-App-Kauf“, 5 Sprachen: ganzer Stand von Pro (freigeschaltet, Grund: Kauf oder frühere Version, Danke-Hinweis, Anlegedatum), sinngleich zur Webseite. Gegen den Code geprüft (pro.js: bestand, grund, kauf, dankGezeigt, angelegtAm). Zusätzlich behoben: Abschnitt 2 sagte „nur in einer Datei“; der Absender liegt aber im lokalen Speicher der App. Hilfe gegen den Code geprüft (7/30/3 Tage, Wiederherstellen prüft Beleg neu, Sicherung enthält nur Abos): kein Fehler | 252701f | – |
| 6 | App | versionCode 6 (Kauf-Test wäre jetzt 5), Store-Bundle vc6 gebaut; vc5 nach builds/_alt | 4804d6a | – |
| 7 | App | iOS Build 7 im Projekt und in beiden Prüfungen der codemagic.yaml; sonst nichts am Ablauf. Codemagic nicht gestartet | 364f8fb | – |
| 8 | App | Unterlagen: FUNKTIONSLISTE, PLAN-KOSTENLOS, Bauanleitung in PRUEFBERICHT-2.1.0-FIX.md, Nachtrag in BERICHT-DATENSCHUTZ-WEB.md. Alte, datierte Prüfberichte bleiben, wie sie sind | 041bcbd | – |
| 9 | abo-warner-pro.com, kostenlos-pro | datenschutz-2.1.0 hineingemergt (7 Konflikte, je die Fassung mit den passenden Kategorien) | f96c2fe, c95dae4 | nein |
| 10 | abo-warner-pro.com, kostenlos-pro | „Kostenlos laden. 3 Abos oder Verträge gratis, mit allen Funktionen.“ groß direkt über den Store-Knöpfen, Pro-Zeile kleiner darunter; im Schlussbereich genauso; die doppelte Zeile unter den Knöpfen ist entfernt (Abzeichen „Pro einmalig …“ dort ausgeblendet, „Ohne Internet …“ bleibt) | 0dfbb37 | nein |
| 11 | beide kostenlos-pro | „4,99 €“ mit geschütztem Leerzeichen (abo-warner-pro.com 16× + 5× in Titel/Beschreibung, appvektor.com 8×); „€4.99“ hat kein Leerzeichen | 0dfbb37, appvektor 939cefb | nein |
| 13 | App | Vorschaubilder store-assets/webseite-vorschau/: Startseite DE Handy 390 und PC 1280 neu, dazu appvektor-produktkarte-de-handy-390.png und -pc-1280.png | dieser Commit | – |

Live-Versionen: appvektor.com 71a15701-60b5-47b6-b6ce-db6f38fdd628, abo-warner-pro.com c1c52d46-4955-4f14-b96a-0544515fddbe.

**Achtung:** abo-warner-pro.com läuft jetzt vom Zweig **datenschutz-2.1.0**. main (96933ac) ist älter als live.

## 2. Android-Bundle vc6

`builds/AboWarnerPro-2.1.0-release-vc6.aab`
**SHA-256 (neu, Runde-7-Fix, 22.12.2026): 73040231d938a68c9076d4da21665dc1164da2200db113ffcf50348b6ea55119**

~~SHA-256: 7b5703ff96484611ac56293167e6eff2ec7dc60166a093945765290dc89f0a3a~~ – **ersetzt** (Zwischenstand Runde-7-Fix vor dem letzten Strich-Fix, liegt als builds/_alt/AboWarnerPro-2.1.0-release-vc6-ERSETZT-7b5703ff.aab, nicht hochladen).

~~SHA-256: a043d7319e2078dc0db19184efbc5a79527c01c1dd25370ba1d321113247672b~~ – **ersetzt** (Zwischenstand Runde-7-Fix, liegt als builds/_alt/AboWarnerPro-2.1.0-release-vc6-ERSETZT-a043d731.aab, nicht hochladen).

~~SHA-256: 73f0892f02613247a10b0a1340b308e730a74271d9dc6222c3ea192812b420c2~~ – **ersetzt** (vc6 vom Runde-6-Fix, liegt als builds/_alt/AboWarnerPro-2.1.0-release-vc6-ERSETZT-73f0892f.aab, nicht hochladen). Siehe BERICHT-RUNDE7-FIX.md.

~~SHA-256: ef7b9e3df932545262b5ebf3cd26ebf75b0304134f09dd13701ed3dd1e5fbb59~~ – **ersetzt** (altes vc6 vor dem Runde-6-Fix, liegt als builds/_alt/AboWarnerPro-2.1.0-release-vc6-ERSETZT-ef7b9e3d.aab, nicht hochladen). Siehe BERICHT-RUNDE6-FIX.md.

- versionCode 6, versionName „2.1.0“ (aapt2). „kauftest“ kommt nicht vor, im Bauprotokoll gibt es keine ACHTUNG-Zeile, AWP_KAUF_TEST war nicht gesetzt → Schalter aus.
- Signatur: dasselbe Zertifikat wie vc5 (SHA-256 19:72:C2:4C:…:22:04:2B).
- Berechtigungen gleich wie vc5, **kein INTERNET**: RECEIVE_BOOT_COMPLETED, WAKE_LOCK, POST_NOTIFICATIONS, BILLING, ACCESS_NETWORK_STATE, DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION.
- Bibliotheksliste gleich wie vc5 (244 Einträge). Die Antworten bei Google und Apple zum Datenschutz gelten also weiter.
- Der neue Text ist drin, in allen 5 Sprachen („der Stand von Pro: ob Pro freigeschaltet …“). Ebenso demo-streaming und „z.B. Streaming-Abo“.
- Tests: **406 von 406 grün** (`npm test`), vor dem Bau.

## 3. Markenfunde je Seite und Projekt

Gesucht wurde in Text, Bildern, Vorschaubildern für soziale Netze, Schema.org, JS-Dateien, versteckten Seiten und abgeschalteten Sprachen. Ausgenommen: Apple, App Store, Google, Google Play und die eigenen Links zu Instagram, TikTok und Facebook.

| Ort | Fund | Was passiert ist |
|---|---|---|
| appvektor.com live | App-Bild mit Netflix/Spotify (vor Punkt 1) | ersetzt, live |
| appvektor.com live, nach dem Fix | nichts (Seiten, Rechtliches, JS, CSS, Schema.org; kein og:image; Bilder angesehen) | – |
| abo-warner-pro.com live | Beispielkarte/Leiste (vor Punkt 2); verstecktes Dashboard: Erkennungsliste mit Netflix, Spotify, Telekom, Vodafone, Allianz, FitX u. a. sowie Beispiel-Kontoauszug | ersetzt, live |
| abo-warner-pro.com live, nach dem Fix | iCloud im Datenschutztext (Apple-Dienst, erlaubt); „sky“ = Farbname im CSS; „github“, „hbo“ = Bibliotheks-Interna (Linkziel einer Fehlermeldung, Sprachcode); „lovable“ = unsichtbarer Fehler-Hook aus dem Baukasten der Seite (`__lovableEvents`), nicht sichtbar | nicht geändert, nur gemeldet |
| abo-warner-pro.com Bilder | og-image.png, logo.png, apple-touch-icon, favicon (3 Größen), Google-Play- und App-Store-Abzeichen: alle angesehen, nur eigenes Logo und erlaubte Abzeichen | – |
| /ja, /no, /dashboard | liefern 404; JA/NO-Texte im Code trotzdem neutralisiert | – |
| App | demo-seed.js, Platzhalter „z.B. Netflix“ (sichtbar!), UI-Test-Kommentar | ersetzt, in vc6 |
| App, bleibt | Markenlisten der Foto-Erkennung (texterkennung-anbieter.js, texterkennung-auswertung.js; im Bundle 4×). Sie erkennen Anbieter auf Rechnungen des Nutzers und werden nie als Beispiel gezeigt. Wegen Punkt 5 und weil die Erkennung sonst schlechter wird, nicht geändert. **Bitte entscheiden** | gemeldet |
| App, bleibt | Testdaten in tests/ (z. B. FitLife, Netflix), werden nicht ausgeliefert; Kommentar „Adobe-Standardwerte“ in pdf.js | gemeldet |
| App-Bilder | veröffentlichte Apple-Bilder (fastlane/appstore-2.0.3, 75 Stück, 5 Sprachen) und Google-Bilder (google-play 35, google-2.0.2), Vorstellungsgrafiken, Symbole, Prüfbild: neutral | – |
| App-Bilder, Archiv | **store-screenshots/_alt-2026-11-22** (nicht eingecheckt, nicht in den Stores): „Microsoft 365“, „Disney+“ zu sehen. Die _neu-*-Läufe sind neutral (Stichprobe) | gemeldet, löschen? |
| wieticktkiwirklich.com (nur melden) | Live: keine KI- oder Fremdmarken sichtbar. Datenschutz nennt Cloudflare und Google/Gmail (als Auftragsverarbeiter, rechtlich nötig); eigene Links Instagram/TikTok/Facebook; „notion“ ist ein französisches Wort; Emblem und og:image = eigenes Emblem. Im Projektordner (nicht öffentlich): vorschau/handy/abo-warner-*.png zeigen die alte abo-warner-Seite mit Netflix, Spotify, Notion, Fitness First, Adobe, Vodafone, Telekom | nur gemeldet |

## 4. Live und lokal geprüft

- **abo-warner-pro.com live** (/de /en /es /fr /pt /datenschutz /impressum, je 360/390/1280): 0 Probleme, 0 JS-Fehler, keine Marken. Live angezeigt: „Aktive Abos 4“ in 5 Sprachen und die Summe 1.150,56 (de „1.150,56 €“, en „€1,150.56“, es „1150,56 €“, fr „1 150,56 €“, pt „€ 1.150,56“). Datenschutztext „In-App-Kauf (ab Version 2.1.0 …)“ ist live. Die live ausgelieferten JS-Dateien wurden nach dem zweiten Deploy erneut durchsucht.
- **appvektor.com live** (/de … /pt, Datenschutz in 5 Sprachen, Impressum, je 3 Breiten): 0 Probleme. Das neue Bild ist auf allen 5 Sprachseiten byte-gleich.
- **kostenlos-pro lokal**, beide Seiten, 5 Sprachen × 3 Breiten: 0 Probleme. In keinem Seitentext steht „4,99 €“ mit normalem Leerzeichen. Ausschnitte angesehen: Hero (DE 390, FR 360) und Schlussbereich (DE 390). Dort bricht „4,99 €“ als Ganzes um.

## 5. Nicht geprüft

- vc6 nicht auf einem Handy installiert. iOS Build 7 nicht gebaut (Codemagic nicht gestartet).
- iPad-Bilder ES/FR/PT nur verkleinert angesehen. Lesbar geprüft: DE/EN; die Daten sind dieselben wie in den iPhone-Bildern.
- Von den rund 700 Bildern in store-screenshots/_neu-* und _alt-* (nicht eingecheckt, Entwürfe) nur Stichproben. Chrome-Profilsymbole in store-screenshots/_skript nicht angesehen.
- Datenschutzseite abo-warner-pro.com bei 3 Breiten nur auf Deutsch geprüft. Die übrigen Sprachen nur als Text im ausgelieferten JS.
- Ob Google oder Apple vc5 schon irgendwo hochgeladen haben: nicht nachgesehen (laut Unterlagen nicht).
- Rechtliche Prüfung des Datenschutztextes (Kira) steht weiter aus.
