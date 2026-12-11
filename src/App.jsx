import { useState } from 'react'
import './App.css'
import Button from './components/Button'

function App() {
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')

  function handleSearch(event) {
    event.preventDefault()
    const text = search.trim()
    if (!text) return
    setMessage(`Hai cercato: ${text}`)
    setSearch('')
  }

  function handleMyPosition() {
    setMessage('Hai premuto "La mia posizione"')
  }

  return (
    <main className="main">
      <form className="search-form" onSubmit={handleSearch}>
        <div className="search-input">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Cerca una città…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <Button text="Cerca" type="submit" />
        <Button text="⌖ La mia posizione" variant="secondary" onClick={handleMyPosition} />
      </form>

      <h1>nuvola.</h1>
      {message && <p>{message}</p>}
    </main>
  )
}

export default App
