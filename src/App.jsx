import { useState } from 'react'
import { Col, Form, InputGroup, Row } from 'react-bootstrap'
import './App.css'
import Button from './components/Button'
import Sidebar from './components/Sidebar'
import CityCard from './components/CityCard'

// Alcune città da mostrare subito: nome e codice del paese
const FEATURED_CITIES = [
  { name: 'Roma', country: 'IT' },
  { name: 'Milano', country: 'IT' },
  { name: 'Napoli', country: 'IT' },
  { name: 'Londra', country: 'GB' },
  { name: 'New York', country: 'US' },
  { name: 'Tokyo', country: 'JP' },
]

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

        {message && <p>{message}</p>}

        <h2 className="fs-5 fw-bold mb-3">Il mondo adesso</h2>
        <Row xs={1} sm={2} xl={3} className="g-3">
          {FEATURED_CITIES.map((city) => (
            <Col key={city.name}>
              <CityCard city={city} />
            </Col>
          ))}
        </Row>
      </main>
    </div>
  )
}

export default App
