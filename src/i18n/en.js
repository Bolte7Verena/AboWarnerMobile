/**
 * en.js | English (American spelling, since 2.0.2).
 * Terminology aligned with the English version of the website
 * (minimalist-landing-gen-main, src/lib/i18n/resources.ts), e.g.
 * "subscription", "Notice period", "Cancel by", "Active subscriptions",
 * "Privacy", "Legal notice", "Copy address", "A product by AppVektor".
 * Missing keys automatically fall back to German (see t() in i18n.js).
 */

export default {
    // --- Header, intro, toolbar ---
    'kopf.hilfe': 'Help',
    'kopf.sprache': 'Language and currency',
    'start.titel': 'Subscription overview',
    'start.subline': 'Everything at a glance',
    'start.untertitel': 'Keep all your contracts, costs and cancellation deadlines in one place.',
    'suche.platzhalter': 'Search…',
    'knopf.neuesAbo': 'New subscription',

    // --- Overview tiles ---
    'stat.aktiv': 'Active subscriptions',
    'stat.monat': 'Cost / month',
    'stat.jahr': 'Cost / year',
    'stat.fristen': 'Deadlines due',
    'summe.ca': 'approx.',
    'summe.nichtEnthalten': 'Not included: {liste} (no exchange rate available)',

    // --- List, filters, cards ---
    'filter.alle': 'All',
    'liste.leer': 'No subscriptions found.',
    // Leere Liste beim ersten Start (ab 2.2.0); Beispiele durch Komma getrennt.
    'leer.titel': 'What do you pay for regularly?',
    'leer.text': 'Add anything that’s charged regularly, not just streaming subscriptions. For example:',
    'leer.beispiele': 'Rent,Electricity,Phone plan,Insurance,Gym,Streaming',
    'leer.privat': 'No bank access, no internet: everything stays on your phone.',
    'leer.knopf': 'Add your first entry',
    'status.kritisch': 'Critical',
    'status.warnung': 'Due soon',
    'status.sicher': 'Safe',
    'status.gekuendigt': 'Canceled',
    'karte.gekuendigtZum': 'Canceled, ends {datum}',
    'karte.moeglichBis': 'Cancel by {datum}',
    'karte.probeEndet': 'Trial ends on {datum}',
    'karte.probeBadge': 'Trial',
    'karte.keineZahlung': 'No further payment',
    'karte.naechsteZahlung': 'Next payment: {datum}',
    'karte.tageBisZahlung': '{tage} days until payment · notice period {frist}',
    'karte.tageBisZahlung.eins': '{tage} day until payment · notice period {frist}',
    'karte.zahlungHeute': 'Payment today · notice period {frist}',
    'karte.laeuftHeuteAus': 'Ends today',
    'karte.jederzeit': 'Cancel anytime',
    'karte.vorZahlung': 'before the next payment on {datum}',
    'karte.heuteZahlung': 'payment today, the next one on {datum}',
    'karte.fristPruefen': 'Check notice period',
    'karte.laeuftNoch': 'Ends in {anzahl} days',
    'karte.laeuftNoch.eins': 'Ends in {anzahl} day',
    'knopf.bearbeiten': 'Edit',
    'knopf.kuendigen': 'Cancel contract',
    'knopf.loeschen': 'Delete',
    'knopf.speichern': 'Save',
    'knopf.abbrechen': 'Cancel',
    'knopf.schliessen': 'Close',
    'knopf.ok': 'OK',

    // --- Billing cycle and categories (stored values stay German) ---
    'turnus.Monatlich': 'Monthly',
    'turnus.Vierteljährlich': 'Quarterly',
    'turnus.Halbjährlich': 'Every 6 months',
    'turnus.Jährlich': 'Yearly',
    'kategorie.Streaming': 'Streaming',
    'kategorie.Musik': 'Music',
    'kategorie.Software': 'Software',
    'kategorie.Sport': 'Sports',
    'kategorie.Versicherung': 'Insurance',
    'kategorie.Energie': 'Energy',
    'kategorie.Telekommunikation': 'Telecom',
    'kategorie.Wohnen': 'Housing',
    'kategorie.Sonstiges': 'Other',

    // --- Form fields (new subscription + edit) ---
    'feld.name': 'Subscription name',
    'feld.namePlatzhalter': 'e.g., Streaming plan',
    'feld.kosten': 'Cost',
    'feld.kostenPlatzhalter': '{betrag}',
    'feld.waehrung': 'Currency',
    'feld.turnus': 'Billing cycle',
    'feld.kategorie': 'Category',
    'feld.naechsteZahlung': 'Next payment',
    'feld.datumPlatzhalter': 'Select date',
    'feld.frist': 'Notice period',
    'feld.probe': 'Free trial',
    'feld.probeEnde': 'Trial ends on',
    'feld.fristEinheit': 'Unit of the notice period',
    'einheit.tage': 'Days',
    'einheit.wochen': 'Weeks',
    'einheit.monate': 'Months',
    'einheit.jederzeit': 'Cancel anytime',
    'frist.tage': '{anzahl} days',
    'frist.tage.eins': '{anzahl} day',
    'frist.wochen': '{anzahl} weeks',
    'frist.wochen.eins': '{anzahl} week',
    'frist.monate': '{anzahl} months',
    'frist.monate.eins': '{anzahl} month',
    'feld.vertragsnummer': 'Contract number',
    'feld.kundennummer': 'Customer number',
    'feld.vertragspartner': 'Provider (company name and address)',
    'feld.vertragspartnerPlatzhalter': 'e.g., Sample Company, Inc.\nCustomer Service\n1 Sample Street\nSample City, ST 12345',
    'feld.gekuendigtZum': 'Canceled, contract ends on',
    'feld.fehler': 'Please fill in all fields correctly (including the date).',
    'feld.bitteWaehlen': 'Please select',
    'fehlt.name': 'Please enter the subscription name.',
    'fehlt.kosten': 'Please enter the cost, e.g., {betrag}.',
    'fehlt.naechsteZahlung': 'Please select the date of the next payment.',
    'fehlt.frist': 'Please enter the notice period.',
    'fehlt.probeEnde': 'Please select when the trial ends.',
    'fehlt.probeFeld': 'End of trial',
    'fehlt.mehrere': 'Please complete: {liste}.',
    'feld.fehlerFristZahl': 'The notice period must be a whole number (0 or more).',
    'feld.fehlerBetrag': 'Please check the amount, e.g., {betrag}.',
    'feld.fehlerKategorie': 'Please select a category.',
    'feld.fehlerFrist': 'The notice period is too long: {max} (10 years) at most.',
    'neu.titel': 'Add new subscription',
    'neu.weitere': 'More details (optional)',
    'neu.weitereHinweis': 'These are added to your cancellation letter automatically.',
    'neu.speichern': 'Save subscription',
    'edit.vertragsdaten': 'Contract details',
    'edit.vertragsdatenHinweis': '(optional, for your cancellation letter)',

    // --- Per Foto einlesen ---
    'foto.knopf': 'Scan from photo',
    'foto.hinweis': 'Take a photo of an invoice or contract confirmation, or choose an image such as a screenshot. The text is read only on your device, without the internet. The image is not saved.',
    'foto.aufnehmen': 'Take photo',
    'foto.auswaehlen': 'Choose image',
    'foto.laeuft': 'Reading text …',
    'foto.erkannt': '{anzahl} details filled in. Please check them and correct them if needed. Anything not recognized reliably stays empty.',
    'foto.erkannt.eins': '1 detail filled in. Please check it and correct it if needed. Anything not recognized reliably stays empty.',
    'foto.datumVorgerueckt': 'The date on the image ({original}) is in the past, so {datum} has been entered as the next payment, based on the billing cycle. Please check it.',
    'foto.nichts': 'Nothing could be recognized reliably in the image. Please enter the details yourself.',
    'foto.fehler': 'The image could not be read. Try a sharper photo or enter the details yourself.',
    'foto.nurApp': 'Text recognition is only available in the app on your phone.',

    // --- Delete, mark as canceled ---
    'loeschen.titel': 'Delete this subscription?',
    'loeschen.text': '“{name}” will be permanently removed from your list.',
    'gekuendigt.titel': 'Contract end date',
    'gekuendigt.text': 'On what date does “{name}” end? Until then, the subscription stays in your list and in your costs. You can change the suggested date, e.g., to match the provider’s confirmation.',
    'gekuendigt.label': 'End of contract',
    'gekuendigt.speichern': 'Save as canceled',
    'gekuendigt.nein': 'Don’t save',
    'datum.fehlt': 'Please select a date.',

    // --- Calendar ---
    'kalender.wochentage': 'Mo,Tu,We,Th,Fr,Sa,Su',
    'kalender.monate': 'January,February,March,April,May,June,July,August,September,October,November,December',

    // --- Backup, restore, PDF ---
    // --- Speichern fehlgeschlagen, beschädigte Abo-Datei ---
    'speichern.titel': 'Not saved',
    'speichern.fehler': 'The change could not be saved. Your existing data is unchanged. Please check whether your device has free storage space and try again.',
    'speichern.fehlerFormular': 'Not saved. Your entries are still here – please try again.',
    'speicher.wiederhergestelltTitel': 'Subscriptions restored',
    'speicher.wiederhergestelltText': 'The subscription file was damaged. Restored from the automatic safety copy: {anzahl}. Please check that everything is correct.',
    'speicher.teilweiseTitel': 'Subscription file damaged',
    'speicher.teilweiseText': 'Part of the subscription file was damaged. Still readable: {anzahl}. Please check your list. The damaged file has been kept. If you have a backup, use “Restore backup”. Help: kontakt@appvektor.com',
    'speicher.verlorenTitel': 'Subscription file damaged',
    'speicher.verlorenText': 'The subscription file is damaged and there is no usable safety copy. The damaged file has been kept. If you have a backup, use “Restore backup”. Help: kontakt@appvektor.com',
    'speicher.gesperrtTitel': 'Subscriptions cannot be read right now',
    'speicher.gesperrtText': 'Your subscription file cannot be read or repaired safely right now. Nothing has been deleted. To keep your data safe, saving is locked. Please check whether your device has free storage space, close the app completely and open it again. Help: kontakt@appvektor.com',

    'daten.titel': 'Back up your data',
    'daten.text': 'Your subscriptions are stored only on this device. Back them up from time to time, most easily by emailing them to yourself.',
    'daten.erstellen': 'Create backup',
    'daten.wiederherstellen': 'Restore backup',
    'daten.pdf': 'Overview as PDF',
    'daten.pdfText': 'A list of all your subscriptions, only for reading, printing or sharing. This is not a backup: nothing can be restored from the PDF. To be able to restore your data, please use “Create backup”.',
    'daten.erstellt': 'Backup created: {pfad}',
    'daten.erstellenFehler': 'Backup failed – please try again.',
    'daten.zuGross': 'This file is too large to be an Abo-Warner backup. Your existing subscriptions remain unchanged.',
    'daten.nichtLesbar': 'The file could not be read. Your existing subscriptions remain unchanged.',
    'daten.ersetzenTitel': 'Replace existing subscriptions?',
    'daten.wiederherstellenTitel': 'Restore backup?',
    'daten.enthaelt': 'The backup contains {anzahl}. ',
    'daten.werdenErsetzt': 'Your current {anzahl} will be replaced.',
    'daten.werdenErsetzt.eins': 'Your current subscription will be replaced.',
    'daten.keineVorhanden': 'No subscriptions are saved at the moment.',
    'daten.nichtsZuSichern': 'Nothing to back up yet. Add an entry first.',
    'daten.nichtsFuerPdf': 'Nothing for the overview yet. Add an entry first.',
    'daten.ersetzen': 'Replace',
    'daten.wiederherstellenKnopf': 'Restore',
    'daten.abgebrochen': 'Restore canceled. Nothing was changed.',
    'daten.brauchtPro': 'Not restored: you need Pro for this many entries. Nothing was changed, and neither was the file.',
    'daten.wiederherstellenFehler': 'Restore failed. Please try again.',
    'daten.wiederhergestellt': 'Backup restored: {anzahl}.',
    'daten.pdfErstellt': 'PDF created: {pfad}',
    'daten.pdfFehler': 'The PDF could not be created – please try again.',
    // Per E-Mail sichern, letzte Sicherung, Erinnerung (ab 2.2.0)
    'daten.perMail': 'Back up by email',
    'daten.mailHinweis': 'By email: the file contains your contract details and will then be in your mailbox. The app does not send anything itself.',
    'daten.letzteHeute': 'Last backup: today',
    'daten.letzteGestern': 'Last backup: yesterday',
    'daten.letzteTage': 'Last backup: {anzahl} days ago',
    'daten.letzteNie': 'No backup is recorded on this device.',
    'daten.wegMail': '(by email)',
    'daten.wegDatei': '(as a file)',
    'daten.mailUebergeben': 'Backup handed to your email app. Check its “Sent” folder to see whether the email was sent.',
    'daten.mailEntwurf': 'The email was saved as a draft in your email app. The backup will only be in your mailbox once you send it.',
    'daten.mailFehler': 'Backing up by email didn’t work. Please try again or use “Create backup”.',
    'daten.keinMailTitel': 'No email app found',
    'daten.keinMailText': 'There is no email app set up on this phone that can take the backup as an attachment. You can pass the file on through the share menu instead, e.g., to another email app or your cloud.',
    'daten.teilenMenue': 'Open share menu',
    // Eigene Mail-Auswahl und Rückfrage (Android, ab 2.2.0 vc10)
    'mailwahl.titel': 'Back up with which email app?',
    'mailwahl.text': 'The backup goes into a new email as an attachment. You send it yourself.',
    'mailwahl.keine': 'No email app is installed on this phone. With “Other app” you can still save or send the backup.',
    'mailwahl.andere': 'Other app',
    'mailwahl.nichtOeffenbar': '“{name}” couldn’t be opened. Please choose another app.',
    'frage.mailTitel': 'Did you send the email?',
    'frage.mailText': 'Only a sent email counts as a backup.',
    'frage.dateiTitel': 'Did you save or send the backup?',
    'frage.dateiText': 'Only then does it count as a backup.',
    'frage.ja': 'Yes',
    'frage.nein': 'No',
    'daten.mailVermerkt': 'Email backup noted.',
    'daten.dateiVermerkt': 'Backup noted.',
    'daten.nichtVermerkt': 'Not noted as a backup. You can try again at any time.',
    'mail.betreff': 'Abo-Warner Pro: backup from {datum}',
    'mail.auswahl': 'Choose email app',
    'mail.text': 'Attached is your backup from Abo-Warner Pro ({anzahl}, as of {datum}).\n\nHow to restore it, e.g., on a new phone:\n1. Download the attached file from this email and save it on your phone (e.g., in “Files” or “Downloads”).\n2. Open Abo-Warner Pro and, at the very bottom under “Back up your data”, tap “Restore backup”.\n3. Choose the saved file.\n\nPlease note: restoring replaces the subscriptions on the phone with the backup.\n\nThe file contains your contract details. Keep this email safe and do not forward it.',
    'erinnerung.altTitel': 'Your last backup is {anzahl} days old',
    'erinnerung.altText': 'You have changed something since then. Back up your subscriptions so that nothing is lost if you lose or change your phone.',
    'erinnerung.nieTitel': 'No backup recorded',
    'erinnerung.nieText': 'The app does not know whether you have already backed up your subscriptions. Back them up so that nothing is lost if you lose or change your phone.',
    'erinnerung.spaeter': 'Later',

    'pro.freischalten': 'Unlock unlimited',
    'pro.wiederherstellen': 'Restore purchases',
    'pro.statusKostenlos': 'Free version: {anzahl} of {grenze} entries used (subscriptions and contracts).',
    'pro.statusUeberGrenze': 'Free version: {anzahl} entries saved. Add more with Pro.',
    'pro.statusPro': 'Pro unlocked: unlimited subscriptions and contracts.',
    'pro.titel': 'Unlimited subscriptions with Pro',
    'pro.text': 'The free version lets you add up to {grenze} subscriptions or contracts, with all features. With Pro, you can add as many as you like.',
    'pro.textSicherungAndroid': 'This backup contains {anzahl}. With the free version you can restore up to {grenze}, with Pro all of them. The backup file stays unchanged, so keep it. Bought the app before the switch? Then email us your proof of purchase at kontakt@appvektor.com.',
    'pro.textSicherungIos': 'This backup contains {anzahl}. With the free version you can restore up to {grenze}, with Pro all of them. The backup file stays unchanged, so keep it.',
    'pro.schonGekauftIos': 'Bought the app before the switch? Then tap “Restore purchases”. If that doesn’t help, email us the Apple order number at kontakt@appvektor.com.',
    'pro.zusatz': 'One-time purchase, not a subscription. As before, your data stays only on your device.',
    'pro.kaufen': 'Unlock unlimited – {preis}',
    'pro.kaufenOhnePreis': 'Unlock unlimited',
    'pro.preisLaedt': 'Loading price…',
    'pro.preisFehler': 'The price can’t be loaded right now. You need an internet connection to make the purchase.',
    'pro.nichtJetzt': 'Not now',
    'pro.bitteWarten': 'One moment…',
    'pro.erfolgTitel': 'Thank you!',
    'pro.erfolgText': 'Pro is unlocked. You can now add unlimited subscriptions and contracts.',
    'pro.weiter': 'Continue',
    'pro.ausstehend': 'Your purchase isn’t complete yet. As soon as the payment is confirmed, Pro will be unlocked automatically.',
    'pro.ausstehendAndroid': 'The payment is still pending. As soon as Google Play confirms it, Pro will be unlocked automatically.',
    'pro.kaufUngeprueft': 'Google Play says there’s already a purchase, but it couldn’t be checked right now. Please try again with an internet connection using “Restore purchases”.',
    'pro.fehler': 'The purchase didn’t go through. Please try again later.',
    'pro.wiederhergestellt': 'Pro has been restored. You can now add unlimited subscriptions and contracts.',
    'pro.nichtGefundenIos': 'No Pro purchase was found for this Apple Account. Are you signed in with the same Apple Account you used for the purchase? Bought the app before the switch? Email us the Apple order number (it’s in Apple’s email about the purchase) at kontakt@appvektor.com and we’ll help you.',
    'pro.nichtGefundenAndroid': 'No Pro purchase was found for this Google Account. Are you signed in to the Play Store with the same account you used for the purchase? Bought the app before the switch? Email us your proof of purchase at kontakt@appvektor.com and we’ll help you.',
    'pro.nichtErreichbarIos': 'Can’t connect to the App Store. Please try again with an internet connection.',
    'pro.nichtErreichbarAndroid': 'Can’t connect to Google Play. Please try again with an internet connection.',
    'pro.dankTitel': 'Thank you!',
    'pro.dankText': 'You got Abo-Warner Pro before we switched to the new model. Unlimited subscriptions and contracts stay unlocked for you, with no further purchase.',
    'anzahl.abos': '{anzahl} subscriptions',
    'anzahl.abos.eins': '1 subscription',

    // --- Backup file check (sicherung.js) ---
    'sicherung.nichtsGeaendert': 'Your existing subscriptions remain unchanged.',
    'sicherung.leer': 'The file is empty.',
    'sicherung.zuGross': 'This file is too large to be an Abo-Warner backup.',
    'sicherung.istPdf': 'This is a PDF. Nothing can be restored from it. Please choose the file from “Create backup” (ending in .json).',
    'sicherung.unlesbar': 'This file is not an Abo-Warner backup (content cannot be read).',
    'sicherung.fremd': 'This file is not an Abo-Warner backup.',
    'sicherung.keineAbos': 'The backup does not contain any subscriptions.',
    'sicherung.beschaedigt': 'The backup is damaged: {ungueltig} of {gesamt} entries are incomplete.',
    'sicherung.beschaedigt.eins': 'The backup is damaged: {ungueltig} of {gesamt} entries is incomplete.',
    'sicherung.doppelt': 'The backup is damaged (duplicate entries).',

    // --- Share sheet titles and file names ---
    'teilen.export': 'Abo-Warner backup',
    'teilen.schreiben': 'Cancellation letter',
    'teilen.pdf': 'Subscription overview',
    'datei.schreiben': 'Cancellation',
    'datei.pdf': 'Subscription-overview',

    // --- Cancellation letter: dialog ---
    'brief.titel': 'Cancellation letter – {name}',
    'brief.probeHinweis': 'Your trial ends on <strong>{datum}</strong>. Cancel before then, otherwise you will be charged.',
    'brief.jederzeitHinweis': 'This subscription can be canceled at any time. Cancel before the next payment on <strong>{datum}</strong> so that nothing more is charged.',
    'brief.fristHinweis': 'For the cancellation to take effect in time, the provider must receive it by <strong>{datum}</strong>.',
    'brief.absender': 'Your sender details:',
    'brief.absenderKurz': '{name}, {ort} (edit)',
    'brief.bitteAusfuellen': 'please fill in',
    'brief.feldName': 'Name',
    'brief.feldNamePlatzhalter': 'Jane Doe',
    'brief.feldStrasse': 'Street address',
    'brief.feldStrassePlatzhalter': '1 Sample Street',
    'brief.feldPlzOrt': 'City, state and ZIP code',
    'brief.feldPlzOrtPlatzhalter': 'Sample City, ST 12345',
    'brief.feldEmail': 'Email',
    'brief.feldEmailHinweis': '(optional, for the confirmation)',
    'brief.optional': 'optional',
    'brief.merkHinweis': 'Saved on this device and filled in automatically next time.',
    'brief.merkFehler': 'Could not be saved on this device. Please enter it again next time.',
    'brief.tipp': 'Tip: you can add {liste} to the subscription under “Edit”. These details will then appear in the letter automatically.',
    'brief.tipp.eins': 'Tip: you can add {liste} to the subscription under “Edit”. It will then appear in the letter automatically.',
    'brief.eigeneAnschrift': 'Please note: your own address is saved as the provider. It has been left out of the letter. Please enter the provider’s address in the subscription under “Edit”.',
    'brief.tippAnschrift': 'the provider’s address',
    'brief.tippVertragsnummer': 'the contract number',
    'brief.tippKundennummer': 'the customer number',
    'brief.einschreiben': 'Send by certified mail',
    'brief.einschreibenHinweis': '(note in the letter)',
    'brief.schreiben': 'Your letter',
    'brief.schreibenHinweis': '(you can still adjust it here)',
    'brief.kopieren': 'Copy to clipboard',
    'brief.teilen': 'Share as PDF',
    'brief.markieren': 'Mark subscription as canceled',
    'brief.kopiert': 'Copied to clipboard.',
    'brief.kopierenFehler': 'Copying failed – please select and copy the text manually.',
    'brief.gespeichert': 'Saved as: {pfad}',
    'brief.speichernFehler': 'Saving failed – please try again.',

    // --- Cancellation letter: text (neutral, no reference to German law) ---
    'brief.platzhalterName': '[Your name]',
    'brief.platzhalterStrasse': '[Street address]',
    'brief.platzhalterPlzOrt': '[City, state and ZIP code]',

    // --- Notice at app start and notifications ---
    'hinweis.titel': 'Cancellation deadline ending soon',
    'hinweis.zeile': 'cancel by {datum}',
    'hinweis.zeileProbe': 'trial ends on {datum}',
    'mitteilung.fristTitel': 'Cancellation deadline',
    'mitteilung.fristText': '{name}: cancellation is only possible until {datum}.',
    'mitteilung.endeTitel': 'Contract ends',
    'mitteilung.endeText': '{name} ends today.',
    'mitteilung.probeTitel': 'Trial ending soon',
    'mitteilung.probeText': '{name}: your trial ends on {datum} – cancel now, otherwise you will be charged.',

    // --- PDF overview ---
    'pdf.titel': 'Subscription overview',
    'pdf.untertitel': 'Abo-Warner Pro · created on {datum} · {anzahl}',
    'pdf.spalteAbo': 'Subscription',
    'pdf.spalteKosten': 'Cost',
    'pdf.spalteTurnus': 'Billing cycle',
    'pdf.spalteZahlung': 'Next payment',
    'pdf.spalteKuendigung': 'Cancel by',
    'pdf.spalteStatus': 'Status',
    'pdf.jederzeit': 'anytime',
    'pdf.laeuft': 'active',
    'pdf.probe': 'Trial until {datum}',
    'pdf.gekuendigtZum': 'canceled, ends {datum}',
    'pdf.beendet': 'ended ({datum})',
    'pdf.gekuendigt': 'canceled',
    'pdf.leer': 'No subscriptions saved.',
    'pdf.summe': 'Total of active subscriptions ({anzahl}):',
    'pdf.proMonat': 'per month: {betrag}',
    'pdf.proJahr': 'per year: {betrag}',
    'pdf.hinweis': 'Canceled subscriptions are included until their contract ends.',
    'pdf.fremdwaehrung': ' Other currencies are converted to {waehrung} at a reference rate (approx.).',
    'pdf.seite': 'Page {seite} of {anzahl}',
    'pdf.fusszeile': 'Created with Abo-Warner Pro – all information without guarantee, based on your own entries.',

    // --- Language ---
    'sprache.titel': 'Language and currency',
    'sprache.auto': 'Automatic (device language)',
    'sprache.uebernehmen': 'Apply',
    'waehrung.titel': 'Main currency',
    'waehrung.hinweis': 'Used for the totals. Subscriptions in other currencies are converted at a fixed reference rate (as of November 2026, marked “approx.”). Your subscriptions themselves are not changed.',
    'waehrung.auto': 'Automatic ({code})',

    // --- Footer, legal, contact ---
    'fuss.datenschutz': 'Privacy',
    'fuss.impressum': 'Legal notice',
    'fuss.kontakt': 'Contact',
    // Ab 2.2.0 (Auftrag 2): Bestätigung da?, Ersparnis, Kündigung zurücknehmen, Weiterempfehlen
    'karte.bestaetigt': 'Confirmation received',
    'zuruecknehmen.knopf': 'Undo cancellation',
    'zuruecknehmen.titel': 'Undo cancellation?',
    'zuruecknehmen.text': '“{name}” will count as active again. The end date and the “Confirmation received” check mark are removed, and the savings no longer count.',
    'zuruecknehmen.ja': 'Undo',
    'zuruecknehmen.nein': 'Keep canceled',
    'gekuendigt.gespeichertTitel': 'Saved as canceled',
    'gekuendigt.sparst': 'You save {betrag} a year.',
    'gekuendigt.sparstAb': 'Once the contract ends on {datum}, you’ll save {betrag} a year.',
    'gekuendigt.nachfrage': 'In {anzahl} days, the app will ask whether the cancellation confirmation has arrived.',
    'ersparnis.summe': 'Your {anzahl} cancellations save you {betrag} a year.',
    'ersparnis.summe.eins': 'Your cancellation saves you {betrag} a year.',
    'ersparnis.summeLaufend': 'With your {anzahl} cancellations, you’ll pay {betrag} less a year once all canceled contracts have ended.',
    'ersparnis.summeLaufend.eins': 'With your cancellation, you’ll pay {betrag} less a year once the contract ends.',
    'nachfrage.titel': 'Has the cancellation been confirmed?',
    'nachfrage.text': 'You marked “{name}” as canceled on {datum}. Has the provider confirmed the cancellation yet?',
    'nachfrage.ja': 'Yes',
    'nachfrage.nein': 'No',
    'nachfrage.spaeter': 'Later',
    'nachfass.titel': 'Request for confirmation – {name}',
    'nachfass.hinweis': 'Send this letter to the provider. The app will ask again in 14 days.',
    'datei.nachfass': 'Request-cancellation-confirmation',
    'mitteilung.bestaetigungTitel': 'Cancellation confirmation',
    'mitteilung.bestaetigungText': '{name}: has the confirmation of your cancellation arrived?',
    'empfehlen.knopf': 'Recommend this app',
    'empfehlen.titel': 'Abo-Warner Pro',
    'empfehlen.text': 'I keep track of my subscriptions and contracts with Abo-Warner Pro: notice periods, costs and ready-made cancellation letters. Everything stays on the phone.',
    'bewerten.knopf': 'Rate this app',
    'bewerten.fehlerTitel': 'Can’t open the store',
    'bewerten.fehlerText': 'The Abo-Warner Pro page in the store can’t be opened right now. You can also find the app there by searching for it.',
    'fuss.von': 'A product by AppVektor',
    'rechtlich.datenschutz': 'Privacy policy',
    'rechtlich.impressum': 'Legal notice',
    'rechtlich.kontakt': 'Contact',
    'kontakt.ueberschrift': 'Questions, feedback or privacy requests',
    'kontakt.schreib': 'Write to us by email:',
    'kontakt.kopieren': 'Copy address',
    'kontakt.kopiert': 'Address copied.',
    'kontakt.kopierenFehler': 'Copying is not possible – select the address and copy it manually.',
    'kontakt.keinMailProgramm': 'If no email app opens, copy the address and write to us from your usual email service.',
    'kontakt.telefon': 'Phone: +49 421 9899 1701',

    'datenschutz.inhalt': `
                <p class="rechtlich-sprachhinweis">In case of doubt, the German version applies.</p>

                <h3>1. Controller</h3>
                <p>
                    AppVektor, owner: Jens Hübeler<br>
                    c/o Flexdienst – #21882, Kurt-Schumacher-Str. 74<br>
                    67663 Kaiserslautern, Germany<br>
                    Email: kontakt@appvektor.com<br>
                    Phone: +49 421 9899 1701
                </p>

                <h3>2. Purpose of processing and data processed</h3>
                <p>Abo-Warner Pro only processes the data you enter yourself (subscription name, cost, category, payment dates and notice periods and, if you enter them, contract number, customer number, the provider’s address and your sender details for the cancellation letter). This data is stored only locally in the app’s private area on your device: your subscriptions in a file, your sender details in the app’s local storage. There the app also automatically keeps a safety copy of this file so that your subscriptions can be restored if the file is damaged. The app does not transmit this data to AppVektor or to any third party.</p>
                <p><strong>Scan from photo (optional):</strong> only when you tap “Scan from photo” and then “Take photo” or “Choose image” does the app open your device’s camera or image picker; only then may your device ask for permission. The image is analyzed exclusively on your device (iPhone: Apple’s “Vision” text recognition, which is part of the operating system<span data-nur="android">; Android: the Tesseract text recognition included in the app</span>). It is not saved and not transmitted; temporary files are deleted after reading. The recognized details are only entered into the form as suggestions and are saved only when you tap “Save subscription” yourself. Nothing is transmitted to AppVektor or to any third party.</p>
                <p><strong>In-app purchase (optional):</strong> if you buy Pro, the purchase is handled by Apple (App Store)<span data-nur="android"> or Google (Google Play)</span>; their privacy policies apply. To do this, the app asks the App Store<span data-nur="android"> or Google Play</span> on your device whether a purchase exists.<span data-nur="ios"> On iPhone, it uses Apple’s app receipt to check which version you first downloaded and, when first opened, whether there are already entries from an earlier version.</span><span data-nur="android"> On Android, it checks since when the app has been installed and whether an earlier version was already on the device.</span> Only the Pro status is stored on your device: whether Pro is unlocked, for what reason (purchase or earlier version), whether the one-time thank-you message has been shown, when this status was created and a running number.<span data-nur="ios"> On iPhone also: whether Apple has confirmed the earlier version, whether the status comes from version 2.1.0 and whether the app or the purchase comes from Apple’s test environment.</span><span data-nur="android"> On Android also: whether the check for an earlier version is done, whether Google Play has responded yet, how many times in a row Google Play did not find a stored purchase, when this was last counted (measured by the device’s running time and restarts, not by date and time) and which installation this status belongs to (time of installation). For this check, the app on Android records once what it found when first opened from version 2.2.1 onwards: the time of installation and of the last update, whether the app had been opened before and whether there were already entries from an earlier version.</span> The app does not transfer any data to AppVektor; from Apple<span data-nur="android"> or Google</span>, AppVektor only receives the purchase information that app providers get there.<span data-nur="android"> On Android, Google’s purchase interface contains a logging service from Google; the app has no internet permission, so this service cannot send anything from within the app.</span></p>

                <p><strong>Backups (optional):</strong> if you tap “Create backup” or “Back up by email”, the app creates a file on your device containing all your entries, including contract number, customer number and the provider’s address. With “Back up by email”, the app hands this file as an attachment to your device’s email app, or to the share menu if there is none.<span data-nur="android"> On Android, the app shows the email apps on your device with their name and icon so you can choose. It reads this information only for the selection and does not store it.</span> The app itself does not send anything. You decide in your email app whether the email is sent and to whom. If you send it, your email provider transmits it and it is then in your mailbox (e.g., in the “Sent” folder) until you delete it; your email provider’s privacy policy applies to this. AppVektor does not receive the file. So that the app can remind you to back up, it stores in the app’s local storage only when and how you last backed up, when something was last changed, since when entries have existed and whether you chose “Later”.<span data-nur="android"> On Android, after opening an email app or another app, the app asks whether you sent or saved the backup. Until you answer, it remembers only the way and the time for this.</span></p>

                <p><strong>Cancellations, confirmation and savings:</strong> when you mark an entry as canceled, the app also stores with the entry the day you did so, whether the cancellation confirmation has arrived and when it will ask again. If you delete a canceled entry, it keeps only the amount, currency, billing cycle, end date and an internal number of that cancellation (without the name) in the app’s local storage so that the savings are kept. This information is also included in the backup file. It is not transmitted.</p>
                <p><strong>Rating request (iPhone only):</strong> from time to time, the app uses Apple’s interface to ask whether Apple should show the App Store rating window. Apple decides whether it appears. If you rate the app, Apple processes the rating under its privacy policy; the app does not learn whether or how you rated it. The app’s local storage only records when it last asked.</p>
                <p><strong>Recommend this app (optional):</strong> the “Recommend this app” button opens your device’s share menu with a short text and the address abo-warner-pro.com. You decide whether and to whom you send it; the app does not learn this and does not transmit anything itself. The “Rate this app” button only opens the app’s page in the App Store<span data-nur="android"> or on Google Play</span>; anything you do there is processed by Apple<span data-nur="android"> or Google</span> under their own privacy policies, and the app learns nothing about it.</p>

                <h3>3. Server logs, hosting and external services</h3>
                <p>AppVektor does not operate any server that receives data from the app; accordingly, AppVektor does not hold any server logs about your use of the app. The fonts used by the app are stored locally in the app; the app does not load any content from external servers. No analytics, tracking or advertising services are integrated. If you obtain the app from an app store (e.g., Apple App Store<span data-nur="android"> or Google Play</span>), its operator processes the resulting data under its own responsibility.</p>
                <p>At the very bottom of the app you will find a link to appvektor.com. If you tap it, the website opens in your device’s browser; the website’s privacy policy applies there. The app itself does not transmit any data in this process.</p>

                <p><strong>Device backup:</strong> if you have switched on device backup by Apple (iCloud Backup)<span data-nur="android"> or Google (Android backup)</span>, your device may also back up data of the app. This is done by the operating system in your own account; AppVektor has no access to it. You can switch this backup off in your device’s settings.</p>

                <h3>4. No analytics and no tracking</h3>
                <p>Abo-Warner Pro does not use cookies, analytics software or user tracking.</p>

                <h3>5. Storage period</h3>
                <p>Your data remains stored locally until you delete or edit it in the app, or until you uninstall the app. The automatic safety copy is updated with every change. If you restore a backup, the app keeps the previous list of subscriptions on the device until the next restore. If the subscription file was damaged, the damaged file is kept on the device until you uninstall the app. Data in a device backup is subject to the rules of Apple<span data-nur="android"> or Google</span>. A backup sent by email stays in your mailbox until you delete it there; uninstalling the app does not delete it. Remembered savings from deleted cancellations stay in the app’s local storage until you uninstall the app.</p>

                <h3>6. Your rights</h3>
                <p>As the app stores all data exclusively on your device, you can exercise your rights of access, rectification and erasure (Art. 15, 16, 17 GDPR) at any time directly via the “Edit”, “Delete” and “Create backup” (under “Back up your data”) functions in the app. For further requests, please use the contact address given in the legal notice. You also have the right to lodge a complaint with a data protection supervisory authority (Art. 77 GDPR).</p>

                <h3>7. Contact for privacy requests</h3>
                <p>For privacy requests or to exercise your rights, you can reach us at kontakt@appvektor.com or by phone at +49 421 9899 1701.</p>
            `,

    'impressum.inhalt': `
                <p class="rechtlich-sprachhinweis">In case of doubt, the German version applies.</p>

                <h3>Information pursuant to § 5 DDG (German Digital Services Act)</h3>
                <p>
                    AppVektor<br>
                    Owner: Jens Hübeler<br>
                    c/o Flexdienst – #21882<br>
                    Kurt-Schumacher-Str. 74<br>
                    67663 Kaiserslautern<br>
                    Germany
                </p>

                <h3>Contact</h3>
                <p>
                    Email: kontakt@appvektor.com<br>
                    Phone: +49 421 9899 1701
                </p>

                <h3>Responsible for the content pursuant to § 18 (2) MStV (German Interstate Media Treaty)</h3>
                <p>Jens Hübeler, c/o Flexdienst – #21882, Kurt-Schumacher-Str. 74, 67663 Kaiserslautern, Germany</p>
            `,

    'hilfe.titel': 'Help',
    'hilfe.inhalt': `
                <p class="hilfe-einleitung">Tap a question to see the answer.</p>

                <details class="hilfe-frage">
                    <summary>I have a new phone. What now?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>On your old phone: at the bottom under “Back up your data”, tap “Back up by email” and email it to yourself. If your old phone is gone, see “My data is gone. What now?”.</li>
                            <li>On your new phone: install Abo-Warner Pro, open the email and save the attached file.</li>
                            <li>If you have Pro, first tap “Restore purchases” at the very bottom of the app. More under “Free or Pro?”.</li>
                            <li>Then tap “Restore backup” and choose the file. If it holds more entries than are free, you need Pro for this.</li>
                        </ol>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>My data is gone. What now?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Search your mailbox for an email with “Abo-Warner Pro: backup” in the subject. Or search your files for a file starting with “abo-warner-export”.</li>
                            <li>Save the file on your phone. Then tap “Restore backup” at the very bottom of the app and choose the file.</li>
                        </ol>
                        <p>No backup found? Then unfortunately no one, including us, can bring your subscriptions back: they were stored only on your phone.</p>
                        <p>If you set up your phone from a device backup (iCloud<span data-nur="android"> or Google</span>), they may already be back.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>How do I back up my data?</summary>
                    <div class="hilfe-antwort">
                        <p>Your subscriptions are stored only on this phone: if you delete the app or lose your phone, they are gone. At the very bottom under “Back up your data”, you’ll find:</p>
                        <ul>
                            <li><strong>Back up by email:</strong> hands the backup to your email app as an attachment so you can send it to yourself. The file contains your contract details and will then be in your mailbox.</li>
                            <li><strong>Create backup:</strong> saves all subscriptions in a file (ending in .json), e.g., in your cloud. <strong>Restore backup</strong> reads it back in, e.g., on a new phone, and replaces the subscriptions on the phone.</li>
                            <li><strong>Overview as PDF:</strong> only for reading, printing or sharing. This is not a backup: nothing can be restored from the PDF.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>What can I add?</summary>
                    <div class="hilfe-antwort">
                        <p>Anything you pay for regularly, not just streaming subscriptions: for example rent, electricity, your phone plan, insurance or the gym. Monthly, quarterly, every six months or yearly.</p>
                        <p>Free trials too: turn on “Free trial” and choose when the trial ends. The card then shows “Trial ends on …”.</p>
                        <p>Under “More details”, you can enter the contract number, customer number and the provider’s address. They will then appear in your cancellation letter automatically.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>How do I add something?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Tap “New subscription” and enter the name, the cost and the billing cycle (how often you pay). Then choose the date of the next payment.</li>
                            <li>Enter the notice period from your contract: a number and days, weeks or months. Or choose “Cancel anytime”.</li>
                            <li>Tap “Save subscription”. You can change everything later with “Edit” on the card.</li>
                        </ol>
                        <p>It’s quicker with “Scan from photo”: take a photo of an invoice or contract confirmation, or choose a screenshot. The app reads the image only on your phone, does not save it and suggests what it recognizes for you to check.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>How do I cancel?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Tap “Cancel contract” on the card.</li>
                            <li>The app writes a ready-made cancellation letter for you. You only need to enter your name and address once.</li>
                            <li>Copy the letter or share it as a PDF and send it to the provider yourself, since the app sends nothing itself. Ideally with proof, e.g., an email with a confirmation of receipt or certified mail.</li>
                            <li>Tap “Mark subscription as canceled” and choose the end of the contract. Until then, the subscription stays in your list, because you are still paying.</li>
                        </ol>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>When does the app remind me?</summary>
                    <div class="hilfe-antwort">
                        <ul>
                            <li><strong>Cancellation deadline:</strong> 7 days before it ends, with a notification and when you open the app, and the card then turns red. With “Cancel anytime”, the app does not remind you of a deadline.</li>
                            <li><strong>Free trial:</strong> 3 days before the trial ends, also with “Cancel anytime”. <strong>Canceled subscription:</strong> on the last day: “… ends today.”</li>
                            <li><strong>Backup:</strong> when you open the app, if your last backup is 60 days old and you have changed something since. If no backup is recorded, at the earliest 60 days after your first entry.</li>
                        </ul>
                        <p>Notifications only appear if you allow them. After a cancellation, the app asks after 14 days whether the confirmation has arrived (see “What happens after I cancel?”).</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Free or Pro?</summary>
                    <div class="hilfe-antwort">
                        <p>Up to {grenze} subscriptions or contracts are free, with all features, and for more there’s Pro, a one-time purchase, not a subscription. You’ll find “Unlock unlimited” and “Restore purchases” at the very bottom under “Back up your data”.</p>
                        <ul>
                            <li><strong>Bought Pro in the app:</strong> tap “Restore purchases” on any device, signed in with the Apple<span data-nur="android"> or Google</span> Account you used. A refund ends Pro<span data-nur="android">, as does permanently using another Google Account on Android</span>: entries stay<span data-nur="android">, and the right account restores Pro immediately</span>.</li>
                            <li><strong>Had the app before the switch:</strong> you have Pro automatically after an update, or via “Restore purchases” after reinstalling on iPhone. If Pro is still missing, email us your proof of purchase<span data-nur="ios"> (Apple order number)</span> at kontakt@appvektor.com and we’ll help you.</li>
                            <li data-nur="android"><strong>Android:</strong> with Google backup, Pro usually returns on a new phone, otherwise the app can’t detect your purchase from before the switch. If you don’t have Pro, write to kontakt@appvektor.com with your proof of purchase: the Google Play order number (starting with “GPA.”).</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>What happens after I cancel?</summary>
                    <div class="hilfe-antwort">
                        <ul>
                            <li><strong>Confirmation:</strong> 14 days after “Mark subscription as canceled”, the app asks about the confirmation on opening and by notification (if allowed). “Yes” adds the “Confirmation received” check mark to the card, and “Later” asks again in 7 days.</li>
                            <li><strong>No confirmation yet:</strong> tap “No” and the app writes a ready-made letter requesting the confirmation and the contract end date. It asks again in 14 days.</li>
                            <li><strong>Savings:</strong> below the totals, you see how much your cancellations save you each year (the yearly cost of the canceled subscriptions). If a canceled contract is still running, you see how much less you’ll pay once all of them have ended.</li>
                            <li><strong>Not canceling after all:</strong> tap “Edit” and then “Undo cancellation”. You can set or remove the “Confirmation received” check mark on the card at any time.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>What does the notice period mean?</summary>
                    <div class="hilfe-antwort">
                        <p>The notice period tells you how long before the next payment your cancellation must reach the provider. You will find it in your contract.</p>
                        <p>Enter it as written there: type the number, choose days, weeks or months next to it (for “3 months”, 3 and “Months”). The app calculates with real calendar months and shows “Cancel by …” on every card, after that the next possible date.</p>
                        <p>If you can cancel at any time (e.g., many streaming services), choose “Cancel anytime” instead of a number. The card then stays green and the app only reminds you of the end of a trial.</p>
                        <p>If you do not know the notice period, please check your contract instead of choosing “Cancel anytime”.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>What do red, yellow and green mean?</summary>
                    <div class="hilfe-antwort">
                        <ul class="hilfe-farben">
                            <li><span class="hilfe-punkt rot" aria-hidden="true"></span><strong>Red:</strong> 7 days or less until the cancellation deadline, and at the start of these 7 days you get a notification. Act now if you no longer want the subscription.</li>
                            <li><span class="hilfe-punkt gelb" aria-hidden="true"></span><strong>Yellow:</strong> 30 days or less left.</li>
                            <li><span class="hilfe-punkt gruen" aria-hidden="true"></span><strong>Green:</strong> more than 30 days left, or you can cancel anytime.</li>
                            <li><span class="hilfe-punkt grau" aria-hidden="true"></span><strong>Gray label “Canceled, ends …”:</strong> until that date, the card stays in its usual place, because you are still paying. After that, it fades and moves to the end of the list.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Which currency are the totals in?</summary>
                    <div class="hilfe-antwort">
                        <p>In your main currency, which the app suggests based on your subscriptions and your country. You can change it via the globe at the top right.</p>
                        <p>The app converts subscriptions in other currencies at a fixed reference rate and adds “approx.”. It does not fetch rates from the internet.</p>
                    </div>
                </details>

                <p class="hilfe-schluss"><strong>Any questions?</strong> Tap “Contact” at the very bottom and write to us.</p>
            `
};
