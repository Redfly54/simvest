import { redirect } from 'next/navigation'
import { LogOut } from 'lucide-react'
import { auth, signOut } from '@/lib/auth'
import AppHeader from '@/components/ui/AppHeader'
import StartSimulationButton from './StartSimulationButton'

const facts = [
  { label: 'Modal virtual', value: 'Rp10.000.000' },
  { label: 'Durasi', value: '15 menit' },
  { label: 'Saham', value: '4, dipilih acak' },
]

const assessed = [
  { label: 'Disiplin emosi', desc: 'Reaksimu saat harga naik atau turun tajam.' },
  { label: 'FOMO dan ikut-ikutan', desc: 'Keputusanmu sesaat setelah berita besar muncul.' },
  { label: 'Diversifikasi', desc: 'Cara kamu membagi modal ke beberapa saham.' },
  { label: 'Kesadaran risiko', desc: 'Seberapa besar porsi modal yang kamu pertaruhkan.' },
  { label: 'Disiplin keputusan', desc: 'Apakah strategimu konsisten dari awal sampai akhir.' },
  { label: 'Berpikir analitis', desc: 'Apakah keputusanmu mengikuti data atau perasaan.' },
]

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect('/login')

  const user = session.user
  const firstName = user?.name?.split(' ')[0]

  return (
    <div className="min-h-screen">
      <AppHeader logoHref="/dashboard">
        <div className="flex items-center gap-2.5">
          {user?.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.image} alt="" className="h-7 w-7 rounded-full" />
          )}
          <span className="hidden text-sm font-medium sm:inline">{user?.name}</span>
        </div>
        <form
          action={async () => {
            'use server'
            await signOut({ redirectTo: '/' })
          }}
        >
          <button
            type="submit"
            aria-label="Keluar"
            title="Keluar"
            className="flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-sunken hover:text-ink"
          >
            <LogOut size={17} aria-hidden="true" />
          </button>
        </form>
      </AppHeader>

      <main className="mx-auto max-w-3xl px-6 py-14">
        <h1 className="text-[2rem] font-bold tracking-[-0.025em]">
          {firstName ? `Halo, ${firstName}.` : 'Halo.'}
        </h1>
        <p className="mt-2 text-lg text-muted">Siap menguji caramu mengambil keputusan investasi?</p>

        <section className="mt-10 rounded-[var(--radius-panel)] border border-line bg-surface">
          <div className="p-6 sm:p-8">
            <h2 className="text-xl font-bold tracking-[-0.015em]">Sesi baru</h2>
            <p className="mt-2 max-w-[56ch] leading-relaxed text-muted">
              Beli dan jual saham sesukamu selama sesi berjalan. AI membaca setiap keputusan setelah waktu habis.
            </p>

            <dl className="mt-6 grid grid-cols-1 border-y border-line sm:grid-cols-3">
              {facts.map((f, i) => (
                <div
                  key={f.label}
                  className={`py-4 sm:px-5 ${i > 0 ? 'border-t border-line sm:border-l sm:border-t-0' : 'sm:pl-0'}`}
                >
                  <dt className="text-sm text-muted">{f.label}</dt>
                  <dd className="num mt-1 text-lg font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <StartSimulationButton />
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-xl font-bold tracking-[-0.015em]">Yang dinilai</h2>
          <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
            {assessed.map((item) => (
              <li key={item.label} className="border-t border-line py-4">
                <p className="font-semibold">{item.label}</p>
                <p className="mt-0.5 text-[15px] leading-relaxed text-muted">{item.desc}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}
