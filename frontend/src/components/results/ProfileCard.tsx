import { AnalysisResult } from '@/types/simulation'

interface Props {
  result: AnalysisResult
}

export function scoreTone(score: number, max = 100) {
  const ratio = score / max
  if (ratio >= 0.7) return { text: 'text-up', bar: 'bg-up', soft: 'bg-up-soft' }
  if (ratio >= 0.4) return { text: 'text-warn', bar: 'bg-warn', soft: 'bg-warn-soft' }
  return { text: 'text-down', bar: 'bg-down', soft: 'bg-down-soft' }
}

export default function ProfileCard({ result }: Props) {
  const status =
    result.readiness_status === 'Siap Investasi'
      ? 'bg-up-soft text-up'
      : result.readiness_status === 'Siap dengan Bimbingan'
        ? 'bg-warn-soft text-warn'
        : 'bg-down-soft text-down'
  const tone = scoreTone(result.readiness_score)
  const score = Math.max(0, Math.min(100, result.readiness_score))

  return (
    <section className="grid overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface md:grid-cols-[260px_1fr]">
      <div className="border-b border-line p-6 md:border-b-0 md:border-r sm:p-8">
        <p className="text-sm text-muted">Skor kesiapan</p>
        <p className="mt-2 flex items-baseline gap-1">
          <span className={`num text-[4.5rem] font-bold leading-none tracking-[-0.04em] ${tone.text}`}>{score}</span>
          <span className="num text-lg font-semibold text-subtle">/100</span>
        </p>
        <div
          className="mt-5 h-2 overflow-hidden rounded-full bg-sunken"
          role="meter"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={score}
          aria-label="Skor kesiapan"
        >
          <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${score}%` }} />
        </div>
        <span className={`mt-5 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${status}`}>
          {result.readiness_status}
        </span>
      </div>

      <div className="p-6 sm:p-8">
        <h1 className="text-[2rem] font-bold leading-tight tracking-[-0.025em]">{result.profile}</h1>
        <p className="mt-4 max-w-[65ch] text-[17px] leading-[1.7] text-ink/85">{result.narrative}</p>
      </div>
    </section>
  )
}
