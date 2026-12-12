import { useEffect, useState } from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { getCurrentWeather, getForecast, iconUrl } from '../api/weather'
import {
  capitalize,
  cityDate,
  countryName,
  formatDay,
  formatLongDate,
  formatTime,
  greeting,
  groupByDay,
  windDirection,
  windLabel,
} from '../utils/format'
import Image from '../components/Image'
import StatCard from '../components/StatCard'
import CityPhoto from '../components/CityPhoto'
import TempChart from '../components/TempChart'

// Pagina di una città (indirizzo: /meteo/Roma,IT)
// Props ricevute da App:
// - favorites: lista delle città preferite
// - onToggleFavorite: funzione per aggiungere/togliere la città dai preferiti
// - onVisit: funzione per dire ad App "questa è l'ultima città aperta"
function CityDetail({ favorites, onToggleFavorite, onVisit }) {
  // useParams legge la parte variabile dell'indirizzo: in /meteo/Roma,IT → city = "Roma,IT"
  const { city } = useParams()
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    // Le due richieste partono insieme: Promise.all aspetta che arrivino entrambe
    Promise.all([getCurrentWeather(city), getForecast(city)])
      .then(([weatherData, forecastData]) => {
        setWeather(weatherData)
        setForecast(forecastData)
        onVisit(city) // es. "Palermo,IT"
      })
      .catch((err) => setError(err.message))
  }, [city, onVisit])

  if (error) return <p className="text-danger">{error}</p>
  if (!weather || !forecast) return <p className="text-muted">Caricamento…</p>

  // La città di questa pagina, nello stesso formato dei preferiti: { name, country }
  const thisCity = { name: weather.name, country: weather.sys.country }
  const isFavorite = favorites.some((f) => f.name === thisCity.name && f.country === thisCity.country)

  // Dati già pronti da mostrare
  const tz = weather.timezone // scarto del fuso orario della città, in secondi
  const localHour = cityDate(weather.dt, tz).getUTCHours()
  const current = weather.weather[0]
  const windKmh = weather.wind.speed * 3.6 // l'API dà m/s: × 3,6 = km/h
  const rainChance = Math.round(forecast.list[0].pop * 100) // pop va da 0 a 1

  // Previsioni raggruppate per giorno (prendiamo i primi 5)
  const days = groupByDay(forecast.list, tz).slice(0, 5)
  // Max e min di oggi: confrontiamo il meteo attuale con le previsioni delle prossime ore di oggi
  const todayMax = Math.max(weather.main.temp_max, days[0].max)
  const todayMin = Math.min(weather.main.temp_min, days[0].min)

  // Punti del grafico: prossime 24 ore (8 previsioni × 3 ore) e prossimi 5 giorni
  const hourlyPoints = forecast.list.slice(0, 8).map((item) => ({
    label: formatTime(item.dt, tz),
    value: item.main.temp,
  }))
  const dailyPoints = days.map((day, i) => ({
    label: i === 0 ? 'Oggi' : capitalize(formatDay(day.dt, tz)),
    value: day.avg,
  }))

  // Quanto manca al tramonto?
  const hoursToSunset = Math.round((weather.sys.sunset - weather.dt) / 3600)
  let sunsetNote = 'Il sole è già tramontato'
  if (weather.dt < weather.sys.sunset) {
    sunsetNote = hoursToSunset <= 1 ? 'Tra meno di un’ora' : `Tra circa ${hoursToSunset} ore`
  }
  const sunriseNote = weather.dt > weather.sys.sunrise ? 'Il sole è sorto' : 'Il sole sorgerà presto'

  return (
    <>
      {/* Percorso in alto: il bottone con la freccia riporta alla Panoramica */}
      <div className="d-flex align-items-center gap-2 small text-muted mb-4">
        <Link to="/" className="back-button" title="Torna alla panoramica">
          {/* freccia disegnata in SVG: si centra meglio del carattere ← */}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 8H3M7 4L3 8l4 4" />
          </svg>
        </Link>
        <Link to="/" className="text-decoration-none text-muted">Panoramica</Link>
        <span>/</span>
        <span className="fw-bold text-body">Previsioni meteo</span>
      </div>

      <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
        <div>
          <p className="eyebrow mb-2">{formatLongDate(weather.dt, tz)}</p>
          <h1 className="fw-bold mb-1 d-flex align-items-center gap-2">
            {greeting(localHour)}, {weather.name}
            {/* Cuore: pieno se la città è tra i preferiti, vuoto se no */}
            <button
              className={`fav-button ${isFavorite ? 'active' : ''}`}
              onClick={() => onToggleFavorite(thisCity)}
              title={isFavorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
            >
              {isFavorite ? '♥' : '♡'}
            </button>
          </h1>
          <p className="text-muted mb-0">Ecco il meteo di oggi a {weather.name}</p>
        </div>
        <p className="small text-muted mb-0">Aggiornato alle {formatTime(weather.dt, tz)} (ora locale)</p>
      </div>

      {/* Foto grande della città (o del suo monumento più famoso) */}
      <div className="mb-3">
        <CityPhoto name={weather.name} country={weather.sys.country} icon={current.icon} size="banner" />
      </div>

      <Row className="g-3 mb-3">
        {/* Card grande con il meteo attuale */}
        <Col lg={8}>
          <Card className="hero-card h-100">
            <Card.Body className="d-flex justify-content-between p-4">
              <div className="d-flex flex-column justify-content-between gap-4">
                <div>
                  <h2 className="fs-5 fw-bold mb-1">{capitalize(current.description)}</h2>
                  <p className="text-muted small mb-0">Nuvolosità al {weather.clouds.all}%</p>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <p className="hero-temp fw-bold mb-0">{Math.round(weather.main.temp)}°</p>
                  <div className="small">
                    <p className="mb-0 text-muted">Percepiti</p>
                    <p className="mb-0 fw-bold">{Math.round(weather.main.feels_like)}°</p>
                  </div>
                </div>
                <p className="small d-flex flex-wrap gap-4 mb-0">
                  <span>↑ Max <strong>{Math.round(todayMax)}°</strong></span>
                  <span>↓ Min <strong>{Math.round(todayMin)}°</strong></span>
                  <span>{weather.name}, {countryName(weather.sys.country)}</span>
                </p>
              </div>
              <div className="hero-image d-none d-md-grid">
                <Image src={iconUrl(current.icon)} description={current.description} size="large" />
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Alba e tramonto */}
        <Col lg={4}>
          <Card className="sun-card h-100">
            <Card.Body className="p-4">
              <h2 className="fs-6 fw-bold mb-1">Alba e tramonto</h2>
              <p className="text-muted small mb-3">La luce di oggi</p>
              <div className="sun-row d-flex align-items-center gap-3 py-3 border-top">
                <span className="sun-icon">☀</span>
                <div>
                  <p className="fw-bold mb-0">Alba</p>
                  <p className="text-muted small mb-0">{sunriseNote}</p>
                </div>
                <p className="sun-time fw-bold ms-auto mb-0">{formatTime(weather.sys.sunrise, tz)}</p>
              </div>
              <div className="sun-row d-flex align-items-center gap-3 py-3 border-top">
                <span className="sun-icon">◒</span>
                <div>
                  <p className="fw-bold mb-0">Tramonto</p>
                  <p className="text-muted small mb-0">{sunsetNote}</p>
                </div>
                <p className="sun-time fw-bold ms-auto mb-0">{formatTime(weather.sys.sunset, tz)}</p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Le 4 card con i dati */}
      <Row xs={1} sm={2} xl={4} className="g-3">
        <Col>
          <StatCard
            icon="〰"
            color="teal"
            label="Vento"
            value={windKmh.toFixed(1)}
            unit="km/h"
            note={`${windLabel(windKmh)}, da ${windDirection(weather.wind.deg)}`}
          />
        </Col>
        <Col>
          <StatCard
            icon="☂"
            color="blue"
            label="Probabilità pioggia"
            value={rainChance}
            unit="%"
            note="nelle prossime 3 ore"
          />
        </Col>
        <Col>
          <StatCard
            icon="◉"
            color="purple"
            label="Umidità"
            value={weather.main.humidity}
            unit="%"
            note={weather.main.humidity > 70 ? 'aria umida' : 'aria asciutta'}
          />
        </Col>
        <Col>
          <StatCard
            icon="◎"
            color="orange"
            label="Pressione"
            value={weather.main.pressure}
            unit="hPa"
            note={`visibilità ${Math.round(weather.visibility / 1000)} km`}
          />
        </Col>
      </Row>

      {/* Grafico della temperatura */}
      <div className="mt-3">
        <TempChart hourly={hourlyPoints} daily={dailyPoints} />
      </div>

      {/* Link alla pagina con le previsioni giorno per giorno */}
      <Link to={`/previsioni/${city}`} className="forecast-link d-inline-block mt-3">
        Vedi le previsioni dettagliate dei prossimi giorni →
      </Link>
    </>
  )
}

export default CityDetail
