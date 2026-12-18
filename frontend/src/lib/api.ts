const SIM_API = process.env.NEXT_PUBLIC_SIMULATION_API || 'http://localhost:8080'
const AI_API = process.env.NEXT_PUBLIC_AI_API || 'http://localhost:8000'

export async function createSession(): Promise<{ session: import('@/types/simulation').Session }> {
  const res = await fetch(`${SIM_API}/api/sessions`, { method: 'POST' })
  if (!res.ok) throw new Error('Failed to create session')
  return res.json()
}

export async function executeTrade(payload: {
  session_id: string
  action: 'BUY' | 'SELL'
  stock_id: string
  quantity: number
}) {
  const res = await fetch(`${SIM_API}/api/trades`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.error || 'Order gagal diproses. Coba lagi.')
  }
  return res.json()
}

export async function getAnalysisResult(sessionId: string): Promise<import('@/types/simulation').AnalysisResult> {
  const res = await fetch(`${AI_API}/api/analysis/result/${sessionId}`)
  if (!res.ok) throw new Error('Analysis not found')
  return res.json()
}
