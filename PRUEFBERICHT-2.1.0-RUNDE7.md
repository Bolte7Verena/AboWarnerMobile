# Prüfbericht Abo-Warner Pro 2.1.0 – Runde 7 (unabhängige Prüfung)

Datum: 22.12.2026 · Prüferin: Lilly (neue Sitzung)
Grundlage: Zweig `update-2.1.0` (Stand 64bde52), `builds/AboWarnerPro-2.1.0-release-vc6.aab`, Webprojekte lokal, Live-Seiten, Google-Play-Seiten.
Den Berichten aus Runde 6 habe ich nichts geglaubt. Jede Aussage unten habe ich selbst nachgeprüft.

---

## Teil A – Korrektur „data center“ (erledigt)

- **Suche:** In allen englischen Texten von `G:\minimalist-landing-gen-main` habe ich nach britischen Schreibweisen gesucht: Rechtstexte EN, Ressourcen EN, SEO, Übersetzungen, Routen, Komponenten und `public/`. Gesucht habe ich nach -our, -ise/-ised/-isation, -yse, -tre, -ogue, -lled/-lling, licence, whilst, towards, programme, grey, Datumsformat „1 January“ und Ähnlichem.
  - **Einziger Treffer:** „data centre“ in `src/lib/i18n/legal-texts.ts:344`.
  - Das französische „centre de données“ (Zeile 794) ist richtig und bleibt so.
  - Auch der Zweig `kostenlos-pro` enthält keine weitere britische Form.
- **Zweig `datenschutz-2.1.0`:**
  - Geändert in „a data center near“.
  - Typprüfung und Bau: fehlerfrei.
  - Veröffentlicht mit `wrangler deploy`. Cloudflare-Version: `037833af-f47a-4b64-af27-4f690337c7e8`.
  - **Live nachgesehen:**
    - Das ausgelieferte `legal-texts-CyTs0Q4P.js` enthält „data center near“ (1×).
    - Im Browser zeigt die englische Datenschutzseite §3 „a data center near your location“.
  - Commit `c38b239`, gepusht.
- **Zweig `kostenlos-pro`:**
  - Übernommen per Merge `bc15c40`, ohne Force-Push, gepusht.
  - Bau fehlerfrei. **Nicht veröffentlicht.**
- **Endstand:** Der lokale Ordner steht wieder auf `datenschutz-2.1.0`, sauber und gleich mit origin. `.output` ist mit dem Live-Stand neu gebaut.

---

## Teil B – Funde

Die Funde sind ohne Einteilung nach Wichtigkeit, in der Reihenfolge der Prüfpunkte.

### Store-Texte (`store-assets/store-texte-2.1.0.md`)

1. **FR-Schlüsselwörter, App Store: 103 Bytes**
   - **Ist:** Die Zeile `abonnement,contrat,résilier,gérer,dépenses,rappel,préavis,essai,échéance,factures,budget,paiement` hat 97 Zeichen, aber wegen é/è **103 Bytes (UTF-8)**.
   - **Regel:** Apple begrenzt das Feld in der Referenz von App Store Connect auf „100 bytes“ (Platform version information → Keywords). Andere Apple-Seiten sprechen von 100 Zeichen.
   - **Soll:**
     - In App Store Connect nachsehen, ob die Zeile vollständig gespeichert wurde. Laut Datei ist sie dort schon eingetragen.
     - Falls nicht: mindestens 3 Bytes kürzen, z. B. „,budget“ streichen (dann 96 Bytes).
   - Die anderen Sprachen sind in Ordnung: DE 97, EN 98, ES 98, PT 100 Bytes.
2. **Aussage im Kopf der Datei stimmt nicht ganz**
   - **Ist:** „Apple-Suchwörter wiederholen nichts aus Name und Untertitel.“
   - Tatsächlich stehen in den Schlüsselwörtern die Einzahlformen der Wörter aus dem Namen:

     | Sprache | Schlüsselwort | Im Namen |
     |---|---|---|
     | EN | `subscription` | „Subscriptions“ |
     | ES | `suscripción` | „Suscripciones“ |
     | FR | `abonnement` | „Abonnements“ |
     | PT | `assinatura` | „Assinaturas“ |
     | DE | `abos` | „Abo“ |

   - **Soll:**
     - Entweder den Satz anpassen („wiederholt keine Wörter in gleicher Form“).
     - Oder die Einzahlformen durch neue Suchwörter ersetzen.
   - Ob Apple Einzahl und Mehrzahl gleich behandelt, ist öffentlich nicht eindeutig belegt.
3. **DE „Was ist neu“, dritte Zeile**
   - **Ist:** „Dann hast du Pro automatisch und zahlst nichts noch einmal.“
   - **Soll:** „… und zahlst nicht noch einmal.“
   - Dieselbe Formulierung steht im Zweig `kostenlos-pro` (abo-warner-pro), FAQ „Ich habe die App schon gekauft. Was nun?“.

### Live: abo-warner-pro.com (gilt auch für Zweig `kostenlos-pro`, gleiche Quelltexte)

4. **Echte Marke „Excel“ im Text (DE)**
   - **Ort:** `src/lib/i18n/resources.ts:129` (live) bzw. `:130` (kostenlos-pro), Abschnitt „Vorteile“.
   - **Ist:** „Abo-Warner Pro ersetzt deine Excel-Liste: …“
   - **Soll:** z. B. „Abo-Warner Pro ersetzt deine Tabelle: …“. EN/ES/FR/PT sagen bereits neutral „spreadsheet / hoja de cálculo / tableur / planilha“.
5. **EN: Kategorie „Sport“, in der App „Sports“**
   - **Ort:** `resources.ts:349` (Karte) und `:428` (Jahresübersicht). Live sichtbar auf /en: Karte „Gym – Sport“ und Jahresübersicht „Sport €598.80“.
   - **Ist:** „Sport“
   - **Soll:** „Sports“, wie `kategorie.sport` in `src/i18n/en.js`. Das ist derselbe Fehlertyp wie „Seguros/Seguro“ in Runde 6.
6. **FR: FAQ-Frage ist sinnentstellend**
   - **Ist:** „De quoi l’application me fait-elle penser ?“. Das heißt wörtlich „Woran lässt mich die App denken?“.
   - **Soll:** z. B. „De quoi l’application me rappelle-t-elle ?“ oder „Quand l’application m’envoie-t-elle un rappel ?“
7. **DE: Komma vor „bevor“ fehlt (4×)**
   - **Ort:** `resources.ts:100` (Funktion „Erinnerungen“) und `:174` (FAQ „Woran erinnert mich die App?“).
   - **Ist:** „7 Tage bevor eine Kündigungsfrist endet, 3 Tage bevor eine Probezeit endet“
   - **Soll:** „7 Tage, bevor eine Kündigungsfrist endet, 3 Tage, bevor eine Probezeit endet“
   - **Ebenso in der App:** `src/i18n/de.js:386` (`hilfe.inhalt`). Ist: „7 Tage bevor eine Kündigungsfrist endet, erinnert dich …“, Soll: „7 Tage, bevor eine Kündigungsfrist endet, erinnert dich …“.
8. **Markenhinweis immer auf Englisch**
   - **Ort:** Fußzeile auf allen Seiten in DE/ES/FR/PT, auch auf appvektor.com in allen Sprachen.
   - **Ist:** „Google Play and the Google Play logo are trademarks of Google LLC. Apple, the Apple logo and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.“
   - **Soll:** Den Hinweis in die Seitensprache übersetzen, z. B. DE: „Google Play und das Google Play-Logo sind Marken von Google LLC. Apple, das Apple-Logo und App Store sind Marken von Apple Inc., die in den USA und weiteren Ländern eingetragen sind.“
9. **Startseite „/“ mit gespeicherter Sprache: Titel und Beschreibung bleiben deutsch**
   - **Ort:** https://abo-warner-pro.com/, wenn EN/ES/FR/PT gespeichert ist.
   - **Ist:** Der Inhalt wird z. B. englisch angezeigt, der Browser-Reiter zeigt aber „Abo-Warner Pro – Abo Warner App für Abos und Kündigungsfristen“, und die Beschreibung ist deutsch.
   - **Soll:** Titel und Beschreibung folgen der gewählten Sprache, so wie es für die Rechtsseiten in Runde 6 eingebaut wurde.
10. **ES: App-Store-Abzeichen und Alt-Text passen nicht zusammen**
    - **Ort:** `badges/app-store-es.svg`, auch auf appvektor.com.
    - **Ist:** Das Bild zeigt „Consíguelo en el App Store“, der Alt-Text sagt „Descargar en el App Store“.
    - **Soll:** Alt-Text „Consíguelo en el App Store“.
11. **EN-Datenschutz: Schreibweise der Artikelangaben uneinheitlich**
    - **Ist:** §3 und §8 schreiben „Art. 6 (1) (f) GDPR“, §4 schreibt „Art. 6(1)(b) GDPR“ und „Art. 6(1)(c) GDPR“.
    - **Soll:** Eine Schreibweise durchgehend, z. B. „Art. 6(1)(f) GDPR“.
12. **Halbgeviert- und Geviertstrich gemischt (DE, FR, PT)**
    - **Ist, Beispiele:**
      - DE: „Einmalkauf für 4,99 € — kein Abo“ (—), aber sonst „Kündigungsfristen und Kosten im Blick – alle Daten …“ (–).
      - FR: „Achat unique de 4,99 € — sans abonnement“ neben „– toutes les données“.
      - PT: „Compra única de € 4,99 — sem assinatura“ neben „– todos os dados“.
    - **Soll:** Einheitlich ein Strich je Sprache, im Deutschen „–“ mit Leerzeichen.

### Live: appvektor.com

13. **Startseite „/“: Beschreibung englisch, Titel deutsch**
    - **Ort:** https://appvektor.com/ bei deutscher Browsersprache.
    - **Ist:** Der Titel lautet „AppVektor (App Vector) – Apps von Jens Hübeler aus Bremen“, die Beschreibung aber „AppVektor, often written App Vector, builds its own apps. …“. Der Server liefert die Seite englisch (`x-default`), danach schaltet das Skript auf Deutsch um. Dabei wechselt nur der Titel.
    - **Soll:** Beschreibung mit umschalten, wie auf /de.
14. **Produktbild der App veraltet in 5 Tagen**
    - **Ort:** `assets/abowarner-screenshot-liste-*.jpg`
    - **Ist:** Die rote Karte zeigt „Kündigung möglich bis 27.12.2026“. Ab dem 28.12.2026 zeigt das Bild eine abgelaufene Frist in Rot.
    - **Soll:** Das Bild ohne festes Datum gestalten oder regelmäßig neu erzeugen. Ein Zeitpunkt muss entschieden werden.
15. **`<html lang>` für Portugiesisch**
    - **Ist:** appvektor.com/pt setzt `lang="pt"`. abo-warner-pro.com und wieticktkiwirklich.com setzen `pt-BR`. Die Texte sind brasilianisch („celular“).
    - **Soll:** `lang="pt-BR"`.

### Live: wieticktkiwirklich.com

16. **EN-Seite: britische Formen**
    - Auf abo-warner-pro.com und appvektor.com ist jetzt alles amerikanisch.

      | Ist | Soll |
      |---|---|
      | „realising“ | „realizing“ |
      | „It is 1 February 2021.“ | „It is February 1, 2021.“ |
      | „go/went round in circles“ (3×) | „go/went around in circles“ |
      | „throws it all in“ / „throw it all in“ (2×) | z. B. „gives up on it all“ / „give up on it all“ |
17. **Impressum und Datenschutz ohne Beschreibung**
    - **Ist:** Die 10 Rechtsseiten (5 Sprachen) haben keine `meta name="description"`. Die Startseiten haben eine.
    - **Soll:** Eine kurze Beschreibung je Sprache, wie auf den anderen beiden Seiten.

### Zweige `kostenlos-pro`

18. **PT-Preisformat zwischen den beiden Webseiten uneinheitlich**
    - **Ist:**
      - appvektor `kostenlos-pro` (`src/i18n/pt.ts`): „Pro 4,99 € uma vez“ und „Pro para ilimitados: 4,99 € uma única vez“.
      - abo-warner-pro `kostenlos-pro` und live schreiben seit Runde 6 „€ 4,99“.
    - **Soll:** Auf beiden Seiten dieselbe Form.
19. **ES/PT: „Pro para ilimitados“ klingt unbeholfen**
    - **Ist:** ES „Pro para ilimitados: 4,99 € una sola vez“, PT „Pro para ilimitados: € 4,99 …“ (beide Webprojekte).
    - **Soll:**
      - ES: „Pro para un número ilimitado: …“ oder „Pro sin límite de entradas: …“
      - PT: „Pro para um número ilimitado: …“ oder „Pro sem limite de entradas: …“

---

## Geprüft

### 1. App, Tests und Änderungen seit Runde 6
- **Tests:** `npm test` ergibt 406 Tests, **406 grün**, 0 rot.
- **Diff eb9baf0..64bde52** (4 Commits) Zeile für Zeile gelesen. Am Code wurde nur Folgendes geändert:
  - DE §6: typografische Anführungszeichen „Bearbeiten“, „Löschen“, „Sicherung erstellen“, „Daten sichern“.
  - EN §2: „provider’s address“.
  - FR Kaufabschnitt: 3× „éditeur“, „fournisseur“ kommt nicht mehr vor.
  - 3 Tests: Versionsnummern 6/5/7 und der EN-Apostroph.
  - Der Rest sind Unterlagen.
- **Alle 5 Sprachdateien:**
  - Keine geraden Apostrophe oder Anführungszeichen mehr im Text. Die 4 Treffer in `fr.js` stehen nur in Kommentaren.
  - Kein „fournisseur“, keine britischen Formen.

### 2. Google-Paket vc6
- **SHA-256** = `73f0892f02613247a10b0a1340b308e730a74271d9dc6222c3ea192812b420c2` ✓
- **Manifest:**
  - versionCode 6, versionName 2.1.0, minSdk 24, targetSdk 36 ✓
  - Byte-gleich mit dem Manifest des ersetzten vc6.
- **Berechtigungen:**
  - Keine `android.permission.INTERNET` ✓
  - Vorhanden: RECEIVE_BOOT_COMPLETED, WAKE_LOCK, POST_NOTIFICATIONS, ACCESS_NETWORK_STATE (aus der Billing-Bibliothek, kein Internetzugang) und `com.android.vending.BILLING`.
- **Kauf-Test aus:** Im Dex folgt auf `const-string "kaufTest"` die Anweisung `const/4 v3, 0` (false). Im Kauf-Test-vc4 steht dort `const/4 v3, 1` ✓
- **Signatur:** jarsigner meldet „JAR-Datei verifiziert“. Das Zertifikat hat SHA-256 `19:72:C2:4C:…:22:04:2B`, dasselbe wie vc5 und 2.0.2 ✓. Die PKIX-Warnung ist beim selbstsignierten Upload-Schlüssel normal.
- **Inhalt gleich mit `www/`:** `diff -r` zeigt Gleichheit bis auf die von Capacitor erzeugten Dateien `cordova.js` und `cordova_plugins.js`. Die neuen Texte (DE-Anführungszeichen, „provider’s address“, „l’éditeur reçoit“) sind im Paket ✓

### 3. iOS
- `project.pbxproj`: MARKETING_VERSION 2.1.0 (2×), CURRENT_PROJECT_VERSION 7 (2×).
- Info.plist nutzt die Variablen.
- `codemagic.yaml`: ERWARTET_VERSION "2.1.0" und ERWARTET_BUILD "7", je 2×.
- `src/pro.js:54`: `LETZTER_BEZAHLTER_IOS_BUILD = 5` ✓

### 4. Live-Seiten
- **Umfang:** 48 Adressen × 2 Breiten (390 und 1280) = **96 Ansichten** im Chrome-Browser (headless).
  - abo-warner-pro.com: 5 Startseiten, „/“ mit 5 gespeicherten Sprachen, Impressum und Datenschutz je 5 Sprachen.
  - appvektor.com und wieticktkiwirklich.com: je 16 Adressen.
  - FAQ und Aufklapp-Bereiche waren aufgeklappt.
- **Automatisch geprüft, je Ansicht:**
  - Kein waagerechter Überlauf.
  - Kein abgeschnittener Text (überlaufende Elemente mit `overflow`, `ellipsis`, `line-clamp`).
  - Keine kaputten Bilder.
  - Keine Skriptfehler, keine Fehler in der Konsole, keine Ladefehler, keine 4xx/5xx-Antworten.
  - Es werden nur die eigenen Server geladen, keine Fremd-Server.
  - `html lang` passt (Ausnahme: Fund 15).
- **Sprachprüfung je Absatz** (Häufigkeit typischer Wörter): Falsche Sprache nur beim Markenhinweis (Fund 8). Der deutsche Buchtitel ist auf den fremdsprachigen Buchseiten gewollt.
- **Selbst gelesen:**
  - abo-warner-pro.com: Startseite in **allen 5 Sprachen ganz** und die EN-Datenschutzerklärung ganz.
  - appvektor.com: Startseite DE und EN ganz.
  - wieticktkiwirklich.com: Startseite DE und EN ganz.
  - Titel und Beschreibung aller 48 Adressen.
  - Bei allen Rechtsseiten Aufbau und Stand verglichen: abo-warner-pro 9 Abschnitte in allen Sprachen, appvektor und Buch je 8; Datum in allen Sprachen Dezember 2026.
- **Bilder:** Alle 28 verschiedenen Bilder angesehen: Logos, 20 Store-Abzeichen, das Produktbild der App, das Buch-Emblem.
  - Keine Marken im Inhalt.
  - Abzeichen in der richtigen Sprache (Alt-Text siehe Fund 10).
  - Produktbild: Fristen nachgerechnet (35/140/169 Tage ab 22.12.2026) ✓, siehe aber Fund 14.
- **Seitenansichten als Bild:** abo-warner-pro FR 390, appvektor PT 390, Buch FR 390 ganz angesehen. Das Layout ist sauber, nichts abgeschnitten.
- **Rechnung:** 17,99 + 19,99 + 8,00 + 49,90 = 95,88 €/Monat. Pro Jahr: 215,88 + 239,88 + 96,00 + 598,80 = 1.150,56 € ✓ in allen Sprachen.
- **Links:** Alle 44 verschiedenen Links geben 200 zurück, dazu ein mailto-Link.
- **Facebook:** Kein Treffer im sichtbaren Text, im HTML, in den Einstiegsskripten, in `.output` und `dist` sowie in den Quelltexten beider Webprojekte ✓
- **Marken:** Außer Excel (Fund 4) nur Apple, Google, App Store, Google Play, iCloud, Cloudflare, Gmail, Instagram und TikTok. Sie stehen alle als Tatsachenangabe, Bezugsquelle oder Link, nicht als Musterdaten. Die Beispielkarte ist neutral.
- **Aussagen zu App, Preis und Datenschutz** (live = aktuelles Bezahlmodell 4,99 €): passen zum Code. Die Datenschutzerklärung EN stimmt mit `pro.js` überein (Kaufbeleg bzw. Installationsdatum auf dem Gerät, gespeicherte Felder, keine INTERNET-Berechtigung).

### 5. Zweige `kostenlos-pro`
- **abo-warner-pro (`bc15c40`):** Den ganzen Unterschied zum Live-Zweig in 5 Sprachen gelesen (Startbereich, Preiszeilen, FAQ, SEO, Schema.org mit Preis 0).
  - Alle in Anführungszeichen genannten Knöpfe und Bereiche gibt es genau so in den Sprachdateien der App (5 Sprachen, maschinell abgeglichen).
  - Aussagen gegen den Code geprüft:
    - 3 Einträge gratis (`GRATIS_GRENZE = 3`) ✓
    - Gekündigte zählen mit: `pruefeNeuenEintrag` zählt alle gespeicherten Abos ✓
    - 4,99 € einmalig, kein Abo ✓
    - Bestandskäufer:
      - iPhone über den Beleg und Build ≤ 5 ✓
      - Android über das Installationsdatum vor dem 11.01.2027 ✓
      - Altdaten auf beiden Geräten ✓
    - Umzug mit Google-Sicherung (`allowBackup="true"`) ✓
  - Funde: 3, 4, 5, 6, 7, 18 und 19 gelten hier ebenso.
- **appvektor (`bbb7f62`):** Den Unterschied zu `sprachen` in 5 Sprachen gelesen. Die Aussagen stimmen mit der App überein (3 gratis, Pro 4,99 € einmalig, kein Abo, Internet nur für Kauf und Wiederherstellen). Funde 18 und 19.

### 6. Store-Texte
- Alle 35 Felder in 5 Sprachen nachgezählt. Jede angegebene Zahl stimmt, und jede Grenze ist eingehalten:
  - Google: Name 30, Kurzbeschreibung 80, Beschreibung 4000, Neuerungen 500.
  - Apple: Untertitel 30, Werbetext 170, Schlüsselwörter 100.
  - EN-Kurzbeschreibung genau 80.
  - Bytes siehe Fund 1.
- Keine Leerzeichen am Feldrand.
- Alle in Anführungszeichen genannten Bezeichnungen gibt es in der App.
- Keine Preise, kein „kostenlos“, keine Marken außer App Store und Google Play.

### 7. Google-Preise
- Store-Seite `com.abowarner.pro` mit `hl=de` für DE, FR, ES, IT, FI, MT, AT und NL abgerufen.
- **Überall 4,99 €**:
  - Strukturdaten `"price":"4.99","priceCurrency":"EUR"`.
  - Kaufknopf „4,99 €“, in AT „€ 4,99“.
  - Nirgends 5,99.
- **Die Änderung von 15:16 ist angekommen.**

---

## Nicht geprüft

- **App auf dem Gerät:** Nicht installiert und nicht bedient. Kein iOS-Build und kein Mac; das iOS-Ergebnis stützt sich nur auf die Projektdateien.
- **Texte, die ich nicht selbst ganz gelesen habe:**
  - Impressum und Datenschutz in DE/ES/FR/PT auf allen drei Seiten.
  - appvektor ES/FR/PT.
  - Die Buchseite ES/FR/PT, außer FR, die ich als Bild gelesen habe.
  - Diese Seiten sind nur automatisch geprüft: Sprache je Absatz, Marken, Facebook, Aufbau, Stand, Überlauf.
- **Seitenansichten als Bild:** Von 96 Ansichten habe ich 3 ganz mit eigenen Augen angesehen. Alle 96 sind automatisch geprüft, und alle 28 Bilder habe ich einzeln angesehen.
- **Store-Konsolen:** App Store Connect und Play Console habe ich nicht geöffnet. Deshalb weiß ich nicht, ob die FR-Schlüsselwörter (Fund 1) dort vollständig gespeichert sind.
- **Google-Preise:** Ohne Anmeldung abgerufen. Was ein angemeldeter Käufer im Kaufdialog sieht, habe ich nicht geprüft. App Store und Länder außerhalb der Liste habe ich nicht erneut geprüft.
- **Instagram und TikTok:** Nur der Statuscode 200. Ob das Profil ohne Anmeldung sichtbar ist, habe ich nicht angesehen.
- **Nachgeladene Skript-Teile:** Nur die Einstiegsskripte habe ich auf Facebook durchsucht. Den Rest habe ich über den lokalen Bau (`.output`, `dist`) geprüft, der dem Live-Stand entspricht.
- **Muttersprachler und Recht:** Keine Prüfung durch Muttersprachler (ES/FR/PT) und keine rechtliche Prüfung.
- **FUNKTIONSLISTE.md:** Nicht aktualisiert, weil für Teil B „nichts ändern“ gilt. Nachzutragen ist die Teil-A-Änderung: EN „data center“ auf abo-warner-pro.com, live, Commit `c38b239`, in `kostenlos-pro` per `bc15c40`.
