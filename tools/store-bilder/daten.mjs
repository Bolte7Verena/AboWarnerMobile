// Gestellte Uhr: AWP_BILD_HEUTE=JJJJ-MM-TT verschiebt "heute" für die Musterdaten (und in lauf.mjs für die App im Browser).
const GESTELLT = process.env.AWP_BILD_HEUTE ? new Date(process.env.AWP_BILD_HEUTE + 'T12:00:00') : null;
if (GESTELLT && isNaN(GESTELLT)) throw new Error('AWP_BILD_HEUTE ungültig');
export const VERSATZ = GESTELLT ? GESTELLT.getTime() - Date.now() : 0;
const heute = new Date(Date.now() + VERSATZ); heute.setHours(0, 0, 0, 0);
export const iso = (tage) => { const d = new Date(heute); d.setDate(d.getDate() + tage); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const monate = (n) => ({ kuendigungsfristTage: n * 30, kuendigungsfristEinheit: 'monate', kuendigungsfristAnzahl: n });
const wochen = (n) => ({ kuendigungsfristTage: n * 7, kuendigungsfristEinheit: 'wochen', kuendigungsfristAnzahl: n });
const tage = (n) => ({ kuendigungsfristTage: n });
const bau = (t) => [
  ['gym', 'Monatlich', 'Sport', 5, monate(1), { vertragsnummer: t.vnr, kundennummer: t.knr, vertragspartner: t.partner }],
  ['office', 'Jährlich', 'Software', 8, monate(1), {}],
  ['handy', 'Monatlich', 'Telekommunikation', 11, monate(1), {}],
  ['probe', 'Monatlich', 'Streaming', 13, tage(1), { probeabo: true, probeEndeAm: iso(6) }],
  ['musik', 'Monatlich', 'Musik', 17, tage(1), {}],
  ['film', 'Monatlich', 'Streaming', 20, tage(1), {}],
  ['strom', 'Monatlich', 'Energie', 24, wochen(6), {}],
  ['zeitung', 'Monatlich', 'Sonstiges', 27, monate(1), { gekuendigt: true, gekuendigtZum: iso(58) }],
  ['hausrat', 'Jährlich', 'Versicherung', 163, monate(3), {}]
].map(([k, turnus, kategorie, tg, frist, extra]) => ({ id: 'demo_' + k, name: t.abos[k][0], kosten: t.abos[k][1], waehrung: t.waehrung || 'EUR', turnus, kategorie, naechsteZahlung: iso(tg), ...frist, ...extra }));

const S = {
  de: {
    locale: 'de-DE', al: 'de-DE,de', vnr: 'V-123456', knr: 'K-98765',
    partner: 'Sportstudio Muster GmbH\nMitgliederservice\nMusterstraße 12\n12345 Musterstadt',
    abs: { name: 'Max Mustermann', strasse: 'Beispielweg 3', plzOrt: '12345 Musterstadt', email: 'max@example.com' },
    abos: { gym: ['Fitnessstudio', 29.90], office: ['Cloud-Speicher', 99], handy: ['Handyvertrag', 19.99], probe: ['Film-Streaming', 9.99], musik: ['Musik-Abo', 12.99], film: ['Serien-Abo', 14.99], strom: ['Stromvertrag', 86.50], zeitung: ['Zeitschrift', 12.99], hausrat: ['Hausratversicherung', 118.80] },
    neu: { name: 'Internetvertrag', kosten: '39,99' },
    foto: ['Musterfunk GmbH', 'Beispielweg 5', '12345 Beispielstadt', 'www.example.com', 'Kundennummer: K-45678', 'Vertragsnummer: V-778899', 'Mobilfunktarif, monatlich', 'Gesamtbetrag 24,99 €', 'Nächste Zahlung: {alt}']
  },
  en: {
    locale: 'en-US', al: 'en-US,en', waehrung: 'USD', vnr: 'C-123456', knr: 'A-98765',
    partner: 'Sample Gym Inc.\nMember Services\n12 Sample Street\nSample City, ST 12345',
    abs: { name: 'Jane Doe', strasse: '3 Example Road', plzOrt: 'Sample City, ST 12345', email: 'jane@example.com' },
    abos: { gym: ['Gym membership', 39.99], office: ['Cloud storage', 99.99], handy: ['Phone plan', 45.00], probe: ['Movie streaming', 11.99], musik: ['Music streaming', 11.99], film: ['TV streaming', 17.99], strom: ['Electricity', 118.50], zeitung: ['Magazine', 13.99], hausrat: ['Home insurance', 1140.00] },
    neu: { name: 'Home internet', kosten: '59.99' },
    foto: ['Sample Broadband Inc.', '5 Sample Street', 'Sample City, ST 12345', 'www.example.com', 'Customer number: K-45678', 'Contract number: V-778899', 'Monthly', 'Total $34.99', 'Next payment: {alt}']
  },
  es: {
    locale: 'es-ES', al: 'es-ES,es', vnr: 'C-123456', knr: 'S-98765',
    partner: 'Gimnasio Ejemplo S.L.\nAtención al cliente\nCalle Ejemplo 12\n12345 Ciudad Ejemplo',
    abs: { name: 'Ana García', strasse: 'Avenida Ejemplo 3', plzOrt: '12345 Ciudad Ejemplo', email: 'ana@example.com' },
    abos: { gym: ['Gimnasio', 29.90], office: ['Espacio en la nube', 99], handy: ['Tarifa móvil', 19.99], probe: ['Cine en streaming', 9.99], musik: ['Música en streaming', 12.99], film: ['Series en streaming', 14.99], strom: ['Contrato de luz', 86.50], zeitung: ['Revista', 12.99], hausrat: ['Seguro de hogar', 118.80] },
    neu: { name: 'Fibra óptica', kosten: '39,99' },
    foto: ['Telefonía Ejemplo S.L.', 'Calle Ejemplo 5', '12345 Ciudad Ejemplo', 'www.example.com', 'Número de cliente: K-45678', 'Número de contrato: V-778899', 'Mensual', 'Total a pagar 24,99 €', 'Próximo pago: {alt}']
  },
  fr: {
    locale: 'fr-FR', al: 'fr-FR,fr', vnr: 'C-123456', knr: 'A-98765',
    partner: 'Salle Exemple SARL\n12 rue Exemple\n12345 Ville Exemple',
    abs: { name: 'Marie Dupont', strasse: '3 avenue Exemple', plzOrt: '12345 Ville Exemple', email: 'marie@example.com' },
    abos: { gym: ['Salle de sport', 29.90], office: ['Stockage en ligne', 99], handy: ['Forfait mobile', 19.99], probe: ['Films en streaming', 9.99], musik: ['Musique en streaming', 12.99], film: ['Séries en streaming', 14.99], strom: ['Électricité', 86.50], zeitung: ['Magazine', 12.99], hausrat: ['Assurance habitation', 118.80] },
    neu: { name: 'Box Internet', kosten: '39,99' },
    foto: ['Téléphonie Exemple SARL', '5 rue Exemple', '12345 Ville Exemple', 'www.example.com', 'Numéro client : K-45678', 'Numéro de contrat : V-778899', 'Mensuel', 'Montant total 24,99 €', 'Prochain paiement : {alt}']
  },
  pt: {
    locale: 'pt-BR', al: 'pt-BR,pt', waehrung: 'BRL', vnr: 'C-123456', knr: 'A-98765',
    partner: 'Academia Exemplo Ltda.\nAtendimento ao cliente\nRua Exemplo, 12\n12345-000 Cidade Exemplo',
    abs: { name: 'Maria Silva', strasse: 'Avenida Exemplo, 3', plzOrt: '12345-000 Cidade Exemplo', email: 'maria@example.com' },
    abos: { gym: ['Academia', 119.90], office: ['Armazenamento na nuvem', 509.00], handy: ['Plano de celular', 59.90], probe: ['Filmes por streaming', 46.90], musik: ['Música por streaming', 23.90], film: ['Séries por streaming', 44.90], strom: ['Conta de luz', 187.50], zeitung: ['Revista', 26.90], hausrat: ['Seguro residencial', 468.00] },
    neu: { name: 'Internet fibra', kosten: '109,90' },
    foto: ['Telefonia Exemplo Ltda.', 'Rua Exemplo, 5', '12345-000 Cidade Exemplo', 'www.example.com', 'Número do cliente: K-45678', 'Número do contrato: V-778899', 'Mensal', 'Valor total R$ 89,90', 'Próximo pagamento: {alt}']
  }
};
for (const k in S) { S[k].liste = bau(S[k]); S[k].fotoZeilen = S[k].foto.map((z) => z.replace('{alt}', iso(21))); }
export default S;
