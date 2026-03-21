'use client'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, ReferenceLine } from 'recharts'
import { Company } from '@/types/simulation'

interface Props {
  company: Company
  priceHistory: { tick: number; price: number }[]
}

export default function StockChart({ company, priceHistory }: Props) {
  const initialPrice = priceHistory[0]?.price ?? 1000
  const currentPrice = priceHistory[priceHistory.length - 1]?.price ?? 1000
  const change = ((currentPrice - initialPrice) / initialPrice) * 100
  const isPositive = change >= 0

  const data = priceHistory.map((p) => ({
    tick: p.tick,
    price: Math.round(p.price),
    time: `${Math.floor(p.tick / 60)}:${String(p.tick % 60).padStart(2, '0')}`,
  }))

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-white font-bold text-lg">{company.ticker}</span>
            <span className="text-gray-500 text-sm">{company.name}</span>
          </div>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold font-mono text-white">
              {currentPrice.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
            </span>
            <span className={`text-sm font-medium ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
              {isPositive ? '+' : ''}{change.toFixed(2)}%
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500">{company.sector}</div>
          <div className={`text-xs px-2 py-0.5 rounded-full mt-1 ${
            company.archetype === 'speculative' ? 'bg-red-500/20 text-red-400' :
            company.archetype === 'growth' ? 'bg-blue-500/20 text-blue-400' :
            company.archetype === 'stable' ? 'bg-emerald-500/20 text-emerald-400' :
            'bg-yellow-500/20 text-yellow-400'
          }`}>
            {company.archetype}
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <XAxis
            dataKey="time"
            tick={{ fill: '#6b7280', fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            interval={59}
          />
          <YAxis
            domain={['auto', 'auto']}
            tick={{ fill: '#6b7280', fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            width={60}
            tickFormatter={(v: number) => v.toLocaleString('id-ID')}
          />
          <Tooltip
            contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
            labelStyle={{ color: '#9ca3af', fontSize: 11 }}
            formatter={(v) => [v != null ? Number(v).toLocaleString('id-ID') : '—', 'Harga']}
          />
          <ReferenceLine y={initialPrice} stroke="#374151" strokeDasharray="4 4" />
          <Line
            type="monotone"
            dataKey="price"
            stroke={isPositive ? '#10b981' : '#ef4444'}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: isPositive ? '#10b981' : '#ef4444' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
