import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Statut des services | urcrm',
  description: 'Consultez l\'état en temps réel des services urcrm. Incidents, maintenances planifiées et historique.',
}

export default function StatusPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 h-[72px] border-b border-[#E2E4E6] dark:border-[#2D3039] bg-white/98 dark:bg-[#0D0F14]/98 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px] flex items-center justify-center shadow-lg shadow-[#7C3AED]/20 group-hover:shadow-xl group-hover:shadow-[#7C3AED]/30 transition-all duration-300">
              <Logo size="sm" color="white" animated />
            </div>
            <div className="flex flex-col">
              <LogoText className="text-xl" />
              <span className="text-[9px] text-[#6B7280] dark:text-[#8B949E] tracking-wide">Our CRM is Your CRM.</span>
            </div>
          </Link>

          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/auth/login"
              className="px-4 py-2 text-sm font-medium text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors"
            >
              Connexion
            </Link>
            <Link
              href="/auth/register"
              className="px-4 py-2 text-sm font-medium text-white bg-[#17191F] dark:bg-white dark:text-[#17191F] rounded-[10px] hover:bg-[#2D3039] dark:hover:bg-[#E2E4E6] transition-colors"
            >
              Commencer
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero with mascot */}
      <section className="pt-20 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 mb-8">
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="status" size="2xl" animate={false} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
                Statut des services
              </h1>
              <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl leading-relaxed">
                Tous nos services sont actuellement opérationnels
              </p>
            </div>
          </div>

          {/* Overall Status */}
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#147A3A]/10 dark:bg-[#147A3A]/20 border border-[#147A3A]/20 rounded-[10px]">
            <div className="w-3 h-3 bg-[#147A3A] rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-[#147A3A]">
              Tous les services sont opérationnels
            </span>
          </div>
        </div>
      </section>

      {/* Services Status */}
      <section className="pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm divide-y divide-[#E2E4E6] dark:divide-[#2D3039]">
            {[
              {
                name: 'Application Web',
                description: 'Interface principale urcrm',
                uptime: '99.99%',
              },
              {
                name: 'API REST',
                description: 'API pour intégrations tierces',
                uptime: '99.98%',
              },
              {
                name: 'Service d\'emails',
                description: 'Envoi et réception d\'emails',
                uptime: '99.97%',
              },
              {
                name: 'Automatisations',
                description: 'Workflows et déclencheurs',
                uptime: '99.99%',
              },
              {
                name: 'Base de données',
                description: 'Stockage et synchronisation',
                uptime: '100%',
              },
              {
                name: 'Enrichissement de données',
                description: 'API d\'enrichissement automatique',
                uptime: '99.95%',
              },
              {
                name: 'Système de fichiers',
                description: 'Stockage de documents et exports',
                uptime: '99.99%',
              },
            ].map((service, index) => (
              <div key={index} className="p-6 hover:bg-[#F5F7F9] dark:hover:bg-[#0D0F14] transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-2.5 h-2.5 bg-[#147A3A] rounded-full" />
                      <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white">
                        {service.name}
                      </h3>
                    </div>
                    <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] ml-5">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs font-medium text-[#147A3A] bg-[#147A3A]/10 px-2 py-1 rounded-[6px]">
                      Opérationnel
                    </span>
                    <span className="text-xs text-[#9BA0A6]">{service.uptime} uptime</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#0D0F14] dark:text-white mb-2">
              Métriques de performance
            </h2>
            <p className="text-[#4E525A] dark:text-[#9BA0A6]">
              Dernières 24 heures
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                label: 'Temps de réponse moyen',
                value: '127ms',
                trend: 'Excellent',
                trendColor: 'text-[#147A3A]',
              },
              {
                label: 'Disponibilité',
                value: '100%',
                trend: 'Nominal',
                trendColor: 'text-[#147A3A]',
              },
              {
                label: 'Incidents résolus',
                value: '0',
                trend: 'Aucun incident',
                trendColor: 'text-[#147A3A]',
              },
            ].map((metric, index) => (
              <div
                key={index}
                className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6"
              >
                <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] mb-2">
                  {metric.label}
                </p>
                <p className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-2">
                  {metric.value}
                </p>
                <p className={`text-sm font-medium ${metric.trendColor}`}>
                  {metric.trend}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent History */}
      <section className="pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#0D0F14] dark:text-white mb-2">
              Historique récent
            </h2>
            <p className="text-[#4E525A] dark:text-[#9BA0A6]">
              Derniers 7 jours
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                date: '5 décembre 2026',
                status: 'operational',
                label: 'Aucun incident',
              },
              {
                date: '4 décembre 2026',
                status: 'operational',
                label: 'Aucun incident',
              },
              {
                date: '3 décembre 2026',
                status: 'operational',
                label: 'Aucun incident',
              },
              {
                date: '2 décembre 2026',
                status: 'maintenance',
                label: 'Maintenance planifiée (23h-00h)',
              },
              {
                date: '1 décembre 2026',
                status: 'operational',
                label: 'Aucun incident',
              },
              {
                date: '30 novembre 2026',
                status: 'operational',
                label: 'Aucun incident',
              },
              {
                date: '29 novembre 2026',
                status: 'operational',
                label: 'Aucun incident',
              },
            ].map((day, index) => (
              <div
                key={index}
                className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {day.status === 'operational' ? (
                      <div className="w-8 h-8 bg-[#147A3A]/10 rounded-full flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#147A3A" strokeWidth="2">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                    ) : (
                      <div className="w-8 h-8 bg-[#F59E0B]/10 rounded-full flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <line x1="12" y1="8" x2="12" y2="12" />
                          <line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                      </div>
                    )}

                    <div>
                      <p className="text-sm font-semibold text-[#0D0F14] dark:text-white">
                        {day.date}
                      </p>
                      <p className="text-xs text-[#4E525A] dark:text-[#9BA0A6]">
                        {day.label}
                      </p>
                    </div>
                  </div>

                  {day.status === 'operational' ? (
                    <span className="text-xs font-medium text-[#147A3A] bg-[#147A3A]/10 px-3 py-1.5 rounded-[6px]">
                      100% uptime
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-[#F59E0B] bg-[#F59E0B]/10 px-3 py-1.5 rounded-[6px]">
                      Maintenance
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe to Updates */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8 text-center">
            <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-3">
              Restez informé des incidents
            </h3>
            <p className="text-[#4E525A] dark:text-[#9BA0A6] mb-6">
              Recevez des notifications par email en cas d&apos;incident ou de maintenance planifiée
            </p>
            <div className="max-w-md mx-auto flex gap-3">
              <input
                type="email"
                placeholder="votre@email.com"
                className="flex-1 px-4 py-3 text-sm text-[#0D0F14] dark:text-white bg-white dark:bg-[#0D0F14] border border-[#E2E4E6] dark:border-[#2D3039] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-all"
              />
              <button className="px-6 py-3 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors whitespace-nowrap">
                S&apos;abonner
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2E4E6] dark:border-[#2D3039] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Produit</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/#features" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Fonctionnalités
                  </Link>
                </li>
                <li>
                  <Link href="/#pricing" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Tarifs
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Ressources</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/docs" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/help" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Centre d&apos;aide
                  </Link>
                </li>
                <li>
                  <Link href="/status" className="text-sm text-[#7C3AED] font-medium">
                    Statut des services
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Légal</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/terms" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    CGU
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Confidentialité
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Support</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/contact" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-[#E2E4E6] dark:border-[#2D3039]">
            <p className="text-sm text-[#9BA0A6] dark:text-[#4E525A] text-center">
              © 2026 urcrm. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
