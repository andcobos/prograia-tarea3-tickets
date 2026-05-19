import { useState } from 'react'
import './App.css'
import { processTicket, type TicketResult } from './utils/ticketCategorizer'

function App() {
  const [ticketText, setTicketText] = useState('')
  const [result, setResult] = useState<TicketResult | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const processedResult = processTicket(ticketText)
    setResult(processedResult)
  }

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">Sistema de Soporte</h1>
        <p className="subtitle">Ingresa el texto de tu ticket para procesarlo automáticamente.</p>

        <form onSubmit={handleSubmit} className="ticket-form">
          <textarea
            value={ticketText}
            onChange={(e) => setTicketText(e.target.value)}
            placeholder="Ej: Tengo problemas de lentitud en la plataforma..."
            rows={5}
            className="ticket-textarea"
          />
          <button type="submit" className="submit-button">
            Procesar Ticket
          </button>
        </form>

        {result && (
          <div className="result-card">
            <h2 className="result-title">Resultado del Procesamiento</h2>
            <div className="badges-container">
              <div className="result-item">
                <span className="result-label">Categoría detectada:</span>
                <span className="badge category-badge">{result.category}</span>
              </div>
              <div className="result-item">
                <span className="result-label">Prioridad asignada:</span>
                <span className={`badge priority-${result.priority}`}>
                  {result.priority}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
