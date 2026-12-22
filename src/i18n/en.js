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
    'suche.platzhalter': 'Search or filter subscriptions…',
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
    'feld.kostenPlatzhalter': 'e.g., {betrag}',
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
    'daten.text': 'Your subscriptions are stored only on this device. Create a backup from time to time and keep it somewhere safe, e.g., in your cloud or by emailing it to yourself.',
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
    'daten.ersetzen': 'Replace',
    'daten.wiederherstellenKnopf': 'Restore',
    'daten.abgebrochen': 'Restore canceled. Nothing was changed.',
    'daten.wiederherstellenFehler': 'Restore failed. Please try again.',
    'daten.wiederhergestellt': 'Backup restored: {anzahl}.',
    'daten.pdfErstellt': 'PDF created: {pfad}',
    'daten.pdfFehler': 'The PDF could not be created – please try again.',

    'pro.freischalten': 'Unlock unlimited',
    'pro.wiederherstellen': 'Restore purchases',
    'pro.statusKostenlos': 'Free version: {anzahl} of {grenze} entries used (subscriptions and contracts).',
    'pro.statusUeberGrenze': 'Free version: {anzahl} entries saved. Add more with Pro.',
    'pro.statusPro': 'Pro unlocked: unlimited subscriptions and contracts.',
    'pro.titel': 'Unlimited subscriptions with Pro',
    'pro.text': 'The free version lets you add up to {grenze} subscriptions or contracts, with all features. With Pro, you can add as many as you like.',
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
    'pro.fehler': 'The purchase didn’t go through. Please try again later.',
    'pro.wiederhergestellt': 'Pro has been restored. You can now add unlimited subscriptions and contracts.',
    'pro.nichtGefundenIos': 'No Pro purchase was found for this Apple Account. Are you signed in with the same Apple Account you used for the purchase? Bought the app before the switch? Email us at kontakt@appvektor.com and we’ll help you.',
    'pro.nichtGefundenAndroid': 'No Pro purchase was found for this Google Account. Are you signed in to the Play Store with the same account you used for the purchase? Bought the app before the switch? Email us at kontakt@appvektor.com and we’ll help you.',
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
                <p>Abo-Warner Pro only processes the data you enter yourself (subscription name, cost, category, payment dates and notice periods and, if you enter them, contract number, customer number, the provider’s address and your sender details for the cancellation letter). This data is stored only locally in the app’s private area on your device: your subscriptions in a file, your sender details in the app’s local storage. There the app also automatically keeps a safety copy of this file so that your subscriptions can be restored if the file is damaged. The app does not transmit this data to the provider or to any third party.</p>
                <p><strong>Scan from photo (optional):</strong> Only when you tap “Scan from photo” and then “Take photo” or “Choose image” does the app open your device’s camera or image picker; only then may your device ask for permission. The image is analyzed exclusively on your device (iPhone: Apple’s “Vision” text recognition, which is part of the operating system; Android: the Tesseract text recognition included in the app). It is not saved and not transmitted; temporary files are deleted after reading. The recognized details are only entered into the form as suggestions and are saved only when you tap “Save subscription” yourself. Nothing is transmitted to the provider or to any third party.</p>
                <p><strong>In-app purchase (optional):</strong> If you buy Pro, the purchase is handled by Apple (App Store) or Google (Google Play); their privacy policies apply. To do this, the app asks the App Store or Google Play on your device whether a purchase exists and checks since when the app has been purchased or installed. Only the Pro status is stored on your device: whether Pro is unlocked, for what reason (purchase or earlier version), whether the one-time thank-you message has been shown and when this status was created. The app does not transfer any data to the provider; from Apple or Google, the provider only receives the purchase information that they pass on to app providers. On Android, Google’s purchase interface contains a logging service from Google; the app has no internet permission, so this service cannot send anything from within the app.</p>

                <h3>3. Server logs, hosting and external services</h3>
                <p>AppVektor does not operate any server that receives data from the app; accordingly, AppVektor does not hold any server logs about your use of the app. The fonts used by the app are stored locally in the app; the app does not load any content from external servers. No analytics, tracking or advertising services are integrated. If you obtain the app from an app store (e.g., Apple App Store or Google Play), its operator processes the resulting data under its own responsibility.</p>
                <p>At the very bottom of the app you will find a link to appvektor.com. If you tap it, the website opens in your device’s browser; the website’s privacy policy applies there. The app itself does not transmit any data in this process.</p>

                <p><strong>Device backup:</strong> If you have switched on device backup by Apple (iCloud Backup) or Google (Android backup), your device may also back up data of the app. This is done by the operating system in your own account; AppVektor has no access to it. You can switch this backup off in your device’s settings.</p>

                <h3>4. No analytics and no tracking</h3>
                <p>Abo-Warner Pro does not use cookies, analytics software or user tracking.</p>

                <h3>5. Storage period</h3>
                <p>Your data remains stored locally until you delete or edit it in the app, or until you uninstall the app. The automatic safety copy is updated with every change. If you restore a backup, the app keeps the previous list of subscriptions on the device until the next restore. If the subscription file was damaged, the damaged file is kept on the device until you uninstall the app. Data in a device backup is subject to the rules of Apple or Google.</p>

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
                <h3>What does the app do?</h3>
                <p>Abo-Warner Pro keeps track of your subscriptions and contracts: what they cost, when you pay and the date you can cancel by. 7 days before a cancellation deadline ends, the app reminds you with a notification, if you allow notifications. All your data stays on your phone only.</p>

                <h3>How do I add a subscription?</h3>
                <ol>
                    <li>Tap “New subscription”.</li>
                    <li>If you like: tap “Scan from photo” and take a photo of an invoice or contract confirmation (or choose a screenshot). The app suggests the details it recognizes, and you check them. The image is read only on your phone and is not saved.</li>
                    <li>Enter the name, the cost and the billing cycle (how often you pay, e.g., monthly).</li>
                    <li>Choose the date of the next payment.</li>
                    <li>Enter the notice period in days, weeks or months (see below).</li>
                    <li>On a free trial? Turn on “Free trial” and choose when the trial ends. The card then shows “Trial ends on …”, and the app reminds you 3 days before.</li>
                    <li>If you like: under “More details”, enter the contract number, customer number and the provider’s address. They will then appear in your cancellation letter automatically.</li>
                    <li>Tap “Save subscription”.</li>
                </ol>
                <p>You can change everything later with “Edit” on the card.</p>

                <h3>What does the notice period mean?</h3>
                <p>The notice period tells you how long before the next payment your cancellation must reach the provider. You will find it in your contract. Enter it exactly as it is written there: type the number and choose days, weeks or months next to it. If it says “3 months,” for example, choose 3 and “Months”. The app then calculates with real calendar months.</p>
                <p>The app works out the date and shows it on every card: “Cancel by …”. Once that date has passed, it shows you the next possible date.</p>
                <p>If you can cancel at any time (e.g., many streaming services), choose “Cancel anytime” instead of a number. The card then stays green and the app does not remind you of a deadline. It still reminds you during a trial. If you do not know the notice period, please check your contract instead of choosing “Cancel anytime”.</p>

                <h3>What do red, yellow and green mean?</h3>
                <ul class="hilfe-farben">
                    <li><span class="hilfe-punkt rot" aria-hidden="true"></span><strong>Red:</strong> 7 days or less until the cancellation deadline. Act now if you no longer want the subscription. At the start of these 7 days you will get a notification.</li>
                    <li><span class="hilfe-punkt gelb" aria-hidden="true"></span><strong>Yellow:</strong> 30 days or less left.</li>
                    <li><span class="hilfe-punkt gruen" aria-hidden="true"></span><strong>Green:</strong> More than 30 days left, or you can cancel anytime.</li>
                    <li><span class="hilfe-punkt grau" aria-hidden="true"></span><strong>Gray label “Canceled, ends …”:</strong> The subscription has been canceled. Until that date, the card stays in its usual place, because you are still paying until then. After that, it fades and moves to the end of the list.</li>
                </ul>

                <h3>Which currency are the totals in?</h3>
                <p>In your main currency. The app suggests it based on your subscriptions and your country. You can change it via the globe at the top right. If you have subscriptions in other currencies, the app converts them at a fixed reference rate and adds “approx.”, because it does not fetch rates from the internet.</p>

                <h3>How do I cancel?</h3>
                <ol>
                    <li>Tap “Cancel contract” on the card.</li>
                    <li>The app writes a ready-made cancellation letter for you. You only need to enter your name and address once.</li>
                    <li>Copy the letter or share it as a PDF and send it to the provider. The app does not send anything itself. Ideally, send it in a way that gives you proof (e.g., an email with a confirmation of receipt, or certified mail).</li>
                    <li>Tap “Mark subscription as canceled” and choose the end of the contract. Until then, the subscription stays in your list, because you are still paying. On the last day you will get a notification: “… ends today.”</li>
                </ol>

                <h3>How do I back up my data?</h3>
                <p>Your subscriptions are stored only on this phone. If you delete the app or lose your phone, they are gone. That is why, at the very bottom under “Back up your data”, you will find:</p>
                <ul>
                    <li><strong>Create backup:</strong> saves all subscriptions in a file (ending in .json). Only this file can be used to restore them. Keep it somewhere safe, e.g., in your cloud or by emailing it to yourself.</li>
                    <li><strong>Restore backup:</strong> reads exactly this file back in, e.g., on a new phone. Please note: the subscriptions on the phone will be replaced.</li>
                    <li><strong>Overview as PDF:</strong> a list only for reading, printing or sharing. This is not a backup: nothing can be restored from the PDF.</li>
                </ul>

                <h3>Free or Pro?</h3>
                <p>Up to {grenze} subscriptions or contracts are free, with all features. For more, there’s Pro: a one-time purchase, not a subscription. You’ll find “Unlock unlimited” and “Restore purchases” at the very bottom under “Back up your data”.</p>
                <p>If you had the app before we switched to this model, you have Pro automatically. On a new iPhone or after reinstalling, tap “Restore purchases”.</p>
                <p>Android: If you move to a new phone using Google backup, Pro is usually back automatically. Without Google backup, the app can’t tell that you had it before the switch. In that case, please write to kontakt@appvektor.com and include the order number from your Google Play purchase confirmation (it starts with “GPA.”).</p>
                <p>If you bought Pro in the app, tap “Restore purchases” on any device. Sign in with the same Apple Account or Google Account you used for the purchase.</p>
                <p>Bought the app before the switch and Pro is missing after reinstalling? Email us at kontakt@appvektor.com and we’ll help you.</p>

                <h3>Any questions?</h3>
                <p>Tap “Contact” at the very bottom and write to us.</p>
            `
};
