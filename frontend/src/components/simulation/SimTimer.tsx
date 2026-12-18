'use client'
import { formatClock } from '@/lib/format'

interface Props {
  remainingSec: number
  totalSec?: number
}

export default function SimTimer({ remainingSec, totalSec = 900 }: Props) {
  const isUrgent = remainingSec < 120
  const progress = Math.min(100, Math.max(0, (remainingSec / totalSec) * 100))

  return (
    <div className="flex items-center gap-3" aria-label={`Sisa waktu ${formatClock(remainingSec)}`}>
      <div className="hidden h-1.5 w-28 overflow-hidden rounded-full bg-sunken sm:block" aria-hidden="true">
        <div
          className={`h-full rounded-full transition-[width] duration-1000 ease-linear ${isUrgent ? 'bg-down' : 'bg-ink'}`}
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className={`num text-lg font-bold ${isUrgent ? 'text-down' : 'text-ink'}`}>{formatClock(remainingSec)}</span>
    </div>
  )
}
