# Bericht Runde-8-Fix – Abo-Warner Pro 2.1.0 (Zweig update-2.1.0)

Stand 22.12.2026. Geändert wurden nur F1 (mit einem gleichartigen Fehler), G1 und G2 aus BERICHT-RUNDE8.md. G3 bis G11 bleiben wie entschieden. Codemagic nicht gestartet, nichts hochgeladen, nichts eingereicht.

**Neues Google-Paket:** `builds/AboWarnerPro-2.1.0-release-vc7.aab`
**SHA-256:** `15daf687863287fad29d8ce705727ac6287c38f0654a8d00252a20f4f563030d`
(22.283.751 Bytes). Ersetzt vc6 (`73040231…ea55119`); vc6 bleibt unverändert in builds/ liegen, darf aber **nicht mehr hochgeladen** werden.

**Tests:** `npm test` → **411 von 411 grün** (vorher 406; 5 neue in tests/zahltexte.test.js). Lauf nach dem Bump auf versionCode 7 wiederholt; dabei schlug der Versionstest in tests/pro.test.js erwartungsgemäß fehl (prüfte noch „Store 6“) und wurde auf „Store 7 / Kauf-Test 6“ angepasst – danach wieder 411 von 411. Tests gehören nicht zum Paket.

---

## 1. F1 – Rückfrage beim Wiederherstellen (alle 5 Sprachen)

src/app.js:447 nimmt bei genau 1 gespeicherten Abo jetzt den Schlüssel `daten.werdenErsetzt.eins` (über `tAnzahl`).

| Sprache | neuer Text (`daten.werdenErsetzt.eins`) |
|---|---|
| de | Dein aktuelles Abo wird dadurch ersetzt. |
| en | Your current subscription will be replaced. |
| es | Tu suscripción actual se reemplazará. |
| fr | Votre abonnement actuel sera remplacé. |
| pt | Sua assinatura atual será substituída. |

### Gleichartiger Fehler gefunden und behoben: „1 von N Einträgen sind unvollständig“

Bei einer beschädigten Sicherung mit **genau 1** unvollständigen Eintrag (möglich ab 2 Einträgen) stand vorher z. B. „1 von 2 Einträgen sind unvollständig“, fr „1 entrées sur 2 sont incomplètes“. src/sicherung.js nimmt jetzt bei 1 den Schlüssel `sicherung.beschaedigt.eins`:

| Sprache | neuer Text (`sicherung.beschaedigt.eins`) |
|---|---|
| de | Die Sicherung ist beschädigt: {ungueltig} von {gesamt} Einträgen ist unvollständig. |
| en | The backup is damaged: {ungueltig} of {gesamt} entries is incomplete. |
| es | La copia de seguridad está dañada: {ungueltig} de {gesamt} entradas está incompleta. |
| fr | La sauvegarde est endommagée : {ungueltig} entrée sur {gesamt} est incomplète. |
| pt | O backup está danificado: {ungueltig} de {gesamt} registros está incompleto. |

### Alle Texte mit eingesetzten Zahlen durchgespielt (0, 1, 2; alle 5 Sprachen)

Per Skript mit src/i18n.js und denselben Aufrufen wie die App, jeden fertigen Satz gelesen: daten.enthaelt + werdenErsetzt/keineVorhanden, daten.wiederhergestellt, speicher.wiederhergestelltText/teilweiseText, karte.tageBisZahlung, karte.laeuftNoch, frist.tage/wochen/monate, foto.erkannt, pro.statusKostenlos, sicherung.beschaedigt, pdf.untertitel, pdf.summe, pdf.seite, brief.tipp.
- Fehlerhaft waren nur die zwei oben genannten; beide behoben.
- Mit 0 sind einige Sätze in der App nicht erreichbar (Sicherung mit 0 Abos wird vorher abgelehnt, „0 Tage läuft noch“ wird zu „läuft heute aus“, foto.erkannt 0 → foto.nichts, Seitenzahl nur ab 2 Seiten). Die erreichbaren Sätze mit 0 sind richtig, z. B. „0 Tage bis Zahlung“.
- Französisch mit 0: „0 abonnements“ (Mehrzahl). Im Französischen ist vor der Ziffer 0 auch die Einzahl üblich; die Mehrzahl ist aber verbreitet und nicht falsch. Daher nicht geändert.
- Sätze mit 1 und 2 sind jetzt in allen Sprachen richtig, z. B. „Die Sicherung enthält 2 Abos. Dein aktuelles Abo wird dadurch ersetzt.“ / „Die Sicherung enthält 1 Abo. Deine aktuellen 2 Abos werden dadurch ersetzt.“

## 2. G1 – Bestandskäufer (alle 5 Sprachen)

**Hilfe „Kostenlos oder Pro?“**, neuer letzter Absatz des Abschnitts (vor „Noch Fragen?“):

| Sprache | Text |
|---|---|
| de | Du hast die App schon vor der Umstellung gekauft und Pro fehlt nach einer Neuinstallation? Schreib uns an kontakt@appvektor.com, wir helfen dir. |
| en | Bought the app before the switch and Pro is missing after reinstalling? Email us at kontakt@appvektor.com and we’ll help you. |
| es | ¿Compraste la app antes del cambio y Pro no aparece tras reinstalarla? Escríbenos a kontakt@appvektor.com y te ayudamos. |
| fr | Vous aviez acheté l’application avant le passage au nouveau modèle et Pro a disparu après une réinstallation ? Écrivez-nous à kontakt@appvektor.com, nous vous aiderons. |
| pt | Você comprou o app antes da mudança e o Pro sumiu depois de reinstalar? Escreva para kontakt@appvektor.com e nós vamos ajudar você. |

**Meldung „kein Pro-Kauf gefunden“** (`pro.nichtGefundenIos` und `pro.nichtGefundenAndroid`): an den bisherigen Text angehängt:

| Sprache | angehängter Satz |
|---|---|
| de | Hattest du die App schon vor der Umstellung gekauft? Dann schreib uns an kontakt@appvektor.com, wir helfen dir. |
| en | Bought the app before the switch? Email us at kontakt@appvektor.com and we’ll help you. |
| es | ¿Compraste la app antes del cambio? Escríbenos a kontakt@appvektor.com y te ayudamos. |
| fr | Vous aviez acheté l’application avant le passage au nouveau modèle ? Écrivez-nous à kontakt@appvektor.com, nous vous aiderons. |
| pt | Você comprou o app antes da mudança? Escreva para kontakt@appvektor.com e nós vamos ajudar você. |

Anrede wie in der übrigen App: de/es „du/tú“, fr „vous“, pt „você“, en „you“. Französisch mit geschütztem Leerzeichen vor „?“ (der bestehende Test „Französisch: geschützte Leerzeichen“ ist grün).

## 3. G2 – PDF „jederzeit“ es/pt

`pdf.jederzeit`: es „siempre“ → **„en cualquier momento“**, pt „sempre“ → **„a qualquer momento“**.
- Spaltenbreite per Test für alle 5 Sprachen, A4 und US-Letter nachgerechnet (Helvetica-Breiten aus src/pdf.js): passt ungekürzt.
- Im fertigen PDF steht der Text vollständig (Test, A4 und Letter, alle Sprachen).
- PDF für es, pt und fr in Chrome geöffnet und angesehen (Letter = schmalste Spalte): „en cualquier momento“ / „a qualquer momento“ ganz lesbar, mit Abstand zur Spalte „Estado/Status“.

## Im Browser angesehen (alle 5 Sprachen, 320 px breit)

Eigenes Prüfskript (Chrome headless, frisch gebauter Web-Teil = Inhalt von vc7, nachgebautes Kauf-Plugin): **alle Prüfungen bestanden, keine JS-Fehler.**
- Rückfrage beim Wiederherstellen mit 1 und mit 2 vorhandenen Abos: richtige Einzahl/Mehrzahl, Dialog ganz sichtbar.
- Beschädigte Sicherung mit 1 bzw. 2 unvollständigen Einträgen: richtige Meldung, Bestand unverändert.
- „Käufe wiederherstellen“ ohne Kauf, Android und iPhone, in der Statuszeile und im Pro-Fenster: Meldung mit Mailadresse ganz lesbar, nichts ragt über 320 px hinaus.
- Pro-Fenster mit der längeren Meldung zusätzlich auf 320 × 568 (kleinstes iPhone-Maß): Fenster scrollt, alle Knöpfe erreichbar (fr, pt am längsten: 516/521 px hoch).
- Hilfe, Abschnitt „Kostenlos oder Pro?“ mit neuem Absatz: ganz lesbar.
- Bildschirmfotos über Übersichtsbögen angesehen.

Nebenbefund, nicht geändert (gehört nicht zu den drei Punkten): Im Pro-Fenster bricht bei 320 px auf Deutsch und Portugiesisch der Kaufknopf um („… – 4,99“ / „€“ in der zweiten Zeile). Er bleibt ganz sichtbar und lesbar; so war es schon in vc6.

## Paket vc7 – geprüft wie vc6

| Prüfung | Ergebnis |
|---|---|
| SHA-256 | `15daf687863287fad29d8ce705727ac6287c38f0654a8d00252a20f4f563030d` |
| versionCode / versionName | 7 / „2.1.0“, minSdk 24, targetSdk 36 (aapt2, Proto-Manifest) |
| Signatur | „JAR-Datei verifiziert“; Zertifikat CN=Abo-Warner Pro, SHA-256 `19:72:C2:4C:…:79:22:04:2B` = gleich vc6 und dem angenommenen 2.0.2 vc2 (Upload-Schlüssel) |
| Berechtigungen | gleich vc6: RECEIVE_BOOT_COMPLETED, WAKE_LOCK, POST_NOTIFICATIONS, BILLING, ACCESS_NETWORK_STATE, eigene DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION; kein INTERNET, keine Kamera |
| Web-Teil = src | index.js **byte-gleich** mit einem eigenen esbuild-Nachbau aus src/ (Stand c4abee3); index.html, style.css, app-icon.png, fonts byte-gleich mit src/; dazu nur cordova.js/cordova_plugins.js von Capacitor |
| Neue Texte drin | `daten.werdenErsetzt.eins` und `sicherung.beschaedigt.eins` je 5×, „en cualquier momento“/„a qualquer momento“, „Pro a disparu“; „siempre“/„sempre“ als PDF-Wert weg |
| Kauf-Test aus | Gebaut ohne AWP_KAUF_TEST; im Maschinencode `KaufPlugin.E` legt „kaufTest“ mit `const/4 v3, #int 0` ab |
| Test-Reste / alte Adressen | Fußzeile „AWP Test“ nur hinter `if ("")`; 0 Treffer für huebi176, fonts.googleapis/gstatic, wieticktkiwirklich, localhost |
| Kein Pro für alle | src/pro.js, src/pro-dialog.js, android/ (außer versionCode) und ios/ seit vc6 unverändert (git diff) |

Zum Bauen: `npm run sync`, dann `gradlew :app:bundleRelease`. Gradle meldet am Ende „BUILD FAILED“, aber nur, weil es den Problembericht `android/build/reports/problems/problems-report.html` nicht überschreiben darf. Die Datei stammt aus der alten Windows-Installation, ihre Rechte gehören einem nicht mehr vorhandenen Konto; ich habe sie nicht angefasst. Alle Build-Schritte bis `signReleaseBundle` und `bundleRelease` sind vorher fertig gelaufen (zweiter Lauf: alle UP-TO-DATE), das Paket ist vollständig und signiert (s. o.).
`npm run sync` hatte unter Windows in ios/App/CapApp-SPM/Package.swift die Pfade mit „\“ eingetragen (würde den iPhone-Build zerstören) – zurückgesetzt, nicht committet.

## Nicht geprüft

| Was | Grund |
|---|---|
| vc7 auf einem echten Android-Gerät (Kauf, Wiederherstellen, Meldungen) | Kein Gerät/Testkonto in dieser Runde; nur Browser mit nachgebautem Kauf-Plugin. |
| iPhone-Build 7 | Nicht gebaut (Auftrag: Codemagic nicht starten). Der Stand ist gepusht und enthält dieselben Texte. |
| PDF über den Bild-Weg (nur bei Namen mit Zeichen außerhalb der PDF-Schrift, z. B. Ł, Kyrillisch) | Nur der normale PDF-Weg angesehen; der Bild-Weg nutzt dieselben Spaltenbreiten und dieselbe Kürzungsregel, aber die Schrift des Geräts. |
| Sprachprüfung durch Muttersprachler (es/fr/pt) | Nur eigene Durchsicht. |
| Store-Texte, Store-Bilder | Nicht betroffen: die neuen Texte stehen nur in der App; kein Store-Text und kein Store-Bild zeigt sie. |
