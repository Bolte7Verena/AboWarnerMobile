# Bericht: iOS-Kauf in TestFlight und App-Prüfung

Stand: 22.12.2026 · Lilly · Branch `update-2.1.0` (Stand 6d4cece)
Nur gelesen und geprüft. Am Code nichts geändert, nichts gebaut, nichts hochgeladen.

## Kurzfassung

- **TestFlight:** Tester bekommen Pro **nicht** automatisch. Der Code beachtet Apples Kaufbeleg in der Testumgebung nicht. Sie sehen das Kauf-Fenster beim 4. Eintrag.
- **Apples App-Prüfung:** Hier ist es **nicht ausgeschlossen**, dass der Prüfer automatisch Pro bekommt. Dann sieht er das Kauf-Fenster nie, und Apple lehnt ab (Regel 2.1). Ich halte das für einen **Punkt vor dem Einreichen**.
- **Vorschlag:** eine kleine Änderung in `src/pro.js`, etwa 5 Zeilen. Echte Käufer verlieren Pro dadurch nie (Frage 3).

## 1. Woran erkennt der Code einen Bestandskäufer?

`src/pro.js`, Funktion `werteStoreAus` (Zeilen 94–105). Die Daten liefert `KaufPlugin.swift`, Funktion `status` (Zeilen 67–94).

Ein iPhone-Nutzer ist **Bestandskäufer**, wenn einer dieser Wege zutrifft:

1. **Apples Kaufbeleg (`AppTransaction`, ab iOS 16):** Alle drei Bedingungen müssen erfüllt sein:
   - Apple hat den Beleg geprüft (`.verified`).
   - Die Umgebung ist genau der Text `"Production"`.
   - Das erste Kaufdatum liegt **vor dem Stichtag** (01.02.2027, 12:00 UTC) **oder** die erste Buildnummer ist **5 oder kleiner**.
2. **Daten einer älteren Version:** Beim ersten Start von 2.1.0 liegen schon Abos oder Einstellungen auf dem Gerät (`hatAltdaten`).

Einmal erkannt, bleibt das für immer gespeichert (`pro-status.json`).

Daneben gibt es zwei weitere Wege zu Pro, beide ohne Bestandskauf:

- **Gekauft:** Apple meldet einen gültigen Kauf von `pro_unbegrenzt`.
- **Unklar:** Der Beleg fehlt, ist fehlerhaft, kam nicht innerhalb von 15 Sekunden, oder das Gerät hat iOS 15. Dann gilt Pro, aber nur so lange, bis Apple antwortet. In diesem Zustand öffnet der 4. Eintrag **kein** Kauf-Fenster, und der Knopf „Unbegrenzt freischalten“ ist versteckt (`src/pro-dialog.js`, Zeilen 44 und 174–180).

## 2. Bekommen TestFlight-Tester und Apples Prüfer automatisch Pro?

**Was Apple sagt** (Doku, wörtlich geprüft):
- In der Testumgebung ist `originalAppVersion` immer „1.0“.
- Das erste Kaufdatum ist dort immer der **01.08.2013**.
- Apps aus TestFlight laufen immer in der Testumgebung.

Beide Werte würden also allein schon Pro ergeben: „1.0“ zählt als Build 1, und 2013 liegt vor dem Stichtag.

**TestFlight: nein.**
- Der Code nimmt den Beleg nur bei der Umgebung „Production“. In TestFlight ist sie „Sandbox“, und Apple dokumentiert das.
- Getestet in `tests/pro.test.js` (Zeile 253) und `tests/pro-pruefung.test.js` (Fall I1).
- Ausnahmen, und die sind so gewollt:
  - Wer auf dem iPhone noch Daten von 2.0.x hat, ist Pro. Für den Test also die App vorher löschen.
  - Wer in der Testumgebung schon einmal gekauft hat, ist Pro.

**App-Prüfung: unklar, ein Risiko.**
- Ein Entwickler berichtet im Apple-Forum (April 2026, ohne Antwort von Apple) Folgendes: Bei der Prüfung kam „1.0“, aber die Belegdatei hieß wie im Live-Betrieb (`receipt`, nicht `sandboxReceipt`). Seine Erkennung hielt den Prüfer deshalb für einen Live-Nutzer und schaltete frei. Die App wurde nach Regel 2.1 abgelehnt.
- Unser Code fragt die Umgebung anders ab, nämlich über `AppTransaction.environment`. Ob Apple dort bei der Prüfung „Sandbox“ oder „Production“ meldet, steht **nirgends**.
  - Meldet Apple „Sandbox“, ist alles gut.
  - Meldet Apple „Production“, ist der Prüfer Pro (Build „1.0“ → 1, Datum 2013) und findet den Kauf nie.
- **Zweites, kleineres Risiko:** Ist der Prüfer nicht beim App Store angemeldet, wirft `AppTransaction.shared` laut Apple einen Fehler. Dann gilt „unklar“ = Pro, und er sieht auch kein Kauf-Fenster.

## 3. Kleinste sichere Lösung

**Grundidee:** Ein echter Käufer kann die App nicht vor ihrer Veröffentlichung gekauft haben.
- Das erste iOS-Projekt stammt vom 02.08.2026.
- Veröffentlicht wurde die App im November 2026.
- Apples Testdatum ist der 01.08.2013.

**Änderung nur in `src/pro.js`, `werteStoreAus`:**
1. Ein Beleg zählt **nur**, wenn das erste Kaufdatum **nach dem 01.01.2026** liegt (neue Konstante, zum Beispiel `FRUEHESTES_ECHTES_KAUFDATUM_MS`). Liegt es davor, zählt der Beleg nicht als Bestand. Der Zustand gilt aber als klar, also kostenlos, und der Prüfer sieht das Kauf-Fenster.
2. Die Umgebung umgekehrt prüfen: Ein Beleg zählt **nicht**, wenn die Umgebung „Sandbox“ oder „Xcode“ ist, statt dass er nur bei genau „Production“ zählt. Grund: Den genauen Text „Production“ steht in Apples Doku nicht wörtlich, ich habe ihn nicht belegt. Wäre er anders geschrieben, würden echte Käufer auf einem neuen iPhone heute **nicht** erkannt. Mit der Umkehrung fällt jeder Zweifel zugunsten der Käufer aus. Den Prüfer schützt dann Punkt 1.
3. Neue Tests:
   - „Production, 1.0, 01.08.2013 → kostenlos“
   - „Production, Build 3, 15.12.2026 → Pro“
   - „unbekannte Umgebung, echtes Datum → Pro“

**Warum echte Käufer Pro nie verlieren:**
- Ihr Kaufdatum liegt immer zwischen November 2026 und dem Stichtag. Der Datumsweg greift für jeden von ihnen, auch ohne die Buildnummer.
- Wer einmal als Bestand gespeichert ist, bleibt es. Die Änderung nimmt nichts weg.
- „Unklar“ bleibt wie bisher Pro.
- Swift bleibt unverändert. Es braucht also keinen zusätzlichen Fehlversuch bei Codemagic, aber einen neuen iOS-Build 6.

**Was das nicht löst:**
- **Erstens:** Ist der Prüfer nicht angemeldet, gilt „unklar“ = Pro. Meine Empfehlung: Code dafür nicht ändern, sondern in die Prüfnotizen schreiben: „Frisch installieren, mit dem Testkonto im App Store angemeldet sein, 3 Einträge anlegen, der 4. öffnet den Kauf. Alternativ: Daten sichern → Unbegrenzt freischalten.“
- **Zweitens:** Liefert Apple bei der Prüfung ein *aktuelles* Datum statt 2013, wäre der Prüfer weiter Pro. Dafür gibt es keinen Hinweis, denn der Forumsbericht nennt die Testwerte („1.0“). Ausschließen kann ich es aber nicht.
- **Prüfen lässt sich die Lösung nur bei Apple selbst.** TestFlight ist immer die Testumgebung. Lehnt Apple ab, kostet das eine Runde, aber kein Geld und keine Daten.

Auf deine Freigabe hin baue ich die Änderung ein (etwa 30 Minuten mit Tests). Sonst ändere ich nichts.

## 4. Was in App Store Connect angelegt sein muss

**Für den Kauf in TestFlight** (laut Apple: Referenzname, Produkt-ID, ein übersetzter Name und ein Preis):
1. **Vereinbarung für kostenpflichtige Apps** vom Kontoinhaber unterschrieben und aktiv (Bereich „Business“). Da die App heute Geld kostet, sollte sie schon aktiv sein. Bitte kurz nachsehen.
2. **App → Monetarisierung → In-App-Käufe → „+“:**
   - Typ **„Nicht verbrauchbar“**
   - Referenzname frei wählbar, zum Beispiel „Pro unbegrenzt“
   - Produkt-ID genau **`pro_unbegrenzt`**, so steht sie in `KaufPlugin.swift`, Zeile 28. Man kann sie nie mehr ändern oder neu vergeben.
3. **Preis:** Basisland Deutschland, **4,99 €**. Andere Länder rechnet Apple um.
4. **Verfügbarkeit:** alle Länder, mindestens das Land des Testers.
5. **Mindestens eine Sprache** mit Anzeigename und Beschreibung (Deutsch).
6. **Familienfreigabe einschalten** (deine Entscheidung 9). Achtung: Das lässt sich laut Apple **nie wieder ausschalten**.
7. Der Build 6 mit dem Kauf-Plugin muss in TestFlight sein.

**Nicht nötig für TestFlight:** Apples Freigabe des Kaufs und der Review-Screenshot. Käufe in TestFlight kosten nichts.

**Für wiederholte Tests:** Mit dem normalen Apple-Account bleibt der Kauf bestehen. Zum Zurücksetzen braucht man ein **Sandbox-Testkonto** und den Entwicklermodus:
- Unter „Medien & Käufe“ abmelden.
- Unter „Einstellungen → Entwickler“ mit dem Testkonto anmelden.
- Dort kann man den Kaufverlauf löschen.

**Erst zum Einreichen:**
- Name und Beschreibung in allen 5 Sprachen
- Review-Screenshot und Prüfnotiz (höchstens 4000 Zeichen)

Der erste In-App-Kauf **muss zusammen mit einer neuen App-Version** eingereicht werden (Apple, wörtlich).

## 5. Review-Screenshot (Pro-Fenster mit Preis)

**Wie:**
- Ich erweitere das vorhandene Screenshot-Skript (`store-screenshots/_skript/lauf.mjs`, Chrome am PC) um einen nachgebauten App Store, wie im Browsertest.
- Ablauf: Plattform iPhone, kostenlos, 3 neutrale Einträge ohne echte Marken, dann „+ Neues Abo“. Es erscheint das Pro-Fenster mit „Unbegrenzt freischalten – 4,99 €“, „Käufe wiederherstellen“ und „Nicht jetzt“.
- Auf Deutsch, im iPhone-Format 6,9 Zoll (1320 × 2868), als PNG ohne Transparenz.
- Ich prüfe das Bild einzeln: Text, Preis, Ränder, keine Marken.

**Vorher:** Die genauen Vorgaben für diesen Screenshot (Pixelmaß, Anzahl) stehen auf den Apple-Seiten, die ich heute lesen konnte, **nicht**. Belegt ist nur:
- Der Screenshot ist nur für die Prüfung und wird nicht öffentlich gezeigt.
- Er lässt sich später ersetzen, aber nicht löschen.

Die Vorgaben prüfe ich direkt vor dem Erstellen in App Store Connect bzw. in Apples Hilfe (feste Regel).

**Wann:**
- Nach dem iPhone-Test in TestFlight, damit das Bild genau der fertigen App entspricht.
- Falls du Frage 3 freigibst, auch nach dieser Änderung.
- In jedem Fall vor dem Einreichen.

Aufwand etwa 1 Stunde. Hochladen machst du in App Store Connect. Oder ich mache es per API mit dem Schlüssel 737K3JKZZ7, aber nur auf deinen ausdrücklichen Auftrag.

## Geprüft

- `KaufPlugin.swift` und `src/pro.js` ganz gelesen. In `src/pro-dialog.js` gelesen, wie sich „unklar“ verhält.
- Tests zur Testumgebung angesehen (`pro.test.js` Zeile 253, `pro-pruefung.test.js` Fall I1). Die Tests nicht neu laufen lassen, weil kein Code geändert wurde.
- Apple-Doku wörtlich gelesen: `originalAppVersion` (iOS = Buildnummer, Testumgebung „1.0“), `originalPurchaseDate` (Testumgebung 01.08.2013), `AppTransaction.shared` (Fehler ohne Anmeldung), Sandbox-Testanleitung (Voraussetzungen, TestFlight = Testumgebung), Familienfreigabe (nicht abschaltbar), „erster Kauf mit neuer App-Version“.
- Apple-Forum 823953 (Prüfung liefert „1.0“) und 772357 (Antwort von Apple: TestFlight nutzt die Testumgebung) gelesen.
- Git-Verlauf: iOS-Buildnummern waren immer ganze Zahlen („1“ …). Das erste iOS-Projekt ist vom 02.08.2026.

## Nicht geprüft

- Welche Umgebung `AppTransaction.environment` bei Apples Prüfung wirklich meldet. Das steht nirgends.
- Ob Apple den Text genau als „Production“ liefert. Das ist sehr wahrscheinlich, steht aber nicht wörtlich in der Doku.
- Ob Apple bei der Prüfung auch das Datum 2013 liefert. Der Forumsbericht nennt nur „1.0“.
- Ob ein neuer In-App-Kauf in TestFlight sofort lädt oder erst nach einiger Zeit. Das steht nicht in der Doku.
- Pixelmaß des Review-Screenshots.
- App Store Connect selbst (Vereinbarung, vorhandene Produkte). Dort habe ich nicht nachgesehen.
- Der Swift-Code ist weiter nicht übersetzt (kein Mac).
