import { useEffect, useState } from 'react'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { getCurrentWeather, iconUrl } from '../api/weather'
import { capitalize, countryName } from '../utils/format'
import Image from './Image'

// Card di una città con il meteo attuale.
// Riceve da fuori (come prop) un oggetto city con nome e codice del paese.
function CityCard({ city }) {
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState(false)

  // useEffect: "quando la card compare a schermo, chiedi il meteo alle API"
  useEffect(() => {
    getCurrentWeather(`${city.name},${city.country}`)
      .then((data) => setWeather(data))
      .catch(() => setError(true))
  }, [city.name, city.country])

  return (
    // Link rende tutta la card cliccabile: porta a /meteo/Roma,IT
    <Card as={Link} to={`/meteo/${city.name},${city.country}`} className="city-card h-100 text-decoration-none">
      <Card.Body className="d-flex flex-column justify-content-between gap-3">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <Card.Title className="fw-bold mb-0">{city.name}</Card.Title>
            <p className="text-muted small mb-0">{countryName(city.country)}</p>
          </div>
          {weather && (
            <Image
              src={iconUrl(weather.weather[0].icon)}
              description={weather.weather[0].description}
              size="small"
            />
          )}
        </div>

        {weather && (
          <div>
            <p className="city-card-temp fw-bold mb-1">{Math.round(weather.main.temp)}°</p>
            <p className="text-muted small mb-0">{capitalize(weather.weather[0].description)}</p>
          </div>
        )}
        {!weather && !error && <p className="text-muted small mb-0">Caricamento…</p>}
        {error && <p className="text-muted small mb-0">Dati non disponibili</p>}
      </Card.Body>
    </Card>
  )
}

export default CityCard
