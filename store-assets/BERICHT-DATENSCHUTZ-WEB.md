# Bericht: Datenschutz und Webseiten für 2.1.0

Stand 22.12.2026 · **Nichts veröffentlicht**, nichts bei Google oder Apple eingetragen, vc5 nicht neu gebaut, nichts gemergt.

> **Nachtrag 22.12.2026 (BERICHT-FIX-WEB-APP.md):** Store-Stand ist jetzt **vc6** (builds/AboWarnerPro-2.1.0-release-vc6.aab); vc5 liegt in builds/_alt und wird nicht hochgeladen. In vc6 nachgeprüft: gleiche Berechtigungen (kein INTERNET), gleiche Bibliotheksliste (244 Einträge gleich), gleiche Signatur. Die Antworten für Google und Apple unten gelten unverändert. Die Datenschutzseite ist inzwischen veröffentlicht, ebenso die neutralen Beispiele auf abo-warner-pro.com.

| Projekt | Zweig | Inhalt | Commit |
|---|---|---|---|
| abo-warner-pro.com (G:\minimalist-landing-gen-main) | `datenschutz-2.1.0` (von `main` = Live-Stand) | Teil A: Datenschutz, 5 Sprachen | 58cb85f |
| abo-warner-pro.com | `kostenlos-pro` (baut auf `datenschutz-2.1.0` auf) | Teil B: Startseite, Preis, FAQ, Titel, Beschreibung, Schema.org | 6e99bfd |
| appvektor.com (G:\appvektor-landing) | `kostenlos-pro` (von `sprachen` = Live-Stand) | Teil B: Produkttext | a2ac286 |

Alle drei Zweige sind auf GitHub gepusht. appvektor.com braucht für Teil A nichts (siehe Abschnitt „Teil A, Ergebnis“).

## Teil A, Ergebnis: Tatsachen aus dem fertigen Paket vc5

Geprüft wurde builds\AboWarnerPro-2.1.0-release-vc5.aab (SHA-256 60c822bd…27a0ea, also das dokumentierte Paket). Das Manifest wurde mit aapt2 aus dem SDK gelesen, die Bibliotheken aus den Abhängigkeitsdaten im Paket.

- **Berechtigungen:** RECEIVE_BOOT_COMPLETED, WAKE_LOCK, POST_NOTIFICATIONS, com.android.vending.BILLING, ACCESS_NETWORK_STATE und eine App-interne Berechtigung (DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION). **Keine INTERNET-Berechtigung, keine Standort-, Kamera- oder Foto-Berechtigung.**
- **Bibliotheken von Google:** Google Play Billing 9.2.1 bringt laut seiner eigenen POM-Datei mit: `transport-api/-runtime/-backend-cct` 3.x (Googles Protokoll-Upload, „Firelog“), `firebase-encoders`, `play-services-base/-basement/-tasks` und **`play-services-location` 19.0.0**. Dazu Tesseract 4.9.0 für die Texterkennung, sonst AndroidX und Capacitor. Im Code der App steht keine Internetadresse außer einer Google-Barrierefreiheitsadresse aus AndroidX.
- **Kann eine Bibliothek aus der App heraus Daten senden?** Der Protokolldienst (CCT) ist im Paket und hat Dienste im Manifest. Ohne INTERNET-Berechtigung lässt Android aber keine Netzverbindung aus dem App-Prozess zu. Die Standort-Bibliothek kann ohne Standort-Berechtigung keinen Standort lesen. Der Kauf selbst läuft über die Google-Play-App (Systemdienst), und die darf ins Internet. Was Google Play dabei überträgt, regeln Googles eigene Bedingungen. Das ist aus dem Paketaufbau abgeleitet, **nicht im laufenden Betrieb gemessen**.
- **Welche Kaufdaten die App bekommt:**
  - Android: ob ein Kauf von `pro_unbegrenzt` aktiv ist, der Preistext und das erste Installationsdatum. Der Kauf-Token wird nur im nativen Teil benutzt, um den Kauf bei Google zu bestätigen (acknowledge). Er geht nicht an die Oberfläche und wird nicht gespeichert.
  - iPhone: ob ein Kauf aktiv oder erstattet ist (revocationDate), dazu aus Apples Kaufbeleg der App die Umgebung, die ursprüngliche Version und das ursprüngliche Kaufdatum.
- **Was die App speichert:** nur auf dem Gerät, in pro-status.json und als Kopie im lokalen Speicher der WebView. Gespeichert werden: ob die App schon vorher gekauft war, der Grund dafür, ob Pro gekauft wurde, ob der Danke-Hinweis gezeigt wurde, und das Anlegedatum.
- **Was an AppVektor geht:** aus der App nichts. Es gibt keinen Server. AppVektor sieht nur, was Apple bzw. Google in ihren Konsolen an Verkaufsangaben zeigen.
- **iPhone:** Außer Capacitor gibt es keine Fremdbibliotheken. PrivacyInfo.xcprivacy meldet kein Tracking und keine erhobenen Daten.
- **appvektor.com:** Die Datenschutzerklärung beschreibt nur die Website. Die App verarbeitet dort nichts, ihr Link auf appvektor.com ist in der App und auf abo-warner-pro.com schon beschrieben. **Keine Änderung nötig.**

## 1. Google Play, Formular „Datensicherheit“

**Ergebnis: „Keine Daten erhoben, keine Daten weitergegeben“ stimmt weiter**, mit den Einschränkungen in Abschnitt 6.

Die Reihenfolge folgt Googles Hilfe. Die Bezeichnungen sind die der deutschen Hilfeseite; die genauen Knopftexte in der Play Console konnte ich nicht sehen.

1. **Übersicht:** keine Frage, nur lesen.
2. **Datenerhebung und Sicherheit, „Werden von Ihrer App erforderliche Nutzerdatentypen erhoben oder weitergegeben?“ → Nein.**
   - Begründung: „Erhebung“ heißt, dass Daten die App verlassen und das Gerät verlassen. Daten, die nur auf dem Gerät verarbeitet werden, sind ausgenommen. Die App hat keine Internetverbindung, und Kaufstatus und Installationsdatum werden nur auf dem Gerät ausgewertet. [Hilfe, Abschnitt Datenerhebung](https://support.google.com/googleplay/android-developer/answer/10787469?hl=de#collection)
   - Zum Kauf über Google Play: Zahlungsdaten, die ein Zahlungsdienst wie „Google Play's billing system“ selbst erhebt, müssen nicht angegeben werden, wenn die App sie nie sieht. Das trifft hier zu. Google bittet zusätzlich, „Bisherige Käufe“ (Kaufverlauf) zu prüfen. Die App überträgt keine Kaufdaten vom Gerät, also nein. [Hilfe, FAQ „external payment service“](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en)
   - Bibliotheken zählen mit. Die mitgelieferten Google-Bibliotheken können aus der App heraus nichts senden (keine INTERNET-Berechtigung). Für base, basement und tasks sagt Google: keine Datenerhebung. [Play-Services-Angaben](https://developers.google.com/android/guides/play-data-disclosure)
3. **„Ist die Erhebung aller Nutzerdaten durch Ihre App verschlüsselt?“** und **„Können Nutzer das Löschen ihrer Daten beantragen?“**: Diese Fragen kommen laut Hilfe nur nach „Ja“. Bei „Nein“ entfallen sie. [Hilfe, Schritte 4–5](https://support.google.com/googleplay/android-developer/answer/10787469?hl=de)
4. **Konto-Erstellung** (falls die Console danach fragt): „Meine App erlaubt keine Kontoerstellung“. Die App hat kein Konto, keine Anmeldung und keinen Server. Diese Frage steht nicht in der gelesenen Hilfe, siehe Abschnitt 6.
5. **Datentypen** und **Datennutzung und -verarbeitung:** entfallen bei „Nein“. Würde man doch etwas angeben, käme nur „Finanzdaten → Bisherige Käufe“ in Frage. Das wäre falsch, weil nichts das Gerät verlässt. [Datentypen](https://developer.android.com/privacy-and-security/declare-data-use?hl=de)
6. **Unabhängige Sicherheitsprüfung:** Nein. Sie ist freiwillig und kostenpflichtig. [Hilfe](https://support.google.com/googleplay/android-developer/answer/10787469?hl=de#independent_security_review)
7. **Familien-Abzeichen:** nicht zutreffend, die App richtet sich nicht an Kinder. [Hilfe](https://support.google.com/googleplay/android-developer/answer/10787469?hl=de#families)
8. **Vorschau, Einreichen:** Die Datenschutzerklärung (abo-warner-pro.com/datenschutz) wird unter „App-Inhalte“ verlinkt, nicht in diesem Formular.

## 2. Apple, App-Datenschutz

- **Frage: „Do you or your third-party partners collect data from this app?“ → „No, we do not collect data from this app“.** Danach folgen keine weiteren Fragen. [App Store Connect Hilfe](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/)
- Begründung: Bei Apple heißt „Collect“, dass Daten das Gerät so verlassen, dass ihr oder Partner sie länger als für die Anfrage nötig nutzen können. Daten, die nur auf dem Gerät verarbeitet werden, zählen nicht. Kaufbeleg und Kaufstatus wertet die App nur auf dem Gerät aus. [App privacy details](https://developer.apple.com/app-store/app-privacy-details/)
- Zu StoreKit: „You are not responsible for disclosing data collected by Apple.“ Was Apple beim Kauf erhebt, muss AppVektor also nicht angeben. [App privacy details](https://developer.apple.com/app-store/app-privacy-details/)
- Ausdrücklich zum In-App-Kauf sagt Apples Seite nichts. Die Einordnung folgt aus den beiden Regeln oben.

## 3. Neuer deutscher Datenschutztext (abo-warner-pro.com, Abschnitt 4 „Mobile App“)

**Geändert:** „Stand: 22. Dezember 2026“ (vorher 1. Dezember).

**Erster Absatz, angehängt:**
> Nur für den Kauf von Pro und das Wiederherstellen eines Kaufs (ab Version 2.1.0) braucht sie Internet; diese Verbindung stellt der App Store bzw. Google Play her (siehe „In-App-Kauf“).

**Liste der gespeicherten Angaben, neuer letzter Punkt:**
> ab Version 2.1.0 der Stand von Pro (siehe „In-App-Kauf“).

**Neu, drei Absätze vor dem Absatz zum Store-Betreiber:**
> In-App-Kauf (ab Version 2.1.0, freiwillig): In der App kannst du „Pro“ mit einem einmaligen Kauf freischalten. Den Kauf wickelt Apple (App Store) bzw. Google (Google Play) ab; dabei gelten deren Datenschutzbestimmungen. Deine Zahlungsdaten gibst du nur beim Store ein; die App erhält sie nicht.
>
> Damit die App weiß, ob Pro gilt, fragt sie auf deinem Gerät beim App Store bzw. bei Google Play nach, ob ein Kauf besteht. Außerdem prüft sie, seit wann du die App hast (iPhone und iPad: Kaufbeleg der App von Apple; Android: erstes Installationsdatum auf dem Gerät), denn wer die App schon vor der Umstellung auf Pro hatte, bekommt Pro automatisch. Das Ergebnis wertet die App nur auf deinem Gerät aus. Gespeichert wird dort nur der Stand von Pro: ob Pro freigeschaltet ist, aus welchem Grund (Kauf oder frühere Version), ob der einmalige Danke-Hinweis schon gezeigt wurde und wann dieser Stand angelegt wurde.
>
> Die App überträgt dabei keine Daten an uns. Wir erhalten nur die Verkaufsangaben, die Apple bzw. Google Anbietern von Apps bereitstellen (z. B. Verkaufs- und Umsatzberichte). Rechtsgrundlage dafür ist Art. 6 Abs. 1 lit. b DSGVO (Kaufvertrag) und für Buchhaltung und Steuern Art. 6 Abs. 1 lit. c DSGVO. Auf Android enthält die Kauf-Schnittstelle von Google (Google Play Billing) einen Protokolldienst von Google; die App hat keine Internet-Berechtigung, deshalb kann dieser Dienst aus der App heraus nichts senden.

Der Text stimmt vor und nach der Umstellung, weil er „ab Version 2.1.0“ sagt und keinen Preis nennt. EN, ES, FR und PT sind gleich aufgebaut.

**Abweichung zum Datenschutztext in der App (nur gemeldet, App nicht geändert):**
- Die App sagt „Auf deinem Gerät gespeichert wird nur, ob Pro freigeschaltet ist.“ Gespeichert werden aber zusätzlich der Grund, ob der Danke-Hinweis gezeigt wurde, und das Anlegedatum. Das ist harmlos, aber ungenau.
- Die Webseite nennt eine Rechtsgrundlage, die App nicht.
- Sonst passen beide Texte zusammen.

## 4. Neue deutsche Texte der Startseite (abo-warner-pro.com, Zweig kostenlos-pro)

- **Seitentitel:** Abo-Warner Pro – kostenlose Abo Warner App für Abos und Fristen
- **Beschreibung für Google:** Die Abo Warner App (auch Abowarner) für iPhone und Android: Abos und Verträge an einem Ort, Erinnerung vor Kündigungsfristen. Kostenlos laden, 3 Einträge gratis, Pro einmalig 4,99 €, kein Abo. Ohne Internet, alles bleibt auf dem Handy.
- **Schema.org:** `offers.price` = "0" EUR (vorher 4.99). Pro steht in der Beschreibung.
- **Startbereich, Text:** Die App für iPhone und Android. Kündigungsfristen und Kosten im Blick. Funktioniert ohne Internet, ohne Konto und ohne Bankdaten – alles bleibt auf deinem Handy. Internet brauchst du nur, um Pro zu kaufen oder wiederherzustellen.
- **Startbereich, Preiszeile:** Kostenlos laden. 3 Abos oder Verträge gratis, mit allen Funktionen. Pro für unbegrenzt viele: einmalig 4,99 €, kein Abo.
- **Abzeichen (Startbereich und Schluss):** „Pro einmalig 4,99 €, kein Abo“ · „Ohne Internet, ohne Konto, ohne Bankdaten“
- **Vorschau-Karten:** Streaming-Abo, Musik-Abo, Haftpflicht, Fitnessstudio (vorher echte Marken)
- **Leiste „Für alle deine Abos und Verträge, zum Beispiel“:** Streaming, Musik, Mobilfunk, Internet, Versicherung, Fitnessstudio (vorher sechs echte Marken)
- **Funktion „Lokal und privat“:** … Die App funktioniert ohne Internet; nur um Pro zu kaufen oder wiederherzustellen, brauchst du eine Verbindung.
- **FAQ „Sind meine Daten sicher?“, angehängt:** Kaufst du Pro, wickelt Apple bzw. Google den Kauf ab; die App erfährt nur, ob Pro freigeschaltet ist.
- **FAQ „Was kostet die App?“:** Laden ist kostenlos. Bis zu 3 Abos oder Verträge trägst du gratis ein, mit allen Funktionen. Für unbegrenzt viele gibt es Pro: einmalig 4,99 €, kein Abo, keine Werbung. Den Kauf wickelt Google Play bzw. der App Store ab; dort siehst du vor dem Kauf den genauen Preis in deiner Währung.
- **FAQ „Was passiert beim 4. Eintrag?“:** Hast du 3 Abos oder Verträge eingetragen (gekündigte zählen mit), öffnet sich beim nächsten „Neues Abo“ statt des Formulars ein Fenster zu Pro. Dort kannst du Pro kaufen, einen Kauf wiederherstellen oder „Nicht jetzt“ wählen. Deine Einträge bleiben voll nutzbar: Nichts wird gelöscht oder gesperrt, du kannst sie weiter bearbeiten, kündigen und sichern.
- **FAQ „Ich habe die App schon gekauft. Was nun?“:** Dann hast du Pro automatisch und zahlst nichts noch einmal. Die App erkennt das selbst: auf dem iPhone über Apples Kaufbeleg, auf Android über das Installationsdatum auf deinem Handy oder über deine vorhandenen Daten. Fehlt Pro trotzdem, tippe in der App ganz unten unter „Daten sichern“ auf „Käufe wiederherstellen“ oder schreib uns an kontakt@appvektor.com.
- **FAQ „Wie bekomme ich Pro auf ein neues Handy?“:** Installiere die App und tippe ganz unten unter „Daten sichern“ auf „Käufe wiederherstellen“. Melde dich dafür mit demselben Apple-Account bzw. Google-Konto an wie beim Kauf; dafür brauchst du kurz Internet. Hattest du die App schon vor der Umstellung: Auf dem iPhone reicht ebenfalls „Käufe wiederherstellen“. Auf Android ist Pro wieder da, wenn du mit der Google-Sicherung umziehst; ohne Google-Sicherung schreib uns bitte an kontakt@appvektor.com mit der Bestellnummer aus der Kaufbestätigung von Google Play (sie beginnt mit „GPA.“). Deine Abos selbst nimmst du mit „Sicherung erstellen“ und „Sicherung wiederherstellen“ mit.
- **Schlussbereich:** Kostenlos laden und mit 3 Abos oder Verträgen starten. Für unbegrenzt viele: Pro einmalig 4,99 €, kein Abo.
- **Ersetzt** wurden alle Aussagen „Einmalkauf 4,99 €“ als Preis der App (Preiszeile, FAQ, Schluss, Abzeichen, Beschreibung, Schema.org).

**appvektor.com, Produktkarte (Deutsch):**
- Unterzeile: „Kostenlos laden · Pro einmalig 4,99 €, kein Abo“.
- Text: Die App für iPhone und Android: Behalte deine Abos und Verträge im Blick, bevor eine Kündigungsfrist verstreicht. Kostenlos laden: 3 Abos oder Verträge gratis, mit allen Funktionen. Pro für unbegrenzt viele: einmalig 4,99 €, kein Abo. Funktioniert ohne Internet, ohne Konto und ohne Bankdaten – alles bleibt auf deinem Handy. Internet brauchst du nur, um Pro zu kaufen oder wiederherzustellen.
- Grundsatz „Fairer Preis“: „Kostenlos starten, für mehr einmal bezahlen. Keine versteckten Kosten, keine Werbung.“
- „Wer steckt dahinter?“: „höchstens einmal bezahlen, keine Abo-Falle“.

**Geprüft:** Beide Seiten lokal gebaut (appvektor: 12 von 12 Tests grün). Jede Sprache auf 360, 390 und 1280 px, mit allen Fragen aufgeklappt: kein seitlicher Überlauf, kein abgeschnittener Text, keine Skriptfehler, keine Markennamen im Text. Die Vorschaubilder liegen in store-assets\webseite-vorschau\ (abo-warner-pro-de-handy-390.png, abo-warner-pro-de-pc-1280.png).

## 5. Befehle zum Veröffentlichen

Beide Befehle habe ich nur mit `--dry-run` geprüft (lief durch, nichts hochgeladen).

**Teil A: nur Datenschutz abo-warner-pro.com (kann sofort):**
```
cd G:\minimalist-landing-gen-main
git checkout datenschutz-2.1.0
npm run build
npx wrangler deploy --config .output/server/wrangler.json
```

**Teil B: erst nach der Umstellung auf kostenlos** (enthält Teil A mit):
```
cd G:\minimalist-landing-gen-main
git checkout kostenlos-pro
npm run build
npx wrangler deploy --config .output/server/wrangler.json

cd G:\appvektor-landing
git checkout kostenlos-pro
npm run build
npx wrangler deploy
```

Danach die Zweige in `main` bzw. `sprachen` übernehmen. Das ist nicht gemacht (Auftrag: nichts mergen). Die Arbeitskopien stehen wieder auf `main` bzw. `sprachen` (Live-Stand).

## 6. Unklar oder nicht geprüft

- **Play Billing Library:** Google veröffentlicht für sie keine eigenen Datensicherheits-Angaben. Was die Google-Play-App beim Kauf überträgt, ist Googles Sache (Ausnahme für Zahlungsdienste). Dass der Protokolldienst aus der App nichts senden kann, folgt aus der fehlenden INTERNET-Berechtigung. Im Betrieb gemessen habe ich das nicht.
- **`play-services-location` 19.0.0** kommt mit der Kauf-Bibliothek. Ohne Standort-Berechtigung ist es wirkungslos. In der Datenschutzerklärung habe ich es nicht erwähnt.
- **Genaue Bezeichnungen in der Play Console und in App Store Connect:** Ich hatte keinen Zugang. Apples deutsche Hilfe gibt es nicht (404), deshalb stehen Apples Fragen auf Englisch.
- **Frage zur Konto-Erstellung:** Ob das Google-Formular sie heute stellt, steht nicht in der gelesenen Hilfe.
- **Rechtsgrundlage im Datenschutztext** (Art. 6 Abs. 1 lit. b/c DSGVO für die Verkaufsangaben): von Kira prüfen lassen.
- **Bild auf appvektor.com:** Das App-Bildschirmfoto in der Produktkarte (src/assets/abowarner-screenshot-liste.jpg) zeigt echte Marken („Netflix“, „Spotify Premium“). Das verstößt gegen die feste Regel und ist **schon live**. Ich habe es nicht ersetzt: Die neutralen Store-Bilder haben ein anderes Format, und der Austausch würde die Karte verändern. Entscheidung Jens: neues Bild mit neutralen Beispielen zuschneiden?
- **Abgeschaltete Sprachen auf abo-warner-pro.com:** Japanisch und Norwegisch enthalten noch alte Texte. Die Markennamen in der Vorschau habe ich dort auch ersetzt. Ebenso enthält das versteckte /dashboard Vorlagen mit echten Anbieternamen. Beides ist nicht sichtbar, aber noch im Code.
- **Kernaussage im Startbereich:** Sie steht in der bestehenden kleinen Preiszeile (Aufbau nicht geändert). Das Hauptargument „ohne Internet, ohne Konto, ohne Bankdaten“ steht im großen Text und in den Abzeichen.
- **Preis in anderen Ländern:** Die Seiten nennen überall 4,99 € (wie bisher). Die FAQ sagt, dass der Store den genauen Preis in der eigenen Währung zeigt.
- **Teil B darf erst online gehen, wenn der Preis auf 0 steht.** Vorher wären „Kostenlos laden“, „3 Einträge gratis“ und Schema.org-Preis 0 falsch.
- **Spanisch, Französisch, Portugiesisch:** nicht von Muttersprachlern gelesen.
- **Funktionsliste:** Der Punkt „abo-warner-pro.com auf eigene Adressen je Sprache umbauen“ war veraltet; das ist schon live (/en, /fr geprüft). Ich habe ihn abgehakt.
