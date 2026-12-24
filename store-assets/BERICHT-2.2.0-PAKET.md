# Bericht 2.2.0 – Google-Paket vc9

Stand: 24.12.2026.

**Paket:** `builds/AboWarnerPro-2.2.0-release-vc9.aab`
- 22.320.185 Bytes
- **SHA-256:** `f409158116b93fb373b4ab339b892b58afcf1e83c836a918368e8bd82495e2ab`

Nichts hochgeladen, nichts eingereicht, Codemagic nicht gestartet, Webseite nicht veröffentlicht.
Alte Pakete liegen unverändert in `builds/`. iOS unverändert: 2.1.0, Build 7.

## Was geändert ist

App, Zweig `update-2.2.0`:

| Commit | Änderung |
|---|---|
| c0c0e31 | Hilfe „Wann erinnert mich die App?“: „Ist keine Sicherung vermerkt, frühestens 60 Tage nach dem ersten Eintrag.“ In 5 Sprachen sinngleich: „at the earliest“, „como muy pronto“, „au plus tôt“, „no mínimo“. Satzlängen-Test bestanden, neuer Test für den Satz. |
| f4a05b7 | `tools/pruefen-220.mjs` rechnet „vor 70 Tagen“ nach Kalendertagen. Ebenso 59, 61 und 100 Tage, die denselben Fehler hatten. Nachgerechnet für 23:30 und 23:59 vor Weihnachten, die Nacht der Zeitumstellung und Neujahr: immer genau N Kalendertage. |
| b509082 | Android `versionName` 2.2.0, `versionCode` 9 (Kauf-Test-Build künftig 8). Der Versionstest ist angepasst. `package.json` bleibt 2.1.0, die App liest es nirgends. |

Webseite (`G:\minimalist-landing-gen-main`):

| Zweig | Commits | Inhalt |
|---|---|---|
| datenschutz-2.2.0 | 1204740 | FR-Kontaktfenster: „Téléphone : …“ mit geschütztem Leerzeichen. Die übrigen Angaben im Fenster stehen in den Sprachtexten und hatten es schon. Andere Sprachen unverändert. |
| kostenlos-pro | a54d739 | Merge von datenschutz-2.2.0 |
| datenschutz-2.1.0 | 6c562e7, 6e20ca3, ccff0cc, a03c6ee | cherry-pick der Funde 13, 15, „z.B.“ und der FR-Änderung |

Der Hauptordner steht auf datenschutz-2.1.0 und ist sauber.

## Wichtig: Kontaktfenster in datenschutz-2.1.0 bei 200 %

- Oben ist das Fenster jetzt sichtbar und lässt sich scrollen. Vorher begann es bei −185 px.
- **Aber es ist breiter als der Bildschirm.** Die Seite selbst ist in diesem Zweig bei 200 % 554 px breit:
  - Kopfzeile mit Logo, Name und Sprachknopf, gemessen bis 468 px.
  - Chrome macht dann die ganze Ansicht breiter, auch das Fenster.
- Die Abhilfe ist Fund 24 aus Runde 1 (Schriftgrenzen auf Start- und Rechtsseiten, `grosse-schrift.ts`). Sie gibt es nur in datenschutz-2.2.0 und kostenlos-pro. Nicht übernommen, weil nicht beauftragt.
- Bei 100 % ist alles in Ordnung (121/121).
- Wird datenschutz-2.2.0 veröffentlicht, ist das Problem erledigt (dort 241/241 auch bei 200 %).

## Testzahlen

| Prüfung | Ergebnis |
|---|---|
| `npm test` | 516 von 516 (auch nach der Versionsänderung) |
| `tools/pruefen-220.mjs` | 469 von 469 |
| `tools/pruefen-220b.mjs` | 582 von 582 |
| `tools/pruefen-fix1.mjs` | 122 von 122 |
| Webseite `tsc --noEmit` und Build | datenschutz-2.1.0, datenschutz-2.2.0, kostenlos-pro: alle ohne Fehler |
| Kontaktfenster datenschutz-2.2.0 / kostenlos-pro | je 241 von 241 (5 Sprachen × 320/360/390 × 100 % und 200 %; Telefonzeile FR mit geschütztem Leerzeichen, sonst „: “) |
| Kontaktfenster datenschutz-2.1.0 | 100 %: 121 von 121. 200 %: Oberkante, Unterkante, Scrollen und Telefonzeile in Ordnung, aber 15 Layout-Funde wegen der zu breiten Seite (siehe oben) |

## Paket geprüft wie vc8

| Prüfung | Ergebnis |
|---|---|
| Bau | `npm run sync`, dann `gradlew :app:clean :app:bundleRelease --no-problems-report`: BUILD SUCCESSFUL. AWP_KAUF_TEST und AWP_TEST_STAND nicht gesetzt. `Package.swift` danach zurückgesetzt. |
| versionCode 9 frei | Lokal gibt es höchstens vc8 (`builds/`, `builds/_alt`). Kein Bericht, keine FUNKTIONSLISTE und kein Commit nennt vc9. In die Play Console kann ich nicht schauen. |
| Version im Paket | Manifest: versionCode 9, versionName 2.2.0, minSdk 24, targetSdk 36 |
| Archiv vollständig | `unzip -t` ohne Fehler, 472 Dateien (gleich viele wie vc8, gleiche Namen) |
| Unterschied zu vc8 | Byte-verschieden sind nur der Web-Teil (index.html, index.js, style.css), das Manifest, `classes.dex` (neue Plugins von 2.2.0), die Build-Metadaten und die Signaturdateien. Ressourcen, Bibliotheken und Sprachdaten (tessdata) sind byte-gleich. |
| Manifest gegenüber vc8 | Nur neu: die Abfrage `SENDTO mailto` (für „Per E-Mail sichern“, bekannt aus Auftrag 1) und „2.2.0“ statt „2.1.0“ |
| Signatur | Upload-Schlüssel, Zertifikat SHA-256 `19:72:C2:4C:…:79:22:04:2B`, gleich wie vc8. `jarsigner -verify -strict` gibt Wort für Wort dasselbe aus wie bei vc8. |
| Berechtigungen | RECEIVE_BOOT_COMPLETED, WAKE_LOCK, POST_NOTIFICATIONS, BILLING, ACCESS_NETWORK_STATE, DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION. **Kein INTERNET**, weder im gepackten Manifest noch im Paket-Manifest. |
| Web-Teil | `base/assets/public` byte-gleich mit `www/`, frisch aus `src` gebaut (Stand b509082, Arbeitsbaum sauber). Dazu nur die Capacitor-Dateien cordova.js und cordova_plugins.js. |
| Kauf-Test aus | `BuildConfig.KAUF_TEST = false`, versionName ohne „-kauftest“ |
| Stichtage | Im Web-Teil `Date.UTC(2026, 11, 27, 12)` = Android 26.12.2026 einschließlich, `Date.UTC(2027, 0, 11, 12)` = iPhone 10.01.2027 einschließlich |
| Test-Reste | Test-Fußzeile nur hinter `if ("")`. 0 Treffer für `__antwort`, AWP_TEST, kauftest, :4173 und 127.0.0.1. „localhost“ steht nur im Maschinencode von Capacitor, „CapacitorCustomPlatform“ nur im Capacitor-Kern. Beides genauso in vc8. |
| Alte Adressen | 0 Treffer für huebi176, web.de, wieticktkiwirklich und fonts.googleapis. „gstatic“ steht nur im Maschinencode der Android-Bibliothek, wie in vc8. Einzige Mailadresse im Web-Teil: kontakt@appvektor.com (51×). |

## Gepusht

Zu GitHub, ohne Force, kein Merge nach main, master oder update-2.1.0:

| Zweig | Stand |
|---|---|
| `update-2.2.0` (AboWarnerMobile) | Ende nach diesem Bericht und der FUNKTIONSLISTE; vorher a40d3a4 → f4a05b7 |
| `datenschutz-2.1.0` | e529462 → a03c6ee |
| `datenschutz-2.2.0` | 77449cc → 1204740 |
| `kostenlos-pro` | 76052d6 → a54d739 |

Veröffentlicht ein Push die Webseite automatisch? Nein, belegt:
- `wrangler.jsonc` sagt: Veröffentlichen per `npx wrangler deploy`. Im Repo gibt es keinen Workflow.
- Die Cloudflare-Liste (`wrangler deployments list`, nur gelesen) zeigt: Die letzten Auslieferungen lagen 21 und 35 Sekunden nach dem jeweiligen Commit, eine sogar 28 Sekunden davor. Für einen Build nach einem Push ist das zu schnell bzw. unmöglich.
- datenschutz-2.2.0 und kostenlos-pro wurden am 23.12. um 19:24 gepusht und nie ausgeliefert.
- Nach den Pushes von heute ist die letzte Auslieferung weiter die vom 23.12., 09:40 UTC. Die Live-Seite ist unverändert.

Codemagic: `codemagic.yaml` hat keinen `triggering`-Abschnitt, ein Push startet keinen Build.

## Hinweise

- Ein künftiger Kauf-Test-Build bekommt versionCode 8 (Regel: Store minus 1). Ist vc8 schon in der Play Console, ließe sich so ein Test-Build dort nicht hochladen. Dann die Regel anpassen.
- `package.json` sagt weiter 2.1.0. Die App liest den Wert nicht. Geändert ist nur, was der Auftrag nannte.

## Nicht geprüft

- Play Console: kein Zugang. Ob versionCode 9 dort frei ist, ist nur lokal belegt.
- bundletool `validate`: bundletool ist auf diesem Rechner nicht mehr vorhanden. Ersatz: gepacktes Manifest, Texte des Paket-Manifests, Vergleich Datei für Datei mit vc8.
- Echtes Android-Gerät: Installation von vc9, Update von 2.1.0, Mail-App-Auswahl.
- iOS: nicht gebaut (Codemagic nicht gestartet).
- Live-Webseite mit den neuen Ständen: nicht veröffentlicht.
- Cloudflare-Dashboard (Git-Anbindung) nicht eingesehen. Der Beleg oben stützt sich auf die Liste der Auslieferungen.
