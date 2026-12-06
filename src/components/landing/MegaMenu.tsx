'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

interface MenuItem {
  label: string
  href: string
  description?: string
  icon?: string
}

interface MenuSection {
  title: string
  items: MenuItem[]
  featured?: {
    title: string
    description: string
    href: string
    image?: string
  }
}

const menuData: Record<string, MenuSection> = {
  produit: {
    title: 'Produit',
    featured: {
      title: 'Nouveau: Automations',
      description: 'Creez des workflows automatiques pour gagner du temps sur vos taches repetitives.',
      href: '/features#automatisation-workflows',
    },
    items: [
      { label: 'Fonctionnalites', href: '/features', description: 'Decouvrez toutes nos fonctionnalites', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
      { label: 'Tarifs', href: '/pricing', description: 'Plans adaptes a votre taille', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
      { label: 'Demo', href: '/demo', description: 'Testez urcrm en 2 minutes', icon: 'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
      { label: 'Changelog', href: '/changelog', description: 'Nouveautes et mises a jour', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
    ],
  },
  ressources: {
    title: 'Ressources',
    items: [
      { label: 'Documentation', href: '/docs', description: 'Guides et tutoriels complets', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
      { label: 'Centre d\'aide', href: '/help', description: 'Reponses a vos questions', icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z' },
      { label: 'FAQ', href: '/faq', description: 'Questions frequentes', icon: 'M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
      { label: 'Statut', href: '/status', description: 'Disponibilite des services', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
    ],
  },
  entreprise: {
    title: 'Entreprise',
    items: [
      { label: 'A propos', href: '/about', description: 'Notre histoire et mission', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
      { label: 'Contact', href: '/contact', description: 'Parlons de votre projet', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
      { label: 'Carrieres', href: '/careers', description: 'Rejoignez notre equipe', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    ],
  },
}

export function MegaMenu() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-1">
        {Object.entries(menuData).map(([key, section]) => (
          <div
            key={key}
            className="relative"
            onMouseEnter={() => setActiveMenu(key)}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              onClick={() => setActiveMenu(activeMenu === key ? null : key)}
              onKeyDown={(e) => e.key === 'Escape' && setActiveMenu(null)}
              aria-expanded={activeMenu === key}
              aria-haspopup="true"
              className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-[10px] transition-colors ${
                activeMenu === key
                  ? 'text-foreground bg-muted'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {section.title}
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`transition-transform duration-200 ${activeMenu === key ? 'rotate-180' : ''}`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <AnimatePresence>
              {activeMenu === key && (
                <div className="absolute top-full left-0 pt-2">
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="w-[480px] p-4 rounded-[14px] backdrop-blur-xl bg-card/95 dark:bg-[#17191F]/95 border border-border shadow-xl z-50"
                >
                  <div className="flex gap-4">
                    {/* Featured Card */}
                    {section.featured && (
                      <Link
                        href={section.featured.href}
                        className="flex-shrink-0 w-[180px] p-4 rounded-[10px] bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] text-white group"
                      >
                        <div className="text-xs font-medium text-white/70 mb-2">Nouveau</div>
                        <div className="text-sm font-semibold mb-1 group-hover:underline">
                          {section.featured.title}
                        </div>
                        <div className="text-xs text-white/80 leading-relaxed">
                          {section.featured.description}
                        </div>
                        <div className="mt-3 flex items-center gap-1 text-xs font-medium">
                          En savoir plus
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                          </svg>
                        </div>
                      </Link>
                    )}

                    {/* Menu Items */}
                    <div className={`flex-1 grid ${section.featured ? 'grid-cols-1' : 'grid-cols-2'} gap-1`}>
                      {section.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-start gap-3 p-3 rounded-[10px] hover:bg-muted transition-colors group"
                        >
                          {item.icon && (
                            <div className="w-8 h-8 rounded-[8px] bg-muted flex items-center justify-center flex-shrink-0 group-hover:bg-[#7C3AED]/10">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-muted-foreground group-hover:text-[#7C3AED]"
                              >
                                <path d={item.icon} />
                              </svg>
                            </div>
                          )}
                          <div>
                            <div className="text-sm font-medium text-foreground group-hover:text-[#7C3AED]">
                              {item.label}
                            </div>
                            {item.description && (
                              <div className="text-xs text-muted-foreground mt-0.5">
                                {item.description}
                              </div>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden flex items-center justify-center w-10 h-10 rounded-[10px] hover:bg-muted transition-colors"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Menu"
        aria-expanded={mobileOpen}
      >
        <AnimatePresence mode="wait" initial={false}>
          {mobileOpen ? (
            <motion.svg
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </motion.svg>
          ) : (
            <motion.svg
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </motion.svg>
          )}
        </AnimatePresence>
      </button>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute top-full left-0 right-0 mt-2 mx-4 md:hidden overflow-hidden"
          >
            <div className="p-4 rounded-[14px] backdrop-blur-xl bg-card/95 dark:bg-[#17191F]/95 border border-border shadow-xl max-h-[80vh] overflow-y-auto">
              {Object.entries(menuData).map(([key, section]) => (
                <MobileAccordion key={key} title={section.title} items={section.items} />
              ))}

              <div className="mt-4 pt-4 border-t border-border flex flex-col gap-2">
                <Link
                  href="/demo"
                  className="w-full py-2.5 text-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  Demo
                </Link>
                <Link
                  href="/auth/login"
                  className="w-full py-2.5 text-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  Connexion
                </Link>
                <Link
                  href="/auth/register"
                  className="w-full py-2.5 text-center text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  Commencer
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function MobileAccordion({ title, items }: { title: string; items: MenuItem[] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-border last:border-0">
      <button
        className="flex items-center justify-between w-full py-3 text-sm font-medium text-foreground"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        {title}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pb-3 space-y-1">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-2 px-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-[8px] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
