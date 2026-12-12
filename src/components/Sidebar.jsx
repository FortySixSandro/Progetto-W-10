import { Nav } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom'
import SavedCity from './SavedCity'

// Barra laterale: logo e menu.
// Nav.Link "as={NavLink}" = un link di Bootstrap che si comporta come NavLink di React Router:
// cambia pagina senza ricaricare e diventa "active" quando l'indirizzo corrisponde.
// Props ricevute da App: i preferiti e l'ultima città aperta
function Sidebar({ favorites, lastCity }) {
  // "Previsioni" porta alle previsioni dell'ultima città aperta (se c'è)
  const forecastLink = lastCity ? `/previsioni/${lastCity}` : '/previsioni'

  return (
    <aside className="sidebar d-flex flex-column bg-white border-end p-4">
      <Link to="/" className="d-flex align-items-center gap-2 fs-5 fw-bold text-decoration-none mb-5">
        <span className="logo-icon">☼</span>
        <span>
          nuvola<span className="logo-dot">.</span>
        </span>
      </Link>

      <p className="sidebar-title text-uppercase fw-bold small px-2 mb-2">Menu</p>
      <Nav className="flex-column gap-1">
        <Nav.Link as={NavLink} to="/" end className="menu-link">
          <span className="menu-icon">⌂</span> Panoramica
        </Nav.Link>
        <Nav.Link as={NavLink} to={forecastLink} className="menu-link">
          <span className="menu-icon">◷</span> Previsioni
        </Nav.Link>
        <Nav.Link as={NavLink} to="/preferiti" className="menu-link">
          <span className="menu-icon">♡</span> Preferiti
        </Nav.Link>
      </Nav>

      {/* In fondo: le città salvate (al massimo 4) */}
      <div className="mt-auto pt-4">
        <p className="sidebar-title text-uppercase fw-bold small px-2 mb-2">Città salvate</p>
        {favorites.length === 0 ? (
          <p className="sidebar-empty px-2">Nessuna città salvata. Premi ♡ nella pagina di una città.</p>
        ) : (
          favorites.slice(0, 4).map((city) => <SavedCity key={`${city.name},${city.country}`} city={city} />)
        )}
      </div>
    </aside>
  )
}

export default Sidebar
