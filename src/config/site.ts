/**
 * Configurazione unica del sito: sostituire i valori segnaposto con i dati reali.
 */
export const site = {
  name: 'Alfredo Tuttofare',
  tagline: 'Serramenti, fabbro, legno e manutenzione: un solo professionista per la tua casa.',
  phone: '+39 333 123 4567',
  whatsapp: '393331234567', // formato internazionale, senza + né spazi
  email: 'info@alfredotuttofare.it',
  address: 'Via Varese 1, 00100 Carnago (VA)',
  hours: 'Lun–Sab 8:00–18:00',
  serviceArea: 'Varese e Milano provincia (raggio di 50 km)',
  // Mappa della zona servita (Google Maps embed, nessuna API key richiesta)
  mapQuery: 'Carnago, Italia',
  mapZoom: 9,
  photos: {
    portrait: '/images/ritratto.svg', // TODO: sostituire con foto in abiti civili
    atWork: '/images/al-lavoro.svg', // TODO: sostituire con foto al lavoro
  },
  /**
   * Recensioni Google — TO BE (non implementate).
   * Predisposto solo il flag e i parametri; vedi src/lib/reviews.ts.
   */
  reviews: {
    enabled: false,
    placeId: '', // oppure env GOOGLE_PLACE_ID
    maxItems: 6,
  },
};

export const mainServices = [
  { title: 'Serramenti', text: 'Produzione, fornitura e installazione di infissi in PVC, legno, alluminio e legno-alluminio.' },
  { title: 'Fabbro', text: 'Cancelli, ringhiere, grate e strutture in ferro: lavorazione e saldatura su misura.' },
  { title: 'Lavori in legno', text: 'Porte, scuri, pergolati e piccoli arredi realizzati e riparati con cura artigianale.' },
  { title: 'Manutenzione civile', text: 'Piccoli lavori murari, idraulici ed elettrici e riparazioni quotidiane.' },
];
