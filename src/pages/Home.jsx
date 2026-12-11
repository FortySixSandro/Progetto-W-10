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
function Home() {
  return (
    <>
      <h2 className="fs-5 fw-bold mb-3">Il mondo adesso</h2>
      <Row xs={1} sm={2} xl={3} className="g-3">
        {FEATURED_CITIES.map((city) => (
          <Col key={city.name}>
            <CityCard city={city} />
          </Col>
        ))}
      </Row>
    </>
  )
}

export default Home
