# Bericht: Store-Bilder 2.1.0 neu erstellt

Stand: 22.12.2026 · Zweig `update-2.1.0` · App-Code und Paket vc6 unverändert · nichts hochgeladen, Codemagic nicht gestartet

## Anlass

Die bisherigen Bilder zeigten Fristen und Zahlungen aus Anfang Dezember 2026, die inzwischen abgelaufen sind. Alle Bilder wurden mit dem aktuellen App-Stand 2.1.0 neu erstellt und mit einer gestellten Uhr aufgenommen.

## Was gebraucht wird

**Apple:** Version 2.1.0 (PREPARE_FOR_SUBMISSION) wurde per App Store Connect API nur gelesen (`tools/apple-store-bilder-lesen.mjs`). Für de-DE, en-US, es-ES, fr-FR und pt-BR gibt es je Sprache:
- `APP_IPHONE_67` mit 8 Bildern, 1320 × 2868
- `APP_IPAD_PRO_3GEN_129` mit 7 Bildern, 2064 × 2752

Das sind 75 Bilder.

**Google:** Ermittelt aus store-screenshots/, den Unterlagen und der öffentlichen Store-Seite; die Google-API wurde nicht gelesen.
- de: 8 Handy-Bilder, 6 × 7"-Tablet und 6 × 10"-Tablet (20 auf der Store-Seite)
- en, es, fr, pt-BR: je 8 Handy-Bilder
- Vorstellungsgrafik 1024 × 500 in jeder Sprache
- Zuordnung in der Play Console: es-ES deckt auch es-419/es-US ab, fr-FR auch fr-CA, pt-BR auch pt-PT (wie bisher).

## So erstellt

- **Werkzeug:** `tools/store-bilder/lauf.mjs` mit `daten.mjs` und `ablegen.mjs`, abgeleitet aus `store-screenshots/_skript`.
  - Headless-Chrome über CDP auf dem lokalen `www/` (`npm run build`, `node serve.mjs`).
  - Aufruf: `AWP_BILD_HEUTE=2027-12-27 MIT_FILTER=1 node tools/store-bilder/lauf.mjs <ziel>`, danach `node tools/store-bilder/ablegen.mjs <roh> store-screenshots/2.1.0`.
- **Gestellte Uhr:** 27.12.2027. Damit verschieben sich die Musterdaten und die Browser-Zeit (`Date`).
  - Briefdatum: 27.12.2027
  - Früheste Frist und Zahlung: 01.01.2028; Probezeitende 02.01.2028
  - Späteste Daten: Kündigung bis 04.12.2028, Zahlung 07.06.2028
  - Statusleiste: iOS 9:41, Android 10:00
- **Motive und Reihenfolge wie bisher:**
  - iPhone und Google-Handy: 01 Übersicht · 02 Abo-Liste · 03 Kategoriefilter · 04 Abo anlegen · 05 Erinnerung · 06/07 Kündigungsschreiben · 08 Foto einlesen
  - iPad: wie iPhone, aber ein Bild Kündigungsschreiben, also 7 Bilder
  - Google-Tablets (de): 01 Übersicht, 02 Abo-Liste, 03 Abo anlegen, 04 Erinnerung, 05 Kündigungsschreiben, 06 Foto einlesen. Wie bisher sind das die iPad-Bilder ohne die oberen 64 px (Statusleiste), also 2064 × 2688. 7" und 10" sind identisch, wie bei 2.0.2.
- **Währung und Datum je Sprache:**
  - de/es/fr: EUR, TT.MM.JJJJ bzw. TT/MM/JJJJ
  - en: USD, MM/DD/YYYY
  - pt-BR: BRL (R$), DD/MM/AAAA
- **Musterdaten:** nur neutral, z. B. Fitnessstudio, Streaming-Abo, Cloud-Speicher, „… Beispiel/Exemplo/Exemple“, example.com.

## Automatische Prüfungen beim Lauf

- **Layout:** `bericht.json` meldet keine abgeschnittenen oder überlaufenden Texte (leer).
- **Marken:** 0 Treffer in 115 Rohbildern.
- **Deutsche Reste in fremden Sprachen:** 0.
- **Preis/„kostenlos“/„Einmalkauf“/„freischalten“/„unbegrenzt“ (5 Sprachen):** 6 Treffer, alle „Free trial“ im englischen Formular (Schalter für die Probezeit eines Abos, nicht der App-Preis). Das ist vor und nach der Umstellung auf kostenlos + Pro richtig, deshalb ist nichts geändert.
- **Dateien:** 132, alle mit richtiger Größe und als 24-Bit-RGB-PNG ohne Alpha (Farbtyp 2).
- **Tablets:** 7" und 10" sind byte-gleich. Ab Zeile 64 ist jedes Tablet-Bild pixelgleich mit dem de-iPad-Bild.

## Store-Regeln (geprüft 22.12.2026)

- **Apple:** iPhone 6,9" 1320 × 2868 und iPad 13" 2064 × 2752 sind die verlangten Größen. Kein Alpha.
- **Google Play:** Die Vorstellungsgrafik muss 1024 × 500 als JPEG oder 24-Bit-PNG ohne Alpha sein.
  - Screenshots: die längere Seite höchstens doppelt so lang wie die kürzere.
  - Handy 1080 × 1920 erfüllt das.
  - Tablet 2064 × 2688 erfüllt das ebenfalls; dieselbe Größe ist bei 2.0.2 schon im Store.
  - Für die genauen Tablet-Grenzen habe ich keine offizielle Google-Seite gefunden, nur Seiten Dritter. Vor dem Hochladen zeigt die Play Console selbst, ob sie die Bilder annimmt.

## Überschriften und Texte (vor/nach Umstellung auf kostenlos + Pro)

- In keinem Bild steht ein Preis der App, „kostenlos“, „Einmalkauf“, „Pro freischalten“ oder „unbegrenzt“.
- Im Browser ist der Pro-Bereich ausgeblendet; die Demo hat 9 Abos, die Gratis-Grenze ist 3.
- Die Überschriften lauten z. B. „Resumen de suscripciones – Todo bajo control“ / „Vue d’ensemble des abonnements – Tout sous contrôle“ / „Visão geral das assinaturas – Tudo sob controle“. Sie stimmen vor und nach der Umstellung.
- **Es musste kein Bild geändert werden.**

## Vorstellungsgrafiken

Die 5 vorhandenen Grafiken wurden angesehen und zunächst unverändert übernommen (am 22.12.2026 abends neu erstellt, siehe „Korrektur 22.12.2026 abends“):
- de „Alle Abos & Verträge im Blick.“
- en „All subscriptions & contracts at a glance.“
- es „Suscripciones y contratos a la vista.“
- fr „Abonnements et contrats bien en vue.“
- pt „Assinaturas e contratos à vista.“ (jetzt „Assinaturas e contratos sob controle.“)

Sie enthalten keinen Preis, kein Datum und keine Marke.

## Hinweise

1. **pt-BR „à vista“:** Das kann im Brasilianischen auch „bar/sofort bezahlt“ bedeuten. Ein Muttersprachler sollte prüfen, ob „em vista“ oder „sob controle“ besser passt. **Erledigt am 22.12.2026 abends:** neuer Text „sob controle“, siehe Korrektur unten.
2. **iPad-Bild 03 (Kategoriefilter) aller Sprachen:** Die Fußzeile zeigt „© 2026 AppVektor“. Das ist der eigene Anbietername aus der App, keine Frist. **Erledigt am 22.12.2026 abends:** Die Fußzeile wird nur bei der Aufnahme ausgeblendet, die App bleibt unverändert.
3. **Foto-Beispiel en/es/fr/pt:** Es zeigt die Nummern V-778899 / K-45678. Sie sind neutral und unverändert gegenüber den bisherigen Bildern.
4. **iPhone-Bild 08 und Google-Handy-Bild 08 (Foto einlesen):** Das Formular ist absichtlich nach unten gescrollt, damit die erkannten Felder sichtbar sind. Je nach Sprache ist der Fensterkopf aus dem Bild gescrollt. Das ist kein abgeschnittener Text.
5. **Google-Tablet-Bilder:** Wie bisher gibt es sie nur für de-DE. Die anderen Sprachen haben im Store keine Tablet-Bilder und bekommen auch jetzt keine.

## Nicht geprüft

- Nicht auf einem echten iPhone, iPad oder Android-Gerät aufgenommen: Die Bilder stammen aus dem Web-Teil im Chrome, mit nachgebauter Statusleiste (wie bei den bisherigen Bildern).
- Keine Muttersprachler für es, fr und pt-BR; die Rechtschreibung habe ich selbst gelesen.
- Play Console nicht geöffnet und Google-API nicht gelesen. Die Google-Liste stammt aus den Unterlagen und der öffentlichen Store-Seite.
- Nichts hochgeladen. Ob Apple und Google die Dateien annehmen, zeigt sich erst beim Hochladen.

## Ablage

- Bilder: `store-screenshots/2.1.0/apple/<sprache>/<gerät>/` und `store-screenshots/2.1.0/google/<sprache>/<gerät>/`. Dateinamen mit laufender Nummer in Store-Reihenfolge.
- **Die Bilder liegen nur lokal auf diesem Rechner, nicht auf GitHub.** `store-screenshots/` ist nicht eingecheckt.
- Auf GitHub liegen dieser Bericht, FUNKTIONSLISTE.md und die Werkzeuge (`tools/store-bilder/`, `tools/apple-store-bilder-lesen.mjs`). Die Werkzeuge enthalten keine Schlüssel; der Apple-Schlüssel wird nur über Umgebungsvariablen gelesen.

## Alle Bilder (132)

Spalte „OK“ bedeutet:
- einzeln angesehen
- Daten ab 01.01.2028, Briefdatum 27.12.2027
- richtige Sprache, Währung und Datumsformat
- kein Tippfehler gefunden
- nichts abgeschnitten
- keine Marke
- richtige Größe

Die Tablet-Bilder (de) sind Ausschnitte der angesehenen de-iPad-Bilder. Ein Tablet-Bild habe ich selbst angesehen, bei allen 12 wurde Pixelgleichheit nachgerechnet.

Pfade relativ zu `store-screenshots/2.1.0/`.

| Pfad | Größe (px) | OK |
|---|---|---|
| apple/de-DE/ipad-13_2064x2752/01_uebersicht.png | 2064×2752 | ✅ |
| apple/de-DE/ipad-13_2064x2752/02_abo-liste.png | 2064×2752 | ✅ |
| apple/de-DE/ipad-13_2064x2752/03_kategoriefilter.png | 2064×2752 | ✅ |
| apple/de-DE/ipad-13_2064x2752/04_abo-anlegen.png | 2064×2752 | ✅ |
| apple/de-DE/ipad-13_2064x2752/05_erinnerung.png | 2064×2752 | ✅ |
| apple/de-DE/ipad-13_2064x2752/06_kuendigungsschreiben.png | 2064×2752 | ✅ |
| apple/de-DE/ipad-13_2064x2752/07_foto-einlesen.png | 2064×2752 | ✅ |
| apple/de-DE/iphone-6.9_1320x2868/01_uebersicht.png | 1320×2868 | ✅ |
| apple/de-DE/iphone-6.9_1320x2868/02_abo-liste.png | 1320×2868 | ✅ |
| apple/de-DE/iphone-6.9_1320x2868/03_kategoriefilter.png | 1320×2868 | ✅ |
| apple/de-DE/iphone-6.9_1320x2868/04_abo-anlegen.png | 1320×2868 | ✅ |
| apple/de-DE/iphone-6.9_1320x2868/05_erinnerung.png | 1320×2868 | ✅ |
| apple/de-DE/iphone-6.9_1320x2868/06_kuendigungsschreiben-1.png | 1320×2868 | ✅ |
| apple/de-DE/iphone-6.9_1320x2868/07_kuendigungsschreiben-2.png | 1320×2868 | ✅ |
| apple/de-DE/iphone-6.9_1320x2868/08_foto-einlesen.png | 1320×2868 | ✅ |
| apple/en-US/ipad-13_2064x2752/01_uebersicht.png | 2064×2752 | ✅ |
| apple/en-US/ipad-13_2064x2752/02_abo-liste.png | 2064×2752 | ✅ |
| apple/en-US/ipad-13_2064x2752/03_kategoriefilter.png | 2064×2752 | ✅ |
| apple/en-US/ipad-13_2064x2752/04_abo-anlegen.png | 2064×2752 | ✅ |
| apple/en-US/ipad-13_2064x2752/05_erinnerung.png | 2064×2752 | ✅ |
| apple/en-US/ipad-13_2064x2752/06_kuendigungsschreiben.png | 2064×2752 | ✅ |
| apple/en-US/ipad-13_2064x2752/07_foto-einlesen.png | 2064×2752 | ✅ |
| apple/en-US/iphone-6.9_1320x2868/01_uebersicht.png | 1320×2868 | ✅ |
| apple/en-US/iphone-6.9_1320x2868/02_abo-liste.png | 1320×2868 | ✅ |
| apple/en-US/iphone-6.9_1320x2868/03_kategoriefilter.png | 1320×2868 | ✅ |
| apple/en-US/iphone-6.9_1320x2868/04_abo-anlegen.png | 1320×2868 | ✅ |
| apple/en-US/iphone-6.9_1320x2868/05_erinnerung.png | 1320×2868 | ✅ |
| apple/en-US/iphone-6.9_1320x2868/06_kuendigungsschreiben-1.png | 1320×2868 | ✅ |
| apple/en-US/iphone-6.9_1320x2868/07_kuendigungsschreiben-2.png | 1320×2868 | ✅ |
| apple/en-US/iphone-6.9_1320x2868/08_foto-einlesen.png | 1320×2868 | ✅ |
| apple/es-ES/ipad-13_2064x2752/01_uebersicht.png | 2064×2752 | ✅ |
| apple/es-ES/ipad-13_2064x2752/02_abo-liste.png | 2064×2752 | ✅ |
| apple/es-ES/ipad-13_2064x2752/03_kategoriefilter.png | 2064×2752 | ✅ |
| apple/es-ES/ipad-13_2064x2752/04_abo-anlegen.png | 2064×2752 | ✅ |
| apple/es-ES/ipad-13_2064x2752/05_erinnerung.png | 2064×2752 | ✅ |
| apple/es-ES/ipad-13_2064x2752/06_kuendigungsschreiben.png | 2064×2752 | ✅ |
| apple/es-ES/ipad-13_2064x2752/07_foto-einlesen.png | 2064×2752 | ✅ |
| apple/es-ES/iphone-6.9_1320x2868/01_uebersicht.png | 1320×2868 | ✅ |
| apple/es-ES/iphone-6.9_1320x2868/02_abo-liste.png | 1320×2868 | ✅ |
| apple/es-ES/iphone-6.9_1320x2868/03_kategoriefilter.png | 1320×2868 | ✅ |
| apple/es-ES/iphone-6.9_1320x2868/04_abo-anlegen.png | 1320×2868 | ✅ |
| apple/es-ES/iphone-6.9_1320x2868/05_erinnerung.png | 1320×2868 | ✅ |
| apple/es-ES/iphone-6.9_1320x2868/06_kuendigungsschreiben-1.png | 1320×2868 | ✅ |
| apple/es-ES/iphone-6.9_1320x2868/07_kuendigungsschreiben-2.png | 1320×2868 | ✅ |
| apple/es-ES/iphone-6.9_1320x2868/08_foto-einlesen.png | 1320×2868 | ✅ |
| apple/fr-FR/ipad-13_2064x2752/01_uebersicht.png | 2064×2752 | ✅ |
| apple/fr-FR/ipad-13_2064x2752/02_abo-liste.png | 2064×2752 | ✅ |
| apple/fr-FR/ipad-13_2064x2752/03_kategoriefilter.png | 2064×2752 | ✅ |
| apple/fr-FR/ipad-13_2064x2752/04_abo-anlegen.png | 2064×2752 | ✅ |
| apple/fr-FR/ipad-13_2064x2752/05_erinnerung.png | 2064×2752 | ✅ |
| apple/fr-FR/ipad-13_2064x2752/06_kuendigungsschreiben.png | 2064×2752 | ✅ |
| apple/fr-FR/ipad-13_2064x2752/07_foto-einlesen.png | 2064×2752 | ✅ |
| apple/fr-FR/iphone-6.9_1320x2868/01_uebersicht.png | 1320×2868 | ✅ |
| apple/fr-FR/iphone-6.9_1320x2868/02_abo-liste.png | 1320×2868 | ✅ |
| apple/fr-FR/iphone-6.9_1320x2868/03_kategoriefilter.png | 1320×2868 | ✅ |
| apple/fr-FR/iphone-6.9_1320x2868/04_abo-anlegen.png | 1320×2868 | ✅ |
| apple/fr-FR/iphone-6.9_1320x2868/05_erinnerung.png | 1320×2868 | ✅ |
| apple/fr-FR/iphone-6.9_1320x2868/06_kuendigungsschreiben-1.png | 1320×2868 | ✅ |
| apple/fr-FR/iphone-6.9_1320x2868/07_kuendigungsschreiben-2.png | 1320×2868 | ✅ |
| apple/fr-FR/iphone-6.9_1320x2868/08_foto-einlesen.png | 1320×2868 | ✅ |
| apple/pt-BR/ipad-13_2064x2752/01_uebersicht.png | 2064×2752 | ✅ |
| apple/pt-BR/ipad-13_2064x2752/02_abo-liste.png | 2064×2752 | ✅ |
| apple/pt-BR/ipad-13_2064x2752/03_kategoriefilter.png | 2064×2752 | ✅ |
| apple/pt-BR/ipad-13_2064x2752/04_abo-anlegen.png | 2064×2752 | ✅ |
| apple/pt-BR/ipad-13_2064x2752/05_erinnerung.png | 2064×2752 | ✅ |
| apple/pt-BR/ipad-13_2064x2752/06_kuendigungsschreiben.png | 2064×2752 | ✅ |
| apple/pt-BR/ipad-13_2064x2752/07_foto-einlesen.png | 2064×2752 | ✅ |
| apple/pt-BR/iphone-6.9_1320x2868/01_uebersicht.png | 1320×2868 | ✅ |
| apple/pt-BR/iphone-6.9_1320x2868/02_abo-liste.png | 1320×2868 | ✅ |
| apple/pt-BR/iphone-6.9_1320x2868/03_kategoriefilter.png | 1320×2868 | ✅ |
| apple/pt-BR/iphone-6.9_1320x2868/04_abo-anlegen.png | 1320×2868 | ✅ |
| apple/pt-BR/iphone-6.9_1320x2868/05_erinnerung.png | 1320×2868 | ✅ |
| apple/pt-BR/iphone-6.9_1320x2868/06_kuendigungsschreiben-1.png | 1320×2868 | ✅ |
| apple/pt-BR/iphone-6.9_1320x2868/07_kuendigungsschreiben-2.png | 1320×2868 | ✅ |
| apple/pt-BR/iphone-6.9_1320x2868/08_foto-einlesen.png | 1320×2868 | ✅ |
| google/de-DE/handy_1080x1920/01_uebersicht.png | 1080×1920 | ✅ |
| google/de-DE/handy_1080x1920/02_abo-liste.png | 1080×1920 | ✅ |
| google/de-DE/handy_1080x1920/03_kategoriefilter.png | 1080×1920 | ✅ |
| google/de-DE/handy_1080x1920/04_abo-anlegen.png | 1080×1920 | ✅ |
| google/de-DE/handy_1080x1920/05_erinnerung.png | 1080×1920 | ✅ |
| google/de-DE/handy_1080x1920/06_kuendigungsschreiben-1.png | 1080×1920 | ✅ |
| google/de-DE/handy_1080x1920/07_kuendigungsschreiben-2.png | 1080×1920 | ✅ |
| google/de-DE/handy_1080x1920/08_foto-einlesen.png | 1080×1920 | ✅ |
| google/de-DE/tablet-10_2064x2688/01_uebersicht.png | 2064×2688 | ✅ |
| google/de-DE/tablet-10_2064x2688/02_abo-liste.png | 2064×2688 | ✅ |
| google/de-DE/tablet-10_2064x2688/03_abo-anlegen.png | 2064×2688 | ✅ |
| google/de-DE/tablet-10_2064x2688/04_erinnerung.png | 2064×2688 | ✅ |
| google/de-DE/tablet-10_2064x2688/05_kuendigungsschreiben.png | 2064×2688 | ✅ |
| google/de-DE/tablet-10_2064x2688/06_foto-einlesen.png | 2064×2688 | ✅ |
| google/de-DE/tablet-7_2064x2688/01_uebersicht.png | 2064×2688 | ✅ |
| google/de-DE/tablet-7_2064x2688/02_abo-liste.png | 2064×2688 | ✅ |
| google/de-DE/tablet-7_2064x2688/03_abo-anlegen.png | 2064×2688 | ✅ |
| google/de-DE/tablet-7_2064x2688/04_erinnerung.png | 2064×2688 | ✅ |
| google/de-DE/tablet-7_2064x2688/05_kuendigungsschreiben.png | 2064×2688 | ✅ |
| google/de-DE/tablet-7_2064x2688/06_foto-einlesen.png | 2064×2688 | ✅ |
| google/de-DE/vorstellungsgrafik_1024x500/01_vorstellungsgrafik.png | 1024×500 | ✅ |
| google/en-US/handy_1080x1920/01_uebersicht.png | 1080×1920 | ✅ |
| google/en-US/handy_1080x1920/02_abo-liste.png | 1080×1920 | ✅ |
| google/en-US/handy_1080x1920/03_kategoriefilter.png | 1080×1920 | ✅ |
| google/en-US/handy_1080x1920/04_abo-anlegen.png | 1080×1920 | ✅ |
| google/en-US/handy_1080x1920/05_erinnerung.png | 1080×1920 | ✅ |
| google/en-US/handy_1080x1920/06_kuendigungsschreiben-1.png | 1080×1920 | ✅ |
| google/en-US/handy_1080x1920/07_kuendigungsschreiben-2.png | 1080×1920 | ✅ |
| google/en-US/handy_1080x1920/08_foto-einlesen.png | 1080×1920 | ✅ |
| google/en-US/vorstellungsgrafik_1024x500/01_vorstellungsgrafik.png | 1024×500 | ✅ |
| google/es-ES/handy_1080x1920/01_uebersicht.png | 1080×1920 | ✅ |
| google/es-ES/handy_1080x1920/02_abo-liste.png | 1080×1920 | ✅ |
| google/es-ES/handy_1080x1920/03_kategoriefilter.png | 1080×1920 | ✅ |
| google/es-ES/handy_1080x1920/04_abo-anlegen.png | 1080×1920 | ✅ |
| google/es-ES/handy_1080x1920/05_erinnerung.png | 1080×1920 | ✅ |
| google/es-ES/handy_1080x1920/06_kuendigungsschreiben-1.png | 1080×1920 | ✅ |
| google/es-ES/handy_1080x1920/07_kuendigungsschreiben-2.png | 1080×1920 | ✅ |
| google/es-ES/handy_1080x1920/08_foto-einlesen.png | 1080×1920 | ✅ |
| google/es-ES/vorstellungsgrafik_1024x500/01_vorstellungsgrafik.png | 1024×500 | ✅ |
| google/fr-FR/handy_1080x1920/01_uebersicht.png | 1080×1920 | ✅ |
| google/fr-FR/handy_1080x1920/02_abo-liste.png | 1080×1920 | ✅ |
| google/fr-FR/handy_1080x1920/03_kategoriefilter.png | 1080×1920 | ✅ |
| google/fr-FR/handy_1080x1920/04_abo-anlegen.png | 1080×1920 | ✅ |
| google/fr-FR/handy_1080x1920/05_erinnerung.png | 1080×1920 | ✅ |
| google/fr-FR/handy_1080x1920/06_kuendigungsschreiben-1.png | 1080×1920 | ✅ |
| google/fr-FR/handy_1080x1920/07_kuendigungsschreiben-2.png | 1080×1920 | ✅ |
| google/fr-FR/handy_1080x1920/08_foto-einlesen.png | 1080×1920 | ✅ |
| google/fr-FR/vorstellungsgrafik_1024x500/01_vorstellungsgrafik.png | 1024×500 | ✅ |
| google/pt-BR/handy_1080x1920/01_uebersicht.png | 1080×1920 | ✅ |
| google/pt-BR/handy_1080x1920/02_abo-liste.png | 1080×1920 | ✅ |
| google/pt-BR/handy_1080x1920/03_kategoriefilter.png | 1080×1920 | ✅ |
| google/pt-BR/handy_1080x1920/04_abo-anlegen.png | 1080×1920 | ✅ |
| google/pt-BR/handy_1080x1920/05_erinnerung.png | 1080×1920 | ✅ |
| google/pt-BR/handy_1080x1920/06_kuendigungsschreiben-1.png | 1080×1920 | ✅ |
| google/pt-BR/handy_1080x1920/07_kuendigungsschreiben-2.png | 1080×1920 | ✅ |
| google/pt-BR/handy_1080x1920/08_foto-einlesen.png | 1080×1920 | ✅ |
| google/pt-BR/vorstellungsgrafik_1024x500/01_vorstellungsgrafik.png | 1024×500 | ✅ |

## Korrektur 22.12.2026 abends

Drei Korrekturen, zusammen 10 Bilder. App-Code (`src`, `www`) und Paket vc6 sind unverändert. Nichts hochgeladen, Codemagic nicht gestartet. Alle anderen 122 Bilder sind nicht angefasst.

### 1. Google-Vorstellungsgrafik, alle 5 Sprachen

- **Neues Werkzeug:** `tools/store-bilder/vorstellungsgrafik.mjs` erstellt die Grafik jetzt selbst (Chrome-Canvas, ohne Internet). `ablegen.mjs` kopiert sie nicht mehr. Fehlt sie, meldet es das.
- **Logo:** Es ist das AWP-Logo aus `src/app-icon.png`, nicht das alte Geldbörsen-Symbol. Es ist rund freigestellt: Schnitt bei Radius 470 von 480, also innerhalb des eigenen Randrings, mit weicher Kante (Antialiasing). Kein eckiger Kasten, kein heller oder ausgefranster Rand. Geprüft in 4-facher Vergrößerung.
- **Abstand:** Unterzeile zu Name vorher etwa 7 px, jetzt 32 px. Grundlinienabstand vorher 28 px, jetzt 54 px.
- **Ausrichtung:** Logo und Textblock sind gemeinsam waagerecht und senkrecht mittig.
- **Rand** (links/rechts/oben/unten, in px): de 89/90/118/118, en 70/70/118/118, es 89/90/118/118, fr 88/89/118/118, pt 89/90/118/118. Nichts ist abgeschnitten; das Werkzeug bricht ab, wenn ein Rand unter 56 px fällt.
- **Bleibt gleich:**
  - Hintergrund: Verlauf und Leuchten, aus der alten Grafik nachgemessen.
  - Farben und Name „Abo-Warner Pro“.
  - Schrift: Poppins Bold für den Namen, Inter Light für die Unterzeile. Beide liegen mit OFL-Lizenz in `tools/store-bilder/schriften/`.
  - Die Texte in de, en, es und fr sind wortgleich.
- **Format:** 1024 × 500, 24-Bit-PNG ohne Alpha (Farbtyp 2). Vom Werkzeug geprüft.

### 2. pt-BR-Text

- Neu: „Assinaturas e contratos sob controle.“ (vorher „à vista“).
- **Fundstellen „à vista“** (nur gemeldet, nichts geändert):
  - `store-assets/store-texte-2.1.0.md` Zeile 402, pt-BR-Werbetext (nur App Store): „Todas as suas assinaturas e contratos **à vista**: custos, prazos de cancelamento e lembretes. …“
    Laut FUNKTIONSLISTE wurde dieser Werbetext bereits in App Store Connect (pt-BR) eingetragen. Er steht dort also wahrscheinlich auch. Nicht in App Store Connect nachgesehen.
  - Portugiesische App-Texte `src/i18n/pt.js`: keine Fundstelle.
  - Zeile 222 der Store-Texte enthält das spanische „a la vista“. Das ist kein Portugiesisch und gehört nicht zu dieser Frage.

### 3. iPad-Bild 03_kategoriefilter, alle 5 Sprachen

- `tools/store-bilder/lauf.mjs` blendet die Fußzeile „© 2026 AppVektor“ nur für diese eine Aufnahme aus (`visibility: hidden`) und danach wieder ein. Die App selbst ist unverändert.
- Neu aufgenommen mit gestellter Uhr 27.12.2027, 2064 × 2752, Farbtyp 2.
- Gegenüber dem alten Bild unterscheiden sich nur die Zeilen der Fußzeile (Pixelvergleich, alle 5 Sprachen). Alles andere ist gleich.
- **„2026“ in den anderen Bildern:** Im Code der App gibt es zwei sichtbare Stellen mit „2026“.
  - Die Fußzeile.
  - Der Währungshinweis im Sprachdialog. Diesen Dialog öffnet keine Aufnahme.

  Alle Daten in den Bildern werden aus der gestellten Uhr berechnet (2027/2028). Beim Ansehen aller 132 Bilder in der ersten Runde stand „2026“ nur in der Fußzeile der 5 iPad-Bilder 03. Jetzt steht in keinem der 132 Bilder mehr „2026“, soweit Ansehen und Code-Prüfung das zeigen.

### Ersetzte Dateien (10)

| Datei | Größe | Angesehen |
|---|---|---|
| google/de-DE/vorstellungsgrafik_1024x500/01_vorstellungsgrafik.png | 1024×500 | ✅ |
| google/en-US/vorstellungsgrafik_1024x500/01_vorstellungsgrafik.png | 1024×500 | ✅ |
| google/es-ES/vorstellungsgrafik_1024x500/01_vorstellungsgrafik.png | 1024×500 | ✅ |
| google/fr-FR/vorstellungsgrafik_1024x500/01_vorstellungsgrafik.png | 1024×500 | ✅ |
| google/pt-BR/vorstellungsgrafik_1024x500/01_vorstellungsgrafik.png | 1024×500 | ✅ |
| apple/de-DE/ipad-13_2064x2752/03_kategoriefilter.png | 2064×2752 | ✅ |
| apple/en-US/ipad-13_2064x2752/03_kategoriefilter.png | 2064×2752 | ✅ |
| apple/es-ES/ipad-13_2064x2752/03_kategoriefilter.png | 2064×2752 | ✅ |
| apple/fr-FR/ipad-13_2064x2752/03_kategoriefilter.png | 2064×2752 | ✅ |
| apple/pt-BR/ipad-13_2064x2752/03_kategoriefilter.png | 2064×2752 | ✅ |

Jedes der 10 Bilder wurde einzeln in voller Größe angesehen. Es gab keinen Fehler.

### Nicht geprüft / Einschränkungen

- **Schrift und Hintergrund sind nachgebaut,** nicht aus der Originalvorlage: Das Werkzeug, mit dem die alte Grafik entstand, ist nicht auffindbar.
  - Die Schriften wurden durch Vermessen bestimmt.
  - Verlauf und Leuchten sind nachgemessen.
  - Im Bild sieht es gleich aus, ist aber nicht pixelgleich zur alten Grafik.
- **Kein Muttersprachler** hat „sob controle“ geprüft. Der Ausdruck ist aus der App bekannt („Tudo sob controle“).
- **„2026“ in den 132 Bildern** wurde nicht per Texterkennung geprüft (kein OCR-Werkzeug auf dem Rechner), sondern durch Ansehen und Code-Prüfung, siehe oben.
- **Unklare Abweichungen beim iPad-Neulauf:** Drei andere iPad-Bilder kamen byte-verschieden heraus (es 05_erinnerung, pt 02_abo-liste, pt 05_erinnerung). Die Ursache ist unklar und wurde nicht weiter untersucht. Diese Bilder wurden **nicht** verwendet; die alten bleiben.
- **Nichts hochgeladen.** Ob Google und Apple die Dateien annehmen, zeigt sich erst beim Hochladen.
- **Die Bilder liegen nur lokal.** `store-screenshots/` ist nicht eingecheckt.
