# Bericht Runde-9-Fix – Abo-Warner Pro 2.1.0 (Zweig update-2.1.0)

Stand 22.12.2026. Geändert wurden nur F1, G12 und G13 aus BERICHT-RUNDE9.md; G14 bleibt wie entschieden. Neues Google-Paket vc8 gebaut, nicht hochgeladen. Codemagic nicht gestartet, nichts eingereicht.

**Neues Paket:** `builds/AboWarnerPro-2.1.0-release-vc8.aab`
**SHA-256:** `3403e2ee69738c1609941f42fd05d919fd0d61bdb866ed9d034d9a40a5b79b75` (22.284.143 Bytes)
**Tests:** 416 von 416 bestanden (vorher 411, neu 5 in tests/runde9-texte.test.js).

---

## 1. F1 – Statuszeile ohne Pro bei mehr als 3 Einträgen

Stelle: src/pro-dialog.js `zeichneStatus()`. Bei 0 bis 3 Einträgen bleibt der bisherige Satz („3 von 3 Einträgen genutzt“). Bei mehr als 3 erscheint neu `pro.statusUeberGrenze` (immer Mehrzahl, weil es mindestens 4 sind):

| Sprache | Neuer Satz (Beispiel 5 Einträge) |
|---|---|
| de | Kostenlose Version: 5 Einträge gespeichert. Neue Einträge nur mit Pro. |
| en | Free version: 5 entries saved. Add more with Pro. |
| es | Versión gratuita: 5 entradas guardadas. Para añadir más, necesitas Pro. |
| fr | Version gratuite : 5 entrées enregistrées. Pour en ajouter d’autres, passez à Pro. (geschütztes Leerzeichen vor dem Doppelpunkt) |
| pt | Versão gratuita: 5 itens salvos. Para adicionar mais, use o Pro. |

**Andere Stellen mit der Grenze geprüft:** `{grenze}` kommt sonst nur in festen Sätzen ohne aktuelle Anzahl vor: im Pro-Fenster („In der kostenlosen Version kannst du bis zu 3 Abos oder Verträge eintragen …“) und in der Hilfe („Bis zu 3 Abos oder Verträge sind kostenlos …“). Beide stimmen auch bei mehr als 3 Einträgen. Keine Meldung nennt „x von 3“.

## 2. G12 – Karte am Zahltag

Stelle: src/app.js `erzeugeStatusPill()`. Bei 0 Tagen bis zur Zahlung steht neu `karte.zahlungHeute`; ab 1 Tag bleibt der bisherige Text mit Einzahl/Mehrzahl.

| Sprache | Neu (Frist 1 Woche) | vorher |
|---|---|---|
| de | Zahlung heute · Frist 1 Woche | 0 Tage bis Zahlung · Frist 1 Woche |
| en | Payment today · notice period 1 week | 0 days until payment · … |
| es | Pago hoy · plazo 1 semana | 0 días hasta el pago · … |
| fr | Paiement aujourd’hui · préavis 1 semaine | 0 jours avant le paiement · … |
| pt | Pagamento hoje · prazo 1 semana | 0 dias até o pagamento · … |

## 3. G13 – Wiederherstellen ohne vorhandene Abos

Stelle: src/app.js `stelleSicherungWiederHer()`. Ohne gespeicherte Abos lauten Überschrift und Knopf jetzt anders. Weil nichts verloren geht, ist der Knopf **nicht mehr rot** (Hauptfarbe statt Warnfarbe); das ist die nötige Anpassung, damit Knopf und Text zusammenpassen. Mit vorhandenen Abos bleibt alles wie bisher („Vorhandene Abos ersetzen?“, roter Knopf „Ersetzen“).

| Sprache | Überschrift | Text (Sicherung mit 4 Abos) | Knöpfe |
|---|---|---|---|
| de | Sicherung wiederherstellen? | Die Sicherung enthält 4 Abos. Zurzeit sind keine Abos gespeichert. | Abbrechen · **Wiederherstellen** |
| en | Restore backup? | The backup contains 4 subscriptions. No subscriptions are saved at the moment. | Cancel · **Restore** |
| es | ¿Restaurar la copia de seguridad? | La copia de seguridad contiene 4 suscripciones. En este momento no hay suscripciones guardadas. | Cancelar · **Restaurar** |
| fr | Restaurer la sauvegarde ? | La sauvegarde contient 4 abonnements. Aucun abonnement n’est enregistré pour le moment. | Annuler · **Restaurer** |
| pt | Restaurar o backup? | O backup contém 4 assinaturas. No momento não há assinaturas salvas. | Cancelar · **Restaurar** |

---

## Alle Zahlentexte durchgespielt (0, 1, 2, 3, 4, 12; 5 Sprachen)

Ein Skript lädt src/i18n.js und ruft jeden Text genau so auf wie die App. Ich habe die Ausgabe ganz gelesen (460 Zeilen). Geprüft wurden:
- Statuszeile
- Karte: Tage bis Zahlung, „läuft noch“
- Fristen in Tagen, Wochen und Monaten
- „Angaben übernommen“ (Foto)
- Meldungen der Abo-Datei: aus der Kopie wiederhergestellt, teilweise lesbar
- Rückfrage beim Wiederherstellen als ganzes Fenster (Überschrift, Text und Knöpfe), mit Bestand 0–12 und Sicherung 1–12
- Erfolgsmeldung
- „beschädigt: x von y“
- PDF-Untertitel, Summe und Seitenzahl
- Brief-Tipp mit 1 bis 3 fehlenden Angaben
- „Frist zu lang“

**Ergebnis:** Einzahl und Mehrzahl stimmen überall, es gibt keine offenen Platzhalter und keine Sätze, die nicht zusammenpassen. **Keine gleichartigen Fehler gefunden.** Die Fälle mit 0, die merkwürdig klängen („aus der Kopie wiederhergestellt: 0 Abos“, „Noch lesbar: 0 Abos“), sind nicht erreichbar: src/speicher.js meldet eine leere Kopie gar nicht (Zeile 137) und macht aus 0 lesbaren Abos die Meldung „verloren“ (Zeile 119). Mit 0 werden auch „werdenErsetzt“, „beschädigt“ und „Angaben übernommen“ nicht aufgerufen.

## Tests

- Neu: tests/runde9-texte.test.js (5 Tests):
  - Statuszeile 0–3 wie bisher, 4/5/12/40 mit dem neuen Satz ohne „3“, in 5 Sprachen
  - Quelltext-Prüfung pro-dialog.js
  - Karte am Zahltag in 5 Sprachen und Einzahl/Mehrzahl ab 1, dazu Quelltext-Prüfung app.js
  - Rückfrage ohne/mit vorhandenen Abos: Überschrift, Text, Knopf und Farbe in 5 Sprachen, dazu Quelltext-Prüfung
  - Neue Schlüssel in allen Sprachen vorhanden, ohne fremde Platzhalter
- Angepasst: tests/pro.test.js, Versionstest auf Store 8 / Kauf-Test 7 (iOS bleibt Build 7).
- `npm test`: **416 von 416 bestanden**, 0 fehlgeschlagen.
- Im Browser mit dem neuen Web-Teil (www, gleich dem index.js in vc8):
  - 52 von 52 Prüfungen kostenlos/Pro bestanden.
  - Sicherungsprüfungen: 28 von 29. Die eine Abweichung ist eine veraltete Erwartung in meinem Prüfskript aus Runde 9 („Aktuell sind keine Abos“). Die App zeigt richtig „Sicherung wiederherstellen? … Zurzeit sind keine Abos gespeichert. … Wiederherstellen“.

## Ansicht bei 320 px (5 Sprachen)

Chrome lief ohne Fenster bei 320 px Breite, kostenlos auf Android, der Kauf wurde nachgestellt. Ablauf in jeder Sprache:
1. Sicherung mit 5 Abos bei leerer Liste: Rückfrage „Sicherung wiederherstellen?“, Knopf nicht rot.
2. Übernehmen: Statuszeile „… 5 Einträge gespeichert …“.
3. Die Karte mit Zahlung heute zeigt „Zahlung heute · Frist 1 Woche“.
4. Gegenprobe mit 5 vorhandenen Abos und einer Sicherung mit 1 Abo: „Vorhandene Abos ersetzen?“ mit rotem Knopf.
5. Gegenprobe mit 3 Einträgen: „3 von 3 Einträgen genutzt“.

**45 von 45 Prüfungen OK** (9 je Sprache; Lauf am Ende noch einmal wiederholt, wieder 45 von 45): Nichts ragt über 320 px hinaus, und es gab keine JS-Fehler. Ich habe alle 20 Bilder angesehen; Texte und Knöpfe sind ganz sichtbar, und die Überschriften brechen sauber um. Bilder: C:\Users\Jens\AppData\Local\Temp\claude\s\305318440363\scratchpad\r9fix-sicht\ (bogen-g13.bogen.png, bogen-f1g12.bogen.png).

---

## Paket vc8 – geprüft wie vc7

| Prüfung | Ergebnis |
|---|---|
| Bau | `npm run sync`, danach `gradlew :app:clean :app:bundleRelease --no-problems-report` → **BUILD SUCCESSFUL**. Diesmal gab es kein „BUILD FAILED“: Der Problembericht wurde nicht geschrieben, die gesperrte Datei unter android/build/reports bleibt unangetastet. AWP_KAUF_TEST und AWP_TEST_STAND waren nicht gesetzt |
| Package.swift | `npm run sync` hatte wieder „\\“ eingetragen → mit `git checkout` zurückgesetzt, nicht festgeschrieben. GitHub-Stand mit „/“ |
| Archiv ganz getestet | 472 von 472 Einträgen CRC und Größe in Ordnung, Archivende = Dateiende |
| bundletool 1.18.1 validate | ohne Fehler, Ausgabe Zeile für Zeile gleich wie bei vc7 |
| versionCode / versionName | 8 / „2.1.0“; minSdk 24, targetSdk 36; das Manifest unterscheidet sich von vc7 **nur** in versionCode 7 → 8 |
| Unterschied zu vc7 | gleiche 472 Dateinamen. Byte-verschieden sind **nur** base/assets/public/index.js, base/manifest/AndroidManifest.xml (versionCode) und die Signaturdateien META-INF/MANIFEST.MF, ABOWARNE.SF, ABOWARNE.RSA. Maschinencode (dex), Ressourcen, Bibliotheken und Sprachdaten sind byte-gleich mit vc7 |
| Inhalt index.js | byte-gleich mit www/index.js aus src (Stand 326ee2c). Der Unterschied zu vc7 besteht genau aus den 20 neuen Texten (4 Schlüssel × 5 Sprachen) und den drei Codestellen F1/G12/G13 |
| Upload-Schlüssel | Zertifikat CN=Abo-Warner Pro, SHA-256 19:72:C2:4C:…:79:22:04:2B, gleich wie vc7 und das live laufende 2.0.2; jarsigner -strict gibt genau dasselbe aus wie bei vc7 |
| Berechtigungen | unverändert: RECEIVE_BOOT_COMPLETED, WAKE_LOCK, POST_NOTIFICATIONS, BILLING, ACCESS_NETWORK_STATE, eigene DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION; kein INTERNET |
| Kauf-Test aus | dex byte-gleich mit vc7 (dort `KAUF_TEST` fest 0 nachgewiesen); versionName ohne „-kauftest“ |
| Test-Reste / Adressen | Test-Fußzeile nur hinter `if ("")`; einzige Mailadresse kontakt@appvektor.com |

vc6 und vc7 liegen weiter in builds/ und sind in FUNKTIONSLISTE.md als ersetzt markiert.

## Hinweise

- Ein Kauf-Test-Build bekäme jetzt versionCode 7 (Regel: Store minus 1). vc7 wurde nie hochgeladen, daher gibt es keinen Konflikt in der Play Console. Nur zur Kenntnis.
- iPhone-Build 7 ist noch nicht gebaut. Nach dem Push nimmt Codemagic diesen Stand (die Texte stecken im selben index.js).

## Nicht geprüft

| Was | Grund |
|---|---|
| Echte Geräte (Android, iPhone), echter Kauf/Wiederherstellen | Keine Geräte hier; nur der Browser mit nachgestelltem Kauf-Plugin. Der Test auf einem echten iPhone vor dem Einreichen steht weiter aus |
| iPhone-Build 7 (IPA) | Codemagic nicht gestartet (Auftrag) |
| Google Play Console | Kein Zugang von hier; vc8 nicht hochgeladen |
| Statuszeile „über 3“ auf echtem Gerät nach Google-Neuinstallation ohne Sicherung | Nur im Browser nachgestellt |
| Sprachgefühl von Muttersprachlern für die neuen Sätze | Nicht verfügbar |
| PDF | Nicht geändert, daher nicht neu gerendert |
