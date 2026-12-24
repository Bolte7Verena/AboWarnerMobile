# Bericht 2.2.0 – Eigene Mail-Auswahl (Android) und Rückfrage, Paket vc10

Stand: 24.12.2026. App-Zweig `update-2.2.0`.

**Paket:** `builds/AboWarnerPro-2.2.0-release-vc10.aab`
- 22.324.525 Bytes
- **SHA-256:** `2faa343f21818f30bc1b2cad1935d082ec9ddaa073d2fc0a29feb28cea3313cb`

Nichts hochgeladen, nichts eingereicht, Codemagic nicht gestartet, Webseite nicht veröffentlicht. Alte Pakete liegen unverändert in `builds/` (vc9 daneben). iOS unverändert: 2.1.0, Build 7.

## Ursache (Befund auf dem Samsung, vc9)

Belegt am Code. Am Gerät nachgestellt habe ich es nicht, dafür gibt es hier kein Samsung.

- **a) GMX Mail und WEB.DE Mail als „Android-System“ mit zweiter Auswahl.** `MailSicherungPlugin.java` (vc9) gab dem System-Teilen-Fenster je Mail-App einen `ACTION_SEND`-Intent, der nur das Paket nannte (`setPackage`), keine Activity. Hat eine App zwei Ziele für `ACTION_SEND` (bei beiden „Als Mail versenden“ und „In der Cloud speichern“), kann Android den Intent keinem Ziel zuordnen. Das Fenster zeigt dann das Android-eigene Auswahlfenster als Eintrag „Android-System“, und erst darin kommt die zweite Auswahl. Gmail hat nur ein Ziel, deshalb war es dort richtig. Die Vermutung im Auftrag stimmt also.
- **b) „Mehr“ führt auf eine leere Seite.** Der Grund-Intent des Fensters war ebenfalls auf ein Paket beschränkt (der erste Mail-Intent). „Mehr“ zeigt weitere Apps zu diesem Grund-Intent, und die waren alle schon oben zu sehen. Das ist die Erklärung aus dem Code, am Samsung nicht nachgeprüft.
- **c) „Letzte Sicherung: heute (per E-Mail)“ vor dem Abschicken.** vc9 zählte, sobald Android die Wahl einer App meldete (`EXTRA_CHOSEN_COMPONENT`). Ob die Mail verschickt wird, meldet Android nie.
- **Derselbe Fehler bei „Sicherung erstellen“:** Das Teilen-Plugin von Capacitor meldet Erfolg, sobald eine App geöffnet wurde (die eigene App geht in den Hintergrund), nicht wenn gespeichert wurde. Behoben wie bei der Mail.

## Was geändert ist

**Android, nur dort:**
- Eigenes Fenster „Mit welcher Mail-App sichern?“ zeigt alle Mail-Apps mit Namen und Symbol, jede genau einmal. Darunter stehen „Andere App“ und „Abbrechen“.
  - Welche Apps es gibt, liest die App über die vorhandene `<queries>`-Angabe `mailto:`. Keine neue Berechtigung, kein `QUERY_ALL_PACKAGES`, kein `INTERNET`.
  - Je App genau ein Ziel mit **genauer Activity** (`setClassName`). Hat eine App mehrere `ACTION_SEND`-Ziele, wird das genommen, das auch `mailto:` öffnet, also das Verfassen einer Mail. Ein Ziel wie „In der Cloud speichern“ öffnet kein `mailto:` und wird nie still gewählt.
  - Ist das nicht eindeutig, stehen die Ziele der App einzeln da, mit ihrer eigenen Beschriftung.
  - Antippen öffnet die neue Mail direkt mit Anhang, Betreff und Text. Das Leserecht für den Anhang bekommt nur dieses Paket. Lässt sich die App nicht öffnen, kommt die Meldung „„{name}“ ließ sich nicht öffnen. Bitte wähle eine andere App.“
  - „Andere App“ öffnet das normale Teilen-Fenster ohne Paket-Einschränkung, also mit allen Apps.
  - Ohne Mail-App steht ein Satz dazu im Fenster, dazu „Andere App“.
- **Gezählt wird erst nach einem „Ja“.** Kommt der Nutzer zurück, fragt die App:
  - nach einer Mail-App: „Hast du die Mail abgeschickt?“;
  - nach „Andere App“ und „Sicherung erstellen“: „Hast du die Sicherung gespeichert oder verschickt?“.
  - „Nein“, Zurück oder Tippen daneben lassen den alten Stand. „Ja“ vermerkt die Sicherung mit dem Zeitpunkt, zu dem die App geöffnet wurde. Ist inzwischen eine neuere Sicherung vermerkt, bleibt diese stehen.
- **App inzwischen beendet:** Die Frage wird vor dem Öffnen gemerkt, nur Weg und Zeitpunkt (`abo-warner:sicherungsfrage`).
  - Sie kommt einmal beim nächsten Start und wird beim Anzeigen entfernt.
  - Bei diesem Start kommt kein weiterer Hinweis. Ein fälliger Fristen-Hinweis erscheint beim Start danach. Die Mitteilungen zu Fristen sind davon nicht betroffen.
  - Ist der Danke-Hinweis fällig oder eine andere Meldung offen, wartet die Frage bis zum nächsten Start.
- Abbruch im Teilen-Menü und die „Übersicht als PDF“ fragen nie.

**iPhone:** nicht geändert. Geprüft habe ich:
- Nur „gesendet“ zählt. „Entwurf“ und „abgebrochen“ zählen nicht (MessageUI meldet das selbst).
- Es gibt kein Auswahlfenster und keine Frage.
- „Sicherung erstellen“ zählt wie bisher, wenn das System kein Abbrechen meldet.

**Texte:**
- Alle neuen Sätze in 5 Sprachen, siehe Tabelle.
- Datenschutz in der App und auf der Webseite um zwei Sätze ergänzt: Die Auswahl liest Name und Symbol nur für die Auswahl, und die offene Frage wird bis zur Antwort gemerkt.
- Webseite: in `datenschutz-2.2.0`, Stand 24.12.2026 (36961f2). Per Merge in `kostenlos-pro` übernommen (7fe50dd). Nicht veröffentlicht.
- Hilfe und Store-Texte stimmen weiter. Keiner der Texte behauptet etwas darüber, wann gezählt wird. Deshalb habe ich sie nicht geändert.

**Version:** versionCode 10, versionName 2.2.0. Ein Kauf-Test-Build bekäme künftig versionCode 9.

| Commit | Inhalt |
|---|---|
| dd03e57 | Android-Plugin: `ziele()`, `oeffne()` mit genauer Activity, JUnit-Test der Zielauswahl |
| 55f6849 | Auswahlfenster, Rückfrage, Start-Ablauf, Texte in 5 Sprachen, Datenschutz, Tests |
| 2464dfa | Prüfwerkzeuge angepasst, neu `tools/pruefen-mail.mjs` |
| 351cd41 | versionCode 10 |
| 1868414 | Prüfbericht Runde 3 aus dem vorigen Auftrag (lag noch ungespeichert im Ordner) |

## Neue Sätze in 5 Sprachen

| Schlüssel | DE | EN | ES | FR | PT |
|---|---|---|---|---|---|
| `mailwahl.titel` | Mit welcher Mail-App sichern? | Back up with which email app? | ¿Con qué app de correo quieres enviar la copia? | Avec quelle messagerie sauvegarder ? | Com qual app de e-mail fazer o backup? |
| `mailwahl.text` | Die Sicherung kommt als Anhang in eine neue Mail. Abschicken musst du sie selbst. | The backup goes into a new email as an attachment. You send it yourself. | La copia va como adjunto en un correo nuevo. El envío lo haces tú. | La sauvegarde est jointe à un nouvel e-mail. C’est vous qui l’envoyez. | O backup vai como anexo em um novo e-mail. Você mesmo o envia. |
| `mailwahl.keine` | Auf diesem Handy ist keine Mail-App installiert. Mit „Andere App“ kannst du die Sicherung trotzdem speichern oder verschicken. | No email app is installed on this phone. With “Other app” you can still save or send the backup. | En este móvil no hay ninguna app de correo instalada. Con «Otra app» puedes guardar o enviar la copia igualmente. | Aucune application de messagerie n’est installée sur ce téléphone. Avec « Autre application », vous pouvez quand même enregistrer ou envoyer la sauvegarde. | Não há nenhum app de e-mail instalado neste celular. Com “Outro app” você pode salvar ou enviar o backup mesmo assim. |
| `mailwahl.andere` | Andere App | Other app | Otra app | Autre application | Outro app |
| `mailwahl.nichtOeffenbar` | „{name}“ ließ sich nicht öffnen. Bitte wähle eine andere App. | “{name}” couldn’t be opened. Please choose another app. | No se ha podido abrir «{name}». Elige otra app. | Impossible d’ouvrir « {name} ». Veuillez choisir une autre application. | Não foi possível abrir “{name}”. Escolha outro app. |
| `frage.mailTitel` | Hast du die Mail abgeschickt? | Did you send the email? | ¿Has enviado el correo? | Avez-vous envoyé l’e-mail ? | Você enviou o e-mail? |
| `frage.mailText` | Nur eine abgeschickte Mail zählt als Sicherung. | Only a sent email counts as a backup. | Solo un correo enviado cuenta como copia de seguridad. | Seul un e-mail envoyé compte comme sauvegarde. | Só um e-mail enviado conta como backup. |
| `frage.dateiTitel` | Hast du die Sicherung gespeichert oder verschickt? | Did you save or send the backup? | ¿Has guardado o enviado la copia? | Avez-vous enregistré ou envoyé la sauvegarde ? | Você salvou ou enviou o backup? |
| `frage.dateiText` | Nur dann zählt sie als Sicherung. | Only then does it count as a backup. | Solo entonces cuenta como copia de seguridad. | C’est seulement dans ce cas qu’elle compte comme sauvegarde. | Só assim ele conta como backup. |
| `frage.ja` | Ja | Yes | Sí | Oui | Sim |
| `frage.nein` | Nein | No | No | Non | Não |
| `daten.mailVermerkt` | Sicherung per E-Mail vermerkt. | Email backup noted. | Copia por correo registrada. | Sauvegarde par e-mail enregistrée. | Backup por e-mail registrado. |
| `daten.dateiVermerkt` | Sicherung vermerkt. | Backup noted. | Copia de seguridad registrada. | Sauvegarde enregistrée. | Backup registrado. |
| `daten.nichtVermerkt` | Nicht als Sicherung vermerkt. Du kannst es jederzeit noch einmal versuchen. | Not noted as a backup. You can try again at any time. | No se ha registrado como copia. Puedes volver a intentarlo cuando quieras. | Pas enregistrée comme sauvegarde. Vous pouvez réessayer à tout moment. | Não registrado como backup. Você pode tentar de novo quando quiser. |
| Datenschutz „Sichern“ (Auswahl) | Auf Android zeigt die App dafür die Mail-Apps deines Geräts mit Namen und Symbol zur Auswahl. Diese Angaben liest sie nur für die Auswahl und speichert sie nicht. | On Android, the app shows the email apps on your device with their name and icon so you can choose. It reads this information only for the selection and does not store it. | En Android, la app muestra para ello las apps de correo de tu dispositivo con su nombre y su icono para que elijas. Lee estos datos solo para la selección y no los guarda. | Sur Android, l’application affiche pour cela les applications de messagerie de votre appareil avec leur nom et leur icône pour que vous choisissiez. Elle ne lit ces informations que pour ce choix et ne les enregistre pas. | No Android, o app mostra para isso os apps de e-mail do seu aparelho com nome e ícone para você escolher. Ele lê essas informações só para a escolha e não as guarda. |
| Datenschutz „Sichern“ (Frage) | Auf Android fragt die App nach dem Öffnen einer Mail- oder anderen App, ob du die Sicherung verschickt oder gespeichert hast. Bis zu deiner Antwort merkt sie sich dafür nur den Weg und den Zeitpunkt. | On Android, after opening an email app or another app, the app asks whether you sent or saved the backup. Until you answer, it remembers only the way and the time for this. | En Android, después de abrir una app de correo u otra app, la app te pregunta si has enviado o guardado la copia. Hasta que respondas, solo recuerda para ello la forma y el momento. | Sur Android, après l’ouverture d’une application de messagerie ou d’une autre application, l’application vous demande si vous avez envoyé ou enregistré la sauvegarde. Jusqu’à votre réponse, elle ne retient pour cela que le moyen utilisé et le moment. | No Android, depois de abrir um app de e-mail ou outro app, o app pergunta se você enviou ou salvou o backup. Até você responder, ele guarda para isso apenas a forma e o momento. |

## Testzahlen

| Prüfung | Ergebnis |
|---|---|
| `npm test` | 532 von 532 (17 neu in `tests/mailauswahl-220.test.js`; der alte Quelltext-Test zu Fund 9 ist ersetzt) |
| JUnit `MailZieleTest` (Zielauswahl in Java) | 8 von 8: ein Ziel (mit und ohne mailto); zwei Ziele, davon eines mailto (wird genommen); zwei ohne mailto bzw. beide mailto (beide einzeln); doppelte Meldungen; keines; drei Ziele |
| `tools/pruefen-220.mjs` | 476 von 476 |
| `tools/pruefen-220b.mjs` | 586 von 586 |
| `tools/pruefen-fix1.mjs` | 122 von 122 |
| `tools/pruefen-mail.mjs` (neu) | 662 von 662: App mit zwei Zielen, eine Mail-App, viele (jede einmal, scrollbar), keine, Ja, Nein, Tippen daneben, Abbruch mit Zurück und daneben, App nicht zu öffnen, App zwischendurch beendet (Mail-App, Andere App, Sicherung erstellen) mit Ja und Nein, kaputte gemerkte Frage, höchstens ein Hinweis beim Start, PDF fragt nie, iPhone. Ansichten: 5 Sprachen × 320/360/390 px × 100/200 % für Auswahl, keine Mail-App, beide Fragen und Meldungen, mit Layout-Prüfung und Bildern (angesehen: DE/FR/ES/PT bei 320–390 px, 100 und 200 %). |
| Gegenprobe | Absichtlich eingebaut „zählt schon vor der Frage“: `pruefen-mail` meldet 5 Fehler. Danach zurückgenommen und neu gebaut. |
| Webseite `datenschutz-2.2.0` / `kostenlos-pro` | `tsc --noEmit` und Build ohne Fehler. `/datenschutz` in 5 Sprachen × 320/360/390 × 100/200 %: 30 von 30 ohne Befund, neuer Satz überall auf der Seite. |

Hinweis zu `pruefen-220b`: Nach „Sicherung erstellen“ steht auf Android jetzt die Frage offen. Der folgende Klick „OK“ für das Wiederherstellen hätte sonst die Frage getroffen. Jetzt wird die Frage ausdrücklich beantwortet, und das Skript prüft, dass die Sicherung wirklich eingespielt wurde.

## Paket vc10 geprüft wie vc9

| Prüfung | Ergebnis |
|---|---|
| Bau | `npm run sync`, dann `gradlew :app:clean :app:bundleRelease --no-problems-report`: BUILD SUCCESSFUL. AWP_KAUF_TEST und AWP_TEST_STAND nicht gesetzt. `Package.swift` danach zurückgesetzt (Windows-Backslashes). |
| Archiv | `unzip -t` ohne Fehler, 472 Dateien, dieselben Namen wie vc9 |
| Unterschied zu vc9 | Byte-verschieden nur Web-Teil (`index.js`, `style.css`), `classes.dex`, Manifest, Build-Metadaten und Signaturdateien. `index.html`, Ressourcen, Bibliotheken und Sprachdaten byte-gleich. |
| Manifest | versionCode 10, versionName 2.2.0, minSdk 24, targetSdk 36, nicht debuggable. **Einziger Unterschied zu vc9: versionCode.** |
| Berechtigungen | RECEIVE_BOOT_COMPLETED, WAKE_LOCK, POST_NOTIFICATIONS, BILLING, ACCESS_NETWORK_STATE, DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION. **Kein INTERNET, kein QUERY_ALL_PACKAGES.** |
| Signatur | Upload-Schlüssel, Zertifikat SHA-256 `19:72:C2:4C:…:79:22:04:2B`, gleich vc9. `jarsigner -verify -strict` gibt Wort für Wort dasselbe aus wie bei vc9. |
| Web-Teil | `base/assets/public` byte-gleich mit `www/`, frisch aus `src` gebaut. Dazu nur cordova.js und cordova_plugins.js. |
| Kauf-Test aus | versionName ohne „-kauftest“, im dex kein „kauftest“ |
| Stichtage | `Date.UTC(2026, 11, 27, 12, 0, 0)` (Android 26.12.2026 einschließlich), `Date.UTC(2027, 0, 11, 12, 0, 0)` (iPhone 10.01.2027 einschließlich) |
| Test-Reste | 0 Treffer für `__antwort`, AWP_TEST, kauftest, :4173, 127.0.0.1, `__test_cfg` und die Testnamen aus den Prüfskripten. Test-Fußzeile nur hinter `if ("")`. |
| Alte Adressen | 0 Treffer für huebi176, web.de, wieticktkiwirklich, fonts.googleapis. Einzige Mailadresse kontakt@appvektor.com (index.js 51×, wie vc9). |

## Nur am echten Handy prüfbar

- Ob GMX Mail und WEB.DE Mail jetzt je einmal mit richtigem Namen erscheinen und direkt die neue Mail öffnen. Das hängt davon ab, dass ihr Ziel zum Verfassen auch `mailto:` öffnet. Wenn nicht, stehen ihre Ziele einzeln mit eigener Beschriftung da, und nichts wird still gewählt.
- Ob jede Mail-App den Anhang wirklich lesen kann. Das Leserecht ist gesetzt wie bisher, nur jetzt genau für ein Paket.
- Wann eine Mail-App zurückmeldet. Manche Apps starten in einer eigenen Aufgabe und melden sofort zurück. Dann steht die Frage schon in der App, während der Nutzer noch schreibt. Er sieht sie, wenn er zurückkommt.
- „Andere App“ auf dem Samsung: ob „Mehr“ jetzt Apps zeigt.
- Echtes Beenden der App durch Android, während die Mail-App offen ist. Im Browser nachgestellt durch Neuladen.
- Symbole: echte App-Symbole (adaptive Icons) als Bild in der Liste.
- iPhone: kein Gerät hier. Der iOS-Code ist unverändert.

## Hinweise

- **Kauf-Test-Build:** Nach der Regel „Store minus 1“ bekäme er jetzt versionCode 9. vc9 ist laut Befund schon im internen Test. Ein Kauf-Test-Build ließe sich dort also nicht hochladen. Wenn er gebraucht wird, die Regel vorher anpassen.
- Die Frage nach einem Neustart kommt vor einem Fristen-Hinweis, weil sie zu dem gehört, was der Nutzer gerade getan hat. Der Fristen-Hinweis kommt beim Start danach.
- Auf Jens' Handy steht von vc9 schon „Letzte Sicherung: heute (per E-Mail)“, obwohl vielleicht nichts verschickt wurde. Das bleibt so stehen. Die App kann alte Einträge nicht nachträglich prüfen.

## Nicht geprüft

- Play Console: kein Zugang. Ob versionCode 10 dort frei ist, ist nur lokal belegt (lokal höchstens vc9).
- bundletool `validate`: nicht vorhanden. Ersatz: gepacktes Manifest mit aapt2 gelesen, Vergleich Datei für Datei mit vc9.
- Echtes Android-Gerät und iPhone, siehe oben.
- Live-Webseite: nicht veröffentlicht.
