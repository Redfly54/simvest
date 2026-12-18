import { Improvement } from '@/types/simulation'
import { humanize } from '@/lib/format'
import { dimensionLabels } from './DimensionScores'
import { Check } from 'lucide-react'

interface Props {
  improvements: Improvement[]
  positives: string[]
}

export default function Improvements({ improvements, positives }: Props) {
  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-xl font-bold tracking-[-0.015em]">Yang perlu dilatih</h2>
        {improvements.length === 0 ? (
          <p className="mt-4 border-t border-line pt-4 text-muted">Tidak ada saran perbaikan untuk sesi ini.</p>
        ) : (
          <ol className="mt-4">
            {improvements.map((imp, i) => (
              <li key={i} className="grid grid-cols-[28px_1fr] gap-x-3 border-t border-line py-4">
                <span className="num pt-px text-sm font-semibold text-brand">{i + 1}</span>
                <div>
                  <p className="font-semibold">{dimensionLabels[imp.dimension as keyof typeof dimensionLabels] ?? humanize(imp.dimension)}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{imp.advice}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      {positives.length > 0 && (
        <section>
          <h2 className="text-xl font-bold tracking-[-0.015em]">Yang sudah baik</h2>
          <ul className="mt-4">
            {positives.map((p, i) => (
              <li key={i} className="flex items-start gap-3 border-t border-line py-3.5 text-[15px] leading-relaxed">
                <Check size={16} className="mt-1 shrink-0 text-up" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
