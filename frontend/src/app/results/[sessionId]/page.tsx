'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { AnalysisResult } from '@/types/simulation'
import { getAnalysisResult } from '@/lib/api'
import ProfileCard from '@/components/results/ProfileCard'
import DimensionScores from '@/components/results/DimensionScores'
import CriticalMoments from '@/components/results/CriticalMoments'
import Improvements from '@/components/results/Improvements'
import { TrendingUp, Loader2, RotateCcw } from 'lucide-react'
import Link from 'next/link'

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
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin text-violet-400 mx-auto mb-4" size={48} />
          <p className="text-white font-semibold text-lg mb-2">AI sedang menganalisis...</p>
          <p className="text-gray-400 text-sm">Membaca setiap keputusan yang kamu buat</p>
        </div>
      </div>
    )
  }

  if (error || !result) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">Hasil belum tersedia. Coba lagi.</p>
          <Link href="/dashboard" className="text-emerald-400 hover:text-emerald-300">
            Kembali ke Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="text-emerald-400" size={22} />
          <span className="text-white font-bold">SimVest</span>
        </div>
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <RotateCcw size={16} />
          Coba Lagi
        </Link>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Hasil Analisis Kamu</h1>
          <p className="text-gray-400">Berikut laporan perilaku investasimu berdasarkan simulasi tadi</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left column */}
          <div className="space-y-6">
            <ProfileCard result={result} />
            <CriticalMoments moments={result.critical_moments} />
          </div>

          {/* Right column */}
          <div className="space-y-6">
            <DimensionScores scores={result.dimension_scores} />
            <Improvements improvements={result.top_improvements} positives={result.positive_behaviors} />
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-8 py-4 rounded-xl transition-colors"
          >
            <RotateCcw size={18} />
            Simulasi Lagi dengan Skenario Berbeda
          </Link>
        </div>
      </div>
    </div>
  )
}
