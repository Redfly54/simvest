interface Props {
  title?: string
  aside?: React.ReactNode
  className?: string
  bodyClassName?: string
  children: React.ReactNode
}

/** White working surface. Used on the trading screen, not as a generic card. */
export default function Panel({ title, aside, className = '', bodyClassName = 'p-4', children }: Props) {
  return (
    <section className={`rounded-[var(--radius-panel)] border border-line bg-surface ${className}`}>
      {title && (
        <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <h2 className="text-sm font-semibold text-ink">{title}</h2>
          {aside}
        </header>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  )
}
