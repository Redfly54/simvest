import { Loader2 } from 'lucide-react'
import { LogoMark } from './Logo'

interface Props {
  title: string
  description?: string
  loading?: boolean
  children?: React.ReactNode
}

/** Full-screen state for loading, waiting and errors. */
export default function StatusScreen({ title, description, loading = true, children }: Props) {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-sm text-center" role="status" aria-live="polite">
        <div className="mb-6 flex justify-center">
          {loading ? <Loader2 className="animate-spin text-brand" size={28} aria-hidden="true" /> : <LogoMark size={28} />}
        </div>
        <h1 className="text-lg font-semibold tracking-[-0.01em]">{title}</h1>
        {description && <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </main>
  )
}
