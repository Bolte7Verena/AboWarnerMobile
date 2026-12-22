# Bericht: Neuer Stichtag 10.01.2027 und Schutz für Apples App-Prüfung

Stand: 22.12.2026 · Lilly · Branch `update-2.1.0`
Freigabe: Jens (Änderung aus BERICHT-IOS-KAUF.md, Frage 3, und neuer Stichtag).

## Kurzfassung

- **iPhone-Regel geändert** (`src/pro.js`, `werteStoreAus`). Apples Kaufbeleg zählt jetzt nur unter diesen Bedingungen:
  - Das erste Kaufdatum liegt **nach dem 01.01.2026**.
  - Die Umgebung ist **nicht** „Sandbox“ oder „Xcode“.
  - Fehlt das Kaufdatum oder ist es unlesbar, entscheidet wie bisher die Buildnummer.
- **Stichtag jetzt 10.01.2027** statt 31.01.2027, für iPhone und Android. Der 10.01. zählt in jeder Zeitzone noch mit (Grenze 11.01.2027, 12:00 UTC).
- **Tests:** 8 neue Tests. Alle **404 von 404** sind grün.
- **Android-Store-Bundle vc5 neu gebaut.** Das alte vc5 ist gelöscht. Im fertigen Bundle geprüft: Der Schalter ist aus, und das neue Datum ist drin.
- **Prüfnotiz für Apple** als Entwurf: `store-assets/pruefnotiz-2.1.0.md` (Englisch, darunter Deutsch).
- **Nicht gebaut:** iOS (bleibt Build 6) und das Test-Bundle vc4. Nichts hochgeladen, nichts gemergt.
- **Wichtig für die Umstellung:** Den Preis bei Apple und Google **vor dem 10.01.2027** auf kostenlos stellen. Wer am 10.01. noch kauft oder installiert, zählt als Bestand.

## 1. Was im Code geändert ist

**`src/pro.js`**

So entscheidet die App jetzt über den Apple-Kaufbeleg:

| Beleg | Ergebnis |
|---|---|
| Umgebung „Sandbox“ oder „Xcode“ (Groß-/Kleinschreibung egal) | kein Bestand, Stand klar, also kostenlos |
| Kaufdatum am oder vor dem 01.01.2026 (z. B. Apples Testdatum 01.08.2013) | kein Bestand, **auch nicht über die Buildnummer**, Stand klar, also kostenlos |
| Kaufdatum nach dem 01.01.2026 und vor der Stichtag-Grenze | Bestand (Pro) |
| Kaufdatum nach dem 01.01.2026, nach dem Stichtag, Build 1–5 | Bestand (Pro), wie bisher |
| Kaufdatum fehlt oder ist unlesbar | Build 1–5 = Bestand, sonst nicht (wie bisher) |
| Anderer Umgebungstext als erwartet (z. B. „production“, leer) | wird wie „Production“ behandelt, im Zweifel für den Käufer |

Neu sind die Konstanten `FRUEHESTES_ECHTES_KAUFDATUM_MS` (01.01.2026, 00:00 UTC) und `STICHTAG_GRENZE_MS` mit dem Wert 11.01.2027, 12:00 UTC.

Genau 01.01.2026 00:00 UTC zählt nicht, eine Millisekunde danach schon. Echte Käufe gibt es erst seit November 2026, deshalb spielt das keine Rolle.

**Android:** Es gilt dieselbe Grenze für das erste Installationsdatum. Sonst ist nichts geändert.

`KaufPlugin.swift` und `KaufPlugin.java` sind **nicht** geändert.

## 2. Wo das alte Datum stand und was ich gemacht habe

| Stelle | Gemacht |
|---|---|
| `src/pro.js` (Kopf-Kommentar, Konstante mit Kommentar) | auf 10.01.2027 / 11.01.2027 12:00 UTC |
| `android/app/build.gradle` (nur Kommentar) | auf 10.01.2027 |
| `tests/pro.test.js` (Stichtag-Test) | auf das neue Datum, zusätzlich Prüfung der genauen Grenze |
| `tests/pro-pruefung.test.js` (Fall S, 3 Zeitzonen) | auf das neue Datum |
| `PLAN-KOSTENLOS.md` (Entscheidung 4) | neues Datum mit Nachtrag und Grund; dazu Nachtrag zur iPhone-Regel |
| `FUNKTIONSLISTE.md` (2 Stellen) | neues Datum, alter Wert als „vorher“ genannt |
| Hilfe und Datenschutz in allen 5 Sprachen | **kein Datum enthalten**, dort steht nur „vor der Umstellung“. Nichts geändert. |
| Store-Texte, Codemagic, fastlane | kein Treffer |
| Alte Prüfberichte und BERICHT-IOS-KAUF.md | wie verlangt unverändert |

Gesucht habe ich nach „31.01.2027“, „2027, 1, 1“, „2027-01-31“, „31/01/2027“, „Stichtag“ und den Monatsnamen in allen 5 Sprachen. Nach der Änderung steht „31.01.2027“ nur noch in den alten Berichten und als Hinweis „vorher 31.01.2027“ im Plan und in der Liste.

## 3. Tests

**Neu (8 Tests in `tests/pro.test.js`):**
1. iPhone, Umgebung „Production“, Build „1.0“, Datum 01.08.2013 (Apples Testwerte) → kostenlos, Stand klar.
2. iPhone, Production, Build 3, gekauft 15.12.2026 → Pro.
3. iPhone, unbekannter Umgebungstext („production“, „PRODUCTION“, „Unbekannt“, leer, fehlt) mit echtem Datum → Pro. „Sandbox“ und „Xcode“ in jeder Schreibweise → kein Bestand.
4. Kaufdatum fehlt oder unlesbar (fehlt, null, leer, „abc“, NaN, 0, −5) → Build 4 = Pro, Build 6 = kostenlos.
5. Grenze 01.01.2026: genau 00:00 UTC zählt nicht, 1 Millisekunde später schon.
6. **iPhone:** gekauft am 10.01.2027 → Pro, am 12.01.2027 → kostenlos.
   - Geprüft für 10.01. in Samoa 23:59, Berlin mittags und Kiritimati 00:01.
   - Geprüft für 12.01. um 00:00 und 23:00 UTC.
   - Die Tests laufen den ganzen Start der App durch, nicht nur die Regel.
7. **Android:** installiert am 10.01.2027 → Pro, am 12.01.2027 → kostenlos. Dieselben Zeitpunkte, ganzer Ablauf.
8. Apple-Prüfer mit Testwerten unter „Production“: ganzer Ablauf kostenlos, der 4. Eintrag ist gesperrt, also erscheint das Kauf-Fenster.

**Ergebnis:** `npm test`: **404 von 404 grün** (vorher 396), 0 Fehler.

## 4. Android-Store-Bundle vc5

**Gebaut** nach Anleitung B in `PRUEFBERICHT-2.1.0-FIX.md`, in Git Bash:
- Die Variablen `AWP_KAUF_TEST` und `AWP_TEST_STAND` waren vorher leer und wurden zusätzlich gelöscht.
- Dann `node build.mjs`, `npx cap sync android` und `./gradlew bundleRelease --no-problems-report`.
- **BUILD SUCCESSFUL**, keine Datei gesperrt.

| | altes vc5 (21.12.2026) | neues vc5 (22.12.2026) |
|---|---|---|
| Datei | gelöscht | `builds/AboWarnerPro-2.1.0-release-vc5.aab` |
| SHA-256 | 1e0d790e…18342b | **6632ee53…71559d** |

**Im fertigen Bundle geprüft** (entpackt im Scratchpad):
- **versionCode 5, Versionsname „2.1.0“.** Direkt aus dem Bundle-Manifest gelesen. Das Wort „kauftest“ kommt im Manifest nicht vor.
- **Kauf-Test-Schalter aus.** Im übersetzten Code (`dexdump`) steht beim Wert `kaufTest` die Anweisung `const/4 v3, #int 0`. `kaufTest` kommt nur an dieser einen Stelle vor.
- **Neues Datum drin:** Im Web-Teil (`assets/public/index.js`) stehen `STICHTAG_GRENZE_MS = Date.UTC(2027, 0, 11, 12, 0, 0)`, `FRUEHESTES_ECHTES_KAUFDATUM_MS = Date.UTC(2026, 0, 1, 0, 0, 0)` und die neue Liste der Testumgebungen. Das alte Datum (`2027, 1, 1`) kommt 0-mal vor.
- **Keine INTERNET-Berechtigung.** Die Berechtigungen sind wie in Runde 2: BILLING, ACCESS_NETWORK_STATE, Erinnerungen, Neustart.
- **Signatur** mit demselben Upload-Zertifikat (SHA-256 19:72:C2:4C:…:22:04:2B) wie 2.0.2 und das alte vc5.

**Test-Bundle vc4** ist nicht neu gebaut, wie verlangt. Es enthält noch den alten Stichtag und die alte iPhone-Regel. Das ist für den Kauf-Test egal, denn dort zählt das Installationsdatum nicht. Hochladen in die Produktion: weiter nie.

## 5. Prüfnotiz für Apple

Datei: `store-assets/pruefnotiz-2.1.0.md`, Englisch zum Einfügen (etwa 1900 von höchstens 4000 Zeichen), darunter die deutsche Übersetzung.

**Inhalt:**
- Was der Kauf ist (`pro_unbegrenzt`, nicht verbrauchbar, kostenlos bis 3 Einträge).
- **Zwei Wege zum Kauf-Fenster:**
  - 3 Einträge anlegen, dann noch einmal „New subscription“ antippen.
  - Oder unten im Bereich „Back up your data“ auf „Unlock unlimited“ tippen.
- Wo „Restore purchases“ ist.
- Warum eine frische Installation nötig ist: Bestandskunden sehen keinen Kauf.
- Datenschutz in einem Satz.

Alle Knopftexte sind aus `src/i18n/en.js` übernommen. Die Pflichtfelder des Formulars habe ich mit `tests/pflichtfelder.test.js` abgeglichen, auch die Kündigungsfrist.

**Bitte freigeben (Jens).** Eingetragen wird die Notiz erst beim Einreichen.

## 6. Geprüft

- Den ganzen Diff selbst gelesen: `src/pro.js`, beide Testdateien, `build.gradle`, `PLAN-KOSTENLOS.md`, `FUNKTIONSLISTE.md`, die Prüfnotiz.
- **Sonderfälle der Regel:**
  - Zeitzonen am Stichtag: UTC−12, UTC−11, Berlin, UTC+14.
  - Grenze genau 01.01.2026.
  - Kaufdatum fehlt, null, leer, Text, 0, negativ, NaN.
  - Umgebung in anderer Schreibweise, leer oder fehlt.
  - Testwerte unter „Production“.
- `npm test` mit 404 von 404 grün.
- Das Bundle selbst ist entpackt und geprüft (Abschnitt 4).
- `git status`: Nur die gewollten Dateien sind geändert. `www/` und `android/app/build` sind nicht in Git.

## 7. Nicht geprüft

- **iOS ist nicht gebaut** (wie verlangt). Der neue Stand ist erst nach dem nächsten Codemagic-Lauf in TestFlight. Achtung: Build 6 lässt sich bei Apple nur einmal hochladen (siehe PRUEFBERICHT-2.1.0-FIX.md). Wurde Build 6 schon hochgeladen, braucht der neue Stand Build 7.
- **Ob Apple bei der Prüfung wirklich das Datum 2013 liefert:** weiter nicht belegt (siehe BERICHT-IOS-KAUF.md). Die neue Regel schützt in beiden Fällen, ob Apple „Sandbox“ meldet oder die Testwerte unter „Production“ liefert. Liefert Apple ein *aktuelles* Datum, wäre der Prüfer weiter Pro.
- **Das neue vc5 auf einem Handy:** nicht installiert und nicht ausprobiert, nicht hochgeladen.
- **Oberfläche:** nicht erneut im Browser angesehen. Es hat sich kein Text und kein Layout geändert.
- **Prüfnotiz:** Ob Apples Prüfer sie so umsetzt, zeigt erst die Prüfung. Den englischen Text sollte ein Muttersprachler gegenlesen (offener Punkt aus der Funktionsliste).
- **Review-Screenshot:** wie vereinbart noch nicht gemacht. Er kommt nach dem iPhone-Test.
