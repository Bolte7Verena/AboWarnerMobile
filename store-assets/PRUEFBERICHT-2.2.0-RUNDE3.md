# Prüfbericht Abo-Warner Pro 2.2.0, Runde 3

Stand 24.12.2026 · Prüferin: Lilly (unabhängig)
- App: Zweig `update-2.2.0` (1583538), Paket `builds/AboWarnerPro-2.2.0-release-vc9.aab`
- Webseite: `datenschutz-2.1.0` (a03c6ee, live), `datenschutz-2.2.0` (1204740), `kostenlos-pro` (a54d739)

## Ergebnis

- **App und Paket vc9: keine Funde.** Nach meiner Prüfung kann vc9 eingereicht werden.
- **Store-Texte: keine Funde.**
- **Webseite: 1 Fund, Klasse B.** Er betrifft nur den Live-Zweig `datenschutz-2.1.0`. In `datenschutz-2.2.0` und `kostenlos-pro` ist er behoben. Das Einreichen der App hält er nicht auf.
- **Alle 18 Funde aus Runde 2 sind behoben.** Ich habe jeden selbst nachgeprüft, siehe unten.
- Alle vier Testläufe sind grün: `npm test` 516/516, `pruefen-220` 469/469, `pruefen-220b` 582/582, `pruefen-fix1` 122/122.

Geändert habe ich nichts: keinen Code, keine Texte, kein Paket, nichts committet, gepusht oder hochgeladen. Codemagic habe ich nicht gestartet. Die einzige neue Datei ist dieser Bericht. `www/` habe ich mit `npm run build` aus dem aktuellen `src` neu gebaut. Das ist Bauausgabe und steht in `.gitignore`. Meine Prüfskripte und Bilder lagen nur in einem Temp-Ordner und sind gelöscht.

---

## Funde

### A: verhindert das Einreichen oder schadet dem Nutzer

Keine.

### B: sichtbarer Fehler

**1. Webseite live (`datenschutz-2.1.0`): Bei 320 px und normaler Schrift ragen zwei deutsche Überschriften über den Rand**
- Stelle:
  - `/datenschutz`: Überschrift „Datenschutzerklärung“, `src/components/LegalPageLayout.tsx` 63 (`text-3xl`, ohne Umbruch langer Wörter).
  - `/de`: Abschlusskarte „Bring Ordnung in deine wiederkehrenden Ausgaben.“ (`h2 … text-3xl`). Das Wort „wiederkehrenden“ endet bei 305 px, die Karte schneidet bei 296 px ab.
- Auslöser: Sprache Deutsch, Bildschirm 320 px breit, Schrift 100 %. Ich habe das zweimal nachgestellt, mit fertig geladener Schrift. Bei 360 und 390 px tritt es nicht auf, in den anderen Sprachen auch nicht.
- Was man sieht:
  - Datenschutz: Die Seite wird 332 statt 320 px breit. Auf dem Bild endet die Überschrift mit „Datenschutzerklärun“, das „g“ fehlt.
  - Startseite: In der Karte ist das Wort abgeschnitten („wiederkehrende…“).
- Folge für den Nutzer: Auf kleinen Handys (320 px) sieht die Live-Seite fehlerhaft aus. Auf der Datenschutzseite lässt sie sich seitlich verschieben.
- Stand:
  - In `datenschutz-2.2.0` und `kostenlos-pro` ist beides behoben: `overflow-wrap: break-word` in `styles.css` und eine weiche Trennstelle in „wieder­kehrenden“ (Commit bd9d409 und 77449cc). Dort meldet die Prüfung bei 320 px nichts.
  - Erwähnt ist der Fehler nur in der Commit-Nachricht von bd9d409 („vorher live: … 12 px zu breit“). In der FUNKTIONSLISTE steht als offener Punkt für 2.1.0 nur der Fall bei 200 % (Zeile 462).
- Lösung: Sobald `datenschutz-2.2.0` oder `kostenlos-pro` veröffentlicht wird, ist der Fehler weg. Bleibt 2.1.0 länger live, die beiden Änderungen von bd9d409/77449cc auch dort übernehmen. Den offenen Punkt in der FUNKTIONSLISTE um „auch bei 100 %, nur DE 320 px“ ergänzen.

### C: Kleinigkeit

Keine.

---

## Bekannt, nur bestätigt

- **`datenschutz-2.1.0` ist bei 200 % breiter als der Bildschirm.** Bestätigt:
  - `/datenschutz` und `/impressum` in allen 5 Sprachen bei 320, 360 und 390 px, außer EN 390 px (dort ohne Befund);
  - die Startseite in allen 5 Sprachen bei 320, 360 und 390 px.
  - Das Kontaktfenster wird dadurch bei 200 % ebenso breit (534–554 px), wie in FUNKTIONSLISTE Zeile 462 vermerkt. Oberkante und Höhe stimmen dort, seit `dialog.tsx` auch auf 2.1.0 übernommen wurde (6c562e7): Das Fenster beginnt im Bildschirm und lässt sich scrollen.

---

## Vermutungen, Hinweise und Geschmackssachen (keine Funde)

1. **`datenschutz-2.2.0` wirbt noch mit „Einmalkauf 4,99 €“.** Die Startseite von `datenschutz-2.2.0` beschreibt das alte Bezahlmodell, wie live. `kostenlos-pro` enthält die neuen Texte. Wird nach dem 26.12. `datenschutz-2.2.0` statt `kostenlos-pro` veröffentlicht, widerspricht die Webseite der App für Android-Neunutzer. Welcher Zweig veröffentlicht wird, ist eine Entscheidung, kein Fehler.
2. **Der „Tag danach“ zählt noch bis 12:00 UTC.** Die Stichtage gelten bis 27.12.2026 bzw. 11.01.2027 jeweils 12:00 UTC. So bleibt „einschließlich“ in jeder Zeitzone erfüllt, und so ist es dokumentiert. Wer in Berlin am 27.12. vor 13:00 installiert, bekommt also noch Pro (gemessen: 12:59 Pro, 13:01 kostenlos). Das ist gewollt und großzügig.
3. **Android-Bestandsnutzer, die ohne Google-Sicherung neu installieren, verlieren Pro.** Das ist bekannt, und die Hilfe nennt die Kontaktadresse. Ich nenne es nur, weil es nach dem Stichtag Rückfragen geben kann.
4. **Nachfass-Schreiben:** Als Datum der Kündigung nennt es den Tag, an dem in der App „gekündigt“ eingetragen wurde. Das ist nicht unbedingt der Tag, an dem das Schreiben abgeschickt wurde. Der Nutzer kann das Schreiben vor dem Versand prüfen.
5. **Ersparniszeile:** „…sobald alle gekündigten Verträge beendet sind“ steht auch dann, wenn einige schon beendet sind. Das stimmt, ist aber weniger genau, als es sein könnte. Die Hilfe beschreibt es genau so (Fund 2 aus Runde 2).
6. **Platzhalter „Datum auswählen“ (Probeabo, DE, 320 px):** Die Layout-Prüfung meldet, dass der Text 9 px in den rechten Innenabstand ragt. Auf dem Bild ist er ganz lesbar und überdeckt das Kalendersymbol nicht. Das werte ich als Fehlalarm.
7. **Kontaktfenster der Webseite:** Die Layout-Prüfung meldet dort immer das unsichtbare Vorleser-Wort „Schließen“ als abgeschnitten. Bei 200 % meldet sie außerdem „überdeckt“ zwischen Fenster und Seite dahinter. Mit ausgeblendeter Seite dahinter sind es in `datenschutz-2.2.0` und `kostenlos-pro` 60/60 ohne Befund. Das Werkzeug kennt die Fensterebene nicht, wie in Bericht Fix 2 vermerkt.

---

## Die 18 Funde aus Runde 2

Alles habe ich erst selbst geprüft und danach mit Bericht Fix 2 verglichen.

| Nr. | Fund | Behoben? | Selbst geprüft |
|---|---|---|---|
| 1 | Nach dem Update „noch nicht gesichert“ | Ja | Update 2.1.0 → 2.2.0 im Browser: Einträge byte-gleich, beim ersten Start keine Erinnerung, Beginn = jetzt. Nach 59 Tagen keine Erinnerung, nach 60 „Keine Sicherung vermerkt“ mit neutralem Text, „Später“ wirkt. In keiner Sprache steht „nicht gesichert“ oder „seit X Tagen“. |
| 2 | Hilfe Ersparnis | Ja | de.js 561: „Läuft ein gekündigter Vertrag noch, steht dort, wie viel du weniger zahlst, sobald alle beendet sind.“ Passt zur Meldung in der App. Die anderen 4 Sprachen sagen dasselbe. |
| 3 | Dateiname Nachfass-PDF | Ja | `datei.nachfass` in allen 5 Sprachen: „Bitte-um-…“ / „Request-…“ / „Solicitud-…“ / „Demande-…“ / „Pedido-…“ |
| 4 | Groß nach Doppelpunkt (EN/ES/FR/PT) | Ja | Hilfe durchsucht: Nach „:“ bzw. „ :“ folgt nur noch klein. Groß steht nur nach Fragezeichen („Any questions? Tap …“) und in Platzhaltern. |
| 5 | „z. B.“ / „z.B.“ | Ja | de.js: 0 × „z. B.“, 14 × „z.B.“. Webseite legal-texts: 0 × „z. B.“ in allen 3 Zweigen. |
| 6 | „Abos suchen…“ | Ja | „Abos suchen …“. Der Platzhalter ist bei 320 px ganz lesbar, die Prüfung meldet nichts. |
| 7 | Datenschutz-Begriffe FR/ES/PT | Ja | FR 5 × „stockage local“, kein „mémoire locale“. „fréquence/frecuencia/frequência“, keine „périodicité“ usw. PT „guarda localmente apenas …“. |
| 8 | PT „nada para o backup“ | Ja | pt.js 182 wie vorgeschlagen |
| 9 | Hilfe-Schritte zu lang | Ja | Selbst gezählt in 5 Sprachen: 12 Fragen, höchstens 4 Schritte, keine Semikolons. Alle Querverweise und zitierten Knöpfe gibt es in der App. |
| 10 | EN „not even us“ | Ja | en.js 487 „no one, including us, can bring …“ |
| 11 | FR-Store „vers vous-même“ | Ja | Store-Text Zeile 367 „à votre propre adresse“ |
| 12 | FR-Store „annuler une résiliation“ | Ja | Zeile 363 und 392 „revenir sur une résiliation“, passt zum Knopf „Revenir sur la résiliation“ |
| 13 | Kontaktfenster bei 200 % | Ja | `dialog.tsx` 45 mit `max-h-[calc(100dvh-2rem)] overflow-y-auto` in allen 3 Zweigen. Gemessen in 5 Sprachen × 320/360/390 × 100/200 %: Oberkante ≥ 0, Unterkante im Bildschirm, Titel und × sichtbar. Bilder angesehen (DE, FR 320 px, 200 %). |
| 14 | FR-FAQ Mehrzahl | Ja | „Les abonnements résiliables à tout moment n’ont pas de rappel de délai“ (2.2.0, kostenlos-pro) |
| 15 | „Mail-Programm“ Webseite | Ja | 0 Treffer in allen 3 Zweigen. Im Fenster steht „Öffnet sich kein Mailprogramm“. |
| 16 | Layout-Werkzeug sieht Überlauf nicht | Ja | Eigene Testseiten bei 320 px: `nowrap`-Titel rot (0..733), langes Wort bei 200 % rot (0..528), Text im 200-px-Kasten mit `overflow:hidden` rot, `aria-hidden` nicht gemeldet, saubere Seite nicht gemeldet. Der Fund 1 oben wurde genau mit dieser neuen Regel gefunden. |
| 17 | UTF-16 ohne BOM mit Leerraum | Ja | Im Browser: UTF-16BE ohne BOM mit Zeilenumbruch davor wird richtig gelesen. UTF-16LE mit BOM und Windows-1252 ebenso. |
| 18 | Vorgestellte Uhr | Ja | Mit `sicherungsstand.js` nachgestellt: Sicherung +74 Tage und „Später“ bis +4 Jahre werden auf jetzt bzw. +14 Tage begrenzt. 10 Tage später steht „vor 10 Tagen“, nach 61 Tagen mit Änderung kommt die Erinnerung. Eigene Fristenprüfung in 8 Zeitzonen. |

Abgleich mit Bericht Fix 2: Die Angaben stimmen mit meinen Ergebnissen überein. Seit Fix 2 ist ein Test dazugekommen (515 → 516). Die Commits im Live-Zweig (6c562e7, 6e20ca3, ccff0cc, a03c6ee) stehen nicht im Fix-2-Bericht, wohl aber im Paket-Bericht.

---

## Was geprüft wurde

**1. App (headless Chrome gegen `www`, Plugins nachgebaut; eigener Ablauf 131/131, ohne Seitenfehler)**
- Anlegen, Bearbeiten (1.234,50), Löschen mit Rückfrage. Suche mit gefilterten Summen. Probeabo. Farben und Legende. Hilfe, Kontakt, Sprachwahl.
- Kündigen über das Schreiben: Vertragsende-Vorschlag ist der Tag vor der Zahlung, Meldung mit Ersparnis und „In 14 Tagen …“. Zurücknehmen mit Rückfrage. Eine gelöschte Kündigung bleibt in der Ersparnis.
- Bestätigung: Nachfrage nach 14 Tagen beim Start. „Später“ fragt nach 7 Tagen wieder. „Nein“ öffnet das Nachfass-Schreiben und fragt nach 14 Tagen wieder. Haken setzen und entfernen.
- Summen und Währungen in 5 Sprachen auf den Bildern (z.B. FR 161,12 € / 1 933,40 €, Ersparnis 200,00 €).
- Kauf:
  - Gratisgrenze 3: Beim 4. Eintrag kommt das Pro-Fenster mit 4,99 €.
  - Kauf abgebrochen: bleibt kostenlos.
  - Kauf: Pro, Danke-Meldung, der Kauf bleibt nach dem Neustart erhalten.
  - „Käufe wiederherstellen“ ohne Kauf: Meldung zum Konto.
  - Geschenktes Pro (Altdaten): Danke-Hinweis einmal und nur dann.
- Stichtage, je am Tag davor, am Tag selbst und am Tag danach (Logik und Oberfläche):
  - Android: 25.12. und 26.12. Pro (auch UTC−12, 23:59). 27.12. Berlin 12:59 Pro, 13:01 kostenlos. Kiritimati 27.12. 23:00 Pro. 28.12. kostenlos.
  - iPhone: 09.01. und 10.01. Pro. 11.01. Berlin 12:59 Pro, 13:01 kostenlos. Sandbox/TestFlight kostenlos. Fehlender Beleg gilt als Pro.
- Fristen und Erinnerungen, 26 Fälle in 8 Zeitzonen (Berlin, New York, Los Angeles, São Paulo, Tokio, Auckland, Kiritimati, Pago Pago), alle richtig:
  - Monatsende, 29.02., Jahreswechsel.
  - Zeitumstellung im Frühjahr und Herbst, mit Farbwechsel um 23:59 / 00:00.
  - Mitteilung um 9:00 Ortszeit.
  - +14 / +7 Tage über Zeitumstellung, Jahreswechsel und Schaltjahr.
  - Sicherung 59/60 Tage, „Später“ 14 Tage.
- Daten:
  - Update 2.1.0 → 2.2.0 ohne Verlust.
  - Sicherung als Datei und per Mail: zählt nur bei Erfolg, Abbruch und Entwurf zählen nicht. Betreff mit Datum.
  - Wiederherstellen mit Rückfrage. Abgelehnt werden mit Meldung, ohne etwas zu ändern: kaputte Datei, fremde Datei, leere Datei, `[]`, PDF, PNG, 6 MB und teilweise ungültige Einträge.
  - UTF-16 und Windows-1252 werden gelesen. Das Archiv wird nicht doppelt gezählt.
  - Kostenlos mit 5 wiederhergestellten Einträgen: Statuszeile über der Grenze, Neuanlage führt zum Pro-Fenster.
- Sprachen: de und en ganz gelesen. es, fr und pt: alle 2.2.0-Texte, Hilfe und Datenschutz ganz gelesen. Schlüssel und Platzhalter sind in allen 5 gleich. Keine sachlichen Fehler gefunden.
- Ansicht: 5 Sprachen × 320/360/390 px × 100/200 %, mit Liste, Neu (mit Probeabo), Bearbeiten, Schreiben, Hilfe, Datenschutz, Kontakt und Sprachwahl. Ergebnis 238/240, die 2 Treffer sind Hinweis 6. Dazu 189 Bildausschnitte angesehen.

**2. Paket vc9**
- SHA-256 `f409158116b93fb373b4ab339b892b58afcf1e83c836a918368e8bd82495e2ab`, gleich `BERICHT-2.2.0-PAKET.md`. Archiv fehlerfrei, 472 Dateien.
- versionCode 9, versionName 2.2.0, minSdk 24, targetSdk 36, nicht debuggable.
- Berechtigungen: RECEIVE_BOOT_COMPLETED, WAKE_LOCK, POST_NOTIFICATIONS, BILLING, ACCESS_NETWORK_STATE und die interne DYNAMIC_RECEIVER-Berechtigung. **Kein INTERNET.** queries: Kamera und `mailto`.
- Signatur: dasselbe Upload-Zertifikat wie vc8 (SHA-256 19:72:C2:4C…:22:04:2B).
- Web-Teil byte-gleich mit einem frischen Bau aus `src`. Nur `cordova.js` und `cordova_plugins.js` kommen dazu, wie erwartet. Beide Stichtage sind drin.
- Kauf-Test aus: versionName ohne `-kauftest`, KAUF_TEST durch R8 entfernt.
- Keine Test-Reste: kein `__antwort`, `AWP_TEST`, `kauftest`, `127.0.0.1`, `:4173`, `__test_cfg`, `fonts.googleapis`. Die Test-Fußzeile ist ausgeschaltet. Keine alte Adresse, die einzige Mailadresse ist kontakt@appvektor.com.

**3. Store-Texte `store-texte-2.2.0.md`**
- Alle Felder innerhalb der Grenzen, z.B. EN-Kurzbeschreibung 80/80, PT-Schlüsselwörter 100/100, FR-Schlüsselwörter 96 Byte.
- 37 Punkte je Sprache. Jeder zitierte Knopf und Begriff steht so in der App. Die Aussagen stimmen mit der App überein.
- Keine echten Marken außer den Plattform- und Store-Namen.

**4. Webseite, alle 3 Zweige (Arbeitskopien, Hauptordner blieb auf `datenschutz-2.1.0`)**
- `tsc --noEmit` und `vite build` fehlerfrei.
- Datenschutz DE ganz gelesen und mit der App verglichen (2.2.0). In 5 Sprachen gleich aufgebaut. legal-texts in 2.2.0 und kostenlos-pro sind identisch. Funktions- und FAQ-Texte in kostenlos-pro passen zur App.
- Ansicht: Startseite, `/datenschutz`, `/impressum` und Kontaktfenster, je 5 Sprachen × 320/360/390 × 100/200 %, mit der neuen Layout-Prüfung:
  - `datenschutz-2.2.0` und `kostenlos-pro`: alle 90 Seitenansichten je Zweig ohne Befund, Kontaktfenster 60/60.
  - `datenschutz-2.1.0`: Fund 1 sowie das bekannte Problem bei 200 %.
  - Keine Skriptfehler.
- Links: App Store, Google Play, appvektor.com, wieticktkiwirklich.com, Instagram und TikTok antworten mit 200. `/de` `/en` `/es` `/fr` `/pt` `/datenschutz` `/impressum` antworten mit 200, eine unbekannte Adresse mit 404. Die Sprungmarken `#features` `#benefits` `#faq` `#cta` `#top` sind als Links da. Ob jedes Ziel existiert, habe ich nicht einzeln geprüft.

**5. Tests:** `npm test` 516/516, `tools/pruefen-220.mjs` 469/469, `tools/pruefen-220b.mjs` 582/582, `tools/pruefen-fix1.mjs` 122/122, je einmal komplett.

---

## Was nicht geprüft werden konnte

- **Echte Geräte:** kein Android-Handy und kein iPhone. Nicht geprüft sind deshalb: das Update aus dem Store, echte Mitteilungen zur Uhrzeit, der Neustart des Geräts (Boot-Empfänger) und die echte Systemschriftgröße. Große Schrift habe ich nur als 200 % im Browser geprüft.
- **Native Teile:** echter Kauf und Wiederherstellen über Google Play und Apple, die echte Mail-App mit Anhang, die Store-Seite und „Bewerten“. Im Browser waren die Plugins nachgebaut.
- **Foto einlesen:** Die Texterkennung (Tesseract/Vision) läuft nur nativ. Im Browser ist sie nicht prüfbar.
- **PDF:** Übersicht und Schreiben nur über die vorhandenen Tests (`brief-pdf`, `uebersicht-pdf` usw.). Die Dateien habe ich nicht angesehen.
- **iOS-Paket:** kein Xcode hier. Ein iOS-Build lag nicht vor (iOS bleibt bei 2.1.0 Build 7).
- **Play Console / App Store Connect:** nichts angesehen, nichts eingetragen.
- **Webseite live im Netz:** Ich habe die drei Zweige lokal (`vite dev`) geprüft, nicht abo-warner-pro.com selbst. Der Cloudflare-Worker-Bau (`vite preview`) lief lokal nicht (fehlende Server-Datei des Ziels). Geprüft habe ich deshalb den Entwicklungsserver.
