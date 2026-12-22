# Bericht Apple-Store-Bilder 2.1.0 (22.12.2026)

**Ergebnis: 75 Bilder in App Store Connect, Version 2.1.0 (iOS) ersetzt. Nichts eingereicht.** Die Version steht weiter auf PREPARE_FOR_SUBMISSION. Codemagic wurde nicht gestartet. Texte, Build-Auswahl, Preise, In-App-Kauf, TestFlight und die Versionen 2.0.1 bis 2.0.3 wurden nicht angefasst. Das Skript ruft nur Screenshot-Sätze der Version 2.1.0 auf.

**1. Vorher gelesen**
- App 6824655836, Version 2.1.0 iOS: appStoreState und appVersionState PREPARE_FOR_SUBMISSION.
- Sprachen de-DE, en-US, es-ES, fr-FR, pt-BR, je APP_IPHONE_67 (8 Bilder) und APP_IPAD_PRO_3GEN_129 (7 Bilder); alle alten Bilder COMPLETE.
- Keine Abweichung.
- Zustand gesichert in `store-assets/apple-zustand/vorher-2.1.0.json`: IDs, Dateinamen, Reihenfolge, MD5-Prüfsummen (Apple speichert MD5 als sourceFileChecksum).
- Keines der 75 alten Bilder war byte-gleich mit einer neuen Datei.

**2. Dateien** aus `store-screenshots/2.1.0/apple/<sprache>/iphone-6.9_1320x2868` und `ipad-13_2064x2752`:
- 75 Dateien, alle PNG.
- Maße: iPhone 1320×2868, iPad 2064×2752.
- Farbtyp RGB ohne Alpha, kein tRNS-Block.

**3. Hochladen**
- Je Satz: alte Bilder löschen (ein Satz fasst höchstens 10 Bilder), neue anlegen, hochladen, mit MD5 bestätigen, auf COMPLETE warten, Reihenfolge nach Nummer setzen, zurücklesen.
- Test mit de-DE iPad: sauber, 7 Bilder COMPLETE, Reihenfolge und MD5 richtig.
- Danach die übrigen 9 Sätze, ebenfalls sauber.
- Es gab keine Wiederholung und keinen Fehler.

**4. Zum Schluss zurückgelesen**
- Alle 10 Sätze: 75 Bilder COMPLETE, 8 je iPhone-Satz und 7 je iPad-Satz.
- Dateinamen, Reihenfolge und MD5 gleich den Dateien.
- Keine anderen Gerätesätze; keines der alten Bilder (IDs aus dem Zustand von vorher) ist noch da.
- Version weiter PREPARE_FOR_SUBMISSION.
- Zustand nachher: `store-assets/apple-zustand/nachher-2.1.0.json`.

**Skript:** `tools/apple-store-bilder.mjs` mit den Modi `lesen`, `dateien`, `satz <sprache> <iphone|ipad>` und `pruefen`.
- Bei Netzfehler oder 5xx wiederholt es höchstens zweimal.
- Kommt ein Bild nicht auf COMPLETE, löscht es den Eintrag und lädt höchstens zweimal neu; danach stoppt es mit Angabe des Satzes.
- Der Schlüssel kommt nur über Umgebungsvariablen und steht nicht im Repo.

**Nicht geprüft**
- Die Ansicht in App Store Connect im Browser (Vorschau der Bilder): kein Zugang von hier. Die Bilder habe ich nicht erneut angesehen; es sind die Dateien aus store-screenshots/2.1.0/apple.
- Ob Apple die Bilder bei der späteren Prüfung beanstandet.
