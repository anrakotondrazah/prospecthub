import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Statut des services | urcrm',
  description: 'Verifiez le statut en temps reel des services urcrm.',
}

const services = [
  { name: 'Application Web', status: 'operational', uptime: '99.98%' },
  { name: 'API REST', status: 'operational', uptime: '99.95%' },
  { name: 'Base de donnees', status: 'operational', uptime: '99.99%' },
  { name: 'Enrichissement', status: 'operational', uptime: '99.90%' },
]

export default function StatusPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0D0F14]">
      <nav className="sticky top-0 z-50 h-[72px] border-b border-[#E2E4E6] dark:border-[#2D3039] bg-white/98 dark:bg-[#0D0F14]/98 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Logo size="md" />
            <span className="text-xl font-semibold text-[#0D0F14] dark:text-white">urcrm</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="px-4 py-2 text-sm font-medium text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Connexion</Link>
            <Link href="/auth/register" className="px-4 py-2 text-sm font-medium text-white bg-[#17191F] dark:bg-white dark:text-[#17191F] rounded-[10px] hover:bg-[#2D3039] dark:hover:bg-[#E2E4E6] transition-colors">Commencer</Link>
          </div>
        </div>
      </nav>

      <section className="pt-20 pb-16 px-6 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:block opacity-80">
          <Mascot type="status" size="xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 bg-[#147A3A]/10 text-[#147A3A]">
            <span className="w-3 h-3 rounded-full bg-[#147A3A] animate-pulse" />
            <span className="font-medium">Tous les systemes sont operationnels</span>
          </div>
          <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">Statut des services</h1>
        </div>
      </section>

      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm overflow-hidden divide-y divide-[#E2E4E6] dark:divide-[#2D3039]">
            {services.map((service, i) => (
              <div key={i} className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-[#147A3A]" />
                  <span className="font-medium text-[#0D0F14] dark:text-white">{service.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">Uptime: {service.uptime}</span>
                  <span className="px-2 py-1 rounded text-xs font-medium bg-[#147A3A]/10 text-[#147A3A]">Operationnel</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-[#9BA0A6] dark:text-[#4E525A]">
            Valeurs indicatives. Le monitoring temps reel sera disponible prochainement.
          </p>
        </div>
      </section>

      <footer className="border-t border-[#E2E4E6] dark:border-[#2D3039] py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-[#9BA0A6]">© 2026 urcrm. Tous droits reserves.</p>
        </div>
      </footer>
    </div>
  )
}
