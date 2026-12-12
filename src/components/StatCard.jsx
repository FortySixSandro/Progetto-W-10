import { Card } from 'react-bootstrap'

// Piccola card con un dato (vento, umidità, ...). Tutto arriva come prop.
function StatCard({ icon, color, label, value, unit, note }) {
  return (
    <Card className="stat-card h-100">
      <Card.Body className="d-flex align-items-center gap-3">
        <span className={`stat-icon stat-icon-${color}`}>{icon}</span>
        <div>
          <p className="stat-label mb-0">{label}</p>
          <p className="stat-value fw-bold mb-0">
            {value} <span className="stat-unit">{unit}</span>
          </p>
          <p className="stat-note mb-0">{note}</p>
        </div>
      </Card.Body>
    </Card>
  )
}

export default StatCard
