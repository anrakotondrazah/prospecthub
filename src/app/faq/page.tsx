'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Logo } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

const faqs = [
  {
    category: 'General',
    questions: [
      {
        q: 'Qu\'est-ce que urcrm ?',
        a: 'urcrm est une plateforme de prospection B2B qui vous donne acces a une base de +50 000 entreprises francaises verifiees. Vous pouvez rechercher, filtrer et reveler les coordonnees de vos prospects avec un systeme de credits.',
      },
      {
        q: 'Comment fonctionne le systeme de credits ?',
        a: 'Chaque fois que vous revelez les coordonnees completes d\'une entreprise (email, telephone, dirigeants), vous utilisez 1 credit. Les credits sont inclus dans votre abonnement mensuel et ne sont pas reportables.',
      },
      {
        q: 'D\'ou viennent vos donnees ?',
        a: 'Nos donnees proviennent de sources publiques officielles (registres des entreprises, annonces legales) et de partenaires certifies. Chaque fiche affiche sa date de derniere verification.',
      },
    ],
  },
  {
    category: 'Abonnements',
    questions: [
      {
        q: 'Puis-je essayer gratuitement ?',
        a: 'Oui ! Le plan Free vous donne acces a 50 leads par mois gratuitement, sans engagement et sans carte bancaire.',
      },
      {
        q: 'Comment changer de formule ?',
        a: 'Vous pouvez upgrader ou downgrader a tout moment depuis votre espace Parametres > Abonnement. Les changements prennent effet immediatement.',
      },
      {
        q: 'Proposez-vous des tarifs pour les grandes equipes ?',
        a: 'Oui, le plan Business inclut des utilisateurs illimites et des fonctionnalites avancees (SSO, API dediee). Contactez-nous pour un devis personnalise.',
      },
    ],
  },
  {
    category: 'Securite & Donnees',
    questions: [
      {
        q: 'Mes donnees sont-elles securisees ?',
        a: 'Absolument. Vos donnees sont hebergees en France sur des serveurs certifies ISO 27001. Nous utilisons le chiffrement bout-en-bout et l\'isolation complete entre organisations (RLS PostgreSQL).',
      },
      {
        q: 'Etes-vous conforme RGPD ?',
        a: 'Oui, urcrm est 100% conforme RGPD. Nous ne traitons que des donnees d\'entreprises (B2B) issues de sources publiques. Vous pouvez exercer vos droits a tout moment.',
      },
      {
        q: 'Comment supprimer mon compte ?',
        a: 'Pour supprimer votre compte, contactez notre equipe support via la page Contact. Nous traiterons votre demande sous 48h et vos donnees seront effacees sous 30 jours conformement a notre politique de retention.',
      },
    ],
  },
  {
    category: 'Technique',
    questions: [
      {
        q: 'urcrm propose-t-il une API ?',
        a: 'Oui, notre API REST permet d\'integrer urcrm a vos outils existants (CRM, automatisation). Disponible sur les plans Pro et Business.',
      },
      {
        q: 'Quelles integrations sont disponibles ?',
        a: 'urcrm s\'integre nativement avec Zapier, n8n, et propose des webhooks pour vos workflows personnalises. D\'autres integrations arrivent bientot.',
      },
      {
        q: 'L\'application est-elle disponible sur mobile ?',
        a: 'urcrm est une application web responsive, accessible depuis n\'importe quel navigateur mobile. Une application native est prevue pour 2027.',
      },
    ],
  },
]

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({})

  const toggleItem = (key: string) => {
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#0D0F14]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 h-[72px] border-b border-[#E2E4E6] dark:border-[#2D3039] bg-white/98 dark:bg-[#0D0F14]/98 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Logo size="md" />
            <span className="text-xl font-semibold text-[#0D0F14] dark:text-white">urcrm</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="px-4 py-2 text-sm font-medium text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
              Connexion
            </Link>
            <Link href="/auth/register" className="px-4 py-2 text-sm font-medium text-white bg-[#17191F] dark:bg-white dark:text-[#17191F] rounded-[10px] hover:bg-[#2D3039] dark:hover:bg-[#E2E4E6] transition-colors">
              Commencer
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-16 px-6 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:block opacity-80">
          <Mascot type="faq" size="xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
            Questions frequentes
          </h1>
          <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto leading-relaxed">
            Trouvez rapidement les reponses a vos questions.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {faqs.map((category, ci) => (
              <div key={ci} className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
                <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-6">
                  {category.category}
                </h2>
                <div className="space-y-4">
                  {category.questions.map((item, qi) => {
                    const key = `${ci}-${qi}`
                    const isOpen = openItems[key]
                    return (
                      <div key={qi} className="border-b border-[#E2E4E6] dark:border-[#2D3039] last:border-0 pb-4 last:pb-0">
                        <button
                          onClick={() => toggleItem(key)}
                          className="w-full flex items-center justify-between text-left py-2 group"
                          aria-expanded={isOpen}
                        >
                          <span className="font-medium text-[#0D0F14] dark:text-white group-hover:text-[#7C3AED] transition-colors">
                            {item.q}
                          </span>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className={`text-[#4E525A] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                          >
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </button>
                        {isOpen && (
                          <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mt-2 pl-0">
                            {item.a}
                          </p>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-[20px] border border-[#E2E4E6] dark:border-[#2D3039] bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] p-12 text-center">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Vous n&apos;avez pas trouve votre reponse ?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Notre equipe support est la pour vous aider.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#7C3AED] bg-white rounded-[10px] hover:bg-[#F5F7F9] transition-all shadow-lg">
                Nous contacter
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2E4E6] dark:border-[#2D3039] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Ressources</h4>
              <ul className="space-y-2">
                <li><Link href="/help" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Centre d&apos;aide</Link></li>
                <li><Link href="/docs" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Documentation</Link></li>
                <li><Link href="/faq" className="text-sm text-[#7C3AED] font-medium">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Entreprise</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">A propos</Link></li>
                <li><Link href="/contact" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="/legal" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Mentions legales</Link></li>
                <li><Link href="/privacy" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Confidentialite</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">urcrm</h4>
              <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">La solution de prospection B2B pour PME francaises.</p>
            </div>
          </div>
          <div className="pt-8 border-t border-[#E2E4E6] dark:border-[#2D3039]">
            <p className="text-sm text-[#9BA0A6] text-center">© 2026 urcrm. Tous droits reserves.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
