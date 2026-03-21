'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Session, Portfolio, PriceUpdate, NewsEvent } from '@/types/simulation'
import StockChart from '@/components/simulation/StockChart'
import Watchlist from '@/components/simulation/Watchlist'
import TradePanel from '@/components/simulation/TradePanel'
import PortfolioBar from '@/components/simulation/PortfolioBar'
import NewsAlert from '@/components/simulation/NewsAlert'
import SimTimer from '@/components/simulation/SimTimer'
import { TrendingUp, Loader2 } from 'lucide-react'

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8080'
const SIM_API = process.env.NEXT_PUBLIC_SIMULATION_API || 'http://localhost:8080'

export default function SimulationPage() {
  const params = useParams()
  const router = useRouter()
  const sessionId = params.sessionId as string

  const [session, setSession] = useState<Session | null>(null)
  const [prices, setPrices] = useState<Record<string, number>>({})
  const [initialPrices, setInitialPrices] = useState<Record<string, number>>({})
  const [priceHistory, setPriceHistory] = useState<Record<string, { tick: number; price: number }[]>>({})
  const [portfolio, setPortfolio] = useState<Portfolio>({ cash: 10_000_000, holdings: {}, value: 0 })
  const [selectedStockId, setSelectedStockId] = useState('')
  const [remaining, setRemaining] = useState(900)
  const [activeNews, setActiveNews] = useState<NewsEvent | null>(null)
  const [sessionEnded, setSessionEnded] = useState(false)
  const [loading, setLoading] = useState(true)
  const wsRef = useRef<WebSocket | null>(null)

  // Load session data
  useEffect(() => {
    fetch(`${SIM_API}/api/sessions/${sessionId}`)
      .then(res => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then(data => {
        setSession(data.session)
        setSelectedStockId(data.session.companies[0]?.id ?? '')
        setPortfolio({ cash: data.session.initial_capital, holdings: {}, value: 0 })
        setLoading(false)
      })
      .catch(() => router.push('/dashboard'))
  }, [sessionId, router])

  // WebSocket connection
  useEffect(() => {
    if (!session) return

    const ws = new WebSocket(`${WS_URL}/ws/${sessionId}`)
    wsRef.current = ws

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data)

      if (msg.type === 'PRICE_UPDATE') {
        const update = msg as PriceUpdate
        setPrices(update.prices)
        setRemaining(update.remaining)

        // Set initial prices on first tick
        setInitialPrices(prev => {
          if (Object.keys(prev).length === 0) return update.prices
          return prev
        })

        // Update price history for each stock
        setPriceHistory(prev => {
          const updated = { ...prev }
          Object.entries(update.prices).forEach(([id, price]) => {
            updated[id] = [...(updated[id] ?? []), { tick: update.tick, price }]
          })
          return updated
        })

        if (update.news_event) {
          setActiveNews(update.news_event)
        }
      }

      if (msg.type === 'SESSION_ENDED') {
        setSessionEnded(true)
      }

      if (msg.type === 'ANALYSIS_READY') {
        router.push(`/results/${sessionId}`)
      }
    }

    ws.onclose = () => {}
    return () => ws.close()
  }, [session, sessionId, router])

  const handleTradeSuccess = useCallback((result: unknown) => {
    const r = result as { portfolio?: Portfolio }
    if (r.portfolio) {
      setPortfolio(r.portfolio)
    }
  }, [])

  if (loading || !session) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin text-emerald-400 mx-auto mb-4" size={40} />
          <p className="text-gray-400">Menyiapkan simulasi...</p>
        </div>
      </div>
    )
  }

  if (sessionEnded) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin text-violet-400 mx-auto mb-4" size={40} />
          <p className="text-white font-semibold mb-2">Sesi Selesai!</p>
          <p className="text-gray-400 text-sm">AI sedang menganalisis perilaku investasimu...</p>
        </div>
      </div>
    )
  }

  const selectedCompany = session.companies.find(c => c.id === selectedStockId) ?? session.companies[0]

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-800 px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <TrendingUp className="text-emerald-400" size={20} />
          <span className="text-white font-bold">SimVest</span>
          <span className="text-gray-600 text-sm ml-2 hidden sm:inline">
            {session.market_scenario.replace(/_/g, ' ')}
          </span>
        </div>
        <SimTimer remainingSec={remaining} />
      </header>

      {/* News Alert Overlay */}
      <NewsAlert news={activeNews} />

      {/* Main Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[220px_1fr_280px] gap-3 p-3 overflow-auto">
        {/* Left: Watchlist + Portfolio */}
        <div className="space-y-3">
          <Watchlist
            companies={session.companies}
            prices={prices}
            initialPrices={initialPrices}
            selectedId={selectedStockId}
            onSelect={setSelectedStockId}
          />
          <PortfolioBar
            portfolio={portfolio}
            companies={session.companies}
            prices={prices}
            initialCapital={session.initial_capital}
          />
        </div>

        {/* Center: Chart */}
        <div>
          {selectedCompany && (
            <StockChart
              company={selectedCompany}
              priceHistory={priceHistory[selectedStockId] ?? []}
            />
          )}
        </div>

        {/* Right: Trade Panel */}
        <div>
          <TradePanel
            sessionId={sessionId}
            companies={session.companies}
            prices={prices}
            portfolio={portfolio}
            onTradeSuccess={handleTradeSuccess}
            disabled={sessionEnded}
          />
        </div>
      </div>
    </div>
  )
}
