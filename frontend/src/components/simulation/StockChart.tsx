'use client'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, ReferenceLine, CartesianGrid } from 'recharts'
import { Company, StockArchetype } from '@/types/simulation'
import { formatClock, formatPct, formatPrice } from '@/lib/format'

interface Props {
  company: Company
  priceHistory: { tick: number; price: number }[]
}

const archetypeLabel: Record<StockArchetype, string> = {
  stable: 'Stabil',
  growth: 'Pertumbuhan',
  speculative: 'Spekulatif',
  dividend: 'Dividen',
}

const UP = '#0f8a5c'
const DOWN = '#d0393b'
const AXIS = '#6e7480'
const GRID = '#eef0f3'

export default function StockChart({ company, priceHistory }: Props) {
  const initialPrice = priceHistory[0]?.price ?? 1000
  const currentPrice = priceHistory[priceHistory.length - 1]?.price ?? 1000
  const change = ((currentPrice - initialPrice) / initialPrice) * 100
  const isPositive = change >= 0
  const stroke = isPositive ? UP : DOWN

  const data = priceHistory.map((p) => ({
    tick: p.tick,
    price: Math.round(p.price),
    time: formatClock(p.tick),
  }))

  return (
    <section className="rounded-[var(--radius-panel)] border border-line bg-surface">
      <header className="flex flex-wrap items-start justify-between gap-4 px-5 pb-2 pt-4">
        <div>
          <div className="flex items-baseline gap-2">
            <h2 className="text-lg font-bold tracking-[-0.01em]">{company.ticker}</h2>
            <span className="text-sm text-muted">{company.name}</span>
          </div>
          <div className="mt-1 flex items-baseline gap-3">
            <span className="num text-[1.75rem] font-bold tracking-[-0.02em]">{formatPrice(currentPrice)}</span>
            <span className={`num text-sm font-semibold ${isPositive ? 'text-up' : 'text-down'}`}>
              {formatPct(change)}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-muted">{company.sector}</span>
          <span className="rounded-full bg-sunken px-2.5 py-1 font-medium text-ink">{archetypeLabel[company.archetype]}</span>
        </div>
      </header>

      <div className="h-[260px] px-2 pb-3 sm:h-[300px]">
        {data.length < 2 ? (
          <div className="flex h-full items-center justify-center text-sm text-muted">Menunggu data harga pertama…</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: 24 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis
                dataKey="time"
                tick={{ fill: AXIS, fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                interval={59}
                minTickGap={24}
              />
              <YAxis
                domain={['auto', 'auto']}
                orientation="right"
                tick={{ fill: AXIS, fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                width={56}
                tickFormatter={(v: number) => formatPrice(v)}
              />
              <Tooltip
                cursor={{ stroke: '#c4cad3', strokeWidth: 1 }}
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #dce0e6',
                  borderRadius: 8,
                  boxShadow: '0 4px 12px rgba(22,24,29,0.08)',
                  fontSize: 13,
                }}
                labelStyle={{ color: AXIS, fontSize: 12, marginBottom: 2 }}
                itemStyle={{ color: '#16181d', fontWeight: 600 }}
                formatter={(v) => [v != null ? formatPrice(Number(v)) : '', 'Harga']}
                labelFormatter={(l) => `Menit ${l}`}
              />
              <ReferenceLine y={initialPrice} stroke="#c4cad3" strokeDasharray="4 4" />
              <Line
                type="monotone"
                dataKey="price"
                stroke={stroke}
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
                activeDot={{ r: 4, fill: stroke, stroke: '#fff', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  )
}
