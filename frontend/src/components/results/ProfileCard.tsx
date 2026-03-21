import { AnalysisResult } from '@/types/simulation'
import { Shield, AlertTriangle, CheckCircle } from 'lucide-react'

interface Props {
  result: AnalysisResult
}

const profileEmoji: Record<string, string> = {
  'Conservative Planner': '🛡️',
  'Growth Seeker': '🚀',
  'Balanced Investor': '⚖️',
  'FOMO Chaser': '🔥',
  'Panic Seller': '😱',
}

export default function ProfileCard({ result }: Props) {
  const isReady = result.readiness_status === 'Siap Investasi'
  const isPartial = result.readiness_status === 'Siap dengan Bimbingan'

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
      <div className="text-center mb-6">
        <div className="text-5xl mb-3">{profileEmoji[result.profile] ?? '📊'}</div>
        <h2 className="text-2xl font-bold text-white mb-1">{result.profile}</h2>
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${
          isReady ? 'bg-emerald-500/20 text-emerald-400' :
          isPartial ? 'bg-yellow-500/20 text-yellow-400' :
          'bg-red-500/20 text-red-400'
        }`}>
          {isReady ? <CheckCircle size={14} /> : isPartial ? <Shield size={14} /> : <AlertTriangle size={14} />}
          {result.readiness_status}
        </div>
      </div>

      {/* Score */}
      <div className="text-center mb-6">
        <div className="text-6xl font-bold font-mono text-white">{result.readiness_score}</div>
        <div className="text-gray-400 text-sm mt-1">Skor Kesiapan / 100</div>
        <div className="mt-3 h-2 bg-gray-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${
              result.readiness_score >= 70 ? 'bg-emerald-500' :
              result.readiness_score >= 40 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${result.readiness_score}%` }}
          />
        </div>
      </div>

      {/* Narrative */}
      <div className="bg-gray-800 rounded-xl p-4">
        <h3 className="text-white font-semibold text-sm mb-2">Analisis AI</h3>
        <p className="text-gray-300 text-sm leading-relaxed">{result.narrative}</p>
      </div>
    </div>
  )
}
