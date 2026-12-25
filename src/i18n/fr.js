/**
 * fr.js | Français (vouvoiement, usuel dans les applications).
 * Les clés manquantes s'affichent automatiquement en allemand (voir t() dans i18n.js).
 * Espaces insécables avant « ; : ? ! » et à l'intérieur des guillemets.
 */

export default {
    // --- En-tête, introduction, barre d'outils ---
    'kopf.hilfe': 'Aide',
    'kopf.sprache': 'Langue et devise',
    'start.titel': 'Vue d’ensemble des abonnements',
    'start.subline': 'Tout sous contrôle',
    'start.untertitel': 'Gardez tous vos contrats, coûts et délais de résiliation au même endroit.',
    'suche.platzhalter': 'Rechercher…',
    'knopf.neuesAbo': 'Nouvel abonnement',

    // --- Tuiles de synthèse ---
    'stat.aktiv': 'Abonnements actifs',
    'stat.monat': 'Coût / mois',
    'stat.jahr': 'Coût / an',
    'stat.fristen': 'Délais urgents',
    'summe.ca': 'env.',
    'summe.nichtEnthalten': 'Non inclus : {liste} (aucun taux disponible)',

    // --- Liste, filtres, cartes ---
    'filter.alle': 'Tous',
    'liste.leer': 'Aucun abonnement trouvé.',
    // Leere Liste beim ersten Start (ab 2.2.0); Beispiele durch Komma getrennt.
    'leer.titel': 'Que payez-vous régulièrement ?',
    'leer.text': 'Saisissez ici tout ce qui est prélevé régulièrement, pas seulement les abonnements de streaming. Par exemple :',
    'leer.beispiele': 'Loyer,Électricité,Forfait mobile,Assurance,Salle de sport,Streaming',
    'leer.privat': 'Pas d’accès bancaire, pas d’Internet : tout reste sur votre téléphone.',
    'leer.knopf': 'Ajouter une première entrée',
    'status.kritisch': 'Critique',
    'status.warnung': 'Bientôt',
    'status.sicher': 'Sûr',
    'status.gekuendigt': 'Résilié',
    'karte.gekuendigtZum': 'Résilié, prend fin le {datum}',
    'karte.moeglichBis': 'Résilier jusqu’au {datum}',
    'karte.probeEndet': 'Essai jusqu’au {datum}',
    'karte.probeBadge': 'Essai',
    'karte.keineZahlung': 'Plus aucun paiement',
    'karte.naechsteZahlung': 'Prochain paiement : {datum}',
    'karte.tageBisZahlung': '{tage} jours avant le paiement · préavis {frist}',
    'karte.tageBisZahlung.eins': '{tage} jour avant le paiement · préavis {frist}',
    'karte.zahlungHeute': 'Paiement aujourd’hui · préavis {frist}',
    'karte.laeuftHeuteAus': 'Prend fin aujourd’hui',
    'karte.jederzeit': 'Résiliable à tout moment',
    'karte.vorZahlung': 'avant le prochain paiement du {datum}',
    'karte.heuteZahlung': 'paiement aujourd’hui, le prochain le {datum}',
    'karte.fristPruefen': 'Vérifier le préavis',
    'karte.laeuftNoch': 'Prend fin dans {anzahl} jours',
    'karte.laeuftNoch.eins': 'Prend fin dans {anzahl} jour',
    'knopf.bearbeiten': 'Modifier',
    'knopf.kuendigen': 'Résilier',
    'knopf.loeschen': 'Supprimer',
    'knopf.speichern': 'Enregistrer',
    'knopf.abbrechen': 'Annuler',
    'knopf.schliessen': 'Fermer',
    'knopf.ok': 'OK',

    // --- Fréquence et catégories (les valeurs enregistrées restent en allemand) ---
    'turnus.Monatlich': 'Mensuel',
    'turnus.Vierteljährlich': 'Trimestriel',
    'turnus.Halbjährlich': 'Semestriel',
    'turnus.Jährlich': 'Annuel',
    'kategorie.Streaming': 'Streaming',
    'kategorie.Musik': 'Musique',
    'kategorie.Software': 'Logiciels',
    'kategorie.Sport': 'Sport',
    'kategorie.Versicherung': 'Assurance',
    'kategorie.Energie': 'Énergie',
    'kategorie.Telekommunikation': 'Télécoms',
    'kategorie.Wohnen': 'Logement',
    'kategorie.Sonstiges': 'Autres',

    // --- Champs du formulaire (nouvel abonnement + modifier) ---
    'feld.name': 'Nom de l’abonnement',
    'feld.namePlatzhalter': 'p. ex. Streaming',
    'feld.kosten': 'Coût',
    'feld.kostenPlatzhalter': '{betrag}',
    'feld.waehrung': 'Devise',
    'feld.turnus': 'Fréquence',
    'feld.kategorie': 'Catégorie',
    'feld.naechsteZahlung': 'Prochain paiement',
    'feld.datumPlatzhalter': 'Choisir une date',
    'feld.frist': 'Délai de préavis',
    'feld.probe': 'Période d’essai',
    'feld.probeEnde': 'L’essai se termine le',
    'feld.fristEinheit': 'Unité du délai de préavis',
    'einheit.tage': 'Jours',
    'einheit.wochen': 'Semaines',
    'einheit.monate': 'Mois',
    'einheit.jederzeit': 'Résiliable à tout moment',
    'frist.tage': '{anzahl} jours',
    'frist.tage.eins': '{anzahl} jour',
    'frist.wochen': '{anzahl} semaines',
    'frist.wochen.eins': '{anzahl} semaine',
    'frist.monate': '{anzahl} mois',
    'frist.monate.eins': '{anzahl} mois',
    'feld.vertragsnummer': 'Numéro de contrat',
    'feld.kundennummer': 'Numéro de client',
    'feld.vertragspartner': 'Prestataire (nom et adresse)',
    'feld.vertragspartnerPlatzhalter': 'p. ex. Société Exemple SARL\nService client\n1 rue Exemple\n12345 Ville Exemple',
    'feld.gekuendigtZum': 'Résilié, le contrat prend fin le',
    'feld.fehler': 'Veuillez remplir correctement tous les champs (date comprise).',
    'feld.bitteWaehlen': 'Choisir',
    'fehlt.name': 'Veuillez saisir le nom de l’abonnement.',
    'fehlt.kosten': 'Veuillez saisir le coût, p. ex. {betrag}.',
    'fehlt.naechsteZahlung': 'Veuillez choisir la date du prochain paiement.',
    'fehlt.frist': 'Veuillez saisir le délai de préavis.',
    'fehlt.probeEnde': 'Veuillez choisir la date de fin de l’essai.',
    'fehlt.probeFeld': 'Fin de l’essai',
    'fehlt.mehrere': 'À compléter : {liste}.',
    'feld.fehlerFristZahl': 'Le délai de préavis doit être un nombre entier (0 ou plus).',
    'feld.fehlerBetrag': 'Veuillez vérifier le montant, p. ex. {betrag}.',
    'feld.fehlerKategorie': 'Veuillez choisir une catégorie.',
    'feld.fehlerFrist': 'Le délai de préavis est trop long : {max} (10 ans) au maximum.',
    'neu.titel': 'Ajouter un abonnement',
    'neu.weitere': 'Plus d’informations (facultatif)',
    'neu.weitereHinweis': 'Elles sont reprises automatiquement dans votre lettre de résiliation.',
    'neu.speichern': 'Enregistrer l’abonnement',
    'edit.vertragsdaten': 'Données du contrat',
    'edit.vertragsdatenHinweis': '(facultatif, pour la lettre de résiliation)',

    // --- Per Foto einlesen ---
    'foto.knopf': 'Lire depuis une photo',
    'foto.hinweis': 'Photographiez une facture ou une confirmation de contrat, ou choisissez une image, p. ex. une capture d’écran. Le texte est lu uniquement sur votre appareil, sans Internet. L’image n’est pas enregistrée.',
    'foto.aufnehmen': 'Prendre une photo',
    'foto.auswaehlen': 'Choisir une image',
    'foto.laeuft': 'Lecture du texte …',
    'foto.erkannt': '{anzahl} informations reprises. Veuillez les vérifier et les corriger si nécessaire. Ce qui n’a pas été reconnu avec certitude reste vide.',
    'foto.erkannt.eins': '1 information reprise. Veuillez la vérifier et la corriger si nécessaire. Ce qui n’a pas été reconnu avec certitude reste vide.',
    'foto.datumVorgerueckt': 'La date de l’image ({original}) est passée : le {datum} a donc été indiqué comme prochain paiement, selon la fréquence. Veuillez vérifier.',
    'foto.nichts': 'Rien n’a pu être reconnu avec certitude sur l’image. Veuillez saisir les informations vous-même.',
    'foto.fehler': 'L’image n’a pas pu être lue. Essayez avec une photo plus nette ou saisissez les informations vous-même.',
    'foto.nurApp': 'La reconnaissance de texte n’est disponible que dans l’application sur votre téléphone.',

    // --- Supprimer, marquer comme résilié ---
    'loeschen.titel': 'Supprimer cet abonnement ?',
    'loeschen.text': '« {name} » sera définitivement supprimé de votre liste.',
    'gekuendigt.titel': 'Fin du contrat',
    'gekuendigt.text': 'Jusqu’à quelle date « {name} » reste-t-il actif ? Jusque-là, l’abonnement reste dans votre liste et dans vos coûts. Vous pouvez modifier la date proposée, p. ex. selon la confirmation du prestataire.',
    'gekuendigt.label': 'Fin du contrat',
    'gekuendigt.speichern': 'Enregistrer comme résilié',
    'gekuendigt.nein': 'Ne pas enregistrer',
    'datum.fehlt': 'Veuillez choisir une date.',

    // --- Calendrier ---
    'kalender.wochentage': 'Lu,Ma,Me,Je,Ve,Sa,Di',
    'kalender.monate': 'Janvier,Février,Mars,Avril,Mai,Juin,Juillet,Août,Septembre,Octobre,Novembre,Décembre',

    // --- Sauvegarde, restauration, PDF ---
    // --- Speichern fehlgeschlagen, beschädigte Abo-Datei ---
    'speichern.titel': 'Non enregistré',
    'speichern.fehler': 'La modification n’a pas pu être enregistrée. Vos données existantes sont inchangées. Vérifiez qu’il reste de l’espace libre sur votre appareil, puis réessayez.',
    'speichern.fehlerFormular': 'Non enregistré. Vos saisies sont toujours là : veuillez réessayer.',
    'speicher.wiederhergestelltTitel': 'Abonnements restaurés',
    'speicher.wiederhergestelltText': 'Le fichier des abonnements était endommagé. Restauré à partir de la copie automatique : {anzahl}. Veuillez vérifier que tout est correct.',
    'speicher.teilweiseTitel': 'Fichier des abonnements endommagé',
    'speicher.teilweiseText': 'Une partie du fichier des abonnements était endommagée. Encore lisible : {anzahl}. Veuillez vérifier votre liste. Le fichier endommagé a été conservé. Si vous avez une sauvegarde, utilisez « Restaurer une sauvegarde ». Aide : kontakt@appvektor.com',
    'speicher.verlorenTitel': 'Fichier des abonnements endommagé',
    'speicher.verlorenText': 'Le fichier des abonnements est endommagé et aucune copie automatique n’est utilisable. Le fichier endommagé a été conservé. Si vous avez une sauvegarde, utilisez « Restaurer une sauvegarde ». Aide : kontakt@appvektor.com',
    'speicher.gesperrtTitel': 'Abonnements illisibles pour le moment',
    'speicher.gesperrtText': 'Votre fichier des abonnements ne peut pas être lu ou réparé de façon sûre pour le moment. Rien n’a été supprimé. Pour ne rien perdre, l’enregistrement est bloqué. Vérifiez qu’il reste de l’espace libre, fermez complètement l’application et rouvrez-la. Aide : kontakt@appvektor.com',

    'daten.titel': 'Sauvegarder vos données',
    'daten.text': 'Vos abonnements sont enregistrés uniquement sur cet appareil. Sauvegardez-les de temps en temps, le plus simple étant de vous les envoyer par e-mail.',
    'daten.erstellen': 'Créer une sauvegarde',
    'daten.wiederherstellen': 'Restaurer une sauvegarde',
    'daten.pdf': 'Vue d’ensemble en PDF',
    'daten.pdfText': 'Une liste de tous vos abonnements, uniquement à lire, imprimer ou partager. Ce n’est pas une sauvegarde : rien ne peut être restauré à partir du PDF. Pour pouvoir restaurer vos données, utilisez « Créer une sauvegarde ».',
    'daten.erstellt': 'Sauvegarde créée : {pfad}',
    'daten.erstellenFehler': 'La sauvegarde a échoué. Veuillez réessayer.',
    'daten.zuGross': 'Ce fichier est trop volumineux pour être une sauvegarde Abo-Warner. Vos abonnements actuels restent inchangés.',
    'daten.nichtLesbar': 'Le fichier n’a pas pu être lu. Vos abonnements actuels restent inchangés.',
    'daten.ersetzenTitel': 'Remplacer les abonnements actuels ?',
    'daten.wiederherstellenTitel': 'Restaurer la sauvegarde ?',
    'daten.enthaelt': 'La sauvegarde contient {anzahl}. ',
    'daten.werdenErsetzt': 'Vos {anzahl} actuels seront remplacés.',
    'daten.werdenErsetzt.eins': 'Votre abonnement actuel sera remplacé.',
    'daten.keineVorhanden': 'Aucun abonnement n’est enregistré pour le moment.',
    'daten.nichtsZuSichern': 'Rien à sauvegarder pour l’instant. Ajoutez d’abord une entrée.',
    'daten.nichtsFuerPdf': 'Rien à mettre dans la vue d’ensemble pour l’instant. Ajoutez d’abord une entrée.',
    'daten.ersetzen': 'Remplacer',
    'daten.wiederherstellenKnopf': 'Restaurer',
    'daten.abgebrochen': 'Restauration annulée. Rien n’a été modifié.',
    'daten.brauchtPro': 'Sauvegarde non restaurée : il faut Pro pour autant d’entrées. Rien n’a été modifié, le fichier non plus.',
    'daten.wiederherstellenFehler': 'La restauration a échoué. Veuillez réessayer.',
    'daten.wiederhergestellt': 'Sauvegarde restaurée : {anzahl}.',
    'daten.pdfErstellt': 'PDF créé : {pfad}',
    'daten.pdfFehler': 'Le PDF n’a pas pu être créé. Veuillez réessayer.',
    // Per E-Mail sichern, letzte Sicherung, Erinnerung (ab 2.2.0)
    'daten.perMail': 'Sauvegarder par e-mail',
    'daten.mailHinweis': 'Par e-mail : le fichier contient les données de vos contrats et se trouve ensuite dans votre boîte mail. L’application n’envoie rien elle-même.',
    'daten.letzteHeute': 'Dernière sauvegarde : aujourd’hui',
    'daten.letzteGestern': 'Dernière sauvegarde : hier',
    'daten.letzteTage': 'Dernière sauvegarde : il y a {anzahl} jours',
    'daten.letzteNie': 'Aucune sauvegarde connue sur cet appareil.',
    'daten.wegMail': '(par e-mail)',
    'daten.wegDatei': '(en fichier)',
    'daten.mailUebergeben': 'Sauvegarde transmise à votre messagerie. Dans le dossier « Envoyés », vous verrez si l’e-mail est parti.',
    'daten.mailEntwurf': 'L’e-mail a été enregistré comme brouillon dans votre messagerie. La sauvegarde ne sera dans votre boîte mail qu’une fois l’e-mail envoyé.',
    'daten.mailFehler': 'La sauvegarde par e-mail n’a pas fonctionné. Réessayez ou utilisez « Créer une sauvegarde ».',
    'daten.keinMailTitel': 'Aucune messagerie trouvée',
    'daten.keinMailText': 'Aucune application de messagerie capable de recevoir la sauvegarde en pièce jointe n’est configurée sur ce téléphone. Vous pouvez transmettre le fichier via le menu de partage, p. ex. à une autre messagerie ou à votre cloud.',
    'daten.teilenMenue': 'Ouvrir le menu de partage',
    // Eigene Mail-Auswahl und Rückfrage (Android, ab 2.2.0 vc10)
    'mailwahl.titel': 'Avec quelle messagerie sauvegarder ?',
    'mailwahl.text': 'La sauvegarde est jointe à un nouvel e-mail. C’est vous qui l’envoyez.',
    'mailwahl.keine': 'Aucune application de messagerie n’est installée sur ce téléphone. Avec « Autre application », vous pouvez quand même enregistrer ou envoyer la sauvegarde.',
    'mailwahl.andere': 'Autre application',
    'mailwahl.nichtOeffenbar': 'Impossible d’ouvrir « {name} ». Veuillez choisir une autre application.',
    'frage.mailTitel': 'Avez-vous envoyé l’e-mail ?',
    'frage.mailText': 'Seul un e-mail envoyé compte comme sauvegarde.',
    'frage.dateiTitel': 'Avez-vous enregistré ou envoyé la sauvegarde ?',
    'frage.dateiText': 'C’est seulement dans ce cas qu’elle compte comme sauvegarde.',
    'frage.ja': 'Oui',
    'frage.nein': 'Non',
    'daten.mailVermerkt': 'Sauvegarde par e-mail enregistrée.',
    'daten.dateiVermerkt': 'Sauvegarde enregistrée.',
    'daten.nichtVermerkt': 'Pas enregistrée comme sauvegarde. Vous pouvez réessayer à tout moment.',
    'mail.betreff': 'Abo-Warner Pro : sauvegarde du {datum}',
    'mail.auswahl': 'Choisir une messagerie',
    'mail.text': 'Vous trouverez en pièce jointe votre sauvegarde d’Abo-Warner Pro ({anzahl}, état au {datum}).\n\nPour la restaurer, p. ex. sur un nouveau téléphone :\n1. Téléchargez le fichier joint à cet e-mail et enregistrez-le sur le téléphone (p. ex. dans « Fichiers » ou « Téléchargements »).\n2. Ouvrez Abo-Warner Pro et, tout en bas, sous « Sauvegarder vos données », touchez « Restaurer une sauvegarde ».\n3. Choisissez le fichier enregistré.\n\nAttention : la restauration remplace les abonnements du téléphone par ceux de la sauvegarde.\n\nLe fichier contient les données de vos contrats. Conservez bien cet e-mail et ne le transférez pas.',
    'erinnerung.altTitel': 'Votre dernière sauvegarde remonte à {anzahl} jours',
    'erinnerung.altText': 'Vous avez modifié quelque chose depuis. Sauvegardez vos abonnements pour ne rien perdre en cas de perte ou de changement de téléphone.',
    'erinnerung.nieTitel': 'Aucune sauvegarde connue',
    'erinnerung.nieText': 'L’application ne sait pas si vous avez déjà sauvegardé vos abonnements. Sauvegardez-les pour ne rien perdre en cas de perte ou de changement de téléphone.',
    'erinnerung.spaeter': 'Plus tard',

    'pro.freischalten': 'Débloquer sans limite',
    'pro.wiederherstellen': 'Restaurer les achats',
    'pro.statusKostenlos': 'Version gratuite : {anzahl} sur {grenze} entrées utilisées (abonnements et contrats).',
    'pro.statusUeberGrenze': 'Version gratuite : {anzahl} entrées enregistrées. Pour en ajouter d’autres, passez à Pro.',
    'pro.statusPro': 'Pro débloqué : abonnements et contrats illimités.',
    'pro.titel': 'Abonnements illimités avec Pro',
    'pro.text': 'La version gratuite vous permet d’ajouter jusqu’à {grenze} abonnements ou contrats, avec toutes les fonctions. Avec Pro, ajoutez-en autant que vous le souhaitez.',
    'pro.textSicherungAndroid': 'Cette sauvegarde contient {anzahl}. La version gratuite permet d’en restaurer jusqu’à {grenze}, Pro permet de tout restaurer. Le fichier de sauvegarde reste inchangé, conservez-le. Vous aviez acheté l’application avant le passage au nouveau modèle ? Écrivez-nous avec votre preuve d’achat à kontakt@appvektor.com.',
    'pro.textSicherungIos': 'Cette sauvegarde contient {anzahl}. La version gratuite permet d’en restaurer jusqu’à {grenze}, Pro permet de tout restaurer. Le fichier de sauvegarde reste inchangé, conservez-le.',
    'pro.schonGekauftIos': 'Vous aviez acheté l’application avant le passage au nouveau modèle ? Touchez « Restaurer les achats ». Si cela ne suffit pas, écrivez-nous avec le numéro de commande Apple à kontakt@appvektor.com.',
    'pro.zusatz': 'Achat unique, pas d’abonnement. Comme avant, vos données restent uniquement sur votre appareil.',
    'pro.kaufen': 'Débloquer sans limite – {preis}',
    'pro.kaufenOhnePreis': 'Débloquer sans limite',
    'pro.preisLaedt': 'Chargement du prix…',
    'pro.preisFehler': 'Le prix ne peut pas être chargé pour le moment. Une connexion Internet est nécessaire pour l’achat.',
    'pro.nichtJetzt': 'Pas maintenant',
    'pro.bitteWarten': 'Un instant…',
    'pro.erfolgTitel': 'Merci !',
    'pro.erfolgText': 'Pro est débloqué. Vous pouvez maintenant ajouter des abonnements et des contrats sans limite.',
    'pro.weiter': 'Continuer',
    'pro.ausstehend': 'Votre achat n’est pas encore finalisé. Dès que le paiement sera confirmé, Pro sera débloqué automatiquement.',
    'pro.ausstehendAndroid': 'Le paiement est encore en attente. Dès que Google Play l’aura confirmé, Pro sera débloqué automatiquement.',
    'pro.kaufUngeprueft': 'Google Play indique qu’un achat existe déjà, mais il n’a pas pu être vérifié pour le moment. Veuillez réessayer avec une connexion Internet via « Restaurer les achats ».',
    'pro.fehler': 'L’achat n’a pas abouti. Veuillez réessayer plus tard.',
    'pro.wiederhergestellt': 'Pro a été restauré. Vous pouvez maintenant ajouter des abonnements et des contrats sans limite.',
    'pro.nichtGefundenIos': 'Aucun achat Pro n’a été trouvé pour ce compte Apple. Êtes-vous connecté avec le même compte Apple que lors de l’achat ? Vous aviez acheté l’application avant le passage au nouveau modèle ? Écrivez-nous avec le numéro de commande Apple (il figure dans l’e-mail d’Apple concernant l’achat) à kontakt@appvektor.com, nous vous aiderons.',
    'pro.nichtGefundenAndroid': 'Aucun achat Pro n’a été trouvé pour ce compte Google. Êtes-vous connecté au Play Store avec le même compte que lors de l’achat ? Vous aviez acheté l’application avant le passage au nouveau modèle ? Écrivez-nous avec votre preuve d’achat à kontakt@appvektor.com, nous vous aiderons.',
    'pro.nichtErreichbarIos': 'Impossible de se connecter à l’App Store. Veuillez réessayer avec une connexion Internet.',
    'pro.nichtErreichbarAndroid': 'Impossible de se connecter à Google Play. Veuillez réessayer avec une connexion Internet.',
    'pro.dankTitel': 'Merci !',
    'pro.dankText': 'Vous avez obtenu Abo-Warner Pro avant le passage au nouveau modèle. Pour vous, les abonnements et contrats restent illimités, sans achat supplémentaire.',
    'anzahl.abos': '{anzahl} abonnements',
    'anzahl.abos.eins': '1 abonnement',

    // --- Vérification du fichier de sauvegarde (sicherung.js) ---
    'sicherung.nichtsGeaendert': 'Vos abonnements actuels restent inchangés.',
    'sicherung.leer': 'Le fichier est vide.',
    'sicherung.zuGross': 'Ce fichier est trop volumineux pour être une sauvegarde Abo-Warner.',
    'sicherung.istPdf': 'Ceci est un PDF. Rien ne peut en être restauré. Choisissez le fichier créé avec « Créer une sauvegarde » (extension .json).',
    'sicherung.unlesbar': 'Ce fichier n’est pas une sauvegarde Abo-Warner (contenu illisible).',
    'sicherung.fremd': 'Ce fichier n’est pas une sauvegarde Abo-Warner.',
    'sicherung.keineAbos': 'La sauvegarde ne contient aucun abonnement.',
    'sicherung.beschaedigt': 'La sauvegarde est endommagée : {ungueltig} entrées sur {gesamt} sont incomplètes.',
    'sicherung.beschaedigt.eins': 'La sauvegarde est endommagée : {ungueltig} entrée sur {gesamt} est incomplète.',
    'sicherung.doppelt': 'La sauvegarde est endommagée (entrées en double).',

    // --- Titres du menu Partager et noms de fichier ---
    'teilen.export': 'Sauvegarde Abo-Warner',
    'teilen.schreiben': 'Lettre de résiliation',
    'teilen.pdf': 'Vue d’ensemble des abonnements',
    'datei.schreiben': 'Resiliation',
    'datei.pdf': 'Abonnements-vue-ensemble',

    // --- Lettre de résiliation : fenêtre ---
    'brief.titel': 'Lettre de résiliation – {name}',
    'brief.probeHinweis': 'Votre période d’essai se termine le <strong>{datum}</strong>. Résiliez avant, sinon l’abonnement devient payant.',
    'brief.jederzeitHinweis': 'Cet abonnement est résiliable à tout moment. Résiliez avant le prochain paiement du <strong>{datum}</strong> pour ne plus être débité.',
    'brief.fristHinweis': 'Pour que la résiliation prenne effet à temps, le prestataire doit la recevoir au plus tard le <strong>{datum}</strong>.',
    'brief.absender': 'Vos coordonnées d’expéditeur :',
    'brief.absenderKurz': '{name}, {ort} (modifier)',
    'brief.bitteAusfuellen': 'à compléter',
    'brief.feldName': 'Nom',
    'brief.feldNamePlatzhalter': 'Marie Dupont',
    'brief.feldStrasse': 'Rue et numéro',
    'brief.feldStrassePlatzhalter': '1 rue Exemple',
    'brief.feldPlzOrt': 'Code postal et ville',
    'brief.feldPlzOrtPlatzhalter': '12345 Ville Exemple',
    'brief.feldEmail': 'E-mail',
    'brief.feldEmailHinweis': '(facultatif, pour la confirmation)',
    'brief.optional': 'facultatif',
    'brief.merkHinweis': 'Enregistré sur cet appareil et rempli automatiquement la prochaine fois.',
    'brief.merkFehler': 'N’a pas pu être enregistré sur cet appareil. Il faudra le saisir à nouveau la prochaine fois.',
    'brief.tipp': 'Astuce : sous « Modifier », vous pouvez ajouter à l’abonnement {liste}. Ces informations apparaîtront alors automatiquement dans la lettre.',
    'brief.tipp.eins': 'Astuce : sous « Modifier », vous pouvez ajouter à l’abonnement {liste}. Cette information apparaîtra alors automatiquement dans la lettre.',
    'brief.eigeneAnschrift': 'Attention : votre propre adresse est enregistrée comme prestataire. Elle a été omise dans la lettre. Veuillez saisir l’adresse du prestataire dans l’abonnement, sous « Modifier ».',
    'brief.tippAnschrift': 'l’adresse du prestataire',
    'brief.tippVertragsnummer': 'le numéro de contrat',
    'brief.tippKundennummer': 'le numéro de client',
    'brief.einschreiben': 'En recommandé',
    'brief.einschreibenHinweis': '(ajoute la mention à la lettre)',
    'brief.schreiben': 'Votre lettre',
    'brief.schreibenHinweis': '(vous pouvez encore l’adapter ici)',
    'brief.kopieren': 'Copier dans le presse-papiers',
    'brief.teilen': 'Partager en PDF',
    'brief.markieren': 'Marquer l’abonnement comme résilié',
    'brief.kopiert': 'Copié dans le presse-papiers.',
    'brief.kopierenFehler': 'La copie a échoué. Sélectionnez le texte et copiez-le manuellement.',
    'brief.gespeichert': 'Enregistré sous : {pfad}',
    'brief.speichernFehler': 'L’enregistrement a échoué. Veuillez réessayer.',

    // --- Lettre de résiliation : texte (neutre, sans référence au droit allemand) ---
    'brief.platzhalterName': '[Votre nom]',
    'brief.platzhalterStrasse': '[Rue et numéro]',
    'brief.platzhalterPlzOrt': '[Code postal et ville]',

    // --- Avis au démarrage et notifications ---
    'hinweis.titel': 'Délai de résiliation bientôt écoulé',
    'hinweis.zeile': 'résilier jusqu’au {datum}',
    'hinweis.zeileProbe': 'essai jusqu’au {datum}',
    'mitteilung.fristTitel': 'Délai de résiliation',
    'mitteilung.fristText': '{name} : résiliation possible seulement jusqu’au {datum}.',
    'mitteilung.endeTitel': 'Fin du contrat',
    'mitteilung.endeText': '{name} prend fin aujourd’hui.',
    'mitteilung.probeTitel': 'Fin de l’essai bientôt',
    'mitteilung.probeText': '{name} : l’essai se termine le {datum} – résiliez maintenant, sinon l’abonnement devient payant.',

    // --- Vue d'ensemble PDF ---
    'pdf.titel': 'Vue d’ensemble des abonnements',
    'pdf.untertitel': 'Abo-Warner Pro · créé le {datum} · {anzahl}',
    'pdf.spalteAbo': 'Abonnement',
    'pdf.spalteKosten': 'Coût',
    'pdf.spalteTurnus': 'Fréquence',
    'pdf.spalteZahlung': 'Prochain paiement',
    'pdf.spalteKuendigung': 'Résilier jusqu’au',
    'pdf.spalteStatus': 'Statut',
    'pdf.jederzeit': 'à tout moment',
    'pdf.laeuft': 'actif',
    'pdf.probe': 'Essai jusqu’au {datum}',
    'pdf.gekuendigtZum': 'résilié, fin le {datum}',
    'pdf.beendet': 'terminé ({datum})',
    'pdf.gekuendigt': 'résilié',
    'pdf.leer': 'Aucun abonnement enregistré.',
    'pdf.summe': 'Total des abonnements actifs ({anzahl}) :',
    'pdf.proMonat': 'par mois : {betrag}',
    'pdf.proJahr': 'par an : {betrag}',
    'pdf.hinweis': 'Les abonnements résiliés sont comptés jusqu’à la fin du contrat.',
    'pdf.fremdwaehrung': ' Les autres devises sont converties en {waehrung} à un taux de référence (env.).',
    'pdf.seite': 'Page {seite} sur {anzahl}',
    'pdf.fusszeile': 'Créé avec Abo-Warner Pro – toutes les informations sans garantie, d’après vos propres saisies.',

    // --- Langue ---
    'sprache.titel': 'Langue et devise',
    'sprache.auto': 'Automatique (langue de l’appareil)',
    'sprache.uebernehmen': 'Appliquer',
    'waehrung.titel': 'Devise principale',
    'waehrung.hinweis': 'Pour les totaux. Les abonnements dans d’autres devises sont convertis à un taux de référence fixe (novembre 2026, « env. »). Vos abonnements eux-mêmes ne changent pas.',
    'waehrung.auto': 'Automatique ({code})',

    // --- Pied de page, mentions légales, contact ---
    'fuss.datenschutz': 'Confidentialité',
    'fuss.impressum': 'Mentions légales',
    'fuss.kontakt': 'Contact',
    // Ab 2.2.0 (Auftrag 2): Bestätigung da?, Ersparnis, Kündigung zurücknehmen, Weiterempfehlen
    'karte.bestaetigt': 'Confirmation reçue',
    'zuruecknehmen.knopf': 'Revenir sur la résiliation',
    'zuruecknehmen.titel': 'Revenir sur la résiliation ?',
    'zuruecknehmen.text': '« {name} » sera de nouveau considéré comme en cours. La date de fin et la coche « Confirmation reçue » sont supprimées, et l’économie n’est plus comptée.',
    'zuruecknehmen.ja': 'Revenir sur la résiliation',
    'zuruecknehmen.nein': 'Garder la résiliation',
    'gekuendigt.gespeichertTitel': 'Enregistré comme résilié',
    'gekuendigt.sparst': 'Vous économisez {betrag} par an.',
    'gekuendigt.sparstAb': 'À partir de la fin du contrat, le {datum}, vous économiserez {betrag} par an.',
    'gekuendigt.nachfrage': 'Dans {anzahl} jours, l’application vous demandera si la confirmation de résiliation est arrivée.',
    'ersparnis.summe': 'Grâce à vos {anzahl} résiliations, vous économisez {betrag} par an.',
    'ersparnis.summe.eins': 'Grâce à votre résiliation, vous économisez {betrag} par an.',
    'ersparnis.summeLaufend': 'Grâce à vos {anzahl} résiliations, vous paierez {betrag} de moins par an dès que tous les contrats résiliés auront pris fin.',
    'ersparnis.summeLaufend.eins': 'Grâce à votre résiliation, vous paierez {betrag} de moins par an dès la fin du contrat.',
    'nachfrage.titel': 'Avez-vous reçu la confirmation de résiliation ?',
    'nachfrage.text': 'Vous avez marqué « {name} » comme résilié le {datum}. Le prestataire a-t-il confirmé la résiliation ?',
    'nachfrage.ja': 'Oui',
    'nachfrage.nein': 'Non',
    'nachfrage.spaeter': 'Plus tard',
    'nachfass.titel': 'Demande de confirmation – {name}',
    'nachfass.hinweis': 'Envoyez ce courrier au prestataire. L’application vous reposera la question dans 14 jours.',
    'datei.nachfass': 'Demande-confirmation-resiliation',
    'mitteilung.bestaetigungTitel': 'Confirmation de résiliation',
    'mitteilung.bestaetigungText': '{name} : avez-vous reçu la confirmation de votre résiliation ?',
    'empfehlen.knopf': 'Recommander l’application',
    'empfehlen.titel': 'Abo-Warner Pro',
    'empfehlen.text': 'Je garde un œil sur mes abonnements et contrats avec Abo-Warner Pro : délais de résiliation, coûts et lettres de résiliation prêtes à l’emploi. Tout reste sur le téléphone.',
    'bewerten.knopf': 'Évaluer l’application',
    'bewerten.fehlerTitel': 'Impossible d’ouvrir la boutique',
    'bewerten.fehlerText': 'La page d’Abo-Warner Pro dans la boutique d’applications ne peut pas s’ouvrir pour le moment. Vous pouvez aussi trouver l’application en la recherchant dans la boutique.',
    'fuss.von': 'Un produit d’AppVektor',
    'rechtlich.datenschutz': 'Politique de confidentialité',
    'rechtlich.impressum': 'Mentions légales',
    'rechtlich.kontakt': 'Contact',
    'kontakt.ueberschrift': 'Questions, remarques ou demandes relatives à la confidentialité',
    'kontakt.schreib': 'Écrivez-nous par e-mail :',
    'kontakt.kopieren': 'Copier l’adresse',
    'kontakt.kopiert': 'Adresse copiée.',
    'kontakt.kopierenFehler': 'Copie impossible. Sélectionnez l’adresse et copiez-la manuellement.',
    'kontakt.keinMailProgramm': 'Si aucune application de messagerie ne s’ouvre, copiez l’adresse et écrivez-nous depuis votre service de messagerie habituel.',
    'kontakt.telefon': 'Téléphone : +49 421 9899 1701',

    'datenschutz.inhalt': `
                <p class="rechtlich-sprachhinweis">En cas de doute, la version allemande fait foi.</p>

                <h3>1. Responsable du traitement</h3>
                <p>
                    AppVektor, propriétaire : Jens Hübeler<br>
                    c/o Flexdienst – #21882, Kurt-Schumacher-Str. 74<br>
                    67663 Kaiserslautern, Allemagne<br>
                    E-mail : kontakt@appvektor.com<br>
                    Téléphone : +49 421 9899 1701
                </p>

                <h3>2. Finalité du traitement et données traitées</h3>
                <p>Abo-Warner Pro traite uniquement les données que vous saisissez vous-même (nom de l’abonnement, coût, catégorie, dates de paiement et délais de préavis et, si vous les indiquez, numéro de contrat, numéro de client, adresse du prestataire et vos coordonnées d’expéditeur pour la lettre de résiliation). Ces données sont enregistrées uniquement en local dans l’espace privé de l’application sur votre appareil : vos abonnements dans un fichier, vos coordonnées d’expéditeur dans le stockage local de l’application. L’application y conserve aussi automatiquement une copie de sécurité de ce fichier afin de restaurer vos abonnements si le fichier est endommagé. L’application ne transmet ces données ni à l’éditeur ni à des tiers.</p>
                <p><strong>Lire depuis une photo (facultatif) :</strong> ce n’est que lorsque vous touchez « Lire depuis une photo » puis « Prendre une photo » ou « Choisir une image » que l’application ouvre l’appareil photo ou le sélecteur d’images de votre appareil ; ce n’est qu’à ce moment que votre appareil peut vous demander l’autorisation. L’image est analysée exclusivement sur votre appareil (iPhone : reconnaissance de texte « Vision » d’Apple, intégrée au système d’exploitation<span data-nur="android"> ; Android : reconnaissance de texte Tesseract incluse dans l’application</span>). Elle n’est ni enregistrée ni transmise ; les fichiers temporaires sont supprimés après la lecture. Les informations reconnues sont seulement proposées dans le formulaire et ne sont enregistrées que lorsque vous touchez vous-même « Enregistrer l’abonnement ». Rien n’est transmis à l’éditeur ni à des tiers.</p>
                <p><strong>Achat intégré (facultatif) :</strong> si vous achetez Pro, l’achat est traité par Apple (App Store)<span data-nur="android"> ou Google (Google Play)</span> ; leurs politiques de confidentialité s’appliquent. Pour cela, l’application demande sur votre appareil à l’App Store<span data-nur="android"> ou à Google Play</span> si un achat existe.<span data-nur="ios"> Sur iPhone, elle vérifie avec le reçu d’Apple quelle version vous avez téléchargée en premier et, à la première ouverture, s’il y a déjà des entrées d’une version antérieure.</span><span data-nur="android"> Sur Android, elle vérifie depuis quand l’application est installée et si une version antérieure se trouvait déjà sur l’appareil.</span> Seul l’état de Pro est enregistré sur votre appareil : si Pro est débloqué, pour quelle raison (achat ou version antérieure), si le message de remerciement unique a déjà été affiché, quand cet état a été créé et un numéro d’ordre.<span data-nur="ios"> Sur iPhone, en plus : si Apple a confirmé la version antérieure, si l’état provient de la version 2.1.0 et si l’application ou l’achat proviennent de l’environnement de test d’Apple.</span><span data-nur="android"> Sur Android, en plus : si la recherche d’une version antérieure est terminée, si Google Play a déjà répondu, combien de fois de suite Google Play n’a pas trouvé un achat enregistré, quand cela a été compté pour la dernière fois (mesuré d’après la durée de fonctionnement et les redémarrages de l’appareil, et non d’après la date et l’heure) et à quelle installation cet état appartient (date d’installation). Pour cette recherche, l’application note une seule fois sur Android ce qu’elle a trouvé à sa première ouverture à partir de la version 2.2.1 : la date d’installation et de la dernière mise à jour, si l’application avait déjà été ouverte et s’il y avait déjà des entrées d’une version antérieure.</span> L’application ne transmet aucune donnée à l’éditeur ; d’Apple<span data-nur="android"> ou de Google</span>, l’éditeur reçoit uniquement les informations d’achat qui y sont communiquées aux éditeurs d’applications.<span data-nur="android"> Sur Android, l’interface d’achat de Google contient un service de journalisation de Google ; l’application n’a pas l’autorisation d’accès à Internet, ce service ne peut donc rien envoyer depuis l’application.</span></p>

                <p><strong>Sauvegardes (facultatif) :</strong> si vous touchez « Créer une sauvegarde » ou « Sauvegarder par e-mail », l’application crée sur votre appareil un fichier contenant toutes vos entrées, y compris le numéro de contrat, le numéro de client et l’adresse du prestataire. Avec « Sauvegarder par e-mail », l’application transmet ce fichier en pièce jointe à l’application de messagerie de votre appareil ou, à défaut, au menu de partage.<span data-nur="android"> Sur Android, l’application affiche pour cela les applications de messagerie de votre appareil avec leur nom et leur icône pour que vous choisissiez. Elle ne lit ces informations que pour ce choix et ne les enregistre pas.</span> L’application n’envoie rien elle-même. Vous décidez dans votre messagerie si l’e-mail est envoyé et à qui. Si vous l’envoyez, votre fournisseur de messagerie le transmet et il se trouve ensuite dans votre boîte mail (p. ex. dans le dossier « Envoyés ») jusqu’à ce que vous le supprimiez ; la politique de confidentialité de votre fournisseur de messagerie s’applique. AppVektor ne reçoit pas le fichier. Pour pouvoir vous rappeler de sauvegarder, l’application enregistre dans son stockage local uniquement quand et comment la dernière sauvegarde a été faite, quand une modification a eu lieu pour la dernière fois, depuis quand des entrées existent et si vous avez choisi « Plus tard ».<span data-nur="android"> Sur Android, après l’ouverture d’une application de messagerie ou d’une autre application, l’application vous demande si vous avez envoyé ou enregistré la sauvegarde. Jusqu’à votre réponse, elle ne retient pour cela que le moyen utilisé et le moment.</span></p>

                <p><strong>Résiliations, confirmation et économies :</strong> lorsque vous marquez une entrée comme résiliée, l’application enregistre aussi avec elle le jour où vous l’avez fait, si la confirmation de résiliation est arrivée et quand elle vous reposera la question. Si vous supprimez une entrée résiliée, elle ne conserve dans le stockage local de l’application que le montant, la devise, la fréquence, la date de fin et un numéro interne de cette résiliation (sans le nom), afin que l’économie reste comptée. Ces informations figurent aussi dans le fichier de sauvegarde. Elles ne sont pas transmises.</p>
                <p><strong>Demande d’évaluation (iPhone uniquement) :</strong> de temps en temps, l’application demande, via l’interface d’Apple, si Apple doit afficher la fenêtre d’évaluation de l’App Store. C’est Apple qui décide si elle apparaît. Si vous évaluez l’application, Apple traite l’évaluation selon sa politique de confidentialité ; l’application ne sait pas si ni comment vous l’avez évaluée. Le stockage local de l’application n’enregistre que la date de la dernière demande.</p>
                <p><strong>Recommander l’application (facultatif) :</strong> le bouton « Recommander l’application » ouvre le menu de partage de votre appareil avec un court texte et l’adresse abo-warner-pro.com. Vous décidez si vous l’envoyez et à qui ; l’application ne le sait pas et ne transmet rien elle-même. Le bouton « Évaluer l’application » ouvre seulement la page de l’application dans l’App Store<span data-nur="android"> ou sur Google Play</span> ; ce que vous y faites est traité par Apple<span data-nur="android"> ou Google</span> selon leurs propres règles de confidentialité, et l’application n’en sait rien.</p>

                <h3>3. Journaux de serveur, hébergement et services externes</h3>
                <p>AppVektor n’exploite aucun serveur recevant des données de l’application ; AppVektor ne dispose donc d’aucun journal de serveur concernant votre utilisation de l’application. Les polices utilisées par l’application sont enregistrées localement dans l’application ; l’application ne charge aucun contenu depuis des serveurs externes. Aucun service d’analyse, de suivi ou de publicité n’est intégré. Si vous obtenez l’application via une boutique d’applications (p. ex. Apple App Store<span data-nur="android"> ou Google Play</span>), son exploitant traite les données qui en résultent sous sa propre responsabilité.</p>
                <p>Tout en bas de l’application, vous trouverez un lien vers appvektor.com. Si vous le touchez, le site s’ouvre dans le navigateur de votre appareil ; la politique de confidentialité du site s’y applique. L’application elle-même ne transmet aucune donnée à cette occasion.</p>

                <p><strong>Sauvegarde de l’appareil :</strong> si vous avez activé la sauvegarde de l’appareil par Apple (sauvegarde iCloud)<span data-nur="android"> ou Google (sauvegarde Android)</span>, votre appareil peut aussi sauvegarder des données de l’application. Cela est effectué par le système d’exploitation dans votre propre compte ; AppVektor n’y a pas accès. Vous pouvez désactiver cette sauvegarde dans les réglages de votre appareil.</p>

                <h3>4. Aucune analyse et aucun suivi</h3>
                <p>Abo-Warner Pro n’utilise ni cookies, ni logiciel d’analyse, ni suivi des utilisateurs.</p>

                <h3>5. Durée de conservation</h3>
                <p>Vos données restent enregistrées localement jusqu’à ce que vous les supprimiez ou les modifiiez dans l’application, ou jusqu’à la désinstallation de l’application. La copie de sécurité automatique est mise à jour à chaque modification. Si vous restaurez une sauvegarde, l’application conserve sur l’appareil la liste précédente des abonnements jusqu’à la restauration suivante. Si le fichier des abonnements était endommagé, le fichier endommagé est conservé sur l’appareil jusqu’à la désinstallation de l’application. Les données d’une sauvegarde de l’appareil sont soumises aux règles d’Apple<span data-nur="android"> ou de Google</span>. Une sauvegarde envoyée par e-mail reste dans votre boîte mail jusqu’à ce que vous l’y supprimiez ; la désinstallation de l’application ne la supprime pas. Les économies mémorisées des résiliations supprimées restent dans le stockage local de l’application jusqu’à sa désinstallation.</p>

                <h3>6. Vos droits</h3>
                <p>L’application enregistrant toutes les données exclusivement sur votre appareil, vous pouvez exercer à tout moment vos droits d’accès, de rectification et d’effacement (art. 15, 16 et 17 RGPD) directement via les fonctions « Modifier », « Supprimer » et « Créer une sauvegarde » (sous « Sauvegarder vos données ») de l’application. Pour toute autre demande, veuillez utiliser l’adresse de contact indiquée dans les mentions légales. Vous avez également le droit d’introduire une réclamation auprès d’une autorité de contrôle de la protection des données (art. 77 RGPD).</p>

                <h3>7. Contact pour les questions de confidentialité</h3>
                <p>Pour toute demande relative à la confidentialité ou pour exercer vos droits, vous pouvez nous joindre à kontakt@appvektor.com ou par téléphone au +49 421 9899 1701.</p>
            `,

    'impressum.inhalt': `
                <p class="rechtlich-sprachhinweis">En cas de doute, la version allemande fait foi.</p>

                <h3>Informations conformément au § 5 DDG (loi allemande sur les services numériques)</h3>
                <p>
                    AppVektor<br>
                    Propriétaire : Jens Hübeler<br>
                    c/o Flexdienst – #21882<br>
                    Kurt-Schumacher-Str. 74<br>
                    67663 Kaiserslautern<br>
                    Allemagne
                </p>

                <h3>Contact</h3>
                <p>
                    E-mail : kontakt@appvektor.com<br>
                    Téléphone : +49 421 9899 1701
                </p>

                <h3>Responsable du contenu conformément au § 18, al. 2 MStV (traité d’État allemand sur les médias)</h3>
                <p>Jens Hübeler, c/o Flexdienst – #21882, Kurt-Schumacher-Str. 74, 67663 Kaiserslautern, Allemagne</p>
            `,

    'hilfe.titel': 'Aide',
    'hilfe.inhalt': `
                <p class="hilfe-einleitung">Touchez une question pour afficher la réponse.</p>

                <details class="hilfe-frage">
                    <summary>J’ai un nouveau téléphone. Que faire ?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Sur l’ancien téléphone : tout en bas, sous « Sauvegarder vos données », touchez « Sauvegarder par e-mail » et envoyez-vous l’e-mail. Si vous n’avez plus l’ancien téléphone, consultez « Mes données ont disparu. Que faire ? ».</li>
                            <li>Sur le nouveau téléphone : installez Abo-Warner Pro, ouvrez l’e-mail et enregistrez le fichier joint.</li>
                            <li>Si vous avez Pro, touchez d’abord « Restaurer les achats », tout en bas de l’application. Plus d’infos sous « Gratuit ou Pro ? ».</li>
                            <li>Touchez ensuite « Restaurer une sauvegarde » et choisissez le fichier. S’il contient plus d’entrées que la version gratuite n’en permet, il faut Pro pour cela.</li>
                        </ol>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Mes données ont disparu. Que faire ?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Cherchez dans votre messagerie un e-mail avec « Abo-Warner Pro : sauvegarde » dans l’objet. Ou cherchez dans vos fichiers un fichier qui commence par « abo-warner-export ».</li>
                            <li>Enregistrez le fichier sur le téléphone. Puis, dans l’application, touchez tout en bas « Restaurer une sauvegarde » et choisissez le fichier.</li>
                        </ol>
                        <p>Aucune sauvegarde trouvée ? Alors, malheureusement, personne ne peut récupérer vos abonnements, pas même nous : ils étaient uniquement sur votre téléphone.</p>
                        <p>Si vous avez configuré le téléphone à partir d’une sauvegarde de l’appareil (iCloud<span data-nur="android"> ou Google</span>), ils sont peut-être déjà revenus.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Comment sauvegarder mes données ?</summary>
                    <div class="hilfe-antwort">
                        <p>Vos abonnements sont uniquement sur ce téléphone : si vous supprimez l’application ou perdez votre téléphone, ils sont perdus. Tout en bas, sous « Sauvegarder vos données », vous trouverez :</p>
                        <ul>
                            <li><strong>Sauvegarder par e-mail :</strong> transmet la sauvegarde en pièce jointe à votre messagerie pour que vous vous l’envoyiez. Le fichier contient les données de vos contrats et se trouve ensuite dans votre boîte mail.</li>
                            <li><strong>Créer une sauvegarde :</strong> enregistre tous les abonnements dans un fichier (extension .json), p. ex. dans votre cloud. <strong>Restaurer une sauvegarde</strong> le recharge, p. ex. sur un nouveau téléphone, et remplace les abonnements du téléphone.</li>
                            <li><strong>Vue d’ensemble en PDF :</strong> uniquement à lire, imprimer ou partager. Ce n’est pas une sauvegarde : rien ne peut être restauré à partir du PDF.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Que puis-je saisir ?</summary>
                    <div class="hilfe-antwort">
                        <p>Tout ce que vous payez régulièrement, pas seulement le streaming : loyer, électricité, forfait mobile, assurance ou salle de sport, par exemple. Paiement mensuel, trimestriel, semestriel ou annuel.</p>
                        <p>Les essais gratuits aussi : activez « Période d’essai » et choisissez la date de fin. La carte affiche alors « Essai jusqu’au … ».</p>
                        <p>Sous « Plus d’informations », vous pouvez saisir le numéro de contrat, le numéro de client et l’adresse du prestataire. Ils figureront automatiquement dans votre lettre de résiliation.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Comment ajouter quelque chose ?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Touchez « Nouvel abonnement » et saisissez le nom, le coût et la fréquence de paiement (à quelle fréquence vous payez). Choisissez ensuite la date du prochain paiement.</li>
                            <li>Saisissez le délai de préavis de votre contrat : un nombre et jours, semaines ou mois. Ou choisissez « Résiliable à tout moment ».</li>
                            <li>Touchez « Enregistrer l’abonnement ». Vous pouvez tout modifier plus tard avec « Modifier » sur la carte.</li>
                        </ol>
                        <p>C’est plus rapide avec « Lire depuis une photo » : photographiez une facture ou une confirmation de contrat, ou choisissez une capture d’écran. L’application lit l’image uniquement sur votre téléphone, ne l’enregistre pas et propose les informations reconnues pour que vous les vérifiiez.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Comment résilier ?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Touchez « Résilier » sur la carte.</li>
                            <li>L’application vous rédige une lettre de résiliation prête à l’emploi. Vous ne saisissez votre nom et votre adresse qu’une seule fois.</li>
                            <li>Copiez la lettre ou partagez-la en PDF et envoyez-la vous-même au prestataire, car l’application n’envoie rien elle-même. Idéalement avec une preuve, p. ex. un e-mail avec accusé de réception ou une lettre recommandée.</li>
                            <li>Touchez « Marquer l’abonnement comme résilié » et choisissez la fin du contrat. Jusque-là, l’abonnement reste dans la liste, car vous payez encore.</li>
                        </ol>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Quand l’application me prévient-elle ?</summary>
                    <div class="hilfe-antwort">
                        <ul>
                            <li><strong>Délai de résiliation :</strong> 7 jours avant sa fin, par une notification et à l’ouverture de l’application, et la carte devient alors rouge. Avec « Résiliable à tout moment », l’application ne vous rappelle aucun délai.</li>
                            <li><strong>Période d’essai :</strong> 3 jours avant la fin de l’essai, aussi avec « Résiliable à tout moment ». <strong>Abonnement résilié :</strong> le dernier jour : « … prend fin aujourd’hui. »</li>
                            <li><strong>Sauvegarde :</strong> à l’ouverture de l’application, si votre dernière sauvegarde remonte à 60 jours et que vous avez modifié quelque chose depuis. Si aucune sauvegarde n’est connue, au plus tôt 60 jours après votre première entrée.</li>
                        </ul>
                        <p>Les notifications n’apparaissent que si vous les autorisez. Après une résiliation, l’application vous demande au bout de 14 jours si la confirmation est arrivée (voir « Que se passe-t-il après la résiliation ? »).</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Gratuit ou Pro ?</summary>
                    <div class="hilfe-antwort">
                        <p>Jusqu’à {grenze} abonnements ou contrats sont gratuits, avec toutes les fonctions, et au-delà, il y a Pro, un achat unique, pas un abonnement. « Débloquer sans limite » et « Restaurer les achats » se trouvent tout en bas, sous « Sauvegarder vos données ».</p>
                        <ul>
                            <li><strong>Pro acheté dans l’application :</strong> touchez « Restaurer les achats » sur n’importe quel appareil, avec le même compte Apple<span data-nur="android"> ou Google</span> que lors de l’achat. Pro prend fin après remboursement<span data-nur="android"> ou, sur Android, usage durable d’un autre compte Google</span> : vos entrées restent<span data-nur="android">, et le bon compte rétablit aussitôt Pro</span>.</li>
                            <li><strong>Application obtenue avant le passage à ce modèle :</strong> Pro est automatique après une mise à jour, sur iPhone après réinstallation via « Restaurer les achats ». S’il manque encore, écrivez-nous avec votre preuve d’achat<span data-nur="ios"> (numéro de commande Apple)</span> à kontakt@appvektor.com, nous vous aiderons.</li>
                            <li data-nur="android"><strong>Android :</strong> avec la sauvegarde Google, Pro revient normalement sur le nouveau téléphone, sinon l’application ignore que vous l’aviez avant le passage au nouveau modèle. Sans Pro, écrivez à kontakt@appvektor.com avec votre preuve d’achat : le numéro de commande Google Play (il commence par « GPA. »).</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Que se passe-t-il après la résiliation ?</summary>
                    <div class="hilfe-antwort">
                        <ul>
                            <li><strong>Confirmation :</strong> 14 jours après « Marquer l’abonnement comme résilié », l’application vous demande à l’ouverture si la confirmation est arrivée, avec une notification si vous l’autorisez. « Oui » ajoute la coche « Confirmation reçue » sur la carte et « Plus tard » repose la question dans 7 jours.</li>
                            <li><strong>Pas de confirmation :</strong> touchez « Non » et l’application rédige un courrier prêt à l’emploi pour demander la confirmation et la date de fin du contrat. Elle repose la question dans 14 jours.</li>
                            <li><strong>Économies :</strong> sous les totaux, vous voyez combien vos résiliations vous font économiser par an (le coût annuel des abonnements résiliés). Si un contrat résilié court encore, vous voyez combien vous paierez en moins une fois tous les contrats terminés.</li>
                            <li><strong>Finalement pas résilié :</strong> touchez « Modifier », puis « Revenir sur la résiliation ». Vous pouvez cocher ou décocher « Confirmation reçue » sur la carte à tout moment.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Que signifie le délai de préavis ?</summary>
                    <div class="hilfe-antwort">
                        <p>Le délai de préavis indique combien de temps avant le prochain paiement votre résiliation doit parvenir au prestataire. Vous le trouverez dans votre contrat.</p>
                        <p>Saisissez-le tel qu’il y figure : tapez le nombre et choisissez à côté jours, semaines ou mois (pour « 3 mois », 3 et « Mois »). L’application calcule avec de vrais mois calendaires et affiche « Résilier jusqu’au … » sur chaque carte, puis la possibilité suivante.</p>
                        <p>Si l’abonnement est résiliable à tout moment (p. ex. de nombreux services de streaming), choisissez « Résiliable à tout moment » au lieu d’un nombre. La carte reste alors verte et l’application ne vous avertit plus qu’à la fin d’une période d’essai.</p>
                        <p>Si vous ne connaissez pas le délai, consultez votre contrat au lieu de choisir « Résiliable à tout moment ».</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Que signifient le rouge, le jaune et le vert ?</summary>
                    <div class="hilfe-antwort">
                        <ul class="hilfe-farben">
                            <li><span class="hilfe-punkt rot" aria-hidden="true"></span><strong>Rouge :</strong> 7 jours ou moins avant la date limite de résiliation, et au début de ces 7 jours, vous recevez une notification. Agissez maintenant si vous ne voulez plus de l’abonnement.</li>
                            <li><span class="hilfe-punkt gelb" aria-hidden="true"></span><strong>Jaune :</strong> 30 jours ou moins restants.</li>
                            <li><span class="hilfe-punkt gruen" aria-hidden="true"></span><strong>Vert :</strong> plus de 30 jours restants, ou résiliable à tout moment.</li>
                            <li><span class="hilfe-punkt grau" aria-hidden="true"></span><strong>Étiquette grise « Résilié, prend fin le … » :</strong> jusqu’à cette date, la carte reste à sa place habituelle, car vous payez encore. Ensuite, elle s’estompe et passe en fin de liste.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Dans quelle devise sont affichés les totaux ?</summary>
                    <div class="hilfe-antwort">
                        <p>Dans votre devise principale, que l’application propose selon vos abonnements et votre pays. Vous pouvez la modifier via le globe en haut à droite.</p>
                        <p>Les abonnements dans d’autres devises sont convertis à un taux de référence fixe, avec « env. » devant. L’application ne récupère aucun taux sur Internet.</p>
                    </div>
                </details>

                <p class="hilfe-schluss"><strong>D’autres questions ?</strong> Touchez « Contact » tout en bas et écrivez-nous.</p>
            `
};
