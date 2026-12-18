import Link from 'next/link'

interface Props {
  href?: string
}

/** Mark: a price line with the moment a decision was made. */
export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="var(--color-brand)" />
      <polyline
        points="4,16 8,12 11,14 15,8 20,10"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15" cy="8" r="2.4" fill="#fff" />
    </svg>
  )
}

export default function Logo({ href = '/' }: Props) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 rounded-md" aria-label="SimVest, beranda">
      <LogoMark />
      <span className="text-[17px] font-bold tracking-[-0.02em] text-ink">SimVest</span>
    </Link>
  )
}
