const rupiah = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 })
const pct = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** 10000000 -> "Rp10.000.000" */
export function formatRp(value: number) {
  return `Rp${rupiah.format(Math.round(value))}`
}

/** 4210.4 -> "4.210" */
export function formatPrice(value: number) {
  return rupiah.format(Math.round(value))
}

/** 2.345 -> "+2,35%", -1.2 -> "−1,20%" */
export function formatPct(value: number) {
  const sign = value > 0 ? '+' : value < 0 ? '−' : ''
  return `${sign}${pct.format(Math.abs(value))}%`
}

/** 125 -> "02:05" */
export function formatClock(totalSec: number) {
  const s = Math.max(0, Math.floor(totalSec))
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

const ACRONYMS = new Set(['fomo'])

/** "panic_selling" -> "Panic selling", "fomo" -> "FOMO". Text already written for people is left as is. */
export function humanize(value: string) {
  const raw = value.trim()
  if (!raw.includes('_') && raw !== raw.toLowerCase()) return raw
  const text = raw
    .replace(/_/g, ' ')
    .toLowerCase()
    .split(' ')
    .map((w) => (ACRONYMS.has(w) ? w.toUpperCase() : w))
    .join(' ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}
