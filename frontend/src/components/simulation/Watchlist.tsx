'use client'
import { Company } from '@/types/simulation'
import { formatPct, formatPrice } from '@/lib/format'
import Panel from '@/components/ui/Panel'

interface Props {
  companies: Company[]
  prices: Record<string, number>
  initialPrices: Record<string, number>
  selectedId: string
  onSelect: (id: string) => void
}

export default function Watchlist({ companies, prices, initialPrices, selectedId, onSelect }: Props) {
  return (
    <Panel title="Daftar saham" bodyClassName="">
      <ul className="divide-y divide-line">
        {companies.map((company) => {
          const price = prices[company.id] ?? 1000
          const initial = initialPrices[company.id] ?? 1000
          const change = ((price - initial) / initial) * 100
          const isSelected = selectedId === company.id

          return (
            <li key={company.id}>
              <button
                type="button"
                onClick={() => onSelect(company.id)}
                aria-pressed={isSelected}
                className={`relative flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                  isSelected ? 'bg-sunken' : 'hover:bg-paper'
                }`}
              >
                {isSelected && <span className="absolute inset-y-2 left-0 w-[3px] rounded-r bg-brand" aria-hidden="true" />}
                <span className="min-w-0">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: company.color }} aria-hidden="true" />
                    <span className="text-sm font-semibold">{company.ticker}</span>
                  </span>
                  <span className="mt-0.5 block truncate pl-4 text-xs text-muted">{company.sector}</span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="num block text-sm font-semibold">{formatPrice(price)}</span>
                  <span className={`num block text-xs font-medium ${change >= 0 ? 'text-up' : 'text-down'}`}>
                    {formatPct(change)}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}
