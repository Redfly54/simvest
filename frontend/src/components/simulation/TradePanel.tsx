'use client'
import { useState } from 'react'
import { Company, Portfolio } from '@/types/simulation'
import { executeTrade } from '@/lib/api'
import { Loader2 } from 'lucide-react'
import { formatPrice, formatRp } from '@/lib/format'
import { buttonClass } from '@/components/ui/Button'

interface Props {
  sessionId: string
  companies: Company[]
  prices: Record<string, number>
  portfolio: Portfolio
  selectedId: string
  onSelectStock: (id: string) => void
  onTradeSuccess: (result: unknown) => void
  disabled?: boolean
}

type Action = 'BUY' | 'SELL'

export default function TradePanel({
  sessionId,
  companies,
  prices,
  portfolio,
  selectedId,
  onSelectStock,
  onTradeSuccess,
  disabled,
}: Props) {
  const [action, setAction] = useState<Action>('BUY')
  const [quantity, setQuantity] = useState(100)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [lastTrade, setLastTrade] = useState('')

  const selectedStock = selectedId || companies[0]?.id || ''
  const company = companies.find((c) => c.id === selectedStock)
  const currentPrice = prices[selectedStock] ?? 0
  const totalCost = currentPrice * quantity
  const maxBuy = Math.floor(portfolio.cash / (currentPrice || 1))
  const maxSell = portfolio.holdings[selectedStock] ?? 0
  const max = action === 'BUY' ? maxBuy : maxSell
  const isBuy = action === 'BUY'
  const verb = isBuy ? 'Beli' : 'Jual'

  const blockedReason =
    isBuy && totalCost > portfolio.cash
      ? 'Kas tidak cukup untuk jumlah ini.'
      : !isBuy && maxSell === 0
        ? `Kamu belum memegang ${company?.ticker ?? 'saham ini'}.`
        : !isBuy && quantity > maxSell
          ? `Kamu hanya memegang ${maxSell.toLocaleString('id-ID')} lembar.`
          : ''

  async function handleTrade() {
    setLoading(true)
    setError('')
    setLastTrade('')
    try {
      const result = await executeTrade({ session_id: sessionId, action, stock_id: selectedStock, quantity })
      onTradeSuccess(result)
      setLastTrade(`${quantity.toLocaleString('id-ID')} lembar ${company?.ticker ?? ''} ${isBuy ? 'dibeli' : 'dijual'}.`)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Order gagal dikirim. Coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'h-10 w-full rounded-[var(--radius-control)] border border-line-strong bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none'

  return (
    <section className="rounded-[var(--radius-panel)] border border-line bg-surface">
      <header className="border-b border-line px-4 py-3">
        <h2 className="text-sm font-semibold">Order</h2>
      </header>

      <div className="space-y-4 p-4">
        <div>
          <label htmlFor="trade-stock" className="mb-1.5 block text-sm text-muted">
            Saham
          </label>
          <select id="trade-stock" value={selectedStock} onChange={(e) => onSelectStock(e.target.value)} className={inputClass}>
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.ticker}, {c.name}
              </option>
            ))}
          </select>
        </div>

        <div role="radiogroup" aria-label="Jenis order" className="grid grid-cols-2 gap-1 rounded-[var(--radius-control)] bg-sunken p-1">
          {(['BUY', 'SELL'] as const).map((a) => {
            const active = action === a
            return (
              <button
                key={a}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setAction(a)}
                className={`h-9 rounded-md text-sm font-semibold transition-colors ${
                  active
                    ? a === 'BUY'
                      ? 'bg-surface text-up shadow-[0_1px_2px_rgba(22,24,29,0.08)]'
                      : 'bg-surface text-down shadow-[0_1px_2px_rgba(22,24,29,0.08)]'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {a === 'BUY' ? 'Beli' : 'Jual'}
              </button>
            )
          })}
        </div>

        <div>
          <div className="mb-1.5 flex items-baseline justify-between">
            <label htmlFor="trade-qty" className="text-sm text-muted">
              Jumlah lembar
            </label>
            <span className="num text-xs text-subtle">Maks. {max.toLocaleString('id-ID')}</span>
          </div>
          <input
            id="trade-qty"
            type="number"
            inputMode="numeric"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className={`${inputClass} num`}
          />
          <div className="mt-2 grid grid-cols-4 gap-1">
            {[25, 50, 75, 100].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => setQuantity(Math.max(1, Math.floor((max * pct) / 100)))}
                className="num h-8 rounded-md border border-line text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                {pct === 100 ? 'Maks' : `${pct}%`}
              </button>
            ))}
          </div>
        </div>

        <dl className="num space-y-2 rounded-[var(--radius-control)] bg-paper p-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Harga per lembar</dt>
            <dd>{formatPrice(currentPrice)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">{isBuy ? 'Total bayar' : 'Total diterima'}</dt>
            <dd className="font-semibold">{formatRp(totalCost)}</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-2">
            <dt className="text-muted">Kas setelah order</dt>
            <dd>{formatRp(portfolio.cash + (isBuy ? -totalCost : totalCost))}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={handleTrade}
          disabled={loading || disabled || Boolean(blockedReason)}
          className={buttonClass(isBuy ? 'buy' : 'sell', 'md', 'w-full')}
        >
          {loading ? <Loader2 size={16} className="animate-spin" aria-label="Mengirim order" /> : `${verb} ${company?.ticker ?? ''}`}
        </button>

        <div aria-live="polite" className="min-h-[1.25rem] text-sm">
          {error ? (
            <p className="text-down">{error}</p>
          ) : blockedReason ? (
            <p className="text-muted">{blockedReason}</p>
          ) : lastTrade ? (
            <p className="text-up">{lastTrade}</p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
