'use client'
import { Portfolio, Company } from '@/types/simulation'

interface Props {
  portfolio: Portfolio
  companies: Company[]
  prices: Record<string, number>
  initialCapital: number
}

export default function PortfolioBar({ portfolio, companies, prices, initialCapital }: Props) {
  const totalHoldingValue = Object.entries(portfolio.holdings).reduce((sum, [id, shares]) => {
    return sum + (prices[id] ?? 0) * shares
  }, 0)

  const totalValue = portfolio.cash + totalHoldingValue
  const returnPct = ((totalValue - initialCapital) / initialCapital) * 100
  const isPositive = returnPct >= 0

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Portfolio</span>
        <span className={`text-sm font-bold ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
          {isPositive ? '+' : ''}{returnPct.toFixed(2)}%
        </span>
      </div>

      <div className="text-2xl font-bold font-mono text-white mb-3">
        Rp {totalValue.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Kas</span>
          <span className="text-gray-300 font-mono">Rp {portfolio.cash.toLocaleString('id-ID', { maximumFractionDigits: 0 })}</span>
        </div>
        {companies.map((c) => {
          const shares = portfolio.holdings[c.id] ?? 0
          if (shares === 0) return null
          const val = shares * (prices[c.id] ?? 0)
          return (
            <div key={c.id} className="flex justify-between">
              <span className="text-gray-500">{c.ticker} &times; {shares.toLocaleString()}</span>
              <span className="text-gray-300 font-mono">Rp {val.toLocaleString('id-ID', { maximumFractionDigits: 0 })}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
