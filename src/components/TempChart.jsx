import { useState } from 'react'
import { Card } from 'react-bootstrap'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

// Chart.js va "montato a pezzi": registriamo solo le parti che usiamo
// (asse orizzontale, asse verticale, punti, linea, area colorata, tooltip)
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip)

// Grafico della temperatura.
// Riceve due liste di punti { label, value }: prossime 24 ore e prossimi giorni.
function TempChart({ hourly, daily }) {
  const [mode, setMode] = useState('days')
  const points = mode === 'days' ? daily : hourly

  // I dati: le etichette sotto (asse x) e i valori (asse y)
  const data = {
    labels: points.map((p) => p.label),
    datasets: [
      {
        label: 'Temperatura',
        data: points.map((p) => Math.round(p.value)),
        borderColor: '#2fa4a9', // colore della linea
        backgroundColor: 'rgba(47, 164, 169, 0.15)', // colore dell'area sotto la linea
        fill: true, // colora l'area sotto la linea
        tension: 0.4,
        pointBackgroundColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
      },
    ],
  }

  // Le opzioni: come deve apparire il grafico
  const options = {
    responsive: true, // si adatta alla larghezza della card
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        callbacks: {
          label: (context) => ` ${context.parsed.y}°`,
        },
      },
    },
    scales: {
      x: { grid: { display: false } },
      y: {
        grace: 2,
        ticks: {
          precision: 0,
          callback: (value) => `${value}°`, // aggiunge ° ai numeri dell'asse
        },
      },
    },
  }

  return (
    <Card className="chart-card">
      <Card.Body className="p-4">
        <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
          <div>
            <h2 className="fs-6 fw-bold mb-1">Andamento della temperatura</h2>
            <p className="text-muted small mb-0">
              {mode === 'days' ? 'Prossimi 5 giorni (media)' : 'Prossime 24 ore'}
            </p>
          </div>
          <div className="chart-toggle">
            <button className={mode === 'hours' ? 'active' : ''} onClick={() => setMode('hours')}>
              24 ore
            </button>
            <button className={mode === 'days' ? 'active' : ''} onClick={() => setMode('days')}>
              5 giorni
            </button>
          </div>
        </div>

        {/* Il grafico vero e proprio: Chart.js fa tutto il disegno */}
        <div style={{ height: 260 }}>
          <Line data={data} options={options} />
        </div>
      </Card.Body>
    </Card>
  )
}

export default TempChart
