/**
 * es.js | Español (neutral, tuteo como en la versión alemana).
 * Las claves que falten se muestran automáticamente en alemán (ver t() en i18n.js).
 */

export default {
    // --- Cabecera, introducción, barra de herramientas ---
    'kopf.hilfe': 'Ayuda',
    'kopf.sprache': 'Idioma y moneda',
    'start.titel': 'Resumen de suscripciones',
    'start.subline': 'Todo bajo control',
    'start.untertitel': 'Ten todos tus contratos, costes y plazos de cancelación en un solo lugar.',
    'suche.platzhalter': 'Buscar…',
    'knopf.neuesAbo': 'Nueva suscripción',

    // --- Casillas de resumen ---
    'stat.aktiv': 'Suscripciones activas',
    'stat.monat': 'Coste / mes',
    'stat.jahr': 'Coste / año',
    'stat.fristen': 'Plazos urgentes',
    'summe.ca': 'aprox.',
    'summe.nichtEnthalten': 'No incluido: {liste} (sin tipo de cambio)',

    // --- Lista, filtros, tarjetas ---
    'filter.alle': 'Todas',
    'liste.leer': 'No se han encontrado suscripciones.',
    // Leere Liste beim ersten Start (ab 2.2.0); Beispiele durch Komma getrennt.
    'leer.titel': '¿Qué pagas con regularidad?',
    'leer.text': 'Apunta aquí todo lo que se cobra con regularidad, no solo suscripciones de streaming. Por ejemplo:',
    'leer.beispiele': 'Alquiler,Luz,Móvil,Seguro,Gimnasio,Streaming',
    'leer.privat': 'Sin acceso al banco, sin internet: todo se queda en tu móvil.',
    'leer.knopf': 'Añadir la primera entrada',
    'status.kritisch': 'Crítico',
    'status.warnung': 'Pronto',
    'status.sicher': 'Seguro',
    'status.gekuendigt': 'Cancelada',
    'karte.gekuendigtZum': 'Cancelada, termina el {datum}',
    'karte.moeglichBis': 'Cancelar hasta el {datum}',
    'karte.probeEndet': 'La prueba termina el {datum}',
    'karte.probeBadge': 'Prueba',
    'karte.keineZahlung': 'Sin más pagos',
    'karte.naechsteZahlung': 'Próximo pago: {datum}',
    'karte.tageBisZahlung': '{tage} días hasta el pago · plazo {frist}',
    'karte.tageBisZahlung.eins': '{tage} día hasta el pago · plazo {frist}',
    'karte.zahlungHeute': 'Pago hoy · plazo {frist}',
    'karte.laeuftHeuteAus': 'Termina hoy',
    'karte.jederzeit': 'Cancela cuando quieras',
    'karte.vorZahlung': 'antes del próximo pago del {datum}',
    'karte.heuteZahlung': 'pago hoy, el próximo el {datum}',
    'karte.fristPruefen': 'Revisar el plazo',
    'karte.laeuftNoch': 'Termina en {anzahl} días',
    'karte.laeuftNoch.eins': 'Termina en {anzahl} día',
    'knopf.bearbeiten': 'Editar',
    'knopf.kuendigen': 'Cancelar contrato',
    'knopf.loeschen': 'Eliminar',
    'knopf.speichern': 'Guardar',
    'knopf.abbrechen': 'Cancelar',
    'knopf.schliessen': 'Cerrar',
    'knopf.ok': 'OK',

    // --- Frecuencia y categorías (los valores guardados siguen en alemán) ---
    'turnus.Monatlich': 'Mensual',
    'turnus.Vierteljährlich': 'Trimestral',
    'turnus.Halbjährlich': 'Semestral',
    'turnus.Jährlich': 'Anual',
    'kategorie.Streaming': 'Streaming',
    'kategorie.Musik': 'Música',
    'kategorie.Software': 'Software',
    'kategorie.Sport': 'Deporte',
    'kategorie.Versicherung': 'Seguro',
    'kategorie.Energie': 'Energía',
    'kategorie.Telekommunikation': 'Telecomunicaciones',
    'kategorie.Wohnen': 'Vivienda',
    'kategorie.Sonstiges': 'Otros',

    // --- Campos del formulario (nueva suscripción + editar) ---
    'feld.name': 'Nombre de la suscripción',
    'feld.namePlatzhalter': 'p. ej. Plan de streaming',
    'feld.kosten': 'Coste',
    'feld.kostenPlatzhalter': '{betrag}',
    'feld.waehrung': 'Moneda',
    'feld.turnus': 'Frecuencia de pago',
    'feld.kategorie': 'Categoría',
    'feld.naechsteZahlung': 'Próximo pago',
    'feld.datumPlatzhalter': 'Elegir fecha',
    'feld.frist': 'Plazo de preaviso',
    'feld.probe': 'Periodo de prueba',
    'feld.probeEnde': 'La prueba termina el',
    'feld.fristEinheit': 'Unidad del plazo de preaviso',
    'einheit.tage': 'Días',
    'einheit.wochen': 'Semanas',
    'einheit.monate': 'Meses',
    'einheit.jederzeit': 'Cancela cuando quieras',
    'frist.tage': '{anzahl} días',
    'frist.tage.eins': '{anzahl} día',
    'frist.wochen': '{anzahl} semanas',
    'frist.wochen.eins': '{anzahl} semana',
    'frist.monate': '{anzahl} meses',
    'frist.monate.eins': '{anzahl} mes',
    'feld.vertragsnummer': 'N.º de contrato',
    'feld.kundennummer': 'N.º de cliente',
    'feld.vertragspartner': 'Proveedor (nombre y dirección)',
    'feld.vertragspartnerPlatzhalter': 'p. ej. Empresa Ejemplo S.L.\nAtención al cliente\nCalle Ejemplo 1\n12345 Ciudad Ejemplo',
    'feld.gekuendigtZum': 'Cancelada, el contrato termina el',
    'feld.fehler': 'Rellena todos los campos correctamente (incluida la fecha).',
    'feld.bitteWaehlen': 'Elige una',
    'fehlt.name': 'Introduce el nombre de la suscripción.',
    'fehlt.kosten': 'Introduce el coste, p. ej. {betrag}.',
    'fehlt.naechsteZahlung': 'Elige la fecha del próximo pago.',
    'fehlt.frist': 'Introduce el plazo de preaviso.',
    'fehlt.probeEnde': 'Elige cuándo termina el periodo de prueba.',
    'fehlt.probeFeld': 'Fin del periodo de prueba',
    'fehlt.mehrere': 'Falta por rellenar: {liste}.',
    'feld.fehlerFristZahl': 'El plazo de preaviso debe ser un número entero (0 o más).',
    'feld.fehlerBetrag': 'Revisa el importe, p. ej. {betrag}.',
    'feld.fehlerKategorie': 'Elige una categoría.',
    'feld.fehlerFrist': 'El plazo de preaviso es demasiado largo: como máximo {max} (10 años).',
    'neu.titel': 'Añadir nueva suscripción',
    'neu.weitere': 'Más datos (opcional)',
    'neu.weitereHinweis': 'Se añaden automáticamente a tu carta de cancelación.',
    'neu.speichern': 'Guardar suscripción',
    'edit.vertragsdaten': 'Datos del contrato',
    'edit.vertragsdatenHinweis': '(opcional, para la carta de cancelación)',

    // --- Per Foto einlesen ---
    'foto.knopf': 'Leer desde una foto',
    'foto.hinweis': 'Haz una foto de una factura o de una confirmación del contrato, o elige una imagen, p. ej. una captura de pantalla. El texto se lee solo en tu dispositivo, sin internet. La imagen no se guarda.',
    'foto.aufnehmen': 'Hacer foto',
    'foto.auswaehlen': 'Elegir imagen',
    'foto.laeuft': 'Leyendo el texto …',
    'foto.erkannt': 'Se han rellenado {anzahl} datos. Revísalos y corrígelos si hace falta. Lo que no se ha reconocido con seguridad queda vacío.',
    'foto.erkannt.eins': 'Se ha rellenado 1 dato. Revísalo y corrígelo si hace falta. Lo que no se ha reconocido con seguridad queda vacío.',
    'foto.datumVorgerueckt': 'La fecha de la imagen ({original}) ya pasó, así que se ha puesto el {datum} como próximo pago, según la frecuencia de pago. Revísalo, por favor.',
    'foto.nichts': 'No se ha reconocido nada con seguridad en la imagen. Introduce los datos tú mismo.',
    'foto.fehler': 'No se pudo leer la imagen. Prueba con una foto más nítida o introduce los datos tú mismo.',
    'foto.nurApp': 'El reconocimiento de texto solo está disponible en la app del móvil.',

    // --- Eliminar, marcar como cancelada ---
    'loeschen.titel': '¿Eliminar esta suscripción?',
    'loeschen.text': '«{name}» se eliminará definitivamente de tu lista.',
    'gekuendigt.titel': 'Fin del contrato',
    'gekuendigt.text': '¿Hasta qué fecha sigue activo «{name}»? Hasta entonces, la suscripción se mantiene en tu lista y en tus costes. Puedes cambiar la fecha propuesta, p. ej. según la confirmación del proveedor.',
    'gekuendigt.label': 'Fin del contrato',
    'gekuendigt.speichern': 'Guardar como cancelada',
    'gekuendigt.nein': 'No guardar',
    'datum.fehlt': 'Elige una fecha.',

    // --- Calendario ---
    'kalender.wochentage': 'Lu,Ma,Mi,Ju,Vi,Sá,Do',
    'kalender.monate': 'Enero,Febrero,Marzo,Abril,Mayo,Junio,Julio,Agosto,Septiembre,Octubre,Noviembre,Diciembre',

    // --- Copia de seguridad, restaurar, PDF ---
    // --- Speichern fehlgeschlagen, beschädigte Abo-Datei ---
    'speichern.titel': 'No se ha guardado',
    'speichern.fehler': 'No se pudo guardar el cambio. Tus datos anteriores no se han modificado. Comprueba si queda espacio libre en tu dispositivo e inténtalo de nuevo.',
    'speichern.fehlerFormular': 'No se ha guardado. Tus datos siguen aquí: inténtalo de nuevo.',
    'speicher.wiederhergestelltTitel': 'Suscripciones restauradas',
    'speicher.wiederhergestelltText': 'El archivo de suscripciones estaba dañado. Restaurado desde la copia automática: {anzahl}. Comprueba que todo esté correcto.',
    'speicher.teilweiseTitel': 'Archivo de suscripciones dañado',
    'speicher.teilweiseText': 'Una parte del archivo de suscripciones estaba dañada. Aún legible: {anzahl}. Revisa tu lista. El archivo dañado se ha conservado. Si tienes una copia de seguridad, usa «Restaurar copia de seguridad». Ayuda: kontakt@appvektor.com',
    'speicher.verlorenTitel': 'Archivo de suscripciones dañado',
    'speicher.verlorenText': 'El archivo de suscripciones está dañado y no hay ninguna copia automática utilizable. El archivo dañado se ha conservado. Si tienes una copia de seguridad, usa «Restaurar copia de seguridad». Ayuda: kontakt@appvektor.com',
    'speicher.gesperrtTitel': 'Ahora no se pueden leer las suscripciones',
    'speicher.gesperrtText': 'En este momento no se puede leer o reparar de forma segura tu archivo de suscripciones. No se ha borrado nada. Para no perder datos, no se puede guardar. Comprueba si queda espacio libre, cierra la app por completo y vuelve a abrirla. Ayuda: kontakt@appvektor.com',

    'daten.titel': 'Proteger tus datos',
    'daten.text': 'Tus suscripciones solo están guardadas en este dispositivo. Haz una copia de vez en cuando; lo más fácil es enviártela por correo.',
    'daten.erstellen': 'Crear copia de seguridad',
    'daten.wiederherstellen': 'Restaurar copia de seguridad',
    'daten.pdf': 'Resumen en PDF',
    'daten.pdfText': 'Una lista de todas tus suscripciones, solo para leer, imprimir o compartir. No es una copia de seguridad: con el PDF no se puede restaurar nada. Para poder restaurar tus datos, usa «Crear copia de seguridad».',
    'daten.erstellt': 'Copia de seguridad creada: {pfad}',
    'daten.erstellenFehler': 'No se pudo crear la copia de seguridad. Inténtalo de nuevo.',
    'daten.zuGross': 'Este archivo es demasiado grande para ser una copia de seguridad de Abo-Warner. Tus suscripciones actuales no se han modificado.',
    'daten.nichtLesbar': 'No se pudo leer el archivo. Tus suscripciones actuales no se han modificado.',
    'daten.ersetzenTitel': '¿Reemplazar las suscripciones actuales?',
    'daten.wiederherstellenTitel': '¿Restaurar la copia de seguridad?',
    'daten.enthaelt': 'La copia de seguridad contiene {anzahl}. ',
    'daten.werdenErsetzt': 'Tus {anzahl} actuales se reemplazarán.',
    'daten.werdenErsetzt.eins': 'Tu suscripción actual se reemplazará.',
    'daten.keineVorhanden': 'En este momento no hay suscripciones guardadas.',
    'daten.nichtsZuSichern': 'Aún no hay nada que guardar. Añade primero una entrada.',
    'daten.nichtsFuerPdf': 'Aún no hay nada para el resumen. Añade primero una entrada.',
    'daten.ersetzen': 'Reemplazar',
    'daten.wiederherstellenKnopf': 'Restaurar',
    'daten.abgebrochen': 'Restauración cancelada. No se ha modificado nada.',
    'daten.brauchtPro': 'No se ha restaurado: para tantas entradas necesitas Pro. No se ha modificado nada, tampoco el archivo.',
    'daten.wiederherstellenFehler': 'No se pudo restaurar. Inténtalo de nuevo.',
    'daten.wiederhergestellt': 'Copia de seguridad restaurada: {anzahl}.',
    'daten.pdfErstellt': 'PDF creado: {pfad}',
    'daten.pdfFehler': 'No se pudo crear el PDF. Inténtalo de nuevo.',
    // Per E-Mail sichern, letzte Sicherung, Erinnerung (ab 2.2.0)
    'daten.perMail': 'Enviar copia por correo',
    'daten.mailHinweis': 'Por correo: el archivo contiene los datos de tus contratos y después queda en tu buzón. La app no envía nada por sí misma.',
    'daten.letzteHeute': 'Última copia: hoy',
    'daten.letzteGestern': 'Última copia: ayer',
    'daten.letzteTage': 'Última copia: hace {anzahl} días',
    'daten.letzteNie': 'En este dispositivo no consta ninguna copia de seguridad.',
    'daten.wegMail': '(por correo)',
    'daten.wegDatei': '(como archivo)',
    'daten.mailUebergeben': 'Copia entregada a tu app de correo. En la carpeta «Enviados» verás si se ha enviado el correo.',
    'daten.mailEntwurf': 'El correo se ha guardado como borrador en tu app de correo. La copia solo estará en tu buzón cuando lo envíes.',
    'daten.mailFehler': 'No se ha podido hacer la copia por correo. Inténtalo de nuevo o usa «Crear copia de seguridad».',
    'daten.keinMailTitel': 'No hay ninguna app de correo',
    'daten.keinMailText': 'En este móvil no hay ninguna app de correo configurada que pueda recibir la copia como adjunto. Puedes pasar el archivo con el menú de compartir, p. ej. a otra app de correo o a tu nube.',
    'daten.teilenMenue': 'Abrir menú de compartir',
    // Eigene Mail-Auswahl und Rückfrage (Android, ab 2.2.0 vc10)
    'mailwahl.titel': '¿Con qué app de correo quieres enviar la copia?',
    'mailwahl.text': 'La copia va como adjunto en un correo nuevo. El envío lo haces tú.',
    'mailwahl.keine': 'En este móvil no hay ninguna app de correo instalada. Con «Otra app» puedes guardar o enviar la copia igualmente.',
    'mailwahl.andere': 'Otra app',
    'mailwahl.nichtOeffenbar': 'No se ha podido abrir «{name}». Elige otra app.',
    'frage.mailTitel': '¿Has enviado el correo?',
    'frage.mailText': 'Solo un correo enviado cuenta como copia de seguridad.',
    'frage.dateiTitel': '¿Has guardado o enviado la copia?',
    'frage.dateiText': 'Solo entonces cuenta como copia de seguridad.',
    'frage.ja': 'Sí',
    'frage.nein': 'No',
    'daten.mailVermerkt': 'Copia por correo registrada.',
    'daten.dateiVermerkt': 'Copia de seguridad registrada.',
    'daten.nichtVermerkt': 'No se ha registrado como copia. Puedes volver a intentarlo cuando quieras.',
    'mail.betreff': 'Abo-Warner Pro: copia de seguridad del {datum}',
    'mail.auswahl': 'Elegir app de correo',
    'mail.text': 'Adjunta va tu copia de seguridad de Abo-Warner Pro ({anzahl}, a fecha de {datum}).\n\nAsí la restauras, p. ej. en un móvil nuevo:\n1. Descarga el archivo adjunto de este correo y guárdalo en el móvil (p. ej. en «Archivos» o «Descargas»).\n2. Abre Abo-Warner Pro y, abajo del todo, en «Proteger tus datos», toca «Restaurar copia de seguridad».\n3. Elige el archivo guardado.\n\nAtención: al restaurar, las suscripciones del móvil se sustituyen por las de la copia.\n\nEl archivo contiene los datos de tus contratos. Guarda bien este correo y no lo reenvíes.',
    'erinnerung.altTitel': 'Tu última copia tiene {anzahl} días',
    'erinnerung.altText': 'Desde entonces has cambiado algo. Haz una copia de tus suscripciones para no perder nada si pierdes el móvil o cambias de móvil.',
    'erinnerung.nieTitel': 'No consta ninguna copia de seguridad',
    'erinnerung.nieText': 'La app no sabe si ya has hecho una copia de tus suscripciones. Haz una copia para no perder nada si pierdes el móvil o cambias de móvil.',
    'erinnerung.spaeter': 'Más tarde',

    'pro.freischalten': 'Desbloquear sin límite',
    'pro.wiederherstellen': 'Restaurar compras',
    'pro.statusKostenlos': 'Versión gratuita: {anzahl} de {grenze} entradas usadas (suscripciones y contratos).',
    'pro.statusUeberGrenze': 'Versión gratuita: {anzahl} entradas guardadas. Para añadir más, necesitas Pro.',
    'pro.statusPro': 'Pro desbloqueado: suscripciones y contratos ilimitados.',
    'pro.titel': 'Suscripciones ilimitadas con Pro',
    'pro.text': 'En la versión gratuita puedes añadir hasta {grenze} suscripciones o contratos, con todas las funciones. Con Pro puedes añadir todos los que quieras.',
    'pro.textSicherungAndroid': 'Esta copia de seguridad contiene {anzahl}. En la versión gratuita puedes restaurar hasta {grenze}; con Pro, todas. El archivo de la copia no cambia, así que guárdalo. ¿Compraste la app antes del cambio? Escríbenos con tu comprobante de compra a kontakt@appvektor.com.',
    'pro.textSicherungIos': 'Esta copia de seguridad contiene {anzahl}. En la versión gratuita puedes restaurar hasta {grenze}; con Pro, todas. El archivo de la copia no cambia, así que guárdalo.',
    'pro.schonGekauftIos': '¿Compraste la app antes del cambio? Toca «Restaurar compras». Si no funciona, escríbenos con el número de pedido de Apple a kontakt@appvektor.com.',
    'pro.zusatz': 'Pago único, no es una suscripción. Como siempre, tus datos se quedan solo en tu dispositivo.',
    'pro.kaufen': 'Desbloquear sin límite – {preis}',
    'pro.kaufenOhnePreis': 'Desbloquear sin límite',
    'pro.preisLaedt': 'Cargando precio…',
    'pro.preisFehler': 'Ahora mismo no se puede cargar el precio. Para comprar necesitas conexión a internet.',
    'pro.nichtJetzt': 'Ahora no',
    'pro.bitteWarten': 'Un momento…',
    'pro.erfolgTitel': '¡Gracias!',
    'pro.erfolgText': 'Pro está desbloqueado. Ya puedes añadir suscripciones y contratos sin límite.',
    'pro.weiter': 'Continuar',
    'pro.ausstehend': 'Tu compra aún no se ha completado. En cuanto se confirme el pago, Pro se desbloqueará automáticamente.',
    'pro.ausstehendAndroid': 'El pago aún está pendiente. En cuanto Google Play lo confirme, Pro se desbloqueará automáticamente.',
    'pro.kaufUngeprueft': 'Google Play indica que ya hay una compra, pero ahora mismo no se ha podido comprobar. Inténtalo de nuevo con conexión a internet en «Restaurar compras».',
    'pro.fehler': 'La compra no se ha podido completar. Inténtalo de nuevo más tarde.',
    'pro.wiederhergestellt': 'Pro se ha restaurado. Ya puedes añadir suscripciones y contratos sin límite.',
    'pro.nichtGefundenIos': 'No se ha encontrado ninguna compra de Pro para esta cuenta de Apple. ¿Has iniciado sesión con la misma cuenta de Apple que usaste para comprar? ¿Compraste la app antes del cambio? Escríbenos con el número de pedido de Apple (está en el correo de Apple sobre la compra) a kontakt@appvektor.com y te ayudamos.',
    'pro.nichtGefundenAndroid': 'No se ha encontrado ninguna compra de Pro para esta cuenta de Google. ¿Has iniciado sesión en Play Store con la misma cuenta que usaste para comprar? ¿Compraste la app antes del cambio? Escríbenos con tu comprobante de compra a kontakt@appvektor.com y te ayudamos.',
    'pro.nichtErreichbarIos': 'No hay conexión con App Store. Inténtalo de nuevo con conexión a internet.',
    'pro.nichtErreichbarAndroid': 'No hay conexión con Google Play. Inténtalo de nuevo con conexión a internet.',
    'pro.dankTitel': '¡Gracias!',
    'pro.dankText': 'Conseguiste Abo-Warner Pro antes del cambio al nuevo modelo. Para ti, las suscripciones y los contratos siguen siendo ilimitados, sin ninguna compra adicional.',
    'anzahl.abos': '{anzahl} suscripciones',
    'anzahl.abos.eins': '1 suscripción',

    // --- Comprobación del archivo de copia (sicherung.js) ---
    'sicherung.nichtsGeaendert': 'Tus suscripciones actuales no se han modificado.',
    'sicherung.leer': 'El archivo está vacío.',
    'sicherung.zuGross': 'Este archivo es demasiado grande para ser una copia de seguridad de Abo-Warner.',
    'sicherung.istPdf': 'Esto es un PDF. Con él no se puede restaurar nada. Elige el archivo de «Crear copia de seguridad» (termina en .json).',
    'sicherung.unlesbar': 'Este archivo no es una copia de seguridad de Abo-Warner (no se puede leer el contenido).',
    'sicherung.fremd': 'Este archivo no es una copia de seguridad de Abo-Warner.',
    'sicherung.keineAbos': 'La copia de seguridad no contiene suscripciones.',
    'sicherung.beschaedigt': 'La copia de seguridad está dañada: {ungueltig} de {gesamt} entradas están incompletas.',
    'sicherung.beschaedigt.eins': 'La copia de seguridad está dañada: {ungueltig} de {gesamt} entradas está incompleta.',
    'sicherung.doppelt': 'La copia de seguridad está dañada (entradas duplicadas).',

    // --- Títulos del menú Compartir y nombres de archivo ---
    'teilen.export': 'Copia de seguridad de Abo-Warner',
    'teilen.schreiben': 'Carta de cancelación',
    'teilen.pdf': 'Resumen de suscripciones',
    'datei.schreiben': 'Cancelacion',
    'datei.pdf': 'Resumen-suscripciones',

    // --- Carta de cancelación: ventana ---
    'brief.titel': 'Carta de cancelación – {name}',
    'brief.probeHinweis': 'Tu periodo de prueba termina el <strong>{datum}</strong>. Cancela antes; si no, empezarás a pagar.',
    'brief.jederzeitHinweis': 'Esta suscripción se puede cancelar en cualquier momento. Cancela antes del próximo pago del <strong>{datum}</strong> para que no se cobre nada más.',
    'brief.fristHinweis': 'Para que la cancelación llegue a tiempo, el proveedor debe recibirla a más tardar el <strong>{datum}</strong>.',
    'brief.absender': 'Tus datos de remitente:',
    'brief.absenderKurz': '{name}, {ort} (cambiar)',
    'brief.bitteAusfuellen': 'por favor, rellena',
    'brief.feldName': 'Nombre',
    'brief.feldNamePlatzhalter': 'Ana García',
    'brief.feldStrasse': 'Calle y número',
    'brief.feldStrassePlatzhalter': 'Calle Ejemplo 1',
    'brief.feldPlzOrt': 'Código postal y ciudad',
    'brief.feldPlzOrtPlatzhalter': '12345 Ciudad',
    'brief.feldEmail': 'Correo electrónico',
    'brief.feldEmailHinweis': '(opcional, para la confirmación)',
    'brief.optional': 'opcional',
    'brief.merkHinweis': 'Se guarda en este dispositivo y se rellena automáticamente la próxima vez.',
    'brief.merkFehler': 'No se pudo guardar en este dispositivo. La próxima vez tendrás que escribirlo de nuevo.',
    'brief.tipp': 'Consejo: en «Editar» puedes añadir a la suscripción {liste}. Así estos datos aparecerán automáticamente en la carta.',
    'brief.tipp.eins': 'Consejo: en «Editar» puedes añadir a la suscripción {liste}. Así este dato aparecerá automáticamente en la carta.',
    'brief.eigeneAnschrift': 'Atención: como proveedor está guardada tu propia dirección. Se ha omitido en la carta. Introduce la dirección del proveedor en la suscripción, en «Editar».',
    'brief.tippAnschrift': 'la dirección del proveedor',
    'brief.tippVertragsnummer': 'el número de contrato',
    'brief.tippKundennummer': 'el número de cliente',
    'brief.einschreiben': 'Por correo certificado',
    'brief.einschreibenHinweis': '(nota en la carta)',
    'brief.schreiben': 'Tu carta',
    'brief.schreibenHinweis': '(aquí todavía puedes modificarla)',
    'brief.kopieren': 'Copiar al portapapeles',
    'brief.teilen': 'Compartir como PDF',
    'brief.markieren': 'Marcar suscripción como cancelada',
    'brief.kopiert': 'Copiado al portapapeles.',
    'brief.kopierenFehler': 'No se pudo copiar. Selecciona el texto y cópialo a mano.',
    'brief.gespeichert': 'Guardado como: {pfad}',
    'brief.speichernFehler': 'No se pudo guardar. Inténtalo de nuevo.',

    // --- Carta de cancelación: texto (neutral, sin referencia a la ley alemana) ---
    'brief.platzhalterName': '[Tu nombre]',
    'brief.platzhalterStrasse': '[Calle y número]',
    'brief.platzhalterPlzOrt': '[Código postal y ciudad]',

    // --- Aviso al iniciar y notificaciones ---
    'hinweis.titel': 'El plazo de cancelación termina pronto',
    'hinweis.zeile': 'cancelar hasta el {datum}',
    'hinweis.zeileProbe': 'la prueba termina el {datum}',
    'mitteilung.fristTitel': 'Plazo de cancelación',
    'mitteilung.fristText': '{name}: solo puedes cancelar hasta el {datum}.',
    'mitteilung.endeTitel': 'Fin del contrato',
    'mitteilung.endeText': '{name} termina hoy.',
    'mitteilung.probeTitel': 'La prueba termina pronto',
    'mitteilung.probeText': '{name}: la prueba termina el {datum} – cancela ahora; si no, empezarás a pagar.',

    // --- Resumen en PDF ---
    'pdf.titel': 'Resumen de suscripciones',
    'pdf.untertitel': 'Abo-Warner Pro · creado el {datum} · {anzahl}',
    'pdf.spalteAbo': 'Suscripción',
    'pdf.spalteKosten': 'Coste',
    'pdf.spalteTurnus': 'Frecuencia',
    'pdf.spalteZahlung': 'Próximo pago',
    'pdf.spalteKuendigung': 'Cancelar hasta',
    'pdf.spalteStatus': 'Estado',
    'pdf.jederzeit': 'en cualquier momento',
    'pdf.laeuft': 'activa',
    'pdf.probe': 'Prueba hasta el {datum}',
    'pdf.gekuendigtZum': 'cancelada, termina el {datum}',
    'pdf.beendet': 'terminada ({datum})',
    'pdf.gekuendigt': 'cancelada',
    'pdf.leer': 'No hay suscripciones guardadas.',
    'pdf.summe': 'Total de suscripciones activas ({anzahl}):',
    'pdf.proMonat': 'al mes: {betrag}',
    'pdf.proJahr': 'al año: {betrag}',
    'pdf.hinweis': 'Las suscripciones canceladas se incluyen hasta el fin del contrato.',
    'pdf.fremdwaehrung': ' Las demás monedas se convierten a {waehrung} con un tipo de cambio de referencia (aprox.).',
    'pdf.seite': 'Página {seite} de {anzahl}',
    'pdf.fusszeile': 'Creado con Abo-Warner Pro – todos los datos sin garantía, basados en tus propias entradas.',

    // --- Idioma ---
    'sprache.titel': 'Idioma y moneda',
    'sprache.auto': 'Automático (idioma del dispositivo)',
    'sprache.uebernehmen': 'Aplicar',
    'waehrung.titel': 'Moneda principal',
    'waehrung.hinweis': 'Para los totales. Las suscripciones en otras monedas se convierten con un tipo de cambio fijo de referencia (noviembre de 2026, «aprox.»). Tus suscripciones no cambian.',
    'waehrung.auto': 'Automática ({code})',

    // --- Pie de página, textos legales, contacto ---
    'fuss.datenschutz': 'Privacidad',
    'fuss.impressum': 'Aviso legal',
    'fuss.kontakt': 'Contacto',
    // Ab 2.2.0 (Auftrag 2): Bestätigung da?, Ersparnis, Kündigung zurücknehmen, Weiterempfehlen
    'karte.bestaetigt': 'Confirmación recibida',
    'zuruecknehmen.knopf': 'Anular la cancelación',
    'zuruecknehmen.titel': '¿Anular la cancelación?',
    'zuruecknehmen.text': '«{name}» vuelve a contar como en curso. Se quitan la fecha de fin y la marca «Confirmación recibida», y el ahorro deja de contar.',
    'zuruecknehmen.ja': 'Anular',
    'zuruecknehmen.nein': 'Mantener la cancelación',
    'gekuendigt.gespeichertTitel': 'Guardada como cancelada',
    'gekuendigt.sparst': 'Ahorras {betrag} al año.',
    'gekuendigt.sparstAb': 'A partir del fin del contrato, el {datum}, ahorrarás {betrag} al año.',
    'gekuendigt.nachfrage': 'Dentro de {anzahl} días, la app te preguntará si ha llegado la confirmación de la cancelación.',
    'ersparnis.summe': 'Con tus {anzahl} cancelaciones ahorras {betrag} al año.',
    'ersparnis.summe.eins': 'Con tu cancelación ahorras {betrag} al año.',
    'ersparnis.summeLaufend': 'Con tus {anzahl} cancelaciones pagarás {betrag} menos al año cuando hayan terminado todos los contratos cancelados.',
    'ersparnis.summeLaufend.eins': 'Con tu cancelación pagarás {betrag} menos al año cuando termine el contrato.',
    'nachfrage.titel': '¿Ha llegado la confirmación de la cancelación?',
    'nachfrage.text': 'El {datum} marcaste «{name}» como cancelada. ¿Te ha confirmado ya la cancelación el proveedor?',
    'nachfrage.ja': 'Sí',
    'nachfrage.nein': 'No',
    'nachfrage.spaeter': 'Más tarde',
    'nachfass.titel': 'Solicitud de confirmación – {name}',
    'nachfass.hinweis': 'Envía esta carta al proveedor. La app volverá a preguntarte dentro de 14 días.',
    'datei.nachfass': 'Solicitud-confirmacion-cancelacion',
    'mitteilung.bestaetigungTitel': 'Confirmación de la cancelación',
    'mitteilung.bestaetigungText': '{name}: ¿ha llegado ya la confirmación de tu cancelación?',
    'empfehlen.knopf': 'Recomendar la app',
    'empfehlen.titel': 'Abo-Warner Pro',
    'empfehlen.text': 'Con Abo-Warner Pro tengo controladas mis suscripciones y contratos: plazos de cancelación, costes y cartas de cancelación listas. Todo se queda en el móvil.',
    'bewerten.knopf': 'Valorar la app',
    'bewerten.fehlerTitel': 'No se puede abrir la tienda',
    'bewerten.fehlerText': 'Ahora mismo no se puede abrir la página de Abo-Warner Pro en la tienda. También puedes encontrar la app allí con el buscador.',
    'fuss.von': 'Un producto de AppVektor',
    'rechtlich.datenschutz': 'Política de privacidad',
    'rechtlich.impressum': 'Aviso legal',
    'rechtlich.kontakt': 'Contacto',
    'kontakt.ueberschrift': 'Preguntas, comentarios o solicitudes sobre privacidad',
    'kontakt.schreib': 'Escríbenos por correo electrónico:',
    'kontakt.kopieren': 'Copiar dirección',
    'kontakt.kopiert': 'Dirección copiada.',
    'kontakt.kopierenFehler': 'No se puede copiar. Selecciona la dirección y cópiala a mano.',
    'kontakt.keinMailProgramm': 'Si no se abre ninguna app de correo, copia la dirección y escríbenos desde tu servicio de correo habitual.',
    'kontakt.telefon': 'Teléfono: +49 421 9899 1701',

    'datenschutz.inhalt': `
                <p class="rechtlich-sprachhinweis">En caso de duda, prevalece la versión alemana.</p>

                <h3>1. Responsable</h3>
                <p>
                    AppVektor, titular: Jens Hübeler<br>
                    c/o Flexdienst – #21882, Kurt-Schumacher-Str. 74<br>
                    67663 Kaiserslautern, Alemania<br>
                    Correo electrónico: kontakt@appvektor.com<br>
                    Teléfono: +49 421 9899 1701
                </p>

                <h3>2. Finalidad del tratamiento y datos tratados</h3>
                <p>Abo-Warner Pro solo trata los datos que introduces tú mismo (nombre de la suscripción, coste, categoría, fechas de pago y plazos de preaviso y, si los indicas, número de contrato, número de cliente, dirección del proveedor y tus datos de remitente para la carta de cancelación). Estos datos se guardan únicamente de forma local en el área privada de la app en tu dispositivo: las suscripciones en un archivo y tus datos de remitente en el almacenamiento local de la app. Allí la app también guarda automáticamente una copia de respaldo de este archivo para poder restaurar tus suscripciones si el archivo se daña. La app no transmite estos datos a AppVektor ni a terceros.</p>
                <p><strong>Leer desde una foto (opcional):</strong> solo cuando tocas «Leer desde una foto» y después «Hacer foto» o «Elegir imagen», la app abre la cámara o el selector de imágenes de tu dispositivo; solo entonces tu dispositivo puede pedirte permiso. La imagen se analiza exclusivamente en tu dispositivo (iPhone: el reconocimiento de texto «Vision» de Apple, incluido en el sistema operativo<span data-nur="android">; Android: el reconocimiento de texto Tesseract incluido en la app</span>). No se guarda ni se transmite; los archivos temporales se eliminan después de la lectura. Los datos reconocidos solo se introducen en el formulario como propuesta y se guardan únicamente cuando tú mismo tocas «Guardar suscripción». No se transmite nada a AppVektor ni a terceros.</p>
                <p><strong>Compra dentro de la app (opcional):</strong> si compras Pro, la compra la gestiona Apple (App Store)<span data-nur="android"> o Google (Google Play)</span>; se aplican sus políticas de privacidad. Para ello, la app consulta en tu dispositivo al App Store<span data-nur="android"> o a Google Play</span> si existe una compra.<span data-nur="ios"> En el iPhone comprueba, con el recibo de Apple, con qué versión descargaste la app por primera vez y, al abrirse por primera vez, si ya hay entradas de una versión anterior.</span><span data-nur="android"> En Android comprueba desde cuándo está instalada la app y si ya había una versión anterior en el dispositivo.</span> En tu dispositivo solo se guarda el estado de Pro: si Pro está desbloqueado, por qué motivo (compra o versión anterior), si ya se mostró el aviso único de agradecimiento, cuándo se creó este estado y un número correlativo.<span data-nur="ios"> En el iPhone, además: si Apple ha confirmado la versión anterior, si el estado procede de la versión 2.1.0 y si la app o la compra proceden del entorno de pruebas de Apple.</span><span data-nur="android"> En Android, además: si ya se comprobó si había una versión anterior, si Google Play ya ha respondido, cuántas veces seguidas Google Play no ha encontrado una compra guardada, cuándo se contó por última vez (medido por el tiempo de funcionamiento y los reinicios del dispositivo, no por la fecha y la hora) y a qué instalación pertenece este estado (fecha de instalación). Para esta comprobación, la app en Android anota una sola vez lo que encontró al abrirse por primera vez a partir de la versión 2.2.1: la fecha de instalación y de la última actualización, si la app ya se había abierto antes y si ya había entradas de una versión anterior.</span> La app no transmite datos a AppVektor; de Apple<span data-nur="android"> o Google</span>, AppVektor solo recibe los datos de la compra que allí se facilitan a los proveedores de apps.<span data-nur="android"> En Android, la interfaz de compra de Google incluye un servicio de registro de Google; la app no tiene permiso de acceso a internet, por lo que este servicio no puede enviar nada desde la app.</span></p>

                <p><strong>Copias de seguridad (opcional):</strong> si tocas «Crear copia de seguridad» o «Enviar copia por correo», la app crea en tu dispositivo un archivo con todas tus entradas, incluidos el número de contrato, el número de cliente y la dirección del proveedor. Con «Enviar copia por correo», la app pasa este archivo como adjunto a la app de correo de tu dispositivo o, si no hay ninguna, al menú de compartir.<span data-nur="android"> En Android, la app muestra para ello las apps de correo de tu dispositivo con su nombre y su icono para que elijas. Lee estos datos solo para la selección y no los guarda.</span> La app no envía nada por sí misma. Tú decides en tu app de correo si se envía el correo y a quién. Si lo envías, lo transmite tu proveedor de correo y después queda en tu buzón (p. ej. en la carpeta «Enviados») hasta que lo borres; para ello se aplica la política de privacidad de tu proveedor de correo. AppVektor no recibe el archivo. Para poder recordarte que hagas una copia, la app guarda en su almacenamiento local solo cuándo y de qué forma hiciste la última copia, cuándo se cambió algo por última vez, desde cuándo hay entradas y si elegiste «Más tarde».<span data-nur="android"> En Android, después de abrir una app de correo u otra app, la app te pregunta si has enviado o guardado la copia. Hasta que respondas, solo recuerda para ello la forma y el momento.</span></p>

                <p><strong>Cancelaciones, confirmación y ahorro:</strong> si marcas una entrada como cancelada, la app guarda además en ella el día en que lo hiciste, si ha llegado la confirmación de la cancelación y cuándo volverá a preguntar. Si borras una entrada cancelada, solo conserva en el almacenamiento local de la app el importe, la moneda, la frecuencia, la fecha de fin y un número interno de esa cancelación (sin el nombre), para que el ahorro se mantenga. Estos datos también figuran en el archivo de copia de seguridad. No se transmiten.</p>
                <p><strong>Solicitud de valoración (solo iPhone):</strong> de vez en cuando, la app pregunta a través de la interfaz de Apple si Apple debe mostrar la ventana de valoración del App Store. Apple decide si aparece. Si valoras la app, Apple trata la valoración según su política de privacidad; la app no sabe si la has valorado ni cómo. En el almacenamiento local de la app solo se guarda cuándo se preguntó por última vez.</p>
                <p><strong>Recomendar la app (opcional):</strong> el botón «Recomendar la app» abre el menú de compartir de tu dispositivo con un texto breve y la dirección abo-warner-pro.com. Tú decides si lo envías y a quién; la app no lo sabe y no transmite nada por sí misma. El botón «Valorar la app» solo abre la página de la app en el App Store<span data-nur="android"> o en Google Play</span>; lo que hagas allí lo trata Apple<span data-nur="android"> o Google</span> según sus propias políticas de privacidad, y la app no se entera.</p>

                <h3>3. Registros del servidor, alojamiento y servicios externos</h3>
                <p>AppVektor no opera ningún servidor que reciba datos de la app; por lo tanto, AppVektor no tiene registros del servidor sobre tu uso de la app. Las fuentes que usa la app están guardadas localmente en la app; la app no carga contenidos de servidores externos. No hay servicios de análisis, seguimiento ni publicidad integrados. Si obtienes la app en una tienda de aplicaciones (p. ej. Apple App Store<span data-nur="android"> o Google Play</span>), su operador trata los datos generados bajo su propia responsabilidad.</p>
                <p>Al final de la app encontrarás un enlace a appvektor.com. Si lo tocas, el sitio web se abre en el navegador de tu dispositivo; allí se aplica la política de privacidad del sitio web. La app en sí no transmite ningún dato en este proceso.</p>

                <p><strong>Copia de seguridad del dispositivo:</strong> si tienes activada la copia de seguridad del dispositivo de Apple (copia en iCloud)<span data-nur="android"> o de Google (copia de seguridad de Android)</span>, tu dispositivo también puede incluir datos de la app. Lo hace el sistema operativo en tu propia cuenta; AppVektor no tiene acceso. Puedes desactivar esta copia en los ajustes de tu dispositivo.</p>

                <h3>4. Sin análisis ni seguimiento</h3>
                <p>Abo-Warner Pro no utiliza cookies, software de análisis ni seguimiento de usuarios.</p>

                <h3>5. Plazo de conservación</h3>
                <p>Tus datos permanecen guardados localmente hasta que los elimines o los modifiques en la app, o hasta que desinstales la app. La copia de respaldo automática se actualiza con cada cambio. Si restauras una copia de seguridad, la app conserva en el dispositivo la lista anterior de suscripciones hasta la siguiente restauración. Si el archivo de suscripciones estaba dañado, el archivo dañado se conserva en el dispositivo hasta que desinstales la app. A los datos de una copia de seguridad del dispositivo se les aplican las reglas de Apple<span data-nur="android"> o Google</span>. Una copia enviada por correo se queda en tu buzón hasta que la borres allí; desinstalar la app no la borra. El ahorro guardado de cancelaciones borradas permanece en el almacenamiento local de la app hasta que la desinstales.</p>

                <h3>6. Tus derechos</h3>
                <p>Como la app guarda todos los datos exclusivamente en tu dispositivo, puedes ejercer en cualquier momento tus derechos de acceso, rectificación y supresión (art. 15, 16 y 17 RGPD) directamente con las funciones «Editar», «Eliminar» y «Crear copia de seguridad» (en «Proteger tus datos») de la app. Para otras solicitudes, utiliza la dirección de contacto indicada en el aviso legal. También tienes derecho a presentar una reclamación ante una autoridad de control de protección de datos (art. 77 RGPD).</p>

                <h3>7. Contacto para cuestiones de privacidad</h3>
                <p>Para solicitudes sobre privacidad o para ejercer tus derechos, puedes contactarnos en kontakt@appvektor.com o por teléfono en el +49 421 9899 1701.</p>
            `,

    'impressum.inhalt': `
                <p class="rechtlich-sprachhinweis">En caso de duda, prevalece la versión alemana.</p>

                <h3>Información según el § 5 DDG (Ley alemana de servicios digitales)</h3>
                <p>
                    AppVektor<br>
                    Titular: Jens Hübeler<br>
                    c/o Flexdienst – #21882<br>
                    Kurt-Schumacher-Str. 74<br>
                    67663 Kaiserslautern<br>
                    Alemania
                </p>

                <h3>Contacto</h3>
                <p>
                    Correo electrónico: kontakt@appvektor.com<br>
                    Teléfono: +49 421 9899 1701
                </p>

                <h3>Responsable del contenido según el § 18, apdo. 2 MStV (Tratado estatal alemán sobre medios)</h3>
                <p>Jens Hübeler, c/o Flexdienst – #21882, Kurt-Schumacher-Str. 74, 67663 Kaiserslautern, Alemania</p>
            `,

    'hilfe.titel': 'Ayuda',
    'hilfe.inhalt': `
                <p class="hilfe-einleitung">Toca una pregunta para ver la respuesta.</p>

                <details class="hilfe-frage">
                    <summary>Tengo un móvil nuevo. ¿Y ahora qué?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>En el móvil antiguo: abajo del todo, en «Proteger tus datos», toca «Enviar copia por correo» y envíate el correo a ti mismo. Si ya no tienes el móvil antiguo, consulta «Mis datos han desaparecido. ¿Y ahora qué?».</li>
                            <li>En el móvil nuevo: instala Abo-Warner Pro, abre el correo y guarda el archivo adjunto.</li>
                            <li>Si tienes Pro, toca primero «Restaurar compras», abajo del todo en la app. Más información en «¿Gratis o Pro?».</li>
                            <li>Después toca «Restaurar copia de seguridad» y elige el archivo. Si contiene más entradas de las gratuitas, necesitas Pro para ello.</li>
                        </ol>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Mis datos han desaparecido. ¿Y ahora qué?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Busca en tu correo un mensaje con «Abo-Warner Pro: copia de seguridad» en el asunto. O busca en tus archivos uno que empiece por «abo-warner-export».</li>
                            <li>Guarda el archivo en el móvil. Después, en la app, toca abajo del todo «Restaurar copia de seguridad» y elige el archivo.</li>
                        </ol>
                        <p>¿No encuentras ninguna copia? Entonces, por desgracia, nadie puede recuperar tus suscripciones, tampoco nosotros: solo estaban en tu móvil.</p>
                        <p>Si configuraste el móvil a partir de una copia del dispositivo (iCloud<span data-nur="android"> o Google</span>), puede que ya estén de vuelta.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>¿Cómo protejo mis datos?</summary>
                    <div class="hilfe-antwort">
                        <p>Tus suscripciones solo están en este móvil: si borras la app o pierdes el móvil, desaparecen. Abajo del todo, en «Proteger tus datos», encontrarás:</p>
                        <ul>
                            <li><strong>Enviar copia por correo:</strong> pasa la copia de seguridad como adjunto a tu app de correo para enviártela a ti mismo. El archivo contiene los datos de tus contratos y después queda en tu buzón.</li>
                            <li><strong>Crear copia de seguridad:</strong> guarda todas las suscripciones en un archivo (termina en .json), p. ej. en tu nube. <strong>Restaurar copia de seguridad</strong> vuelve a cargarlo, p. ej. en un móvil nuevo, y reemplaza las suscripciones del móvil.</li>
                            <li><strong>Resumen en PDF:</strong> solo para leer, imprimir o compartir. No es una copia de seguridad: con el PDF no se puede restaurar nada.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>¿Qué puedo apuntar?</summary>
                    <div class="hilfe-antwort">
                        <p>Todo lo que pagas con regularidad, no solo suscripciones de streaming: por ejemplo, el alquiler, la luz, el móvil, un seguro o el gimnasio. Pagos mensuales, trimestrales, semestrales o anuales.</p>
                        <p>También periodos de prueba: activa «Periodo de prueba» y elige cuándo termina. La tarjeta mostrará «La prueba termina el …».</p>
                        <p>En «Más datos» puedes introducir el número de contrato, el número de cliente y la dirección del proveedor. Aparecerán automáticamente en tu carta de cancelación.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>¿Cómo añado algo?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Toca «Nueva suscripción» e introduce el nombre, el coste y la frecuencia de pago (cada cuánto pagas). Después elige la fecha del próximo pago.</li>
                            <li>Introduce el plazo de preaviso de tu contrato: un número y días, semanas o meses. O elige «Cancela cuando quieras».</li>
                            <li>Toca «Guardar suscripción». Puedes cambiarlo todo más tarde con «Editar» en la tarjeta.</li>
                        </ol>
                        <p>Es más rápido con «Leer desde una foto»: fotografía una factura o una confirmación del contrato, o elige una captura de pantalla. La app lee la imagen solo en tu móvil, no la guarda y te propone los datos que reconoce para que los revises.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>¿Cómo cancelo?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Toca «Cancelar contrato» en la tarjeta.</li>
                            <li>La app te prepara una carta de cancelación lista para enviar. Tu nombre y tu dirección solo tienes que introducirlos una vez.</li>
                            <li>Copia la carta o compártela como PDF y envíasela tú al proveedor, porque la app no envía nada por sí misma. Mejor con justificante, p. ej. un correo con acuse de recibo o una carta certificada.</li>
                            <li>Toca «Marcar suscripción como cancelada» y elige el fin del contrato. Hasta entonces, la suscripción se queda en la lista, porque sigues pagando.</li>
                        </ol>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>¿Cuándo me avisa la app?</summary>
                    <div class="hilfe-antwort">
                        <ul>
                            <li><strong>Plazo de cancelación:</strong> 7 días antes de que termine, con una notificación y al abrir la app, y la tarjeta se pone en rojo. Con «Cancela cuando quieras», la app no te avisa de ningún plazo.</li>
                            <li><strong>Periodo de prueba:</strong> 3 días antes de que termine, también con «Cancela cuando quieras». <strong>Suscripción cancelada:</strong> el último día: «… termina hoy.»</li>
                            <li><strong>Copia de seguridad:</strong> al abrir la app, si tu última copia tiene 60 días y has cambiado algo desde entonces. Si no consta ninguna copia, como muy pronto 60 días después de tu primera entrada.</li>
                        </ul>
                        <p>Las notificaciones solo llegan si las permites. Después de una cancelación, la app pregunta a los 14 días si ha llegado la confirmación (ver «¿Qué pasa después de cancelar?»).</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>¿Gratis o Pro?</summary>
                    <div class="hilfe-antwort">
                        <p>Hasta {grenze} suscripciones o contratos son gratis, con todas las funciones, y para más está Pro, un pago único, no una suscripción. «Desbloquear sin límite» y «Restaurar compras» están abajo del todo, en «Proteger tus datos».</p>
                        <ul>
                            <li><strong>Compraste Pro en la app:</strong> toca «Restaurar compras» en cualquier dispositivo, con la misma cuenta de Apple<span data-nur="android"> o de Google</span> que usaste para comprar. Pro termina con un reembolso<span data-nur="android"> o, en Android, usando siempre otra cuenta de Google</span>: conservas tus entradas<span data-nur="android"> y con la cuenta correcta vuelve enseguida</span>.</li>
                            <li><strong>Ya tenías la app antes del cambio:</strong> tras una actualización tienes Pro automáticamente, tras reinstalar en el iPhone con «Restaurar compras». Si aun así no aparece, escríbenos con tu comprobante de compra<span data-nur="ios"> (número de pedido de Apple)</span> a kontakt@appvektor.com y te ayudamos.</li>
                            <li data-nur="android"><strong>Android:</strong> con la copia de Google, Pro suele volver en otro móvil, si no, la app no sabe que la tenías antes del cambio. Si no tienes Pro, escribe a kontakt@appvektor.com con tu comprobante de compra: el número de pedido de Google Play (empieza por «GPA.»).</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>¿Qué pasa después de cancelar?</summary>
                    <div class="hilfe-antwort">
                        <ul>
                            <li><strong>Confirmación:</strong> 14 días después de «Marcar suscripción como cancelada», la app pregunta si llegó la confirmación, al abrirla y con notificación si la permites. «Sí» pone en la tarjeta la marca «Confirmación recibida» y «Más tarde» vuelve a preguntar dentro de 7 días.</li>
                            <li><strong>Sin confirmación:</strong> toca «No» y la app te escribe una carta lista para pedir la confirmación y la fecha de fin del contrato. Dentro de 14 días vuelve a preguntar.</li>
                            <li><strong>Ahorro:</strong> debajo de los totales ves cuánto ahorras al año con tus cancelaciones (el coste anual de las suscripciones canceladas). Si un contrato cancelado sigue en curso, ves cuánto pagarás de menos cuando todos hayan terminado.</li>
                            <li><strong>Si al final no cancelas:</strong> toca «Editar» y después «Anular la cancelación». La marca «Confirmación recibida» la puedes poner o quitar en la tarjeta cuando quieras.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>¿Qué significa el plazo de preaviso?</summary>
                    <div class="hilfe-antwort">
                        <p>El plazo de preaviso indica con cuánta antelación al próximo pago debe llegar tu cancelación al proveedor. Lo encontrarás en tu contrato.</p>
                        <p>Introdúcelo tal como aparece allí: escribe el número y elige al lado días, semanas o meses (para «3 meses», 3 y «Meses»). La app calcula con meses de calendario reales y muestra en cada tarjeta «Cancelar hasta el …», después la siguiente posibilidad.</p>
                        <p>Si la suscripción se puede cancelar en cualquier momento (p. ej. muchos servicios de streaming), elige «Cancela cuando quieras» en lugar de un número. La tarjeta se queda en verde y la app solo te avisa del fin de un periodo de prueba.</p>
                        <p>Si no conoces el plazo, consulta tu contrato en lugar de elegir «Cancela cuando quieras».</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>¿Qué significan el rojo, el amarillo y el verde?</summary>
                    <div class="hilfe-antwort">
                        <ul class="hilfe-farben">
                            <li><span class="hilfe-punkt rot" aria-hidden="true"></span><strong>Rojo:</strong> quedan 7 días o menos hasta la fecha límite de cancelación, y al inicio de estos 7 días recibirás una notificación. Actúa ahora si ya no quieres la suscripción.</li>
                            <li><span class="hilfe-punkt gelb" aria-hidden="true"></span><strong>Amarillo:</strong> quedan 30 días o menos.</li>
                            <li><span class="hilfe-punkt gruen" aria-hidden="true"></span><strong>Verde:</strong> quedan más de 30 días, o se puede cancelar siempre.</li>
                            <li><span class="hilfe-punkt grau" aria-hidden="true"></span><strong>Etiqueta gris «Cancelada, termina el …»:</strong> hasta esa fecha, la tarjeta se queda en su sitio habitual, porque sigues pagando. Después se vuelve más pálida y pasa al final de la lista.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>¿En qué moneda aparecen los totales?</summary>
                    <div class="hilfe-antwort">
                        <p>En tu moneda principal, que la app propone según tus suscripciones y tu país. Puedes cambiarla con el globo terráqueo de arriba a la derecha.</p>
                        <p>Las suscripciones en otras monedas, la app las convierte con un tipo de cambio fijo de referencia y añade «aprox.». No consulta tipos de cambio en internet.</p>
                    </div>
                </details>

                <p class="hilfe-schluss"><strong>¿Tienes preguntas?</strong> Toca «Contacto» al final de la app y escríbenos.</p>
            `
};
