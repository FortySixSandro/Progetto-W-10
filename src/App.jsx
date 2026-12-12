import { useState } from 'react'
import { Form, InputGroup } from 'react-bootstrap'
import { Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import Button from './components/Button'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import SearchResults from './pages/SearchResults'
import CityDetail from './pages/CityDetail'
import Forecast from './pages/Forecast'
import ComingSoon from './pages/ComingSoon'
import NotFound from './pages/NotFound'

function App() {
  // navigate serve a cambiare pagina dal codice (non solo cliccando un Link)
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')

  function handleSearch(event) {
    event.preventDefault()
    const text = search.trim()
    if (!text) return
    navigate(`/cerca/${text}`)
    setMessage('')
    setSearch('')
  }

  function handleMyPosition() {
    setMessage('Hai premuto "La mia posizione"')
  }

  return (
    <div className="app d-flex mx-auto my-4 overflow-hidden">
      <Sidebar />

      <main className="flex-grow-1 p-4 px-lg-5">
        <Form className="search-form d-flex gap-2 mb-4" onSubmit={handleSearch}>
          <InputGroup>
            <InputGroup.Text>⌕</InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Cerca una città…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </InputGroup>
          <Button text="Cerca" type="submit" />
          <Button text="⌖ La mia posizione" variant="secondary" onClick={handleMyPosition} />
        </Form>

        {message && <p>{message}</p>}

        {/* Routes guarda l'indirizzo e mostra solo la Route che corrisponde */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cerca/:query" element={<SearchResults />} />
          <Route path="/meteo/:city" element={<CityDetail />} />
          <Route path="/previsioni" element={<Forecast />} />
          <Route path="/previsioni/:city" element={<Forecast />} />
          <Route path="/preferiti" element={<ComingSoon title="Preferiti" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
