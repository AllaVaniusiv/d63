import { useEffect, useState } from 'react'

type Health = {
  status: string
  service: string
  version: string
  environment: string
  timestamp: string
}

const API_BASE = (import.meta as any).env?.VITE_API_URL ?? 'http://127.0.0.1:8000'

export function App() {
  const [health, setHealth] = useState<Health | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const run = async () => {
      try {
        const res = await fetch(`${API_BASE}/health`)
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }
        const data = (await res.json()) as Health
        setHealth(data)
      } catch (e: any) {
        setError(e?.message ?? 'Unknown error')
      }
    }
    run()
  }, [])

  return (
    <div style={{ fontFamily: 'system-ui, Segoe UI, Arial', padding: 24, maxWidth: 900, margin: '0 auto' }}>
      <h1 style={{ marginTop: 0 }}>IoT SaaS Platform</h1>

      <div style={{ padding: 16, border: '1px solid #ddd', borderRadius: 12 }}>
        <h2 style={{ marginTop: 0 }}>Backend health</h2>

        {!health && !error && <div>Loading...</div>}

        {error && (
          <div style={{ color: '#b00020' }}>
            Failed to load health from <code>{API_BASE}</code>: {error}
          </div>
        )}

        {health && (
          <pre style={{ margin: 0, background: '#f7f7f7', padding: 12, borderRadius: 8, overflowX: 'auto' }}>
            {JSON.stringify(health, null, 2)}
          </pre>
        )}
      </div>

      <div style={{ marginTop: 16, color: '#444' }}>
        <div>
          API docs:{' '}
          <a href="http://127.0.0.1:8000/docs" target="_blank" rel="noreferrer">
            http://127.0.0.1:8000/docs
          </a>
        </div>
      </div>
    </div>
  )
}
