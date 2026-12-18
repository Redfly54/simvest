'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import { createSession } from '@/lib/api'
import { buttonClass } from '@/components/ui/Button'

export default function StartSimulationButton() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const router = useRouter()

  async function handleStart() {
    setLoading(true)
    setError(false)
    try {
      const { session } = await createSession()
      router.push(`/simulation/${session.id}`)
    } catch {
      setLoading(false)
      setError(true)
    }
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <button type="button" onClick={handleStart} disabled={loading} className={buttonClass('primary', 'lg')}>
        {loading && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
        {loading ? 'Menyiapkan sesi…' : 'Mulai simulasi'}
      </button>
      {error && (
        <p role="alert" className="text-sm text-down">
          Sesi tidak bisa dibuat karena server simulasi tidak merespons. Pastikan server berjalan, lalu coba lagi.
        </p>
      )}
    </div>
  )
}
