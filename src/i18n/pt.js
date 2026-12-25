/**
 * pt.js | Português (variante do Brasil, tratamento "você").
 * Chaves em falta aparecem automaticamente em alemão (ver t() em i18n.js).
 */

export default {
    // --- Cabeçalho, introdução, barra de ferramentas ---
    'kopf.hilfe': 'Ajuda',
    'kopf.sprache': 'Idioma e moeda',
    'start.titel': 'Visão geral das assinaturas',
    'start.subline': 'Tudo sob controle',
    'start.untertitel': 'Mantenha todos os seus contratos, custos e prazos de cancelamento em um só lugar.',
    'suche.platzhalter': 'Pesquisar…',
    'knopf.neuesAbo': 'Nova assinatura',

    // --- Blocos de resumo ---
    'stat.aktiv': 'Assinaturas ativas',
    'stat.monat': 'Custo / mês',
    'stat.jahr': 'Custo / ano',
    'stat.fristen': 'Prazos urgentes',
    'summe.ca': 'aprox.',
    'summe.nichtEnthalten': 'Não incluído: {liste} (sem taxa de câmbio)',

    // --- Lista, filtros, cartões ---
    'filter.alle': 'Todas',
    'liste.leer': 'Nenhuma assinatura encontrada.',
    // Leere Liste beim ersten Start (ab 2.2.0); Beispiele durch Komma getrennt.
    'leer.titel': 'O que você paga regularmente?',
    'leer.text': 'Cadastre aqui tudo o que é cobrado com regularidade, não só assinaturas de streaming. Por exemplo:',
    'leer.beispiele': 'Aluguel,Luz,Celular,Seguro,Academia,Streaming',
    'leer.privat': 'Sem acesso ao banco, sem internet: tudo fica no seu celular.',
    'leer.knopf': 'Adicionar a primeira entrada',
    'status.kritisch': 'Crítico',
    'status.warnung': 'Em breve',
    'status.sicher': 'Seguro',
    'status.gekuendigt': 'Cancelada',
    'karte.gekuendigtZum': 'Cancelada, termina em {datum}',
    'karte.moeglichBis': 'Cancelar até {datum}',
    'karte.probeEndet': 'Teste termina em {datum}',
    'karte.probeBadge': 'Teste',
    'karte.keineZahlung': 'Sem mais pagamentos',
    'karte.naechsteZahlung': 'Próximo pagamento: {datum}',
    'karte.tageBisZahlung': '{tage} dias até o pagamento · prazo {frist}',
    'karte.tageBisZahlung.eins': '{tage} dia até o pagamento · prazo {frist}',
    'karte.zahlungHeute': 'Pagamento hoje · prazo {frist}',
    'karte.laeuftHeuteAus': 'Termina hoje',
    'karte.jederzeit': 'Cancele quando quiser',
    'karte.vorZahlung': 'antes do próximo pagamento em {datum}',
    'karte.heuteZahlung': 'pagamento hoje, o próximo em {datum}',
    'karte.fristPruefen': 'Verificar o prazo',
    'karte.laeuftNoch': 'Termina em {anzahl} dias',
    'karte.laeuftNoch.eins': 'Termina em {anzahl} dia',
    'knopf.bearbeiten': 'Editar',
    'knopf.kuendigen': 'Cancelar contrato',
    'knopf.loeschen': 'Excluir',
    'knopf.speichern': 'Salvar',
    'knopf.abbrechen': 'Cancelar',
    'knopf.schliessen': 'Fechar',
    'knopf.ok': 'OK',

    // --- Frequência e categorias (os valores salvos continuam em alemão) ---
    'turnus.Monatlich': 'Mensal',
    'turnus.Vierteljährlich': 'Trimestral',
    'turnus.Halbjährlich': 'Semestral',
    'turnus.Jährlich': 'Anual',
    'kategorie.Streaming': 'Streaming',
    'kategorie.Musik': 'Música',
    'kategorie.Software': 'Software',
    'kategorie.Sport': 'Esporte',
    'kategorie.Versicherung': 'Seguro',
    'kategorie.Energie': 'Energia',
    'kategorie.Telekommunikation': 'Telecomunicações',
    'kategorie.Wohnen': 'Moradia',
    'kategorie.Sonstiges': 'Outros',

    // --- Campos do formulário (nova assinatura + editar) ---
    'feld.name': 'Nome da assinatura',
    'feld.namePlatzhalter': 'ex.: Plano de streaming',
    'feld.kosten': 'Custo',
    'feld.kostenPlatzhalter': '{betrag}',
    'feld.waehrung': 'Moeda',
    'feld.turnus': 'Frequência',
    'feld.kategorie': 'Categoria',
    'feld.naechsteZahlung': 'Próximo pagamento',
    'feld.datumPlatzhalter': 'Escolher data',
    'feld.frist': 'Prazo de aviso prévio',
    'feld.probe': 'Período de teste',
    'feld.probeEnde': 'O teste termina em',
    'feld.fristEinheit': 'Unidade do prazo de aviso prévio',
    'einheit.tage': 'Dias',
    'einheit.wochen': 'Semanas',
    'einheit.monate': 'Meses',
    'einheit.jederzeit': 'Cancele quando quiser',
    'frist.tage': '{anzahl} dias',
    'frist.tage.eins': '{anzahl} dia',
    'frist.wochen': '{anzahl} semanas',
    'frist.wochen.eins': '{anzahl} semana',
    'frist.monate': '{anzahl} meses',
    'frist.monate.eins': '{anzahl} mês',
    'feld.vertragsnummer': 'Nº do contrato',
    'feld.kundennummer': 'Nº do cliente',
    'feld.vertragspartner': 'Fornecedor (nome e endereço)',
    'feld.vertragspartnerPlatzhalter': 'ex.: Empresa Exemplo Ltda.\nAtendimento ao cliente\nRua Exemplo, 1\n12345-000 Cidade Exemplo',
    'feld.gekuendigtZum': 'Cancelada, o contrato termina em',
    'feld.fehler': 'Preencha todos os campos corretamente (incluindo a data).',
    'feld.bitteWaehlen': 'Escolha',
    'fehlt.name': 'Informe o nome da assinatura.',
    'fehlt.kosten': 'Informe o custo, por exemplo {betrag}.',
    'fehlt.naechsteZahlung': 'Escolha a data do próximo pagamento.',
    'fehlt.frist': 'Informe o prazo de aviso prévio.',
    'fehlt.probeEnde': 'Escolha quando o teste termina.',
    'fehlt.probeFeld': 'Fim do teste',
    'fehlt.mehrere': 'Falta preencher: {liste}.',
    'feld.fehlerFristZahl': 'O prazo de aviso prévio deve ser um número inteiro (0 ou mais).',
    'feld.fehlerBetrag': 'Confira o valor, por exemplo {betrag}.',
    'feld.fehlerKategorie': 'Escolha uma categoria.',
    'feld.fehlerFrist': 'O prazo de aviso prévio é longo demais: no máximo {max} (10 anos).',
    'neu.titel': 'Adicionar nova assinatura',
    'neu.weitere': 'Mais informações (opcional)',
    'neu.weitereHinweis': 'Elas entram automaticamente na sua carta de cancelamento.',
    'neu.speichern': 'Salvar assinatura',
    'edit.vertragsdaten': 'Dados do contrato',
    'edit.vertragsdatenHinweis': '(opcional, para a carta de cancelamento)',

    // --- Per Foto einlesen ---
    'foto.knopf': 'Ler de uma foto',
    'foto.hinweis': 'Tire uma foto de uma fatura ou confirmação de contrato, ou escolha uma imagem, por exemplo, uma captura de tela. O texto é lido apenas no seu aparelho, sem internet. A imagem não é salva.',
    'foto.aufnehmen': 'Tirar foto',
    'foto.auswaehlen': 'Escolher imagem',
    'foto.laeuft': 'Lendo o texto …',
    'foto.erkannt': '{anzahl} informações preenchidas. Confira e corrija se necessário. O que não foi reconhecido com segurança fica vazio.',
    'foto.erkannt.eins': '1 informação preenchida. Confira e corrija se necessário. O que não foi reconhecido com segurança fica vazio.',
    'foto.datumVorgerueckt': 'A data da imagem ({original}) já passou, por isso {datum} foi inserida como próximo pagamento, de acordo com a frequência. Confira, por favor.',
    'foto.nichts': 'Nada foi reconhecido com segurança na imagem. Informe os dados você mesmo.',
    'foto.fehler': 'Não foi possível ler a imagem. Tente uma foto mais nítida ou informe os dados você mesmo.',
    'foto.nurApp': 'O reconhecimento de texto só está disponível no app do celular.',

    // --- Excluir, marcar como cancelada ---
    'loeschen.titel': 'Excluir esta assinatura?',
    'loeschen.text': '“{name}” será removida definitivamente da sua lista.',
    'gekuendigt.titel': 'Fim do contrato',
    'gekuendigt.text': 'Até que data “{name}” continua ativa? Até lá, a assinatura continua na sua lista e nos seus custos. Você pode alterar a data sugerida, por exemplo, conforme a confirmação do fornecedor.',
    'gekuendigt.label': 'Fim do contrato',
    'gekuendigt.speichern': 'Salvar como cancelada',
    'gekuendigt.nein': 'Não salvar',
    'datum.fehlt': 'Escolha uma data.',

    // --- Calendário ---
    'kalender.wochentage': 'Seg,Ter,Qua,Qui,Sex,Sáb,Dom',
    'kalender.monate': 'Janeiro,Fevereiro,Março,Abril,Maio,Junho,Julho,Agosto,Setembro,Outubro,Novembro,Dezembro',

    // --- Backup, restaurar, PDF ---
    // --- Speichern fehlgeschlagen, beschädigte Abo-Datei ---
    'speichern.titel': 'Não foi salvo',
    'speichern.fehler': 'Não foi possível salvar a alteração. Seus dados anteriores não foram alterados. Verifique se há espaço livre no seu aparelho e tente novamente.',
    'speichern.fehlerFormular': 'Não foi salvo. Seus dados continuam aqui: tente novamente.',
    'speicher.wiederhergestelltTitel': 'Assinaturas restauradas',
    'speicher.wiederhergestelltText': 'O arquivo de assinaturas estava danificado. Restaurado da cópia automática: {anzahl}. Verifique se está tudo certo.',
    'speicher.teilweiseTitel': 'Arquivo de assinaturas danificado',
    'speicher.teilweiseText': 'Uma parte do arquivo de assinaturas estava danificada. Ainda legível: {anzahl}. Confira sua lista. O arquivo danificado foi guardado. Se você tiver um backup, use “Restaurar backup”. Ajuda: kontakt@appvektor.com',
    'speicher.verlorenTitel': 'Arquivo de assinaturas danificado',
    'speicher.verlorenText': 'O arquivo de assinaturas está danificado e não há uma cópia automática utilizável. O arquivo danificado foi guardado. Se você tiver um backup, use “Restaurar backup”. Ajuda: kontakt@appvektor.com',
    'speicher.gesperrtTitel': 'Assinaturas ilegíveis no momento',
    'speicher.gesperrtText': 'No momento, seu arquivo de assinaturas não pode ser lido ou reparado com segurança. Nada foi excluído. Para não perder nada, não é possível salvar. Verifique se há espaço livre, feche o app por completo e abra-o de novo. Ajuda: kontakt@appvektor.com',

    'daten.titel': 'Proteger seus dados',
    'daten.text': 'Suas assinaturas ficam salvas apenas neste aparelho. Faça um backup de vez em quando; o mais fácil é enviá-lo para o seu próprio e-mail.',
    'daten.erstellen': 'Criar backup',
    'daten.wiederherstellen': 'Restaurar backup',
    'daten.pdf': 'Visão geral em PDF',
    'daten.pdfText': 'Uma lista de todas as suas assinaturas, apenas para ler, imprimir ou compartilhar. Isto não é um backup: não é possível restaurar nada a partir do PDF. Para poder restaurar seus dados, use “Criar backup”.',
    'daten.erstellt': 'Backup criado: {pfad}',
    'daten.erstellenFehler': 'Não foi possível criar o backup. Tente novamente.',
    'daten.zuGross': 'Este arquivo é grande demais para ser um backup do Abo-Warner. Suas assinaturas atuais não foram alteradas.',
    'daten.nichtLesbar': 'Não foi possível ler o arquivo. Suas assinaturas atuais não foram alteradas.',
    'daten.ersetzenTitel': 'Substituir as assinaturas atuais?',
    'daten.wiederherstellenTitel': 'Restaurar o backup?',
    'daten.enthaelt': 'O backup contém {anzahl}. ',
    'daten.werdenErsetzt': 'Suas {anzahl} atuais serão substituídas.',
    'daten.werdenErsetzt.eins': 'Sua assinatura atual será substituída.',
    'daten.keineVorhanden': 'No momento não há assinaturas salvas.',
    'daten.nichtsZuSichern': 'Ainda não há nada para fazer backup. Adicione primeiro uma entrada.',
    'daten.nichtsFuerPdf': 'Ainda não há nada para a visão geral. Adicione primeiro uma entrada.',
    'daten.ersetzen': 'Substituir',
    'daten.wiederherstellenKnopf': 'Restaurar',
    'daten.abgebrochen': 'Restauração cancelada. Nada foi alterado.',
    'daten.brauchtPro': 'Não restaurado: para tantos itens, você precisa do Pro. Nada foi alterado, nem o arquivo.',
    'daten.wiederherstellenFehler': 'Não foi possível restaurar. Tente novamente.',
    'daten.wiederhergestellt': 'Backup restaurado: {anzahl}.',
    'daten.pdfErstellt': 'PDF criado: {pfad}',
    'daten.pdfFehler': 'Não foi possível criar o PDF. Tente novamente.',
    // Per E-Mail sichern, letzte Sicherung, Erinnerung (ab 2.2.0)
    'daten.perMail': 'Backup por e-mail',
    'daten.mailHinweis': 'Por e-mail: o arquivo contém os dados dos seus contratos e depois fica na sua caixa de e-mail. O app não envia nada sozinho.',
    'daten.letzteHeute': 'Último backup: hoje',
    'daten.letzteGestern': 'Último backup: ontem',
    'daten.letzteTage': 'Último backup: há {anzahl} dias',
    'daten.letzteNie': 'Nenhum backup registrado neste aparelho.',
    'daten.wegMail': '(por e-mail)',
    'daten.wegDatei': '(como arquivo)',
    'daten.mailUebergeben': 'Backup entregue ao seu app de e-mail. Na pasta “Enviados” você vê se o e-mail foi enviado.',
    'daten.mailEntwurf': 'O e-mail foi salvo como rascunho no seu app de e-mail. O backup só estará na sua caixa de e-mail depois que você enviá-lo.',
    'daten.mailFehler': 'O backup por e-mail não funcionou. Tente de novo ou use “Criar backup”.',
    'daten.keinMailTitel': 'Nenhum app de e-mail encontrado',
    'daten.keinMailText': 'Neste celular não há nenhum app de e-mail configurado que possa receber o backup como anexo. Você pode passar o arquivo pelo menu de compartilhamento, por exemplo, para outro app de e-mail ou para a sua nuvem.',
    'daten.teilenMenue': 'Abrir menu de compartilhamento',
    // Eigene Mail-Auswahl und Rückfrage (Android, ab 2.2.0 vc10)
    'mailwahl.titel': 'Com qual app de e-mail fazer o backup?',
    'mailwahl.text': 'O backup vai como anexo em um novo e-mail. Você mesmo o envia.',
    'mailwahl.keine': 'Não há nenhum app de e-mail instalado neste celular. Com “Outro app” você pode salvar ou enviar o backup mesmo assim.',
    'mailwahl.andere': 'Outro app',
    'mailwahl.nichtOeffenbar': 'Não foi possível abrir “{name}”. Escolha outro app.',
    'frage.mailTitel': 'Você enviou o e-mail?',
    'frage.mailText': 'Só um e-mail enviado conta como backup.',
    'frage.dateiTitel': 'Você salvou ou enviou o backup?',
    'frage.dateiText': 'Só assim ele conta como backup.',
    'frage.ja': 'Sim',
    'frage.nein': 'Não',
    'daten.mailVermerkt': 'Backup por e-mail registrado.',
    'daten.dateiVermerkt': 'Backup registrado.',
    'daten.nichtVermerkt': 'Não registrado como backup. Você pode tentar de novo quando quiser.',
    'mail.betreff': 'Abo-Warner Pro: backup de {datum}',
    'mail.auswahl': 'Escolher app de e-mail',
    'mail.text': 'Em anexo está o seu backup do Abo-Warner Pro ({anzahl}, de {datum}).\n\nComo restaurar, por exemplo, em um celular novo:\n1. Baixe o arquivo anexado a este e-mail e salve-o no celular (por exemplo, em “Arquivos” ou “Downloads”).\n2. Abra o Abo-Warner Pro e, bem no final, em “Proteger seus dados”, toque em “Restaurar backup”.\n3. Escolha o arquivo salvo.\n\nAtenção: ao restaurar, as assinaturas do celular são substituídas pelas do backup.\n\nO arquivo contém os dados dos seus contratos. Guarde bem este e-mail e não o encaminhe.',
    'erinnerung.altTitel': 'Seu último backup tem {anzahl} dias',
    'erinnerung.altText': 'Desde então você alterou algo. Faça backup das suas assinaturas para não perder nada se você perder o celular ou trocar de aparelho.',
    'erinnerung.nieTitel': 'Nenhum backup registrado',
    'erinnerung.nieText': 'O app não sabe se você já fez backup das suas assinaturas. Faça um backup para não perder nada se você perder o celular ou trocar de aparelho.',
    'erinnerung.spaeter': 'Mais tarde',

    'pro.freischalten': 'Desbloquear sem limite',
    'pro.wiederherstellen': 'Restaurar compras',
    'pro.statusKostenlos': 'Versão gratuita: {anzahl} de {grenze} itens usados (assinaturas e contratos).',
    'pro.statusUeberGrenze': 'Versão gratuita: {anzahl} itens salvos. Para adicionar mais, use o Pro.',
    'pro.statusPro': 'Pro desbloqueado: assinaturas e contratos ilimitados.',
    'pro.titel': 'Assinaturas ilimitadas com o Pro',
    'pro.text': 'Na versão gratuita, você pode adicionar até {grenze} assinaturas ou contratos, com todas as funções. Com o Pro, você adiciona quantos quiser.',
    'pro.textSicherungAndroid': 'Este backup contém {anzahl}. Na versão gratuita, você pode restaurar até {grenze}; com o Pro, todas. O arquivo de backup não é alterado, então guarde-o. Comprou o app antes da mudança? Escreva para kontakt@appvektor.com com o seu comprovante de compra.',
    'pro.textSicherungIos': 'Este backup contém {anzahl}. Na versão gratuita, você pode restaurar até {grenze}; com o Pro, todas. O arquivo de backup não é alterado, então guarde-o.',
    'pro.schonGekauftIos': 'Comprou o app antes da mudança? Toque em “Restaurar compras”. Se não resolver, escreva para kontakt@appvektor.com com o número do pedido da Apple.',
    'pro.zusatz': 'Compra única, não é uma assinatura. Como sempre, seus dados ficam só no seu aparelho.',
    'pro.kaufen': 'Desbloquear sem limite – {preis}',
    'pro.kaufenOhnePreis': 'Desbloquear sem limite',
    'pro.preisLaedt': 'Carregando preço…',
    'pro.preisFehler': 'Não é possível carregar o preço agora. Para comprar, você precisa de conexão com a internet.',
    'pro.nichtJetzt': 'Agora não',
    'pro.bitteWarten': 'Um momento…',
    'pro.erfolgTitel': 'Obrigado!',
    'pro.erfolgText': 'O Pro está desbloqueado. Agora você pode adicionar assinaturas e contratos sem limite.',
    'pro.weiter': 'Continuar',
    'pro.ausstehend': 'Sua compra ainda não foi concluída. Assim que o pagamento for confirmado, o Pro será desbloqueado automaticamente.',
    'pro.ausstehendAndroid': 'O pagamento ainda está pendente. Assim que o Google Play confirmar, o Pro será desbloqueado automaticamente.',
    'pro.kaufUngeprueft': 'O Google Play informa que já existe uma compra, mas não foi possível verificá-la agora. Tente novamente com conexão à internet em “Restaurar compras”.',
    'pro.fehler': 'A compra não foi concluída. Tente novamente mais tarde.',
    'pro.wiederhergestellt': 'O Pro foi restaurado. Agora você pode adicionar assinaturas e contratos sem limite.',
    'pro.nichtGefundenIos': 'Nenhuma compra do Pro foi encontrada para esta Conta Apple. Você está conectado com a mesma Conta Apple usada na compra? Você comprou o app antes da mudança? Escreva para kontakt@appvektor.com com o número do pedido da Apple (está no e-mail da Apple sobre a compra) e nós vamos ajudar você.',
    'pro.nichtGefundenAndroid': 'Nenhuma compra do Pro foi encontrada para esta Conta do Google. Você está conectado na Play Store com a mesma conta usada na compra? Você comprou o app antes da mudança? Escreva para kontakt@appvektor.com com o seu comprovante de compra e nós vamos ajudar você.',
    'pro.nichtErreichbarIos': 'Sem conexão com a App Store. Tente novamente com conexão à internet.',
    'pro.nichtErreichbarAndroid': 'Sem conexão com o Google Play. Tente novamente com conexão à internet.',
    'pro.dankTitel': 'Obrigado!',
    'pro.dankText': 'Você recebeu o Abo-Warner Pro antes da mudança para o novo modelo. Para você, assinaturas e contratos continuam ilimitados, sem nenhuma compra adicional.',
    'anzahl.abos': '{anzahl} assinaturas',
    'anzahl.abos.eins': '1 assinatura',

    // --- Verificação do arquivo de backup (sicherung.js) ---
    'sicherung.nichtsGeaendert': 'Suas assinaturas atuais não foram alteradas.',
    'sicherung.leer': 'O arquivo está vazio.',
    'sicherung.zuGross': 'Este arquivo é grande demais para ser um backup do Abo-Warner.',
    'sicherung.istPdf': 'Isto é um PDF. Não é possível restaurar nada a partir dele. Escolha o arquivo de “Criar backup” (terminado em .json).',
    'sicherung.unlesbar': 'Este arquivo não é um backup do Abo-Warner (o conteúdo não pode ser lido).',
    'sicherung.fremd': 'Este arquivo não é um backup do Abo-Warner.',
    'sicherung.keineAbos': 'O backup não contém nenhuma assinatura.',
    'sicherung.beschaedigt': 'O backup está danificado: {ungueltig} de {gesamt} registros estão incompletos.',
    'sicherung.beschaedigt.eins': 'O backup está danificado: {ungueltig} de {gesamt} registros está incompleto.',
    'sicherung.doppelt': 'O backup está danificado (registros duplicados).',

    // --- Títulos do menu Compartilhar e nomes de arquivo ---
    'teilen.export': 'Backup do Abo-Warner',
    'teilen.schreiben': 'Carta de cancelamento',
    'teilen.pdf': 'Visão geral das assinaturas',
    'datei.schreiben': 'Cancelamento',
    'datei.pdf': 'Visao-geral-assinaturas',

    // --- Carta de cancelamento: janela ---
    'brief.titel': 'Carta de cancelamento – {name}',
    'brief.probeHinweis': 'Seu período de teste termina em <strong>{datum}</strong>. Cancele antes, senão a assinatura passa a ser cobrada.',
    'brief.jederzeitHinweis': 'Esta assinatura pode ser cancelada a qualquer momento. Cancele antes do próximo pagamento em <strong>{datum}</strong> para que nada mais seja cobrado.',
    'brief.fristHinweis': 'Para que o cancelamento chegue a tempo, o fornecedor deve recebê-lo até <strong>{datum}</strong>.',
    'brief.absender': 'Seus dados de remetente:',
    'brief.absenderKurz': '{name}, {ort} (alterar)',
    'brief.bitteAusfuellen': 'preencha, por favor',
    'brief.feldName': 'Nome',
    'brief.feldNamePlatzhalter': 'Maria Silva',
    'brief.feldStrasse': 'Rua e número',
    'brief.feldStrassePlatzhalter': 'Rua Exemplo, 1',
    'brief.feldPlzOrt': 'CEP e cidade',
    'brief.feldPlzOrtPlatzhalter': '12345-000 Cidade',
    'brief.feldEmail': 'E-mail',
    'brief.feldEmailHinweis': '(opcional, para a confirmação)',
    'brief.optional': 'opcional',
    'brief.merkHinweis': 'Fica salvo neste aparelho e é preenchido automaticamente da próxima vez.',
    'brief.merkFehler': 'Não foi possível salvar neste aparelho. Da próxima vez, preencha novamente.',
    'brief.tipp': 'Dica: em “Editar” você pode adicionar à assinatura {liste}. Assim essas informações aparecem automaticamente na carta.',
    'brief.tipp.eins': 'Dica: em “Editar” você pode adicionar à assinatura {liste}. Assim essa informação aparece automaticamente na carta.',
    'brief.eigeneAnschrift': 'Atenção: o seu próprio endereço está salvo como fornecedor. Ele foi omitido na carta. Informe o endereço do fornecedor na assinatura, em “Editar”.',
    'brief.tippAnschrift': 'o endereço do fornecedor',
    'brief.tippVertragsnummer': 'o número do contrato',
    'brief.tippKundennummer': 'o número de cliente',
    'brief.einschreiben': 'Por carta registrada',
    'brief.einschreibenHinweis': '(indica isso na carta)',
    'brief.schreiben': 'Sua carta',
    'brief.schreibenHinweis': '(você ainda pode ajustá-la aqui)',
    'brief.kopieren': 'Copiar para a área de transferência',
    'brief.teilen': 'Compartilhar em PDF',
    'brief.markieren': 'Marcar assinatura como cancelada',
    'brief.kopiert': 'Copiado para a área de transferência.',
    'brief.kopierenFehler': 'Não foi possível copiar. Selecione o texto e copie-o manualmente.',
    'brief.gespeichert': 'Salvo como: {pfad}',
    'brief.speichernFehler': 'Não foi possível salvar. Tente novamente.',

    // --- Carta de cancelamento: texto (neutro, sem referência à lei alemã) ---
    'brief.platzhalterName': '[Seu nome]',
    'brief.platzhalterStrasse': '[Rua e número]',
    'brief.platzhalterPlzOrt': '[CEP e cidade]',

    // --- Aviso ao iniciar e notificações ---
    'hinweis.titel': 'O prazo de cancelamento termina em breve',
    'hinweis.zeile': 'cancelar até {datum}',
    'hinweis.zeileProbe': 'teste termina em {datum}',
    'mitteilung.fristTitel': 'Prazo de cancelamento',
    'mitteilung.fristText': '{name}: o cancelamento só é possível até {datum}.',
    'mitteilung.endeTitel': 'Fim do contrato',
    'mitteilung.endeText': '{name} termina hoje.',
    'mitteilung.probeTitel': 'O teste termina em breve',
    'mitteilung.probeText': '{name}: o teste termina em {datum} – cancele agora, senão a assinatura passa a ser cobrada.',

    // --- Visão geral em PDF ---
    'pdf.titel': 'Visão geral das assinaturas',
    'pdf.untertitel': 'Abo-Warner Pro · criado em {datum} · {anzahl}',
    'pdf.spalteAbo': 'Assinatura',
    'pdf.spalteKosten': 'Custo',
    'pdf.spalteTurnus': 'Frequência',
    'pdf.spalteZahlung': 'Próximo pagamento',
    'pdf.spalteKuendigung': 'Cancelar até',
    'pdf.spalteStatus': 'Status',
    'pdf.jederzeit': 'a qualquer momento',
    'pdf.laeuft': 'ativa',
    'pdf.probe': 'Teste até {datum}',
    'pdf.gekuendigtZum': 'cancelada, termina em {datum}',
    'pdf.beendet': 'encerrada ({datum})',
    'pdf.gekuendigt': 'cancelada',
    'pdf.leer': 'Nenhuma assinatura salva.',
    'pdf.summe': 'Total das assinaturas ativas ({anzahl}):',
    'pdf.proMonat': 'por mês: {betrag}',
    'pdf.proJahr': 'por ano: {betrag}',
    'pdf.hinweis': 'Assinaturas canceladas são incluídas até o fim do contrato.',
    'pdf.fremdwaehrung': ' Outras moedas são convertidas em {waehrung} por uma taxa de referência (aprox.).',
    'pdf.seite': 'Página {seite} de {anzahl}',
    'pdf.fusszeile': 'Criado com Abo-Warner Pro – todas as informações sem garantia, com base nos seus próprios dados.',

    // --- Idioma ---
    'sprache.titel': 'Idioma e moeda',
    'sprache.auto': 'Automático (idioma do aparelho)',
    'sprache.uebernehmen': 'Aplicar',
    'waehrung.titel': 'Moeda principal',
    'waehrung.hinweis': 'Usada nos totais. Assinaturas em outras moedas são convertidas por uma taxa fixa de referência (novembro de 2026, “aprox.”). Suas assinaturas não são alteradas.',
    'waehrung.auto': 'Automática ({code})',

    // --- Rodapé, textos legais, contato ---
    'fuss.datenschutz': 'Privacidade',
    'fuss.impressum': 'Informações legais',
    'fuss.kontakt': 'Contato',
    // Ab 2.2.0 (Auftrag 2): Bestätigung da?, Ersparnis, Kündigung zurücknehmen, Weiterempfehlen
    'karte.bestaetigt': 'Confirmação recebida',
    'zuruecknehmen.knopf': 'Desfazer cancelamento',
    'zuruecknehmen.titel': 'Desfazer o cancelamento?',
    'zuruecknehmen.text': '“{name}” volta a contar como em andamento. A data de término e a marcação “Confirmação recebida” são removidas, e a economia deixa de contar.',
    'zuruecknehmen.ja': 'Desfazer',
    'zuruecknehmen.nein': 'Manter o cancelamento',
    'gekuendigt.gespeichertTitel': 'Salva como cancelada',
    'gekuendigt.sparst': 'Você economiza {betrag} por ano.',
    'gekuendigt.sparstAb': 'A partir do fim do contrato, em {datum}, você vai economizar {betrag} por ano.',
    'gekuendigt.nachfrage': 'Daqui a {anzahl} dias, o app vai perguntar se a confirmação do cancelamento chegou.',
    'ersparnis.summe': 'Com os seus {anzahl} cancelamentos, você economiza {betrag} por ano.',
    'ersparnis.summe.eins': 'Com o seu cancelamento, você economiza {betrag} por ano.',
    'ersparnis.summeLaufend': 'Com os seus {anzahl} cancelamentos, você vai pagar {betrag} a menos por ano quando todos os contratos cancelados tiverem terminado.',
    'ersparnis.summeLaufend.eins': 'Com o seu cancelamento, você vai pagar {betrag} a menos por ano quando o contrato terminar.',
    'nachfrage.titel': 'A confirmação do cancelamento chegou?',
    'nachfrage.text': 'Em {datum}, você marcou “{name}” como cancelada. O fornecedor já confirmou o cancelamento?',
    'nachfrage.ja': 'Sim',
    'nachfrage.nein': 'Não',
    'nachfrage.spaeter': 'Mais tarde',
    'nachfass.titel': 'Pedido de confirmação – {name}',
    'nachfass.hinweis': 'Envie esta carta para o fornecedor. O app vai perguntar de novo daqui a 14 dias.',
    'datei.nachfass': 'Pedido-confirmacao-cancelamento',
    'mitteilung.bestaetigungTitel': 'Confirmação do cancelamento',
    'mitteilung.bestaetigungText': '{name}: a confirmação do seu cancelamento já chegou?',
    'empfehlen.knopf': 'Recomendar o app',
    'empfehlen.titel': 'Abo-Warner Pro',
    'empfehlen.text': 'Eu acompanho minhas assinaturas e contratos com o Abo-Warner Pro: prazos de cancelamento, custos e cartas de cancelamento prontas. Tudo fica no celular.',
    'bewerten.knopf': 'Avaliar o app',
    'bewerten.fehlerTitel': 'Não foi possível abrir a loja',
    'bewerten.fehlerText': 'A página do Abo-Warner Pro na loja não abre agora. Você também pode encontrar o app pesquisando na loja.',
    'fuss.von': 'Um produto da AppVektor',
    'rechtlich.datenschutz': 'Política de privacidade',
    'rechtlich.impressum': 'Informações legais',
    'rechtlich.kontakt': 'Contato',
    'kontakt.ueberschrift': 'Dúvidas, sugestões ou solicitações sobre privacidade',
    'kontakt.schreib': 'Escreva para nós por e-mail:',
    'kontakt.kopieren': 'Copiar endereço',
    'kontakt.kopiert': 'Endereço copiado.',
    'kontakt.kopierenFehler': 'Não é possível copiar. Selecione o endereço e copie-o manualmente.',
    'kontakt.keinMailProgramm': 'Se nenhum app de e-mail abrir, copie o endereço e escreva para nós pelo seu serviço de e-mail habitual.',
    'kontakt.telefon': 'Telefone: +49 421 9899 1701',

    'datenschutz.inhalt': `
                <p class="rechtlich-sprachhinweis">Em caso de dúvida, prevalece a versão alemã.</p>

                <h3>1. Responsável</h3>
                <p>
                    AppVektor, proprietário: Jens Hübeler<br>
                    c/o Flexdienst – #21882, Kurt-Schumacher-Str. 74<br>
                    67663 Kaiserslautern, Alemanha<br>
                    E-mail: kontakt@appvektor.com<br>
                    Telefone: +49 421 9899 1701
                </p>

                <h3>2. Finalidade do tratamento e dados tratados</h3>
                <p>O Abo-Warner Pro trata apenas os dados que você mesmo informa (nome da assinatura, custo, categoria, datas de pagamento e prazos de aviso prévio e, se você os informar, número do contrato, número de cliente, endereço do fornecedor e seus dados de remetente para a carta de cancelamento). Esses dados ficam salvos apenas localmente na área privada do app no seu aparelho: as assinaturas em um arquivo e seus dados de remetente no armazenamento local do app. Ali o app também mantém automaticamente uma cópia de segurança desse arquivo para restaurar suas assinaturas se o arquivo for danificado. O app não transmite esses dados ao fornecedor do app nem a terceiros.</p>
                <p><strong>Ler de uma foto (opcional):</strong> somente quando você toca em “Ler de uma foto” e depois em “Tirar foto” ou “Escolher imagem” o app abre a câmera ou o seletor de imagens do seu aparelho; só então o seu aparelho pode pedir permissão. A imagem é analisada exclusivamente no seu aparelho (iPhone: reconhecimento de texto “Vision” da Apple, que faz parte do sistema operacional<span data-nur="android">; Android: o reconhecimento de texto Tesseract incluído no app</span>). Ela não é salva nem transmitida; arquivos temporários são excluídos após a leitura. Os dados reconhecidos são apenas sugeridos no formulário e só são salvos quando você mesmo toca em “Salvar assinatura”. Nada é transmitido ao fornecedor do app nem a terceiros.</p>
                <p><strong>Compra no app (opcional):</strong> se você comprar o Pro, a compra é processada pela Apple (App Store)<span data-nur="android"> ou pelo Google (Google Play)</span>; vale a respectiva política de privacidade. Para isso, o app consulta no seu aparelho a App Store<span data-nur="android"> ou o Google Play</span> para saber se existe uma compra.<span data-nur="ios"> No iPhone, ele verifica com o recibo da Apple qual versão do app você baixou primeiro e, na primeira abertura, se já há itens de uma versão anterior.</span><span data-nur="android"> No Android, ele verifica desde quando o app está instalado e se já havia uma versão anterior no aparelho.</span> No seu aparelho fica salvo apenas o status do Pro: se o Pro está desbloqueado, por qual motivo (compra ou versão anterior), se o aviso único de agradecimento já foi mostrado, quando esse status foi criado e um número sequencial.<span data-nur="ios"> No iPhone, também: se a Apple confirmou a versão anterior, se o status vem da versão 2.1.0 e se o app ou a compra vêm do ambiente de testes da Apple.</span><span data-nur="android"> No Android, também: se a busca por uma versão anterior já foi feita, se o Google Play já respondeu, quantas vezes seguidas o Google Play não encontrou uma compra salva, quando isso foi contado pela última vez (medido pelo tempo de funcionamento e pelas reinicializações do aparelho, não pela data e hora) e a qual instalação esse status pertence (data da instalação). Para essa busca, o app no Android registra uma única vez o que encontrou ao ser aberto pela primeira vez a partir da versão 2.2.1: a data da instalação e da última atualização, se o app já tinha sido aberto antes e se já havia itens de uma versão anterior.</span> O app não transmite dados à AppVektor; da Apple<span data-nur="android"> ou do Google</span>, a AppVektor recebe apenas as informações da compra que são repassadas aos fornecedores de apps.<span data-nur="android"> No Android, a interface de compra do Google contém um serviço de registro do Google; o app não tem permissão de acesso à internet, por isso esse serviço não consegue enviar nada a partir do app.</span></p>

                <p><strong>Backups (opcional):</strong> se você tocar em “Criar backup” ou “Backup por e-mail”, o app cria no seu aparelho um arquivo com todos os seus cadastros, incluindo número do contrato, número de cliente e endereço do fornecedor. Com “Backup por e-mail”, o app passa esse arquivo como anexo para o app de e-mail do seu aparelho ou, se não houver nenhum, para o menu de compartilhamento.<span data-nur="android"> No Android, o app mostra para isso os apps de e-mail do seu aparelho com nome e ícone para você escolher. Ele lê essas informações só para a escolha e não as guarda.</span> O app não envia nada sozinho. Você decide no seu app de e-mail se o e-mail é enviado e para quem. Se você o enviar, o seu provedor de e-mail o transmite e ele fica depois na sua caixa de e-mail (por exemplo, na pasta “Enviados”) até você apagá-lo; para isso vale a política de privacidade do seu provedor de e-mail. A AppVektor não recebe o arquivo. Para poder lembrar você de fazer backup, o app guarda localmente apenas quando e de que forma foi feito o último backup, quando algo foi alterado pela última vez, desde quando existem cadastros e se você escolheu “Mais tarde”.<span data-nur="android"> No Android, depois de abrir um app de e-mail ou outro app, o app pergunta se você enviou ou salvou o backup. Até você responder, ele guarda para isso apenas a forma e o momento.</span></p>

                <p><strong>Cancelamentos, confirmação e economia:</strong> quando você marca um item como cancelado, o app também salva nele o dia em que você fez isso, se a confirmação do cancelamento chegou e quando vai perguntar de novo. Se você excluir um item cancelado, o app guarda no armazenamento local apenas o valor, a moeda, a frequência, a data de término e um número interno desse cancelamento (sem o nome), para que a economia continue contando. Essas informações também ficam no arquivo de backup. Elas não são transmitidas.</p>
                <p><strong>Pedido de avaliação (só iPhone):</strong> de vez em quando, o app pergunta, pela interface da Apple, se a Apple deve mostrar a janela de avaliação da App Store. Quem decide se ela aparece é a Apple. Se você avaliar o app, a Apple trata a avaliação conforme a política de privacidade dela; o app não fica sabendo se nem como você avaliou. No armazenamento local do app fica salvo apenas quando foi feito o último pedido.</p>
                <p><strong>Recomendar o app (opcional):</strong> o botão “Recomendar o app” abre o menu de compartilhamento do seu aparelho com um texto curto e o endereço abo-warner-pro.com. Você decide se e para quem envia; o app não fica sabendo e não transmite nada por conta própria. O botão “Avaliar o app” só abre a página do app na App Store<span data-nur="android"> ou no Google Play</span>; o que você fizer lá é tratado pela Apple<span data-nur="android"> ou pelo Google</span> conforme a respectiva política de privacidade, e o app não fica sabendo.</p>

                <h3>3. Registros de servidor, hospedagem e serviços externos</h3>
                <p>A AppVektor não opera nenhum servidor que receba dados do app; por isso, a AppVektor não possui registros de servidor sobre o seu uso do app. As fontes usadas pelo app ficam salvas localmente no app; o app não carrega conteúdo de servidores externos. Não há serviços de análise, rastreamento ou publicidade integrados. Se você obtiver o app em uma loja de aplicativos (por exemplo, Apple App Store<span data-nur="android"> ou Google Play</span>), o operador da loja trata os dados resultantes sob sua própria responsabilidade.</p>
                <p>No final do app há um link para appvektor.com. Se você tocar nele, o site abre no navegador do seu aparelho; lá vale a política de privacidade do site. O próprio app não transmite nenhum dado nesse processo.</p>

                <p><strong>Backup do aparelho:</strong> se você ativou o backup do aparelho da Apple (backup do iCloud)<span data-nur="android"> ou do Google (backup do Android)</span>, o seu aparelho também pode incluir dados do app. Isso é feito pelo sistema operacional na sua própria conta; a AppVektor não tem acesso. Você pode desativar esse backup nas configurações do aparelho.</p>

                <h3>4. Sem análise e sem rastreamento</h3>
                <p>O Abo-Warner Pro não usa cookies, software de análise nem rastreamento de usuários.</p>

                <h3>5. Prazo de armazenamento</h3>
                <p>Seus dados ficam salvos localmente até que você os exclua ou altere no app, ou até que você desinstale o app. A cópia de segurança automática é atualizada a cada alteração. Se você restaurar um backup, o app mantém no aparelho a lista anterior de assinaturas até a próxima restauração. Se o arquivo de assinaturas estava danificado, o arquivo danificado é guardado no aparelho até que você desinstale o app. Aos dados de um backup do aparelho se aplicam as regras da Apple<span data-nur="android"> ou do Google</span>. Um backup enviado por e-mail fica na sua caixa de e-mail até você apagá-lo lá; desinstalar o app não o apaga. A economia guardada de cancelamentos excluídos fica no armazenamento local do app até você desinstalá-lo.</p>

                <h3>6. Seus direitos</h3>
                <p>Como o app salva todos os dados exclusivamente no seu aparelho, você pode exercer a qualquer momento seus direitos de acesso, retificação e exclusão (art. 15, 16 e 17 do RGPD) diretamente pelas funções “Editar”, “Excluir” e “Criar backup” (em “Proteger seus dados”) do app. Para outras solicitações, use o endereço de contato indicado nas informações legais. Você também tem o direito de apresentar uma reclamação a uma autoridade de proteção de dados (art. 77 do RGPD).</p>

                <h3>7. Contato para questões de privacidade</h3>
                <p>Para solicitações sobre privacidade ou para exercer seus direitos, você pode nos contatar em kontakt@appvektor.com ou pelo telefone +49 421 9899 1701.</p>
            `,

    'impressum.inhalt': `
                <p class="rechtlich-sprachhinweis">Em caso de dúvida, prevalece a versão alemã.</p>

                <h3>Informações conforme o § 5 DDG (Lei alemã de serviços digitais)</h3>
                <p>
                    AppVektor<br>
                    Proprietário: Jens Hübeler<br>
                    c/o Flexdienst – #21882<br>
                    Kurt-Schumacher-Str. 74<br>
                    67663 Kaiserslautern<br>
                    Alemanha
                </p>

                <h3>Contato</h3>
                <p>
                    E-mail: kontakt@appvektor.com<br>
                    Telefone: +49 421 9899 1701
                </p>

                <h3>Responsável pelo conteúdo conforme o § 18, n.º 2 MStV (Tratado estadual alemão sobre mídia)</h3>
                <p>Jens Hübeler, c/o Flexdienst – #21882, Kurt-Schumacher-Str. 74, 67663 Kaiserslautern, Alemanha</p>
            `,

    'hilfe.titel': 'Ajuda',
    'hilfe.inhalt': `
                <p class="hilfe-einleitung">Toque em uma pergunta para ver a resposta.</p>

                <details class="hilfe-frage">
                    <summary>Tenho um celular novo. E agora?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>No celular antigo: bem no final, em “Proteger seus dados”, toque em “Backup por e-mail” e envie o e-mail para você mesmo. Se não tiver mais o celular antigo, veja “Meus dados sumiram. E agora?”.</li>
                            <li>No celular novo: instale o Abo-Warner Pro, abra o e-mail e salve o arquivo anexado.</li>
                            <li>Se você tem o Pro, toque primeiro em “Restaurar compras”, bem no final do app. Mais em “Grátis ou Pro?”.</li>
                            <li>Depois toque em “Restaurar backup” e escolha o arquivo. Se ele tiver mais itens do que os gratuitos, você precisa do Pro para isso.</li>
                        </ol>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Meus dados sumiram. E agora?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Procure no seu e-mail uma mensagem com “Abo-Warner Pro: backup” no assunto. Ou procure nos seus arquivos um arquivo que comece com “abo-warner-export”.</li>
                            <li>Salve o arquivo no celular. Depois, no app, toque bem no final em “Restaurar backup” e escolha o arquivo.</li>
                        </ol>
                        <p>Não encontrou nenhum backup? Então, infelizmente, ninguém consegue recuperar suas assinaturas, nem nós: elas estavam apenas no seu celular.</p>
                        <p>Se você configurou o celular a partir de um backup do aparelho (iCloud<span data-nur="android"> ou Google</span>), elas podem já ter voltado.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Como protejo meus dados?</summary>
                    <div class="hilfe-antwort">
                        <p>Suas assinaturas ficam apenas neste celular: se você apagar o app ou perder o celular, elas se perdem. Bem no final, em “Proteger seus dados”, você encontra:</p>
                        <ul>
                            <li><strong>Backup por e-mail:</strong> passa o backup como anexo para o seu app de e-mail, para você enviar para você mesmo. O arquivo contém os dados dos seus contratos e depois fica na sua caixa de e-mail.</li>
                            <li><strong>Criar backup:</strong> salva todas as assinaturas em um arquivo (terminado em .json), por exemplo, na sua nuvem. <strong>Restaurar backup</strong> carrega esse arquivo de novo, por exemplo, em um celular novo, e substitui as assinaturas do celular.</li>
                            <li><strong>Visão geral em PDF:</strong> apenas para ler, imprimir ou compartilhar. Não é um backup: não é possível restaurar nada a partir do PDF.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>O que posso cadastrar?</summary>
                    <div class="hilfe-antwort">
                        <p>Tudo o que você paga regularmente, não só assinaturas de streaming: por exemplo, aluguel, luz, celular, seguro ou academia. Pagamento mensal, trimestral, semestral ou anual.</p>
                        <p>Também períodos de teste: ative “Período de teste” e escolha quando o teste termina. O cartão mostrará “Teste termina em …”.</p>
                        <p>Em “Mais informações”, você pode informar o número do contrato, o número de cliente e o endereço do fornecedor. Eles aparecerão automaticamente na sua carta de cancelamento.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Como adiciono algo?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Toque em “Nova assinatura” e informe o nome, o custo e a frequência de pagamento (com que frequência você paga). Depois, escolha a data do próximo pagamento.</li>
                            <li>Informe o prazo de aviso prévio do seu contrato: um número e dias, semanas ou meses. Ou escolha “Cancele quando quiser”.</li>
                            <li>Toque em “Salvar assinatura”. Você pode alterar tudo depois com “Editar” no cartão.</li>
                        </ol>
                        <p>É mais rápido com “Ler de uma foto”: tire uma foto de uma fatura ou confirmação de contrato, ou escolha uma captura de tela. O app lê a imagem apenas no seu celular, não a salva e sugere os dados que reconhece para você conferir.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Como cancelo?</summary>
                    <div class="hilfe-antwort">
                        <ol>
                            <li>Toque em “Cancelar contrato” no cartão.</li>
                            <li>O app escreve para você uma carta de cancelamento pronta. Seu nome e seu endereço você só precisa informar uma vez.</li>
                            <li>Copie a carta ou compartilhe-a em PDF e envie-a você mesmo ao fornecedor, pois o app não envia nada sozinho. De preferência com comprovante, por exemplo, e-mail com confirmação de recebimento ou carta registrada.</li>
                            <li>Toque em “Marcar assinatura como cancelada” e escolha o fim do contrato. Até lá, a assinatura fica na lista, porque você ainda paga.</li>
                        </ol>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Quando o app me avisa?</summary>
                    <div class="hilfe-antwort">
                        <ul>
                            <li><strong>Prazo de cancelamento:</strong> 7 dias antes de terminar, com uma notificação e ao abrir o app, e o cartão fica vermelho. Com “Cancele quando quiser”, o app não lembra você de nenhum prazo.</li>
                            <li><strong>Período de teste:</strong> 3 dias antes de o teste terminar, também com “Cancele quando quiser”. <strong>Assinatura cancelada:</strong> no último dia: “… termina hoje.”</li>
                            <li><strong>Backup:</strong> ao abrir o app, se o seu último backup tiver 60 dias e você tiver alterado algo desde então. Se nenhum backup estiver registrado, no mínimo 60 dias depois do seu primeiro cadastro.</li>
                        </ul>
                        <p>As notificações só aparecem se você permitir. Depois de um cancelamento, o app pergunta após 14 dias se a confirmação chegou (veja “O que acontece depois de cancelar?”).</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Grátis ou Pro?</summary>
                    <div class="hilfe-antwort">
                        <p>Até {grenze} assinaturas ou contratos são grátis, com todas as funções, e para mais existe o Pro, uma compra única, não uma assinatura. “Desbloquear sem limite” e “Restaurar compras” ficam bem no final, em “Proteger seus dados”.</p>
                        <ul>
                            <li><strong>Comprou o Pro no app:</strong> toque em “Restaurar compras” em qualquer aparelho, com a mesma Conta Apple<span data-nur="android"> ou Conta do Google</span> usada na compra. O Pro termina após reembolso<span data-nur="android"> ou, no Android, usando sempre outra Conta do Google</span>: seus itens ficam<span data-nur="android">, e com a conta certa volta imediatamente</span>.</li>
                            <li><strong>Já tinha o app antes da mudança:</strong> você tem o Pro automaticamente após uma atualização, ou com “Restaurar compras” depois de reinstalar no iPhone. Se mesmo assim ele faltar, escreva para kontakt@appvektor.com com o seu comprovante de compra<span data-nur="ios"> (número do pedido da Apple)</span> e nós vamos ajudar você.</li>
                            <li data-nur="android"><strong>Android:</strong> com backup do Google, o Pro costuma voltar no celular novo, senão o app não sabe que você o tinha antes da mudança. Sem o Pro, escreva para kontakt@appvektor.com com o seu comprovante de compra: o número do pedido do Google Play (começa com “GPA.”).</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>O que acontece depois de cancelar?</summary>
                    <div class="hilfe-antwort">
                        <ul>
                            <li><strong>Confirmação:</strong> 14 dias depois de “Marcar assinatura como cancelada”, o app pergunta ao abrir se a confirmação chegou, com uma notificação se você permitir. “Sim” coloca no cartão a marcação “Confirmação recebida” e “Mais tarde” pergunta de novo daqui a 7 dias.</li>
                            <li><strong>Sem confirmação:</strong> toque em “Não” e o app escreve uma carta pronta para você pedir a confirmação e a data de término do contrato. Daqui a 14 dias ele pergunta de novo.</li>
                            <li><strong>Economia:</strong> abaixo dos totais, você vê quanto economiza por ano com os seus cancelamentos (o custo anual das assinaturas canceladas). Se um contrato cancelado ainda estiver em andamento, você vê quanto vai pagar a menos quando todos tiverem terminado.</li>
                            <li><strong>Se desistir de cancelar:</strong> toque em “Editar” e depois em “Desfazer cancelamento”. Você pode marcar ou desmarcar “Confirmação recebida” no cartão a qualquer momento.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>O que significa o prazo de aviso prévio?</summary>
                    <div class="hilfe-antwort">
                        <p>O prazo de aviso prévio indica com quanta antecedência ao próximo pagamento o seu cancelamento precisa chegar ao fornecedor. Você o encontra no seu contrato.</p>
                        <p>Informe-o como está escrito lá: digite o número e escolha ao lado dias, semanas ou meses (para “3 meses”, 3 e “Meses”). O app calcula com meses reais do calendário e mostra em cada cartão “Cancelar até …”, depois a próxima possibilidade.</p>
                        <p>Se a assinatura pode ser cancelada a qualquer momento (por exemplo, muitos serviços de streaming), escolha “Cancele quando quiser” em vez de um número. O cartão fica verde e o app só avisa sobre o fim de um período de teste.</p>
                        <p>Se você não sabe o prazo, consulte seu contrato em vez de escolher “Cancele quando quiser”.</p>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>O que significam vermelho, amarelo e verde?</summary>
                    <div class="hilfe-antwort">
                        <ul class="hilfe-farben">
                            <li><span class="hilfe-punkt rot" aria-hidden="true"></span><strong>Vermelho:</strong> faltam 7 dias ou menos para a data-limite de cancelamento, e no início desses 7 dias você recebe uma notificação. Aja agora se não quiser mais a assinatura.</li>
                            <li><span class="hilfe-punkt gelb" aria-hidden="true"></span><strong>Amarelo:</strong> faltam 30 dias ou menos.</li>
                            <li><span class="hilfe-punkt gruen" aria-hidden="true"></span><strong>Verde:</strong> faltam mais de 30 dias, ou a assinatura pode ser cancelada a qualquer momento.</li>
                            <li><span class="hilfe-punkt grau" aria-hidden="true"></span><strong>Etiqueta cinza “Cancelada, termina em …”:</strong> até essa data, o cartão fica no lugar de sempre, porque você ainda paga. Depois, ele fica mais claro e vai para o final da lista.</li>
                        </ul>
                    </div>
                </details>

                <details class="hilfe-frage">
                    <summary>Em que moeda aparecem os totais?</summary>
                    <div class="hilfe-antwort">
                        <p>Na sua moeda principal, que o app sugere de acordo com as suas assinaturas e o seu país. Você pode alterá-la no globo no canto superior direito.</p>
                        <p>Assinaturas em outras moedas são convertidas por uma taxa fixa de referência, com “aprox.” na frente. O app não busca taxas na internet.</p>
                    </div>
                </details>

                <p class="hilfe-schluss"><strong>Ainda tem dúvidas?</strong> Toque em “Contato” no final e escreva para nós.</p>
            `
};
