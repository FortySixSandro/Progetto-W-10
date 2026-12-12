import { Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import CityCard from '../components/CityCard'

// Pagina "Preferiti" (indirizzo: /preferiti)
// Riceve da App la lista dei preferiti e la funzione per aggiungere/togliere.
// Per togliere una città basta premere il cuore ♥ sulla sua card.
function Favorites({ favorites, onToggleFavorite }) {
  return (
    <>
      <h1 className="fw-bold mb-1">Le tue città preferite</h1>
      <p className="text-muted mb-4">Tienile sempre a portata di mano.</p>

      {favorites.length === 0 ? (
        // Nessun preferito: spieghiamo come aggiungerne
        <p className="text-muted">
          Ancora nessun preferito. Apri la pagina di una città dalla <Link to="/">panoramica</Link> e
          premi il cuore ♡ accanto al nome.
        </p>
      ) : (
        <Row xs={1} sm={2} xl={3} className="g-3">
          {favorites.map((city) => (
            <Col key={`${city.name},${city.country}`}>
              <CityCard city={city} favorites={favorites} onToggleFavorite={onToggleFavorite} />
            </Col>
          ))}
        </Row>
      )}
    </>
  )
}

export default Favorites
