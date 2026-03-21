'use client'
import { Clock } from 'lucide-react'

interface Props {
  remainingSec: number
}

export default function SimTimer({ remainingSec }: Props) {
  const mins = Math.floor(remainingSec / 60)
  const secs = remainingSec % 60
  const isUrgent = remainingSec < 120

  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${
      isUrgent ? 'border-red-500/50 bg-red-500/10 text-red-400' : 'border-gray-700 bg-gray-800 text-gray-300'
    }`}>
      <Clock size={16} />
      <span className="font-mono font-bold text-lg">
        {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
      </span>
    </div>
  )
}
