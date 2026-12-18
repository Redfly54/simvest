'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { AnalysisResult } from '@/types/simulation'
import { getAnalysisResult } from '@/lib/api'
import ProfileCard from '@/components/results/ProfileCard'
import DimensionScores from '@/components/results/DimensionScores'
import CriticalMoments from '@/components/results/CriticalMoments'
import Improvements from '@/components/results/Improvements'
import { RotateCcw } from 'lucide-react'
import Link from 'next/link'
import AppHeader from '@/components/ui/AppHeader'
import StatusScreen from '@/components/ui/StatusScreen'
import { buttonClass } from '@/components/ui/Button'

export default function ResultsPage() {
  const params = useParams()
  const sessionId = params.sessionId as string

  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let attempts = 0
    const maxAttempts = 30
    let timeoutId: ReturnType<typeof setTimeout>

    const poll = async () => {
      try {
        const data = await getAnalysisResult(sessionId)
        setResult(data)
        setLoading(false)
      } catch {
        attempts++
        if (attempts < maxAttempts) {
          timeoutId = setTimeout(poll, 2000)
        } else {
          setError(true)
          setLoading(false)
        }
      }
    }

    poll()
    return () => clearTimeout(timeoutId)
  }, [sessionId])

  if (loading) {
    return (
      <StatusScreen
        title="Menyusun laporanmu"
        description="AI sedang membaca setiap keputusan dari sesi tadi. Biasanya selesai dalam satu menit."
      />
    )
  }

  if (error || !result) {
    return (
      <StatusScreen
        loading={false}
        title="Laporan belum tersedia"
        description="Analisis belum selesai setelah satu menit menunggu. Muat ulang halaman ini untuk memeriksa lagi."
      >
        <div className="flex justify-center gap-3">
          <button type="button" onClick={() => window.location.reload()} className={buttonClass('primary', 'md')}>
            Muat ulang
          </button>
          <Link href="/dashboard" className={buttonClass('secondary', 'md')}>
            Ke dashboard
          </Link>
        </div>
      </StatusScreen>
    )
  }

  return (
    <div className="min-h-screen">
      <AppHeader logoHref="/dashboard">
        <Link href="/dashboard" className={buttonClass('secondary', 'sm')}>
          <RotateCcw size={15} aria-hidden="true" />
          Simulasi lagi
        </Link>
      </AppHeader>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <ProfileCard result={result} />

        <div className="mt-16 grid gap-16 lg:grid-cols-2 lg:gap-14">
          <DimensionScores scores={result.dimension_scores} />
          <Improvements improvements={result.top_improvements} positives={result.positive_behaviors} />
        </div>

        <div className="mt-16">
          <CriticalMoments moments={result.critical_moments} />
        </div>

        <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[var(--radius-panel)] bg-ink px-6 py-8 text-white sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="text-xl font-bold tracking-[-0.015em]">Coba lagi dengan skenario lain</h2>
            <p className="mt-1 max-w-[52ch] text-white/70">
              Sesi berikutnya memakai saham dan kondisi pasar yang berbeda. Bandingkan skornya dengan laporan ini.
            </p>
          </div>
          <Link href="/dashboard" className={buttonClass('primary', 'lg')}>
            Mulai sesi baru
          </Link>
        </section>
      </main>
    </div>
  )
}
