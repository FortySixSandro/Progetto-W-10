// Tutte le chiamate alle OpenWeatherMap API stanno qui.
// La chiave si legge dal file .env (vedi .env.example).
const API_KEY = import.meta.env.VITE_OWM_API_KEY
const BASE_URL = 'https://api.openweathermap.org'

async function fetchJson(url) {
  if (!API_KEY) {
    throw new Error('Manca la API key: aggiungila nel file .env (VITE_OWM_API_KEY).')
  }
  const response = await fetch(`${url}&appid=${API_KEY}`)
  if (!response.ok) {
    if (response.status === 401) throw new Error('API key non valida (o non ancora attiva).')
    if (response.status === 404) throw new Error('Città non trovata.')
    if (response.status === 429) throw new Error('Troppe richieste in poco tempo: riprova tra un minuto.')
    throw new Error('Errore nel caricamento dei dati meteo.')
  }
  return response.json()
}

// Memoria delle risposte già ricevute, per non chiedere la stessa cosa più volte.
// Il piano gratuito di OpenWeatherMap permette 60 richieste al minuto:
// senza questa memoria la home ne farebbe 16 a ogni apertura.
const cache = {} // { url: { time, promise } }
const TEN_MINUTES = 10 * 60 * 1000 // in millisecondi

function getJson(url) {
  const saved = cache[url]
  // Se l'abbiamo già chiesto da meno di 10 minuti, riusiamo la stessa risposta
  if (saved && Date.now() - saved.time < TEN_MINUTES) {
    return saved.promise
  }
  const promise = fetchJson(url)
  cache[url] = { time: Date.now(), promise }
  // Gli errori non li ricordiamo: la prossima volta riproviamo davvero
  promise.catch(() => delete cache[url])
  return promise
}

// Geocoding: dal nome della città alla lista di città possibili con quel nome
// (la usa la pagina di ricerca per far scegliere all'utente quella giusta)
export function searchCities(query) {
  return getJson(`${BASE_URL}/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5`)
}

// Geocoding "al contrario": dalle coordinate (latitudine e longitudine) alla città.
// Serve per il bottone "La mia posizione": il browser ci dà le coordinate, noi cerchiamo la città.
export function cityFromCoordinates(lat, lon) {
  return getJson(`${BASE_URL}/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1`)
}

// Meteo attuale.
// city è il nome della città seguito dal codice del paese, per es. "Roma,IT":
// il paese serve a distinguere le città con lo stesso nome (Napoli,IT e Naples,US).
export function getCurrentWeather(city) {
  return getJson(`${BASE_URL}/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&lang=it`)
}

// Previsioni dei prossimi 5 giorni, una ogni 3 ore
export function getForecast(city) {
  return getJson(`${BASE_URL}/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&lang=it`)
}

// URL dell'icona del meteo (es. "10d")
export function iconUrl(icon) {
  return `https://openweathermap.org/img/wn/${icon}@4x.png`
}
