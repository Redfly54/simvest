'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createSession } from '@/lib/api'
import { Loader2, Play } from 'lucide-react'

export default function StartSimulationButton() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleStart() {
    setLoading(true)
    try {
      const { session } = await createSession()
      router.push(`/simulation/${session.id}`)
    } catch {
      setLoading(false)
      alert('Gagal memulai sesi. Pastikan server berjalan.')
    }
  }

  return (
    <button
      onClick={handleStart}
      disabled={loading}
      className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-black font-bold px-8 py-4 rounded-xl text-lg transition-colors"
    >
      {loading ? <Loader2 size={20} className="animate-spin" /> : <Play size={20} />}
      {loading ? 'Menyiapkan Simulasi...' : 'Mulai Sekarang'}
    </button>
  )
}
