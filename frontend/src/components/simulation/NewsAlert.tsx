'use client'
import { useEffect, useState } from 'react'
import { Company, NewsEvent } from '@/types/simulation'
import { X } from 'lucide-react'
import { formatPct } from '@/lib/format'

interface Props {
  news: NewsEvent | null
  companies: Company[]
}

export default function NewsAlert({ news, companies }: Props) {
  // Hides a news item after 8 seconds or when the user closes it.
  const [dismissed, setDismissed] = useState<NewsEvent | null>(null)

  useEffect(() => {
    if (!news) return
    const t = setTimeout(() => setDismissed(news), 8000)
    return () => clearTimeout(t)
  }, [news])

  const current = news
  if (!current || dismissed === current) return null

  const isPositive = current.impact_pct > 0
  const ticker = companies.find((c) => c.id === current.affected_stock_id)?.ticker

  return (
    <div className="pointer-events-none fixed inset-x-0 top-[68px] z-50 flex justify-center px-4" role="status" aria-live="assertive">
      <article
        key={current.id}
        className="pointer-events-auto relative w-full max-w-lg animate-news-in overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface shadow-[0_12px_32px_rgba(22,24,29,0.14)]"
      >
        <span className={`absolute inset-y-0 left-0 w-1 ${isPositive ? 'bg-up' : 'bg-down'}`} aria-hidden="true" />
        <div className="flex items-start gap-3 py-4 pl-5 pr-3">
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-x-2 text-xs">
              <span className="font-semibold text-ink">Berita{ticker ? ` ${ticker}` : ''}</span>
              <span className={`num rounded-full px-2 py-0.5 font-semibold ${isPositive ? 'bg-up-soft text-up' : 'bg-down-soft text-down'}`}>
                Dampak {formatPct(current.impact_pct)}
              </span>
            </p>
            <h2 className="mt-2 font-semibold leading-snug">{current.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">{current.content}</p>
          </div>
          <button
            type="button"
            onClick={() => setDismissed(current)}
            aria-label="Tutup berita"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted hover:bg-sunken hover:text-ink"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </article>
    </div>
  )
}
