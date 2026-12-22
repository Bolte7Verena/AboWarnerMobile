# Prüfbericht Abo-Warner Pro 2.1.0 – Runde 6 (unabhängige Prüfung)

Datum: 22.12.2026 · Prüferin: Lilly (neue Sitzung, die Änderungen stammen nicht von mir)
Grundlage: Zweig `update-2.1.0` (Stand eb9baf0), `builds\AboWarnerPro-2.1.0-release-vc6.aab`, Webprojekte lokal, Live-Seiten.
Für diese Prüfung wurde nichts geändert, gebaut, veröffentlicht oder hochgeladen. Die einzige neue Datei ist dieser Bericht. Er ist nicht committet.

---

## Ergebnis in Kürze

- **3 echte Funde für Live und Build:**
  - 2 Tests sind rot.
  - Die Preise bei Google Play in Spanien und Frankreich passen nicht zur Webseite.
  - Der Facebook-Link ist für Besucher ohne Anmeldung tot.
- **2 Funde im neuen Zweig `kostenlos-pro`:**
  - Falsche Bereichsnamen in ES/PT.
  - Eine zu knappe Aussage zum Datenschutz.
- Dazu kleine Schönheitsfehler (Tippfehler, Formate, Hinweise).
- **Diese Punkte sind in Ordnung:**
  - Das Android-Bundle vc6: Nummer, Signatur, Berechtigungen, Kauf-Test aus, neue Texte, SHA-256.
  - Die iOS-Nummern.
  - Der Diff seit cb1d15b.
  - Die App-Texte in 5 Sprachen: keine Marken, keine falschen Aussagen.
  - Der Stand bei GitHub. Es sind keine Zugangsdaten eingecheckt.

---

## Funde (nach Wichtigkeit)

### F1 – 2 Tests sind rot (der Bericht sagt „406 von 406 grün“)
- **Stelle:**
  - `tests/pro-pruefung.test.js:213` („F2 Codemagic … fest 2.1.0 / Build 6“). Der Test erwartet `ERWARTET_BUILD="6"` zweimal.
  - `tests/pro.test.js:415` („Projektdateien … versionCode Store 5 / Kauf-Test 4, iOS-Build 6“). Der Test erwartet `def storeVersionCode = 5` und `CURRENT_PROJECT_VERSION = 6` zweimal.
- **Was ist falsch:**
  - `npm test` ergibt jetzt: 406 Tests, 404 grün, **2 rot**.
  - Die Commits 4804d6a (versionCode 6) und 364f8fb (Build 7) haben die Projektdateien geändert, aber die Tests nicht.
  - „406 von 406 grün“ in BERICHT-FIX-WEB-APP.md und FUNKTIONSLISTE.md stimmt nur für den Stand **vor** diesen beiden Commits.
- **Folge:**
  - Der Bericht sagt etwas Falsches über den aktuellen Stand.
  - Die Tests schützen die Versionsnummern gerade nicht mehr: jede spätere Änderung fällt im roten Rauschen nicht auf.
  - Der Bau ist nicht betroffen. Codemagic führt `npm test` nicht aus, und das Bundle selbst ist richtig (siehe Geprüft D).
- **Behebung:**
  - Die beiden Tests auf Store 6, Kauf-Test 5 und iOS-Build 7 anpassen.
  - Danach `npm test` laufen lassen und die Zahl im Bericht und in der FUNKTIONSLISTE nach dem letzten Commit eintragen.

### F2 – Preise bei Google Play passen in ES/FR nicht zur Webseite, und die Stores weichen voneinander ab
- **Stelle:**
  - Die öffentlichen Store-Seiten, heute abgerufen.
  - abo-warner-pro.com/es und /fr (live) sowie Zweig `kostenlos-pro` („Pro … 4,99 €“).
- **Was ist falsch:**

  | Land | Google Play | App Store |
  |---|---|---|
  | Deutschland | 4,99 € | 4,99 € |
  | Spanien | **5,99 €** | 4,99 € |
  | Frankreich | **5,99 €** | 4,99 € |
  | USA | $5.49 | $3.99 |
  | Brasilien | R$ 27,99 | R$ 24,90 |

  - Die spanische und die französische Webseite nennen 4,99 €. Wer in Spanien oder Frankreich mit Android kauft, sieht bei Google 5,99 €.
- **Folge:**
  - Ein Kunde zahlt mehr, als die Webseite sagt.
  - Das kann zu Beschwerden oder schlechten Bewertungen führen, und im schlimmsten Fall ist es eine irreführende Preisangabe.
  - Jens hat entschieden, dass „4,99 € auf der Webseite bis zur Umstellung richtig“ ist. Das deckt die Webseite. Abweichende Store-Preise deckt es nicht.
- **Behebung:**
  - In der Play Console beim Produkt `pro_unbegrenzt` die Länderpreise prüfen. Das passt zum offenen Punkt „Google: Preise zurückstellen“ in der FUNKTIONSLISTE.
  - ES und FR auf 4,99 € setzen, oder die Webseite ohne festen Preis formulieren.
  - Die Preise für USA und Brasilien zwischen den Stores angleichen, falls gleiche Preise gewünscht sind.
  - Hinweis: Die Preise bei Google Play hängen auch von Land und Konto des Abrufs ab. Ich habe sie ohne Anmeldung abgerufen.

### F3 – Facebook-Link ist ohne Anmeldung tot (alle drei Webseiten)
- **Stelle:** Fußzeile von abo-warner-pro.com, appvektor.com und wieticktkiwirklich.com, in allen Sprachen. Ziel ist `https://www.facebook.com/share/17zmj4nhjk/`.
- **Was ist falsch:**
  - Ohne Anmeldung zeigt Facebook „Dieser Inhalt ist momentan nicht verfügbar“.
  - Die Linkprüfung liefert HTTP 400.
  - Instagram und TikTok funktionieren (200).
- **Folge:** Besucher landen auf einer Fehlerseite. Das wirkt unfertig.
- **Behebung:**
  - Statt des Teilen-Links die feste, öffentliche Adresse der Seite oder des Profils eintragen (`facebook.com/<name>` oder `profile.php?id=…`).
  - Den Link in einem privaten Browserfenster ohne Anmeldung testen.
  - Falls das Profil nicht öffentlich ist: den Link entfernen. Den Satz in den Datenschutztexten über die Links zu Facebook dann ebenfalls anpassen.

### F4 – Zweig `kostenlos-pro` (abo-warner-pro): falscher Bereichsname in ES und PT
- **Stelle:** `G:\minimalist-landing-gen-main`, Zweig `kostenlos-pro`, `src/lib/i18n/resources.ts`. Es geht um je zwei FAQ-Antworten pro Sprache:
  - ES um Zeile 1222/1226: „Ya compré…“ und „¿Cómo tengo Pro…“.
  - PT um Zeile 1714/1718: die gleichen beiden Fragen.
- **Was ist falsch:**
  - ES: Die Webseite schreibt «Guarda tus datos». In der App heißt der Bereich «Proteger tus datos».
  - PT: Die Webseite schreibt “Faça backup dos seus dados”. In der App heißt er “Proteger seus dados”.
- **Folge:** Wer „Käufe wiederherstellen“ sucht, findet den genannten Bereich in der App nicht.
- **Behebung:** In beiden Sprachen genau die Bezeichnung aus der App verwenden (`src/i18n/es.js` und `pt.js`).

### F5 – Zweig `kostenlos-pro`: FAQ „Sind meine Daten sicher?“ sagt zu wenig
- **Stelle:** gleiche Datei, FAQ-Antwort zur Datensicherheit in allen 5 Sprachen (DE Zeile 167, EN 458, ES 1202, PT 1694, FR entsprechend).
- **Was ist falsch:**
  - Dort steht sinngemäß, die App „erfährt nur, ob Pro freigeschaltet ist“.
  - Tatsächlich liest die App laut `pro.js` mehr: auf dem iPhone den Apple-Beleg (Kaufdatum, ursprüngliche Build-Nummer, Umgebung), auf Android das Installationsdatum.
  - Die Datenschutzerklärung der App und die der Webseite beschreiben das richtig. Die FAQ widerspricht ihnen.
- **Folge:** Es entsteht ein Widerspruch zwischen FAQ und Datenschutzerklärung. Ein genauer Leser oder ein Prüfer könnte das als falsche Aussage werten.
- **Behebung:**
  - Die Aussage anpassen, z. B.: „Zum Freischalten prüft die App auf dem Gerät den Kaufbeleg bzw. das Installationsdatum. Nichts davon wird an uns gesendet.“
  - Das in allen 5 Sprachen ändern.

---

## Kleine Punkte (Schönheitsfehler, Hinweise)

1. **FR, abo-warner-pro.com live:**
   - Die Fußzeile sagt „Un produit de AppVektor“. Richtig wäre „Un produit d’AppVektor“; die App schreibt es bereits richtig.
   - „Notre livre (en allemand): …“: Vor dem Doppelpunkt fehlt das Leerzeichen, das im Französischen üblich ist.
2. **abo-warner-pro.com:** Impressum und Datenschutz haben in allen Sprachen einen deutschen Seitentitel und eine deutsche Beschreibung (Browser-Reiter, Suchergebnis). Den Inhalt zeigt die Seite in der gewählten Sprache.
3. **Jahresübersicht „2026“:** Die Jahreszahl ist fest eingetragen (`index.tsx` um Zeile 302, live und in `kostenlos-pro`). Ab 01.01.2027 wirkt das veraltet. Behebung: Jahr weglassen oder automatisch setzen.
4. **PT, abo-warner-pro.com:** Auf der Karte steht „€ 95,88“, im Text „4,99 €“. Das Format sollte einheitlich sein.
5. **ES/PT, abo-warner-pro.com:** Die Kategorie auf der Beispielkarte heißt „Seguros“, in der App „Seguro“.
6. **EN:**
   - Die Webseite hat „that's“ und die App-Datenschutzerklärung „provider's“, beide mit geradem Apostroph. Sonst wird überall ’ verwendet.
   - appvektor.com schreibt britisch „colours“, die App amerikanisch.
7. **App, DE Datenschutz §6:** Bei „Bearbeiten" und „Löschen" sind die schließenden Anführungszeichen gerade ("). Das war schon vor diesem Update so.
8. **App, FR Datenschutz:** In §2 heißt es „éditeur“, im Abschnitt zum Kauf „fournisseur“ für dieselbe Stelle. Einheitlich wäre besser.
9. **Zweig `kostenlos-pro`, PT:** Die Webseite schreibt „ID Apple / conta Google“, die App „Conta Apple / Conta do Google“.
10. **EN „Free trial“:** Der Schalter in der App heißt „Free trial“, die vorbereiteten Store-Texte 2.1.0 sagen „Trial periods“. Der Store zeigt noch den alten 2.0.3-Text („Free trials“). Nur ein Hinweis, kein Fehler.
11. **wieticktkiwirklich.com:**
    - Die Seite nennt „Apple und Google“ (Einreichung der App) sowie Instagram, TikTok und Facebook als Links.
    - Das sind echte Marken, aber als Tatsache bzw. Link, nicht als Musterdaten. Nur zur Kenntnis wegen der Regel „Keine echten Marken“; Jens entscheidet.
    - Das Alter „58“ steht fest im Text und muss beim nächsten Geburtstag angepasst werden.

---

## Geprüft

### A) Live-Seiten
- **abo-warner-pro.com:**
  - 16 Seiten in je 390 px und 1280 px: 5 Startseiten, Wurzel, Impressum und Datenschutz in 5 Sprachen (umgeschaltet über die gespeicherte Sprache).
  - Kein Überlauf, keine abgeschnittenen Texte, keine kaputten Bilder, keine Skript- oder Ladefehler.
  - DE 390 px habe ich als Bild Abschnitt für Abschnitt angesehen.
  - Die Rechnung habe ich in allen Sprachen nachgerechnet: 17,99 + 19,99 + 8,00 + 49,90 = 95,88 €/Monat. Pro Jahr: 215,88 + 239,88 + 96,00 + 598,80 = 1.150,56 €. ✓
  - Den DE-Datenschutztext habe ich ganz gelesen. Er stimmt mit dem Code der App überein. Die Rechtsseiten haben in allen Sprachen den gleichen Aufbau.
- **appvektor.com:**
  - 16 Seiten × 2 Breiten ohne Fehler.
  - Die Texte DE und EN habe ich gelesen.
  - Das Produktbild habe ich angesehen: keine Marken. Die Fristen im Bild (35 / 140 / 169 Tage ab 22.12.2026) habe ich nachgerechnet. ✓
- **wieticktkiwirklich.com:**
  - 16 Seiten × 2 Breiten (32 Ansichten) ohne Überlauf und ohne Fehler.
  - DE 390 px habe ich als ganzes Bild angesehen. Die Texte DE und EN der Startseite sowie DE Impressum und Datenschutz habe ich ganz gelesen.
  - Die Schrift Literata kommt von der eigenen Seite. Es werden keine Fremd-Server geladen (bei DE nachgesehen).
- **Links:** Alle Links auf allen drei Seiten geben 200 zurück, außer Facebook (F3). Geprüft habe ich auch App Store, Google Play, Instagram und TikTok sowie die Bilder.
- **Anschrift:** Überall steht die c/o-Anschrift (Flexdienst, Kaiserslautern). Eine private Anschrift habe ich nicht gefunden.
- **Reste aus dem Baukasten:** keine gefunden.
- **Store-Seiten:**
  - Google Play: de, en, es, fr, pt. App Store: de, us, es, fr, br.
  - Keine Marken.
  - Bei Google steht „Keine Daten erhoben“, bei Apple „Keine Daten erfasst“.
  - iOS zeigt live noch 2.0.3. Das ist richtig, weil 2.1.0 noch nicht freigegeben ist.
  - Preise siehe F2.
- **Neue Vorschaubilder:** `abo-warner-pro-de-pc-1280.png` und `appvektor-produktkarte-de-pc-1280.png` angesehen. Keine Marken.

### B) Zweig `kostenlos-pro`
- Beide Webprojekte sind sauber und auf dem Stand von GitHub: abo-warner-pro c95dae4, appvektor 939cefb.
- Den ganzen Diff zum Live-Zweig habe ich gelesen.
- **Altes Preismodell:** In keinem sichtbaren Text mehr. `PRICE_BY_LOCALE` gibt es noch im Code, es wird aber nicht angezeigt. Der Preis in den Schema.org-Daten ist 0. Das og-Bild ist das Logo ohne Text.
- **Aussagen gegen `pro.js` geprüft:**
  - 3 Einträge frei: `GRATIS_GRENZE = 3`. ✓
  - Bestandskäufer iPhone: ursprünglicher Build ≤ 5. ✓
  - Bestandskäufer Android: Installation vor dem Stichtag 11.01.2027. ✓
  - Neues Handy: „Käufe wiederherstellen“ prüft Beleg und Datum neu. ✓
  - Kein Internet nötig: keine INTERNET-Berechtigung. ✓
  - Abweichungen: F4 und F5.
- appvektor `kostenlos-pro` DE habe ich ganz gelesen; die Aussagen passen. „Systemschriften“ stimmt.

### C) App, Zweig `update-2.1.0`
- **Diff cb1d15b..eb9baf0 (11 Commits) ganz gelesen.** Geändert wurden nur die im Bericht genannten Punkte:
  - Versionsnummern (Android 6, iOS 7, Codemagic).
  - Demo-Daten mit neutralen Namen.
  - Platzhalter in 5 Sprachen.
  - Datenschutz §2 und der Abschnitt zum Kauf.
  - Ein Kommentar in den UI-Tests.
  - Unterlagen, das Werkzeug `webseite-appbild.mjs` und 4 Vorschaubilder.
  - `pro.js` und `KaufPlugin.swift` sind unverändert.
- **Texte gelesen:**
  - Alle 5 Sprachdateien vollständig.
  - `briefe.js` (Kündigungsschreiben), `hilfe.js`.
  - InfoPlist.strings in 5 Sprachen und Android `strings.xml`.
- **Sprachdateien maschinell verglichen:** Alle 5 haben dieselben Schlüssel und Platzhalter.
- **Markensuche** in `src` außerhalb der Markenlisten der Foto-Erkennung: 0 Treffer.
- **Datenschutztext gegen den Code geprüft:**
  - Abos liegen als Datei im App-Speicher, der Absender im lokalen Speicher.
  - Der gespeicherte Pro-Stand ist `bestand`, `grund`, `kauf`, `angelegtAm`.
- **Demo-Daten:** 4 Einträge bei einer Grenze von 3 sind in Ordnung. Die Grenze gilt nur beim Anlegen in der Oberfläche. Die Kategorie „Musik“ gibt es.

### D) Bundle und iOS
- **SHA-256** von `AboWarnerPro-2.1.0-release-vc6.aab` = `ef7b9e3df932545262b5ebf3cd26ebf75b0304134f09dd13701ed3dd1e5fbb59`. Das stimmt mit dem Bericht überein. ✓
- **Manifest:**
  - versionCode 6, versionName 2.1.0, minSdk 24, targetSdk 36.
  - **Keine INTERNET-Berechtigung.**
  - Der einzige Unterschied zu vc5 ist der versionCode. ✓
- **Signatur:** Das Zertifikat (SHA-256 `19:72:C2:…:22:04:2B`) ist dasselbe wie bei vc5 und 2.0.2. jarsigner meldet „verifiziert“. ✓
- **Kauf-Test-Schalter:** Im Code (dex) steht `kaufTest` = 0 bei vc6 und 1 bei Kauf-Test vc4. ✓
- **Web-Teil im Bundle:**
  - `index.js`, `index.html` und `style.css` sind byteweise gleich mit `www/`, und `www` ist aktuell.
  - Die neuen Texte (5 Sprachen), die neuen Demo-Daten und der Stichtag sind enthalten. ✓
- **iOS:**
  - `project.pbxproj`: MARKETING_VERSION 2.1.0 und CURRENT_PROJECT_VERSION 7, jeweils zweimal.
  - Info.plist nutzt die Variablen.
  - `codemagic.yaml`: ERWARTET_BUILD "7" zweimal.
  - `package.json`: 2.1.0.
  - `pro.js`: `LETZTER_BEZAHLTER_IOS_BUILD = 5` ist unverändert. ✓

### E) Tests und GitHub
- **`npm test`:** 406 Tests, 404 grün, 2 rot (F1).
- **GitHub:** Nach dem Abruf ist `update-2.1.0` = origin (eb9baf0) und `master` = origin (4dbe95e). Nicht eingecheckt sind nur `PRUEFBERICHT-2.1.0-RUNDE5.md`, `store-screenshots/` und jetzt dieser Bericht.
- **Zugangsdaten:** Keine eingecheckt. Ich habe alle Dateien im Repo und den Diff durchsucht. Gefunden habe ich nur die leere Vorlage im Fastfile. Die Schlüssel-ID in den Unterlagen ist eine Kennung, kein Geheimnis.

---

## Nicht geprüft

- **Geräte und Builds:**
  - Ich habe die App nicht auf einem Gerät installiert und nicht bedient.
  - Kein iOS-Build und kein Mac. Das iOS-Ergebnis stützt sich nur auf die Projektdateien.
- **Bilder der Webseiten:** Nicht jede Ansicht habe ich mit eigenen Augen als Bild angesehen. Alle 96 Ansichten wurden automatisch geprüft (Überlauf, Abschneiden, Bilder, Fehler). Angesehen habe ich Stichproben: DE 390 px von abo-warner-pro.com und von der Buchseite, das appvektor-Produktbild und die Vorschaubilder.
- **FAQ-Antworten live:** Diese habe ich aus dem Quelltext gelesen und nicht im Browser aufgeklappt.
- **Store-Seiten:** Nur in 1280 px und als Text, ohne Anmeldung. Die Screenshots im Store habe ich nicht einzeln angesehen.
- **Preise der In-App-Käufe pro Land:** Diese sind öffentlich nicht sichtbar.
- **Konsolen:** Play Console und App Store Connect habe ich nicht geöffnet.
- **Facebook mit Anmeldung:** Nicht geprüft.
- **Muttersprachler:** Keine Prüfung der Texte in ES/FR/PT durch Muttersprachler. Ich habe sie selbst gelesen.
- **Rechtliches:** Keine rechtliche Prüfung von Impressum und Datenschutz.
- **FUNKTIONSLISTE.md:** Ich habe sie nicht aktualisiert, weil für diese Prüfung „nichts ändern“ galt. Wer F1 behebt, sollte dort die Testzahl richtigstellen.
