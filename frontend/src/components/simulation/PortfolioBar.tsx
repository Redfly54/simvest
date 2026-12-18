'use client'
import { Portfolio, Company } from '@/types/simulation'
import { formatPct, formatRp } from '@/lib/format'

interface Props {
  portfolio: Portfolio
  companies: Company[]
  prices: Record<string, number>
  initialCapital: number
}

export default function PortfolioBar({ portfolio, companies, prices, initialCapital }: Props) {
  const holdings = companies
    .map((c) => {
      const shares = portfolio.holdings[c.id] ?? 0
      return { company: c, shares, value: shares * (prices[c.id] ?? 0) }
    })
    .filter((h) => h.shares > 0)

  const holdingValue = holdings.reduce((sum, h) => sum + h.value, 0)
  const totalValue = portfolio.cash + holdingValue
  const returnPct = ((totalValue - initialCapital) / initialCapital) * 100

  return (
    <section className="rounded-[var(--radius-panel)] border border-line bg-surface">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line px-5 py-4">
        <div>
          <h2 className="text-sm text-muted">Nilai portofolio</h2>
          <p className="num mt-1 text-2xl font-bold tracking-[-0.02em]">{formatRp(totalValue)}</p>
        </div>
        <dl className="flex gap-8 sm:text-right">
          <div>
            <dt className="text-sm text-muted">Imbal hasil</dt>
            <dd className={`num mt-1 font-semibold ${returnPct >= 0 ? 'text-up' : 'text-down'}`}>{formatPct(returnPct)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Kas</dt>
            <dd className="num mt-1 font-semibold">{formatRp(portfolio.cash)}</dd>
          </div>
        </dl>
      </header>

      {holdings.length === 0 ? (
        <p className="px-5 py-4 text-sm text-muted">Kamu belum memegang saham. Pilih saham, lalu beli dari panel order.</p>
      ) : (
        <div className="overflow-x-auto">
        <table className="w-full min-w-[340px] text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="px-3 pb-1 pt-3 first:pl-5 last:pr-5 sm:px-5 font-medium">Saham</th>
              <th className="px-3 pb-1 pt-3 first:pl-5 last:pr-5 sm:px-5 text-right font-medium">Lembar</th>
              <th className="px-3 pb-1 pt-3 first:pl-5 last:pr-5 sm:px-5 text-right font-medium">Nilai</th>
              <th className="px-3 pb-1 pt-3 first:pl-5 last:pr-5 sm:px-5 text-right font-medium">Porsi</th>
            </tr>
          </thead>
          <tbody className="num">
            {holdings.map((h) => (
              <tr key={h.company.id} className="border-t border-line first:border-t-0">
                <td className="px-3 py-2.5 first:pl-5 last:pr-5 sm:px-5 font-semibold">{h.company.ticker}</td>
                <td className="px-3 py-2.5 first:pl-5 last:pr-5 sm:px-5 text-right">{h.shares.toLocaleString('id-ID')}</td>
                <td className="px-3 py-2.5 first:pl-5 last:pr-5 sm:px-5 text-right">{formatRp(h.value)}</td>
                <td className="px-3 py-2.5 first:pl-5 last:pr-5 sm:px-5 text-right text-muted">
                  {totalValue > 0 ? Math.round((h.value / totalValue) * 100) : 0}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}
    </section>
  )
}
