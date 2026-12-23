# Bericht 2.2.0 – Fix 2 (Behebung Prüfbericht Runde 2)

Stand: 24.12.2026. Grundlage: `store-assets/PRUEFBERICHT-2.2.0-RUNDE2.md` (18 Funde).
App: Zweig `update-2.2.0`. Webseite: Zweig `datenschutz-2.2.0`, per Merge übernommen in `kostenlos-pro`.

Nicht geändert:
- keine Versionsnummer, kein Store-Paket;
- nichts hochgeladen, eingereicht oder veröffentlicht;
- Codemagic nicht gestartet;
- kein Merge nach main, master oder update-2.1.0;
- kein Push, also auch kein Force-Push. Alle Commits liegen nur lokal.

Der Ordner der Webseite steht weiter auf `datenschutz-2.1.0` und ist sauber. Gearbeitet wurde in Worktrees außerhalb der Projekte, die danach wieder entfernt wurden.

## Abgebrochener Auftrag

Der Auftrag endete mitten im Satz nach „Fund 9: …“ mit „- Fund“. Für die Funde 10 bis 18 galten deshalb die Lösungen aus dem Prüfbericht. Wo etwas offen war, habe ich die vorsichtigere Variante gewählt:
- Webseite wie bei Fix 1: Änderungen auf `datenschutz-2.2.0`, dann Merge in `kostenlos-pro`.
- Nicht gepusht, auch die Webseite nicht. Bei Fix 1 wurde die Webseite gepusht. Diesmal stand dazu nichts im Auftrag, und die feste Regel heißt „kein Push“.
- Fund 5 auf der Webseite: nur sichtbare Texte geändert. Kommentare im Quelltext (`z. B.` in Code-Kommentaren) bleiben, wie in der App.

## Alle 18 Funde

Alle 18 Funde sind behoben. Es gibt keine „Später“-Liste.

| Nr. | Fund | Wie behoben | Commit |
|---|---|---|---|
| 1 | Nach dem Update von 2.1.0 sofort „seit X Tagen nicht gesichert“ | Beide Lösungen zusammen, siehe Abschnitt „Fund 1“ | 1fcb46c, Prüfwerkzeug 2e00d69 |
| 2 | Hilfe beschreibt die Ersparnis anders als die App | Hilfe an die App angepasst, Berechnung unverändert: „Läuft ein gekündigter Vertrag noch, steht dort, wie viel du weniger zahlst, sobald alle beendet sind.“ (5 Sprachen) | 2ceebc1 |
| 3 | Nachfass-PDF hieß wie die Kündigung | „Bitte-um-Kuendigungsbestaetigung“ / „Request-cancellation-confirmation“ / „Solicitud-confirmacion-cancelacion“ / „Demande-confirmation-resiliation“ / „Pedido-confirmacao-cancelamento“ | 0bacfa9 |
| 4 | EN/ES/FR/PT nach dem Doppelpunkt groß | Klein, außer Eigennamen und Anschriftzeilen; DE bleibt (EN 15, ES 15, FR 13, PT 11 Zeilen) | 5586aab |
| 5 | „z. B.“ und „z.B.“ gemischt | Überall „z.B.“: App (de.js) und Webseite (Datenschutz Abschnitt 4) | App e89026d; Web 5d86fe9 |
| 6 | „Abos suchen…“ ohne Leerzeichen | „Abos suchen …“; Platzhalter bei 320 px ganz zu lesen (im Browser gemessen) | 466c820 |
| 7 | Datenschutz in der App mit anderen Begriffen als die App | FR „stockage local“, „fréquence“; ES „frecuencia“; PT „frequência“, „o app guarda localmente apenas“ | 0fd9e98 |
| 8 | PT „nada para salvar“ | „Ainda não há nada para fazer backup. Adicione primeiro uma entrada.“ | 0cd02a2 |
| 9 | Hilfe: Schritte nicht kurz | Siehe Abschnitt „Fund 9“ | 42bd454 |
| 10 | EN „not even us“ | „no one, including us, can bring your subscriptions back: …“ | 650f330 |
| 11 | FR Store-Text „vers vous-même“ | „y compris « Sauvegarder par e-mail » à votre propre adresse“; Beschreibung 3683 Zeichen | e0c1d43 |
| 12 | FR Store-Text „annuler une résiliation“ | „vous pouvez revenir sur une résiliation à tout moment“ und „Revenir sur une résiliation et coche « Confirmation reçue »“, wie der Knopf in der App; Beschreibung 3689 Zeichen (Grenze 4000), „Was ist neu“ 407 (Grenze 500) | 9b52d1e |
| 13 | Webseite: Kontaktfenster bei 200 % ragt oben aus dem Bildschirm | `dialog.tsx`: `max-h-[calc(100dvh-2rem)] overflow-y-auto`; Kontaktfenster mit Klasse `schrift-begrenzt` | Web c681f94 |
| 14 | Webseite FR-FAQ zitiert den Knopf in der Mehrzahl | „Les abonnements résiliables à tout moment n’ont pas de rappel de délai.“ | Web a413ebb |
| 15 | Webseite DE „Mail-Programm“ | „Mailprogramm“ | Web f94ecdf |
| 16 | `tools/layout-pruefung.mjs` sieht herausragenden Text nicht | Siehe Abschnitt „Fund 16“ | 7d4d148 |
| 17 | UTF-16 ohne BOM nur ohne Leerraum davor erkannt | Leerzeichen, Tab und Zeilenumbrüche vor `[` oder `{` werden übersprungen (LE und BE) | 4bedd87 |
| 18 | Vorgestellte Uhr: „heute“ und „Später“ bleiben zu lange | Siehe Abschnitt „Fund 18“ | ab69e21 |

Webseite: Merge in `kostenlos-pro` mit e75d0c1, ohne Konflikt.
FUNKTIONSLISTE: 1ea7f1b. Dieser Bericht: eigener Commit.

## Fund 1

- Beim ersten Start nach dem Update zählen die 60 Tage ab jetzt, nicht ab dem ältesten Eintrag (`ergaenzeErstenEintrag`).
- Ist keine Sicherung vermerkt, sind alle Texte neutral:
  - Zeile „Letzte Sicherung“: „Auf diesem Gerät ist keine Sicherung vermerkt.“
  - Titel der Erinnerung: „Keine Sicherung vermerkt“.
  - Text: „Die App weiß nicht, ob du deine Abos schon gesichert hast. Sichere sie, damit bei Verlust oder Handywechsel nichts verloren geht.“
  - Hilfe: „Ist keine Sicherung vermerkt, 60 Tage nach dem ersten Eintrag.“
  - Alles in 5 Sprachen mit gleichem Sinn.
- Nirgends steht „nicht gesichert“ oder „seit X Tagen nur auf diesem Handy“. Ein Test prüft das in allen 5 Sprachen.
- `tools/pruefen-220.mjs` erwartete noch den alten Titel und wurde angepasst (2e00d69).

Test mit der echten 2.1.0 im Browser:
- Der Stand von `update-2.1.0` wurde außerhalb des Projekts gebaut. Darin zwei Einträge vom 01.10.2025 und 14.02.2026 angelegt.
- Dann 2.2.0 auf demselben Origin gestartet.
- Ergebnis: 41 von 41 Prüfungen bestanden:
  - Einträge erhalten.
  - Erster Start: keine Erinnerung, Beginn = Zeitpunkt des Starts, Zeile „Letzte Sicherung“ neutral.
  - Nach 59 Tagen: keine Erinnerung.
  - Nach 60 Tagen: Erinnerung mit neutralem Titel und Text in allen 5 Sprachen, Layout bei 320 px ohne Befund.
  - „Später“: 13 Tage Ruhe, nach 14 Tagen wieder da.
- Die Bilder bei 60 Tagen habe ich angesehen (5 Sprachen).
- Testdaten: Beide Einträge sind „jederzeit kündbar“. Beim ersten Versuch hatte ein Eintrag eine Frist. Bei +60 Tagen erschien dann der Fristen-Hinweis, und der hat absichtlich Vorrang. Belegt per Abfrage im Browser: `erinnerung()` lieferte `{art: 'nie', tage: 60}`, gezeigt wurde „Kündigungsfrist endet bald“.

## Fund 9

Hilfe in allen 5 Sprachen:
- höchstens 4 Schritte je Antwort;
- höchstens 2 Sätze je Schritt;
- keine Semikolons;
- weiter 12 Fragen.

Satzlänge: höchstens 22 Wörter in DE und EN, höchstens 24 in ES, FR und PT. Romanische Sprachen brauchen für denselben Satz mehr Wörter. Die Grenze 24 galt schon bei Fix 1.

Kein Inhalt fehlt. Die Semikolon-Sätze wurden geteilt oder mit „und“, „denn“, Klammern verbunden. Das Gleiche gilt für zu lange Sätze. Beispiele:
- Kündigen: „… und schick es selbst an den Anbieter, denn die App verschickt nichts.“
- Android: „… sonst erkennt die App deinen Kauf vor der Umstellung nicht.“

Tests (`tests/fix2-220.test.js`):
- prüfen Schritte, Sätze, Wörter und Semikolons je Sprache;
- prüfen, dass alle Sprachen gleich viele Schritte je Frage haben;
- prüfen, dass Kontaktadresse (2×), „GPA.“, `{grenze}`, 14, 7, 60 und die Farbpunkte noch da sind.

## Fund 16

`tools/layout-pruefung.mjs` misst jetzt zusätzlich die Breite jedes Textknotens über `Range.getClientRects()`:
- Grenze: der Bildschirm und der nächste Vorfahr mit `overflow` ≠ `visible`.
- Ausgenommen sind `.sr-only`, `[aria-hidden="true"]`, feste Elemente und scrollbare Bereiche.

Außerhalb des Projekts an Testseiten bei 320 px geprüft:

| Testseite | Ergebnis |
|---|---|
| Titel mit `white-space: nowrap` | rot: „Text ragt raus: h1 … 0..864 statt 0..320“ |
| langes Wort bei 200 % | rot: „0..485 statt 0..320“ |
| Text im 200-px-Kasten mit `overflow: hidden` | rot: „0..259 statt 0..200“ |
| `aria-hidden` mit langem Text | nicht gemeldet, richtig |
| saubere Seite | neue Regel meldet nichts |

In der echten App meldet die neue Regel nichts: pruefen-220, pruefen-220b und pruefen-fix1 laufen mit ihr ohne Befund.

## Fund 18

Beim Lesen des Sicherungsstands mit `jetzt` gilt:
- `letzteSicherung`, `letzteAenderung` und `ersterEintrag` höchstens jetzt;
- `spaeterBis` höchstens 14 Tage ab jetzt.

`api.js` schreibt den begrenzten Stand sofort zurück. Sonst stünde bei jedem Lesen wieder „heute“, und ein „Später“ bis 2030 bliebe für immer bei „noch 14 Tage“.

Getestet:
- nach dem Zurückstellen „heute“, 10 Tage später „vor 10 Tagen“, über den Jahreswechsel;
- „Später“ bis 2030 endet nach 14 Tagen;
- 14 Kalendertage über die Zeitumstellung am 28.03.2027;
- richtige Zeiten bleiben unverändert.

Im Browser: Uhr +74 Tage, „Später“ gemerkt, Uhr zurück. Der gespeicherte Stand ist danach begrenzt.

## Neue Beobachtungen (nicht behoben, nicht Teil der 18 Funde)

- `tools/pruefen-220.mjs` stellt „vor 70 Tagen“ mit `Date.now() − 70 × 24 h` her.
  - In der letzten Stunde vor Mitternacht ist das wegen der Zeitumstellung im Oktober nur 69 Kalendertage her.
  - Belegt: 23.12. 23:30 → 15.10. 00:30 → 69 Tage; 22:30 → 70 Tage; 24.12. 00:30 → 70 Tage.
  - Der erste Lauf kurz vor Mitternacht meldete deshalb 4 Fehler. Der Lauf um 00:09 ergab 469/469.
  - Die App zählt richtig nach Kalendertagen. Die Schwäche liegt im Prüfwerkzeug.
- Webseite FR, Kontaktfenster: „Téléphone: 0049 …“ ohne geschütztes Leerzeichen vor dem Doppelpunkt. Der Doppelpunkt steht fest im Code (`AboFooter.tsx`), nicht im Sprachtext.
- `layout-pruefung.mjs` kennt die Fensterebene der Webseite nicht. Für die Webseite habe ich die Seite hinter dem Fenster beim Messen ausgeblendet, siehe „Geprüft“. Für die App ist das ohne Bedeutung.

## Geprüft

App:
- `npm test`: 515 von 515 bestanden. Davon 16 neue Tests in `tests/fix2-220.test.js`.
- Gegen den alten Code ausprobiert: Der Test für Fund 17 schlägt mit dem alten `sicherung.js` fehl und mit dem neuen nicht.
- Browser (headless Chrome, www neu gebaut):

  | Prüfung | Ergebnis |
  |---|---|
  | `tools/pruefen-220.mjs` | 469/469 |
  | `tools/pruefen-220b.mjs` | 582/582 |
  | `tools/pruefen-fix1.mjs` | 122/122 |
  | Update 2.1.0 → 2.2.0 (Fund 1, 18, Platzhalter Fund 6) | 41/41 |

  Darin: 5 Sprachen, 320/360/390 px, große Schrift 200 %, Hilfe offen mit den neuen Texten.
- `npm run sync`: Die Android- und iOS-Ordner haben denselben `index.js` wie www (verglichen). `Package.swift` danach zurückgesetzt (Windows-Backslashes, wie bei Fix 1).

Webseite:
- `tsc --noEmit` und `vite build` in `datenschutz-2.2.0` und in `kostenlos-pro`, beide ohne Fehler.
- Kontaktfenster mit lokalem Wirt für den Worker-Build: 5 Sprachen × 320/360/390 px × 100 % und 200 %. Gemessen:
  - Oberkante, Titel und Schließen-Knopf sichtbar;
  - Unterkante im Bildschirm;
  - scrollbar;
  - letzte Zeile erreichbar;
  - Schriftgrenzen aktiv;
  - Layout-Prüfung im Fenster.
- Ergebnis: `datenschutz-2.2.0` 301/301, `kostenlos-pro` 301/301.
- Bilder angesehen, z.B. FR 320 px bei 200 %.
- Bei der Layout-Prüfung im Fenster ist die Seite dahinter ausgeblendet. Die Meldung „abgeschnitten“ für die versteckte Vorleser-Beschriftung „Schließen“ wird übergangen.
- Ausgelieferte Texte in `kostenlos-pro`:
  - FR-FAQ mit „résiliables à tout moment n’ont pas de rappel“;
  - Datenschutz mit „z.B. Verkaufs…“;
  - im Bundle „Öffnet sich kein Mailprogramm“ und kein „Mail-Programm“ mehr (beide Zweige).

Store-Texte: Zeichenzahlen nachgezählt (FR Beschreibung 3689/4000, Was ist neu 407/500). Die Zählweise stimmt mit den früheren Angaben überein (3671 vorher nachgezählt).

Sonderfälle:
- 29.02.: Zahlungsdatum 29.02.2028 in der UTF-16-Sicherung; Uhrzeit 29.02.2028 bei Fund 18.
- 31. im Monat: Sicherung am 31.01.2028.
- Jahreswechsel: 25.12.2026 → 04.01.2027 und „Später“ bis 08.01.2027.
- Zeitumstellung: 20.03. → 03.04.2027.
- Großer Betrag: 1.234.567,89 in der UTF-16-Sicherung.
- Leere Datei, nur Leerraum, 1 Byte, UTF-16 ohne JSON: verständliche Ablehnung.
- Langer Name mit Umlauten.
- 5 Sprachen überall.

## Nicht geprüft

- Echtes Handy: Update aus dem Store von 2.1.0 auf 2.2.0. Die echte Systemschriftgröße. Eine UTF-16-Datei aus einem echten Mailprogramm.
- Andere Zeitzonen als Europa/Berlin (alle Läufe auf diesem Rechner).
- Sehr kleine Beträge und Währungen: In diesem Auftrag hat sich daran nichts geändert, sie sind nicht neu geprüft.
- iOS-Teil: kein Xcode hier, nicht kompiliert. Es wurde kein nativer Code geändert.
- Webseite live: nicht veröffentlicht, also nicht im Netz geprüft.
- Store-Konsolen: nichts eingetragen.
