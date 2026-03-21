'use client'
import { useEffect, useState } from 'react'
import { NewsEvent } from '@/types/simulation'
import { AlertTriangle, TrendingUp, X } from 'lucide-react'

interface Props {
  news: NewsEvent | null
}

export default function NewsAlert({ news }: Props) {
  const [visible, setVisible] = useState(false)
  const [current, setCurrent] = useState<NewsEvent | null>(null)

  useEffect(() => {
    if (news) {
      setCurrent(news)
      setVisible(true)
      const t = setTimeout(() => setVisible(false), 8000)
      return () => clearTimeout(t)
    }
  }, [news])

  if (!visible || !current) return null

  const isPositive = current.impact_pct > 0

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-full max-w-xl px-4">
      <div className={`rounded-xl border p-4 shadow-2xl ${
        isPositive
          ? 'bg-emerald-950 border-emerald-500/50'
          : 'bg-red-950 border-red-500/50'
      }`}>
        <div className="flex items-start gap-3">
          <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
            isPositive ? 'bg-emerald-500/20' : 'bg-red-500/20'
          }`}>
            {isPositive
              ? <TrendingUp size={16} className="text-emerald-400" />
              : <AlertTriangle size={16} className="text-red-400" />
            }
          </div>
          <div className="flex-1">
            <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${
              isPositive ? 'text-emerald-400' : 'text-red-400'
            }`}>
              {isPositive ? 'Berita Positif' : 'Berita Negatif'} — {isPositive ? '+' : ''}{current.impact_pct.toFixed(1)}%
            </div>
            <div className="text-white font-semibold text-sm mb-1">{current.title}</div>
            <div className="text-gray-400 text-xs">{current.content}</div>
          </div>
          <button onClick={() => setVisible(false)} className="text-gray-500 hover:text-gray-300">
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
