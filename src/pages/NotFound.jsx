import { Link } from 'react-router-dom'

// Pagina mostrata quando l'indirizzo non corrisponde a nessuna Route
function NotFound() {
  return (
    <>
      <h1 className="fw-bold">Pagina non trovata</h1>
      <Link to="/">← Torna alla panoramica</Link>
    </>
  )
}

export default NotFound
