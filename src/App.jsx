import { useEffect, useState } from 'react'
import { Form, InputGroup } from 'react-bootstrap'
import { Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import Button from './components/Button'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import SearchResults from './pages/SearchResults'
import CityDetail from './pages/CityDetail'
import Forecast from './pages/Forecast'
import Favorites from './pages/Favorites'
import NotFound from './pages/NotFound'

// Legge un valore salvato nel browser (localStorage). Se non c'è, usa fallback.
function loadFromStorage(key, fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    return saved ?? fallback // se non c'è niente (null), usiamo fallback
  } catch {
    return fallback // se il dato salvato è rovinato, ripartiamo da fallback invece di bloccare il sito
  }
}

// Due città sono la stessa se hanno stesso nome e stesso paese
const sameCity = (a, b) => a.name === b.name && a.country === b.country

function App() {
  // navigate serve a cambiare pagina dal codice (non solo cliccando un Link)
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')

  // Città preferite: lista di { name, country }. Partiamo da quelle salvate nel browser.
  const [favorites, setFavorites] = useState(() => loadFromStorage('favorites', []))
  // Ultima città aperta (es. "Palermo,IT"): serve al link "Previsioni" del menu
  const [lastCity, setLastCity] = useState(() => loadFromStorage('lastCity', null))

  // Ogni volta che cambiano, li salviamo nel browser (così restano anche se ricarichi la pagina)
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem('lastCity', JSON.stringify(lastCity))
  }, [lastCity])

  // Aggiunge la città ai preferiti, o la toglie se c'è già
  function toggleFavorite(city) {
    if (favorites.some((f) => sameCity(f, city))) {
      setFavorites(favorites.filter((f) => !sameCity(f, city)))
    } else {
      setFavorites([...favorites, city])
    }
  }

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
      <Sidebar favorites={favorites} lastCity={lastCity} />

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
          <Route path="/" element={<Home favorites={favorites} onToggleFavorite={toggleFavorite} />} />
          <Route path="/cerca/:query" element={<SearchResults />} />
          <Route
            path="/meteo/:city"
            element={<CityDetail favorites={favorites} onToggleFavorite={toggleFavorite} onVisit={setLastCity} />}
          />
          <Route path="/previsioni" element={<Forecast />} />
          <Route path="/previsioni/:city" element={<Forecast />} />
          <Route
            path="/preferiti"
            element={<Favorites favorites={favorites} onToggleFavorite={toggleFavorite} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
