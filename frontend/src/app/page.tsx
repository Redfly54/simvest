import Link from 'next/link'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import Logo from '@/components/ui/Logo'
import { buttonClass } from '@/components/ui/Button'
import HeroReplay from '@/components/landing/HeroReplay'

const steps = [
  {
    title: 'Terima modal virtual',
    desc: 'Kamu mulai dengan Rp10.000.000 dan empat saham fiktif yang dipilih acak.',
  },
  {
    title: 'Bertrading selama 15 menit',
    desc: 'Harga bergerak tiap detik dan berita muncul tanpa aba-aba. Setiap beli dan jual dicatat bersama konteksnya.',
  },
  {
    title: 'Baca laporanmu',
    desc: 'AI membandingkan keputusanmu dengan kondisi pasar saat itu, lalu memberi skor dan saran yang spesifik.',
  },
]

const biases = [
  { name: 'FOMO', desc: 'Membeli karena harga sedang naik cepat, bukan karena alasan yang kamu pahami.' },
  { name: 'Panic selling', desc: 'Menjual saat harga jatuh tajam, sering di titik terendah.' },
  { name: 'Overconfidence', desc: 'Menaruh terlalu banyak modal di satu saham setelah beberapa kali untung.' },
  { name: 'Loss aversion', desc: 'Menahan saham yang terus rugi karena enggan mengakui kerugian.' },
  { name: 'Herd mentality', desc: 'Mengikuti arah berita atau keramaian tanpa memeriksa datanya.' },
  { name: 'Disposition effect', desc: 'Menjual saham yang untung terlalu cepat dan menahan yang rugi terlalu lama.' },
]

export default async function LandingPage() {
  const session = await auth()
  if (session) redirect('/dashboard')

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Logo />
        <Link href="/login" className={buttonClass('secondary', 'sm')}>
          Masuk
        </Link>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:pt-16">
          <div>
            <h1 className="max-w-[15ch] text-[2.5rem] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[3.25rem]">
              Lihat apa yang kamu lakukan saat harga saham jatuh.
            </h1>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted">
              SimVest memberimu modal virtual dan 15 menit di pasar simulasi. Setelah sesi selesai, AI menyusun laporan
              tentang bias yang muncul dari keputusanmu sendiri.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/login" className={buttonClass('primary', 'lg')}>
                Mulai simulasi
              </Link>
              <span className="text-sm text-subtle">Gratis. Masuk dengan akun Google.</span>
            </div>
          </div>

          <HeroReplay />
        </section>

        <section className="border-t border-line bg-surface">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">Cara kerjanya</h2>
            <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t-2 border-ink pt-5">
                  <span className="num text-sm font-semibold text-brand">Langkah {i + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold tracking-[-0.01em]">{s.title}</h3>
                  <p className="mt-2 max-w-[38ch] leading-relaxed text-muted">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">Enam bias yang dicatat</h2>
              <p className="mt-4 max-w-[40ch] leading-relaxed text-muted">
                Tiap sesi memakai satu dari tujuh skenario pasar, jadi polanya tidak bisa dihafal. Yang dinilai adalah cara
                kamu mengambil keputusan, bukan untung atau rugi.
              </p>
            </div>
            <dl className="grid gap-x-10 sm:grid-cols-2">
              {biases.map((b) => (
                <div key={b.name} className="border-t border-line py-5">
                  <dt className="font-semibold">{b.name}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-muted">{b.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-t border-line bg-ink text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-14 sm:flex-row sm:items-center">
            <p className="max-w-[30ch] text-2xl font-bold leading-snug tracking-[-0.02em]">
              Satu sesi butuh 15 menit. Laporannya siap beberapa detik setelahnya.
            </p>
            <Link href="/login" className={buttonClass('primary', 'lg')}>
              Mulai simulasi
            </Link>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-subtle sm:flex-row sm:justify-between">
        <p>Harga dan perusahaan dalam simulasi bersifat fiktif dan tidak terhubung ke bursa.</p>
        <p>&copy; {new Date().getFullYear()} SimVest</p>
      </footer>
    </div>
  )
}
