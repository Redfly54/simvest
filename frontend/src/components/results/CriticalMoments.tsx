import { CriticalMoment } from '@/types/simulation'
import { AlertTriangle } from 'lucide-react'

interface Props {
  moments: CriticalMoment[]
}

export default function CriticalMoments({ moments }: Props) {
  if (moments.length === 0) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h3 className="text-white font-bold text-lg mb-4">Momen Kritis</h3>
        <p className="text-gray-400 text-sm text-center py-8">Tidak ada momen kritis terdeteksi. Bagus!</p>
      </div>
    )
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
      <h3 className="text-white font-bold text-lg mb-4">Momen Kritis</h3>
      <div className="space-y-4">
        {moments.map((m, i) => {
          const mins = Math.floor(m.timestamp_sec / 60)
          const secs = m.timestamp_sec % 60
          return (
            <div key={i} className="bg-gray-800 rounded-xl p-4 border-l-2 border-red-500">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle size={14} className="text-red-400" />
                <span className="text-red-400 text-xs font-semibold uppercase">{m.bias_type}</span>
                <span className="text-gray-500 text-xs ml-auto">
                  {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
                </span>
              </div>
              <p className="text-gray-200 text-sm mb-2">{m.description}</p>
              <div className="space-y-1.5">
                <div className="text-xs text-red-400">❌ {m.impact}</div>
                <div className="text-xs text-emerald-400">✅ {m.better_approach}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
