import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { TrendingUp, Clock, Brain, LogOut } from 'lucide-react'
import { signOut } from '@/lib/auth'
import StartSimulationButton from './StartSimulationButton'

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect('/login')

  const user = session.user

  return (
    <main className="min-h-screen bg-gray-950">
      <nav className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="text-emerald-400" size={22} />
          <span className="text-lg font-bold text-white">SimVest</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {user?.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.image} alt="" className="w-8 h-8 rounded-full" />
            )}
            <span className="text-sm text-gray-300">{user?.name}</span>
          </div>
          <form action={async () => { 'use server'; await signOut({ redirectTo: '/' }) }}>
            <button className="text-gray-500 hover:text-gray-300 transition-colors">
              <LogOut size={18} />
            </button>
          </form>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-white mb-3">
            Halo, {user?.name?.split(' ')[0]}
          </h1>
          <p className="text-gray-400">
            Siap menguji kesiapan investasimu? Simulasi berlangsung 15 menit.
          </p>
        </div>

        {/* Start Card */}
        <div className="bg-gray-900 border border-emerald-500/30 rounded-2xl p-8 mb-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 rounded-2xl mb-6">
            <TrendingUp className="text-emerald-400" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Mulai Simulasi Baru</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Kamu akan mendapat modal Rp 10.000.000 dan 4 saham acak untuk diperdagangkan selama 15 menit.
            AI akan menganalisis setiap keputusanmu.
          </p>

          <div className="grid grid-cols-3 gap-4 mb-8 text-center">
            {[
              { icon: <Clock size={18} className="text-emerald-400" />, label: '15 Menit', sub: 'Durasi sesi' },
              { icon: <TrendingUp size={18} className="text-blue-400" />, label: '4 Saham', sub: 'Acak tiap sesi' },
              { icon: <Brain size={18} className="text-violet-400" />, label: 'AI Analysis', sub: 'Laporan personal' },
            ].map((item) => (
              <div key={item.label} className="bg-gray-800 rounded-xl p-4">
                <div className="flex justify-center mb-2">{item.icon}</div>
                <div className="text-white font-semibold">{item.label}</div>
                <div className="text-gray-500 text-xs">{item.sub}</div>
              </div>
            ))}
          </div>

          <StartSimulationButton />
        </div>

        {/* Info */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-4">Yang Akan Dinilai</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Emotional Discipline', desc: 'Reaksi saat harga naik/turun' },
              { label: 'FOMO & Herd Mentality', desc: 'Keputusan saat ada berita besar' },
              { label: 'Diversifikasi', desc: 'Cara alokasi modal' },
              { label: 'Risk Awareness', desc: 'Pemahaman risiko investasi' },
              { label: 'Decision Discipline', desc: 'Konsistensi strategi' },
              { label: 'Analytical Thinking', desc: 'Keputusan berbasis data vs emosi' },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3 p-3 bg-gray-800 rounded-xl">
                <div className="w-2 h-2 bg-emerald-400 rounded-full mt-1.5 flex-shrink-0" />
                <div>
                  <div className="text-white text-sm font-medium">{item.label}</div>
                  <div className="text-gray-500 text-xs">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
