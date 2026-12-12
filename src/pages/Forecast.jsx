import { useEffect, useState } from 'react'
import { Accordion } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { getForecast, iconUrl } from '../api/weather'
import { capitalize, countryName, formatDay, formatTime, groupByDay } from '../utils/format'
import Image from '../components/Image'

// Pagina "Previsioni" (indirizzo: /previsioni/Roma,IT)
// Mostra i prossimi giorni: cliccando su un giorno si apre il dettaglio ogni 3 ore.
function Forecast() {
  const { city } = useParams()
  const [forecast, setForecast] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!city) return // nessuna città nell'indirizzo: non chiediamo niente
    getForecast(city)
      .then((data) => setForecast(data))
      .catch((err) => setError(err.message))
  }, [city])

  // Indirizzo /previsioni senza città (per esempio dal menu): spieghiamo cosa fare
  if (!city) {
    return (
      <>
        <h1 className="fw-bold">Previsioni</h1>
        <p className="text-muted">
          Scegli prima una città dalla <Link to="/">panoramica</Link> o cercala nella barra in alto.
        </p>
      </>
    )
  }

  if (error) return <p className="text-danger">{error}</p>
  if (!forecast) return <p className="text-muted">Caricamento…</p>

  const tz = forecast.city.timezone
  const days = groupByDay(forecast.list, tz)

  return (
    <>
      <div className="d-flex align-items-center gap-2 small text-muted mb-4">
        <Link to={`/meteo/${city}`} className="back-button" title="Torna alla città">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 8H3M7 4L3 8l4 4" />
          </svg>
        </Link>
        <Link to={`/meteo/${city}`} className="text-decoration-none text-muted">{forecast.city.name}</Link>
        <span>/</span>
        <span className="fw-bold text-body">Previsioni</span>
      </div>

      <h1 className="fw-bold mb-1">Previsioni per {forecast.city.name}</h1>
      <p className="text-muted mb-4">{countryName(forecast.city.country)} · prossimi giorni, ogni 3 ore</p>

      {/* Accordion di Bootstrap: un pannello per giorno, il primo è aperto */}
      <Accordion defaultActiveKey="0" className="forecast-list">
        {days.map((day, index) => (
          <Accordion.Item key={day.key} eventKey={String(index)}>
            {/* Riga del giorno: sempre visibile */}
            <Accordion.Header>
              <div className="day-summary">
                <span className="fw-bold">{index === 0 ? 'Oggi' : capitalize(formatDay(day.dt, tz))}</span>
                <Image src={iconUrl(day.weather.icon)} description={day.weather.description} size="small" />
                <span className="text-muted d-none d-md-inline">{capitalize(day.weather.description)}</span>
                <span className="day-pop">☂ {Math.round(day.pop * 100)}%</span>
                <span className="text-end">
                  <strong>{Math.round(day.max)}°</strong> <span className="text-muted">{Math.round(day.min)}°</span>
                </span>
              </div>
            </Accordion.Header>

            {/* Dettaglio ogni 3 ore: visibile quando il pannello è aperto */}
            <Accordion.Body>
              <div className="hours">
                {day.items.map((item) => (
                  <div key={item.dt} className="hour">
                    <p className="small fw-bold mb-0">{formatTime(item.dt, tz)}</p>
                    <Image src={iconUrl(item.weather[0].icon)} description={item.weather[0].description} size="small" />
                    <p className="fs-5 fw-bold mb-0">{Math.round(item.main.temp)}°</p>
                    <p className="small text-muted mb-0">☂ {Math.round(item.pop * 100)}%</p>
                    <p className="small text-muted mb-0">{Math.round(item.wind.speed * 3.6)} km/h</p>
                  </div>
                ))}
              </div>
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
    </>
  )
}

export default Forecast
