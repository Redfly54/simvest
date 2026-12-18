import Logo from './Logo'

interface Props {
  logoHref?: string
  children?: React.ReactNode
  wide?: boolean
  middle?: React.ReactNode
}

export default function AppHeader({ logoHref = '/', children, wide = false, middle }: Props) {
  return (
    <header className="border-b border-line bg-surface">
      <div className={`mx-auto flex h-14 items-center justify-between gap-4 px-4 sm:px-6 ${wide ? '' : 'max-w-6xl'}`}>
        <div className="flex min-w-0 items-center gap-4">
          <Logo href={logoHref} />
          {middle}
        </div>
        <div className="flex items-center gap-3">{children}</div>
      </div>
    </header>
  )
}
