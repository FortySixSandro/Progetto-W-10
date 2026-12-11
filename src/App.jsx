import { useState } from 'react'
import { Form, InputGroup } from 'react-bootstrap'
import './App.css'
import Button from './components/Button'
import Sidebar from './components/Sidebar'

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

        <h1 className="fw-bold">nuvola.</h1>
        {message && <p>{message}</p>}
      </main>
    </div>
  )
}

export default App
