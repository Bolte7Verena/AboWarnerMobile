# Bericht Runde 9 – letzte volle Prüfung Abo-Warner Pro 2.1.0 (Zweig update-2.1.0)

Stand 22.12.2026 · nur geprüft: nichts geändert (außer diesem Bericht), nichts gebaut, nichts hochgeladen, nichts eingereicht, Codemagic nicht gestartet.

**vc7 einreichbar: ja.** Paket vollständig und richtig signiert, Verhalten (kostenlos/Pro, Kauf, Bestand, Sicherung, Fristen, Kosten) ohne Fehler, Store-Texte und -Bilder stimmen und halten die Regeln ein. Gefunden wurde nur ein Textfehler (F1, „5 von 3 Einträgen genutzt“). Er erscheint erst nach der Umstellung und nur bei kostenlosen Nutzern mit mehr als 3 Einträgen; die Funktion ist dabei richtig. Wer ihn vorher beheben will: iPhone-Build 7 ist noch nicht gebaut, dort kostet es nur den Bau; für Google wäre ein neues Paket vc8 nötig.

---

## FEHLER

| Nr. | Stelle | Was | Beleg | Lösungsvorschlag |
|---|---|---|---|---|
| F1 | src/pro-dialog.js:40 (`t('pro.statusKostenlos', { anzahl: anzahlEintraege, grenze: GRATIS_GRENZE })`), Text pro.statusKostenlos in allen 5 Sprachen | Ohne Obergrenze: Wer kostenlos mehr als 3 Einträge hat, liest „Kostenlose Version: **5 von 3** Einträgen genutzt (Abos und Verträge).“ (en „5 of 3 entries used“, es „5 de 3 entradas usadas“, fr „5 sur 3 entrées utilisées“, pt „5 de 3 itens usados“). Peinlich, weil es wie ein Rechenfehler aussieht. Erreichbar nach der Umstellung, wenn jemand kostenlos eine Sicherung mit mehr als 3 Einträgen einspielt (erlaubt, PLAN-KOSTENLOS Frage 6). Das betrifft gerade Android-Bestandskäufer auf einem neuen Handy ohne Google-Sicherung, die laut Hilfe erst an kontakt@appvektor.com schreiben müssen. Ebenso nach einer Apple-Erstattung | Browser mit dem Web-Teil aus vc7: nach Erstattung mit 5 Einträgen „Kostenlose Version: 5 von 3 Einträgen genutzt (Abos und Verträge).“ (Bild C:\Users\Jens\AppData\Local\Temp\claude\s\305318440363\scratchpad\r9-status-5von3.png); nach Wiederherstellen von 4 Einträgen kostenlos „4 von 3“. Fehlte in den Berichten von Runde 8 | Bei `anzahl > grenze` einen eigenen Satz zeigen, z. B. de „Kostenlose Version: 5 Einträge gespeichert. Neue Einträge nur mit Pro.“, en „Free version: 5 entries saved. Add more with Pro.“, es „Versión gratuita: 5 entradas guardadas. Para añadir más, necesitas Pro.“, fr „Version gratuite : 5 entrées enregistrées. Pour en ajouter d’autres, passez à Pro.“, pt „Versão gratuita: 5 itens salvos. Para adicionar mais, use o Pro.“ Dazu ein Test für 4 und 5 Einträge |

Sonst wurde nichts Falsches, Kaputtes oder Irreführendes gefunden.

## GESCHMACK (nur Neues; G3–G11 aus Runde 8 sind entschieden)

| Nr. | Stelle | Beobachtung | Vorschlag |
|---|---|---|---|
| G12 | src/app.js:205, karte.tageBisZahlung | Am Zahltag eines Abos mit Frist steht „0 Tage bis Zahlung · Frist 1 Woche“ (in der App gesehen: Handyvertrag, Zahlung heute). Für „jederzeit kündbar“ gibt es dafür schon „heute Zahlung, die nächste am …“ | Bei 0 „Zahlung heute · Frist 1 Woche“ |
| G13 | Rückfrage beim Wiederherstellen (daten.ersetzenTitel + daten.keineVorhanden) | Ohne vorhandene Abos fragt die Überschrift „Vorhandene Abos ersetzen?“, darunter steht „Zurzeit sind keine Abos gespeichert.“ | Bei 0 eigene Überschrift, z. B. „Sicherung wiederherstellen?“ |
| G14 | Kündigungsschreiben-Fenster, Textfeld, 320 px | Die Unterschriftslinie (23 × „_“) bricht in allen Sprachen um, „___“ steht allein in der nächsten Zeile. Nur im Bearbeitungsfeld, nicht im kopierten Text und nicht in der PDF. Bei 360 px nicht gemessen | Linie kürzen (z. B. 18 Zeichen) oder im Textfeld nicht umbrechen lassen |

G3–G11 aus Runde 8 sind entschieden und hier nicht wiederholt.

## NICHT GEPRÜFT

| Was | Grund |
|---|---|
| Echte Geräte (Android-Handy, iPhone) | Keine Geräte an diesem Rechner. Alles lief im Browser mit dem Web-Teil aus vc7 und nachgebautem Kauf-Plugin. **FESTE REGEL aus FUNKTIONSLISTE: vor jeder Einreichung auf einem echten iPhone testen – steht noch aus** |
| Echter Kauf, Abbruch, Wiederherstellen bei Google und Apple (Sandbox/Testkonto) | Ohne Gerät nicht möglich; nur die Antworten des Plugins wurden nachgestellt |
| iPhone-Build 7 (IPA) | Nicht gebaut, Codemagic nicht gestartet (Auftrag). Geprüft ist nur der Quellstand auf GitHub |
| Google Play Console (Texte, Bilder, Preis, Tester-Gruppen) | Kein Zugang von hier. App Store Connect wurde gelesen |
| Echter Preistext des Stores im Pro-Knopf | Im Nachbau steht „4,99 €“ mit normalem Leerzeichen; bei 320 px rutscht in de und pt „€“ in die zweite Zeile. Ob Google/Apple ein geschütztes Leerzeichen liefern, lässt sich nur auf dem Gerät sehen |
| Benachrichtigungen auf dem Gerät (Zeitpunkt, Kanalname in den Android-Einstellungen) | Nur Texte und Plan-Code geprüft (7 / 3 Tage, Mitteilung am letzten Tag) |
| Foto einlesen (Tesseract / Vision) | Braucht Kamera bzw. das native Plugin |
| PDF als Bild | In dieser Runde wurden nur die PDF-Texte in allen Sprachen geprüft, nicht neu gerendert (zuletzt im Runde-8-Fix) |
| Kündigungsschreiben en-GB, es-LA, fr-BE/CH/CA, pt-PT in der Oberfläche | Inhalt per Skript ganz gelesen; in der Oberfläche nur je Sprache die Gerätefassung |
| Sprachgefühl von Muttersprachlern | Ich habe alle Texte gelesen, ersetze aber keine Muttersprachler für en/es/fr/pt |
| Gesperrte Datei android/build/reports/problems/problems-report.html | Nicht angefasst (nur prüfen). Ursache für „BUILD FAILED“, das Paket selbst ist nachweislich vollständig (Punkt 3) |

---

## Prüfprotokoll je Punkt

### Punkt 3 – Google-Paket builds/AboWarnerPro-2.1.0-release-vc7.aab

**Vollständig und unbeschädigt (trotz „BUILD FAILED“ am Ende des Gradle-Laufs):**
- SHA-256 `15daf687863287fad29d8ce705727ac6287c38f0654a8d00252a20f4f563030d` ✓ (22.283.751 Bytes, unverändert seit 19:11).
- Archiv ganz getestet mit eigenem Skript (liest das ZIP-Verzeichnis, entpackt jede Datei, vergleicht CRC32 und Größe): **472 von 472 Einträgen in Ordnung**, Archivende = Dateiende (nichts abgeschnitten, nichts angehängt). vc6 zum Vergleich: 472 von 472.
- **bundletool 1.18.1** (lag schon im Gradle-Speicher, mit dessen Bibliotheken gestartet): `validate` für vc7 und vc6 ohne Fehler, Ausgabe beider Pakete Zeile für Zeile gleich (462 Zeilen, alle Dateien je Modul). `build-apks --mode=universal` erzeugt aus vc7 ohne Fehler eine Universal-APK (37,9 MB; nur im Notizordner, mit dem Debug-Schlüssel des Rechners signiert, wird nicht verwendet) – so wie Google es beim Ausliefern tut. Auch diese Datei per CRC vollständig.
- **Dateiliste mit vc6 verglichen:** dieselben 472 Namen; gleiche Größe bei allen außer base/assets/public/index.js (449.555 → 452.572 Bytes). Inhaltlich (entpackt, Byte für Byte) unterscheiden sich nur: index.js, base/manifest/AndroidManifest.xml (versionCode) und die drei Signaturdateien META-INF/MANIFEST.MF, ABOWARNE.SF, ABOWARNE.RSA. **Aller Maschinencode (dex), alle Ressourcen, Bibliotheken und Sprachdaten sind byte-gleich mit vc6.**

| Prüfung | Ergebnis | Beleg |
|---|---|---|
| versionCode / versionName | ✓ 7 / „2.1.0“, minSdk 24, targetSdk 36, nicht debuggable, nicht testOnly | bundletool dump manifest |
| Upload-Schlüssel | ✓ Zertifikat CN=Abo-Warner Pro, SHA-256 `19:72:C2:4C:8A:AE:5C:0F:33:CD:77:E8:9F:2B:A8:D1:47:6F:EF:A0:79:B6:95:E7:25:C8:FD:88:79:22:04:2B`, gültig bis 2056 – **gleich** dem live laufenden 2.0.2 (builds/AboWarnerPro-2.0.2-release-vc2.aab). jarsigner -strict meldet bei beiden genau dasselbe (selbstsigniert, keine Zertifikatskette, interne Inkonsistenz JarFile/JarInputStream – normal bei Upload-Schlüsseln und AGP-Bundles) | jarsigner -verify -strict, keytool -printcert |
| Berechtigungen | ✓ RECEIVE_BOOT_COMPLETED, WAKE_LOCK, POST_NOTIFICATIONS, com.android.vending.BILLING, ACCESS_NETWORK_STATE, eigene DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION. **Kein INTERNET**, keine Kamera, keine Fotos, kein Standort | Manifest |
| Kauf-Test aus | ✓ `KaufPlugin.E` legt „kaufTest“ mit `const/4 v3, #int 0` ab (fest false). Hinweis „KAUF-TEST-BUILD“ im Web-Teil erscheint nur, wenn das Plugin kaufTest=true meldet | dexdump, index.js |
| Kein Pro für alle | ✓ GRATIS_GRENZE = 3, Stichtag `Date.UTC(2027,0,11,12)`, frühestes echtes Kaufdatum 01.01.2026; Verhalten in Punkt 2 nachgewiesen | index.js |
| Test-Reste | ✓ Fußzeile „AWP Test“ nur hinter `if ("")` (nie sichtbar); `__UITEST_SEED_DEMO_DATA__` wird nur von außen gesetzt (iOS nur mit Startargument eines UI-Tests, Android gar nicht) | index.js, grep android/ ios/ |
| Alte Adressen | ✓ 0 Treffer für huebi176/web.de, fonts.googleapis/gstatic (im Web-Teil), wieticktkiwirklich, localhost, 127.0.0.1, :4173. Einzige Mailadresse: kontakt@appvektor.com. Im Maschinencode nur Bibliotheks-Texte (Capacitor, „ssl.gstatic.com/accessibility…“ aus der WebView-Bibliothek; ohne INTERNET-Berechtigung wirkungslos) | grep |
| Web-Teil = src | ✓ index.js **byte-gleich** mit eigenem esbuild-Nachbau aus src/ (HEAD b924c31, src ohne lokale Änderungen, gleiche Einstellungen wie build.mjs); index.html, style.css, app-icon.png, fonts byte-gleich mit src/; dazu nur cordova.js/cordova_plugins.js von Capacitor | cmp, diff |

Ergebnis Punkt 3: **kein Fehler.** Das Paket ist vollständig, richtig signiert und enthält den aktuellen Stand.

### Punkt 1 – App-Texte de/en/es/fr/pt

**Vorgehen:** Mit einem Skript, das die echten Dateien src/i18n.js, src/briefe.js und src/kuendigungsschreiben.js lädt und dieselben Funktionen wie die App aufruft (t, tAnzahl, formatiereDatum, formatiereBetrag, aufzaehlung, erzeugeSchreibenText), wurde jeder Text je Sprache als fertiger Satz ausgegeben. Die Platzhalter waren gefüllt: Name („Fitnessstudio“, „Gym membership“, „Gimnasio“, „Salle de sport“, „Academia“), Datum 15.03.2027 im Landesformat, Betrag 9,99 €, Zahlen 0, 1, 2 und 12. Danach wurden alle fünf Ausgaben ganz gelesen (je ~600–700 Zeilen). Das umfasst Oberfläche, Hilfe, Pro-Fenster, alle Meldungen und Rückfragen, Benachrichtigungen, PDF-Texte, Datenschutz, Impressum und Kündigungsschreiben in allen 11 Fassungen (de, en-GB, en-US, es-ES, es-LA, fr-FR, fr-BE, fr-CH, fr-CA, pt-BR, pt-PT), jeweils voll (mit Einschreiben, Mail, Nummern) und leer (Platzhalter in eckigen Klammern). Dazu kamen die nativen Texte: die iOS-Datei InfoPlist.strings in 5 Sprachen und Info.plist (Kamera/Fotos) sowie Android strings.xml (nur App-Name).

**Ergebnis:**
- Keine offenen Platzhalter, kein „undefined“, „NaN“ oder „[object“ in irgendeiner Sprache. In en/es/fr/pt gibt es keine deutschen Reste außer der gewollten Anschrift im Impressum und Datenschutz sowie dem Hinweis, dass die deutsche Fassung im Zweifel gilt.
- Einzahl und Mehrzahl stimmen überall bei 1 und 2/12, auch bei den in Runde 8 korrigierten Sätzen: „Dein aktuelles Abo wird dadurch ersetzt.“, „1 von 2 Einträgen ist unvollständig“, „Votre abonnement actuel sera remplacé.“, „1 de 2 registros está incompleto“.
- Die Anrede ist durchgehend einheitlich: de „du“, en neutral, es „tú“, fr „vous“, pt-BR „você“. Die Briefe benutzen die landesübliche förmliche Anrede („Sehr geehrte Damen und Herren“, „Madame, Monsieur“, „Prezados(as) senhores(as)“, „Exmos. Senhores“). pt-PT verwendet „registada / receção / respetiva“ (europäische Schreibung) und „denúncia“.
- Die Hinweistexte der iOS-Datei (Kamera/Fotos) nennen in jeder Sprache genau den Knopfnamen der App („Per Foto einlesen“, „Scan from photo“, „Leer desde una foto“, „Lire depuis une photo“, „Ler de uma foto“).
- Französische Satzzeichen haben das geschützte Leerzeichen vor „: ? !“ und innerhalb von « ».
- In der Hilfe, im Pro-Fenster und bei „Kein Pro-Kauf gefunden“ steht in allen Sprachen der Hinweis für Bestandskäufer mit kontakt@appvektor.com.

**Gefunden:**
- **F1 (in Punkt 2 im Browser mit vc7 bestätigt):** Die Statuszeile in der kostenlosen Fassung hat keine Obergrenze. Wer mehr als 3 Einträge hat und kostenlos ist, liest „Kostenlose Version: 5 von 3 Einträgen genutzt (Abos und Verträge).“ Ebenso en „5 of 3 entries used“, es „5 de 3 entradas usadas“, fr „5 sur 3 entrées utilisées“, pt „5 de 3 itens usados“. Stelle: src/pro-dialog.js:40 mit `t('pro.statusKostenlos', { anzahl: anzahlEintraege, grenze: GRATIS_GRENZE })`.
- **G12 (Geschmack):** Am Zahltag eines Abos mit Frist (nicht „jederzeit“) zeigt die Karte „0 Tage bis Zahlung · Frist 1 Monat“ (src/app.js:205). Für „jederzeit kündbar“ gibt es dafür schon den eigenen Satz „Zahlung heute, nächste am …“. Das ist verständlich und nicht falsch, wirkt aber holprig.

### Punkt 2 – App-Verhalten

Alle Browser-Prüfungen liefen gegen den **Web-Teil aus vc7** (base/assets/public, aus dem .aab entpackt), nicht gegen src. Chrome lief ohne Fenster und mit nachgebautem Kauf-Plugin; jeder Fall bekam einen eigenen, leeren Browser-Kontext.

| Prüfung | Ergebnis |
|---|---|
| **npm test** | **411 von 411 bestanden**, 0 fehlgeschlagen |
| Kostenlos / Pro (52 Fälle) | **52 von 52 OK**, darunter: 3 Einträge frei, beim 4. kommt das Pro-Fenster statt des Formulars; Kauf, Abbruch (Fenster bleibt, keine Meldung), Fehler, „ausstehend“; Wiederherstellen mit und ohne Kauf (Meldung mit kontakt@appvektor.com, Apple- bzw. Google-Wortlaut); kein Internet (Preisfehler, Kaufknopf gesperrt, Meldung „Keine Verbindung zum App Store“); Store antwortet nicht = unklar = Pro; Neustart offline mit Kauf bleibt Pro; Erstattung = wieder kostenlos, Einträge bleiben; Pro-Fenster in allen 5 Sprachen, Knöpfe ganz sichtbar; keine JS-Fehler |
| Bestandskäufer / Tester, Stichtag | Android: Installation 30.11.2026, 10.01.2027 23:30 Berlin und 11.01.2027 11:59:59 UTC = Bestand (Pro); 11.01.2027 12:00:00 UTC und 20.01.2027 = kostenlos. iOS: Beleg Bestand = Pro ohne Dank; Tester mit Altdaten = Pro und Dank genau einmal; Tester ohne Altdaten (Sandbox) = kostenlos (G8, entschieden) |
| Sicherung (29 Fälle) | 28 OK. Erstellen; leer, PDF, fremd, kaputt, doppelt, leere Liste, 1 von 2 unvollständig: jeweils Meldung, **keine Rückfrage, Bestand unverändert**; Abbrechen ändert nichts; Wiederherstellen Feld für Feld gleich (Emoji, 90 Zeichen Name, USD/BRL, 29.02.2028, gekündigt, Probezeit). Neu für Runde 9: Bestand 0 + Datei 1, Bestand 1 + Datei 1, Bestand 4 + Datei 40, Bestand 40 + Datei 1: Rückfrage richtig in Einzahl und Mehrzahl („Die Sicherung enthält 1 Abo. Zurzeit sind keine Abos gespeichert.“, „Dein aktuelles Abo wird dadurch ersetzt.“, „Deine aktuellen 40 Abos werden dadurch ersetzt.“), Erfolgsmeldung, Anzahl gespeichert = Anzahl Karten, keine JS-Fehler. *Die eine Abweichung war eine falsche Erwartung in meinem Prüfskript („Aktuell“ statt „Zurzeit“), die App ist richtig.* Kostenlos: Sicherung mit 4 wird ganz übernommen, danach öffnet „Neues Abo“ das Pro-Fenster |
| Fristen und Kosten (eigene Beispiele) | **52 von 52 richtig** in Europe/Berlin, America/Los_Angeles, America/Sao_Paulo, Asia/Tokyo und Pacific/Auckland. Geprüft wurden Monatsende 31.01. → 28.02. → 31.03., Schaltjahr, 3 Monate vor 31.05., verpasste Frist → nächste Zahlung, Frist 0 am Zahltag, Wochen, Jahreswechsel, Sommerzeit EU/USA, Farbgrenzen 7/30 Tage, Probezeit hat Vorrang, gekündigt laufend, Umrechnung, sehr kleine und große Beträge, Eingabe-Schreibweisen, Jahressumme nicht aus gerundetem Monat |
| Fristen und Kosten in der Oberfläche (heute 22.12.2026) | Fitnessstudio, Zahlung 26.01.2027, Frist 30 Tage → „bis 27.12.2026“, rot ✓; Handyvertrag, Zahlung heute, Frist 1 Woche → „bis 15.01.2027“, gelb ✓; Versicherung jährlich 10.02.2027, 3 Monate → „bis 10.11.2027“, grün ✓; Probezeit endet 24.12. → rot ✓; „Fristen fällig 2“ ✓. Summe Monat 180,75 € und Jahr 2.169,00 € von Hand nachgerechnet, mit 9,99 USD → 8,98 € ✓, gekündigt-laufend zählt mit, beendet nicht ✓. Gleiche Werte in allen 5 Sprachen, en/pt in Hauptwährung USD/BRL umgerechnet |
| **320 px, 5 Sprachen** | 45 von 45 OK: Hauptseite mit 7 Karten in allen Zuständen, Formular mit allen Fehlermeldungen und aufgeklappten Zusatzangaben, Kündigungsschreiben, ganze Hilfe, Datenschutz, Impressum, Pro-Fenster. Geprüft per Skript, dass kein Element über 320 px oder aus seinem Rahmen ragt und die Seite nicht seitlich scrollt; keine JS-Fehler. Bilder angesehen (Übersichtsbögen): Texte vollständig, Farben passend zum Zustand |

**F1 bestätigt (in vc7):** Nach einer Erstattung mit 5 Einträgen zeigt die App unter „Daten sichern“: **„Kostenlose Version: 5 von 3 Einträgen genutzt (Abos und Verträge).“** (Bildschirmfoto: C:\Users\Jens\AppData\Local\Temp\claude\s\305318440363\scratchpad\r9-status-5von3.png). Dasselbe nach dem Wiederherstellen einer Sicherung mit 4 Einträgen in der kostenlosen Fassung: „4 von 3“. Die App verhält sich dabei richtig: Einträge bleiben, ein neuer Eintrag öffnet das Pro-Fenster. Nur die Zeile ist sprachlich unsinnig.

**Neu beobachtet (Geschmack):**
- G13: Bei 0 vorhandenen Abos lautet die Überschrift der Rückfrage trotzdem „Vorhandene Abos ersetzen?“, darunter steht „Zurzeit sind keine Abos gespeichert.“
- G14: Im Kündigungsschreiben-Fenster bei 320 px Breite (iPhone SE 1. Generation, kleine Android-Geräte) bricht die Unterschriftslinie „_______________________“ im Textfeld um, sodass „___“ allein in der nächsten Zeile steht. Das betrifft alle 5 Sprachen. Nur die Anzeige im Bearbeitungsfeld ist betroffen, der kopierte Text und die PDF nicht. Bei 360 px nicht gemessen.
- Bei 320 px sind die Platzhalter in den schmalen Absenderfeldern abgeschnitten („Musterstra“, „12345 Mus“). Es sind nur Beispieltexte, kein Fehler.

Bilder: C:\Users\Jens\AppData\Local\Temp\claude\s\305318440363\scratchpad\r9-sicht\ (je Sprache 1-hauptseite-0…6, 2-formular, 3-brief, 4-hilfe, 5-datenschutz, 6-impressum, 7-profenster, dazu Übersichtsbögen bogen-*.png).

Ergebnis Punkt 2: Funktion ohne Fehler. **Ein Textfehler (F1)**, der nur sichtbar wird, wenn jemand kostenlos mehr als 3 Einträge hat.

### Punkt 4 – Store-Texte store-assets/store-texte-2.1.0.md

- **Ganz gelesen**, alle 5 Sprachen (de-DE, en-US, es-ES, fr-FR, pt-BR), jeweils App-Name, Untertitel, Schlüsselwörter, Kurzbeschreibung, Werbetext, Beschreibung und „Was ist neu“.
- **Zeichen neu gezählt** per Skript (Unicode-Zeichen, nicht Bytes): alle 35 Felder liegen unter der Grenze (30/30/100/80/170/4000/500), **jede in der Datei angegebene Zahl stimmt genau**. Die Schlüsselwörter haben keine Leerzeichen um die Kommas und keine doppelten Wörter.
- **Regeln:** Es gibt keine Preise, kein „kostenlos/free/gratis/gratuit/grátis“, kein „bester/#1“, keine Rabattwörter und keine echten Marken (der einzige Treffer „prime“ ist Teil von „supprimer“).
- **App Store Connect (nur gelesen, GET):** Version 2.1.0 steht auf PREPARE_FOR_SUBMISSION mit manueller Freigabe. In allen 5 Sprachen sind Name, Untertitel, Schlüsselwörter, Werbetext, Beschreibung und „Was ist neu“ **wortgleich** mit der Datei. Die URLs sind https://abo-warner-pro.com. Google Play Console nicht geprüft (kein Zugang von hier).
- **Jede Aussage mit der App verglichen:**

| Aussage | App | ✓ |
|---|---|---|
| Bis zu 3 ohne Pro, mit allen Funktionen; Pro unbegrenzt | GRATIS_GRENZE 3; beim 4. das Pro-Fenster, sonst keine Funktion gesperrt (Punkt 2) | ✓ |
| Pro ist ein einmaliger Kauf, kein Abo | Android `ProductType.INAPP` „pro_unbegrenzt“; Pro-Fenster „Einmal kaufen, kein Abo“ | ✓ |
| Wer schon gekauft hat, hat Pro automatisch | Android über Installationsdatum vor dem Stichtag, iOS über den App-Beleg (Punkt 2). Sonderfall Android-Neuinstallation ohne Google-Sicherung: Hilfe und Meldung verweisen auf kontakt@appvektor.com (G1/G9, entschieden) | ✓ |
| Kartentexte „Kündigung möglich bis …“, „Jederzeit kündbar“, „Gekündigt zum …“ und die Entsprechungen in en/es/fr/pt | wortgleich mit den Karten in der App (Punkt 2, texte.json) | ✓ |
| Rot / Gelb / Grün | Ampel bei ≤ 7 / ≤ 30 / > 30 Tagen, an den Karten gesehen | ✓ |
| Erinnerung 7 Tage vor Fristende, 3 Tage vor Probeende, Mitteilung am letzten Tag | benachrichtigungsplan.js `TAGE_VOR_FRISTENDE` = 7, `TAGE_VOR_PROBEENDE` = 3; Text mitteilung.endeText | ✓ |
| Schalter „Per Einschreiben“ / „Send by certified mail“ / „Por correo certificado“ / „En recommandé“ / „Por carta registrada“ | wortgleich mit dem Schalter im Brief-Fenster | ✓ |
| Brief nach Sprache und Land | 11 Fassungen (Punkt 1) | ✓ |
| Hilfe über „?“ oben rechts | Knopf oben rechts (Bilder Punkt 2) | ✓ |
| Funktioniert ohne Internet, nur Kauf/Wiederherstellen über den Store | Android ohne INTERNET-Berechtigung (Punkt 3); Meldungen ohne Verbindung (Punkt 2) | ✓ |
| Daten nur auf dem Gerät, kein Konto, kein Tracking, keine Werbung | keine Server-Adressen im Web-Teil, keine Analyse-Bibliotheken (Punkt 3) | ✓ |
| PDF nur zum Lesen, Wiederherstellen über die Sicherung | App-Texte daten.pdfText, sicherung.istPdf | ✓ |
| 5 Sprachen | de/en/es/fr/pt | ✓ |

- **Vor und nach der Umstellung:** Vor der Umstellung (App kostet noch im Store) bekommt jeder Käufer Pro automatisch, weil Installation bzw. Kauf vor dem Stichtag liegt. „Bis zu 3 ohne Pro“ verspricht also nichts Falsches. Nach der Umstellung stimmt jede Aussage wörtlich. Es steht kein Wort über „kostenlos“ oder Preise im Text, das sich mit dem Umstellen ändern müsste.

Ergebnis Punkt 4: **kein Fehler.**

### Punkt 5 – Store-Bilder store-screenshots/2.1.0 (132)

**Formal per Skript (alle 132 Dateien, PNG-Kopf und alle Chunks gelesen):** 0 Probleme. Jede Datei ist ein echtes PNG mit 8 Bit RGB (Farbtyp 2), ohne Alphakanal und ohne tRNS. Die Maße stimmen genau mit dem Ordnernamen überein, IEND liegt am Dateiende (nichts abgeschnitten) und jede Datei ist kleiner als 8 MB.

| Satz | je Sprache | Maße | Regel |
|---|---|---|---|
| Apple iPhone 6,9″ | 8 × 5 | 1320 × 2868 | erlaubte 6,9″-Größe, 1–10 Bilder ✓ |
| Apple iPad 13″ | 7 × 5 | 2064 × 2752 | erlaubte 13″-Größe, 1–10 ✓ |
| Google Handy | 8 × 5 | 1080 × 1920 | 320–3840 px, Seitenverhältnis 9:16 (≤ 2:1), 2–8 Bilder ✓ |
| Google Tablet 7″ und 10″ (nur de-DE) | 6 + 6 | 2064 × 2688 | 320–3840 px ✓ (beide Sätze gleich, G11 entschieden) |
| Google Vorstellungsgrafik | 1 × 5 | 1024 × 500 | genau 1024 × 500, ohne Alpha ✓ |

**Inhalt über Übersichtsbögen** (17 Bögen, alle angesehen; C:\Users\Jens\AppData\Local\Temp\claude\s\305318440363\scratchpad\r9-boegen\): Jede Sprache zeigt ihre eigene Oberfläche ohne fremdsprachige Reste. Die Namen sind erfunden („Musterfunk“, „Sample Broadband“, „Box Internet“, „Fibra óptica“, „Telefonia Exemplo“, „Sportstudio Muster GmbH“ usw.), es gibt **keine echten Marken**. Die gestellte Uhr steht auf 27.12.2027 (Absicht). Die Fristen auf den Bildern habe ich nachgerechnet und sie passen zur App-Logik, z. B. Zahlung 01.01.2028 mit 1 Monat Frist → „bis 01.01.2028“ (rot, 5 Tage), Stromvertrag 20.01.2028 mit 6 Wochen → „bis 09.01.2028“, 24 Tage bis Zahlung. Der Kategoriefilter „Streaming“ ergibt 2 Abos, 24,98 €/Monat, 299,76 €/Jahr ✓. Die Erinnerung, das Brief-Fenster und „Per Foto einlesen“ mit gelb markierten Feldern entsprechen der App. Die Vorstellungsgrafik gibt es in 5 Sprachen. Bei keinem Bild bestand ein Verdacht, deshalb gab es keine Einzelansicht in voller Größe.

Ergebnis Punkt 5: **kein Fehler.** Bekannt und entschieden sind G10 (Bilder mit 9 Einträgen, Pro gestellt) und G11.

### Punkt 6 – iPhone-Stand auf GitHub

| Prüfung | Ergebnis |
|---|---|
| Alles hochgeladen | `git fetch`: lokal HEAD = origin/update-2.1.0 = **b924c31** (22.12.2026 19:13), kein Unterschied zwischen beiden. Lokal nicht festgeschrieben sind nur dieser Bericht und der Ordner store-screenshots/ (die Store-Bilder sind nicht im Repo und werden für den iOS-Bau nicht gebraucht) |
| Package.swift | `ios/App/CapApp-SPM/Package.swift` auf GitHub: alle 6 Pfade mit „/“ (`../../../node_modules/@capacitor/…`), kein „\\“. Lokal gibt es keine Änderung unter ios/ |
| Gleiche App-Texte wie vc7 | Der Stand von GitHub wurde mit `git archive` ausgepackt (src, package.json, package-lock.json, build.mjs) und mit denselben esbuild-Einstellungen wie build.mjs gebündelt. **index.js ist gleich mit vc7**; abweichen nur 17 Kommentar- und Modulnamen-Zeilen, weil node_modules beim Nachbau aus einem anderen Ordner kam (`g:/AboWarnerMobile/node_modules/…` statt `node_modules/…`). Nach Angleichen dieser Pfade sind beide Dateien byte-gleich. Alle Texte (i18n) stecken in index.js. index.html, style.css und die beiden Schrift-Lizenztexte sind gleich bis auf Zeilenenden (Windows CRLF / LF, ohne Wirkung); Schriften und App-Symbol sind byte-gleich. package-lock.json ist gleich mit lokal (@capacitor/core 8.5.0) |
| Native iOS-Texte | InfoPlist.strings in 5 Sprachen und Info.plist wie in Punkt 1 geprüft (Knopfnamen stimmen) |
| Codemagic-Ablauf (nur gelesen, nicht gestartet) | `npm ci` → `npm run build` → `npx cap sync ios`. AWP_TEST_STAND ist nicht gesetzt, die Test-Fußzeile bleibt also leer. Der Ablauf bricht vor dem Bauen ab, wenn der Branch nicht update-2.1.0 ist oder Version/Build nicht genau 2.1.0 / 7 sind; im Projekt steht MARKETING_VERSION 2.1.0, CURRENT_PROJECT_VERSION 7. In iOS gibt es keinen Kauf-Test-Schalter (KaufPlugin.swift meldet nur den Apple-Beleg) |

Ergebnis Punkt 6: **kein Fehler.** iPhone-Build 7 bekäme denselben App-Stand wie vc7.
