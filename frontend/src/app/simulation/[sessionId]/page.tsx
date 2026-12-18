'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Session, Portfolio, PriceUpdate, NewsEvent, MarketScenario } from '@/types/simulation'
import StockChart from '@/components/simulation/StockChart'
import Watchlist from '@/components/simulation/Watchlist'
import TradePanel from '@/components/simulation/TradePanel'
import PortfolioBar from '@/components/simulation/PortfolioBar'
import NewsAlert from '@/components/simulation/NewsAlert'
import SimTimer from '@/components/simulation/SimTimer'
import AppHeader from '@/components/ui/AppHeader'
import StatusScreen from '@/components/ui/StatusScreen'

const scenarioLabel: Record<MarketScenario, string> = {
  BULL_STABLE: 'Naik stabil',
  BULL_VOLATILE: 'Naik bergejolak',
  BEAR_GRADUAL: 'Turun perlahan',
  BEAR_CRASH: 'Jatuh tajam',
  SIDEWAYS_SWING: 'Bergerak menyamping',
  BUBBLE_BURST: 'Gelembung pecah',
  RECOVERY: 'Pemulihan',
}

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
    return <StatusScreen title="Menyiapkan simulasi" description="Memuat saham dan menghubungkan ke pasar simulasi." />
  }

  if (sessionEnded) {
    return (
      <StatusScreen
        title="Waktu habis"
        description="AI sedang membaca setiap keputusanmu. Laporan akan terbuka otomatis setelah siap."
      />
    )
  }

  const selectedCompany = session.companies.find(c => c.id === selectedStockId) ?? session.companies[0]

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader
        wide
        logoHref="/dashboard"
        middle={
          <p className="hidden truncate border-l border-line pl-4 text-sm text-muted sm:block">
            Skenario: <span className="font-medium text-ink">{scenarioLabel[session.market_scenario] ?? session.market_scenario}</span>
          </p>
        }
      >
        <SimTimer remainingSec={remaining} totalSec={session.duration_sec || 900} />
      </AppHeader>

      <NewsAlert news={activeNews} companies={session.companies} />

      <main className="grid flex-1 grid-cols-1 gap-4 p-4 lg:grid-cols-[240px_minmax(0,1fr)_300px] lg:items-start">
        <div className="lg:sticky lg:top-4">
          <Watchlist
            companies={session.companies}
            prices={prices}
            initialPrices={initialPrices}
            selectedId={selectedStockId}
            onSelect={setSelectedStockId}
          />
        </div>

        <div className="min-w-0 space-y-4">
          {selectedCompany && (
            <StockChart company={selectedCompany} priceHistory={priceHistory[selectedCompany.id] ?? []} />
          )}
          <PortfolioBar
            portfolio={portfolio}
            companies={session.companies}
            prices={prices}
            initialCapital={session.initial_capital}
          />
        </div>

        <div className="lg:sticky lg:top-4">
          <TradePanel
            sessionId={sessionId}
            companies={session.companies}
            prices={prices}
            portfolio={portfolio}
            selectedId={selectedStockId}
            onSelectStock={setSelectedStockId}
            onTradeSuccess={handleTradeSuccess}
            disabled={sessionEnded}
          />
        </div>
      </main>
    </div>
  )
}
