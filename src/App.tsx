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
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
      <h1>Sistema de Soporte</h1>
      <p>Ingresa el texto de tu ticket para procesarlo automáticamente.</p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <textarea
          value={ticketText}
          onChange={(e) => setTicketText(e.target.value)}
          placeholder="Ej: Tengo problemas de lentitud en la plataforma..."
          rows={5}
          style={{ width: '100%', padding: '0.5rem', fontSize: '1rem' }}
        />
        <button type="submit" style={{ padding: '0.5rem 1rem', fontSize: '1rem', cursor: 'pointer' }}>
          Procesar Ticket
        </button>
      </form>

      {result && (
        <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '4px' }}>
          <h2>Resultado del Procesamiento</h2>
          <p>
            Categoría detectada: <strong style={{ textTransform: 'uppercase', color: '#0066cc' }}>{result.category}</strong>
          </p>
          <p>
            Prioridad asignada: <strong style={{ textTransform: 'uppercase', color: result.priority === 'high' ? '#cc0000' : result.priority === 'medium' ? '#cc6600' : '#009900' }}>{result.priority}</strong>
          </p>
        </div>
      )}
    </div>
  )
}

export default App
