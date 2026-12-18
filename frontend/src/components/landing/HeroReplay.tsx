'use client'
import { useState } from 'react'
import { RotateCcw } from 'lucide-react'

// Illustrative price path in a 600 x 260 box. Smaller y means a higher price.
const POINTS: [number, number][] = [
  [0, 170], [30, 160], [60, 165], [90, 148], [120, 150], [150, 135], [180, 140],
  [210, 122], [240, 128], [260, 118],
  [275, 150], [290, 172], [305, 165], [320, 190], [335, 200],
  [350, 185], [380, 178], [410, 160], [440, 150], [470, 132], [500, 126],
  [530, 108], [560, 100], [600, 88],
]
const W = 600
const H = 260
const NEWS = POINTS[9]
const SELL = POINTS[14]
const END = POINTS[POINTS.length - 1]

const line = POINTS.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')
const afterSell = POINTS.slice(14)
const missed =
  `M${SELL[0]},${SELL[1]} ` +
  afterSell.map(([x, y]) => `L${x},${y}`).join(' ') +
  ` L${END[0]},${SELL[1]} Z`

const pos = ([x, y]: [number, number]) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` })
const reveal = (delay: number, duration = 400) => ({
  animation: `appear ${duration}ms ease-out ${delay}ms both`,
})

export default function HeroReplay() {
  const [run, setRun] = useState(0)

  return (
    <figure className="rounded-[var(--radius-panel)] border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <figcaption className="text-sm text-muted">
          Ilustrasi satu sesi, saham <span className="font-semibold text-ink">KRTA</span>
        </figcaption>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted transition-colors hover:bg-sunken hover:text-ink"
        >
          <RotateCcw size={14} aria-hidden="true" />
          Putar ulang
        </button>
      </div>

      <div key={run} className="relative mx-4 mb-2 mt-6 sm:mx-6">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full overflow-visible" role="img"
          aria-label="Harga turun setelah kabar buruk, pengguna menjual di titik terendah, lalu harga naik 18,5 persen di atas harga jual.">
          {[60, 130, 200].map((y) => (
            <line key={y} x1="0" x2={W} y1={y} y2={y} stroke="var(--color-line)" strokeWidth="1" />
          ))}

          <path d={missed} fill="var(--color-up-soft)" style={reveal(3900, 600)} />
          <line
            x1={SELL[0]} x2={W} y1={SELL[1]} y2={SELL[1]}
            stroke="var(--color-down)" strokeWidth="1.25" strokeDasharray="4 4"
            style={reveal(2600)}
          />

          <path
            d={line}
            pathLength={1}
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="2.25"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray="1"
            style={{ animation: 'draw 4.2s linear both' }}
          />

          <circle cx={NEWS[0]} cy={NEWS[1]} r="5" fill="var(--color-surface)" stroke="var(--color-ink)" strokeWidth="2" style={reveal(1700, 200)} />
          <circle cx={SELL[0]} cy={SELL[1]} r="6" fill="var(--color-down)" stroke="var(--color-surface)" strokeWidth="2" style={reveal(2400, 200)} />
          <circle cx={END[0]} cy={END[1]} r="4.5" fill="var(--color-up)" style={reveal(4200, 200)} />
        </svg>

        {/* News */}
        <div className="pointer-events-none absolute -translate-x-1/2 -translate-y-[calc(100%+14px)]" style={pos(NEWS)}>
          <div style={reveal(1750)} className="w-max max-w-[200px] rounded-md border border-line bg-surface px-3 py-2 text-xs shadow-[0_2px_8px_rgba(22,24,29,0.06)]">
            <span className="font-semibold text-down">Kabar masuk.</span>{' '}
            <span className="hidden text-ink sm:inline">Laba kuartal III turun 12%</span>
          </div>
        </div>

        {/* Sell */}
        <div className="pointer-events-none absolute -translate-x-1/2 translate-y-3" style={pos(SELL)}>
          <p style={reveal(2450)} className="w-max text-xs font-semibold text-down sm:text-sm">
            Kamu jual di Rp3.720
          </p>
        </div>

        {/* Outcome */}
        <div className="pointer-events-none absolute -translate-x-full -translate-y-[calc(100%+10px)] text-right" style={pos(END)}>
          <div style={reveal(4250)} className="w-max">
            <p className="num text-lg font-bold text-up sm:text-xl">+18,5%</p>
            <p className="hidden text-xs text-muted sm:block">Rp4.410, lima menit kemudian</p>
          </div>
        </div>
      </div>

      <p className="border-t border-line px-4 py-3 text-sm leading-relaxed text-muted">
        Pola ini disebut <span className="font-semibold text-ink">panic selling</span>. SimVest mencatatnya bersama lima bias lain selama kamu bertrading.
      </p>
    </figure>
  )
}
