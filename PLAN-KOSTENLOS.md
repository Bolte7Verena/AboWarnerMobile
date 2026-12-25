# Plan: Abo-Warner Pro kostenlos + Pro (Einmalkauf)

Stand: 21.12.2026 · Für Jens und Kira zur Freigabe · Erstellt von Lilly

**Freigegeben von Jens am 21.12.2026 und umgesetzt im Zweig update-2.1.0.** Die Entscheidungen unten gelten vor allem, was weiter unten im ursprünglichen Plan anders steht.

## Entscheidungen von Jens (Freigabe 21.12.2026)

1. Gratis-Grenze: **3 Einträge** (nicht 2), alle Funktionen.
2. Pro: unbegrenzt, Einmalkauf, Produkt-ID `pro_unbegrenzt`, nicht verbrauchbar. Preis immer aus dem Store.
3. Ein gemeinsames Release **2.1.0** (enthält 2.0.3). Android versionCode 4, iOS Build 6. *Nachtrag 21.12.2026 (Prüfung F1/F2):* Android-Store-Build versionCode **5**, versionCode 4 ist der Kauf-Test-Build für den internen Test; iOS Build fest 6 (Codemagic zählt nicht mehr hoch, bricht sonst ab). *Nachtrag 22.12.2026:* Store-Stand jetzt Android versionCode **6** (Kauf-Test wäre 5), iOS Build fest **7**.
4. Stichtag Bestandskäufer: **10.01.2027** (umgesetzt einschließlich des 10.01. in jeder Zeitzone, Grenze 11.01.2027 12:00 UTC). *Nachtrag 22.12.2026:* vorher 31.01.2027. Geändert, weil gleich nach dem Start von 2.1.0 auf kostenlos umgestellt wird; sonst bekäme jeder, der im Januar kostenlos lädt, Pro geschenkt. *Nachtrag 23.12.2026 (Entscheidung Jens, ab 2.2.0):* **Android 26.12.2026** einschließlich (Grenze 27.12.2026 12:00 UTC), **iPhone bleibt 10.01.2027**. In `src/pro.js` zwei getrennte Werte (`STICHTAG_GRENZE_ANDROID_MS`, `STICHTAG_GRENZE_IOS_MS`). Wer den Bestand schon gespeichert hat (auch aus 2.1.0), behält Pro. *Nachtrag 24.12.2026 (Entscheidung Jens, ab 2.2.1, nur Android):* Eine frische Installation bekommt nie mehr automatisch Pro, egal welches Datum das Handy zeigt. Der Android-Stichtag zählt nur noch bei Updates von 2.0.x, 2.1.0 oder 2.2.0. Regeln in `src/pro.js`, `pruefeHerkunft`; Einzelheiten in `store-assets/BERICHT-2.2.1.md`. *Nachtrag 24.12.2026 (vc12):* Die App hält beim allerersten Start ab 2.2.1 fest, was sie vorgefunden hat; ein Abbruch vor der Entscheidung führt nie zu Pro. *Nachtrag 24.12.2026 (Entscheidung Jens, ab vc13, nur Android; ersetzt alles, was vorher „im Zweifel für den Nutzer“ war):* **Alle Schlupflöcher müssen zu, im Zweifel gibt es kein geschenktes Pro.** Ein Installations- oder Aktualisierungsdatum allein gibt nie Pro, auch in späteren Versionen nicht. Pro gibt es nur (a) mit einem Pro-Stand, den 2.1.0 oder 2.2.0 schon als Pro gespeichert hat, (b) mit einer echten Spur einer Version vor 2.1.0 (Einträge da oder App schon benutzt, und kein Pro-Stand) oder (c) mit einem bezahlten Kauf. Der Stichtag und die Uhrzeit können eine Spur nur noch entkräften. Was 2.1.0 oder 2.2.0 als kostenlos gespeichert hat, bleibt kostenlos. Alte Käufer oder Tester, die dadurch kein Pro bekommen, schreiben dem Support mit Kaufnachweis. Das Eintragen eines Erscheinungsdatums (`ERSCHEINEN_221_MS`) entfällt. Liste der Löcher: `store-assets/BERICHT-2.2.1-FIX2.md`. *Nachtrag 25.12.2026 (Entscheidung Jens, iPhone ab 2.2.1 Build 8):* **Kein Stichtag mehr auf dem iPhone.** Bestandskäufer ist, wessen Kaufbeleg von Apple einen Build bis einschließlich 7 nennt. Sandbox, Xcode und „1.0“ zählen nie. `STICHTAG_GRENZE_IOS_MS` gibt es nicht mehr.
5. iOS 15 bleibt unterstützt; dort ohne Kaufbeleg wie Pro. *Nachtrag 25.12.2026 (iPhone ab 2.2.1):* Auf iOS 15 behält Pro, wer von 2.0.x oder 2.1.0 aktualisiert. Eine Neuinstallation auf iOS 15 hat die Grenze 3; frühere Käufer schreiben dem Support.
6. Pro-Status unklar (offline, Store antwortet nicht): wie Pro, nie sperren. *Nachtrag 24.12.2026 (Entscheidung Jens, ab 2.2.1 vc12, nur Android):* Ist „kostenlos“ einmal festgestellt, gilt es weiter, auch ohne Play Store und ohne Internet; die Grenze 3 bleibt. Wurde der Stand noch nie festgestellt, kann man die App nutzen, aber nicht mehr als 3 Einträge anlegen; antwortet Google Play später und findet einen Kauf, gilt sofort Pro. Wer Pro hat, behält es auch ohne Play Store und ohne Internet (Ausnahme erstatteter Kauf, siehe Punkt 10). Auf dem iPhone gilt weiter die alte Regel (unklar = wie Pro). *Nachtrag 25.12.2026 (Entscheidung Jens, iPhone ab 2.2.1):* Unklar heißt jetzt auch auf dem iPhone Grenze 3. Gespeichertes Pro gilt offline weiter.
7. Alle Einträge zählen zur Grenze (Abos und Verträge, auch gekündigte).
8. Sicherung wiederherstellen: alles normal, kein Trick mit dem Datum. *Nachtrag 24.12.2026 (ab 2.2.1 vc13, nur Android):* Ohne Pro lassen sich nur Sicherungen mit höchstens 3 Einträgen wiederherstellen. Hat jemand schon mehr Einträge in der App (z. B. nach einer Erstattung), dürfen es höchstens so viele sein. Sonst kommt das Kauf-Fenster, und nichts wird geändert. Mit Pro und auf dem iPhone gibt es keine Grenze. *Nachtrag 25.12.2026 (iPhone ab 2.2.1):* Die Grenze gilt jetzt genauso auf dem iPhone.
9. Apple-Familienfreigabe: ja.
10. Rückerstattung: Pro nur entziehen, wenn Apple bzw. Google das wirklich meldet (umgesetzt: Apple mit Widerrufsdatum). *Nachtrag 21.12.2026 (Prüfung F3):* Google meldet Erstattungen nur an einen Server (Voided Purchases API, Echtzeit-Benachrichtigungen), nie auf dem Handy. Eine leere Abfrage kann auch ein anderes Google-Konto sein. Deshalb nimmt die App Pro auf Android nie weg; erstattete Android-Käufe behalten Pro. *Nachtrag 24.12.2026 (ab 2.2.1 vc13, nur Android, ersetzt den vorigen Satz):* Findet Google Play einen gespeicherten Kauf bei 3 App-Starts hintereinander nicht und ist dabei nachweislich erreichbar (der Preis lässt sich laden), endet das gekaufte Pro. Offline wird nie gezählt. Das trifft auch jemanden, der im Play Store dauerhaft ein anderes Google-Konto nutzt; mit dem Kauf-Konto ist Pro sofort wieder da. Kein Eintrag geht verloren. Ein gekauftes Pro gilt außerdem nur für die Installation, auf der Google Play es bestätigt hat, und wandert nicht mehr per Sicherung auf fremde Handys. *Nachtrag 24.12.2026 (ab 2.2.1 vc14, nur Android):* Zwischen zwei Zählungen liegen mindestens 24 Stunden. Mehrere Starts am selben Tag zählen einmal, eine kurze Störung bei Google beendet Pro also nie. Gemessen wird mit der Laufzeit des Handys, nicht mit Datum und Uhrzeit, deshalb ist eine verstellte Uhr egal. Nach einem Neustart zählt nur die Zeit seit dem Einschalten; die Zeiten werden zusammengezählt. Wird der Kauf gefunden, beginnt die Zählung von vorn. Mit gültigem Pro sperrt eine defekte Pro-Datei das Eintragen nicht mehr.
11. Google Play Billing einbauen, Datenschutz-Angaben prüfen.
12. Kauf-Knopf: „Unbegrenzt freischalten – [Preis aus dem Store]“.
13. Bestandskäufer bekommen einmalig einen Danke-Hinweis.
14. Demo-Markennamen (src/demo-seed.js): erledigt 22.12.2026, neutrale Namen (Entscheidung Jens, ersetzt „später“).
15. Keine Fremd-SDKs, nur StoreKit 2 und Google Play Billing direkt.
16. Alle neuen Texte in DE, EN, ES, FR, PT.
17. (Nachfrage 21.12.2026) Googles Kauf-Bibliothek bringt einen Google-Protokolldienst mit Internet-Berechtigung mit. Entscheidung: **Internet-Berechtigung bleibt gesperrt** (per Manifest entfernt).

---

*Ab hier der ursprüngliche Plan vom 21.12.2026; Zahlen auf die Grenze 3 angepasst.*

**Hinweis zum Pfad:** C:\AboWarnerMobile gibt es nicht. Das Projekt liegt in **G:\AboWarnerMobile**, Zweig update-2.0.3.

---

## A) Bestandsaufnahme: So ist die App heute aufgebaut

| Thema | Stand heute |
|---|---|
| Aufbau | Capacitor 8, reines JavaScript in `src/`, wird mit esbuild nach `www/` gebündelt (`www/` ist nicht in Git) |
| Einträge | Eine Datei `abos.json` plus Sicherheitskopie `abos-kopie.json` im Datenordner der App (src/speicher.js, src/api.js). Die ID eines Eintrags enthält seine Entstehungszeit (`abo_` + Zeitstempel). |
| Weitere Einstellungen | Auf dem Gerät gespeichert: Sprache, Hauptwährung, Absenderdaten |
| Sprachen | Genau 5: Deutsch, Englisch (amerikanische Schreibweise, britische Handys behalten „postcode“), Spanisch, Französisch, Portugiesisch (Brasilien). Dateien in `src/i18n/`. |
| Versionen | package.json 2.0.3. Android versionCode 3 / 2.0.3. iOS 2.0.3 Build 5. Mindestens iOS 15.0, mindestens Android 7 (SDK 24). |
| Live in den Stores | Apple 2.0.2 und Google 2.0.2. 2.0.3 ist bei Apple vorbereitet, aber nicht eingereicht. |
| Plugins | App, Filesystem, Keyboard, Local Notifications, Share, Status Bar, dazu das eigene Plugin TextErkennung (iOS Vision, Android Tesseract). Nirgends Bezahl- oder Analysecode. |
| Android | Keine Internet-Berechtigung. Die automatische Android-Sicherung (`allowBackup`) ist eingeschaltet. |

**Hindernis vor dem Bauen:** `ios/App/App.xcodeproj/project.pbxproj` ist auf diesem Rechner gesperrt („Permission denied“, Rest vom alten Rechner). Genau in dieser Datei muss eine neue iOS-Datei eingetragen werden. Jens muss sie vorher als Administrator löschen, danach stelle ich sie aus Git wieder her. Das steht schon in der Funktionsliste.

---

## B) Plan: Welche Dateien ich ändere, was genau und warum

Neuer Zweig `update-2.1.0`, abgezweigt von update-2.0.3, damit die Korrektur der Währungsnamen dabei ist. master bleibt unangetastet.

| Datei | Was | Warum |
|---|---|---|
| **neu** `src/pro.js` | Regeln: Grenze = 3, Stichtag, Pro ja/nein, lokale Speicherung des Pro-Status | Eine zentrale Stelle, ohne Handy testbar |
| **neu** `ios/App/App/KaufPlugin.swift` | Apples Kaufsystem direkt (StoreKit 2): Preis laden, kaufen, wiederherstellen, prüfen, ob die App früher gekauft wurde | Kein fremder Dienst |
| **neu** `android/app/src/main/java/com/abowarner/pro/KaufPlugin.java` | Google Play Billing direkt: Preis laden, kaufen, Kauf bei Google bestätigen, wiederherstellen, erstes Installationsdatum der App | Kein fremder Dienst |
| **neu** `tests/pro.test.js` | Alle Entscheidungsfälle | Sicherheitsnetz |
| `src/api.js` | Kauffunktionen anbinden | Gleiches Muster wie TextErkennung |
| `src/index.js` | Pro-Status beim Start ermitteln. „+ Neues Abo“ öffnet den Pro-Dialog, wenn 3 Einträge da sind und Pro fehlt | Einstiegspunkt |
| `src/app.js` | Zweite Prüfung beim Speichern. Verhalten beim Wiederherstellen einer Sicherung (siehe Frage 6) | Doppelte Absicherung |
| `src/index.html`, `src/style.css` | Pro-Dialog und eine Statuszeile unter „Daten sichern“, mit den vorhandenen Stilen | Pflicht-Knopf „Käufe wiederherstellen“ |
| `src/i18n/de.js`, `en.js`, `es.js`, `fr.js`, `pt.js` | Neue Texte, dazu je ein Absatz in Hilfe und Datenschutz | 5 Sprachen |
| `ios/App/App/SceneDelegate.swift`, `android/.../MainActivity.java`, `ios/App/App.xcodeproj/project.pbxproj` | Plugin anmelden | Pflicht |
| `android/app/build.gradle` | Google Play Billing einbinden (aktuelle Version 8 oder neuer; Google verlangt seit 31.08.2026 mindestens 8). Version 2.1.0 / versionCode 4 | Pflicht |
| `package.json`, iOS-Version | 2.1.0 (die iOS-Buildnummer setzt Codemagic) | – |
| Später, eigener Schritt | Store-Texte, Prüfnotizen für Apple, Webseiten (dort steht „Einmalkauf 4,99 €“) | Erst bei der Umstellung |

Nicht betroffen: das Screenshot-Skript mit Demodaten. Im Browser gibt es keinen Store, deshalb läuft die App dort ohne Grenze.

---

## C) Bestandsnutzer werden automatisch Pro (getrennt für Apple und Google)

**Grundproblem:** Das Update geht live, während die App noch Geld kostet. Erst danach wird der Preis auf kostenlos gestellt. Versionsnummern können „gekauft“ und „kostenlos“ nicht unterscheiden. Das **Datum des ersten Kaufs bzw. der ersten Installation** kann es.

Deshalb steht ein **Stichtag** im Code. Wer vor diesem Tag gekauft bzw. installiert hat, ist Pro. Der Preis muss **vor** diesem Tag auf kostenlos gestellt werden. Mein Vorschlag: geplanter Umstellungstag + 7 Tage. Wer in diesen 7 Tagen kostenlos installiert, bekommt Pro geschenkt, das schadet nicht. Verschiebt sich die Umstellung über den Stichtag hinaus, braucht es ein kleines Update mit neuem Datum.

Zusätzlich gibt es eine **lokale Markierung auf dem Gerät**: Beim ersten Start von 2.1.0 merkt sich die App dauerhaft „Bestandsnutzer“, wenn schon Einträge oder Einstellungen einer älteren Version da sind. Das braucht kein Internet.

### Apple

1. **Kaufbeleg von Apple (AppTransaction):** Er enthält das Datum des ursprünglichen Downloads/Kaufs und die ursprüngliche Buildnummer. Er ist von Apple signiert und wird auf dem Gerät geprüft, es gehen keine Daten an uns.
   - Pro, wenn das Kaufdatum vor dem Stichtag liegt oder die ursprüngliche Buildnummer 5 oder kleiner ist (alle bezahlten Builds).
   - *Nachtrag 22.12.2026 (BERICHT-IOS-KAUF.md, Freigabe Jens):* Der Beleg zählt nur, wenn das Kaufdatum nach dem 01.01.2026 liegt, und nicht bei der Umgebung „Sandbox“ oder „Xcode“ (sonst schon). Fehlt das Kaufdatum oder ist es unlesbar, entscheidet die Buildnummer.
2. **Lokale Markierung** zusätzlich.
3. **Neues Gerät oder Neuinstallation:** Der Kaufbeleg kommt über den Apple-Account zurück. ✅ Sicher, braucht aber einmal Internet.
4. **⚠️ Testumgebung (TestFlight und Apples Prüfung):** Apple liefert dort immer Build „1.0“ und ein Platzhalter-Datum. Damit sähe jeder Tester und jeder Apple-Prüfer wie ein Bestandsnutzer aus, und der Prüfer fände den Kauf nie. Dafür lehnt Apple Apps ab. Lösung: In Apples Testumgebung wird der Kaufbeleg nicht beachtet, es zählt nur die lokale Markierung.
   - Folge: Der Weg „früher bei Apple gekauft“ ist **erst im Live-Betrieb wirklich prüfbar**. In TestFlight kann ich nur den Markierungs-Weg (2.0.3 installieren, Daten eintragen, auf 2.1.0 aktualisieren) und die Logik selbst testen.
5. **⚠️ iOS 15:** Den Kaufbeleg gibt es erst ab iOS 16. Die App unterstützt heute iOS 15 (Frage 3).

### Google

1. **Erstes Installationsdatum der App auf diesem Handy:** Android speichert es lokal, es bleibt bei Updates erhalten. Pro, wenn es vor dem Stichtag liegt. Kein Internet, keine Datenübertragung.
2. **Lokale Markierung.** Sie liegt im Datenordner der App, den die automatische Android-Sicherung auf einem neuen Handy normalerweise wiederherstellt. Ob das auf jedem Handy klappt, ist **nicht sicher**; ich teste es.
3. **⚠️ Was NICHT sicher geht:** Google bietet **keine** Möglichkeit abzufragen, ob jemand die App damals bezahlt hat. Löscht jemand die App und installiert sie nach der Umstellung neu, ohne Google-Sicherung, sieht die App einen neuen Nutzer.
   - Ausweg A: Support. Der Kunde schickt die Bestellnummer aus Googles Kaufbestätigung (GPA.…). Jens prüft sie in der Play Console und schickt einen kostenlosen Promo-Code für Pro.
   - Ausweg B: siehe Frage 6 (eigene Sicherungsdatei wiederherstellen).
   - Mehr kann ich ehrlicherweise nicht versprechen.
4. **⚠️ Google: Eine kostenlose App kann nie wieder kostenpflichtig werden.** Bei Apple geht das.

**Regel in jedem Fall:** Kein Eintrag wird je gelöscht oder versteckt. Wer über der Grenze liegt, kann weiter ansehen, bearbeiten, löschen und kündigen. Gesperrt ist nur das Anlegen eines neuen Eintrags. Lässt sich der Pro-Status nicht feststellen (z. B. offline und noch keine Antwort), schlage ich vor, den Nutzer als Pro zu behandeln (Frage 4). *Auf Android seit 2.2.1 vc12 geändert, siehe Entscheidung 6 mit Nachtrag.*

---

## D) Pflichtpunkte der Stores (Teil des Plans)

- **Knopf „Käufe wiederherstellen“** (Pflicht bei Apple): im Pro-Dialog und immer sichtbar in der Statuszeile.
- **Preis kommt aus dem Store**, nie fest eingetragen: Apple `displayPrice`, Google formatierter Preis. Er erscheint in der Store-Währung des Nutzers.
- **Offline:** Pro wird auf dem Gerät gespeichert, Apple und Google haben zusätzlich einen eigenen Zwischenspeicher. Kein Internet heißt keine Einschränkung, sobald Pro aktiv ist.
- **Google: Kauf innerhalb von 3 Tagen bestätigen**, sonst erstattet Google ihn automatisch. Die App bestätigt sofort und wiederholt das bei jedem Start.
- **„Zahlung ausstehend“** (Google Barzahlung, Apple Familienfreigabe „Kaufanfrage“): Pro erst, wenn die Zahlung bestätigt ist.
- **Apple: Beim App-Start auf Käufe hören** (z. B. wenn eine Freigabe später eintrifft).
- **Apple:** Der erste In-App-Kauf muss **zusammen mit** der App-Version eingereicht werden, mit Screenshot des Kaufbildschirms und Name und Beschreibung in allen 5 Sprachen.
- **Google:** Das Produkt lässt sich erst anlegen, wenn ein Build mit Abrechnungs-Berechtigung hochgeladen ist (interner Test).
- **Android ohne Internet-Berechtigung:** Nach dem Einbinden von Google Play Billing prüfe ich, dass keine dazukommt. Falls doch, melde ich es, bevor ich weitermache.
- **Datenschutz:** Datenschutztext in der App (5 Sprachen) und auf der Webseite ergänzen. Apples Datenschutzangaben und Googles Formular „Datensicherheit“ erneut prüfen (Frage 9).

---

## E) Was beim 4. Eintrag passiert (Texte auf Deutsch)

Tippt man bei 3 Einträgen ohne Pro auf **„+ Neues Abo“**, öffnet sich statt des Formulars der Pro-Dialog. Damit ist auch „Per Foto einlesen“ abgedeckt, weil das im Formular liegt.

- **Titel:** Unbegrenzt viele Abos mit Pro
- **Text:** In der kostenlosen Version kannst du bis zu 3 Abos oder Verträge eintragen, mit allen Funktionen. Mit Pro trägst du so viele ein, wie du möchtest.
- **Zusatz:** Einmal kaufen, kein Abo. Deine Daten bleiben wie bisher nur auf deinem Gerät.
- **Knöpfe:** „Unbegrenzt freischalten – {Preis}“ · „Käufe wiederherstellen“ · „Nicht jetzt“
- **Preis nicht ladbar:** Der Preis kann gerade nicht geladen werden. Für den Kauf brauchst du eine Internetverbindung. (Der Kaufen-Knopf ist dann ausgegraut.)
- **Erfolg:** „Danke! Pro ist freigeschaltet. Du kannst jetzt unbegrenzt viele Abos eintragen.“ Knopf „Weiter“, danach öffnet sich das Formular.
- **Abgebrochen:** keine Meldung, der Dialog bleibt offen.
- **Zahlung ausstehend:** Dein Kauf ist noch nicht abgeschlossen. Sobald die Zahlung bestätigt ist, wird Pro automatisch freigeschaltet.
- **Fehler:** Der Kauf hat nicht geklappt. Bitte versuch es später noch einmal.
- **Wiederherstellen ok:** Pro ist wiederhergestellt. Du kannst jetzt unbegrenzt viele Abos eintragen.
- **Wiederherstellen ohne Treffer:**
  - iPhone: Für diesen Apple-Account wurde kein Pro-Kauf gefunden. Bist du mit demselben Apple-Account angemeldet wie beim Kauf?
  - Android: Für dieses Google-Konto wurde kein Pro-Kauf gefunden. Bist du im Play Store mit demselben Konto angemeldet wie beim Kauf?
- **Wiederherstellen offline:** Keine Verbindung zum App Store bzw. zu Google Play. Bitte versuch es mit Internetverbindung noch einmal.
- **Statuszeile unter „Daten sichern“:**
  - Kostenlos: „Kostenlose Version: {n} von 3 Einträgen genutzt (Abos und Verträge).“ mit den Knöpfen „Unbegrenzt freischalten“ und „Käufe wiederherstellen“
  - Pro: „Pro freigeschaltet: unbegrenzt viele Abos“
- **Hilfe (neu):** Bis zu 3 Abos oder Verträge sind kostenlos, mit allen Funktionen. Pro ist ein einmaliger Kauf und erlaubt unbegrenzt viele. Wer die App vor der Umstellung gekauft hat, hat Pro automatisch. Auf einem neuen Handy: „Käufe wiederherstellen“ antippen.
- **Datenschutz (neu, Kira bitte rechtlich prüfen):** Kaufst du Pro, wickelt Apple bzw. Google den Kauf ab; es gelten deren Datenschutzbestimmungen. Die App fragt auf deinem Gerät beim App Store bzw. bei Google Play nach, ob ein Kauf besteht, und speichert nur „Pro freigeschaltet“ lokal. AppVektor erhält nur die Kaufangaben, die Apple bzw. Google an Anbieter weitergeben.

Alle Texte übersetze ich ins Englische, Spanische, Französische und Portugiesische. Kira prüft die Bedeutung.

---

## F) Was Jens selbst anlegt, und in welcher Reihenfolge

1. **Zuerst:** Gesperrte `project.pbxproj` als Administrator löschen (siehe A).
2. **App Store Connect:** In-App-Kauf anlegen.
   - Typ **„Nicht verbrauchbar“ (Non-Consumable)**
   - Produkt-ID-Vorschlag: `pro_unbegrenzt` (kann nie geändert oder wiederverwendet werden)
   - Preis 4,99 € (Basisland Deutschland)
   - Name und Beschreibung in allen 5 Sprachen, dazu der Screenshot des Kaufbildschirms. Texte und Screenshot liefere ich.
   - Familienfreigabe nach Frage 7.
3. **Play Console:**
   - Zuerst das 2.1.0-Bundle in den **internen Test** hochladen.
   - Dann ein Einmalprodukt mit **derselben ID** und der Kaufoption „Kaufen“ für 4,99 € anlegen, Landespreise automatisch umrechnen lassen. (Google kennt keinen Typ „nicht verbrauchbar“; die App verbraucht den Kauf einfach nie.)
   - Lizenztester eintragen.
4. Testen (G).
5. **2.1.0 einreichen bzw. veröffentlichen, noch kostenpflichtig**, bei Apple zusammen mit dem In-App-Kauf. Prüfnotizen anpassen: Der alte Hinweis „in der App wird nichts verkauft“ gilt nicht mehr.
6. **Feste Reihenfolge für den Preis (Nachtrag 22.12.2026, Prüfung Runde 3, V1):**
   - Den Preis in einem Store **erst auf 0 stellen, wenn 2.1.0 in genau diesem Store live ist**, und **spätestens am 10.01.2027** (*Nachtrag 23.12.2026:* bei Google mit 2.2.0 spätestens am 26.12.2026, siehe Entscheidung 4).
   - Grund: Ist der Preis 0, solange noch 2.0.3 im Store ist, wird jeder, der gratis lädt, später Pro (iPhone über „Build 1–5“, beide über „Daten einer älteren Version“). Ist 2.1.0 nach dem 10.01. noch kostenpflichtig, bekommt ein zahlender Neukunde kein Pro.
   - **Klappt das nicht bis zum 10.01.2027:** neues Datum in `src/pro.js` (seit 2.2.0 `STICHTAG_GRENZE_IOS_MS` bzw. `STICHTAG_GRENZE_ANDROID_MS`), neu bauen mit **iOS Build 7** und **Android versionCode 6**, erst dann umstellen.
   - Bei Apple lässt sich die Preisänderung vorab planen.
   - Bei Google ist sie endgültig (siehe C).
7. Danach Store-Texte und Webseiten anpassen (dort steht „Einmalkauf 4,99 €“).
8. Der offene Google-Punkt „Preise zurückstellen (DE 0,09 €, PL 0,39 PLN)“ erledigt sich mit der Umstellung auf kostenlos. Vorher kurz prüfen, ob diese Preise für die App selbst gelten.

---

## G) Testplan (vor dem Einreichen)

Jeweils auf iPhone (TestFlight) und Android (interner Test):

1. **Neuer Nutzer:** 3 Einträge gehen, der 4. öffnet den Dialog, der Preis kommt aus dem Store.
2. **Bestandsnutzer:** 2.0.3 mit Daten installieren, auf 2.1.0 aktualisieren, Pro ist aktiv und alle Einträge sind noch da.
3. **Bestandsnutzer ohne Einträge** (nur bei Android über das Installationsdatum prüfbar; bei Apple erst im Live-Betrieb, siehe C).
4. **Kauf** klappt, das Formular öffnet sich, unbegrenzt viele Einträge.
5. **Kauf abgebrochen:** keine Meldung, nichts ändert sich.
6. **Zahlung ausstehend** (Google-Testkarte „langsam“): kein Pro, bis bestätigt.
7. **Wiederherstellen** auf einem zweiten Gerät bzw. nach Neuinstallation.
8. **Offline:** Pro bleibt. Kostenloser Nutzer offline: Der Dialog zeigt die Meldung „nicht ladbar“.
9. **App löschen und neu installieren:** Apple über den Account. Android mit und ohne Google-Sicherung; Ergebnis ehrlich festhalten.
10. **Sprachwechsel** durch alle 5 Sprachen: Dialog, Statuszeile, Hilfe, Datenschutz, nichts abgeschnitten bei 360 px.
11. **Kostenloser Nutzer mit 3 Einträgen:** Bearbeiten, Löschen, Kündigen und „Kündigungsschreiben“ funktionieren weiter.
12. **Sicherung wiederherstellen** mit mehr als 3 Einträgen (entschieden: alles wird wiederhergestellt).
13. **Google:** Kauf bestätigt (keine automatische Erstattung nach 3 Tagen, geprüft in der Bestellübersicht der Play Console).
14. **Android:** keine Internet-Berechtigung im fertigen Bundle.
15. Alle automatischen Tests plus die neuen Pro-Tests.

---

## H) Risiken und offene Fragen

1. **Version:** Bekommt 2.0.3 erst eine eigene Veröffentlichung, oder geht es zusammen mit Pro als 2.1.0 raus? Mein Vorschlag: zusammen; die vorbereitete Apple-Store-Seite lässt sich auf 2.1.0 umbenennen.
2. **Stichtag:** Geplanter Umstellungstag + 7 Tage, in Ordnung? Welcher Tag?
3. **iOS 15:** Mindestversion auf iOS 16 anheben, oder iOS 15 weiter unterstützen und dort die App immer unbegrenzt lassen? Die Kaufprüfung geht dort nur mit viel Mehraufwand. Mein Vorschlag: iOS 15 behalten, dort immer unbegrenzt.
4. **Noch keine Antwort von Apple/Google:** Den Nutzer als Pro behandeln, bis die App es sicher weiß (mein Vorschlag: ja)?
5. **Zählung:** Zählen gekündigte bzw. beendete Einträge zu den 3? Mein Vorschlag: ja, alle Einträge zählen, weil das einfach zu erklären ist.
6. **Sicherung mit mehr als 3 Einträgen in der kostenlosen Version wiederherstellen:** Mein Vorschlag: immer komplett wiederherstellen lassen und nur das Anlegen neuer Einträge sperren.
   - Zusätzliche Möglichkeit: Enthält die Sicherung einen Eintrag, der vor dem Stichtag angelegt wurde, wird Pro automatisch freigeschaltet. Das würde den unsicheren Android-Fall bei Neuinstallation abdecken, ließe sich aber durch Bearbeiten der Datei umgehen.
7. **Apple-Familienfreigabe** für Pro: ja oder nein? Ist die Familienfreigabe für die bezahlte App heute eingeschaltet? Ob Familienmitglieder als Bestandsnutzer erkannt werden, ist **nicht sicher**.
8. **Erstattungen:** Soll Pro nach einer Erstattung entfernt werden? Mein Vorschlag: nur, wenn Apple die Erstattung ausdrücklich meldet. Bei Google einfach halten; ein Fehler würde nur das Anlegen sperren, nie Daten.
9. **Datenschutz-Formulare:** Googles Anleitung nennt Google Play Billing als Quelle für „Kaufverlauf“. Ob das als von uns erhobene Daten zählt, obwohl unsere App nichts sendet, ist **unklar**. Ich prüfe die Formulare vor der Veröffentlichung mit euch.
   - Dazu: Ob Google Play Billing selbst Diagnosedaten an Google sendet, ist **nicht geprüft**. Regel 5 erlaubt Google Play Billing direkt, aber unsere frühere Regel „keine Google-SDKs“ (ML Kit) ist berührt.
10. **Name:** Die App heißt schon „Abo-Warner Pro“. Soll der Kauf trotzdem „Pro“ heißen („Pro kaufen“)? Alternative: „Unbegrenzt freischalten“.
11. **Dank-Hinweis für Bestandsnutzer** (einmalig: „Du hast die App gekauft, für dich bleibt alles unbegrenzt“): ja oder nein?
12. **Technisches Risiko:** iOS-Code kann ich auf diesem Rechner nicht übersetzen; jeder Versuch läuft über Codemagic. Kleine Fehler kosten jeweils einen Lauf.
13. **Nebenbei gesehen, nicht Teil dieses Auftrags:** `src/demo-seed.js` enthält echte Markennamen (z. B. „Netflix“) als Demo-Einträge. Die Store-Screenshots wurden getrennt mit neutralen Daten gemacht, aber die Datei verstößt gegen die Marken-Regel. *Erledigt 22.12.2026 (Entscheidung Jens): neutrale Namen Streaming-Abo, Fitnessstudio, Haftpflichtversicherung, Musik-Abo.*

---

## I) Zeitschätzung

- **Umbau durch mich:** etwa 1,5–2 Arbeitstage (Logik + Tests etwa 0,5, beide Store-Plugins etwa 1, Dialog/Texte in 5 Sprachen etwa 0,5), dazu etwa ein halber Tag für Codemagic-Läufe.
- **Jens:** Einrichten in den Stores etwa 2 Stunden; Tests auf den Geräten etwa ein Tag gemeinsam.
- **Insgesamt mit Apple-Prüfung:** realistisch 1–2 Wochen. Erst danach wird der Preis umgestellt.

---

## Kurz für Jens

Die App wird kostenlos. Bis zu 3 Abos kosten nichts, für mehr zahlt man einmal 4,99 €. Wer schon gekauft hat, wird automatisch erkannt:

- **auf dem iPhone** über Apples Kaufbeleg,
- **bei Android** über das Datum, an dem die App installiert wurde.

Keine Daten verlassen das Handy, kein Eintrag wird je gelöscht.

Eine Lücke: Ein Android-Käufer, der die App nach der Umstellung löscht und ohne Google-Sicherung neu installiert, wird nicht automatisch erkannt. Er müsste sich beim Support melden und bekommt einen kostenlosen Code.

*Nachtrag 24.12.2026 (Support-Fall, Entscheidung Jens, wird nicht im Code gelöst):* Bekam 2.1.0 oder 2.2.0 auf einem Android-Handy nie eine Antwort vom Play Store, hat sie einen alten Käufer wie Pro behandelt, aber „nicht erkannt“ gespeichert. Nach dem Update auf 2.2.1 ist die App bei ihm kostenlos, alle Einträge bleiben. Er meldet sich mit seinem Kaufnachweis (Bestellnummer „GPA.…“) beim Support. Automatisch lösen lässt sich das nicht: Ein neuer Nutzer, der 2.2.0 gleich nach dem Öffnen beendet hat, hinterlässt denselben Stand (Loch 6). Vollständige Support-Liste: store-assets/BERICHT-2.2.1-FIX3.md.

Wichtige Reihenfolge: Erst das Produkt in beiden Stores anlegen, dann das Update veröffentlichen, erst danach den Preis auf kostenlos stellen. Google kann danach nie wieder kostenpflichtig werden.

Bevor ich anfange, brauche ich Antworten auf die Fragen 1–11 in Abschnitt H, und die gesperrte iOS-Datei muss gelöscht sein.

---

## Quellen

- Apple: AppTransaction.originalAppVersion – https://developer.apple.com/documentation/storekit/apptransaction/originalappversion
- Apple-Forum: originalAppVersion „1.0“ in der App-Prüfung – https://developer.apple.com/forums/thread/823953
- Apple-Forum: originalAppVersion live vs. TestFlight – https://developer.apple.com/forums/thread/772357
- Apple-Forum: Sandbox-Nutzer besitzen die App immer – https://developer.apple.com/forums/thread/756632
- Google: Zeitplan Play Billing Library – https://developer.android.com/google/play/billing/deprecation-faq
- Google: Vorbereitung Play Billing – https://developer.android.com/google/play/billing/getting-ready
- Google-Play-Hilfe: Einmalprodukte – https://support.google.com/googleplay/android-developer/answer/1153481
- Google: Angaben zur Datensicherheit – https://developer.android.com/privacy-and-security/declare-data-use
