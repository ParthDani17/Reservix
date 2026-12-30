import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [status, setStatus] = useState('CHECKING')

  useEffect(() => {
    fetch('/actuator/health')
      .then(async (response) => {
        const data = await response.json()

        if (!response.ok) {
          setStatus(data.status || 'DOWN')
          return
        }

        setStatus(data.status)
      })
      .catch(() => {
        setStatus('UNREACHABLE')
      })
  }, [])

  return (
    <main className="container">
      <h1>Reservix</h1>

      <p>
        Scalable Event Discovery and
        Concurrent Reservation Engine
      </p>

      <div className="status-card">
        <h2>System Health</h2>

        <p>
          Backend Status:{' '}
          <strong
            style={{
              color: status === 'UP' ? 'green' : 'red'
            }}
          >
            {status}
          </strong>
        </p>
      </div>
    </main>
  )
}

export default App