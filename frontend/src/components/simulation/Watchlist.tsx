'use client'
import { Company } from '@/types/simulation'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface Props {
  companies: Company[]
  prices: Record<string, number>
  initialPrices: Record<string, number>
  selectedId: string
  onSelect: (id: string) => void
}

export default function Watchlist({ companies, prices, initialPrices, selectedId, onSelect }: Props) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-800">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Watchlist</h3>
      </div>
      <div className="divide-y divide-gray-800">
        {companies.map((company) => {
          const price = prices[company.id] ?? 1000
          const initial = initialPrices[company.id] ?? 1000
          const change = ((price - initial) / initial) * 100
          const isPositive = change >= 0
          const isSelected = selectedId === company.id

          return (
            <button
              key={company.id}
              onClick={() => onSelect(company.id)}
              className={`w-full flex items-center justify-between px-4 py-3 hover:bg-gray-800/50 transition-colors ${
                isSelected ? 'bg-gray-800 border-l-2 border-emerald-500' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: company.color + '33', border: `1px solid ${company.color}44` }}
                >
                  <span style={{ color: company.color }}>{company.ticker.slice(0, 2)}</span>
                </div>
                <div className="text-left">
                  <div className="text-white text-sm font-medium">{company.ticker}</div>
                  <div className="text-gray-500 text-xs truncate max-w-[100px]">{company.sector}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-white text-sm font-mono">
                  {price.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
                </div>
                <div className={`text-xs flex items-center gap-0.5 justify-end ${
                  isPositive ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {isPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                  {isPositive ? '+' : ''}{change.toFixed(2)}%
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
