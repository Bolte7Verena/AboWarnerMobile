Kann nicht eingereicht werden.

# Prüfbericht Abo-Warner Pro 2.2.1 (versionCode 11)

Stand 24.12.2026, Zweig update-2.2.1, Commit 2d2e891, Paket `builds/AboWarnerPro-2.2.1-release-vc11.aab`. Am Projekt wurde nichts geändert, gebaut oder hochgeladen. Neu ist nur dieser Bericht.

**Grund:** Im Datenschutztext der App steht in allen 5 Sprachen eine sinnlose Zahl mitten im Text (Fehler 1). Die Korrektur ist klein, braucht aber ein neues Paket. Ist versionCode 11 schon hochgeladen, braucht das neue Paket eine höhere Nummer.

**Was dagegen abzuwägen ist:** Solange 2.2.0 im Store ist, bekommen neue Nutzer bis 27.12.2026, 13:00 Uhr deutscher Zeit, Pro weiter geschenkt. Die Zahl steht auch schon in 2.2.0 (vc10), 2.2.1 macht es also nicht schlimmer. Kauf und Pro-Regeln (K1 bis K4, K6 bis K8) sind in Ordnung. Empfehlung: Fehler 1 bis 3 beheben, neu bauen, dann einreichen.

## 1. Fehler nach Wichtigkeit

| Nr. | Fehler | Wann beheben | Nachweis |
|---|---|---|---|
| 1 | Sinnlose Zahl im Datenschutztext, 5 Sprachen | vor dem Einreichen | ausgeführt |
| 2 | Pro ohne Bezahlung nach dem nächsten Update | am besten jetzt, spätestens vor 2.2.2 | ausgeführt |
| 3 | Pro ohne Bezahlung nach unterbrochenem ersten Start | am besten jetzt | ausgeführt, Antwort künstlich angehalten |
| 4 | Mehr als 3 Einträge bei sehr langsamem Play Store | bald | ausgeführt, Store nachgebaut |
| 5 | Datenschutztext der Webseite unvollständig | zusammen mit der Veröffentlichung | Texte verglichen |
| 6 | Seltener Fall: echter Käufer ohne Pro, im letzten Bericht falsch dargestellt | Bericht berichtigen, Support-Weg kennen | ausgeführt, Sicherung nachgestellt |
| 7 | Play Store nicht erreichbar: keine Grenze | deine Entscheidung | ausgeführt, Store nachgebaut |
| 8 | Kleinigkeiten in den Store-Texten | vor dem Einfügen | gelesen |

### Fehler 1: Sinnlose Zahl im Datenschutztext

Ablauf: App öffnen, Datenschutz, Absatz „Sichern“. Dort steht „… speichert sie nicht.30217 Die App verschickt …“.

| Sprache | Datei und Zeile | Zahl |
|---|---|---|
| Deutsch | `src/i18n/de.js:429` | 30217 |
| Englisch | `src/i18n/en.js:433` | 29718 |
| Spanisch | `src/i18n/es.js:429` | 30685 |
| Französisch | `src/i18n/fr.js:430` | 32546 |
| Portugiesisch | `src/i18n/pt.js:429` | 30144 |

- Die Zahlen sind seit Commit 55f6849 drin, also auch in vc10. Wie sie hineinkamen: Ursache unklar.
- Lösung: nur die Zahl löschen, Punkt und Leerzeichen bleiben.
- Der unveröffentlichte Webseiten-Zweig `datenschutz-2.2.0` hat denselben Fehler mit anderen Zahlen (10287, 29319, 48638, 69071, 89594). Vor dem Veröffentlichen löschen. Die Live-Webseite ist sauber.

### Fehler 2: Pro ohne Bezahlung nach dem nächsten Update

Stelle: `src/pro.js:160` und `:164`. Die App schließt aus einer Installation vor dem 27.12.2026 auf einen alten Nutzer, auch wenn es eine kostenlose 2.2.1 war.

- **a)** 2.2.1 vor dem 27.12.2026, 13:00 Uhr laden, nicht öffnen, erst nach dem Update auf z. B. 2.2.2 öffnen: Pro.
- **b)** 2.2.1 vor dem 27.12. laden und kostenlos nutzen, auf 2.2.2 aktualisieren, dann „App-Daten löschen“: Pro auf Dauer.
- **c)** Nach dem 27.12. mit zurückgestellter Uhr installieren, dann wie b): Pro.

Mit 2.2.1 allein geht das noch nicht, erst mit dem nächsten Update. Steht die Uhr richtig und wird erst nach dem 27.12. installiert, gibt es kein Pro. Der Satz im letzten Bericht, mit 2.2.1 bekomme keine neue Installation mehr Pro geschenkt, stimmt damit nicht ganz.

Lösungsidee: Die Grenze in Zeile 160 auf einen Zeitpunkt vor dem Erscheinen von 2.2.1 legen. Das schließt a) und b). Fall c) bleibt, weil die App der Uhr des Handys glauben muss. Achtung: Wer 2.2.0 kurz vor 2.2.1 installiert hat, darf dadurch sein Pro nicht verlieren.

### Fehler 3: Pro ohne Bezahlung nach unterbrochenem ersten Start

Stelle: `src/pro.js:295`, `:374`, `:385`.

1. Neue Installation. Handy und Play Store antworten beim ersten Start nicht rechtzeitig (Zeitlimit 3 Sekunden).
2. Die App speichert deshalb keinen Pro-Stand, lässt aber einen Eintrag zu.
3. Die App wird beendet, bevor eine Antwort kommt.
4. Der nächste Start hält den Eintrag für Daten eines alten Nutzers: Pro für immer.

Wie oft das auf echten Handys vorkommt, ist unklar. Lösungsidee: beim ersten Start sofort merken, dass 2.2.1 hier neu begonnen hat und die Prüfung noch offen ist.

### Fehler 4: Mehr als 3 Einträge bei sehr langsamem Play Store

Stelle: `src/pro-dialog.js:197` und `:198`. Die App wartet beim Öffnen des Formulars und beim Speichern je höchstens 3 Sekunden und lässt den Eintrag dann zu.

| Antwort des Play Store nach | Einträge ohne Pro |
|---|---|
| 1, 2,5 und 5 Sekunden | 3, Grenze hält |
| 9 Sekunden | 4 |
| 14 Sekunden | 5 |

Sobald die Antwort da ist, sperrt die App wieder. Pro wird nicht gespeichert. Bei jedem Start ist es wiederholbar.

### Fehler 5: Datenschutztext der Webseite

Die Live-Seite kennt nur den Stand 2.1.0. Die fehlenden Sätze stehen in Abschnitt 6.

### Fehler 6: Echter Käufer ohne Pro

Ablauf: 2.0.2 gekauft, nie einen Eintrag oder eine Einstellung gespeichert, dann neues Handy mit Google-Sicherung. 2.0.2 hinterlässt in diesem Fall keine Spur, die App zeigt „kostenlos“. Die Tabelle in `BERICHT-2.2.1.md` sagt für alte Käufer mit Google-Sicherung ohne Ausnahme „Pro“. Abhilfe ist der schon vorgesehene Weg: Mail mit Bestellnummer.

Weitere Fälle, im letzten Bericht schon genannt und bestätigt:
- Neues Handy ohne Google-Sicherung: Pro nur über die Mail.
- 2.1.0, dann 2.2.0, dann 2.2.1 mit dauerhaft weit vorgestellter Uhr: kein Pro.
- 2.2.0 kostenlos und Uhr beim Update 3 Tage zurückgestellt: Pro ohne Bezahlung.

### Fehler 7: Play Store nicht erreichbar

Das entspricht deiner Entscheidung Nr. 6 (im Zweifel nicht sperren). Es gilt aber auch für Nutzer, die die App schon als „kostenlos“ kennt: Nach einem Neustart ohne Play Store gingen im Test 7 statt 3 Einträge. Wer das nicht will, müsste den gemerkten Stand „kostenlos“ weiter gelten lassen.

### Fehler 8: Kleinigkeiten

- `store-texte-2.2.1.md:109` und `:115` (Französisch): Vor dem Fragezeichen steht ein normales Leerzeichen, im Text von 2.2.0 ein geschütztes. „Suchen und Ersetzen“ findet den Satz deshalb nicht, bitte von Hand ersetzen.
- Portugiesische Versionshinweise: „Fim da espera sem fim“ klingt holprig. Besser: „Chega de espera interminável“.
- Hilfe Englisch und Portugiesisch: Der Satz „after an update …, after reinstalling …“ ist holprig, aber richtig.

## 2. Der Ausreißer „frisch, Uhr zurückgestellt“

**Es liegt am Test, nicht an der App.** Das Testskript wartet nach dem Tippen auf „+“ genau 250 Millisekunden und schaut dann nur einmal nach.

- **Nachgestellt:** Ein einziger um 400 Millisekunden verzögerter Speicherzugriff ergibt genau das Bild aus dem Protokoll: Test durchgefallen, 3 Einträge, kostenlos.
- **Die Uhr spielt keine Rolle:** Es passiert bei zurückgestellter und bei richtiger Uhr gleich.
- **Gegenprobe:** Mit einem Test, der auf das Fenster wartet, hält die Grenze in 6 von 6 Läufen, beim Weiterarbeiten danach in 8 von 8 Prüfungen.
- **Unklar:** Welcher Zugriff damals wirklich langsam war, lässt sich nicht mehr belegen.

Mehr als 3 Einträge ohne Pro gehen dadurch nicht, sondern nur über die Fehler 4 und 7. Schnelles Tippen ist sicher: 40-mal Speichern bei 2 Einträgen ergab genau 3, 30-mal „+“ ein Fenster, 10-mal Kaufen einen Kauf.

## 3. Ausgeführt

### Paket

| Prüfung | Ergebnis |
|---|---|
| SHA-256 | stimmt: `c34dae82c4a8b48ae77cb6248c620e2430b00493f220acb16e053d5513114e2c` |
| Version | 2.2.1 im Paket gelesen, versionCode 11 in den Bau-Dateien dazu gelesen |
| Test-Schalter | aus (`KAUF_TEST = false` in den Bau-Dateien) |
| Signatur | gültig, gleiches Zertifikat wie vc10 |
| Berechtigungen | BILLING vorhanden, kein INTERNET, sonst wie vc10 |
| Inhalt | Web-Teil neu erzeugt und byte-gleich. Kauf-Teil neu übersetzt und gleich mit den gebauten Klassen |

### Vorhandene Tests: alle bestanden

| Test | Ergebnis |
|---|---|
| npm test | 552 von 552 |
| pruefen-kauf | 54 von 54 |
| pruefen-220 | 476 von 476 |
| pruefen-220b | 586 von 586 |
| pruefen fix1 | 122 von 122 |
| pruefen mail | 662 von 662 |
| MailZieleTest | 8 von 8 |
| Browserläufe 2.2.1 | 37, 43, 39 und 60, alle bestanden |

Keiner dieser Tests bemerkt Fehler 1. Ein Test, der nach Zahlen direkt hinter einem Punkt sucht, würde das künftig verhindern.

### K1 bis K8

| Punkt | Eigene Prüfung | Ergebnis |
|---|---|---|
| K1 bis K4 | 60.000 Zufallsläufe gegen das gebaute Kauf-Teil, 14.552 davon mit bezahltem Kauf | in Ordnung: kein Pro ohne bezahlten Kauf, jeder bezahlte Kauf erkannt und bestätigt |
| K5 | alle Fälle unten | in Ordnung bis auf Fehler 2, 3 und 6 |
| K6 | Hilfe für iPhone und Android getrennt, 5 Sprachen | in Ordnung |
| K7 | Kauf-Knopf bei 320 px | in Ordnung, 8 bis 9 px Rand |
| K8 | Kommentar im Code (nur gelesen) | in Ordnung |

### K5: alle Fälle

„Stichtag“ ist der 27.12.2026, 12:00 UTC (13:00 Uhr deutscher Zeit).

| Fall | Uhr | Ergebnis |
|---|---|---|
| Frisch installiert, vor, genau am und nach dem Stichtag | richtig, zurück, vor | kostenlos, auch nach Neustart |
| Update von 2.0.2 oder 2.1.0 | richtig, zurück, vor | Pro |
| Update von 2.2.0, vor dem Stichtag installiert | richtig | Pro |
| Update von 2.2.0, ab dem Stichtag installiert | richtig | kostenlos |
| In 2.2.0 gekauft | ohne Netz oder anderes Konto | Pro |
| Google-Sicherung aus 2.0.2 (mit Eintrag), 2.1.0 oder 2.2.0 mit Pro | richtig, zurück, vor | Pro |
| Google-Sicherung eines kostenlosen Nutzers | richtig, zurück, vor | kostenlos |
| Alter Käufer löscht nach dem Update die App-Daten | richtig | Pro bleibt |
| Käufer, Pro-Datei beschädigt, Store weg | richtig | Pro bleibt |

### Ganze App

- **Rundgang:** 5 Sprachen bei 320 und 360 px, 250 von 250 Prüfungen bestanden, keine JavaScript-Fehler. Dabei: Eintragen, Bearbeiten, Löschen, Kündigungsschreiben, Gekündigt, Sicherung, Hilfe, Sprache, Datenschutz, Impressum, Kontakt.
- **Erinnerungen und Sicherung:** nachgerechnet, 12 von 12.
- **Foto:** mit nachgebauter Texterkennung. Das Foto füllt nur das Formular und speichert nichts.
- **Texte:** 368 Textstellen in jeder der 5 Sprachen vorhanden, Platzhalter stimmig.

## 4. Nur gelesen

- Datenschutz- und Hilfetexte in 5 Sprachen vollständig, die kurzen Texte zum größten Teil. Rechtschreibung: außer Fehler 1 und 8 nichts gefunden. Ein Muttersprachler hat nicht gegengelesen.
- `store-texte-2.2.1.md`: passt zum Verhalten der App. Die Zeichenzahlen stimmen.
- Der letzte Bericht: falsch oder unvollständig waren die Stellen aus Fehler 2, 3, 4 und 6. Fehler 1 fehlte.

## 5. Nicht prüfbar

- echter Kauf, echte Antworten von Google, langsame Testkarte
- Update über den Play Store, echte Installationszeiten, echte Google-Sicherung
- Handy mit abgeschaltetem Play Store
- echte Kamera und Texterkennung, echte Mail-Apps, echte Mitteilungen
- Play Console: ob versionCode 11 frei, das Produkt aktiv und der App-Preis kostenlos ist
- iPhone: nicht geprüft
- Update von 2.0.1: nicht ausgeführt

## 6. Vorschlag für den Datenschutztext der Webseite

Verglichen mit https://abo-warner-pro.com/datenschutz. An der Webseite wurde nichts geändert.

### 6.1 Neu für 2.2.1: Prüfung auf eine frühere Version

Diese Sätze fehlen auch im vorbereiteten Zweig `datenschutz-2.2.0`. Sie gehören in den Absatz „In-App-Kauf“, dort in den Teil „Damit die App weiß, ob Pro gilt …“. Der erste Satz kommt hinter „… bekommt Pro automatisch.“, der zweite ist das neue Ende der Aufzählung.

| Sprache | Neuer Satz | Neues Ende der Aufzählung |
|---|---|---|
| Deutsch | Auf Android prüft sie dafür auch, ob schon eine frühere Version auf dem Gerät war (Zeitpunkt der letzten Aktualisierung und ob die App dort schon einmal geöffnet war). | …, wann dieser Stand angelegt wurde und auf Android, ob die Prüfung auf eine frühere Version erledigt ist. |
| Englisch | On Android, it also checks whether an earlier version was already on the device (time of the last update and whether the app had been opened there before). | …, when this status was created and, on Android, whether the check for an earlier version is done. |
| Spanisch | En Android también comprueba si ya había una versión anterior en el dispositivo (fecha de la última actualización y si la app ya se había abierto allí). | …, cuándo se creó este estado y, en Android, si ya se comprobó si había una versión anterior. |
| Französisch | Sur Android, elle vérifie aussi si une version antérieure se trouvait déjà sur l’appareil (date de la dernière mise à jour et si l’application y avait déjà été ouverte). | …, quand cet état a été créé et, sur Android, si la recherche d’une version antérieure est terminée. |
| Portugiesisch | No Android, ele também verifica se já havia uma versão anterior no aparelho (data da última atualização e se o app já tinha sido aberto ali). | …, quando esse status foi criado e, no Android, se a busca por uma versão anterior já foi feita. |

### 6.2 Seit 2.2.0 fehlende Absätze

Diese Absätze liegen fertig im Webseiten-Zweig `datenschutz-2.2.0` und sind nicht veröffentlicht. Hier stehen sie wörtlich, aber ohne die sinnlosen Zahlen aus Fehler 1. Die ersten beiden Zeilen je Sprache sind Punkte der Liste gespeicherter Daten. Die letzte Zeile ersetzt den bisherigen Absatz zur Speicherdauer.

#### Deutsch

> ab Version 2.1.0 der Stand von Pro (siehe „In-App-Kauf“),

> ab Version 2.2.0 Angaben zu Kündigungen, zur Erinnerung an eine Sicherung und (nur iPhone und iPad) zur Bitte um Bewertung (siehe unten).

> Sicherung (ab Version 2.2.0 auch per E-Mail, freiwillig): Tippst du auf „Sicherung erstellen“ oder „Per E-Mail sichern“, erstellt die App auf deinem Gerät eine Datei mit allen deinen Einträgen, auch mit Vertragsnummer, Kundennummer und Anschrift des Anbieters. Bei „Per E-Mail sichern“ übergibt die App diese Datei als Anhang an das Mailprogramm deines Geräts, gibt es keines, an das Teilen-Menü. Auf Android zeigt die App dafür die Mail-Apps deines Geräts mit Namen und Symbol zur Auswahl. Diese Angaben liest sie nur für die Auswahl und speichert sie nicht. Die App verschickt selbst nichts. Ob und an wen die Mail geht, entscheidest du im Mailprogramm. Verschickst du sie, überträgt sie dein E-Mail-Anbieter, und sie liegt danach in deinem Postfach (z.B. im Ordner „Gesendet“), bis du sie löschst; dafür gelten die Datenschutzbestimmungen deines E-Mail-Anbieters. AppVektor erhält die Datei nicht. Damit die App dich an eine Sicherung erinnern kann, speichert sie im lokalen Speicher der App nur, wann und auf welchem Weg zuletzt gesichert wurde, wann zuletzt etwas geändert wurde, seit wann Einträge vorhanden sind und ob du „Später“ gewählt hast. Auf Android fragt die App nach dem Öffnen einer Mail- oder anderen App, ob du die Sicherung verschickt oder gespeichert hast. Bis zu deiner Antwort merkt sie sich dafür nur den Weg und den Zeitpunkt.

> Kündigungen, Bestätigung und Ersparnis (ab Version 2.2.0): Markierst du einen Eintrag als gekündigt, speichert die App am Eintrag zusätzlich, an welchem Tag du das getan hast, ob die Kündigungsbestätigung da ist und wann sie wieder nachfragt. Löschst du einen gekündigten Eintrag, merkt sie sich im lokalen Speicher der App nur Betrag, Währung, Turnus, Vertragsende und eine interne Nummer dieser Kündigung (ohne Namen), damit die Ersparnis erhalten bleibt. Diese Angaben stehen auch in der Sicherungsdatei. Sie werden nicht übertragen. 14 Tage nach dem Markieren fragt die App beim Öffnen, ob die Bestätigung da ist; hast du Benachrichtigungen erlaubt, kommt zusätzlich eine lokale Benachrichtigung.

> Bitte um Bewertung (ab Version 2.2.0, nur iPhone und iPad): Gelegentlich fragt die App über die Schnittstelle von Apple an, ob Apple das Bewertungsfenster des App Store zeigen soll. Ob es erscheint, entscheidet Apple. Bewertest du die App, verarbeitet Apple die Bewertung nach seinen Datenschutzbestimmungen; die App erfährt nicht, ob und wie du bewertet hast. Im lokalen Speicher der App steht nur, wann zuletzt angefragt wurde. Auf Android gibt es diese Anfrage nicht.

> App weiterempfehlen (ab Version 2.2.0, freiwillig): Der Knopf „App weiterempfehlen“ öffnet das Teilen-Menü deines Geräts mit einem kurzen Text und der Adresse abo-warner-pro.com. Ob und an wen du ihn schickst, entscheidest du; die App erfährt es nicht und überträgt selbst nichts. Der Knopf „App bewerten“ öffnet nur die Seite der App im App Store bzw. bei Google Play; was du dort tust, verarbeitet Apple bzw. Google nach eigenen Datenschutzbestimmungen, die App erfährt davon nichts.

> Deine Daten bleiben gespeichert, bis du sie in der App löschst oder die App entfernst. Stellst du eine Sicherung wieder her (ab Version 2.0.2), behält die App die vorherige Abo-Liste als Sicherheitskopie auf dem Gerät, bis sie bei der nächsten Wiederherstellung ersetzt oder die App entfernt wird. Ab Version 2.0.2 legt die App außerdem automatisch eine zweite Kopie der Abo-Datei auf deinem Gerät an, um deine Abos wiederherzustellen, falls die Datei beschädigt wird; diese Kopie wird bei jeder Änderung mit geändert. War die Abo-Datei beschädigt, wird die beschädigte Datei auf dem Gerät aufgehoben, bis du die App entfernst. Eine per E-Mail verschickte Sicherung bleibt in deinem Postfach, bis du sie dort löschst; das Deinstallieren der App löscht sie nicht. Gemerkte Ersparnisse gelöschter Kündigungen bleiben im lokalen Speicher der App, bis du die App deinstallierst. Die App enthält keine Analyse-, Tracking- oder Werbedienste.

#### Englisch

> from version 2.1.0 the Pro status (see “In-app purchase”),

> from version 2.2.0 details on cancellations, on the backup reminder and (iPhone and iPad only) on the rating request (see below).

> Backups (from version 2.2.0 also by email, optional): If you tap “Create backup” or “Back up by email”, the app creates a file on your device containing all your entries, including contract number, customer number and the provider’s address. With “Back up by email”, the app hands this file as an attachment to your device’s email app, or to the share menu if there is none. On Android, the app shows the email apps on your device with their name and icon so you can choose. It reads this information only for the selection and does not store it. The app itself does not send anything. You decide in your email app whether the email is sent and to whom. If you send it, your email provider transmits it and it is then in your mailbox (e.g., in the “Sent” folder) until you delete it; your email provider’s privacy policy applies to this. AppVektor does not receive the file. So that the app can remind you to back up, it stores in the app’s local storage only when and how you last backed up, when something was last changed, since when entries have existed and whether you chose “Later”. On Android, after opening an email app or another app, the app asks whether you sent or saved the backup. Until you answer, it remembers only the way and the time for this.

> Cancellations, confirmation and savings (from version 2.2.0): When you mark an entry as canceled, the app also stores with the entry the day you did so, whether the cancellation confirmation has arrived and when it will ask again. If you delete a canceled entry, it keeps only the amount, currency, billing cycle, end date and an internal number of that cancellation (without the name) in the app’s local storage so that the savings are kept. This information is also included in the backup file. It is not transmitted. 14 days after you mark an entry, the app asks when you open it whether the confirmation has arrived; if you have allowed notifications, you also get a local notification.

> Rating request (from version 2.2.0, iPhone and iPad only): From time to time, the app uses Apple’s interface to ask whether Apple should show the App Store rating window. Apple decides whether it appears. If you rate the app, Apple processes the rating under its privacy policy; the app does not learn whether or how you rated it. The app’s local storage only records when it last asked. There is no such request on Android.

> Recommend this app (from version 2.2.0, optional): The “Recommend this app” button opens your device’s share menu with a short text and the address abo-warner-pro.com. You decide whether and to whom you send it; the app does not learn this and does not transmit anything itself. The “Rate this app” button only opens the app’s page in the App Store or on Google Play; anything you do there is processed by Apple or Google under their own privacy policies, and the app learns nothing about it.

> Your data remains stored until you delete it in the app or remove the app. If you restore a backup (from version 2.0.2), the app keeps the previous list of subscriptions as a safety copy on the device until it is replaced by the next restore or the app is removed. From version 2.0.2 the app also automatically keeps a second copy of the subscription file on your device so that your subscriptions can be restored if the file is damaged; this copy is updated with every change. If the subscription file was damaged, the damaged file is kept on the device until you remove the app. A backup sent by email stays in your mailbox until you delete it there; uninstalling the app does not delete it. Remembered savings from deleted cancellations stay in the app’s local storage until you uninstall the app. The app contains no analytics, tracking or advertising services.

#### Spanisch

> a partir de la versión 2.1.0, el estado de Pro (ver «Compra dentro de la app»),

> a partir de la versión 2.2.0, datos sobre cancelaciones, sobre el recordatorio de copia de seguridad y (solo iPhone y iPad) sobre la solicitud de valoración (ver más abajo).

> Copias de seguridad (a partir de la versión 2.2.0 también por correo, opcional): si tocas «Crear copia de seguridad» o «Enviar copia por correo», la app crea en tu dispositivo un archivo con todas tus entradas, incluidos el número de contrato, el número de cliente y la dirección del proveedor. Con «Enviar copia por correo», la app pasa este archivo como adjunto a la app de correo de tu dispositivo o, si no hay ninguna, al menú de compartir. En Android, la app muestra para ello las apps de correo de tu dispositivo con su nombre y su icono para que elijas. Lee estos datos solo para la selección y no los guarda. La app no envía nada por sí misma. Tú decides en tu app de correo si se envía el correo y a quién. Si lo envías, lo transmite tu proveedor de correo y después queda en tu buzón (p. ej. en la carpeta «Enviados») hasta que lo borres; para ello se aplica la política de privacidad de tu proveedor de correo. AppVektor no recibe el archivo. Para poder recordarte que hagas una copia, la app guarda en su almacenamiento local solo cuándo y de qué forma hiciste la última copia, cuándo se cambió algo por última vez, desde cuándo hay entradas y si elegiste «Más tarde». En Android, después de abrir una app de correo u otra app, la app te pregunta si has enviado o guardado la copia. Hasta que respondas, solo recuerda para ello la forma y el momento.

> Cancelaciones, confirmación y ahorro (a partir de la versión 2.2.0): si marcas una entrada como cancelada, la app guarda además en ella el día en que lo hiciste, si ha llegado la confirmación de la cancelación y cuándo volverá a preguntar. Si borras una entrada cancelada, solo conserva en el almacenamiento local de la app el importe, la moneda, la periodicidad, la fecha de fin y un número interno de esa cancelación (sin el nombre), para que el ahorro se mantenga. Estos datos también figuran en el archivo de copia de seguridad. No se transmiten. 14 días después de marcar una entrada, la app pregunta al abrirla si ha llegado la confirmación; si has permitido las notificaciones, recibes además una notificación local.

> Solicitud de valoración (a partir de la versión 2.2.0, solo iPhone y iPad): de vez en cuando, la app pregunta a través de la interfaz de Apple si Apple debe mostrar la ventana de valoración del App Store. Apple decide si aparece. Si valoras la app, Apple trata la valoración según su política de privacidad; la app no sabe si la has valorado ni cómo. En el almacenamiento local de la app solo se guarda cuándo se preguntó por última vez. En Android no existe esta solicitud.

> Recomendar la app (a partir de la versión 2.2.0, opcional): el botón «Recomendar la app» abre el menú de compartir de tu dispositivo con un texto breve y la dirección abo-warner-pro.com. Tú decides si lo envías y a quién; la app no lo sabe y no transmite nada por sí misma. El botón «Valorar la app» solo abre la página de la app en el App Store o en Google Play; lo que hagas allí lo trata Apple o Google según sus propias políticas de privacidad, y la app no se entera.

> Tus datos permanecen guardados hasta que los elimines en la app o desinstales la app. Si restauras una copia de seguridad (a partir de la versión 2.0.2), la app conserva la lista anterior de suscripciones como copia de respaldo en el dispositivo hasta que se sustituya en la siguiente restauración o se desinstale la app. A partir de la versión 2.0.2, la app guarda además automáticamente una segunda copia del archivo de suscripciones en tu dispositivo para poder restaurar tus suscripciones si el archivo se daña; esta copia se actualiza con cada cambio. Si el archivo de suscripciones estaba dañado, el archivo dañado se conserva en el dispositivo hasta que desinstales la app. Una copia enviada por correo se queda en tu buzón hasta que la borres allí; desinstalar la app no la borra. El ahorro guardado de cancelaciones borradas permanece en el almacenamiento local de la app hasta que la desinstales. La app no contiene servicios de análisis, seguimiento ni publicidad.

#### Französisch

> à partir de la version 2.1.0, l’état de Pro (voir « Achat intégré »),

> à partir de la version 2.2.0, des informations sur les résiliations, le rappel de sauvegarde et (iPhone et iPad uniquement) la demande d’évaluation (voir ci-dessous).

> Sauvegardes (à partir de la version 2.2.0 aussi par e-mail, facultatif) : si vous touchez « Créer une sauvegarde » ou « Sauvegarder par e-mail », l’application crée sur votre appareil un fichier contenant toutes vos entrées, y compris le numéro de contrat, le numéro de client et l’adresse du prestataire. Avec « Sauvegarder par e-mail », l’application transmet ce fichier en pièce jointe à l’application de messagerie de votre appareil ou, à défaut, au menu de partage. Sur Android, l’application affiche pour cela les applications de messagerie de votre appareil avec leur nom et leur icône pour que vous choisissiez. Elle ne lit ces informations que pour ce choix et ne les enregistre pas. L’application n’envoie rien elle-même. Vous décidez dans votre messagerie si l’e-mail est envoyé et à qui. Si vous l’envoyez, votre fournisseur de messagerie le transmet et il se trouve ensuite dans votre boîte mail (p. ex. dans le dossier « Envoyés ») jusqu’à ce que vous le supprimiez ; la politique de confidentialité de votre fournisseur de messagerie s’applique. AppVektor ne reçoit pas le fichier. Pour pouvoir vous rappeler de sauvegarder, l’application enregistre dans sa mémoire locale uniquement quand et comment la dernière sauvegarde a été faite, quand une modification a eu lieu pour la dernière fois, depuis quand des entrées existent et si vous avez choisi « Plus tard ». Sur Android, après l’ouverture d’une application de messagerie ou d’une autre application, l’application vous demande si vous avez envoyé ou enregistré la sauvegarde. Jusqu’à votre réponse, elle ne retient pour cela que le moyen utilisé et le moment.

> Résiliations, confirmation et économies (à partir de la version 2.2.0) : lorsque vous marquez une entrée comme résiliée, l’application enregistre aussi avec elle le jour où vous l’avez fait, si la confirmation de résiliation est arrivée et quand elle vous reposera la question. Si vous supprimez une entrée résiliée, elle ne conserve dans le stockage local de l’application que le montant, la devise, la périodicité, la date de fin et un numéro interne de cette résiliation (sans le nom), afin que l’économie reste comptée. Ces informations figurent aussi dans le fichier de sauvegarde. Elles ne sont pas transmises. 14 jours après avoir marqué une entrée, l’application vous demande à l’ouverture si la confirmation est arrivée ; si vous avez autorisé les notifications, vous recevez en plus une notification locale.

> Demande d’évaluation (à partir de la version 2.2.0, iPhone et iPad uniquement) : de temps en temps, l’application demande, via l’interface d’Apple, si Apple doit afficher la fenêtre d’évaluation de l’App Store. C’est Apple qui décide si elle apparaît. Si vous évaluez l’application, Apple traite l’évaluation selon sa politique de confidentialité ; l’application ne sait pas si ni comment vous l’avez évaluée. Le stockage local de l’application n’enregistre que la date de la dernière demande. Cette demande n’existe pas sur Android.

> Recommander l’application (à partir de la version 2.2.0, facultatif) : le bouton « Recommander l’application » ouvre le menu de partage de votre appareil avec un court texte et l’adresse abo-warner-pro.com. Vous décidez si vous l’envoyez et à qui ; l’application ne le sait pas et ne transmet rien elle-même. Le bouton « Évaluer l’application » ouvre seulement la page de l’application dans l’App Store ou sur Google Play ; ce que vous y faites est traité par Apple ou Google selon leurs propres règles de confidentialité, et l’application n’en sait rien.

> Vos données restent enregistrées jusqu’à ce que vous les supprimiez dans l’application ou que vous désinstalliez l’application. Si vous restaurez une sauvegarde (à partir de la version 2.0.2), l’application conserve la liste précédente des abonnements comme copie de sécurité sur l’appareil, jusqu’à son remplacement lors de la restauration suivante ou la désinstallation de l’application. À partir de la version 2.0.2, l’application conserve aussi automatiquement une deuxième copie du fichier des abonnements sur votre appareil afin de restaurer vos abonnements si le fichier est endommagé ; cette copie est mise à jour à chaque modification. Si le fichier des abonnements était endommagé, le fichier endommagé est conservé sur l’appareil jusqu’à la désinstallation de l’application. Une sauvegarde envoyée par e-mail reste dans votre boîte mail jusqu’à ce que vous l’y supprimiez ; la désinstallation de l’application ne la supprime pas. Les économies mémorisées des résiliations supprimées restent dans le stockage local de l’application jusqu’à sa désinstallation. L’application ne contient aucun service d’analyse, de suivi ou de publicité.

#### Portugiesisch

> a partir da versão 2.1.0, o status do Pro (ver “Compra no app”),

> a partir da versão 2.2.0, dados sobre cancelamentos, sobre o lembrete de backup e (só iPhone e iPad) sobre o pedido de avaliação (ver abaixo).

> Backups (a partir da versão 2.2.0 também por e-mail, opcional): se você tocar em “Criar backup” ou “Backup por e-mail”, o app cria no seu aparelho um arquivo com todos os seus cadastros, incluindo número do contrato, número de cliente e endereço do fornecedor. Com “Backup por e-mail”, o app passa esse arquivo como anexo para o app de e-mail do seu aparelho ou, se não houver nenhum, para o menu de compartilhamento. No Android, o app mostra para isso os apps de e-mail do seu aparelho com nome e ícone para você escolher. Ele lê essas informações só para a escolha e não as guarda. O app não envia nada sozinho. Você decide no seu app de e-mail se o e-mail é enviado e para quem. Se você o enviar, o seu provedor de e-mail o transmite e ele fica depois na sua caixa de e-mail (por exemplo, na pasta “Enviados”) até você apagá-lo; para isso vale a política de privacidade do seu provedor de e-mail. A AppVektor não recebe o arquivo. Para poder lembrar você de fazer backup, o app guarda no armazenamento local do app apenas quando e de que forma foi feito o último backup, quando algo foi alterado pela última vez, desde quando existem cadastros e se você escolheu “Mais tarde”. No Android, depois de abrir um app de e-mail ou outro app, o app pergunta se você enviou ou salvou o backup. Até você responder, ele guarda para isso apenas a forma e o momento.

> Cancelamentos, confirmação e economia (a partir da versão 2.2.0): quando você marca um item como cancelado, o app também salva nele o dia em que você fez isso, se a confirmação do cancelamento chegou e quando vai perguntar de novo. Se você excluir um item cancelado, o app guarda no armazenamento local apenas o valor, a moeda, a periodicidade, a data de término e um número interno desse cancelamento (sem o nome), para que a economia continue contando. Essas informações também ficam no arquivo de backup. Elas não são transmitidas. 14 dias depois de marcar uma entrada, o app pergunta ao abrir se a confirmação chegou; se você permitiu notificações, recebe também uma notificação local.

> Pedido de avaliação (a partir da versão 2.2.0, só iPhone e iPad): de vez em quando, o app pergunta, pela interface da Apple, se a Apple deve mostrar a janela de avaliação da App Store. Quem decide se ela aparece é a Apple. Se você avaliar o app, a Apple trata a avaliação conforme a política de privacidade dela; o app não fica sabendo se nem como você avaliou. No armazenamento local do app fica salvo apenas quando foi feito o último pedido. No Android não existe esse pedido.

> Recomendar o app (a partir da versão 2.2.0, opcional): o botão “Recomendar o app” abre o menu de compartilhamento do seu aparelho com um texto curto e o endereço abo-warner-pro.com. Você decide se e para quem envia; o app não fica sabendo e não transmite nada por conta própria. O botão “Avaliar o app” só abre a página do app na App Store ou no Google Play; o que você fizer lá é tratado pela Apple ou pelo Google conforme as políticas de privacidade deles, e o app não fica sabendo.

> Seus dados ficam salvos até que você os exclua no app ou remova o app. Se você restaurar um backup (a partir da versão 2.0.2), o app mantém a lista anterior de assinaturas como cópia de segurança no aparelho, até que ela seja substituída na próxima restauração ou o app seja removido. A partir da versão 2.0.2, o app também mantém automaticamente uma segunda cópia do arquivo de assinaturas no seu aparelho para restaurar suas assinaturas se o arquivo for danificado; essa cópia é atualizada a cada alteração. Se o arquivo de assinaturas estava danificado, o arquivo danificado é guardado no aparelho até que você remova o app. Um backup enviado por e-mail fica na sua caixa de e-mail até você apagá-lo lá; desinstalar o app não o apaga. A economia guardada de cancelamentos excluídos fica no armazenamento local do app até você desinstalá-lo. O app não contém serviços de análise, rastreamento ou publicidade.
