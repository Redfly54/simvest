'use client'
import { DimensionScores as DS } from '@/types/simulation'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts'

interface Props {
  scores: DS
}

const labels: Record<keyof DS, string> = {
  emotional_discipline: 'Emosi',
  risk_awareness: 'Risiko',
  analytical_thinking: 'Analitis',
  diversification: 'Diversifikasi',
  decision_discipline: 'Disiplin',
}

export default function DimensionScores({ scores }: Props) {
  const data = (Object.entries(scores) as [keyof DS, number][]).map(([key, value]) => ({
    dimension: labels[key],
    score: value,
  }))

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
      <h3 className="text-white font-bold text-lg mb-4">Skor per Dimensi</h3>

      <ResponsiveContainer width="100%" height={220}>
        <RadarChart data={data}>
          <PolarGrid stroke="#374151" />
          <PolarAngleAxis dataKey="dimension" tick={{ fill: '#9ca3af', fontSize: 12 }} />
          <Radar name="score" dataKey="score" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
        </RadarChart>
      </ResponsiveContainer>

      <div className="space-y-3 mt-4">
        {data.map((d) => (
          <div key={d.dimension}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-300">{d.dimension}</span>
              <span className={`font-bold ${
                d.score >= 7 ? 'text-emerald-400' :
                d.score >= 4 ? 'text-yellow-400' : 'text-red-400'
              }`}>{d.score}/10</span>
            </div>
            <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  d.score >= 7 ? 'bg-emerald-500' :
                  d.score >= 4 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${d.score * 10}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
