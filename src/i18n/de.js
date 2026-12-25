/**
 * de.js | Deutsch — Ausgangssprache von Abo-Warner Pro.
 * Schlüssel sind für alle Sprachen gleich; Platzhalter in {geschweiften
 * Klammern} werden zur Laufzeit ersetzt. Einträge mit ".eins" sind
 * Einzahl-Varianten (z.B. "1 Tag" statt "1 Tage"), siehe tAnzahl in i18n.js.
 */

export default {
    // --- Kopf, Einleitung, Werkzeugleiste ---
    'kopf.hilfe': 'Hilfe',
    'kopf.sprache': 'Sprache und Währung',
    'start.titel': 'Abo-Übersicht',
    'start.subline': 'Alles im Blick',
    'start.untertitel': 'Behalte alle Verträge, Kosten und Kündigungsfristen an einem Ort.',
    'suche.platzhalter': 'Abos suchen …',
    'knopf.neuesAbo': 'Neues Abo',

    // --- Übersichtskacheln ---
    'stat.aktiv': 'Aktive Abos',
    'stat.monat': 'Kosten / Monat',
    'stat.jahr': 'Kosten / Jahr',
    'stat.fristen': 'Fristen fällig',
    'summe.ca': 'ca.',
    'summe.nichtEnthalten': 'Nicht eingerechnet: {liste} (kein Kurs hinterlegt)',

    // --- Liste, Filter, Karten ---
    'filter.alle': 'Alle',
    'liste.leer': 'Keine Abos gefunden.',
    // Leere Liste beim ersten Start (ab 2.2.0); Beispiele durch Komma getrennt.
    'leer.titel': 'Was kostet dich regelmäßig Geld?',
    'leer.text': 'Trag hier alles ein, was regelmäßig abgebucht wird, nicht nur Streaming-Abos. Zum Beispiel:',
    'leer.beispiele': 'Miete,Strom,Handy,Versicherung,Fitnessstudio,Streaming',
    'leer.privat': 'Kein Bankzugang, kein Internet: Alles bleibt auf deinem Handy.',
    'leer.knopf': 'Ersten Eintrag anlegen',
    'status.kritisch': 'Kritisch',
    'status.warnung': 'Bald fällig',
    'status.sicher': 'Sicher',
    'status.gekuendigt': 'Gekündigt',
    'karte.gekuendigtZum': 'Gekündigt zum {datum}',
    'karte.moeglichBis': 'Kündigung möglich bis {datum}',
    'karte.probeEndet': 'Probezeit endet am {datum}',
    'karte.probeBadge': 'Probeabo',
    'karte.keineZahlung': 'Keine weitere Zahlung',
    'karte.naechsteZahlung': 'Nächste Zahlung: {datum}',
    'karte.tageBisZahlung': '{tage} Tage bis Zahlung · Frist {frist}',
    'karte.tageBisZahlung.eins': '{tage} Tag bis Zahlung · Frist {frist}',
    'karte.zahlungHeute': 'Zahlung heute · Frist {frist}',
    'karte.laeuftHeuteAus': 'Läuft heute aus',
    'karte.jederzeit': 'Jederzeit kündbar',
    'karte.vorZahlung': 'vor der nächsten Zahlung am {datum}',
    'karte.heuteZahlung': 'heute Zahlung, die nächste am {datum}',
    'karte.fristPruefen': 'Frist prüfen',
    'karte.laeuftNoch': 'Läuft noch {anzahl} Tage',
    'karte.laeuftNoch.eins': 'Läuft noch {anzahl} Tag',
    'knopf.bearbeiten': 'Bearbeiten',
    'knopf.kuendigen': 'Kündigen',
    'knopf.loeschen': 'Löschen',
    'knopf.speichern': 'Speichern',
    'knopf.abbrechen': 'Abbrechen',
    'knopf.schliessen': 'Schließen',
    'knopf.ok': 'OK',

    // --- Turnus und Kategorien (gespeichert werden immer die deutschen Werte) ---
    'turnus.Monatlich': 'Monatlich',
    'turnus.Vierteljährlich': 'Vierteljährlich',
    'turnus.Halbjährlich': 'Halbjährlich',
    'turnus.Jährlich': 'Jährlich',
    'kategorie.Streaming': 'Streaming',
    'kategorie.Musik': 'Musik',
    'kategorie.Software': 'Software',
    'kategorie.Sport': 'Sport',
    'kategorie.Versicherung': 'Versicherung',
    'kategorie.Energie': 'Energie',
    'kategorie.Telekommunikation': 'Telekommunikation',
    'kategorie.Wohnen': 'Wohnen',
    'kategorie.Sonstiges': 'Sonstiges',

    // --- Formularfelder (Neues Abo + Bearbeiten) ---
    'feld.name': 'Abo-Name',
    'feld.namePlatzhalter': 'z.B. Streaming-Abo',
    'feld.kosten': 'Kosten',
    'feld.kostenPlatzhalter': '{betrag}',
    'feld.waehrung': 'Währung',
    'feld.turnus': 'Turnus',
    'feld.kategorie': 'Kategorie',
    'feld.naechsteZahlung': 'Nächste Zahlung',
    'feld.datumPlatzhalter': 'Datum auswählen',
    'feld.frist': 'Kündigungsfrist',
    'feld.probe': 'Probeabo / Testzeitraum',
    'feld.probeEnde': 'Probezeit endet am',
    'feld.fristEinheit': 'Einheit der Kündigungsfrist',
    'einheit.tage': 'Tage',
    'einheit.wochen': 'Wochen',
    'einheit.monate': 'Monate',
    'einheit.jederzeit': 'Jederzeit kündbar',
    'frist.tage': '{anzahl} Tage',
    'frist.tage.eins': '{anzahl} Tag',
    'frist.wochen': '{anzahl} Wochen',
    'frist.wochen.eins': '{anzahl} Woche',
    'frist.monate': '{anzahl} Monate',
    'frist.monate.eins': '{anzahl} Monat',
    'feld.vertragsnummer': 'Vertragsnummer',
    'feld.kundennummer': 'Kundennummer',
    'feld.vertragspartner': 'Vertragspartner (Name und Anschrift)',
    'feld.vertragspartnerPlatzhalter': 'z.B. Musterfirma GmbH\nKundenservice\nMusterstraße 1\n12345 Musterstadt',
    'feld.gekuendigtZum': 'Gekündigt zum (Vertragsende)',
    'feld.fehler': 'Bitte alle Felder korrekt ausfüllen (inkl. Datum).',
    'feld.bitteWaehlen': 'Bitte wählen',
    'fehlt.name': 'Bitte den Abo-Namen eintragen.',
    'fehlt.kosten': 'Bitte die Kosten eintragen, z.B. {betrag}.',
    'fehlt.naechsteZahlung': 'Bitte das Datum der nächsten Zahlung auswählen.',
    'fehlt.frist': 'Bitte die Kündigungsfrist eintragen.',
    'fehlt.probeEnde': 'Bitte auswählen, wann die Probezeit endet.',
    'fehlt.probeFeld': 'Ende der Probezeit',
    'fehlt.mehrere': 'Bitte noch ausfüllen: {liste}.',
    'feld.fehlerFristZahl': 'Die Kündigungsfrist muss eine ganze Zahl sein (0 oder mehr).',
    'feld.fehlerBetrag': 'Bitte prüfe den Betrag, z.B. {betrag}.',
    'feld.fehlerKategorie': 'Bitte wähle eine Kategorie.',
    'feld.fehlerFrist': 'Die Kündigungsfrist ist zu lang: höchstens {max} (10 Jahre).',
    'neu.titel': 'Neues Abo hinzufügen',
    'neu.weitere': 'Weitere Angaben (optional)',
    'neu.weitereHinweis': 'Werden automatisch ins Kündigungsschreiben übernommen.',
    'neu.speichern': 'Abo speichern',
    'edit.vertragsdaten': 'Vertragsdaten',
    'edit.vertragsdatenHinweis': '(optional, für das Kündigungsschreiben)',

    // --- Per Foto einlesen ---
    'foto.knopf': 'Per Foto einlesen',
    'foto.hinweis': 'Fotografiere eine Rechnung oder Vertragsbestätigung oder wähle ein Bild aus, z.B. einen Screenshot. Der Text wird nur auf deinem Gerät gelesen, ohne Internet. Das Bild wird nicht gespeichert.',
    'foto.aufnehmen': 'Foto aufnehmen',
    'foto.auswaehlen': 'Bild auswählen',
    'foto.laeuft': 'Text wird gelesen …',
    'foto.erkannt': '{anzahl} Angaben übernommen. Bitte prüfe sie und korrigiere sie bei Bedarf. Was nicht sicher erkannt wurde, bleibt leer.',
    'foto.erkannt.eins': '1 Angabe übernommen. Bitte prüfe sie und korrigiere sie bei Bedarf. Was nicht sicher erkannt wurde, bleibt leer.',
    'foto.datumVorgerueckt': 'Das Datum auf dem Bild ({original}) liegt in der Vergangenheit. Als nächste Zahlung ist deshalb der {datum} eingetragen, passend zum Turnus. Bitte prüfe es.',
    'foto.nichts': 'Auf dem Bild wurde nichts sicher erkannt. Bitte trag die Angaben selbst ein.',
    'foto.fehler': 'Das Bild konnte nicht gelesen werden. Versuch es mit einem schärferen Foto oder trag die Angaben selbst ein.',
    'foto.nurApp': 'Die Texterkennung gibt es nur in der App auf dem Handy.',

    // --- Löschen, Kündigen markieren ---
    'loeschen.titel': 'Wirklich löschen?',
    'loeschen.text': '„{name}“ wird endgültig aus deiner Liste entfernt.',
    'gekuendigt.titel': 'Gekündigt zum',
    'gekuendigt.text': 'Bis zu welchem Datum läuft „{name}“ noch? Bis dahin bleibt das Abo in der Liste und in den Kosten. Den Vorschlag kannst du ändern, z.B. laut Bestätigung des Anbieters.',
    'gekuendigt.label': 'Vertragsende',
    'gekuendigt.speichern': 'Als gekündigt speichern',
    'gekuendigt.nein': 'Nicht speichern',
    'datum.fehlt': 'Bitte ein Datum auswählen.',

    // --- Kalender ---
    'kalender.wochentage': 'Mo,Di,Mi,Do,Fr,Sa,So',
    'kalender.monate': 'Januar,Februar,März,April,Mai,Juni,Juli,August,September,Oktober,November,Dezember',

    // --- Daten sichern, Wiederherstellen, PDF ---
    // --- Speichern fehlgeschlagen, beschädigte Abo-Datei ---
    'speichern.titel': 'Nicht gespeichert',
    'speichern.fehler': 'Die Änderung konnte nicht gespeichert werden. Deine bisherigen Daten sind unverändert. Prüfe bitte, ob auf deinem Gerät noch Speicher frei ist, und versuche es noch einmal.',
    'speichern.fehlerFormular': 'Nicht gespeichert. Deine Eingaben stehen noch hier – bitte versuche es noch einmal.',
    'speicher.wiederhergestelltTitel': 'Abos wiederhergestellt',
    'speicher.wiederhergestelltText': 'Die Abo-Datei war beschädigt. Aus der automatischen Sicherheitskopie wiederhergestellt: {anzahl}. Bitte prüfe kurz, ob alles stimmt.',
    'speicher.teilweiseTitel': 'Abo-Datei beschädigt',
    'speicher.teilweiseText': 'Ein Teil der Abo-Datei war beschädigt. Noch lesbar: {anzahl}. Bitte prüfe deine Liste. Die beschädigte Datei wurde aufgehoben. Wenn du eine Sicherung hast, nutze „Sicherung wiederherstellen“. Hilfe: kontakt@appvektor.com',
    'speicher.verlorenTitel': 'Abo-Datei beschädigt',
    'speicher.verlorenText': 'Die Abo-Datei ist beschädigt, und es gibt keine brauchbare Sicherheitskopie. Die beschädigte Datei wurde aufgehoben. Wenn du eine Sicherung hast, nutze „Sicherung wiederherstellen“. Hilfe: kontakt@appvektor.com',
    'speicher.gesperrtTitel': 'Abos gerade nicht lesbar',
    'speicher.gesperrtText': 'Deine Abo-Datei kann gerade nicht sicher gelesen oder repariert werden. Es wurde nichts gelöscht. Damit nichts verloren geht, ist das Speichern gesperrt. Prüfe bitte, ob noch Speicher frei ist, schließe die App ganz und öffne sie neu. Hilfe: kontakt@appvektor.com',

    'daten.titel': 'Daten sichern',
    'daten.text': 'Deine Abos liegen nur auf diesem Gerät. Sichere sie ab und zu, am einfachsten per E-Mail an dich selbst.',
    'daten.erstellen': 'Sicherung erstellen',
    'daten.wiederherstellen': 'Sicherung wiederherstellen',
    'daten.pdf': 'Übersicht als PDF',
    'daten.pdfText': 'Eine Liste aller Abos, nur zum Lesen, Ausdrucken oder Weitergeben. Keine Sicherung: Aus der PDF lässt sich nichts wiederherstellen, dafür bitte „Sicherung erstellen“ nutzen.',
    'daten.erstellt': 'Sicherung erstellt: {pfad}',
    'daten.erstellenFehler': 'Sicherung fehlgeschlagen – bitte erneut versuchen.',
    'daten.zuGross': 'Die Datei ist zu groß für eine Abo-Warner-Sicherung. Deine vorhandenen Abos bleiben unverändert.',
    'daten.nichtLesbar': 'Die Datei konnte nicht gelesen werden. Deine vorhandenen Abos bleiben unverändert.',
    'daten.ersetzenTitel': 'Vorhandene Abos ersetzen?',
    'daten.wiederherstellenTitel': 'Sicherung wiederherstellen?',
    'daten.enthaelt': 'Die Sicherung enthält {anzahl}. ',
    'daten.werdenErsetzt': 'Deine aktuellen {anzahl} werden dadurch ersetzt.',
    'daten.werdenErsetzt.eins': 'Dein aktuelles Abo wird dadurch ersetzt.',
    'daten.keineVorhanden': 'Zurzeit sind keine Abos gespeichert.',
    'daten.nichtsZuSichern': 'Noch nichts zu sichern. Leg zuerst einen Eintrag an.',
    'daten.nichtsFuerPdf': 'Noch nichts für die Übersicht. Leg zuerst einen Eintrag an.',
    'daten.ersetzen': 'Ersetzen',
    'daten.wiederherstellenKnopf': 'Wiederherstellen',
    'daten.abgebrochen': 'Wiederherstellung abgebrochen. Es wurde nichts geändert.',
    'daten.brauchtPro': 'Nicht wiederhergestellt: Für so viele Einträge brauchst du Pro. Es wurde nichts geändert, auch nicht an der Datei.',
    'daten.wiederherstellenFehler': 'Wiederherstellen fehlgeschlagen. Bitte erneut versuchen.',
    'daten.wiederhergestellt': 'Sicherung wiederhergestellt: {anzahl}.',
    'daten.pdfErstellt': 'PDF erstellt: {pfad}',
    'daten.pdfFehler': 'PDF konnte nicht erstellt werden – bitte erneut versuchen.',
    // Per E-Mail sichern, letzte Sicherung, Erinnerung (ab 2.2.0)
    'daten.perMail': 'Per E-Mail sichern',
    'daten.mailHinweis': 'Per E-Mail: Die Datei enthält deine Vertragsdaten und liegt danach in deinem Postfach. Die App verschickt nichts selbst.',
    'daten.letzteHeute': 'Letzte Sicherung: heute',
    'daten.letzteGestern': 'Letzte Sicherung: gestern',
    'daten.letzteTage': 'Letzte Sicherung: vor {anzahl} Tagen',
    'daten.letzteNie': 'Auf diesem Gerät ist keine Sicherung vermerkt.',
    'daten.wegMail': '(per E-Mail)',
    'daten.wegDatei': '(als Datei)',
    'daten.mailUebergeben': 'Sicherung an dein Mailprogramm übergeben. Ob die Mail verschickt ist, siehst du dort im Ordner „Gesendet“.',
    'daten.mailEntwurf': 'Die Mail liegt als Entwurf in deinem Mailprogramm. Erst wenn du sie abschickst, ist die Sicherung in deinem Postfach.',
    'daten.mailFehler': 'Die Sicherung per E-Mail hat nicht geklappt. Bitte versuche es noch einmal oder nutze „Sicherung erstellen“.',
    'daten.keinMailTitel': 'Kein Mailprogramm gefunden',
    'daten.keinMailText': 'Auf diesem Handy ist kein Mailprogramm eingerichtet, das die Sicherung als Anhang übernehmen kann. Du kannst die Datei stattdessen über das Teilen-Menü weitergeben, z.B. an eine andere Mail-App oder in deine Cloud.',
    'daten.teilenMenue': 'Teilen-Menü öffnen',
    // Eigene Mail-Auswahl und Rückfrage (Android, ab 2.2.0 vc10)
    'mailwahl.titel': 'Mit welcher Mail-App sichern?',
    'mailwahl.text': 'Die Sicherung kommt als Anhang in eine neue Mail. Abschicken musst du sie selbst.',
    'mailwahl.keine': 'Auf diesem Handy ist keine Mail-App installiert. Mit „Andere App“ kannst du die Sicherung trotzdem speichern oder verschicken.',
    'mailwahl.andere': 'Andere App',
    'mailwahl.nichtOeffenbar': '„{name}“ ließ sich nicht öffnen. Bitte wähle eine andere App.',
    'frage.mailTitel': 'Hast du die Mail abgeschickt?',
    'frage.mailText': 'Nur eine abgeschickte Mail zählt als Sicherung.',
    'frage.dateiTitel': 'Hast du die Sicherung gespeichert oder verschickt?',
    'frage.dateiText': 'Nur dann zählt sie als Sicherung.',
    'frage.ja': 'Ja',
    'frage.nein': 'Nein',
    'daten.mailVermerkt': 'Sicherung per E-Mail vermerkt.',
    'daten.dateiVermerkt': 'Sicherung vermerkt.',
    'daten.nichtVermerkt': 'Nicht als Sicherung vermerkt. Du kannst es jederzeit noch einmal versuchen.',
    'mail.betreff': 'Abo-Warner Pro: Sicherung vom {datum}',
    'mail.auswahl': 'Mailprogramm wählen',
    'mail.text': 'Im Anhang ist deine Sicherung aus Abo-Warner Pro ({anzahl}, Stand {datum}).\n\nSo stellst du sie wieder her, z.B. auf einem neuen Handy:\n1. Lade die angehängte Datei aus dieser Mail herunter und speichere sie auf dem Handy (z.B. in „Dateien“ oder „Downloads“).\n2. Öffne Abo-Warner Pro und tippe ganz unten unter „Daten sichern“ auf „Sicherung wiederherstellen“.\n3. Wähle die gespeicherte Datei aus.\n\nAchtung: Beim Wiederherstellen werden die Abos auf dem Handy durch die Sicherung ersetzt.\n\nDie Datei enthält deine Vertragsdaten. Bewahre diese Mail gut auf und leite sie nicht weiter.',
    'erinnerung.altTitel': 'Deine letzte Sicherung ist {anzahl} Tage alt',
    'erinnerung.altText': 'Seitdem hast du etwas geändert. Sichere deine Abos, damit bei Verlust oder Handywechsel nichts verloren geht.',
    'erinnerung.nieTitel': 'Keine Sicherung vermerkt',
    'erinnerung.nieText': 'Die App weiß nicht, ob du deine Abos schon gesichert hast. Sichere sie, damit bei Verlust oder Handywechsel nichts verloren geht.',
    'erinnerung.spaeter': 'Später',

    'pro.freischalten': 'Unbegrenzt freischalten',
    'pro.wiederherstellen': 'Käufe wiederherstellen',
    'pro.statusKostenlos': 'Kostenlose Version: {anzahl} von {grenze} Einträgen genutzt (Abos und Verträge).',
    'pro.statusUeberGrenze': 'Kostenlose Version: {anzahl} Einträge gespeichert. Neue Einträge nur mit Pro.',
    'pro.statusPro': 'Pro freigeschaltet: unbegrenzt viele Abos und Verträge.',
    'pro.titel': 'Unbegrenzt viele Abos mit Pro',
    'pro.text': 'In der kostenlosen Version kannst du bis zu {grenze} Abos oder Verträge eintragen, mit allen Funktionen. Mit Pro trägst du so viele ein, wie du möchtest.',
    'pro.textSicherungAndroid': 'Diese Sicherung enthält {anzahl}. In der kostenlosen Version kannst du bis zu {grenze} wiederherstellen, mit Pro alle. Die Sicherungsdatei bleibt unverändert, heb sie auf. App schon vor der Umstellung gekauft? Dann schreib uns mit deinem Kaufnachweis an kontakt@appvektor.com.',
    'pro.textSicherungIos': 'Diese Sicherung enthält {anzahl}. In der kostenlosen Version kannst du bis zu {grenze} wiederherstellen, mit Pro alle. Die Sicherungsdatei bleibt unverändert, heb sie auf.',
    'pro.schonGekauftIos': 'App schon vor der Umstellung gekauft? Dann tippe auf „Käufe wiederherstellen“. Hilft das nicht, schreib uns mit der Apple-Bestellnummer an kontakt@appvektor.com.',
    'pro.zusatz': 'Einmal kaufen, kein Abo. Deine Daten bleiben wie bisher nur auf deinem Gerät.',
    'pro.kaufen': 'Unbegrenzt freischalten – {preis}',
    'pro.kaufenOhnePreis': 'Unbegrenzt freischalten',
    'pro.preisLaedt': 'Preis wird geladen …',
    'pro.preisFehler': 'Der Preis kann gerade nicht geladen werden. Für den Kauf brauchst du eine Internetverbindung.',
    'pro.nichtJetzt': 'Nicht jetzt',
    'pro.bitteWarten': 'Einen Moment …',
    'pro.erfolgTitel': 'Danke!',
    'pro.erfolgText': 'Pro ist freigeschaltet. Du kannst jetzt unbegrenzt viele Abos und Verträge eintragen.',
    'pro.weiter': 'Weiter',
    'pro.ausstehend': 'Dein Kauf ist noch nicht abgeschlossen. Sobald die Zahlung bestätigt ist, wird Pro automatisch freigeschaltet.',
    'pro.ausstehendAndroid': 'Die Zahlung steht noch aus. Sobald Google Play sie bestätigt, wird Pro automatisch freigeschaltet.',
    'pro.kaufUngeprueft': 'Google Play meldet, dass es schon einen Kauf gibt. Er konnte aber gerade nicht geprüft werden. Bitte versuch es mit Internetverbindung über „Käufe wiederherstellen“ noch einmal.',
    'pro.fehler': 'Der Kauf hat nicht geklappt. Bitte versuch es später noch einmal.',
    'pro.wiederhergestellt': 'Pro ist wiederhergestellt. Du kannst jetzt unbegrenzt viele Abos und Verträge eintragen.',
    'pro.nichtGefundenIos': 'Für diesen Apple-Account wurde kein Pro-Kauf gefunden. Bist du mit demselben Apple-Account angemeldet wie beim Kauf? Hattest du die App schon vor der Umstellung gekauft? Dann schreib uns mit der Apple-Bestellnummer (sie steht in der E-Mail von Apple zum Kauf) an kontakt@appvektor.com, wir helfen dir.',
    'pro.nichtGefundenAndroid': 'Für dieses Google-Konto wurde kein Pro-Kauf gefunden. Bist du im Play Store mit demselben Konto angemeldet wie beim Kauf? Hattest du die App schon vor der Umstellung gekauft? Dann schreib uns mit deinem Kaufnachweis an kontakt@appvektor.com, wir helfen dir.',
    'pro.nichtErreichbarIos': 'Keine Verbindung zum App Store. Bitte versuch es mit Internetverbindung noch einmal.',
    'pro.nichtErreichbarAndroid': 'Keine Verbindung zu Google Play. Bitte versuch es mit Internetverbindung noch einmal.',
    'pro.dankTitel': 'Danke!',
    'pro.dankText': 'Du hast Abo-Warner Pro schon vor der Umstellung auf das neue Modell bekommen. Für dich bleiben unbegrenzt viele Abos und Verträge freigeschaltet, ohne weiteren Kauf.',
    'anzahl.abos': '{anzahl} Abos',
    'anzahl.abos.eins': '1 Abo',

    // --- Prüfung von Sicherungsdateien (sicherung.js) ---
    'sicherung.nichtsGeaendert': 'Deine vorhandenen Abos bleiben unverändert.',
    'sicherung.leer': 'Die Datei ist leer.',
    'sicherung.zuGross': 'Die Datei ist zu groß für eine Abo-Warner-Sicherung.',
    'sicherung.istPdf': 'Das ist eine PDF. Daraus lässt sich nichts wiederherstellen. Bitte wähle die Datei aus „Sicherung erstellen“ (Endung .json).',
    'sicherung.unlesbar': 'Diese Datei ist keine Abo-Warner-Sicherung (Inhalt nicht lesbar).',
    'sicherung.fremd': 'Diese Datei ist keine Abo-Warner-Sicherung.',
    'sicherung.keineAbos': 'Die Sicherung enthält keine Abos.',
    'sicherung.beschaedigt': 'Die Sicherung ist beschädigt: {ungueltig} von {gesamt} Einträgen sind unvollständig.',
    'sicherung.beschaedigt.eins': 'Die Sicherung ist beschädigt: {ungueltig} von {gesamt} Einträgen ist unvollständig.',
    'sicherung.doppelt': 'Die Sicherung ist beschädigt (doppelte Einträge).',

    // --- Teilen-Menü (Titel) und Dateinamen ---
    'teilen.export': 'Abo-Warner Export',
    'teilen.schreiben': 'Kündigungsschreiben',
    'teilen.pdf': 'Abo-Übersicht',
    'datei.schreiben': 'Kuendigung',
    'datei.pdf': 'Abo-Uebersicht',

    // --- Kündigungsschreiben: Fenster ---
    'brief.titel': 'Kündigungsschreiben – {name}',
    'brief.probeHinweis': 'Deine Probezeit endet am <strong>{datum}</strong>. Kündige vorher, sonst wird das Abo kostenpflichtig.',
    'brief.jederzeitHinweis': 'Dieses Abo ist jederzeit kündbar. Kündige vor der nächsten Zahlung am <strong>{datum}</strong>, damit nichts mehr abgebucht wird.',
    'brief.fristHinweis': 'Damit die Kündigung rechtzeitig wirkt, muss sie bis zum <strong>{datum}</strong> beim Anbieter sein.',
    'brief.absender': 'Dein Absender:',
    'brief.absenderKurz': '{name}, {ort} (ändern)',
    'brief.bitteAusfuellen': 'bitte ausfüllen',
    'brief.feldName': 'Name',
    'brief.feldNamePlatzhalter': 'Max Mustermann',
    'brief.feldStrasse': 'Straße und Hausnummer',
    'brief.feldStrassePlatzhalter': 'Musterstraße 1',
    'brief.feldPlzOrt': 'PLZ und Ort',
    'brief.feldPlzOrtPlatzhalter': '12345 Musterstadt',
    'brief.feldEmail': 'E-Mail',
    'brief.feldEmailHinweis': '(optional, für die Bestätigung)',
    'brief.optional': 'optional',
    'brief.merkHinweis': 'Wird auf diesem Gerät gemerkt und beim nächsten Mal automatisch eingesetzt.',
    'brief.merkFehler': 'Konnte auf diesem Gerät nicht gemerkt werden. Beim nächsten Mal bitte neu eintragen.',
    'brief.tipp': 'Tipp: Beim Abo unter „Bearbeiten“ kannst du {liste} hinterlegen. Dann stehen diese Angaben automatisch im Schreiben.',
    'brief.tipp.eins': 'Tipp: Beim Abo unter „Bearbeiten“ kannst du {liste} hinterlegen. Dann steht diese Angabe automatisch im Schreiben.',
    'brief.eigeneAnschrift': 'Achtung: Als Vertragspartner ist deine eigene Anschrift gespeichert. Sie wurde im Schreiben weggelassen. Bitte trage beim Abo unter „Bearbeiten“ die Anschrift des Anbieters ein.',
    'brief.tippAnschrift': 'die Anschrift des Anbieters',
    'brief.tippVertragsnummer': 'die Vertragsnummer',
    'brief.tippKundennummer': 'die Kundennummer',
    'brief.einschreiben': 'Per Einschreiben',
    'brief.einschreibenHinweis': '(Vermerk im Schreiben)',
    'brief.schreiben': 'Dein Schreiben',
    'brief.schreibenHinweis': '(kannst du hier noch anpassen)',
    'brief.kopieren': 'In Zwischenablage kopieren',
    'brief.teilen': 'Als PDF teilen',
    'brief.markieren': 'Abo als gekündigt markieren',
    'brief.kopiert': 'In die Zwischenablage kopiert.',
    'brief.kopierenFehler': 'Kopieren fehlgeschlagen – bitte Text manuell markieren und kopieren.',
    'brief.gespeichert': 'Gespeichert unter: {pfad}',
    'brief.speichernFehler': 'Speichern fehlgeschlagen – bitte erneut versuchen.',

    // --- Kündigungsschreiben: Text ---
    'brief.platzhalterName': '[Dein Name]',
    'brief.platzhalterStrasse': '[Straße und Hausnummer]',
    'brief.platzhalterPlzOrt': '[PLZ und Ort]',

    // --- Hinweis beim App-Start und Mitteilungen ---
    'hinweis.titel': 'Kündigungsfrist endet bald',
    'hinweis.zeile': 'Kündigung nur noch bis {datum}',
    'hinweis.zeileProbe': 'Probezeit endet am {datum}',
    'mitteilung.fristTitel': 'Kündigungsfrist',
    'mitteilung.fristText': '{name}: Kündigung nur noch bis {datum} möglich.',
    'mitteilung.endeTitel': 'Vertragsende',
    'mitteilung.endeText': '{name} endet heute.',
    'mitteilung.probeTitel': 'Probezeit endet bald',
    'mitteilung.probeText': '{name}: Probezeit endet am {datum} – jetzt kündigen, sonst wird es kostenpflichtig.',

    // --- PDF-Übersicht ---
    'pdf.titel': 'Abo-Übersicht',
    'pdf.untertitel': 'Abo-Warner Pro · erstellt am {datum} · {anzahl}',
    'pdf.spalteAbo': 'Abo',
    'pdf.spalteKosten': 'Kosten',
    'pdf.spalteTurnus': 'Turnus',
    'pdf.spalteZahlung': 'Nächste Zahlung',
    'pdf.spalteKuendigung': 'Kündigung möglich bis',
    'pdf.spalteStatus': 'Status',
    'pdf.jederzeit': 'jederzeit',
    'pdf.laeuft': 'läuft',
    'pdf.probe': 'Probezeit bis {datum}',
    'pdf.gekuendigtZum': 'gekündigt zum {datum}',
    'pdf.beendet': 'beendet (zum {datum})',
    'pdf.gekuendigt': 'gekündigt',
    'pdf.leer': 'Keine Abos gespeichert.',
    'pdf.summe': 'Summe der laufenden Abos ({anzahl}):',
    'pdf.proMonat': 'pro Monat: {betrag}',
    'pdf.proJahr': 'pro Jahr: {betrag}',
    'pdf.hinweis': 'Gekündigte Abos zählen bis zu ihrem Vertragsende mit.',
    'pdf.fremdwaehrung': ' Andere Währungen sind mit einem Richtkurs in {waehrung} umgerechnet (ca.).',
    'pdf.seite': 'Seite {seite} von {anzahl}',
    'pdf.fusszeile': 'Erstellt mit Abo-Warner Pro – alle Angaben ohne Gewähr, Grundlage sind deine eigenen Eingaben.',

    // --- Sprache ---
    'sprache.titel': 'Sprache und Währung',
    'sprache.auto': 'Automatisch (Sprache des Geräts)',
    'sprache.uebernehmen': 'Übernehmen',
    'waehrung.titel': 'Hauptwährung',
    'waehrung.hinweis': 'Für die Summen. Abos in anderen Währungen werden mit einem festen Richtkurs umgerechnet (Stand November 2026, „ca.“). Deine Abos selbst ändern sich dadurch nicht.',
    'waehrung.auto': 'Automatisch ({code})',

    // --- Fußzeile, Rechtliches, Kontakt ---
    'fuss.datenschutz': 'Datenschutz',
    'fuss.impressum': 'Impressum',
    'fuss.kontakt': 'Kontakt',
    // Ab 2.2.0 (Auftrag 2): Bestätigung da?, Ersparnis, Kündigung zurücknehmen, Weiterempfehlen
    'karte.bestaetigt': 'Bestätigung erhalten',
    'zuruecknehmen.knopf': 'Kündigung zurücknehmen',
    'zuruecknehmen.titel': 'Kündigung zurücknehmen?',
    'zuruecknehmen.text': '„{name}“ gilt dann wieder als laufend. Vertragsende und Haken „Bestätigung erhalten“ werden entfernt, die Ersparnis zählt nicht mehr.',
    'zuruecknehmen.ja': 'Zurücknehmen',
    'zuruecknehmen.nein': 'Gekündigt lassen',
    'gekuendigt.gespeichertTitel': 'Als gekündigt gespeichert',
    'gekuendigt.sparst': 'Du sparst {betrag} im Jahr.',
    'gekuendigt.sparstAb': 'Ab dem Vertragsende am {datum} sparst du {betrag} im Jahr.',
    'gekuendigt.nachfrage': 'In {anzahl} Tagen fragt die App nach, ob die Kündigungsbestätigung da ist.',
    'ersparnis.summe': 'Durch deine {anzahl} Kündigungen sparst du {betrag} im Jahr.',
    'ersparnis.summe.eins': 'Durch deine Kündigung sparst du {betrag} im Jahr.',
    'ersparnis.summeLaufend': 'Durch deine {anzahl} Kündigungen zahlst du {betrag} weniger im Jahr, sobald alle gekündigten Verträge beendet sind.',
    'ersparnis.summeLaufend.eins': 'Durch deine Kündigung zahlst du {betrag} weniger im Jahr, sobald der Vertrag endet.',
    'nachfrage.titel': 'Ist die Kündigungsbestätigung da?',
    'nachfrage.text': 'Du hast „{name}“ am {datum} als gekündigt markiert. Hat der Anbieter die Kündigung inzwischen bestätigt?',
    'nachfrage.ja': 'Ja',
    'nachfrage.nein': 'Nein',
    'nachfrage.spaeter': 'Später',
    'nachfass.titel': 'Bitte um Bestätigung – {name}',
    'nachfass.hinweis': 'Schick dem Anbieter dieses Schreiben. In 14 Tagen fragt die App noch einmal nach.',
    'datei.nachfass': 'Bitte-um-Kuendigungsbestaetigung',
    'mitteilung.bestaetigungTitel': 'Kündigungsbestätigung',
    'mitteilung.bestaetigungText': '{name}: Ist die Bestätigung deiner Kündigung angekommen?',
    'empfehlen.knopf': 'App weiterempfehlen',
    'empfehlen.titel': 'Abo-Warner Pro',
    'empfehlen.text': 'Ich behalte meine Abos und Verträge mit Abo-Warner Pro im Blick: Kündigungsfristen, Kosten und fertige Kündigungsschreiben. Alles bleibt auf dem Handy.',
    'bewerten.knopf': 'App bewerten',
    'bewerten.fehlerTitel': 'Store lässt sich nicht öffnen',
    'bewerten.fehlerText': 'Die Seite von Abo-Warner Pro im Store lässt sich gerade nicht öffnen. Du findest die App dort auch über die Suche.',
    'fuss.von': 'Von AppVektor',
    'rechtlich.datenschutz': 'Datenschutzerklärung',
    'rechtlich.impressum': 'Impressum',
    'rechtlich.kontakt': 'Kontakt',
    'kontakt.ueberschrift': 'Fragen, Feedback oder Datenschutzanfragen',
    'kontakt.schreib': 'Schreib uns per E-Mail:',
    'kontakt.kopieren': 'Adresse kopieren',
    'kontakt.kopiert': 'Adresse kopiert.',
    'kontakt.kopierenFehler': 'Kopieren nicht möglich – markiere die Adresse und kopiere sie manuell.',
    'kontakt.keinMailProgramm': 'Öffnet sich kein Mailprogramm, kopiere die Adresse und schreib uns aus deinem gewohnten Mail-Dienst.',
    'kontakt.telefon': 'Telefon: 0049 421 9899 1701',

    'datenschutz.inhalt': `
                <h3>1. Verantwortlicher</h3>
                <p>
                    AppVektor, Inhaber: Jens Hübeler<br>
                    c/o Flexdienst – #21882, Kurt-Schumacher-Str. 74<br>
                    67663 Kaiserslautern, Deutschland<br>
                    E-Mail: kontakt@appvektor.com<br>
                    Telefon: 0049 421 9899 1701
                </p>

                <h3>2. Zweck der Datenverarbeitung und verarbeitete Daten</h3>
                <p>Abo-Warner Pro verarbeitet ausschließlich die Daten, die du selbst einträgst (Abo-Name, Kosten, Kategorie, Zahlungs- und Kündigungsfristen sowie, wenn du sie angibst, Vertragsnummer, Kundennummer, Anschrift des Anbieters und deinen Absender für das Kündigungsschreiben). Diese werden nur lokal im privaten Bereich der App auf deinem Gerät gespeichert: die Abos in einer Datei, deine Absenderangaben im lokalen Speicher der App. Dort legt die App automatisch auch eine Sicherheitskopie dieser Datei an, um deine Abos wiederherzustellen, falls die Datei beschädigt wird. Die App überträgt diese Daten nicht an AppVektor oder an Dritte.</p>
                <p><strong>Per Foto einlesen (freiwillig):</strong> Nur wenn du „Per Foto einlesen“ und dann „Foto aufnehmen“ oder „Bild auswählen“ antippst, öffnet die App die Kamera bzw. die Bildauswahl deines Geräts; erst dann fragt dein Gerät gegebenenfalls nach der Erlaubnis. Das Bild wird ausschließlich auf deinem Gerät ausgewertet (iPhone: Texterkennung „Vision“ von Apple, die im Betriebssystem enthalten ist<span data-nur="android">; Android: die in der App enthaltene Texterkennung Tesseract</span>). Es wird nicht gespeichert und nicht übertragen; Zwischendateien werden nach dem Auslesen gelöscht. Die erkannten Angaben werden nur als Vorschlag in das Formular eingetragen und erst gespeichert, wenn du selbst auf „Abo speichern“ tippst. Es wird nichts an AppVektor oder an Dritte übertragen.</p>
                <p><strong>In-App-Kauf (freiwillig):</strong> Kaufst du Pro, wickelt Apple (App Store)<span data-nur="android"> bzw. Google (Google Play)</span> den Kauf ab; dabei gelten deren Datenschutzbestimmungen. Die App fragt dafür auf deinem Gerät beim App Store<span data-nur="android"> bzw. bei Google Play</span> nach, ob ein Kauf besteht.<span data-nur="ios"> Auf dem iPhone prüft sie mit dem Kaufbeleg von Apple, mit welcher Version du die App zuerst geladen hast, und beim ersten Start, ob schon Einträge einer früheren Version da sind.</span><span data-nur="android"> Auf Android prüft sie, seit wann die App installiert ist und ob schon eine frühere Version auf dem Gerät war.</span> Gespeichert wird auf dem Gerät nur der Stand von Pro: ob Pro freigeschaltet ist, aus welchem Grund (Kauf oder frühere Version), ob der einmalige Danke-Hinweis schon gezeigt wurde, wann dieser Stand angelegt wurde und eine laufende Nummer.<span data-nur="ios"> Auf dem iPhone außerdem: ob Apple die frühere Version bestätigt hat, ob der Stand aus Version 2.1.0 stammt und ob App oder Kauf aus der Testumgebung von Apple kommen.</span><span data-nur="android"> Auf Android außerdem: ob die Prüfung auf eine frühere Version erledigt ist, ob Google Play schon geantwortet hat, wie oft Google Play einen gespeicherten Kauf zuletzt nicht gefunden hat, wann das zuletzt gezählt wurde (gemessen an Laufzeit und Neustarts des Geräts, nicht an Datum und Uhrzeit) und zu welcher Installation dieser Stand gehört (Zeitpunkt der Installation). Für diese Prüfung hält die App auf Android einmal fest, was sie beim ersten Start ab Version 2.2.1 vorgefunden hat: Zeitpunkt der Installation und der letzten Aktualisierung, ob die App schon einmal geöffnet war und ob schon Einträge einer früheren Version da waren.</span> Die App überträgt dabei keine Daten an AppVektor; von Apple<span data-nur="android"> bzw. Google</span> erhält AppVektor nur die Angaben zum Kauf, die App-Anbieter dort bekommen.<span data-nur="android"> Auf Android enthält die Kauf-Schnittstelle von Google einen Protokolldienst von Google; die App hat keine Internet-Berechtigung, deshalb kann dieser Dienst aus der App heraus nichts senden.</span></p>

                <p><strong>Sichern (freiwillig):</strong> Tippst du auf „Sicherung erstellen“ oder „Per E-Mail sichern“, erstellt die App auf deinem Gerät eine Datei mit allen deinen Einträgen, auch mit Vertragsnummer, Kundennummer und Anschrift des Anbieters. Bei „Per E-Mail sichern“ übergibt die App diese Datei als Anhang an das Mailprogramm deines Geräts, gibt es keines, an das Teilen-Menü.<span data-nur="android"> Auf Android zeigt die App dafür die Mail-Apps deines Geräts mit Namen und Symbol zur Auswahl. Diese Angaben liest sie nur für die Auswahl und speichert sie nicht.</span> Die App verschickt selbst nichts. Ob und an wen die Mail geht, entscheidest du im Mailprogramm. Verschickst du sie, überträgt sie dein E-Mail-Anbieter, und sie liegt danach in deinem Postfach (z.B. im Ordner „Gesendet“), bis du sie löschst; dafür gelten die Datenschutzbestimmungen deines E-Mail-Anbieters. AppVektor erhält die Datei nicht. Damit die App dich an eine Sicherung erinnern kann, speichert sie im lokalen Speicher der App nur, wann und auf welchem Weg zuletzt gesichert wurde, wann zuletzt etwas geändert wurde, seit wann Einträge vorhanden sind und ob du „Später“ gewählt hast.<span data-nur="android"> Auf Android fragt die App nach dem Öffnen einer Mail- oder anderen App, ob du die Sicherung verschickt oder gespeichert hast. Bis zu deiner Antwort merkt sie sich dafür nur den Weg und den Zeitpunkt.</span></p>

                <p><strong>Kündigungen, Bestätigung und Ersparnis:</strong> Markierst du einen Eintrag als gekündigt, speichert die App am Eintrag zusätzlich, an welchem Tag du das getan hast, ob die Kündigungsbestätigung da ist und wann sie wieder nachfragt. Löschst du einen gekündigten Eintrag, merkt sie sich im lokalen Speicher der App nur Betrag, Währung, Turnus, Vertragsende und eine interne Nummer dieser Kündigung (ohne Namen), damit die Ersparnis erhalten bleibt. Diese Angaben stehen auch in der Sicherungsdatei. Sie werden nicht übertragen.</p>
                <p><strong>Bitte um Bewertung (nur iPhone):</strong> Gelegentlich fragt die App über die Schnittstelle von Apple an, ob Apple das Bewertungsfenster des App Store zeigen soll. Ob es erscheint, entscheidet Apple. Bewertest du die App, verarbeitet Apple die Bewertung nach seinen Datenschutzbestimmungen; die App erfährt nicht, ob und wie du bewertet hast. Im lokalen Speicher der App steht nur, wann zuletzt angefragt wurde.</p>
                <p><strong>App weiterempfehlen (freiwillig):</strong> Der Knopf „App weiterempfehlen“ öffnet das Teilen-Menü deines Geräts mit einem kurzen Text und der Adresse abo-warner-pro.com. Ob und an wen du ihn schickst, entscheidest du; die App erfährt es nicht und überträgt selbst nichts. Der Knopf „App bewerten“ öffnet nur die Seite der App im App Store<span data-nur="android"> bzw. bei Google Play</span>; was du dort tust, verarbeitet Apple<span data-nur="android"> bzw. Google</span> nach eigenen Datenschutzbestimmungen, die App erfährt davon nichts.</p>

                <h3>3. Server-Logs, Hosting und externe Dienste</h3>
                <p>AppVektor betreibt keinen Server, der Daten aus der App empfängt; entsprechend fallen bei AppVektor keine Server-Logs zu deiner Nutzung der App an. Die von der App verwendeten Schriftarten sind lokal in der App gespeichert; die App lädt keine Inhalte von externen Servern nach. Es werden keine Analyse-, Tracking- oder Werbedienste eingebunden. Beziehst du die App über einen App-Store (z.B. Apple App Store<span data-nur="android"> oder Google Play</span>), verarbeitet dessen Betreiber die dabei anfallenden Daten in eigener Verantwortung.</p>
                <p>Ganz unten in der App findest du einen Link zu appvektor.com. Tippst du ihn an, öffnet sich die Website im Browser deines Geräts; dort gilt die Datenschutzerklärung der Website. Die App selbst überträgt dabei keine Daten.</p>

                <p><strong>Gerätesicherung:</strong> Hast du die Gerätesicherung von Apple (iCloud-Backup)<span data-nur="android"> oder Google (Android-Sicherung)</span> eingeschaltet, kann dein Gerät auch Daten der App mitsichern. Das geschieht durch das Betriebssystem in deinem eigenen Konto; AppVektor hat darauf keinen Zugriff. Du kannst diese Sicherung in den Einstellungen deines Geräts ausschalten.</p>

                <h3>4. Keine Analyse und kein Tracking</h3>
                <p>Abo-Warner Pro verwendet keine Cookies, keine Analyse-Software und kein Nutzer-Tracking.</p>

                <h3>5. Speicherdauer</h3>
                <p>Deine Daten bleiben lokal gespeichert, bis du sie über die App löschst, bearbeitest oder die App deinstallierst. Die automatische Sicherheitskopie wird bei jeder Änderung mit geändert. Stellst du eine Sicherung wieder her, behält die App die vorherige Abo-Liste bis zur nächsten Wiederherstellung auf dem Gerät. War die Abo-Datei beschädigt, wird die beschädigte Datei auf dem Gerät aufgehoben, bis du die App deinstallierst. Für Daten in einer Gerätesicherung gelten die Regeln von Apple<span data-nur="android"> oder Google</span>. Eine per E-Mail verschickte Sicherung bleibt in deinem Postfach, bis du sie dort löschst; das Deinstallieren der App löscht sie nicht. Gemerkte Ersparnisse gelöschter Kündigungen bleiben im lokalen Speicher der App, bis du die App deinstallierst.</p>

                <h3>6. Deine Rechte</h3>
                <p>Da die App alle Daten ausschließlich lokal auf deinem Gerät speichert, kannst du dein Recht auf Auskunft, Berichtigung und Löschung (Art. 15, 16, 17 DSGVO) jederzeit direkt über die Funktionen „Bearbeiten“, „Löschen“ und „Sicherung erstellen“ (unter „Daten sichern“) in der App ausüben. Für weitergehende Anfragen wende dich an die im Impressum genannte Kontaktadresse. Zudem steht dir ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde zu (Art. 77 DSGVO).</p>

                <h3>7. Kontakt für Datenschutzanfragen</h3>
                <p>Für Anfragen zum Datenschutz oder zur Ausübung deiner Rechte erreichst du uns unter kontakt@appvektor.com oder telefonisch unter 0049 421 9899 1701.</p>
            `,

    'impressum.inhalt': `
                <h3>Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)</h3>
                <p>
                    AppVektor<br>
                    Inhaber: Jens Hübeler<br>
                    c/o Flexdienst – #21882<br>
                    Kurt-Schumacher-Str. 74<br>
                    67663 Kaiserslautern<br>
                    Deutschland
                </p>

                <h3>Kontakt</h3>
                <p>
                    E-Mail: kontakt@appvektor.com<br>
                    Telefon: 0049 421 9899 1701
                </p>

                <h3>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
                <p>Jens Hübeler, c/o Flexdienst – #21882, Kurt-Schumacher-Str. 74, 67663 Kaiserslautern</p>
            `,

    'hilfe.titel': 'Hilfe',
    'hilfe.inhalt': `
                <p class="hilfe-einleitung">Tippe auf eine Frage, um die Antwort zu sehen.</p>

                <details class="hilfe-frage">
                    <summary>Ich habe ein neues Handy, was nun?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Auf dem alten Handy: Tippe ganz unten unter „Daten sichern“ auf „Per E-Mail sichern“ und schick die Mail an dich selbst. Ist das alte Handy weg, lies „Meine Daten sind weg, was nun?“.</li>
                            <li>Auf dem neuen Handy: Installiere Abo-Warner Pro, öffne die Mail und speichere die angehängte Datei.</li>
                            <li>Hast du Pro, tippe zuerst ganz unten auf „Käufe wiederherstellen“. Mehr dazu unter „Kostenlos oder Pro?“.</li>
                            <li>Tippe danach auf „Sicherung wiederherstellen“ und wähle die Datei aus. Sind darin mehr Einträge, als kostenlos sind, brauchst du dafür Pro.</li>
                        </ol>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Meine Daten sind weg, was nun?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Such in deinem Postfach nach einer Mail mit „Abo-Warner Pro: Sicherung“ im Betreff. Oder such in deinen Dateien nach einer Datei, die mit „abo-warner-export“ beginnt.</li>
                            <li>Speichere die Datei auf dem Handy. Tippe dann in der App ganz unten auf „Sicherung wiederherstellen“ und wähle die Datei aus.</li>
                        </ol>
                        <p>Keine Sicherung gefunden? Dann kann leider niemand die Abos zurückholen, auch wir nicht: Sie lagen nur auf deinem Handy.</p>
                        <p>Hast du das Handy aus einer Gerätesicherung (iCloud<span data-nur="android"> oder Google</span>) eingerichtet, können sie aber schon wieder da sein.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Wie sichere ich meine Daten?</summary>
                    <div class="hilfe-antwort">
                        <p>Deine Abos liegen nur auf diesem Handy: Löschst du die App oder verlierst du das Handy, sind sie weg. Ganz unten unter „Daten sichern“ findest du:</p>
                        <ul>
                            <li><strong>Per E-Mail sichern:</strong> gibt die Sicherung als Anhang an dein Mailprogramm, schick sie an dich selbst. Die Datei enthält deine Vertragsdaten und liegt danach in deinem Postfach.</li>
                            <li><strong>Sicherung erstellen:</strong> speichert alle Abos in einer Datei (Endung .json), z.B. in deiner Cloud. <strong>Sicherung wiederherstellen</strong> liest sie wieder ein, z.B. auf einem neuen Handy, und ersetzt dabei die Abos auf dem Handy.</li>
                            <li><strong>Übersicht als PDF:</strong> nur zum Lesen, Ausdrucken oder Weitergeben. Das ist keine Sicherung: Aus der PDF lässt sich nichts wiederherstellen.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Was kann ich alles eintragen?</summary>
                    <div class="hilfe-antwort">
                        <p>Alles, was regelmäßig Geld kostet, nicht nur Streaming-Abos: zum Beispiel Miete, Strom, Handy, Versicherung oder Fitnessstudio. Du zahlst monatlich, vierteljährlich, halbjährlich oder jährlich.</p>
                        <p>Auch Probeabos: Schalte „Probeabo / Testzeitraum“ ein und wähl, wann die Probezeit endet. Die Karte zeigt dann „Probezeit endet am …“.</p>
                        <p>Unter „Weitere Angaben“ kannst du Vertragsnummer, Kundennummer und Anschrift des Anbieters eintragen. Die stehen dann automatisch im Kündigungsschreiben.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Wie trage ich etwas ein?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Tippe auf „Neues Abo“ und trag Name, Kosten und Turnus ein (wie oft du zahlst). Wähl dann das Datum der nächsten Zahlung.</li>
                            <li>Trag die Kündigungsfrist aus deinem Vertrag ein: Zahl und Tage, Wochen oder Monate. Oder wähl „Jederzeit kündbar“.</li>
                            <li>Tippe auf „Abo speichern“. Ändern kannst du alles später mit „Bearbeiten“ auf der Karte.</li>
                        </ol>
                        <p>Schneller geht es mit „Per Foto einlesen“: Fotografiere eine Rechnung oder Vertragsbestätigung, oder wähl einen Screenshot. Die App liest das Bild nur auf deinem Handy, speichert es nicht und schlägt die erkannten Angaben zum Prüfen vor.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Wie kündige ich?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Tippe auf der Karte auf „Kündigen“.</li>
                            <li>Die App schreibt dir ein fertiges Kündigungsschreiben. Deinen Namen und deine Anschrift trägst du nur einmal ein.</li>
                            <li>Kopiere das Schreiben oder teile es als PDF und schick es selbst an den Anbieter, denn die App verschickt nichts. Am besten mit Nachweis, z.B. per E-Mail mit Eingangsbestätigung oder Einschreiben.</li>
                            <li>Tippe auf „Abo als gekündigt markieren“ und wähle das Vertragsende. Bis dahin bleibt das Abo in der Liste, denn so lange zahlst du noch.</li>
                        </ol>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Wann erinnert mich die App?</summary>
                    <div class="hilfe-antwort">
                        <ul>
                            <li><strong>Kündigungsfrist:</strong> 7 Tage, bevor sie endet, mit einer Mitteilung und beim Öffnen der App, und die Karte wird dann rot. Bei „Jederzeit kündbar“ erinnert die App nicht an eine Frist.</li>
                            <li><strong>Probeabo:</strong> 3 Tage, bevor die Probezeit endet, auch bei „Jederzeit kündbar“. <strong>Gekündigtes Abo:</strong> am letzten Tag: „… endet heute.“</li>
                            <li><strong>Sicherung:</strong> beim Öffnen der App, wenn deine letzte Sicherung 60 Tage alt ist und du seitdem etwas geändert hast. Ist keine Sicherung vermerkt, frühestens 60 Tage nach dem ersten Eintrag.</li>
                        </ul>
                        <p>Mitteilungen kommen nur, wenn du sie erlaubst. Nach einer Kündigung fragt die App nach 14 Tagen, ob die Bestätigung da ist (mehr dazu unter „Was passiert nach dem Kündigen?“).</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Kostenlos oder Pro?</summary>
                    <div class="hilfe-antwort">
                        <p>Bis zu {grenze} Abos oder Verträge sind kostenlos, mit allen Funktionen, und für mehr gibt es Pro, einen einmaligen Kauf, kein Abo. „Unbegrenzt freischalten“ und „Käufe wiederherstellen“ findest du ganz unten unter „Daten sichern“.</p>
                        <ul>
                            <li><strong>Pro in der App gekauft:</strong> Tippe auf jedem Gerät auf „Käufe wiederherstellen“, angemeldet mit demselben Apple-Account<span data-nur="android"> bzw. Google-Konto</span> wie beim Kauf. Nach einer Erstattung endet Pro<span data-nur="android">, auf Android auch bei dauerhaft anderem Google-Konto</span>: Einträge bleiben<span data-nur="android">, mit dem richtigen Konto ist Pro sofort zurück</span>.</li>
                            <li><strong>App schon vor der Umstellung gehabt:</strong> Nach einem Update hast du Pro automatisch, nach dem Neuinstallieren auf dem iPhone über „Käufe wiederherstellen“. Fehlt Pro trotzdem, schreib uns mit deinem Kaufnachweis<span data-nur="ios"> (Apple-Bestellnummer)</span> an kontakt@appvektor.com, wir helfen dir.</li>
                            <li data-nur="android"><strong>Android:</strong> Mit Google-Sicherung ist Pro auf dem neuen Handy meist wieder da, sonst erkennt die App deinen Kauf vor der Umstellung nicht. Hast du kein Pro, schreib an kontakt@appvektor.com und schick deinen Kaufnachweis mit: die Bestellnummer von Google Play (sie beginnt mit „GPA.“).</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Was passiert nach dem Kündigen?</summary>
                    <div class="hilfe-antwort">
                        <ul>
                            <li><strong>Bestätigung:</strong> 14 Tage nach „Abo als gekündigt markieren“ fragt die App beim Öffnen und per Mitteilung (wenn erlaubt) nach der Kündigungsbestätigung. „Ja“ setzt auf der Karte den Haken „Bestätigung erhalten“, „Später“ fragt in 7 Tagen wieder.</li>
                            <li><strong>Keine Bestätigung bekommen:</strong> Tippe auf „Nein“, dann schreibt dir die App ein fertiges Schreiben, das Bestätigung und Vertragsende anfordert. In 14 Tagen fragt sie noch einmal.</li>
                            <li><strong>Ersparnis:</strong> Unter den Summen steht, wie viel du durch deine Kündigungen im Jahr sparst (die Jahreskosten der gekündigten Abos). Läuft ein gekündigter Vertrag noch, steht dort, wie viel du weniger zahlst, sobald alle beendet sind.</li>
                            <li><strong>Doch nicht gekündigt:</strong> Tippe auf „Bearbeiten“ und dann auf „Kündigung zurücknehmen“. Den Haken „Bestätigung erhalten“ kannst du auf der Karte jederzeit setzen oder wegnehmen.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Was bedeutet die Frist?</summary>
                    <div class="hilfe-antwort">
                        <p>Die Kündigungsfrist sagt, wie lange vor der nächsten Zahlung deine Kündigung beim Anbieter sein muss. Du findest sie in deinem Vertrag.</p>
                        <p>Trag sie ein, wie sie dort steht: Zahl eintippen, daneben Tage, Wochen oder Monate wählen (bei „3 Monate“ also 3 und „Monate“). Die App rechnet mit echten Kalendermonaten und zeigt auf jeder Karte „Kündigung möglich bis …“, danach die nächste Möglichkeit.</p>
                        <p>Ist das Abo jederzeit kündbar (z.B. viele Streaming-Dienste), wähl statt einer Zahl „Jederzeit kündbar“. Die Karte bleibt dann grün, und die App erinnert dich nur noch an das Ende einer Probezeit.</p>
                        <p>Kennst du die Frist nicht, schau bitte in den Vertrag, statt „Jederzeit kündbar“ zu wählen.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Was bedeuten Rot, Gelb und Grün?</summary>
                    <div class="hilfe-antwort">
                        <ul class="hilfe-farben">
                            <li><span class="hilfe-punkt rot" aria-hidden="true"></span><strong>Rot:</strong> Nur noch 7 Tage oder weniger bis zum Kündigungsdatum, und zu Beginn dieser 7 Tage kommt eine Mitteilung. Jetzt handeln, wenn du das Abo nicht mehr willst.</li>
                            <li><span class="hilfe-punkt gelb" aria-hidden="true"></span><strong>Gelb:</strong> Noch höchstens 30 Tage Zeit.</li>
                            <li><span class="hilfe-punkt gruen" aria-hidden="true"></span><strong>Grün:</strong> Noch mehr als 30 Tage Zeit, oder das Abo ist jederzeit kündbar.</li>
                            <li><span class="hilfe-punkt grau" aria-hidden="true"></span><strong>Graues Etikett „Gekündigt zum …“:</strong> Bis zu diesem Datum bleibt die Karte an ihrem Platz, denn so lange zahlst du noch. Danach wird sie blasser und rutscht ans Ende der Liste.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>In welcher Währung stehen die Summen?</summary>
                    <div class="hilfe-antwort">
                        <p>In deiner Hauptwährung, die die App nach deinen Abos und deinem Land vorschlägt. Ändern kannst du sie über die Weltkugel oben rechts.</p>
                        <p>Abos in anderen Währungen rechnet die App mit einem festen Richtkurs um und schreibt „ca.“ davor. Kurse aus dem Internet holt sie nicht.</p>
                    </div>
                </details>

                <p class="hilfe-schluss"><strong>Noch Fragen?</strong> Tippe ganz unten auf „Kontakt“ und schreib uns.</p>
            `
};
