// Foto delle città, prese da Wikipedia (gratis e senza chiave).

// Per le città più famose mostriamo il loro monumento più conosciuto:
// a sinistra la città ("nome,paese"), a destra il titolo della pagina Wikipedia del monumento.
const LANDMARKS = {
  'Roma,IT': 'Colosseo',
  'Milano,IT': 'Duomo di Milano',
  'Palermo,IT': 'Teatro Massimo Vittorio Emanuele',
  'Napoli,IT': 'Maschio Angioino',
  'Firenze,IT': 'Cattedrale di Santa Maria del Fiore',
  'Venezia,IT': 'Piazza San Marco',
  'Torino,IT': 'Mole Antonelliana',
  'Pisa,IT': 'Torre di Pisa',
  'Londra,GB': 'Big Ben',
  'Parigi,FR': 'Torre Eiffel',
  'New York,US': 'Statua della Libertà',
  'Tokyo,JP': 'Torre di Tokyo',
  'Barcellona,ES': 'Sagrada Família',
  'Madrid,ES': 'Palazzo reale di Madrid',
  'Berlino,DE': "Porta di Brandeburgo",
  'Atene,GR': 'Acropoli di Atene',
  'Mosca,RU': 'Piazza Rossa',
  'Sydney,AU': 'Sydney Opera House',
  'Rio de Janeiro,BR': 'Cristo Redentore',
  'Il Cairo,EG': 'Piramidi di Giza',
}

// Memoria delle foto già cercate (come in weather.js): { "Roma,IT": promise }
const cache = {}

// Restituisce (tramite promise) l'indirizzo della foto, oppure null se non c'è
export function getCityPhoto(name, country) {
  const key = `${name},${country}`
  if (!cache[key]) {
    // Se la città è nella lista usiamo il monumento, altrimenti la pagina della città
    const title = LANDMARKS[key] || name
    cache[key] = fetchPhoto(title)
  }
  return cache[key]
}

async function fetchPhoto(title) {
  // API di Wikipedia: "dammi l'immagine principale (larga 800px) della pagina con questo titolo"
  // origin=* serve per poterla chiamare dal browser; redirects=1 segue i rimandi (es. "Roma" → "Roma")
  const url =
    'https://it.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1' +
    `&prop=pageimages|pageprops&piprop=thumbnail&pithumbsize=800&titles=${encodeURIComponent(title)}`
  try {
    const response = await fetch(url)
    if (!response.ok) return null
    const data = await response.json()
    // La risposta contiene le pagine dentro un oggetto: prendiamo la prima
    const page = Object.values(data.query.pages)[0]
    // Le pagine di "disambiguazione" (es. "Naples": un elenco di città diverse) non vanno bene
    if (page.pageprops && 'disambiguation' in page.pageprops) return null
    return page.thumbnail ? page.thumbnail.source : null
  } catch {
    return null // niente internet o errore: useremo la "cartolina" di riserva
  }
}
