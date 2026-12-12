import { useEffect, useState } from 'react'
import { getCityPhoto } from '../api/photos'
import Image from './Image'

// Foto della città. Se Wikipedia non ha una foto, mostra una "cartolina" colorata:
// il colore dipende dal meteo (icon è il codice dell'icona, es. "01d" = sereno di giorno).
function CityPhoto({ name, country, icon, size = 'card' }) {
  const [photo, setPhoto] = useState(null)
  const [loaded, setLoaded] = useState(false) // abbiamo già la risposta di Wikipedia?

  useEffect(() => {
    getCityPhoto(name, country).then((url) => {
      setPhoto(url)
      setLoaded(true)
    })
  }, [name, country])

  if (photo) {
    // Riusiamo il nostro class component Image: immagine + descrizione
    return <Image src={photo} description={`Foto di ${name}`} size={`photo-${size}`} />
  }

  // Cartolina di riserva (anche mentre la foto sta arrivando)
  return (
    <div className={`city-postcard city-postcard-${size} ${postcardColor(icon)}`}>
      {loaded && <span>{name}</span>}
    </div>
  )
}

// Dal codice dell'icona al colore della cartolina
function postcardColor(icon = '') {
  if (icon.endsWith('n')) return 'postcard-night' // notte
  if (icon.startsWith('01') || icon.startsWith('02')) return 'postcard-sun' // sereno, poche nuvole
  if (icon.startsWith('09') || icon.startsWith('10') || icon.startsWith('11')) return 'postcard-rain' // pioggia, temporale
  if (icon.startsWith('13')) return 'postcard-snow' // neve
  return 'postcard-clouds' // nuvole, nebbia
}

export default CityPhoto
