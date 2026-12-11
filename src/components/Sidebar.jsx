import { Nav } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom'

// Barra laterale: logo e menu.
// Nav.Link "as={NavLink}" = un link di Bootstrap che si comporta come NavLink di React Router:
// cambia pagina senza ricaricare e diventa "active" quando l'indirizzo corrisponde.
function Sidebar() {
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
        <Nav.Link as={NavLink} to="/previsioni" className="menu-link">
          <span className="menu-icon">◷</span> Previsioni
        </Nav.Link>
        <Nav.Link as={NavLink} to="/preferiti" className="menu-link">
          <span className="menu-icon">♡</span> Preferiti
        </Nav.Link>
      </Nav>
    </aside>
  )
}

export default Sidebar
