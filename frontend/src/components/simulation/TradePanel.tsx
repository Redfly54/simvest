'use client'
import { useState } from 'react'
import { Company, Portfolio } from '@/types/simulation'
import { executeTrade } from '@/lib/api'
import { Loader2 } from 'lucide-react'

interface Props {
  sessionId: string
  companies: Company[]
  prices: Record<string, number>
  portfolio: Portfolio
  onTradeSuccess: (result: unknown) => void
  disabled?: boolean
}

export default function TradePanel({ sessionId, companies, prices, portfolio, onTradeSuccess, disabled }: Props) {
  const [selectedStock, setSelectedStock] = useState(companies[0]?.id ?? '')
  const [action, setAction] = useState<'BUY' | 'SELL'>('BUY')
  const [quantity, setQuantity] = useState(100)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const currentPrice = prices[selectedStock] ?? 0
  const totalCost = currentPrice * quantity
  const maxBuy = Math.floor(portfolio.cash / (currentPrice || 1))
  const maxSell = portfolio.holdings[selectedStock] ?? 0

  async function handleTrade() {
    setLoading(true)
    setError('')
    try {
      const result = await executeTrade({ session_id: sessionId, action, stock_id: selectedStock, quantity })
      onTradeSuccess(result)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Trade failed')
    } finally {
      setLoading(false)
    }
  }

  const company = companies.find(c => c.id === selectedStock)

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Eksekusi Order</h3>

      {/* Stock Select */}
      <select
        value={selectedStock}
        onChange={(e) => setSelectedStock(e.target.value)}
        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm mb-3 focus:outline-none focus:border-emerald-500"
      >
        {companies.map(c => (
          <option key={c.id} value={c.id}>{c.ticker} — {c.name}</option>
        ))}
      </select>

      {/* Buy/Sell Toggle */}
      <div className="flex rounded-lg overflow-hidden border border-gray-700 mb-3">
        {(['BUY', 'SELL'] as const).map((a) => (
          <button
            key={a}
            onClick={() => setAction(a)}
            className={`flex-1 py-2 text-sm font-semibold transition-colors ${
              action === a
                ? a === 'BUY' ? 'bg-emerald-500 text-black' : 'bg-red-500 text-white'
                : 'bg-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            {a === 'BUY' ? 'Beli' : 'Jual'}
          </button>
        ))}
      </div>

      {/* Quantity */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs text-gray-400">Jumlah Lembar</label>
          <span className="text-xs text-gray-500">
            Maks: {action === 'BUY' ? maxBuy.toLocaleString() : maxSell.toLocaleString()}
          </span>
        </div>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-emerald-500"
          min={1}
        />
        <div className="flex gap-1 mt-1.5">
          {[25, 50, 75, 100].map((pct) => (
            <button
              key={pct}
              onClick={() => {
                const max = action === 'BUY' ? maxBuy : maxSell
                setQuantity(Math.max(1, Math.floor(max * pct / 100)))
              }}
              className="flex-1 text-xs py-1 bg-gray-800 hover:bg-gray-700 text-gray-400 rounded"
            >
              {pct}%
            </button>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="bg-gray-800 rounded-lg p-3 mb-3 space-y-1.5 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-400">Harga/lembar</span>
          <span className="text-white font-mono">{currentPrice.toLocaleString('id-ID', { maximumFractionDigits: 0 })}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Total</span>
          <span className={`font-mono font-semibold ${action === 'BUY' ? 'text-red-400' : 'text-emerald-400'}`}>
            {action === 'BUY' ? '-' : '+'}Rp {totalCost.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
          </span>
        </div>
        <div className="flex justify-between border-t border-gray-700 pt-1.5">
          <span className="text-gray-400">Kas tersisa</span>
          <span className="text-white font-mono">
            Rp {(portfolio.cash - (action === 'BUY' ? totalCost : 0)).toLocaleString('id-ID', { maximumFractionDigits: 0 })}
          </span>
        </div>
      </div>

      {error && <p className="text-red-400 text-xs mb-3">{error}</p>}

      <button
        onClick={handleTrade}
        disabled={loading || disabled || (action === 'BUY' && totalCost > portfolio.cash) || (action === 'SELL' && quantity > maxSell)}
        className={`w-full py-3 rounded-xl font-bold text-sm transition-colors disabled:opacity-50 ${
          action === 'BUY'
            ? 'bg-emerald-500 hover:bg-emerald-400 text-black'
            : 'bg-red-500 hover:bg-red-400 text-white'
        }`}
      >
        {loading
          ? <Loader2 size={16} className="animate-spin mx-auto" />
          : `${action === 'BUY' ? 'Beli' : 'Jual'} ${company?.ticker}`
        }
      </button>
    </div>
  )
}
