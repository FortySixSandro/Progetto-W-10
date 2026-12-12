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
