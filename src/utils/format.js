// Funzioni di supporto per i testi.
// (Più avanti qui aggiungeremo anche quelle per date e orari.)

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
