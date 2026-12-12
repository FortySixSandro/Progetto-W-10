import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getCurrentWeather } from '../api/weather'
import { capitalize } from '../utils/format'

// Piccola card di una città salvata nella sidebar, con la temperatura attuale
function SavedCity({ city }) {
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    getCurrentWeather(`${city.name},${city.country}`)
      .then((data) => setWeather(data))
      .catch(() => setWeather(null))
  }, [city.name, city.country])

  return (
    <Link
      to={`/meteo/${city.name},${city.country}`}
      className="saved-city d-flex justify-content-between align-items-center text-decoration-none mb-2"
    >
      <div>
        <p className="fw-bold small mb-0">{city.name}</p>
        <p className="saved-city-desc mb-0">{weather ? capitalize(weather.weather[0].description) : '…'}</p>
      </div>
      <p className="fs-5 fw-bold mb-0">{weather ? `${Math.round(weather.main.temp)}°` : ''}</p>
    </Link>
  )
}

export default SavedCity
