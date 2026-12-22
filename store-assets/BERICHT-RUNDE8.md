# Bericht Runde 8 – Abo-Warner Pro 2.1.0 (Zweig update-2.1.0)

Stand 22.12.2026 · neue Sitzung, eigene Prüfung · nichts gebaut, nichts hochgeladen, nichts eingereicht, Codemagic nicht gestartet.

**Paket vc6 einreichbar: ja** – SHA-256 73040231…, versionCode 6 / 2.1.0, mit dem Upload-Schlüssel signiert (gleiches Zertifikat wie das angenommene 2.0.2 vc2), Web-Teil byte-gleich mit dem aktuellen Code, nur die nötigen Berechtigungen, kein Kauf-Test, keine Test-Reste, kein Pro für alle, 406/406 Tests grün; der einzige Fehler (F1, Grammatik in einer seltenen Rückfrage) stört keine Funktion – wer ihn vor der Veröffentlichung behoben haben will, braucht dafür ein neues Paket (vc7).

---

## Teil A – Werbetext pt-BR (erledigt)

- store-assets/store-texte-2.1.0.md, Z. 399/402: „à vista“ → „sob controle“, Überschrift „hier 136“ → „hier 141“ (141 Zeichen, nachgezählt, Grenze 170).
- App Store Connect, App 6824655836, Version 2.1.0 (iOS, PREPARE_FOR_SUBMISSION), pt-BR, Feld promotionalText per API geändert (Schlüssel 737K3JKZZ7).
- Zurückgelesen: „Todas as suas assinaturas e contratos sob controle: custos, prazos de cancelamento e lembretes. Sem conta, sem acesso ao banco, sem anúncios.“ – Zeichen für Zeichen gleich der Datei (141 Zeichen). Alle übrigen Felder von pt-BR und alle Felder von de-DE, en-US, es-ES, fr-FR vor/nach verglichen: unverändert. Versionen 2.0.1–2.0.3 (READY_FOR_SALE) nicht berührt. Nichts eingereicht.

---

## Liste 1: FEHLER

| Nr. | Datei/Stelle | Beleg | Lösungsvorschlag |
|---|---|---|---|
| F1 | src/i18n/de.js:172, es.js:170, fr.js:171, pt.js:170 (`daten.werdenErsetzt`), benutzt in src/app.js:447 mit `anzahlText()` | Beim Wiederherstellen einer Sicherung, wenn **genau 1** Abo gespeichert ist, setzt app.js „1 Abo“ (anzahl.abos.eins) in einen Satz in Mehrzahl. Im eigenen Browsertest gegen vc6 angezeigt: **„Deine aktuellen 1 Abo werden dadurch ersetzt.“** Daraus folgt nach den Sprachdateien: es „Tus 1 suscripción actuales se reemplazarán.“, fr „Vos 1 abonnement actuels seront remplacés.“, pt „Suas 1 assinatura atuais serão substituídas.“ (en „Your current 1 subscription will be replaced.“ ist richtig, nur holprig). Betrifft nur den Text, nicht die Funktion. | Eigenen Schlüssel `daten.werdenErsetzt.eins` und in app.js:447 bei 1 verwenden: de „Dein aktuelles Abo wird dadurch ersetzt.“, en „Your current subscription will be replaced.“, es „Tu suscripción actual se reemplazará.“, fr „Votre abonnement actuel sera remplacé.“, pt „Sua assinatura atual será substituída.“ Danach Test ergänzen, neu bauen (vc7). |

## Liste 2: GESCHMACK

| Nr. | Stelle | Beobachtung | Vorschlag |
|---|---|---|---|
| G1 | src/i18n/*.js, Hilfe „Kostenlos oder Pro?“, Absatz 2 (alle 5 Sprachen) | „Nach dem Neuinstallieren … Käufe wiederherstellen“ klingt für beide Systeme gleich. Auf Android hängt der Bestand am Installationsdatum: Neuinstallation nach dem Stichtag ohne Google-Sicherung = neues Datum; „Käufe wiederherstellen“ meldet dann „kein Pro-Kauf gefunden“ – für jemanden, der 2.0.x bezahlt hat, unverständlich. | Satz auf die gekaufte Pro-Freischaltung beschränken oder Kontakt-Hinweis für Bestandskäufer ergänzen. |
| G2 | es.js/pt.js `pdf.jederzeit` | In der PDF-Spalte „Cancelar hasta / Cancelar até“ steht „siempre“ / „sempre“ – liest sich wie „immer bis“. | „en cualquier momento“ / „a qualquer momento“. |
| G3 | es.js/pt.js Status-Bezeichnungen | Geschlecht gemischt (Crítico/Seguro neben Cancelada); ES „Pronto“ steht allein (Rückfall app.js:178, selten sichtbar). | Einheitlich auf „suscripción/assinatura“ beziehen. |
| G4 | Datenschutztext de/en/es/pt | „Anbieter/provider/proveedor/fornecedor“ steht sowohl für AppVektor als auch für den Abo-Anbieter (FR trennt mit „éditeur“). | Für AppVektor „Herausgeber/publisher/editor/editora“. |
| G5 | en.js Hilfe; es/pt/fr Hinweise | EN „3 months,“ neben „Months“; ES/PT/FR Punkt innerhalb der Anführung «… termina hoy.» | Zeichensetzung angleichen. |
| G6 | ios/App/App/Info.plist (Grundtext) | „e.g.“ gegen „e.g.,“ in en.lproj – nur Rückfalltext. | Angleichen. |
| G7 | pro.js, Store antwortet nicht | 4. Eintrag wird erlaubt (richtig), aber erst nach ca. 6,2 s (bis 3 s beim Öffnen + 3 s beim Speichern). | Ergebnis der ersten Abfrage beim Speichern wiederverwenden. |
| G8 | pro.js, iPhone-Tester / offline | TestFlight-Tester ohne Daten aus 2.0.x gelten als kostenlos; wer immer offline startet, bleibt „unklar“ = unbegrenzt. Beides so entschieden (BERICHT-IOS-KAUF.md, „im Zweifel nie sperren“). | Nur bewusst halten. |
| G9 | store-texte-2.1.0.md, Bestandskäufer-Satz | „vor der Umstellung“ – wer den Text vor der Umstellung liest, weiß nicht, welche gemeint ist (nichts Falsches, sagt eher zu wenig). | Optional „wer die App bereits gekauft hat“. |
| G10 | store-screenshots/2.1.0, alle Sprachen | Die Bilder zeigen 9 Einträge; ohne Pro sind 3 möglich. Pro ist als In-App-Kauf im Store ausgewiesen, die Bilder zeigen echte App-Funktion – nicht falsch. | Optional ein Bild mit Statuszeile oder Pro-Fenster. |
| G11 | store-screenshots/2.1.0/google/de-DE | tablet-7 und tablet-10 sind dieselben 6 Dateien (md5 gleich, 2064×2688). Erlaubt. | Keiner nötig. |

## Liste 3: NICHT GEPRÜFT

| Was | Grund |
|---|---|
| Echter Kauf/Abbruch/Wiederherstellen mit StoreKit und Google Play Billing | Kein Gerät/Testkonto in dieser Runde; geprüft nur mit nachgebautem Kauf-Plugin im Browser (Web-Teil aus vc6). |
| Natives KaufPlugin (Kotlin/Swift) im Ablauf | Nur Maschinencode gelesen (kaufTest = 0), nicht ausgeführt. iOS-Build 7 nicht gebaut, Swift nicht übersetzt (Auftrag: nichts bauen). |
| Teilen-Menü (Sicherung, PDF), Dateiauswahl, Mitteilungen auf dem Gerät | Gibt es im Browser nicht. |
| Foto einlesen mit echten Rechnungen (Tesseract/Vision) | Keine Testbilder, kein Gerät. |
| Wechselkurse (Quelle, Aktualität) | Nur die Rechnung mit festem Kurs geprüft. |
| Google Play Console (Einträge, Datensicherheit, Einstufung, hochgeladene Bilder) | Kein Zugang in dieser Sitzung; nur Apple per API gelesen. |
| Maß 1024×500 der Vorstellungsgrafik als Google-Vorgabe | Aus Kenntnis der Konsole; die Websuche hat das Maß nicht ausdrücklich bestätigt. Das Bild selbst: 1024×500, 24-bit, ohne Alpha. |
| Sprachprüfung durch Muttersprachler (es/fr/pt) | Nur eigene Durchsicht. |
| Store-Bilder einzeln in voller Größe | Wie verlangt nur über Übersichtsbögen; kein Verdacht, der eine Einzelansicht nötig machte. |

---

## Prüfprotokoll je Punkt

### Punkt 3 – Google-Paket builds/AboWarnerPro-2.1.0-release-vc6.aab

| Prüfung | Ergebnis | Beleg |
|---|---|---|
| SHA-256 | ✓ `73040231d938a68c9076d4da21665dc1164da2200db113ffcf50348b6ea55119` | sha256sum |
| versionCode / versionName | ✓ 6 / „2.1.0“, minSdk 24, targetSdk 36 | aapt2 dump xmltree des Proto-Manifests |
| Signatur | ✓ „jar verified“; Zertifikat CN=Abo-Warner Pro, SHA-256 `19:72:C2:4C:…:79:22:04:2B`, **gleich** dem Paket 2.0.2 vc2, das Google angenommen hat (= Upload-Schlüssel). Hinweise „self-signed / PKIX / JarInputStream“ erscheinen bei vc2 genauso (normal bei AGP-Bundles) | jarsigner -verify, keytool -printcert |
| Berechtigungen | ✓ nur RECEIVE_BOOT_COMPLETED, WAKE_LOCK, POST_NOTIFICATIONS, com.android.vending.BILLING, ACCESS_NETWORK_STATE, eigene DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION. **Kein** INTERNET, keine Kamera, keine Fotos, kein Standort | Manifest |
| Web-Teil = aktueller Code | ✓ index.js aus src/ (HEAD 85687f4, src seit 9d55833 unverändert) mit denselben esbuild-Einstellungen in den Notizordner nachgebaut: **byte-gleich**; index.html, style.css, app-icon.png, fonts byte-gleich mit src/; www/ gleich Paket (außer cordova.js/cordova_plugins.js, die Capacitor beim Sync beilegt) | cmp/diff |
| Nativer Teil | ✓ letzte Änderung unter android/ am 22.12. 14:02 (4804d6a, versionCode 6), Paket 16:40 gebaut; Plugins: App, Filesystem, Keyboard, LocalNotifications, Share, StatusBar + eigenes KaufPlugin; tessdata deu/eng/fra/por/spa | git log, Paketinhalt |
| Kauf-Test-Schalter aus | ✓ im Maschinencode: `KaufPlugin.E` (status) legt „kaufTest“ mit `const/4 v3, #int 0` ab = fest false | dexdump |
| Test-Reste | ✓ Fußzeile „AWP Test“ steht nur hinter `if ("")` (nie sichtbar); kein localhost, kein Port 4173 | grep im Paket |
| Alte Adressen | ✓ 0 Treffer für die frühere Adresse huebi176@web.de (steht nur im Git-Verlauf), fonts.googleapis/gstatic, wieticktkiwirklich; nur kontakt@appvektor.com und appvektor.com | grep im Paket, git log -p über src |
| Kein Pro für alle | ✓ index.js = src/pro.js: Grenze 3, Stichtag `Date.UTC(2027,0,11,12)`, Android nur Installationsdatum davor, iOS Kaufdatum > 01.01.2026 und nicht Sandbox/Xcode; Kauf-Test aus (s. o.) | Quelltext + Byte-Vergleich |

Ergebnis Punkt 3: kein Fehler gefunden. Anmerkung: Im Paket stehen echte Markennamen in der Erkennungsliste der Foto-Funktion (KATEGORIE_MARKEN, MARKEN) – bekannte offene Entscheidung (FUNKTIONSLISTE Z. 375), nie als Beispiel sichtbar.

### Punkt 1 – App-Texte de/en/es/fr/pt

Ganz gelesen (Zeile für Zeile): src/i18n/de.js, en.js, es.js, fr.js, pt.js (je 286 Schlüssel, inkl. Hilfe, Datenschutz, Impressum, Pro-Fenster, Fehlermeldungen, Mitteilungen, PDF-Texte), src/briefe.js (11 Fassungen der Kündigungsschreiben), src/pro-dialog.js, ios/App/App/*.lproj/InfoPlist.strings (5 Sprachen) und Info.plist, android strings.xml, alle 62 × 5 Währungsnamen (src/waehrungsnamen.js).

Per Skript zusätzlich:
- Alle 286 Schlüssel in allen 5 Sprachen vorhanden, keiner leer; Platzhalter `{…}` je Schlüssel in allen Sprachen gleich.
- Kein fremdsprachiger Rest gefunden; gleiche Texte nur, wo sie sprachlich richtig gleich sind (z. B. es/pt „Editar“, „Streaming“).
- Französisch: 0 normale Leerzeichen vor ; : ? ! » bzw. nach « (176 geschützte Leerzeichen).
- Feste Texte außerhalb der Sprachdateien: nur interne Fehlertexte (werden nie angezeigt, keine `.message` erreicht die Oberfläche), „KAUF-TEST-BUILD – nicht für den Store“ (nur im Kauf-Test-Build) und „AWP Test – …“ (nur Test-APK). aria-label/placeholder kommen alle aus den Sprachdateien.
- Hilfe „Kostenlos oder Pro?“: `{grenze}` wird beim Start durch 3 ersetzt (i18n.js wendeAufDokumentAn).
- Währungsnamen: 62 in jeder Sprache, keiner = Code („AOA – AOA“-Fall ausgeschlossen).

Ergebnis Punkt 1: **kein Fehler** im Sinn von falsch/kaputt. Funde siehe Liste 2 (G1–G6).

### Punkt 2 – App-Verhalten

**Alle Tests:** `npm test` → **406 von 406 grün** (0 fehlgeschlagen, 6,7 s).

**Kostenlos/Pro, eigener Browsertest** (Skript im Notizordner, nicht im Projekt): Chrome headless, geladen wird **der Web-Teil aus vc6** (base/assets/public, byte-gleich mit src/), nachgebautes Kauf-Plugin wie in tools/apple-pruefbild.mjs, je Fall ein frischer Browser-Kontext, Einträge über das echte Formular angelegt. **52 von 52 Prüfungen bestanden, keine JS-Fehler:**

| Fall | Ergebnis |
|---|---|
| iPhone neu (Beleg Production, Kaufdatum 20.01.2027, Build 7) | Statuszeile „0 von 3“ … „3 von 3“; Einträge 1–3 per Formular gespeichert; beim 4. kommt das Pro-Fenster **statt** des Formulars; Knopf „Unbegrenzt freischalten – 4,99 €“ (Preis vom Store) |
| Abbruch / Fehler / ausstehend | Abbruch: Fenster bleibt, keine Meldung; Fehler: „Der Kauf hat nicht geklappt …“; ausstehend: „Dein Kauf ist noch nicht abgeschlossen …“, bleibt kostenlos |
| „Nicht jetzt“ | Fenster zu, kein Formular, weiter 3 Einträge |
| Kauf | „Danke! Pro ist freigeschaltet …“, danach öffnet das Formular; 4. und 5. Eintrag frei; Statuszeile „Pro freigeschaltet“, beide Knöpfe ausgeblendet; nach Neustart und offline weiter Pro |
| Erstattung (Apple meldet Widerruf) | wieder kostenlos, alle 5 Einträge bleiben sichtbar |
| Zweite Prüfung beim Speichern | Formular bei 2 Einträgen geöffnet, 3. kommt dazu → beim Speichern Pro-Fenster, Eingaben bleiben stehen, nichts gespeichert |
| Wiederherstellen | ohne Kauf: „Für diesen Apple-Account wurde kein Pro-Kauf gefunden …“ / Android „… Google Account …“; mit Kauf (Android): Pro; danach leere Android-Antwort nimmt Pro nicht weg |
| Kein Internet | iPhone-Start offline → „unklar“ = Pro, in der Statuszeile nur „Käufe wiederherstellen“; Wiederherstellen später online → Bestand + Meldung. Android Billing nicht verbunden → Pro. Im Fenster: Preis nicht ladbar → Hinweis + Kaufknopf gesperrt; Wiederherstellen offline → „Keine Verbindung zum App Store …“ |
| Store antwortet gar nicht | 4. Eintrag wird erlaubt (im Zweifel nie sperren); Wartezeit gemessen 6,2 s (je bis 3 s beim Öffnen und beim Speichern) |
| Bestandskäufer iPhone | Beleg Production, Kaufdatum 01.12.2026, Build 4 → Pro (Bestand), kein Danke-Hinweis |
| Tester iPhone (TestFlight = Sandbox) | **mit** Daten aus 2.0.x → Pro (Grund „daten“) + Danke-Hinweis genau einmal; **ohne** Daten → kostenlos (so gewollt, BERICHT-IOS-KAUF.md) |
| Android Stichtag | Installation 30.11.2026, 10.01.2027 23:30 Berlin, 11.01.2027 11:59:59 UTC → Pro; 11.01.2027 12:00:00 UTC und 20.01.2027 → kostenlos |
| Pro-Fenster 5 Sprachen, 320 px | de/en/es/fr/pt: Texte vollständig in der Sprache, keine deutschen Reste, alle Knöpfe ganz sichtbar, Fenster im Bild; Preis so, wie der Store ihn liefert ($4.99, R$ 29,90, 4,99 €) |

**Sicherung erstellen / wiederherstellen** (eigener Browsertest gegen vc6, 17 von 17 bestanden): 4 Einträge mit Sonderfällen (Emoji im Namen, sehr langer Name, 1.299,50 USD, 0,01 BRL, Zahlung 29.02.2028, Frist 3 Monate / 1 Woche / 14 Tage, jederzeit kündbar, gekündigt zum, Probeabo, Vertragsnummer/Kundennummer/Vertragspartner mit Zeilenumbrüchen). Inhalt der Sicherung (= was api.exportAbos schreibt) → Bestand geändert → über das echte Dateifeld zurückgespielt: **Feld für Feld gleich**; Rückfrage „Die Sicherung enthält 4 Abos. Deine aktuellen 1 Abo werden dadurch ersetzt.“ (Grammatik falsch, siehe F1); Abbrechen ändert nichts. Leere Datei, PDF, fremdes JSON, kaputtes JSON, doppelte Einträge, leere Liste, unvollständiger Eintrag: je richtige Meldung, keine Rückfrage, Bestand unverändert. Kostenlos: Sicherung mit 4 Einträgen wird ganz übernommen (so entschieden, PLAN-KOSTENLOS.md Frage 6), danach kommt beim neuen Eintrag das Pro-Fenster. Das Teilen-Menü selbst gibt es im Browser nicht (dort Meldung „Sicherung fehlgeschlagen …“, kein Absturz) → auf dem Gerät nicht geprüft (Liste 3).
Hinweis zur Speicherform: Frist in Tagen und „jederzeit kündbar“ werden ohne Einheit/Anzahl gespeichert (calculator.js:114/119); eine Sicherung mit zusätzlichem `kuendigungsfristEinheit:'tage'` wird gleichbedeutend vereinfacht – kein Datenverlust.

**Fristen und Kosten, eigene Beispiele** (Skript im Notizordner, rechnet mit src/calculator.js bei gestellter Uhr; je Zone 52 Prüfungen; Zone im Skript gesetzt und nachgewiesen, weil Git-Bash TZ unter Windows nicht weitergibt): **Europe/Berlin, America/Los_Angeles, America/Sao_Paulo, Pacific/Auckland, Pacific/Honolulu, Asia/Tokyo: je 52 von 52 richtig.** Von Hand vorgerechnet und bestätigt, u. a.:
- monatlich 31.01.2027 → 28.02. → 31.03. → 30.04. (Monatsende, Tag geht nicht verloren); 14 Tage vor 28.02.2027 = 14.02.2027
- jährlich 29.02.2028 → 28.02.2029 → 2032 wieder 29.02.; 1 Monat vor 28.02.2029 = 28.01.2029
- 3 Monate vor 31.05.2027 = 28.02.2027, vor 31.05.2028 = 29.02.2028; 1 Monat vor 30.03.2027 = 28.02.2027
- vierteljährlich ab 30.11.2026: 28.02. / 30.05. / 30.08. / 30.11.2027; halbjährlich ab 31.08.2026: 28.02. / 31.08.2027
- Frist verpasst (30 Tage vor 15.01., heute 01.01.) → nächste Möglichkeit 16.01. für die Zahlung 15.02.
- Frist 0 am Zahlungstag: „möglich bis heute“, Vertragsende-Vorschlag 31.01. (Tag vor der folgenden Zahlung)
- Jahreswechsel: 10 Tage vor 05.01.2027 = 26.12.2026, am 22.12. rot
- Farbgrenzen: 0 und 7 Tage rot, 8 und 30 gelb, 31 grün; über Sommerzeit (Frist 27.03.2027, 8 Tage) gelb, über Winterzeit (27.10.2027, 7 Tage) rot
- Probezeit hat Vorrang (Ende 05.01.), danach Frist 1 Woche vor 15.02. = 08.02.
- Kosten: 9,99 € mtl. + 120 € jährl. + 30 € viertelj. + 59,94 € halbj. = **39,98 €/Monat, 479,76 €/Jahr**; 11,13 USD = 10,00 € (Kurs 1,113), „ca.“ gesetzt, unbekannte Währung nicht mitgezählt und genannt; gekündigt bis Vertragsende mitgezählt, danach 0; 3,33 € mtl. → 39,96 €/Jahr (nicht aus gerundetem Monat); 10 € viertelj. → 3,33 €/Monat, 40,00 €/Jahr; 0,01 € jährl. → 0,00 €/Monat, 0,01 €/Jahr; 9.999.999.999,99 € mtl. → 119.999.999.999,88 €/Jahr; über 1e13 abgelehnt; Eingaben „1.299,99“, „1,299.99“, „1 299,99“, „6. 99“, „29,9“ richtig gelesen.

Ergebnis Punkt 2: Funktion ohne Fehler; **ein Textfehler** in der Rückfrage beim Wiederherstellen (F1). Beobachtungen siehe Liste 2 (G7, G8).

### Punkt 4 – Store-Texte store-assets/store-texte-2.1.0.md

Alle 5 Sprachen ganz gelesen. **Zeichen per Skript nachgezählt (Unicode-Zeichen): alle 35 Felder innerhalb der Grenzen, jede „hier N“-Angabe stimmt** (Name ≤ 29/30, Untertitel ≤ 29/30, Suchwörter 95/98/97/97/100 von 100, Kurzbeschreibung ≤ 80/80, Werbetext ≤ 158/170, Beschreibung ≤ 3110/4000, Was ist neu ≤ 256/500). Französische Suchwörter sind 97 Zeichen, aber 103 Bytes; Apple hat sie so gespeichert (s. u.), die Grenze zählt also Zeichen.

**App Store Connect, nur gelesen:** Version 2.1.0 (PREPARE_FOR_SUBMISSION, Veröffentlichung manuell), de-DE/en-US/es-ES/fr-FR/pt-BR: Name, Untertitel, Suchwörter, Werbetext, Beschreibung, Was ist neu – **alle 30 Felder Zeichen für Zeichen gleich der Datei** (nach Teil A).

**Aussagen gegen die App geprüft** (je Sprache die Begriffe mit src/i18n verglichen):
- Kartentexte „Kündigung möglich bis …“, „Jederzeit kündbar“, „Gekündigt zum …“ und alle Übersetzungen (Cancel by / Cancelar hasta el / Résilier jusqu’au / Cancelar até …) = Schlüssel karte.* ✓; „Per Foto einlesen“/„Scan from photo“/„Leer desde una foto“/„Lire depuis une photo“/„Ler de uma foto“ ✓; Schalter „Per Einschreiben“/„Send by certified mail“/„Por correo certificado“/„En recommandé“/„Por carta registrada“ ✓
- Erinnerung 7 Tage vor Fristende, Probe 3 Tage vorher, Mitteilung am letzten Tag (benachrichtigungsplan.js:50–52, 80) ✓; 3 Einträge ohne Pro, Pro einmalig, nicht Abo (pro.js GRATIS_GRENZE, Produkt nicht verbrauchbar) ✓; Bestandskäufer automatisch (im Browsertest belegt) ✓; ohne Internet nutzbar, nur Kauf/Wiederherstellen braucht Netz ✓ (Android ohne INTERNET-Berechtigung); keine Übertragung, kein Konto, kein Tracking ✓; 5 Sprachen ✓; Hilfe über „?“ ✓; Sicherung/PDF-Unterschied ✓.
- Kein Preis, kein „kostenlos/gratis/free“, keine andere Plattform (Google/Android/Apple/iPhone) und keine Marke in den Texten (Skript-Suche; einziger Treffer „best“ = Teil von „Vertragsbestätigung“).
- **Vor der Umstellung** (App kostet noch 4,99 €): nichts ist falsch – wer jetzt kauft, bekommt Pro automatisch (Installations-/Kaufdatum vor Stichtag), der Text verspricht also nicht zu viel. **Nach der Umstellung:** alles zutreffend. Kleinigkeit siehe G9.

Ergebnis Punkt 4: **kein Fehler gefunden.**

### Punkt 5 – Store-Bilder store-screenshots/2.1.0 (132 Dateien)

**Maße und Format per Skript (alle 132):** PNG, 8 bit RGB (Farbtyp 2), kein Alpha, kein tRNS, nicht interlaced.
- Apple je Sprache (de-DE, en-US, es-ES, fr-FR, pt-BR): 8 × iphone-6.9 1320×2868 + 7 × ipad-13 2064×2752 = 75. Beide Maße stehen in Apples Vorgabe; App Store Connect hält für 2.1.0 bereits Sätze in genau diesen Maßen (APP_IPHONE_67 1320×2868, iPad 2064×2752, Status COMPLETE) – also angenommen.
- Google: de-DE 8 Handy 1080×1920 + 6 Tablet-7 + 6 Tablet-10 (je 2064×2688) + Grafik 1024×500; en/es/fr/pt je 8 Handy + Grafik = 57. Google-Regeln (24-bit PNG/JPEG ohne Alpha, 320–3840 px, Verhältnis ≤ 2:1, ≤ 8 MB) eingehalten.
- Doppelt: nur tablet-7 = tablet-10 (G11).

**Inhalt über 17 Übersichtsbögen** (Chrome headless; je Sprache iPhone, iPad, Google-Handy, dazu de-Tablet-10 und alle 5 Grafiken; Bögen nur im Notizordner):
- Sprache: jeder Bogen ganz in seiner Sprache (Überschriften, Knöpfe, Karten, Kündigungsschreiben, Foto-Hinweis, Erinnerung). Datum passend (en 01/01/2028 und „December 27, 2027“, sonst TT/MM/JJJJ bzw. TT.MM.JJJJ), Währung passend (en USD, pt BRL, sonst EUR). Grafik-Untertitel je Sprache; pt „Assinaturas e contratos sob controle.“ passt zum neuen Werbetext.
- App 2.1.0: Oberfläche wie der aktuelle Stand (Kategorie-Filter, Statistik-Kacheln, „Daten sichern“ mit Sicherung + PDF-Übersicht, Kündigungsschreiben mit Einschreiben-Schalter, Foto einlesen mit Gelb-Markierung, Erinnerung mit Strich „–“ wie nach 9d55833). Keine Statuszeile „x von 3“, weil die gezeigten Daten mit Pro gestellt sind (G10).
- Gestellte Uhr 27.12.2027 (Absicht): Zahlen passen dazu – 01.01.2028 = 5 Tage; Cloud-Speicher jährlich 04.01.2028 mit 1 Monat → Frist 04.12.2027 verpasst → „möglich bis 04.12.2028“ (wie die App rechnet). Summen nachgerechnet: de 9,99 + 14,99 = 24,98 €/Monat, 299,76 €/Jahr; en 11,99 + 17,99 = $29.98, $359.76; pt 46,90 + 44,90 = R$ 91,80, R$ 1.101,60 ✓.
- Marken: keine echten Marken- oder Firmennamen; nur erfundene (Musterfunk, Sample Broadband, Telefonía Ejemplo, Sportstudio Muster GmbH …) und example.com.
- Abgeschnitten/verdeckt: nichts Wichtiges; das Kündigungsschreiben ist bewusst auf zwei Bilder verteilt (06/07). Der Fehler F1 ist auf keinem Bild zu sehen.

Ergebnis Punkt 5: **kein Fehler gefunden.** Beobachtungen G10, G11.
