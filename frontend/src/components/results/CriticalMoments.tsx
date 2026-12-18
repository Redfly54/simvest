import { CriticalMoment } from '@/types/simulation'
import { formatClock, humanize } from '@/lib/format'

interface Props {
  moments: CriticalMoment[]
}

export default function CriticalMoments({ moments }: Props) {
  return (
    <section>
      <h2 className="text-xl font-bold tracking-[-0.015em]">Momen kritis</h2>
      <p className="mt-1 text-muted">Keputusan yang paling memengaruhi skormu, diurutkan menurut waktu sesi.</p>

      {moments.length === 0 ? (
        <p className="mt-6 border-t border-line pt-6 text-muted">
          AI tidak menemukan keputusan yang dipicu bias selama sesi ini.
        </p>
      ) : (
        <ol className="mt-6">
          {[...moments]
            .sort((a, b) => a.timestamp_sec - b.timestamp_sec)
            .map((m, i) => (
              <li key={i} className="grid gap-x-8 gap-y-2 border-t border-line py-6 sm:grid-cols-[120px_1fr]">
                <div>
                  <p className="num text-sm font-semibold">Menit {formatClock(m.timestamp_sec)}</p>
                  <p className="mt-1 inline-flex rounded-full bg-down-soft px-2.5 py-0.5 text-xs font-semibold text-down">
                    {humanize(m.bias_type)}
                  </p>
                </div>
                <div className="max-w-[65ch]">
                  <p className="leading-relaxed">{m.description}</p>
                  <dl className="mt-4 grid gap-4 text-[15px] leading-relaxed md:grid-cols-2">
                    <div className="border-l-2 border-down pl-3">
                      <dt className="font-semibold text-down">Dampaknya</dt>
                      <dd className="mt-1 text-muted">{m.impact}</dd>
                    </div>
                    <div className="border-l-2 border-up pl-3">
                      <dt className="font-semibold text-up">Yang lebih baik</dt>
                      <dd className="mt-1 text-muted">{m.better_approach}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
        </ol>
      )}
    </section>
  )
}
