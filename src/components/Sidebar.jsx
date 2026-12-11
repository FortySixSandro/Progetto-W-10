import { Nav } from 'react-bootstrap'

// Barra laterale: logo e menu.
// Per ora i link non portano da nessuna parte (href="#"):
// li collegheremo alle pagine quando aggiungeremo React Router.
function Sidebar() {
  return (
    <aside className="sidebar d-flex flex-column bg-white border-end p-4">
      <a href="#" className="d-flex align-items-center gap-2 fs-5 fw-bold text-decoration-none mb-5">
        <span className="logo-icon">☼</span>
        <span>
          nuvola<span className="logo-dot">.</span>
        </span>
      </a>

      <p className="sidebar-title text-uppercase fw-bold small px-2 mb-2">Menu</p>
      <Nav className="flex-column gap-1" defaultActiveKey="panoramica">
        <Nav.Link href="#" eventKey="panoramica" className="menu-link">
          <span className="menu-icon">⌂</span> Panoramica
        </Nav.Link>
        <Nav.Link href="#" eventKey="previsioni" className="menu-link">
          <span className="menu-icon">◷</span> Previsioni
        </Nav.Link>
        <Nav.Link href="#" eventKey="preferiti" className="menu-link">
          <span className="menu-icon">♡</span> Preferiti
        </Nav.Link>
      </Nav>
    </aside>
  )
}

export default Sidebar
