import { useEffect, useState } from 'react'
import { ListGroup } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { searchCities } from '../api/weather'
import { countryName } from '../utils/format'

// Pagina dei risultati di ricerca (indirizzo: /cerca/Napoli)
// Mostra tutte le città con quel nome: l'utente sceglie quella giusta.
function SearchResults() {
  const { query } = useParams()
  const [cities, setCities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')
    searchCities(query)
      .then((data) => setCities(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [query])

  return (
    <>
      <h1 className="fw-bold">Risultati per “{query}”</h1>
      <p className="text-muted mb-4">Seleziona la città che stavi cercando.</p>

      {loading && <p className="text-muted">Cerco la città…</p>}
      {error && <p className="text-danger">{error}</p>}
      {!loading && !error && cities.length === 0 && (
        <p className="text-muted">Nessuna città trovata. Controlla di aver scritto bene il nome.</p>
      )}

      {!loading && !error && cities.length > 0 && (
        <ListGroup className="result-list">
          {cities.map((city) => (
            <ListGroup.Item
              key={`${city.lat},${city.lon}`}
              action
              as={Link}
              to={`/meteo/${city.name},${city.country}`}
              className="d-flex align-items-center gap-3 py-3"
            >
              <span className="result-pin">⌖</span>
              <div>
                {/* se esiste, mostriamo il nome in italiano (es. "Napoli" invece di "Naples") */}
                <p className="fw-bold mb-0">{city.local_names?.it || city.name}</p>
                <p className="text-muted small mb-0">
                  {city.state ? `${city.state}, ` : ''}
                  {countryName(city.country)}
                </p>
              </div>
              <span className="ms-auto result-arrow">→</span>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </>
  )
}

export default SearchResults
