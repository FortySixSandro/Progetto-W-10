import { useEffect, useState } from 'react'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { getCurrentWeather, iconUrl } from '../api/weather'
import { capitalize, countryName } from '../utils/format'
import Image from './Image'
import CityPhoto from './CityPhoto'

// Card di una città con il meteo attuale.
// Props:
// - city: { name, country } della città da mostrare
// - favorites: lista delle città preferite (per sapere se il cuore va pieno o vuoto)
// - onToggleFavorite: funzione di App per aggiungere/togliere la città dai preferiti
function CityCard({ city, favorites, onToggleFavorite }) {
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0) // aumenta quando premi "Riprova"

  // useEffect: "quando la card compare a schermo (o premi Riprova), chiedi il meteo alle API"
  useEffect(() => {
    getCurrentWeather(`${city.name},${city.country}`)
      .then((data) => {
        setWeather(data)
        setError(false)
      })
      .catch(() => setError(true))
  }, [city.name, city.country, attempt])

  // La città nello stesso formato dei preferiti (come nella pagina della città)
  const thisCity = weather ? { name: weather.name, country: weather.sys.country } : city
  const isFavorite = favorites.some((f) => f.name === thisCity.name && f.country === thisCity.country)

  // La card intera è un link: per i bottoni dentro la card dobbiamo fermare il click,
  // altrimenti oltre a fare la loro azione aprirebbero anche la pagina della città
  function handleHeart(event) {
    event.preventDefault()
    onToggleFavorite(thisCity)
  }

  function handleRetry(event) {
    event.preventDefault()
    setAttempt(attempt + 1)
  }

  return (
    // Link rende tutta la card cliccabile: porta a /meteo/Roma,IT
    <Card as={Link} to={`/meteo/${city.name},${city.country}`} className="city-card h-100 text-decoration-none">
      {/* Foto della città in alto */}
      <CityPhoto name={city.name} country={city.country} icon={weather?.weather[0].icon} />
      <Card.Body className="d-flex flex-column justify-content-between gap-3">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <Card.Title className="fw-bold mb-0 d-flex align-items-center gap-1">
              {city.name}
              <button
                className={`fav-button fav-button-small ${isFavorite ? 'active' : ''}`}
                onClick={handleHeart}
                title={isFavorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
              >
                {isFavorite ? '♥' : '♡'}
              </button>
            </Card.Title>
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
        {!weather && error && (
          <p className="text-muted small mb-0">
            Dati non disponibili.{' '}
            <button className="retry-button" onClick={handleRetry}>
              Riprova
            </button>
          </p>
        )}
      </Card.Body>
    </Card>
  )
}

export default CityCard
