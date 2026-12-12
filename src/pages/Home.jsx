import { Col, Row } from 'react-bootstrap'
import CityCard from '../components/CityCard'

// Alcune città da mostrare subito: nome e codice del paese
const FEATURED_CITIES = [
  { name: 'Roma', country: 'IT' },
  { name: 'Milano', country: 'IT' },
  { name: 'Palermo', country: 'IT' },
  { name: 'Londra', country: 'GB' },
  { name: 'New York', country: 'US' },
  { name: 'Tokyo', country: 'JP' },
]

// Pagina "Panoramica" (indirizzo: /)
// Riceve da App la lista dei preferiti e la funzione per aggiungere/togliere
function Home({ favorites, onToggleFavorite }) {
  // In "Il mondo adesso" non ripetiamo le città che sono già tra i preferiti
  const otherCities = FEATURED_CITIES.filter(
    (city) => !favorites.some((f) => f.name === city.name && f.country === city.country),
  )

  return (
    <>
      {/* Le città preferite compaiono solo se ce n'è almeno una */}
      {favorites.length > 0 && (
        <>
          <h2 className="fs-5 fw-bold mb-3">Le tue città</h2>
          <Row xs={1} sm={2} xl={3} className="g-3 mb-4">
            {favorites.map((city) => (
              <Col key={`${city.name},${city.country}`}>
                <CityCard city={city} favorites={favorites} onToggleFavorite={onToggleFavorite} />
              </Col>
            ))}
          </Row>
        </>
      )}

      <h2 className="fs-5 fw-bold mb-3">Il mondo adesso</h2>
      <Row xs={1} sm={2} xl={3} className="g-3">
        {otherCities.map((city) => (
          <Col key={city.name}>
            <CityCard city={city} favorites={favorites} onToggleFavorite={onToggleFavorite} />
          </Col>
        ))}
      </Row>
    </>
  )
}

export default Home
