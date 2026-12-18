type Variant = 'primary' | 'secondary' | 'ghost' | 'buy' | 'sell'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap rounded-[var(--radius-control)] transition-colors disabled:cursor-not-allowed disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-hover',
  secondary: 'bg-surface text-ink border border-line-strong hover:border-ink',
  ghost: 'text-muted hover:text-ink hover:bg-sunken',
  buy: 'bg-up text-white hover:bg-up-hover',
  sell: 'bg-down text-white hover:bg-down-hover',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-13 px-7 text-base',
}

/** Class names for buttons and button-styled links. */
export function buttonClass(variant: Variant = 'primary', size: Size = 'md', extra = '') {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim()
}
