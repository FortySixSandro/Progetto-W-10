import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCurrentWeather, iconUrl } from '../api/weather'
import { capitalize, countryName } from '../utils/format'
import Image from '../components/Image'

// Pagina di una città (indirizzo: /meteo/Roma,IT)
// Per ora mostra solo il meteo attuale: la completeremo nei prossimi passi.
function CityDetail() {
  // useParams legge la parte variabile dell'indirizzo: in /meteo/Roma,IT → city = "Roma,IT"
  const { city } = useParams()
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getCurrentWeather(city)
      .then((data) => setWeather(data))
      .catch((err) => setError(err.message))
  }, [city])

  if (error) return <p className="text-danger">{error}</p>
  if (!weather) return <p className="text-muted">Caricamento…</p>

  return (
    <>
      <Link to="/" className="small text-decoration-none">← Torna alla panoramica</Link>
      <h1 className="fw-bold mt-3">
        {weather.name}, {countryName(weather.sys.country)}
      </h1>
      <div className="d-flex align-items-center gap-3">
        <Image src={iconUrl(weather.weather[0].icon)} description={weather.weather[0].description} size="large" />
        <div>
          <p className="display-3 fw-bold mb-0">{Math.round(weather.main.temp)}°</p>
          <p className="text-muted mb-0">{capitalize(weather.weather[0].description)}</p>
        </div>
      </div>
    </>
  )
}

export default CityDetail
