// Funzioni di supporto per testi, date e orari.

// Da codice del paese ("IT") a nome in italiano ("Italia")
const countryNames = new Intl.DisplayNames(['it'], { type: 'region' })
export function countryName(code) {
  if (!code) return ''
  try {
    return countryNames.of(code)
  } catch {
    return code
  }
}

// "pioggia leggera" → "Pioggia leggera"
export function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : ''
}

// OpenWeatherMap ci dà gli orari in secondi (UTC) + lo scarto del fuso orario della città.
// Sommando i due e leggendo la data in UTC otteniamo l'ora locale della città.
export function cityDate(seconds, timezone) {
  return new Date((seconds + timezone) * 1000)
}

// → "07:17"
export function formatTime(seconds, timezone) {
  return cityDate(seconds, timezone).toLocaleTimeString('it-IT', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  })
}

// → "sabato 12 dicembre 2026"
export function formatLongDate(seconds, timezone) {
  return cityDate(seconds, timezone).toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

// → "sab 13 dic"
export function formatDay(seconds, timezone) {
  return cityDate(seconds, timezone).toLocaleDateString('it-IT', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
}

// Le previsioni arrivano come una lista di 40 voci, una ogni 3 ore.
// Questa funzione le raggruppa per giorno e calcola, per ogni giorno,
// temperatura minima, massima e media, e l'icona più rappresentativa.
export function groupByDay(list, timezone) {
  const days = []
  list.forEach((item) => {
    // "2026-12-12": la data (ora locale della città) diventa il nome del gruppo
    const key = cityDate(item.dt, timezone).toISOString().slice(0, 10)
    let day = days.find((d) => d.key === key)
    if (!day) {
      day = { key, dt: item.dt, items: [] }
      days.push(day)
    }
    day.items.push(item)
  })

  return days.map((day) => {
    const temps = day.items.map((i) => i.main.temp)
    // come icona del giorno usiamo quella più vicina a mezzogiorno
    const midday = day.items.reduce((best, item) => {
      const hour = cityDate(item.dt, timezone).getUTCHours()
      const bestHour = cityDate(best.dt, timezone).getUTCHours()
      return Math.abs(hour - 12) < Math.abs(bestHour - 12) ? item : best
    })
    return {
      ...day,
      min: Math.min(...day.items.map((i) => i.main.temp_min)),
      max: Math.max(...day.items.map((i) => i.main.temp_max)),
      avg: temps.reduce((a, b) => a + b, 0) / temps.length,
      pop: Math.max(...day.items.map((i) => i.pop)),
      weather: midday.weather[0],
    }
  })
}

// Saluto in base all'ora
export function greeting(hour) {
  if (hour >= 5 && hour < 13) return 'Buongiorno'
  if (hour >= 13 && hour < 18) return 'Buon pomeriggio'
  return 'Buonasera'
}

// Da gradi del vento (0-360) a punto cardinale
export function windDirection(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO']
  return dirs[Math.round(deg / 45) % 8]
}

// Da velocità del vento a parola
export function windLabel(kmh) {
  if (kmh < 6) return 'calmo'
  if (kmh < 20) return 'leggero'
  if (kmh < 39) return 'moderato'
  if (kmh < 62) return 'forte'
  return 'molto forte'
}
