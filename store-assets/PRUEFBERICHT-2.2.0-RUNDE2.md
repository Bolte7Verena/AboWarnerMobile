# Prüfbericht Abo-Warner Pro 2.2.0, Runde 2

Stand 23.12.2026 · Prüferin: Lilly (unabhängig) · App-Zweig `update-2.2.0` (a40d3a4) · Webseite `datenschutz-2.2.0` (77449cc) und `kostenlos-pro` (76052d6), live `datenschutz-2.1.0` (e529462)

## Ergebnis

- **18 Funde.**
  - App, Verhalten: 2 (1, 2)
  - App, Texte: 9 (3–11)
  - Store-Texte: 1 (12)
  - Webseite: 3 (13–15)
  - Prüfwerkzeug: 1 (16)
  - Randfälle: 2 (17, 18)
- **Darf 2.2.0 so gebaut werden? Nein.** Vorher beheben:
  - Fund 1: Nach dem Update sagt die App Nutzern, die in 2.1.0 gesichert haben, ihre Abos seien „noch nicht gesichert“.
  - Fund 2: Die Hilfe beschreibt die Ersparnis anders, als die App sie zeigt.
  - Funde 3–12: sichtbare Textfehler in App und Store-Text. Jeder ist mit einer Zeile behoben.
  - Die Webseiten-Funde 13–15 halten den App-Build nicht auf. Fund 13 betrifft auch die Seite, die gerade live ist.
- Kein Fund betrifft Absturz, Datenverlust, Kauf, „Käufe wiederherstellen“, Stichtag oder Berechtigungen. Dort habe ich nichts gefunden (Zahlen unter „Was geprüft wurde“).
- Von den 26 Funden aus Runde 1:
  - 23 sind ganz behoben.
  - 3 sind teilweise behoben: 11 (siehe Fund 9), 12 (siehe Fund 16) und 19 (siehe Fund 15).
  - Fund 24 ist für die Seiten behoben. Neu aufgefallen ist das Kontaktfenster (Fund 13).

Nichts am Code, an Texten oder Webseiten geändert. Einzige neue Datei ist dieser Bericht. Nichts gebaut, hochgeladen, gemergt oder veröffentlicht. Codemagic nicht gestartet. Hilfsskripte lagen nur außerhalb der Projekte und sind gelöscht.

---

## Funde

### App, Verhalten

**1. Nach dem Update: „Deine Abos sind noch nicht gesichert“, obwohl in 2.1.0 gesichert wurde**
- Ort:
  - `src/sicherungsstand.js` 84–88 (`ergaenzeErstenEintrag`: Beginn aus der ältesten Abo-ID) und 127–130 (`ermittleErinnerung`, Art „nie“).
  - Texte `src/i18n/de.js` 199 (`daten.letzteNie`) und 213–214 (`erinnerung.nieTitel`, `erinnerung.nieText`), ebenso en/es/fr/pt.
- Ist:
  - 2.1.0 hat sich nicht gemerkt, wann gesichert wurde. Nach dem Update steht deshalb bei allen „Noch keine Sicherung auf diesem Gerät.“ Das habe ich selbst gesehen: echte 2.1.0 mit Sicherung, danach 2.2.0 auf denselben Daten.
  - Ist der älteste Eintrag 60 Tage oder älter, zeigt der erste Start ohne Fristen-Hinweis sofort: „Deine Abos sind noch nicht gesichert. Sie liegen seit X Tagen nur auf diesem Handy.“ X kommt aus der ID des ältesten Eintrags.
  - Für alle, die in 2.1.0 gesichert haben, ist das falsch. Das sind genau die treuen Bestandsnutzer.
- Soll: Die App behauptet nichts, was sie nicht weiß.
- Lösung, eine von zwei:
  - (a) Beim ersten Start nach dem Update `ersterEintrag = jetzt` setzen statt der ältesten ID. Dann kommt die erste Erinnerung nach 60 Tagen.
  - (b) Bei unbekanntem Stand einen neutralen Text, z. B. DE „Auf diesem Gerät ist keine Sicherung vermerkt“ / „Sichere deine Abos, damit bei Verlust oder Handywechsel nichts verloren geht.“ Ohne „seit X Tagen nur auf diesem Handy“.
- Merkt das ein Nutzer? **Ja**, beim ersten Start nach dem Update, jede Handygröße und Schrift. Es betrifft alle 2.1.0-Nutzer, deren ältester Eintrag 60 Tage oder älter ist und für die beim Start kein Fristen-Hinweis kommt.

**2. Hilfe, „Was passiert nach dem Kündigen?“, Punkt Ersparnis: passt nicht zur App**
- Ort: `src/i18n/de.js` 561, ebenso en 567, es 563, fr 564, pt 563.
- Ist:
  - Die Hilfe sagt: „Läuft ein Vertrag noch, zählt sie erst ab dem Vertragsende.“ (EN „the savings only count from its end date“ usw.)
  - Die App zählt laufende Verträge sofort in die Summe. Sie schreibt dann „…zahlst du ca. 113,91 € weniger im Jahr, sobald alle gekündigten Verträge beendet sind“. Selbst gesehen, auch im Update-Test.
  - Solange irgendein Vertrag läuft, nennt sie auch die schon beendeten nicht mehr „sparst“.
- Soll: Die Hilfe sagt dasselbe wie die Summe.
- Lösung: DE „Läuft ein Vertrag noch, steht dort, wie viel du weniger zahlst, sobald er beendet ist.“ Die anderen Sprachen sinngleich.
- Merkt das ein Nutzer? **Ja**, wer die Hilfe liest und die Summe vergleicht. Jede Größe.

### App, Texte

**3. Dateiname des Nachfass-Schreibens klingt nach einer Bestätigung**
- Ort: `src/i18n/de.js` 376, en 378, es 374, fr 375, pt 374 (`datei.nachfass`).
- Ist: Das PDF der *Bitte* um Bestätigung heißt „Kuendigungsbestaetigung-<Name>-<Datum>.pdf“. EN „Cancellation-confirmation“, ES „Confirmacion-cancelacion“, FR „Confirmation-resiliation“, PT „Confirmacao-cancelamento“. Wer die Datei an den Anbieter schickt oder später sucht, hält sie für die Bestätigung selbst.
- Soll / Lösung:
  - DE „Bitte-um-Kuendigungsbestaetigung“
  - EN „Request-cancellation-confirmation“
  - ES „Solicitud-confirmacion-cancelacion“
  - FR „Demande-confirmation-resiliation“
  - PT „Pedido-confirmacao-cancelamento“
- Merkt das ein Nutzer? **Ja**, beim Teilen oder Speichern des PDFs. Jede Größe.

**4. Hilfe: Groß- oder Kleinschreibung nach dem Doppelpunkt wechselt innerhalb derselben Liste**
- Ort:
  - Frage „Kostenlos oder Pro?“: en 554–556, es 550–552, fr 551–553, pt 550–552.
  - Frage „Was passiert nach dem Kündigen?“: en 566–568, es 562–564, fr 563–565, pt 562–564.
  - Farblegende: en 587–590, es 583–586, fr 584–587.
- Ist (Beispiele):
  - EN: „Bought Pro in the app: tap …“ und „Had the app …: you …“, direkt danach „Android: With …“.
  - Legende EN: „Red: 7 days …“, „Yellow: 30 days …“, aber „Green: More …“ und „Gray label …: Until …“.
  - FR: „…: touchez“ und „…: vous“, dann „Android : Avec“. Legende: „Vert : Plus“ und „… : Jusqu’à“.
  - ES und PT: „toca / tienes“ bzw. „toque / você“, dann „Android: Con / Com“. Frage 9 durchweg groß („Sin confirmación: Toca“, „Sem confirmação: Toque“).
  - ES Legende groß („Rojo: Quedan …“), PT Legende klein („Vermelho: faltam“).
  - In ES, FR und PT ist nach dem Doppelpunkt Kleinschreibung üblich, wenn kein Eigenname folgt.
- Soll: In ES/FR/PT nach dem Doppelpunkt klein. In EN einheitlich, am besten klein wie im Rest der Hilfe. DE bleibt groß, weil ganze Sätze folgen.
- Lösung: Die genannten Stellen auf Kleinschreibung umstellen („Android: con …“, „sin confirmación: toca …“, „Vert : plus de …“ usw.).
- Merkt das ein Nutzer? **Ja**, beim Lesen der Hilfe. Jede Größe.

**5. Deutsch: „z.B.“ und „z. B.“ gemischt**
- Ort: `src/i18n/de.js` 419 („z. B.“, Datenschutz) gegenüber 15-mal „z.B.“ in de.js. Dasselbe auf der Webseite: `legal-texts.ts` (DE) 1-mal „z. B.“ in Abschnitt 4, sonst 4-mal „z.B.“.
- Soll: Eine Schreibweise. Der Duden empfiehlt „z. B.“ mit schmalem oder geschütztem Leerzeichen. Weil die App schon 15-mal „z.B.“ hat, ist „z.B.“ an der einen Stelle der kleinste Eingriff.
- Lösung: de.js 419 und Webseite DE-Abschnitt 4: „z. B.“ → „z.B.“, oder überall „z. B.“ mit `\u00A0`.
- Merkt das ein Nutzer? Kaum. Nur, wer genau liest (Datenschutz).

**6. Deutsch: Auslassungszeichen mal mit, mal ohne Leerzeichen**
- Ort: `src/i18n/de.js` 15 (`suche.platzhalter` „Abos suchen…“, neu in 2.2.0) gegenüber „Preis wird geladen …“ und „Text wird gelesen …“.
- Soll / Lösung: „Abos suchen …“ (wie die anderen DE-Texte).
- Merkt das ein Nutzer? Kaum. Das Suchfeld ist auf jeder Größe zu sehen.

**7. Datenschutz in der App: zwei Wörter für dieselbe Sache, und Begriffe anders als in der App**
- Ort: `src/i18n/fr.js` 409–429, `es.js` 414, `fr.js` 415, `pt.js` 414, `pt.js` 412/428.
- Ist:
  - FR „mémoire locale“ neben „stockage local“ für denselben Speicher.
  - ES/FR/PT „periodicidad / périodicité / periodicidade“ für den Turnus. In der App heißt das Feld „Frecuencia / Fréquence / Frequência“.
  - PT zweimal „armazenamento local do app“ in einem Satzgefüge („… no armazenamento local do app. Ali o app …“, „o app guarda no armazenamento local do app“).
- Soll / Lösung:
  - FR überall „stockage local“.
  - ES „frecuencia“, FR „fréquence“, PT „frequência“.
  - PT „o app guarda localmente apenas …“.
- Merkt das ein Nutzer? Selten, nur beim Lesen des Datenschutzes. Jede Größe.

**8. Portugiesisch: „Ainda não há nada para o backup.“**
- Ort: `src/i18n/pt.js` 182 (`daten.nichtsZuSichern`).
- Ist: Das ist holprig („para o backup“).
- Soll / Lösung: „Ainda não há nada para fazer backup. Adicione primeiro uma entrada.“
- Merkt das ein Nutzer? **Ja**, wer bei leerer Liste auf „Backup por e-mail“ oder „Criar backup“ tippt. Jede Größe.

**9. Hilfe: Schritte sind nicht überall „zwei kurze Sätze“ (Rest von Fund 11 aus Runde 1)**
- Ort: `src/i18n/fr.js` 552–553 (Frage „Gratuit ou Pro ?“, Punkte 2 und 3) und 562–563 (Frage 9, Punkte 1 und 2), dazu die Semikolon-Stellen in allen Sprachen.
- Ist (selbst gezählt):
  - 12 Fragen, je höchstens 4 Schritte. Das stimmt.
  - FR hat vier Schritte mit Sätzen von 26–27 Wörtern. Bericht Fix 1 nennt als Grenze 24 Wörter.
  - Der längste Schritt hat in DE 42 Wörter, EN 44, ES 44, FR 51 und PT 45.
  - In DE stecken in 4 Schritten Semikolons, in EN/ES/FR/PT in je 6. Damit stehen dort praktisch drei Aussagen in zwei Sätzen.
  - Sätze über 20 Wörter: DE 5, EN 8, ES 7, FR 14, PT 6.
- Soll: Je Schritt höchstens zwei kurze Sätze.
- Lösung: Die vier FR-Sätze teilen. Die Semikolon-Teile als eigenen Satz in einen eigenen Schritt verschieben, wo die Frage noch unter 4 Schritten liegt (z. B. FR Frage 9 Punkt 1: „« Oui » ajoute la coche. « Plus tard » repose la question dans 7 jours.“).
- Merkt das ein Nutzer? **Ja**, als schwer lesbare Hilfe, vor allem bei 320 px und großer Schrift.

**10. Englisch, Hilfe: „not even us“**
- Ort: `src/i18n/en.js` 487.
- Ist: „…no one can bring your subscriptions back, not even us: …“
- Soll / Lösung: „…not even we can: …“ oder einfacher „…no one, including us, can bring your subscriptions back: …“.
- Merkt das ein Nutzer? Kaum.

**11. Französisch, Store-Text: „vers vous-même“**
- Ort: `store-assets/store-texte-2.2.0.md` 367.
- Ist: „…aussi « Sauvegarder par e-mail » vers vous-même“.
- Soll / Lösung: „…y compris « Sauvegarder par e-mail » à votre propre adresse“.
- Merkt das ein Nutzer? **Ja**, im Store-Eintrag. Jede Größe.

### Store-Texte

**12. Französisch: Store sagt „annuler une résiliation“, die App sagt „Revenir sur la résiliation“**
- Ort: `store-assets/store-texte-2.2.0.md` 363 („une résiliation peut être annulée à tout moment“) und 392 („Annuler une résiliation et coche …“). App: `src/i18n/fr.js` 355 (`zuruecknehmen.knopf`).
- Ist: Fund 14 aus Runde 1 hat genau dieses Wort in der App ersetzt, weil „annuler“ neben „résiliation“ doppeldeutig ist. Im Store-Text steht es noch. In DE/EN/ES/PT passt der Store-Text zum Knopf.
- Soll / Lösung:
  - Zeile 363: „…; vous pouvez revenir sur une résiliation à tout moment“.
  - Zeile 392: „Revenir sur une résiliation et coche « Confirmation reçue »“. Danach sind es 407 Zeichen statt 403, die Grenze ist 500.
- Merkt das ein Nutzer? **Ja**, im Store, und in der App findet er den Begriff nicht wieder.

### Webseite

**13. Kontaktfenster bei 200 %: Oberkante außerhalb des Bildschirms, nicht scrollbar (auch live)**
- Ort: `src/components/ui/dialog.tsx` 45 (`fixed left-[50%] top-[50%] … translate-y-[-50%]`, ohne `max-h` und `overflow-y-auto`). Gleich in datenschutz-2.1.0 (live), datenschutz-2.2.0 und kostenlos-pro. Die Datei ist seit 2.1.0 unverändert.
- Ist, gemessen bei 200 %:
  - DE 320 × 640: Das Fenster ist 1010 px hoch und beginnt bei −185 px.
  - DE 360 × 740: beginnt bei −95 px.
  - DE 390 × 844: beginnt bei −43 px.
  - FR 320: beginnt bei −225 px.
  - PT 390: beginnt bei −23 px.
  - ES 390 (datenschutz-2.2.0): beginnt bei −63 px.
  - `overflow-y: visible`. Titel „Kontakt“, Schließen-Knopf und der Satzanfang „Fragen, Feedback oder Datenschutz…“ sind nicht zu sehen. Auch das Ende des Fensters liegt unter dem Bildschirmrand.
  - Das Fenster wird an `<body>` gehängt, also außerhalb von `.schrift-begrenzt`. Deshalb greifen die Grenzen aus Fund 24 (Runde 1) dort nicht: „Datenschutzanfragen“ bricht ohne Strich in „Datenschutzanfr / agen“, die Adresse in „kontakt@appvek / tor.com“.
- Soll: Das Fenster passt in den Bildschirm oder lässt sich scrollen. Wörter brechen nicht mitten durch.
- Lösung:
  - In `dialog.tsx` 45 `max-h-[calc(100dvh-2rem)] overflow-y-auto` ergänzen.
  - Für das Kontaktfenster dieselben Schriftgrenzen wie auf der Seite, z. B. Klasse `schrift-begrenzt` an `DialogContent` in `AboFooter.tsx`.
- Merkt das ein Nutzer? **Ja**, bei großer Systemschrift auf allen drei Größen (320, 360, 390) und in allen 5 Sprachen. Bei normaler Schrift nicht.

**14. Französisch, FAQ: Knopf-Bezeichnung in der Mehrzahl zitiert**
- Ort: `src/lib/i18n/resources.ts` 1510 (kostenlos-pro, FAQ „Quand l’application m’envoie-t-elle un rappel ?“), ebenso datenschutz-2.2.0.
- Ist: „Les abonnements « Résiliables à tout moment » …“. In der App heißt es „Résiliable à tout moment“. Die anderen Sprachen zitieren genau.
- Soll / Lösung: „Les abonnements résiliables à tout moment n’ont pas de rappel de délai.“ (ohne Anführungszeichen), oder „Pour « Résiliable à tout moment », il n’y a pas de rappel de délai.“
- Merkt das ein Nutzer? Kaum.

**15. Deutsch, Webseite: „Mail-Programm“ (Fund 19 aus Runde 1, auf der Webseite nicht behoben)**
- Ort: `src/lib/i18n/resources.ts` 256 (`footer.contactNoMailClient`), beide Zweige und live.
- Ist: „Öffnet sich kein Mail-Programm …“. Auf der Webseite sonst „Mailprogramm“ (resources 117, 187; legal-texts 164).
- Soll / Lösung: „Mailprogramm“.
- Merkt das ein Nutzer? Kaum.

### Prüfwerkzeug

**16. `tools/layout-pruefung.mjs` erkennt Text nicht, der aus seinem Kasten ragt (Rest von Fund 12)**
- Ort: `tools/layout-pruefung.mjs` 23–30 (prüft nur Kastenränder, `documentElement.scrollWidth` und „abgeschnitten“ nur bei eigenem `overflow: hidden|clip`).
- Ist, selbst gebaut und außerhalb des Projekts geprüft:
  - Erkannt werden ein zerbrochenes Wort, ein abgeschnittener Text mit „…“ und eine Überdeckung. Das ist rot, richtig.
  - **Nicht** erkannt werden ein Titel mit `white-space: nowrap`, der über den Rand ragt, und ein langes Wort ohne Trennstelle bei 200 %. Dessen Text endete bei 438 px auf 320 px Breite.
  - Grund: Der Kasten selbst bleibt schmal. Der Text ragt hinaus und wird von `.main` (`overflow-x: hidden`) unsichtbar abgeschnitten. `scrollWidth` bleibt deshalb 320.
  - Meine erweiterte Kopie (Textbereich per `Range.getBoundingClientRect` gegen Bildschirm und nächsten abschneidenden Vorfahren) meldet beide Fälle. Im heutigen Stand meldet sie nichts zusätzlich, siehe „Was geprüft wurde“. Es gibt heute also keinen versteckten Überlauf, die Prüfung würde einen künftigen aber nicht finden.
- Soll: Ein absichtlicher Überlauf wird rot gemeldet.
- Lösung: Für jedes Element mit eigenem Text die Textbreite über `document.createRange().selectNodeContents(el)` messen. Rot melden, wenn sie rechts über `min(Bildschirmbreite, rechter Rand des nächsten Vorfahren mit overflow ≠ visible)` hinausgeht. Ausnahmen: `.sr-only` und `[aria-hidden]`.
- Merkt das ein Nutzer? Nein. Es ist ein Werkzeug, aber dadurch können künftige Überläufe durchrutschen.

### Randfälle

**17. Sicherung als UTF-16 ohne BOM mit Leerzeile am Anfang wird nicht erkannt**
- Ort: `src/sicherung.js` 119–120 (UTF-16 ohne BOM wird nur erkannt, wenn das erste Zeichen `{` oder `[` ist).
- Ist: Eine Datei, die ein Programm als UTF-16 ohne BOM mit Zeilenumbruch oder Leerzeichen am Anfang speichert, wird als kaputt abgelehnt. Selbst getestet. Mit BOM, als UTF-8 und als Windows-1252 klappt es.
- Soll: Führender Leerraum stört nicht.
- Lösung: Vor der Prüfung Paare aus Leerraum und 0x00 am Anfang überspringen (`while (b[i] in {0x20,0x09,0x0A,0x0D} && b[i+1] === 0) i += 2`), dann wie bisher.
- Merkt das ein Nutzer? Sehr selten. Nur wenn eine Sicherung unterwegs von einem Mail- oder Textprogramm so umgeschrieben wurde.

**18. Uhr zurückgestellt: „Letzte Sicherung: heute“ und „Später“ bleiben zu lange stehen**
- Ort: `src/sicherungsstand.js` 115 (`Math.max(0, kalenderTage(…))`) und 121 (`spaeterBis`).
- Ist: Liegt eine Sicherung oder ein „Später“ durch eine falsch gestellte Uhr in der Zukunft, steht nach dem Richtigstellen wochenlang „heute“. Die Erinnerung bleibt so lange stumm, bis die Zukunftszeit erreicht ist. Selbst getestet.
- Soll: Zeiten in der Zukunft werden wie „jetzt“ behandelt.
- Lösung: Beim Lesen des Stands `letzteSicherung`, `letzteAenderung` und `spaeterBis` auf höchstens `jetzt` bzw. `jetzt + 14 Tage` begrenzen.
- Merkt das ein Nutzer? Selten. Nur nach einer falsch gestellten Uhr.

---

## Die 26 Funde aus Runde 1

Alles selbst nachgeprüft am Code, mit Tests, im Browser und an Bildern. Das Ergebnis aus Bericht Fix 1 habe ich erst danach gelesen und verglichen.

| Nr. | Fund Runde 1 | Behoben? | Selbst nachgeprüft |
|---|---|---|---|
| 1 | Kopfzeile bei 200 % | Ja | Eigener Durchlauf 5 Sprachen × 320/360/390 × 200 %: kein Befund; Bilder angesehen (Logo, Name, Weltkugel, „Hilfe“ lesbar) |
| 2 | Kacheln oben zerfallen | Ja | Ebenso; bei 200 % eine Spalte, Beträge ganz |
| 3 | Seitentitel bricht im Wort | Ja | Bilder FR/ES/PT 320 px 200 %: ganze Wörter |
| 4 | Bearbeiten-Formular abgeschnitten | Ja | Bilder FR 320 px 200 %: Datum mit Jahr, Auswahl ganz |
| 5 | Kartenname zerdrückt | Ja | „Fitnessstudio“ ganz; Preis rutscht unter den Namen |
| 6 | Wörter brechen ohne Strich | Ja (für App-Wörter) | Weiche Trennstellen nur bei großer Schrift; in PDF, Schreiben, Mail, Teilen, Sicherung kein U+00AD (40/40). Lange Nutzerwörter (z. B. „Elementarschutz“ im Titel) brechen weiter ohne Strich, das ist nach den Regeln des Werkzeugs erlaubt |
| 7 | FR-Meldung gescrollt | Ja | `fokussiereOhneSprung` im Code; pruefen-fix1 122/122 |
| 8 | Mail-Sicherung bei 0 Einträgen | Ja | Selbst: Mail, „Sicherung erstellen“ und PDF bei leerer Liste ergeben eine Meldung, keine Datei, „Letzte Sicherung“ unverändert |
| 9 | Android: Home-Taste zählt | Ja (im Code) | Chooser mit PendingIntent, Empfänger nicht exportiert und wieder abgemeldet, eine Mail-App zählt; kompiliert. Am Gerät offen |
| 10 | Bearbeiten speichert alte Fassung | Ja | Code liest frisch; gelöschter Eintrag wird nicht angelegt; pruefen-fix1 grün |
| 11 | Hilfe: Fragen und Schritte | Teilweise | 12 Fragen (so jetzt gewollt), höchstens 4 Schritte: ja. Kurze Sätze: nein, siehe **Fund 9** |
| 12 | Prüfwerkzeuge sehen Überlauf nicht | Teilweise | Breite stimmt jetzt; Text, der aus dem Kasten ragt, wird nicht erkannt, siehe **Fund 16** |
| 13 | ES/PT zwei Verben | Ja | es.js 210/212, pt.js 210/212 |
| 14 | Abbrechen-Knopf doppeldeutig | Ja (App) | `zuruecknehmen.nein` in 5 Sprachen. Im FR-Store-Text steht das alte Wort, siehe **Fund 12** |
| 15 | EN Zukunft | Ja | en.js 365, 369 |
| 16 | FR „date de“ | Ja | „remonte à“ auf dem Bild der Erinnerung gesehen |
| 17 | Betreff groß nach Doppelpunkt | Ja (Betreff) | `mail.betreff` in allen 5 klein. Derselbe Fehlertyp steht noch in der Hilfe, siehe **Fund 4** |
| 18 | ES „(voluntario)“ | Ja | App und Webseite „(opcional)“; „datos voluntarios“ in der Liste ist richtig |
| 19 | DE „Mail-Programm“ | Teilweise | App ja; Webseite nein, siehe **Fund 15** |
| 20 | PT „fornecedor“ | Ja | Datenschutz nennt AppVektor; „fornecedores de apps“ ist richtig |
| 21 | Interne Nummer im Archiv | Ja | App und Webseite (5 Sprachen) |
| 22 | FR-Schlüsselwörter 103 Byte | Ja | Nachgezählt: 90 Zeichen, 96 Byte |
| 23 | Webseite kennt 2.2.0 nicht | Ja | Funktionen und FAQ in 5 Sprachen gelesen und gegen die App geprüft |
| 24 | Startseite 200 % | Ja (Seiten) | 120 von 120 Seitenansichten je Zweig ohne Befund. Kontaktfenster nicht, siehe **Fund 13** |
| 25 | Build-Ordner veraltet | Ja | `www` gegen Android- und iOS-Ordner: 0 Unterschiede |
| 26 | Berichte Auftrag 1/2 | Ja | Datierter Nachtrag in beiden vorhanden |

Abgleich mit Bericht Fix 1:
- „Alle 26 Funde sind behoben“ stimmt so nicht ganz: 11, 12 und 19 sind nur teilweise behoben.
- „je Schritt … höchstens 24 Wörter“ stimmt für FR nicht (bis 27).
- „Webseite … 120 von 120 Ansichten ohne Befund“ deckt sich mit meinem Ergebnis für die Seiten. Das Kontaktfenster war dort nicht dabei.

---

## Was geprüft wurde

**A. Tests und Browserprüfungen**
- `npm test`: 499 von 499 bestanden.
- `tools/pruefen-220.mjs` 469/469, `tools/pruefen-220b.mjs` 582/582, `tools/pruefen-fix1.mjs` 122/122 (Originale).
- Dieselben drei mit meiner erweiterten Messung (Text ragt aus Kasten oder Bildschirm): ebenfalls 469/469, 582/582, 122/122.
- Werkzeugtest außerhalb des Projekts: zerbrochenes Wort, Abschneiden mit „…“ und Überdeckung werden rot gemeldet. Überlauf und langes Wort bei 200 % werden nicht gemeldet (Fund 16).
- Eigene Fälle (`sonderfaelle`), je 71 von 72 in 6 Zeitzonen: Berlin, New York, São Paulo, Auckland, Kiritimati, GMT+12. Der eine Fehlschlag ist Fund 17.
  - 0, 1, 2, 3 und 4 Einträge; Kosten 0; lange Namen; mehrere Währungen (eine ohne Kurs wird als „nicht eingerechnet“ genannt).
  - Zeitumstellung, Jahreswechsel, 29.02., Uhr zurück, monatelang nicht geöffnet.
  - Zurückgenommen und erneut gekündigt; nichts doppelt (Archiv und Wiederherstellen).
  - Erinnerung nach 59 und 60 Tagen, „Später“ 14 Tage, Nachfrage 14 und 7 Tage, Mitteilung um 9:00 nur in der Zukunft.
  - Bewertungsregeln (3 Einträge, 21 Tage, 120 Tage, nur iPhone); Stichtag-Grenzen beider Plattformen auf die Sekunde.
  - Kodierungen: UTF-8 mit und ohne BOM, UTF-16 LE/BE, Windows-1252.

**B. Update 2.1.0 → 2.2.0 (echte 2.1.0 aus `update-2.1.0`, gleiche Adresse und Daten): 40 von 40**
- Android (installiert 30.12.2026) und iPhone (gekauft 05.01.2027): Pro bleibt, Daten und Pro-Datei unverändert.
- Beim Start höchstens ein Hinweis. Keine Nachfrage für alte Kündigungen.
- Sicherung 2.1.0 → 2.2.0 über die echte Dateiauswahl wiederhergestellt. Sicherung 2.2.0 (mit Archiv) in 2.1.0 gelesen („3 Abos“), danach in 2.2.0 weiter Pro.
- Neuer Nutzer nach dem Stichtag (28.12.2026 bzw. 12.01.2027): kostenlos, Pro-Fenster beim 4. Eintrag.
- Gesehen: „Noch keine Sicherung auf diesem Gerät“ nach einer Sicherung in 2.1.0 (Fund 1).

**C. Kauf und Wiederherstellen, Datei für Datei gegen `update-2.1.0`**
- Unverändert: `KaufPlugin.java`, `KaufPlugin.swift`, Kauf-Teil von `api.js`, `Info.plist`, `PrivacyInfo.xcprivacy`, `AppDelegate.swift`, `codemagic.yaml`, `capacitor.config.json`, `package.json` und `package-lock.json`.
- `pro.js`: nur die zwei Stichtage geändert (Android 27.12.2026 12:00 UTC, iPhone 11.01.2027 12:00 UTC).
- `pro-dialog.js`: nur Fokus, geschützte Leerzeichen im Preis und Reihenfolge der Hinweise.

**D. Texte**
- Alle 352 Schlüssel je Sprache verglichen: gleiche Schlüssel in allen 5, davon 68 neu oder geändert.
- Hilfe und Datenschutz vollständig in allen 5 Sprachen gelesen; Hilfe gezählt (12 Fragen, 30 Schritte je Sprache).
- Platzhalter geprüft. Kein U+00AD in den Sprachdateien.

**E. Ansichten**
- Eigener Durchlauf mit 19 Ansichten × 5 Sprachen × 320/360/390 px × normal/200 %. Plattform iPhone, kostenlos, mit erweiterter Messung.
  - Ansichten: leere Liste, leere Liste sichern, neues Abo, Datumsauswahl, Sprachwahl, Datenschutz, Impressum, Kontakt, Hilfe, Start-Hinweis, Liste, Bearbeiten (gekündigt und lang), Löschen, Kündigungsschreiben, Pro-Fenster, Kein-Mailprogramm, Daten-Bereich, Sicherungs-Erinnerung.
  - Messung: keine echten Befunde. Gemeldet wurden nur drei Messfehler:
    - die Datumsauswahl über der Seite (gewollt);
    - das Nutzerwort „Elementarschutz“ im Schreiben-Titel (nach Regel erlaubt);
    - der Platzhalter „Datum auswählen“ bei DE 320 px (das Kalendersymbol sitzt im Innenabstand; auf dem Bild ganz lesbar).
  - Bei langen Seiten zusätzlich das untere Ende aufgenommen (DE, FR).
  - Danke-Hinweis: Er erschien im Durchlauf nicht, weil sein Zustand in der Pro-Datei steht. Darum habe ich ihn mit demselben Aufbau wie `zeigeMeldung` und den echten Texten `pro.dankTitel`/`pro.dankText` gezeigt: 30 von 30 ohne Befund (5 Sprachen × 3 Breiten × normal/200 %). Bilder DE und FR 320/200 % angesehen. Wann er erscheint, ist nur über die Tests geprüft.
  - **Bilder angesehen:** Liste, Bearbeiten, Pro-Fenster, Daten-Bereich mit Fußzeile und Erinnerung (FR 320/200 %), Liste und Daten-Bereich (DE 320/200 % und 390/100 %), Kein-Mailprogramm (PT 320/200 %), Start-Hinweis (ES 320/200 %), Platzhalter-Ausschnitte (DE).

**F. Weiche Trennzeichen: 40 von 40 (DE, PT, ES mit großer Schrift)**
- Kein U+00AD in Kündigungsschreiben, Nachfass, Mail-Betreff und -Text, Teilen-Aufrufen, PDF-Dateien, Sicherungs-JSON, abos.json, Sicherheitskopie und pro-status.
- Weiterempfehlen-Text ohne Preis und ohne „kostenlos“.

**G. Android**
- `:app:compileDebugJavaWithJavac --rerun`: erfolgreich, ohne Warnungen.
- Zusammengeführtes Manifest: RECEIVE_BOOT_COMPLETED, WAKE_LOCK, POST_NOTIFICATIONS, BILLING, ACCESS_NETWORK_STATE (Billing), DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION (androidx.core, nur für die App). Kein INTERNET.
- Einzige neue Manifest-Angabe ist die `<queries>`-Abfrage für `mailto`.
- `MainActivity` registriert die Plugins.
- `MailSicherungPlugin`: PendingIntent mit FLAG_MUTABLE und `setPackage`, Empfänger RECEIVER_NOT_EXPORTED mit eigener Kennung, abgemeldet beim Aufräumen und in `handleOnDestroy`, 1500 ms Wartezeit.
- `StoreSeitePlugin`: `market://`, ersatzweise die Webadresse.
- Keine Google-Bewertungsbibliothek.

**H. iPhone (gelesen, nicht kompiliert)**
- `MailSicherungPlugin.swift`, `BewertungPlugin.swift` und `StoreSeitePlugin.swift` Zeile für Zeile gegen das Muster von `KaufPlugin.swift`: `@objc(Name)`, `CAPPlugin` und `CAPBridgedPlugin`, `identifier` und `jsName` gleich den JS-Namen (`MailSicherung`, `Bewertung`, `StoreSeite`), `pluginMethods`.
- UI-Aufrufe über `DispatchQueue.main.async`. `AppStore.requestReview(in:)` ab iOS 16, darunter `SKStoreReviewController`.
- `SceneDelegate` registriert alle 5 Plugins. `project.pbxproj` enthält 12 neue Einträge (BuildFile, FileRef, Gruppe, Sources).
- iOS-Mindestversion 15.0, Swift 5.0.
- Beim Lesen kein Fehler gefunden.

**I. Store-Texte**
- Alle 35 Felder nachgezählt. Jede Angabe im Dokument stimmt, alle liegen unter den Grenzen:
  - Apple: Name 30, Untertitel 30, Werbetext 170, Beschreibung 4000, Schlüsselwörter höchstens 100 (DE 97, EN 98, ES 98, FR 96, PT 100 Byte).
  - Google: Titel 30, Kurzbeschreibung 80, Beschreibung 4000, Neuigkeiten 500 (höchstens 403).
  - Grenzen heute bei Apple (Produktseite) und Google (Hilfe zum Store-Eintrag) nachgesehen.
- Keine Marke, kein Preis, kein „kostenlos/free/gratis/gratuit“.
- 45 zitierte Knopf- und Kartentexte gegen die App geprüft: alle vorhanden.
- Funktionsangaben gegen den Code geprüft: 7 Tage Frist, 3 Tage Probe, 14 Tage Nachfrage, 62 Währungen.

**J. Webseite (beide Zweige als getrennte Arbeitskopien außerhalb des Projekts)**
- `tsc --noEmit`: 0 Fehler. `vite build`: erfolgreich in beiden Zweigen. Nur Hinweise zu Paketgröße und einer ignorierten Option, keine Fehler.
- Texte: Datenschutz, Funktionen und FAQ in 5 Sprachen gegen die App 2.2.0 geprüft. Gleicher Aufbau in allen Sprachen (9 Abschnitte, 18 Absätze in Abschnitt 4; 172 bzw. 179 Schlüssel).
- Alle zitierten App-Texte gefunden, außer Fund 14. Die übrigen Zitate sind Store-Abzeichen.
- Kein U+00AD in den Rechtstexten. In resources.ts steht es nur gewollt („wieder­kehrenden“, laut Fix 1).
- Ansichten: Startseite (alle Aufklapp-Karten offen), Datenschutz, Impressum, 404, Kontaktfenster und Sprachmenü, je 5 Sprachen × 320/360/390 × normal/200 %.
  - kostenlos-pro: 120 von 120 Seitenansichten ohne Befund.
  - datenschutz-2.2.0: ebenfalls 120 von 120 Seitenansichten ohne Befund.
  - Kontaktfenster bei 200 %: Fund 13. Die übrigen Meldungen sind Messfehler (Text nur für Screenreader; Menü und Fenster liegen gewollt über der Seite).
  - **Bilder angesehen:** Startseite, FAQ und Datenschutz (FR 320/200 %), Kontaktfenster (DE 320/200 %).
- Der Hauptordner der Webseite stand vorher und nachher auf `datenschutz-2.1.0`, ohne Änderungen.

## Nicht geprüft

- **Echte Geräte:** nichts auf einem Android-Handy oder iPhone installiert. Kein Xcode, die Swift-Plugins sind nur gelesen und nie kompiliert.
- **Echte Systemschrift:** 200 % ist im Browser über die Schriftgröße der Seite nachgestellt. Android-`textZoom` und iOS Dynamic Type können anders wirken.
- **Silbentrennung im Browser:** Der Prüf-Chrome hat kein Trennwörterbuch (selbst getestet: `hyphens:auto` trennt dort nichts). Wie die Webseite bei 200 % mit Wörterbuch trennt, ist offen. Die festen Trennstellen der App sind geprüft.
- **Mail-Apps, Teilen-Menü, Store-Seiten, Bewertungsfenster, Kauf:** nur mit nachgebildeten Antworten geprüft. Nicht geprüft ist, ob das Abbrechen des Teilen-Menüs auf dem Handy als Sicherung „(als Datei)“ gezählt wird.
- **Mitteilungen um 9:00:** Plan geprüft, nicht ihr Erscheinen.
- **Screenreader** (TalkBack und VoiceOver).
- **Store-Konsolen:** nichts eingetragen, also nicht geprüft, ob die Konsole beim Speichern anders zählt.
- **Webseite live:** nicht aufgerufen. Fund 13 ist aus dem Zweig `datenschutz-2.1.0` geschlossen: `dialog.tsx` ist gleich.

## Für Jens: nur am echten Handy prüfbar

**Android**
1. Mit 2 Mail-Apps „Per E-Mail sichern“ tippen und in der Auswahl die Home-Taste drücken. „Letzte Sicherung“ darf sich nicht ändern.
2. Dasselbe, aber eine Mail-App wählen. Danach soll „Letzte Sicherung: heute (per E-Mail)“ stehen.
3. Mit nur einer Mail-App: Sie öffnet sich direkt, und die Sicherung zählt.
4. Ohne Mail-App: Meldung, dann „Teilen-Menü öffnen“. Danach im Teilen-Menü abbrechen und schauen, ob trotzdem „Letzte Sicherung: heute“ steht.
5. Die Schrift in den Einstellungen ganz groß stellen und alle Seiten durchsehen: Liste, Bearbeiten, Hilfe, Pro-Fenster, Schreiben.
6. „App bewerten“ öffnet den Play Store bei der App. „App weiterempfehlen“ öffnet das Teilen-Menü mit Text und Webadresse.
7. Ein Abo als gekündigt markieren, die Uhr 14 Tage vorstellen, App öffnen: Die Frage kommt. Um 9:00 kommt die Mitteilung.
8. Update über 2.1.0 mit vorhandenen Daten installieren: Pro bleibt, und es kommt höchstens ein Hinweis (siehe Fund 1).

**iPhone**
1. Mit eingerichteter Mail-App „Per E-Mail sichern“: Das Mailfenster mit Anhang erscheint. Senden zählt, „Abbrechen“ nicht, „Entwurf sichern“ nicht.
2. Ohne eingerichtete Mail-App: Meldung, dann das Teilen-Menü.
3. Bei Dynamic Type „sehr groß“ alle Seiten durchsehen.
4. Bewertungsfenster: erscheint nur ab 3 Einträgen und 21 Tagen. Apple zeigt es eventuell nicht, das ist normal.
5. „App bewerten“ öffnet den App Store bei der App.
6. Mitteilung „Bestätigung da?“ um 9:00, wie bei Android Punkt 7.
7. Update über 2.1.0 (gekauft vor dem 11.01.2027): Pro bleibt.
8. Die drei neuen Plugins in Xcode bzw. Codemagic bauen. Sie sind hier nur gelesen.

**Webseite, auf beiden Handys:** Die Systemschrift groß stellen, unten auf „Kontakt“ tippen. Ist der Titel „Kontakt“ oben zu sehen und lässt sich das Fenster schließen? (Fund 13)
