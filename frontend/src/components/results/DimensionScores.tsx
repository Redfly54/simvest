import { DimensionScores as DS } from '@/types/simulation'
import { scoreTone } from './ProfileCard'

interface Props {
  scores: DS
}

export const dimensionLabels: Record<keyof DS, string> = {
  emotional_discipline: 'Disiplin emosi',
  risk_awareness: 'Kesadaran risiko',
  analytical_thinking: 'Berpikir analitis',
  diversification: 'Diversifikasi',
  decision_discipline: 'Disiplin keputusan',
}

export default function DimensionScores({ scores }: Props) {
  const data = (Object.entries(scores) as [keyof DS, number][]).map(([key, value]) => ({
    key,
    label: dimensionLabels[key] ?? key,
    score: value,
  }))

  return (
    <section>
      <h2 className="text-xl font-bold tracking-[-0.015em]">Skor per aspek</h2>
      <ul className="mt-4">
        {data.map((d) => {
          const tone = scoreTone(d.score, 10)
          return (
            <li key={d.key} className="border-t border-line py-4">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-medium">{d.label}</span>
                <span className="num text-sm">
                  <span className={`text-base font-bold ${tone.text}`}>{d.score}</span>
                  <span className="text-subtle">/10</span>
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-10 gap-1" aria-hidden="true">
                {Array.from({ length: 10 }, (_, i) => (
                  <span key={i} className={`h-1.5 rounded-full ${i < d.score ? tone.bar : 'bg-sunken'}`} />
                ))}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
