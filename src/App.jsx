import { useEffect, useLayoutEffect, useState } from 'react'
import { Form, InputGroup } from 'react-bootstrap'
import { Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import Button from './components/Button'
import Image from './components/Image'
import Sidebar from './components/Sidebar'
import { cityFromCoordinates } from './api/weather'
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
  const [locating, setLocating] = useState(false) // stiamo cercando la posizione?
  const [locationError, setLocationError] = useState('')

  // Città preferite: lista di { name, country }. Partiamo da quelle salvate nel browser.
  const [favorites, setFavorites] = useState(() => loadFromStorage('favorites', []))
  // Ultima città aperta (es. "Palermo,IT"): serve al link "Previsioni" del menu
  const [lastCity, setLastCity] = useState(() => loadFromStorage('lastCity', null))
  // Tema: 'light' (chiaro) o 'dark' (scuro). Se non è salvato, usiamo quello del sistema operativo.
  const [theme, setTheme] = useState(() =>
    loadFromStorage('theme', window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  )

  // Ogni volta che cambiano, li salviamo nel browser (così restano anche se ricarichi la pagina)
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem('lastCity', JSON.stringify(lastCity))
  }, [lastCity])

  // Quando il tema cambia: lo scriviamo sul tag <html> (data-bs-theme) e lo salviamo nel browser.
  // data-bs-theme="dark" attiva sia i colori scuri di Bootstrap sia le nostre variabili in index.css.
  // useLayoutEffect (invece di useEffect) viene eseguito PRIMA che la pagina compaia a schermo:
  // così all'apertura non si vede per un attimo il tema chiaro che poi diventa scuro.
  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme)
    localStorage.setItem('theme', JSON.stringify(theme))
  }, [theme])

  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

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
    setLocationError('')
    setSearch('')
  }

  // "La mia posizione": 1) il browser ci dà le coordinate, 2) cerchiamo la città, 3) apriamo la sua pagina
  function handleMyPosition() {
    if (!navigator.geolocation) {
      setLocationError('Il tuo browser non supporta la geolocalizzazione.')
      return
    }
    setLocating(true)
    setLocationError('')

    navigator.geolocation.getCurrentPosition(
      // se l'utente dà il permesso e la posizione viene trovata:
      (position) => {
        const { latitude, longitude } = position.coords
        cityFromCoordinates(latitude, longitude)
          .then((places) => {
            const place = places[0]
            // se c'è, usiamo il nome in italiano ("Milano" invece di "Milan")
            const name = place.local_names?.it || place.name
            navigate(`/meteo/${name},${place.country}`)
          })
          .catch(() => setLocationError('Non riesco a capire in che città ti trovi.'))
          .finally(() => setLocating(false))
      },
      // se l'utente nega il permesso o la posizione non si trova:
      () => {
        setLocating(false)
        setLocationError('Non riesco a trovare la tua posizione: controlla di aver dato il permesso.')
      },
    )
  }

  // Layout: sul telefono (flex-column) la sidebar sta sopra, da tablet in su (flex-md-row) sta a sinistra
  return (
    <div className="app d-flex flex-column flex-md-row mx-auto my-md-4 overflow-hidden">
      <Sidebar favorites={favorites} lastCity={lastCity} theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-grow-1 p-3 p-md-4 px-lg-5">
        <Form className="search-form d-flex flex-wrap gap-2 mb-4" onSubmit={handleSearch}>
          <InputGroup className="search-input">
            <InputGroup.Text>⌕</InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Cerca una città…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </InputGroup>
          <Button text="Cerca" type="submit" />
          <Button
            text={locating ? 'Cerco…' : '⌖ La mia posizione'}
            variant="secondary"
            onClick={handleMyPosition}
            disabled={locating}
          />
        </Form>

        {locationError && <p className="text-danger small">{locationError}</p>}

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

        {/* Footer: App passa al class component Image l'immagine (il logo) e la sua descrizione */}
        <footer className="app-footer d-flex align-items-center gap-2 mt-5 pt-3 border-top small">
          <Image src="/favicon.svg" description="Logo di nuvola." size="logo" />
          <span>nuvola. · Dati meteo: OpenWeatherMap · Foto: Wikipedia</span>
        </footer>
      </main>
    </div>
  )
}

export default App
