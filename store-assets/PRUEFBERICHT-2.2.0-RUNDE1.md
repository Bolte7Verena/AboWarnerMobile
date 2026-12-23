# Prüfbericht Abo-Warner Pro 2.2.0, Runde 1

Stand 23.12.2026 · Prüferin: Lilly · Zweig `update-2.2.0` (bdd3151), Webseite `datenschutz-2.2.0` (1864aca) und `kostenlos-pro` (1709d0d)

## Ergebnis

- **26 Funde.**
  - Darstellung bei großer Schrift: 7 (1–7).
  - Verhalten: 3 (8–10).
  - Hilfe und Prüfwerkzeuge: 2 (11–12).
  - Texte in App und Datenschutz: 9 (13–21).
  - Store-Texte: 1 (22).
  - Webseite: 2 (23–24).
  - Hinweise vor dem Bauen: 2 (25–26).
- **Darf 2.2.0 gebaut werden? Nein.** Zuerst müssen behoben werden:
  - Fund 1: Die Kopfzeile ist bei großer Schrift neu kaputt. Das hat erst 2.2.0 verursacht.
  - Fund 8: „Per E-Mail sichern“ meldet bei 0 Einträgen eine Sicherung, die sich nicht wiederherstellen lässt.
  - Funde 13–21: sichtbare Sprachfehler.
  - Fund 22: Die französischen Schlüsselwörter sind zu lang.
- Kein Fund betrifft Absturz, Datenverlust, Kauf oder Stichtag.
  - Das Update von 2.1.0 verliert nichts.
  - Pro bleibt erhalten.
  - Sicherungen gehen in beide Richtungen.
  - Kauf und „Käufe wiederherstellen“ sind gegenüber 2.1.0 unverändert.

Nichts am Code, an Texten oder Webseiten geändert. Nichts gebaut, hochgeladen, gemergt oder veröffentlicht. Meine Hilfsskripte lagen nur außerhalb der Projekte und sind gelöscht.

---

## Funde

### Darstellung (große Schrift 200 %)

**1. Kopfzeile: Logo liegt über dem Sprach-Knopf, App-Name verschwindet (neu in 2.2.0)**
- Ort: `src/style.css` 711–721 (Hilfe-Knopf mit Wort, `.brand { min-width: 0 }`, `.brand-name` mit `ellipsis`), `.header-inner` 131–145 (feste Höhe `4rem`).
- Ist:
  - Bei 320 px und 200 % ist „Abo-Warner Pro“ ganz weg, und das Logo überdeckt die Weltkugel (alle 5 Sprachen).
  - Bei 360 px ist der Name ebenfalls weg.
  - In 2.1.0 stand der Name dort noch umbrochen und lesbar (Vergleichsbild).
  - Laut Bericht Auftrag 1 wird der Name nur „gekürzt“.
- Soll: Logo, Name, Sprache und Hilfe sind sichtbar und überdecken sich nicht.
- Lösung:
  - `.header-inner { height: auto; min-height: calc(4rem + env(safe-area-inset-top)); flex-wrap: wrap; row-gap: 0.25rem; padding-bottom: 0.25rem; }`
  - `.brand-name { white-space: normal; }` statt `nowrap`/`ellipsis`.
  - Damit rutschen Sprache und Hilfe bei großer Schrift in eine zweite Zeile. Bei normaler Schrift bleibt alles einzeilig wie jetzt.

**2. Kacheln oben (Aktive Abos, Kosten/Monat, Kosten/Jahr, Fristen): Beschriftung zerfällt in Buchstaben, Beträge abgeschnitten (schon in 2.1.0)**
- Ort: `src/style.css` 350–366 (`.stats-grid` fest 2 Spalten, `.stat-label`, `.stat-betrag { white-space: nowrap }`) und 701–705 (Ausnahme nur bis 345 px).
- Ist:
  - Bei 360 und 390 px und 200 % steht „KO/ST/EN/ /M/ON/AT“ untereinander.
  - Als Betrag steht nur „5.“ bzw. „6.“ da.
  - Der Betrag ragt über den Bildschirmrand: bei 360 px bis 402 px (alle 5 Sprachen, Start, Hilfe, Bearbeiten).
  - Bei 320 px greift die Ausnahme; dort passt es.
- Soll: Beschriftung und Betrag vollständig lesbar.
- Lösung: `.stats-grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr)); }`. Bei großer Schrift wird es so eine Spalte, bei normaler bleibt es bei 2 (ab 640 px die bestehende Regel mit 4 Spalten).

**3. Seitentitel bricht mitten im Wort (schon in 2.1.0)**
- Ort: `src/style.css` 166–172 (`.page-title`: `clamp(1.75rem, …)` und `overflow-wrap: break-word`).
- Ist: Bei 320 px und 200 % steht „ABO-ÜBERSIC / HT“, „SUBSCRI / PTION / OVERVIE / W“, „ASSINATU / RAS“.
- Soll: Trennung an Silbengrenzen oder kleinerer Titel.
- Lösung:
  - `font-size: min(clamp(1.75rem, 8.5vw, 2.75rem), 10vw); hyphens: auto;`
  - Der Titel wächst dann nicht über die Bildschirmbreite hinaus. `lang` steht schon am `<html>`.

**4. Bearbeiten-Formular in der Karte: Schalter-Text in Silben, Datum und Turnus abgeschnitten**
- Ort:
  - `src/style.css` 301 (`.schalter`, Text ohne `min-width:0`/`flex:1`), 229–231 (`.date-input` mit festem `padding-right: 2.25rem`).
  - Das Formular in der Karte (`app.js` ab 300, „abo-edit-form“).
- Ist:
  - Bei 320 px und 200 % steht „Pro/bea/bo / Test/zeitr/aum“, „Peri/odo/de/pru/eba“.
  - Die Datumsfelder zeigen „12.01.20…“ ohne volles Jahr; „Monatlic“ bzw. „Mensa“ ist abgeschnitten.
  - Bei 360 und 390 px mit 200 % sind die Datumsfelder in allen 5 Sprachen abgeschnitten.
- Soll: Jede Beschriftung und jedes Datum ist vollständig lesbar.
- Lösung:
  - `.schalter-text { flex: 1; min-width: 0; hyphens: auto; }`
  - In `@media (max-width: 480px)` das Kartenformular ohne zusätzlichen Innenabstand.
  - `.date-input { padding-right: min(2.25rem, 9vw); }`
  - Datum und Turnus auf volle Breite, wie es im Formular „Neues Abo“ schon ist.

**5. Kartenname wird von der Preisspalte zerdrückt**
- Ort: `src/style.css` 436–442 (`.abo-kopf`, `.abo-name { overflow-wrap: anywhere }`).
- Ist: Bei 320 px und 200 % steht „Fit/ne/ss/st/udio“ (Bilder 220b, 10b).
- Soll: Der Name bleibt ein lesbares Wort.
- Lösung: Unter 480 px darf der Kopf umbrechen, der Preis steht dann unter dem Namen: `.abo-karte-kopf { flex-wrap: wrap; }`. Dazu `.abo-name { overflow-wrap: break-word; hyphens: auto; }`.

**6. Lange Wörter brechen ohne Trennstrich an beliebiger Stelle**
- Ort: `src/style.css` 366, 367, 442, 460, 500, 507, 550, 568, 578, 727 (`overflow-wrap: anywhere`).
- Ist: „Kündigungsb / estätigung“, „cancelament / o“ (Bilder 220b, große Schrift).
- Soll: Trennung mit Strich an der Silbengrenze.
- Lösung: An allen genannten Stellen `overflow-wrap: break-word; hyphens: auto;` statt `anywhere`.

**7. Französisch, Meldung nach „Gekündigt“: Fenster öffnet gescrollt, erste Titelzeile verdeckt**
- Ort: `src/bestaetigung.js` 83 (`knopf.focus()`).
- Ist: Bei 320 px und 200 % springt das Fenster zum OK-Knopf, „Enregistré“ ist oben nicht zu sehen.
- Soll: Das Fenster beginnt oben.
- Lösung: `knopf.focus({ preventScroll: true })` und danach `dialog.scrollTop = 0`. Dasselbe in Zeile 58 (`bestaetigung-abbrechen-btn`).

### Verhalten

**8. „Per E-Mail sichern“ bei 0 Einträgen meldet Erfolg, die Datei lässt sich aber nicht wiederherstellen**
- Ort:
  - `src/app.js` 487–520 (`sicherePerMail`) und 451–463 (`erstelleSicherung`).
  - `src/api.js` 250 ff.
- Ist (im Browser nachgestellt):
  - Bei leerer Liste geht eine Mail „… (0 Abos …)“ an das Mailprogramm.
  - Danach steht „Sicherung an dein Mailprogramm übergeben“ und „Letzte Sicherung: heute (per E-Mail)“.
  - Beim Wiederherstellen lehnt `pruefeSicherung` die Datei ab („enthält keine Abos“).
  - „Sicherung erstellen“ verhält sich genauso; das war schon in 2.1.0 so.
- Soll: Ohne Einträge entsteht keine Sicherung, und „Letzte Sicherung“ ändert sich nicht.
- Lösung:
  - In `sicherePerMail` und `erstelleSicherung` vorher `loadAbos()` aufrufen.
  - Bei 0 Einträgen nur `zeigeDatenStatus(t('daten.nichtsZuSichern'))` anzeigen, mit neuem Text in 5 Sprachen. Vorschlag DE: „Noch nichts zu sichern. Trag zuerst ein Abo ein.“

**9. Android: Home-Taste oder Bildschirm aus, während die Mail-App-Auswahl offen ist, zählt als Sicherung**
- Ort: `android/app/src/main/java/com/abowarner/pro/MailSicherungPlugin.java` 138–154 (`mailZurueck`, `handleOnStop` setzt `verlassen = true`).
- Ist:
  - Schon `onStop` der App reicht für „übergeben“, auch ohne gewählte Mail-App.
  - Danach steht „Letzte Sicherung: heute“, und die 60-Tage-Erinnerung beginnt neu.
  - Diesen Fall nennt Bericht 1 nicht. Er nennt nur „in der Mail-App später abgebrochen“.
- Soll: Nur zählen, wenn wirklich eine Mail-App gewählt wurde.
- Lösung:
  - `Intent.createChooser(intent, titel, pendingIntent.getIntentSender())` mit einem eigenen `BroadcastReceiver`. Das ab API 22 gelieferte `EXTRA_CHOSEN_COMPONENT` setzt `gewaehlt = true`.
  - Dann zählt `verlassen && gewaehlt || RESULT_OK`.

**10. Bearbeiten speichert eine alte Fassung des Eintrags**
- Ort: `src/app.js` 664 (`const aktualisiertesAbo = { ...abo, … }`, `abo` stammt vom Zeichnen der Karte).
- Ist: Ist das Bearbeiten-Formular offen und wird für denselben Eintrag die Nachfrage „Bestätigung da?“ beantwortet, überschreibt „Speichern“ `bestaetigt`/`bestaetigungFrageAb` wieder.
- Soll: Speichern ändert nur die Formularfelder.
- Lösung: Vor dem Speichern den Eintrag per `id` frisch laden (`(await window.api.loadAbos()).find(…)`) und nur die Formularfelder darüberlegen.

### Hilfe, Bedienung, Prüfwerkzeuge

**11. Hilfe hat 12 statt 11 Fragen, einige Antworten sind keine kurzen Schritte**
- Ort: `src/i18n/de.js` 455 ff. (`hilfe.inhalt`, Frage „Was passiert nach dem Kündigen?“ 540/558), ebenso en/es/fr/pt.
- Ist:
  - 12 Fragen.
  - „Wie kündige ich?“, Schritt 3, hat 3 Sätze.
  - „Was bedeutet die Frist?“ besteht aus 3 längeren Absätzen.
  - „Kostenlos oder Pro?“ und „Was passiert nach dem Kündigen?“ haben lange Aufzählungspunkte.
- Soll: 11 Fragen, je höchstens 4 kurze Schritte.
- Lösung:
  - „Was passiert nach dem Kündigen?“ als Schritt 4 in „Wie kündige ich?“ aufnehmen, in einem Satz: „14 Tage später fragt die App, ob die Bestätigung da ist. Fehlt sie, schreibt sie dir ein Nachfass-Schreiben.“
  - Den Rest kürzen, jeder Schritt höchstens ein Satz.

**12. Die Prüfwerkzeuge sehen Überlauf bei großer Schrift nicht**
- Ort:
  - `tools/pruefen-220.mjs` 83–84 und `tools/pruefen-220b.mjs` 81–82 (`const w = innerWidth`).
  - Außerdem `tools/pruefen-220.mjs` 341, das die Kopfzeile ausdrücklich ausnimmt.
- Ist:
  - Mit Handy-Nachbildung macht Chrome die Seite bei zu breitem Inhalt breiter: `innerWidth` = 554 statt 320.
  - Der Vergleich mit `innerWidth` findet deshalb nie etwas.
  - So kamen die Funde 1, 2 und 4 durch, und auch „große Schrift geprüft“ in beiden Berichten.
  - Bei der Webseite ging dieselbe Prüfung bei mir 481 von 481 durch, obwohl die Startseite sichtbar überläuft.
- Soll: Messen gegen die eingestellte Bildschirmbreite.
- Lösung:
  - `LAYOUT_PRUEFUNG` die Breite als Zahl übergeben (`const w = ${breite}`).
  - Den Ausnahmefilter in pruefen-220.mjs 341 entfernen.
  - Große Schrift auch bei 360 und 390 px prüfen.

### Texte in der App (5 Sprachen)

**13. Spanisch und Portugiesisch: zwei Verben mit einem Objekt, das nicht zu beiden passt**
- Ort: `src/i18n/es.js` 207, 209 und `src/i18n/pt.js` 207, 209 (`erinnerung.altText`, `erinnerung.nieText`).
- Ist: ES „si pierdes o cambias de móvil“; PT „para não perder nada se perder ou trocar de celular“.
- Soll / Lösung:
  - ES: „si pierdes el móvil o cambias de móvil“.
  - PT: „para não perder nada se você perder o celular ou trocar de aparelho“.

**14. Fenster „Kündigung zurücknehmen?“: der Abbrechen-Knopf ist doppeldeutig**
- Ort:
  - `src/i18n/en.js` 61/355–358, `es.js` 57/351–354, `fr.js` 58/352–355, `pt.js` 57/351–354.
  - Das Fenster nutzt `knopf.abbrechen` (`app.js`, Aufruf „zuruecknehmen“).
- Ist:
  - FR „Annuler“ neben „Annuler la résiliation“.
  - ES „Cancelar“ neben „Anular“, mitten im Thema „cancelación“.
  - PT „Cancelar“ neben „Desfazer“.
  - EN „Cancel“ neben „Undo“; „Cancel“ lässt sich als „Vertrag kündigen“ lesen.
- Soll: Eindeutig, welcher Knopf nichts ändert.
- Lösung:
  - Eigener Schlüssel `zuruecknehmen.nein`:
    - de „Gekündigt lassen“
    - en „Keep canceled“
    - es „Mantener la cancelación“
    - fr „Garder la résiliation“
    - pt „Manter o cancelamento“
  - FR `zuruecknehmen.knopf`/`.ja` → „Revenir sur la résiliation“.

**15. Englisch: Gegenwart statt Zukunft**
- Ort: `src/i18n/en.js` 361 (`gekuendigt.sparstAb`), 365–366 (`ersparnis.summeLaufend`, `.eins`).
- Ist: „Once the contract ends on {datum}, you save …“; „you pay {betrag} less a year once …“.
- Soll / Lösung: „you’ll save …“; „you’ll pay {betrag} less a year once …“.

**16. Französisch: „date de … jours“**
- Ort: `src/i18n/fr.js` 207 (`erinnerung.altTitel`) und Hilfe 540 („date de 60 jours“).
- Ist: „Votre dernière sauvegarde date de {anzahl} jours“.
- Soll / Lösung: „Votre dernière sauvegarde remonte à {anzahl} jours“. In der Hilfe ebenso „remonte à plus de 60 jours“.

**17. Mail-Betreff: Großbuchstabe nach dem Doppelpunkt (FR, ES, PT)**
- Ort: `src/i18n/fr.js` 204, `es.js` 203, `pt.js` 203 (`mail.betreff`), dazu die Stellen in der Hilfe, die den Betreff nennen.
- Ist: „Abo-Warner Pro : Sauvegarde du …“, „Abo-Warner Pro: Copia de seguridad del …“, „Abo-Warner Pro: Backup de …“.
- Soll / Lösung: Kleinschreibung nach dem Doppelpunkt, in der Hilfe gleich:
  - „Abo-Warner Pro : sauvegarde du {datum}“
  - „Abo-Warner Pro: copia de seguridad del {datum}“
  - „Abo-Warner Pro: backup de {datum}“

**18. Spanisch, Datenschutz: „(voluntario)“ passt nicht zu „Copias“ und weicht vom Rest ab**
- Ort: `src/i18n/es.js` 408. Derselbe Fehler auf der Webseite: `legal-texts.ts`, Zweige datenschutz-2.2.0 und kostenlos-pro, ES-Absatz „Copias de seguridad (… también por correo, voluntario)“.
- Ist: „Copias de seguridad (voluntario)“; die anderen Überschriften haben „(opcional)“.
- Soll / Lösung: „(opcional)“ an beiden Stellen.

**19. Deutsch: „Mail-Programm“ neben „Mailprogramm“**
- Ort: `src/i18n/de.js` 390 (`kontakt.keinMailProgramm`).
- Ist: „Öffnet sich kein Mail-Programm …“; überall sonst „Mailprogramm“.
- Soll / Lösung: „Mailprogramm“.

**20. Portugiesisch, Datenschutz: „fornecedor“ steht für zwei verschiedene Firmen**
- Ort: `src/i18n/pt.js` 406 (Kauf). In der Hilfe (526) und im Schreiben ist „fornecedor“ der Vertragspartner.
- Ist: „O app não transmite dados ao fornecedor; da Apple ou do Google, o fornecedor recebe …“.
- Soll / Lösung: „O app não transmite dados à AppVektor; da Apple ou do Google, a AppVektor recebe apenas …“. Das passt auch zu den Zeilen 404/405 („fornecedor do app“).

**21. Datenschutz in App und Webseite: Das Archiv gelöschter Kündigungen enthält auch die interne Nummer**
- Ort:
  - `src/ersparnis.js` (Archiv-Eintrag mit `id`).
  - Text in `src/i18n/*.js` (DE: „merkt sie sich … nur Betrag, Währung, Turnus und Vertragsende …“).
  - Webseite `legal-texts.ts` in 5 Sprachen.
- Ist: Gespeichert wird auch die `id`, eine interne Nummer mit dem Anlegezeitpunkt (im Browser gesehen: `abo_1700000000002`).
- Soll: Der Text nennt alles, was gespeichert wird.
- Lösung: Text in beiden ergänzen, Vorschlag:
  - DE „… nur Betrag, Währung, Turnus, Vertragsende und eine interne Nummer dieser Kündigung (ohne Namen) …“
  - EN „… and an internal number …“
  - ES „… y un número interno …“
  - FR „… et un numéro interne …“
  - PT „… e um número interno …“

### Store-Texte

**22. Französische Schlüsselwörter: 103 statt höchstens 100 Byte**
- Ort: `store-assets/store-texte-2.2.0.md` 321.
- Ist: `abonnement,contrat,résilier,gérer,dépenses,rappel,préavis,essai,échéance,factures,budget,paiement` = 97 Zeichen, **103 Byte**.
- Soll: höchstens 100 Byte. Apples Hilfe zu App Store Connect nennt 100 Byte.
- Lösung: „budget“ streichen:
  `abonnement,contrat,résilier,gérer,dépenses,rappel,préavis,essai,échéance,factures,paiement`
  = 90 Zeichen, **96 Byte**. Ersatzweise „gérer“ statt „budget“ streichen, das sind ebenfalls 96 Byte.

### Texte und Darstellung auf der Webseite

**23. Webseite: Funktionen und FAQ kennen 2.2.0 nicht (bekannt)**
- Ort: `src/lib/i18n/resources.ts`, beide Zweige. Die Zeilen sind die aus kostenlos-pro:
  - DE 112–117, 174–176
  - EN 405–410, 467–469
  - ES 1155–1160, 1217–1219
  - FR 1403–1408, 1465–1467
  - PT 1651–1656, 1713–1715
- Ist:
  - „Hilfe über das „?“ oben rechts“. In 2.2.0 ist es der Knopf „Hilfe“.
  - „Sicherung und PDF“ ohne „Per E-Mail sichern“.
  - Die Erinnerungen ohne Nachfrage zur Bestätigung.
  - Kein Wort zu Ersparnis und „Kündigung zurücknehmen“.
- Soll / Lösung: fertige Texte unten im Anhang A.

**24. Webseite: Die Startseite läuft bei 200 % über (bekannt, auch live)**
- Ort:
  - `src/routes/index.tsx` 89–102: Kopfzeile mit fester Höhe `h-16`, Name `whitespace-nowrap`, Logo-Link `shrink-0`.
  - `src/components/LandingHero.tsx` 52: `h1` mit `text-4xl`.
  - `LandingHero.tsx` 168–183: Beispielkarte, Zeile ohne `min-w-0`, Preis ohne `shrink-0`.
  - Die Vorschau-Kacheln darüber (`MiniStat`).
  - Gleich in datenschutz-2.2.0 und kostenlos-pro; live ebenso, laut Bericht 2.
- Ist:
  - Gemessen gegen die echte Breite: in allen 5 Sprachen bei 320, 360 und 390 px über den Rand (30 von 30 Fällen).
  - „Abo-Warner Pr…“ ist abgeschnitten, der Sprach-Knopf ragt bis 468 px (bei 320 px).
  - Die Überschrift bricht mitten im Wort („subsc…“).
  - In der Beispielkarte stehen die Preise bei 326–465 px.
  - Datenschutz, Impressum und Dashboard: kein Überlauf.
- Soll: Nichts ragt über den Rand.
- Lösung:
  - `index.tsx` 89: `h-16` → `min-h-16 py-2 flex-wrap`.
  - Zeile 91: `flex-wrap`.
  - Zeile 92: `shrink-0` → `min-w-0`.
  - Zeile 98: `whitespace-nowrap` → `break-words`.
  - `LandingHero.tsx` 52: `text-[min(2.25rem,10vw)] hyphens-auto break-words sm:text-5xl md:text-6xl`.
  - 168: `<li className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-3">`.
  - 169: `min-w-0 flex-1`.
  - 180: `shrink-0`.
  - `MiniStat`: `min-w-0 break-words`.

### Hinweise (keine Fehler im Code, aber wichtig vor dem Bauen)

**25. Lokale Build-Ordner sind veraltet**
- Ort: `android/app/src/main/assets/public` und `ios/App/App/public`, beide nicht im Git.
- Ist: Dort liegt noch der alte Stand mit einem gemeinsamen Stichtag (`STICHTAG_GRENZE_MS`).
- Soll: Der Stand von 2.2.0.
- Lösung:
  - Wer lokal ein AAB baut, muss vorher `npm run sync` ausführen.
  - Codemagic macht `npm run build` und `cap sync` selbst; dort ist es kein Problem.

**26. Bericht Auftrag 1 und 2 stimmen in drei Punkten nicht mit dem Prüfstand überein**
- Ort: `BERICHT-2.2.0-AUFTRAG1.md` 1.5 und 3; `BERICHT-2.2.0-AUFTRAG2.md` 1 („Große Schrift … brechen jetzt in allen Ansichten um“).
- Ist:
  - Große Schrift wurde nur bei 320 px geprüft, und das mit der blinden Messung aus Fund 12.
  - „Kopf kürzt den App-Namen“: Tatsächlich überdeckt das Logo den Sprach-Knopf (Fund 1).
  - „0 Einträge geprüft“: Fund 8 blieb trotzdem unentdeckt.
- Soll: Die Berichte nennen nur, was wirklich geprüft ist.
- Lösung: Nach den Korrekturen neu prüfen, mit der geänderten Messung aus Fund 12, und die Berichte entsprechend nachtragen.

---

## Was geprüft wurde

| Prüfung | Ergebnis |
|---|---|
| `npm test` | 483 von 483 bestanden |
| `tools/pruefen-220.mjs` | 389 von 389 (133 Bilder). Wegen Fund 12 ist das bei großer Schrift ohne Aussagekraft |
| `tools/pruefen-220b.mjs` | 522 von 522 (182 Bilder), gleiche Einschränkung |
| Eigene Logik-Sonderfälle in Node, 5 Zeitzonen (Berlin, São Paulo, Auckland, New York, Tokio) | 50 von 50: Jahreswechsel, 29.02., Zeitumstellung, 23:59, Monate nicht geöffnet, Uhr zurückgestellt, Später 7 / Nein 14 Tage, Ja, Zurücknehmen und erneut kündigen, Mitteilung 9:00 auch am Tag der Zeitumstellung, Sicherungserinnerung 60 Tage / Später 14 Tage, Ersparnis ohne Doppelzählung, Kosten 0, unbekannte Währung, laufender Vertrag, Bewertung 3/21/120 (Android fragt nie), Stichtag-Grenzen Android/iPhone, gespeicherter Bestand |
| Update 2.1.0 → 2.2.0 im Browser (gleiche Adresse, erst 2.1.0, dann 2.2.0) | 19 von 19 |
| Gratis-Grenze nach dem Stichtag (Android, Erstinstallation 01.01.2027) | in den 19 enthalten |
| Strenge Layoutprüfung App: Start, Hilfe offen, Bearbeiten; 5 Sprachen × 320/360/390 px × normal/200 % | 60 von 120. Die 60 Fehler sind die Funde 2 und 4 (abgeschnittene Felder bei 200 %) |
| Kauf, „Käufe wiederherstellen“, Vergleich mit update-2.1.0 Datei für Datei | `KaufPlugin.java`, `KaufPlugin.swift`, `codemagic.yaml`, `package.json` unverändert; `pro.js` nur der Stichtag; `pro-dialog.js` nur „Danke nicht neben anderem Hinweis“; `build.gradle` nur ein Kommentar |
| Android | `compileDebugJavaWithJavac` erfolgreich (der erste Lauf scheiterte nur am schreibgeschützten Gradle-Bericht `problems-report.html`, mit `--no-problems-report` erfolgreich) |
| Android: zusammengeführtes Manifest (Release) | keine neue Berechtigung, kein INTERNET; Plugins in `MainActivity` vor `super.onCreate` registriert |
| iPhone | `MailSicherungPlugin.swift`, `BewertungPlugin.swift` und `StoreSeitePlugin.swift` Zeile für Zeile, siehe nächste Zeile |
| Webseite, beide Zweige | `tsc` ohne Fehler, `vite build` läuft. 481 Ansichten (4 Seiten × 5 Sprachen × 3 Breiten × normal/200 %, Sprache je Seite geprüft): mit strenger Messung 451 in Ordnung, 30 Überläufe, alle auf der Startseite bei 200 % (Fund 24). Datenschutz Satz für Satz gegen App 2.2.0 verglichen: sinngleich bis auf die Funde 18 und 21. Kein Stichtag auf Webseite und in der App genannt |
| Texte: alle 5 Sprachdateien vollständig gelesen (Oberfläche, Hilfe, Datenschutz, Impressum, Nachfass-Schreiben aller Brieffassungen) | Funde 13–21 |
| Bilder angesehen | 30 Übersichtstafeln der beiden Prüfwerkzeuge (je 5 Sprachen × 3 Breiten) und 18 eigene Bilder (Update, Pro-Fenster, Vergleich 2.1.0/2.2.0 bei 200 %, Webseite bei 200 %) |

Zum iPhone im Einzelnen:
- Imports: `Capacitor`, `MessageUI`, `StoreKit`, `UIKit`.
- `CAPBridgedPlugin` mit `identifier`, `jsName` (`MailSicherung`, `Bewertung`, `StoreSeite`) und `pluginMethods`; das passt zu `registerPlugin` in `api.js`.
- UI-Aufrufe laufen auf dem Hauptthread (`DispatchQueue.main` bzw. `Task { @MainActor }`).
- In `SceneDelegate.swift` sind alle 5 Plugins registriert.
- `project.pbxproj`: Jede Datei steht in BuildFile, FileReference, Gruppe und Sources, ohne doppelte IDs.
- iOS 15.0 als Mindestversion: `AppStore.requestReview` nur ab iOS 16, sonst `SKStoreReviewController`. Das gibt unter iOS 18 nur eine Warnung.
- Die App-ID 6824655836 stimmt mit `codemagic.yaml` überein.
- Aufbau wie bei den vorhandenen Plugins `KaufPlugin.swift` und `TexterkennungPlugin.swift`.

Zum Update 2.1.0 → 2.2.0 im Einzelnen, alles bestanden:
- **Altdaten:** 6 Einträge mit alten Kündigungen ohne Datum, Kosten 0, CHF/GBP/USD/BRL, sehr langem Namen, Probeabo und Vertragsdaten. Nach dem Update sind alle Einträge Feld für Feld gleich.
- **Pro und Absender:** Pro-Bestand (`bestand: true`) und Absender bleiben.
- **Hinweise:** Keine Nachfrage für alte Kündigungen, höchstens ein Hinweis, keine Seitenfehler.
- **Ersparnis-Zeile:** zeigt 2 Kündigungen mit „ca.“, sinnvoll.
- **2.1.0-Sicherung in 2.2.0:**
  - umbenannt als „Anhang (1).bin“: alles da.
  - als UTF-16-Datei „sicherung utf16.txt“: alles da.
- **Archiv:** Löschen einer gekündigten Altkündigung legt einen Archiv-Eintrag an.
- **2.2.0-Sicherung (Objektformat mit Archiv):**
  - in einer frischen 2.1.0 wiederhergestellt: alle Einträge gleich.
  - wieder in 2.2.0: Einträge und Archiv gleich.
- **Gratis-Grenze:** Leere Liste: die Karte legt nichts an und zeigt keinen Hinweis. Nach 3 Einträgen öffnet „Neues Abo“ das Pro-Fenster.

**Nicht geprüft** (nur auf einem echten Handy oder mit Xcode möglich): siehe Liste unten. Außerdem nicht geprüft: appvektor.com, eslint der Webseite.

---

## Für Jens: nur auf dem echten Handy prüfbar

**Android**
- Bei „Per E-Mail sichern“ eine echte Mail-App wählen (Gmail, Samsung). Kommt die Datei als Anhang an, mit Betreff und Text?
- Bei der Auswahl der Mail-App die Home-Taste drücken. Steht danach fälschlich „Letzte Sicherung: heute“? Das ist Fund 9.
- Die Datei aus der Mail speichern und mit „Sicherung wiederherstellen“ öffnen. Ist sie in der Auswahl sichtbar?
- „App bewerten“: Geht die Play-Store-Seite auf? Auf einem Handy ohne Play Store: Geht die Webseite auf?
- „App weiterempfehlen“: Kommt das Teilen-Menü mit Text und Adresse?
- Einen Eintrag als gekündigt markieren und die Uhr 14 Tage vorstellen. Kommt um 9:00 eine Mitteilung? Auch nach einem Neustart des Handys?
- Schriftgröße in den Einstellungen ganz groß stellen und alle Ansichten durchsehen (Funde 1–7).
- TalkBack: Werden Hilfe-Fragen, Hilfe-Knopf und Haken „Bestätigung erhalten“ verständlich vorgelesen?
- Vor einem eigenen lokalen Build: `npm run sync` (Fund 25).

**iPhone**
- Der erste Codemagic-Build muss zeigen, dass die drei neuen Swift-Dateien fehlerfrei übersetzt werden. Hier gibt es kein Xcode.
- „Per E-Mail sichern“ mit Apple Mail: Gesendet, Entwurf und Abbrechen ausprobieren. Ohne eingerichtetes Mailkonto muss die Meldung mit dem Teilen-Menü kommen.
- Wiederherstellen aus der Dateien-App, mit einem Anhang aus Apple Mail.
- „App bewerten“ öffnet die App-Store-Seite mit dem Bewertungsfeld.
- Das automatische Apple-Bewertungsfenster erscheint in TestFlight nie. Prüfbar erst in der Store-Version.
- Mitteilung „Bestätigung da?“ um 9:00.
- Große Textgröße: Folgt die App der Systemschrift überhaupt? Wenn ja: Funde 1–7 ansehen.
- VoiceOver: Hilfe-Fragen, Hilfe-Knopf, Haken.

---

## Anhang A: Textvorschlag für `resources.ts` (Webseite, 5 Sprachen)

Ohne Preis und ohne „kostenlos“, damit die Texte vor und nach der Umstellung stimmen. Die Knopfnamen sind genau die der App 2.2.0.

### A1. Funktion „Sicherung und PDF“ (desc ersetzen)

- **de:** „Sicherung erstellen“ und „Sicherung wiederherstellen“ per Datei, oder „Per E-Mail sichern“: Die App gibt die Datei an dein Mailprogramm, verschickt aber nichts selbst. Ist die letzte Sicherung alt, erinnert sie dich. Dazu die „Übersicht als PDF“, nur zum Lesen und Ausdrucken.
- **en:** “Create backup” and “Restore backup” as a file, or “Back up by email”: the app hands the file to your email app but never sends anything itself. If your last backup is old, it reminds you. Plus an “Overview as PDF”, for reading and printing only.
- **es:** «Crear copia de seguridad» y «Restaurar copia de seguridad» con un archivo, o «Enviar copia por correo»: la app pasa el archivo a tu app de correo, pero no envía nada por sí misma. Si tu última copia es antigua, te avisa. Además, el «Resumen en PDF», solo para leer e imprimir.
- **fr :** « Créer une sauvegarde » et « Restaurer une sauvegarde » sous forme de fichier, ou « Sauvegarder par e-mail » : l’application transmet le fichier à votre messagerie, mais n’envoie rien elle-même. Si votre dernière sauvegarde est ancienne, elle vous le rappelle. En plus, la « Vue d’ensemble en PDF », uniquement à lire et à imprimer.
- **pt:** “Criar backup” e “Restaurar backup” por arquivo, ou “Backup por e-mail”: o app passa o arquivo para o seu app de e-mail, mas não envia nada sozinho. Se o seu último backup estiver antigo, ele lembra você. Além disso, a “Visão geral em PDF”, apenas para ler e imprimir.

### A2. Funktion „Hilfe und 5 Sprachen“ (desc ersetzen)

- **de:** Hilfe in der App über den Knopf „Hilfe“ oben rechts, mit Antworten auf häufige Fragen. Auf Deutsch, Englisch, Spanisch, Französisch und Portugiesisch – automatisch nach Handysprache oder über die Weltkugel gewählt.
- **en:** Help in the app via the “Help” button at the top right, with answers to common questions. In English, German, Spanish, French and Portuguese – set automatically from your phone’s language or chosen via the globe.
- **es:** Ayuda en la app con el botón «Ayuda» arriba a la derecha, con respuestas a preguntas frecuentes. En español, alemán, inglés, francés y portugués, según el idioma de tu móvil o elegido con el globo.
- **fr :** Aide dans l’application via le bouton « Aide » en haut à droite, avec des réponses aux questions fréquentes. En français, allemand, anglais, espagnol et portugais – selon la langue de votre téléphone ou au choix via le globe.
- **pt:** Ajuda no app pelo botão “Ajuda” no canto superior direito, com respostas às perguntas frequentes. Em português, alemão, inglês, espanhol e francês – conforme o idioma do celular ou escolhido pelo globo.

### A3. Neue Funktion (nach „Kündigungsschreiben“ einfügen)

- **de:** title „Kündigung im Blick“; desc: „14 Tage nach dem Kündigen fragt die App, ob die Bestätigung da ist. Fehlt sie, schreibt sie dir ein fertiges Nachfass-Schreiben. Am Eintrag setzt du den Haken „Bestätigung erhalten“, und die App zeigt, wie viel du durch deine Kündigungen im Jahr sparst. Eine Kündigung kannst du jederzeit zurücknehmen.“
- **en:** title “Cancellations under control”; desc: “14 days after you cancel, the app asks whether the confirmation has arrived. If not, it writes a ready-made follow-up letter for you. You tick “Confirmation received” on the entry, and the app shows how much your cancellations save you each year. You can undo a cancellation at any time.”
- **es:** title «Cancelaciones bajo control»; desc: «14 días después de cancelar, la app te pregunta si ha llegado la confirmación. Si no, te escribe una carta lista para reclamarla. En la entrada marcas «Confirmación recibida» y la app muestra cuánto ahorras al año con tus cancelaciones. Puedes anular una cancelación cuando quieras.»
- **fr :** title « Résiliations suivies » ; desc : « 14 jours après la résiliation, l’application vous demande si la confirmation est arrivée. Sinon, elle rédige pour vous un courrier de relance prêt à l’emploi. Vous cochez « Confirmation reçue » sur l’entrée, et l’application indique combien vos résiliations vous font économiser par an. Vous pouvez revenir sur une résiliation à tout moment. »
- **pt:** title “Cancelamentos sob controle”; desc: “14 dias depois do cancelamento, o app pergunta se a confirmação chegou. Se não chegou, ele escreve uma carta pronta para você cobrar. No item você marca “Confirmação recebida”, e o app mostra quanto você economiza por ano com seus cancelamentos. Dá para desfazer um cancelamento quando quiser.”

### A4. FAQ „Woran erinnert mich die App?“ (a ersetzen)

- **de:** Per Mitteilung, wenn du es erlaubst: 7 Tage, bevor eine Kündigungsfrist endet, 3 Tage, bevor eine Probezeit endet, bei gekündigten Abos am letzten Tag und 14 Tage nach dem Kündigen mit der Frage, ob die Bestätigung da ist. Beim Öffnen erinnert die App dich außerdem, wenn deine letzte Sicherung alt ist. Bei Abos, die „Jederzeit kündbar“ sind, gibt es keine Frist-Erinnerung.
- **en:** By notification, if you allow it: 7 days before a cancellation deadline, 3 days before a trial ends, on the last day of a canceled subscription and 14 days after you cancel, asking whether the confirmation has arrived. When you open the app, it also reminds you if your last backup is old. Subscriptions marked “Cancel anytime” get no deadline reminder.
- **es:** Con una notificación, si lo permites: 7 días antes de que termine un plazo de cancelación, 3 días antes de que termine un periodo de prueba, el último día de una suscripción cancelada y 14 días después de cancelar, para preguntarte si ha llegado la confirmación. Al abrir la app, también te avisa si tu última copia de seguridad es antigua. Las suscripciones con «Cancela cuando quieras» no tienen recordatorio de plazo.
- **fr :** Par notification, si vous l’autorisez : 7 jours avant la fin d’un délai de résiliation, 3 jours avant la fin d’une période d’essai, le dernier jour d’un abonnement résilié et 14 jours après la résiliation, pour vous demander si la confirmation est arrivée. À l’ouverture, l’application vous rappelle aussi si votre dernière sauvegarde est ancienne. Les abonnements « Résiliables à tout moment » n’ont pas de rappel de délai.
- **pt:** Por notificação, se você permitir: 7 dias antes do fim de um prazo de cancelamento, 3 dias antes do fim de um período de teste, no último dia de uma assinatura cancelada e 14 dias depois do cancelamento, para perguntar se a confirmação chegou. Ao abrir o app, ele também lembra você se o seu último backup estiver antigo. Assinaturas com “Cancele quando quiser” não têm lembrete de prazo.

### A5. Neue FAQ (nach „Kann ich Verträge direkt kündigen?“ einfügen)

- **de:** q „Was passiert nach dem Kündigen?“; a: „Tippe auf „Kündigen“ und trag das Vertragsende ein. Die Karte bleibt bis dahin sichtbar, und die App zeigt, wie viel du ab dann im Jahr sparst. Nach 14 Tagen fragt sie, ob die Kündigungsbestätigung da ist: „Ja“ setzt den Haken, „Nein“ bringt ein fertiges Nachfass-Schreiben, „Später“ fragt in 7 Tagen wieder. Hast du dich geirrt, nimm die Kündigung einfach zurück.“
- **en:** q “What happens after I cancel?”; a: “Tap “Cancel contract” and enter the end date. The card stays visible until then, and the app shows how much you’ll save each year from that date. After 14 days, it asks whether the cancellation confirmation has arrived: “Yes” sets the check mark, “No” gives you a ready-made follow-up letter, “Later” asks again in 7 days. If you made a mistake, just undo the cancellation.”
- **es:** q «¿Qué pasa después de cancelar?»; a: «Toca «Cancelar contrato» e introduce la fecha de fin. La tarjeta sigue visible hasta entonces y la app muestra cuánto ahorrarás al año a partir de esa fecha. A los 14 días te pregunta si ha llegado la confirmación: «Sí» pone la marca, «No» te da una carta lista para reclamarla y «Más tarde» vuelve a preguntar en 7 días. Si te equivocaste, anula la cancelación.»
- **fr :** q « Que se passe-t-il après la résiliation ? » ; a : « Touchez « Résilier » et indiquez la date de fin. La carte reste visible jusque-là et l’application indique combien vous économiserez par an à partir de cette date. Après 14 jours, elle vous demande si la confirmation est arrivée : « Oui » coche la case, « Non » vous donne un courrier de relance prêt à l’emploi, « Plus tard » repose la question 7 jours après. En cas d’erreur, revenez simplement sur la résiliation. »
- **pt:** q “O que acontece depois de cancelar?”; a: “Toque em “Cancelar contrato” e informe a data de término. O cartão continua visível até lá, e o app mostra quanto você vai economizar por ano a partir dessa data. Depois de 14 dias, ele pergunta se a confirmação chegou: “Sim” marca o item, “Não” traz uma carta pronta para cobrar, “Mais tarde” pergunta de novo em 7 dias. Se você se enganou, é só desfazer o cancelamento.”

### A6. Neue FAQ (vor „Wie bekomme ich Pro auf ein neues Handy?“ einfügen)

- **de:** q „Wie sichere ich meine Daten?“; a: „Ganz unten unter „Daten sichern“: „Per E-Mail sichern“ schickt die Sicherungsdatei über dein Mailprogramm, am besten an dich selbst. Oder „Sicherung erstellen“ und die Datei selbst ablegen. Auf dem neuen Handy öffnest du die Datei mit „Sicherung wiederherstellen“. Die App verschickt nichts selbst.“
- **en:** q “How do I back up my data?”; a: “At the very bottom under “Back up your data”: “Back up by email” sends the backup file through your email app, ideally to yourself. Or tap “Create backup” and save the file yourself. On your new phone, open the file with “Restore backup”. The app never sends anything by itself.”
- **es:** q «¿Cómo hago una copia de mis datos?»; a: «Abajo del todo, en «Proteger tus datos»: «Enviar copia por correo» envía el archivo con tu app de correo, mejor a ti mismo. O toca «Crear copia de seguridad» y guarda tú el archivo. En el móvil nuevo, abre el archivo con «Restaurar copia de seguridad». La app no envía nada por sí misma.»
- **fr :** q « Comment sauvegarder mes données ? » ; a : « Tout en bas, sous « Sauvegarder vos données » : « Sauvegarder par e-mail » envoie le fichier via votre messagerie, idéalement à vous-même. Ou touchez « Créer une sauvegarde » et rangez le fichier vous-même. Sur le nouveau téléphone, ouvrez le fichier avec « Restaurer une sauvegarde ». L’application n’envoie rien elle-même. »
- **pt:** q “Como faço backup dos meus dados?”; a: “Bem no final, em “Proteger seus dados”: “Backup por e-mail” envia o arquivo pelo seu app de e-mail, de preferência para você mesmo. Ou toque em “Criar backup” e guarde o arquivo você mesmo. No celular novo, abra o arquivo com “Restaurar backup”. O app não envia nada sozinho.”

Auf `kostenlos-pro` gelten dieselben Texte. Der Hinweis zum Preis bleibt dort, wo er schon steht („Was kostet die App?“).
