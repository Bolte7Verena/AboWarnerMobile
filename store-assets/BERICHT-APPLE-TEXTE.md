# Bericht: Apple-Store-Texte 2.1.0 eingetragen

Stand 22.12.2026 · App 6824655836 · per App-Store-Connect-API (Schlüssel 737K3JKZZ7, nur lokal) · **nicht zur Prüfung eingereicht**

## App Store Connect

- Version 2.0.4 in **2.1.0** umbenannt (dieselbe Version, keine zweite angelegt). Zustand: „Vorbereitung für die Einreichung“.
- Veröffentlichung stand auf „automatisch nach Freigabe“ (AFTER_APPROVAL). Jetzt auf **manuell** gestellt (MANUAL).
- Weitere Sprachvarianten (z. B. en-GB, es-MX, fr-CA, pt-PT) gibt es bei Apple nicht. Es gibt nur die fünf Sprachen unten. Keine neue Sprache angelegt.
- Apple hat kein Feld abgelehnt. Alle Felder hat Apple mit 200 angenommen.

| Sprache | Name | Untertitel | Schlüsselwörter | Werbetext | Beschreibung | Neu in dieser Version |
|---|---|---|---|---|---|---|
| de-DE | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen |
| en-US | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen |
| es-ES | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen |
| fr-FR | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen |
| pt-BR | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen | eingetragen und verglichen |

„Verglichen“ heißt: danach von Apple neu ausgelesen und Zeichen für Zeichen mit store-assets/store-texte-2.1.0.md verglichen. Ergebnis: alles gleich.

**Prüfnotiz** (App-Prüfungsinformationen → Notizen): englischer Kasten aus store-assets/pruefnotiz-2.1.0.md eingetragen (1919 Zeichen) und verglichen: gleich. Das Feld war vorher leer, es gab also keinen alten Text zu ersetzen. Kontaktdaten und „Anmeldung erforderlich: nein“ sind unverändert (vorher und nachher verglichen).

**In-App-Kauf nur gelesen:** pro_unbegrenzt ist angelegt, Typ nicht verbrauchbar, Zustand „bereit zur Einreichung“ (READY_TO_SUBMIT). Er muss beim Einreichen zusammen mit der Version 2.1.0 mitgeschickt werden.

**Nicht angefasst:** Einreichung, Build (weiter keiner zugeordnet), Preis, Länder, Hauptsprache (steht bei Apple auf en-US), Bilder, TestFlight, In-App-Kauf, Google.

## Prüfung der Texte gegen den Code (Zweig update-2.1.0)

Geprüft und richtig: Grenze 3 Einträge (`GRATIS_GRENZE = 3` in src/pro.js), Pro als einmaliger, nicht verbrauchbarer Kauf, Bestandskäufer automatisch Pro, App ohne Internet nutzbar (unklarer Stand gilt als Pro), Internet nur für Kauf und Wiederherstellen über den Store, Erinnerungen 7 Tage vor Fristende und 3 Tage vor Probeende, Kartentexte, „Per Einschreiben“ und „Jederzeit kündbar“ in allen fünf Sprachen genau wie in src/i18n/. Die Knopftexte in der Prüfnotiz stehen genau so in src/i18n/en.js.

Zeichen nachgezählt: Alle Angaben in der Datei stimmen. Alle Felder liegen innerhalb der Grenzen.

**Korrigiert (1 Stelle):**
- en-US, Beschreibung: „Free trials: …“ → „Trial periods: …“. Grund: „Free“ heißt „kostenlos“, und das Wort soll in keiner Sprache vorkommen. Die anderen Sprachen sagen schon „Periodos de prueba“ / „Périodes d’essai“ / „Períodos de teste“. Länge jetzt 2693 statt 2691 Zeichen, die Angabe in der Datei ist angepasst.
- Außerdem die Statuszeile oben in der Datei: freigegeben und bei Apple eingetragen.

**Kein Fehler, aber zum Wissen:**
- „Bestandskäufer haben Pro automatisch“ stimmt im Normalfall. Ausnahme: Android auf einem neuen Handy ohne Google-Sicherung. Dann erkennt die App den Kauf nicht, und die Hilfe verweist an kontakt@appvektor.com. Im Store-Text ist das nicht erwähnt, ich habe es so gelassen.
- fr-FR, Schlüsselwörter: 97 Zeichen, aber 103 Bytes (wegen é, è). Apple hat das Feld angenommen.
- Die Prüfnotiz spricht von „free version“. Das ist richtig für Apples Prüfer und kein Store-Text.

## Nicht geprüft

- Ob die Texte im App Store richtig angezeigt werden. Das zeigt sich erst nach der Freigabe.
- Ob die Texte in ES/FR/PT sprachlich gut sind (keine Muttersprachler).
