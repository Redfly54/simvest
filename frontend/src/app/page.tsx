import Link from 'next/link'
import { TrendingUp, Brain, BarChart3, ArrowRight, Shield, Zap } from 'lucide-react'
import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function LandingPage() {
  const session = await auth()
  if (session) redirect('/dashboard')

  return (
    <main className="min-h-screen bg-gray-950">
      {/* Nav */}
      <nav className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="text-emerald-400" size={24} />
          <span className="text-xl font-bold text-white">SimVest</span>
        </div>
        <Link
          href="/login"
          className="bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          Mulai Gratis
        </Link>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-1.5 text-emerald-400 text-sm mb-6">
          <Zap size={14} />
          Didukung AI Claude
        </div>
        <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
          Seberapa Siap Kamu <br />
          <span className="text-emerald-400">Masuk Dunia Investasi?</span>
        </h1>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Simulasi trading saham 15 menit yang menganalisis perilakumu secara real-time.
          AI kami mendeteksi bias investasi dan memberi laporan personal yang jujur.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-8 py-4 rounded-xl text-lg transition-colors"
        >
          Mulai Simulasi
          <ArrowRight size={20} />
        </Link>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <TrendingUp className="text-emerald-400" size={28} />,
              title: 'Simulasi Pasar Nyata',
              desc: 'Harga saham bergerak dinamis dengan 7 skenario pasar berbeda. Setiap sesi unik — tidak bisa dihafal.',
            },
            {
              icon: <Brain className="text-violet-400" size={28} />,
              title: 'Analisis Perilaku AI',
              desc: 'AI mendeteksi 6 bias investasi: FOMO, panic selling, overconfidence, dan lainnya dari setiap keputusanmu.',
            },
            {
              icon: <BarChart3 className="text-blue-400" size={28} />,
              title: 'Laporan Personal',
              desc: 'Dapatkan profil investor, skor kesiapan, dan saran spesifik berdasarkan aksi nyata kamu dalam simulasi.',
            },
          ].map((f) => (
            <div key={f.title} className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <div className="mb-4">{f.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-gray-800 py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-12">Bagaimana Cara Kerjanya?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Dapat Modal Virtual', desc: 'Rp 10.000.000 modal virtual untuk diinvestasikan ke 4 saham.' },
              { step: '02', title: 'Trading 15 Menit', desc: 'Beli dan jual saham saat pasar bergerak. Berita datang tiba-tiba — keputusanmu dicatat.' },
              { step: '03', title: 'Terima Laporan AI', desc: 'AI menganalisis setiap keputusanmu dan memberi tahu di mana kamu perlu berkembang.' },
            ].map((s) => (
              <div key={s.step} className="text-left">
                <div className="text-4xl font-bold text-emerald-500/30 mb-3">{s.step}</div>
                <h3 className="text-white font-semibold mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-600 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Shield size={14} />
          <span>Data simulasi tidak terhubung ke pasar saham nyata</span>
        </div>
        &copy; 2025 SimVest
      </footer>
    </main>
  )
}
