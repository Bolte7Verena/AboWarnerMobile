# Bericht: Korrekturen aus Prüfbericht Runde 6

Datum: 22.12.2026 · Grundlage: PRUEFBERICHT-2.1.0-RUNDE6.md

## Ergebnis in Kürze

- Alle beauftragten Punkte sind behoben.
- **Tests:** 406 von 406 grün. Der Lauf war nach dem letzten Code-Commit 0610361; danach wurden nur noch Unterlagen geändert.
- **Neues vc6:** `builds/AboWarnerPro-2.1.0-release-vc6.aab`
  **SHA-256 73f0892f02613247a10b0a1340b308e730a74271d9dc6222c3ea192812b420c2**
- **Altes vc6** (SHA-256 ef7b9e3d…5fbb59): ist ersetzt und darf nicht hochgeladen werden. Es liegt als `builds/_alt/AboWarnerPro-2.1.0-release-vc6-ERSETZT-ef7b9e3d.aab`.
- Nichts wurde in die Stores geladen, und Codemagic wurde nicht gestartet. Es gab keinen Force-Push.

## Je Fund

| Fund | Behoben | Wo | Commit |
|---|---|---|---|
| F1 – 2 Tests rot | ja | `tests/pro-pruefung.test.js`, `tests/pro.test.js` erwarten jetzt Store 6, Kauf-Test 5 und iOS-Build 7 | 8391b65 |
| F2 – Preise bei Google | nein (macht Jens in der Play Console) | – | – |
| F3 – Facebook-Link | ja, live | Link entfernt auf allen drei Seiten, in allen Sprachen, auch aus den Datenschutztexten. In Schema.org (sameAs) stand Facebook nirgends. Instagram und TikTok bleiben. | awp e286e75, appvektor 2ac21f5, Buch 75c0cd3 |
| F4 – ES/PT-Bereichsname | ja, nur kostenlos-pro | ES «Proteger tus datos», PT “Proteger seus dados” (je 2×) | a25679b |
| F5 – FAQ Datensicherheit | ja, nur kostenlos-pro | 5 Sprachen. Neu: Die App prüft zum Freischalten auf dem Gerät den Kaufbeleg (iPhone) bzw. das Installationsdatum (Android); nichts davon wird an uns gesendet. | a25679b |
| Klein 1 – FR AppVektor/Doppelpunkt | ja, live | „Un produit d’AppVektor“ und „Notre livre (en allemand) :“ mit geschütztem Leerzeichen. Der Doppelpunkt steht jetzt im Sprachtext statt fest im Code. | e286e75 |
| Klein 2 – Titel Rechtsseiten | ja, live | Titel und Beschreibung von Impressum und Datenschutz folgen der gewählten Sprache. Live geprüft in 5 Sprachen. | e286e75 |
| Klein 3 – Jahreszahl 2026 | ja, live | Die Jahreszahl der Jahresübersicht ist entfernt. | e286e75 |
| Klein 4 – PT €-Format | ja, live | PT-Texte jetzt „€ 4,99“ wie die Beträge auf der Karte (auch in der Beschreibung für Suchmaschinen); in kostenlos-pro ebenso | e286e75, 653c793 |
| Klein 5 – Seguros/Seguro | ja, live | ES/PT: Kategorie auf der Karte und in der Jahresübersicht „Seguro“ wie in der App. In der Beispielleiste ES bleibt „Seguros“ (Aufzählung, Mehrzahl). | e286e75 |
| Klein 6 – EN Apostroph | ja | Webseite „that’s“ (live, e286e75), App „provider’s“ (0610361; der Test in `tests/i18n.test.js` ist angepasst) | e286e75, 0610361 |
| Klein 6 – appvektor britisch | ja, live | „colors“, „canceled“, „data center“ | 2ac21f5 |
| Klein 7 – DE Anführungszeichen §6 | ja | „Bearbeiten“, „Löschen“, „Sicherung erstellen“, „Daten sichern“ | 0610361 |
| Klein 8 – FR éditeur/fournisseur | ja | Im Abschnitt zum Kauf durchgehend „éditeur“ (3×) | 0610361 |
| Klein 9 – PT Konten | ja, nur kostenlos-pro | „Conta Apple ou Conta do Google“; dabei die Grammatik berichtigt („a mesma … usada“) | a25679b |
| Klein 10, 11 | nicht geändert (entschieden) | – | – |

**Abgleich der Knöpfe und Bereiche in kostenlos-pro mit den Sprachdateien der App (5 Sprachen):**
- Geprüft wurden alle Namen in Anführungszeichen: Jederzeit kündbar, Kündigung möglich bis, Gekündigt zum, Als PDF teilen, Per Einschreiben, Sicherung erstellen/wiederherstellen, Übersicht als PDF, Per Foto einlesen, Neues Abo, Nicht jetzt, Daten sichern und Käufe wiederherstellen.
- Abgewichen haben nur ES/PT „Daten sichern“; das ist behoben.
- Auf appvektor.com (kostenlos-pro) werden keine Knöpfe der App genannt.

**Datenschutz-Stand der Buchseite:** in 5 Sprachen auf Dezember 2026 gesetzt, weil sich der Text geändert hat.

## Was live ist

| Seite | Zweig / Commit | Cloudflare-Version |
|---|---|---|
| abo-warner-pro.com | datenschutz-2.1.0 / e286e75 | 6448a4b4-543e-443b-8d11-793b05e35b46 |
| appvektor.com | sprachen / 2ac21f5 | edb783e3-e87f-4aeb-84fd-82683779a0e3 |
| wieticktkiwirklich.com | main / 75c0cd3 | c1d99622-caa6-48e7-8c4e-9233a1321a89 |

**Live-Prüfung nach dem Veröffentlichen:**
- 3 Seiten × 16 Adressen × 2 Breiten (390 und 1280) = 96 Ansichten, in allen 5 Sprachen.
- Kein Überlauf, keine abgeschnittenen Texte, keine kaputten Bilder, keine Skript- oder Ladefehler.
- Alle Links geben 200 zurück: 25 + 37 + 21.
- „Facebook“ kommt auf keiner Seite mehr vor.
- Titel und Beschreibung der Rechtsseiten sind in allen 5 Sprachen richtig.
- PT 390 habe ich als Bild angesehen: Jahresübersicht ohne Jahreszahl, „Seguro“, „€“-Format.

**Zweige kostenlos-pro:** Die Live-Änderungen sind per Merge übernommen, ohne Force-Push; nicht veröffentlicht.
- abo-warner-pro: 653c793 (Merge) und a25679b. Beim Merge gab es Konflikte bei den PT-Preistexten. Gelöst habe ich sie mit den kostenlos-pro-Texten im Format „€ 4,99“.
- appvektor: bbb7f62 (Merge).
- Beide bauen fehlerfrei; die appvektor-Tests sind 12 von 12 grün.
- Die lokalen Ordner stehen wieder auf den Live-Zweigen, und `.output` bzw. `dist` sind mit dem Live-Stand neu gebaut.

## Bundle vc6 (neu gebaut)

- versionCode 6, versionName 2.1.0, minSdk 24, targetSdk 36.
- **Kauf-Test-Schalter aus.** Im Code steht `kaufTest` = 0. AWP_KAUF_TEST war nicht gesetzt, und im Bauprotokoll gibt es keine ACHTUNG-Zeile.
- **Signatur:** dasselbe Zertifikat wie vc5 (SHA-256 19:72:C2:4C:…:22:04:2B). jarsigner meldet „JAR-Datei verifiziert“.
- **Keine INTERNET-Berechtigung.** Das Manifest ist genau gleich wie beim alten vc6.
- **Web-Teil:** `index.js`, `index.html` und `style.css` im Bundle sind byte-gleich mit `www/`. Die neuen Texte sind drin: „provider’s address“, DE-Anführungszeichen, FR „l’éditeur reçoit“.
- **iOS:** unverändert Version 2.1.0, Build 7. `LETZTER_BEZAHLTER_IOS_BUILD = 5` ist unverändert.

## Unterlagen

- `store-assets/BERICHT-FIX-WEB-APP.md`: neue SHA-256 eingetragen, die alte als ersetzt markiert.
- `FUNKTIONSLISTE.md`: Einträge zu Runde 6 und der offene Punkt Google-Preise (F2) ergänzt.
- Die Prüfberichte Runde 5 und 6 sind eingecheckt.
- Alles ist zu GitHub gepusht. `store-screenshots/` bleibt wie bisher nicht eingecheckt.

## Nicht geprüft

- Das neue vc6 habe ich nicht auf einem Gerät installiert.
- Kein iOS-Build und kein Codemagic-Lauf; das war nicht erlaubt.
- Die Titel der Rechtsseiten wechseln erst im Browser nach dem Laden. Suchmaschinen, die kein JavaScript ausführen, sehen weiter den deutschen Titel. Die Rechtsseiten haben eine Adresse für alle Sprachen, das bleibt so.
- Die versteckten Sprachen JA/NO auf abo-warner-pro.com habe ich nicht angepasst; sie sind nicht erreichbar.
- Auf abo-warner-pro.com steht im englischen Datenschutztext noch „data centre“ (britisch). Das war nicht beauftragt und ist nicht geändert.
- Die Texte in ES/FR/PT hat kein Muttersprachler geprüft.
- Facebook habe ich nicht mit Anmeldung geprüft (nicht mehr nötig, der Link ist weg).
- Die Preise in der Play Console sind nicht geändert (F2, macht Jens).
