# Bericht Google-Play-Bilder 2.1.0 (22.12.2026)

> **Stand nach dem zweiten Durchgang (unten): Bilder hochgeladen und zur Prüfung gesendet.** Der erste Durchgang direkt darunter wurde abgelehnt; dabei wurde nichts übernommen.

**Ergebnis: STOPP bei Schritt 3. Nichts übernommen, nichts zur Prüfung gesendet.** Google hat den Commit mit `changesNotSentForReview=true` abgelehnt. Ich habe ihn nicht ohne den Parameter wiederholt und den Edit verworfen. Die Play Console ist unverändert, auch die gespeicherten Texte 2.1.0.

## 1. Lesen vorher (Edit verworfen)

- Standardsprache: **en-US**.
- Kontaktdaten: Website, Mail und Telefon wie bisher.
- Store-Einträge (9): en-US, de-DE, fr-FR, pt-BR, es-ES, fr-CA, pt-PT, es-419, es-US.
- Texte (Titel, Kurzbeschreibung, Beschreibung) gegen store-texte-2.1.0.md: es stehen die **neuen Texte 2.1.0**, nicht die alten.
  - de-DE, en-US, es-ES, es-419, es-US, pt-BR, pt-PT: Zeichen für Zeichen gleich.
  - fr-FR und fr-CA: gleich bis auf die Leerzeichen vor „: ; ? !“. Die Datei hat dort 26 geschützte Leerzeichen (U+00A0): 1 im Titel, 1 in der Kurzbeschreibung, 24 in der Beschreibung. Die API liefert normale Leerzeichen; Länge und alle anderen Zeichen sind gleich.
  - Ursache unklar: Entweder wandelt Google die Zeichen um, oder sie wurden so eingetragen. Ich habe es nicht geändert. Folge: In der Play Console kann ein Doppelpunkt am Zeilenende allein in die nächste Zeile rutschen.
- Icon: nur en-US und de-DE haben eins (dieselbe Datei, sha256 4b47e245c0c5…); kein Video.

## 2. Skript tools/play-store-bilder.mjs

- Quelle: `store-screenshots/2.1.0/google/<sprache>/`.
- Zuordnung wie bisher:
  - es-ES → es-ES, es-419, es-US
  - fr-FR → fr-FR, fr-CA
  - pt-BR → pt-BR, pt-PT
- Inhalt je Sprache:
  - 8 Handy-Bilder (1080×1920), sortiert nach Nummer
  - Vorstellungsgrafik 1024×500
  - nur de-DE: je 6 Bilder Tablet 7 Zoll und 10 Zoll (2064×2688)
- Alle Bilder sind PNG, RGB ohne Transparenz. Die Bilder für 7 und 10 Zoll sind byte-gleich.
- Der Teil, der Icon und Standardsprache setzt, ist entfernt. Texte, Icon, Details, Preise und Releases fasst das Skript nicht an.
- Vor dem Hochladen bricht das Skript ab, wenn die Texte nicht denen von 2.1.0 entsprechen.
- Nach jedem Upload vergleicht es die Prüfsumme (sha256), die Google zurückgibt, mit der Datei.
- Modi: `lesen`, `hochladen`, `pruefen`. `pruefen` vergleicht zusätzlich mit dem Zustand von vorher.
- Der Schlüssel kommt über GOOGLE_PLAY_JSON und steht nicht im Repo.

## 3. Hochladen

- Alle 9 Sprachen in einem Edit hochgeladen; jede Prüfsumme stimmte mit der Datei überein.
- **validate: ohne Fehler.**
- **commit mit `changesNotSentForReview=true`: abgelehnt.** Antwort von Google:
  > 400 INVALID_ARGUMENT: „Changes are sent for review automatically. The query parameter changesNotSentForReview must not be set.“
- Danach habe ich den Edit verworfen. Ohne den Parameter habe ich nicht wiederholt.

Laut Googles Antwort würden die Änderungen dieser App bei einem Commit automatisch zur Prüfung gehen. Warum Google das für diese App so meldet, obwohl in der Console Änderungen ungesendet liegen, ist von hier nicht belegbar (Ursache unklar).

Prüfen könnte man in der Play Console unter „Veröffentlichungsübersicht“, ob „Verwaltete Veröffentlichung“ eingeschaltet ist. Diese Einstellung habe ich nicht angesehen und nicht geändert.

## 4. Lesen nachher (neuer Edit, verworfen)

Gegen den gespeicherten Zustand von vorher:
- Standardsprache weiter en-US; Details unverändert.
- Alle 9 Sprachen: Texte unverändert.
- Icon und übrige Bilder unverändert.
- Handy-Bilder, Vorstellungsgrafik und Tablet-Bilder wie vorher, also noch die alten Bilder. Die neuen Dateien sind **nicht** in Google Play.

## Nicht geprüft

- Die Play Console im Browser, besonders die Einstellung „Verwaltete Veröffentlichung“ und die Liste „noch nicht zur Überprüfung gesendet“: kein Zugang von hier.
- Ob Google die geschützten Leerzeichen im Französischen beim Speichern selbst umwandelt.

---

# Zweiter Durchgang: hochladen und zur Prüfung senden (22.12.2026, Freigabe Jens)

**Ergebnis: Commit erfolgreich, ohne `changesNotSentForReview`, also zur Prüfung gesendet.** Edit-ID 08320648403499203488, genau ein Versuch. Mit rausgegangen sind laut Freigabe auch die übrigen ungesendeten Änderungen der Console (Produktionsrelease 8 „2.1.0“ und Store-Texte 2.1.0).

**1. Lesen vorher (Edit verworfen)**
- 9 Store-Einträge, Standardsprache en-US.
- Texte 2.1.0 in allen 9 Sprachen. fr-FR/fr-CA haben wie bekannt normale statt geschützter Leerzeichen.
- Tracks im Entwurf:
  - production „8 (2.1.0)“, versionCode 8
  - internal „4 (2.1.0-kauftest)“
  - alpha „1 (1.0)“
  - beta leer

**2. Hochladen** (gleicher Inhalt wie im ersten Durchgang)
- Je Sprache 8 Handy-Bilder und die Vorstellungsgrafik, für de-DE dazu je 6 Tablet-Bilder für 7 und 10 Zoll.
- Jede von Google zurückgegebene Prüfsumme (sha256) stimmte mit der Datei überein.
- Das Skript bricht vorher ab, wenn nicht genau diese 9 Einträge da sind, die Standardsprache nicht en-US ist oder die Texte nicht 2.1.0 sind.
- Texte, Icon, Details, Preise, Releases und Tracks hat das Skript nicht verändert; die Tracks hat es nur gelesen.

**3.** validate ohne Fehler; commit ohne Parameter erfolgreich.

**4. Lesen nachher (neuer Edit, verworfen)**, gegen den Zustand direkt vor dem Hochladen:
- Alle 9 Sprachen: Handy-Bilder, Vorstellungsgrafik und für de-DE die Tablet-Bilder gleich mit den Dateien (Anzahl, Reihenfolge, sha256).
- Texte unverändert.
- Icon und übrige Bildarten unverändert.
- Standardsprache weiter en-US; Kontaktdaten unverändert.
- Tracks und Releases unverändert.

**Nicht geprüft**
- Den Prüfstatus in der Play Console („In Prüfung“): Die API zeigt ihn nicht, und einen Zugang zur Console im Browser habe ich nicht. Bitte in der Veröffentlichungsübersicht nachsehen.
- Wann Google die Prüfung abschließt, und ob die Produktion automatisch oder erst nach Freigabe live geht (Einstellung „Verwaltete Veröffentlichung“).
