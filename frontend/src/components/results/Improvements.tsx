import { Improvement } from '@/types/simulation'
import { Lightbulb, CheckCircle } from 'lucide-react'

interface Props {
  improvements: Improvement[]
  positives: string[]
}

export default function Improvements({ improvements, positives }: Props) {
  return (
    <div className="space-y-4">
      {positives.length > 0 && (
        <div className="bg-emerald-950 border border-emerald-800 rounded-2xl p-6">
          <h3 className="text-emerald-400 font-bold text-lg mb-4 flex items-center gap-2">
            <CheckCircle size={20} /> Yang Sudah Bagus
          </h3>
          <ul className="space-y-2">
            {positives.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-emerald-200">
                <span className="text-emerald-400 mt-0.5">•</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
          <Lightbulb size={20} className="text-yellow-400" /> Fokus Perbaikan
        </h3>
        <div className="space-y-4">
          {improvements.map((imp, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="text-yellow-400 text-xs font-semibold uppercase mb-2">{imp.dimension}</div>
              <p className="text-gray-200 text-sm leading-relaxed">{imp.advice}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
