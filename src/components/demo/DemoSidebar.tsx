'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useDemo } from './DemoProvider'
import { Logo, LogoText } from '@/components/ui/Logo'
import { TrustBadge } from '@/components/ui/TrustBadge'

const navItems = [
  { label: 'Dashboard', href: '/demo/dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { label: 'Inbox', href: '/demo/inbox', icon: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z' },
  { label: 'Leads', href: '/demo/leads', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
  { label: 'Listes', href: '/demo/lists', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
  { label: 'Base B2B', href: '/demo/base-entreprises', icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4' },
  { label: 'Entreprises', href: '/demo/companies', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
  { label: 'Affaires', href: '/demo/deals', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  { label: 'Taches', href: '/demo/tasks', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
  { label: 'Reunions', href: '/demo/meetings', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { label: 'Sequences', href: '/demo/sequences', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { label: 'Templates', href: '/demo/templates', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
  { label: 'Campagnes', href: '/demo/campaigns', icon: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z' },
  { label: 'Produits', href: '/demo/products', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
  { label: 'Devis', href: '/demo/quotes', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
  { label: 'Tickets', href: '/demo/tickets', icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z' },
  { label: 'Rapports', href: '/demo/reports', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
  { label: 'Formulaires', href: '/demo/forms', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
  { label: 'Documents', href: '/demo/documents', icon: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z' },
  { label: 'Automations', href: '/demo/automations', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { label: 'Workflows', href: '/demo/workflows', icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z' },
  { label: 'Base de connaissances', href: '/demo/knowledge-base', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
]

const bottomItems = [
  { label: 'Parametres', href: '/demo/settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z' },
]

const DEMO_USER = {
  full_name: 'Marie Demo',
  email: 'demo@urcrm.io',
}

export function DemoSidebar() {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const { resetData, triggerAction } = useDemo()

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)')
    setIsMobile(mq.matches)
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false)
    hamburgerRef.current?.focus()
  }, [])

  const isActive = (href: string) => {
    if (href === '/demo/dashboard') return pathname === '/demo' || pathname === '/demo/dashboard'
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <>
      {/* Mobile hamburger button */}
      <button
        ref={hamburgerRef}
        onClick={() => setIsMobileMenuOpen(true)}
        className="fixed top-4 left-4 z-50 lg:hidden w-10 h-10 flex items-center justify-center bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] shadow-sm"
        aria-label="Ouvrir le menu"
        aria-expanded={isMobileMenuOpen}
        aria-controls="demo-sidebar"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}

      <aside
        id="demo-sidebar"
        className={`fixed left-0 top-0 bottom-0 bg-white dark:bg-[#0D1117] border-r border-black/[0.08] dark:border-[#30363D] flex flex-col transition-all duration-300 z-50 shadow-sm ${
          isCollapsed ? 'w-[72px]' : 'w-[260px]'
        } ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        role="navigation"
        aria-label="Navigation demo"
        {...(isMobile && !isMobileMenuOpen ? { 'aria-hidden': true, inert: true } : {})}
      >
      {/* Mobile close button */}
      <button
        onClick={closeMobileMenu}
        className="absolute top-4 right-4 lg:hidden w-8 h-8 flex items-center justify-center text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]"
        aria-label="Fermer le menu"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {/* Header */}
      <div className="p-5 border-b border-black/[0.06] dark:border-[#30363D]">
        <Link href="/demo/dashboard" className="flex items-center gap-3 group" data-demo-nav aria-label={isCollapsed ? 'Dashboard' : undefined} onClick={() => setIsMobileMenuOpen(false)}>
          <div className="w-9 h-9 bg-[#7C3AED] rounded-[10px] flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl transition-all duration-300">
            <Logo size="sm" color="white" animated />
          </div>
          {!isCollapsed && (
            <>
              <LogoText />
              <span className="ml-auto text-xs font-semibold uppercase px-1.5 py-0.5 rounded-full bg-[#7C3AED]/10 text-[#7C3AED]">
                DEMO
              </span>
            </>
          )}
        </Link>
      </div>

      {/* Search (triggers popup in demo) */}
      {!isCollapsed && (
        <div className="px-4 py-3">
          <button
            onClick={() => triggerAction('search')}
            className="flex items-center gap-2 w-full px-3 py-2 bg-black/[0.03] dark:bg-white/[0.05] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] rounded-[10px] text-[#9BA0A6] dark:text-[#8B949E] transition-all duration-200 border border-black/[0.06] dark:border-[#30363D]"
            data-demo-safe
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <span className="text-sm">Rechercher...</span>
            <span className="ml-auto text-xs bg-white/80 dark:bg-[#161B22] px-1.5 py-0.5 rounded-full border border-black/[0.08] dark:border-[#30363D] shadow-sm">Ctrl+K</span>
          </button>
        </div>
      )}

      {/* Navigation - 19 sections like real CRM */}
      <nav className="flex-1 px-3 py-2 overflow-y-auto" aria-label="Menu demo">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const active = isActive(item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  data-demo-nav
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-[10px] transition-all duration-200 ${
                    active
                      ? 'bg-black/[0.06] dark:bg-white/[0.1] text-[#0D0F14] dark:text-[#E6EDF3] font-medium shadow-sm'
                      : 'text-[#4E525A] dark:text-[#8B949E] hover:bg-black/[0.03] dark:hover:bg-white/[0.05] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] active:scale-[0.98]'
                  }`}
                  aria-current={active ? 'page' : undefined}
                  aria-label={isCollapsed ? item.label : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                  {!isCollapsed && <span>{item.label}</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className="px-3 py-2 border-t border-black/[0.06] dark:border-[#30363D]">
        <ul className="space-y-1">
          {bottomItems.map((item) => {
            const active = isActive(item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  data-demo-nav
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-[10px] transition-colors duration-200 ${
                    active
                      ? 'bg-[#F5F7F9] dark:bg-white/[0.1] text-[#0D0F14] dark:text-[#E6EDF3] font-medium'
                      : 'text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F7F9] dark:hover:bg-white/[0.05] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]'
                  }`}
                  aria-current={active ? 'page' : undefined}
                  aria-label={isCollapsed ? item.label : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                  {!isCollapsed && <span>{item.label}</span>}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Trust Badges */}
        {!isCollapsed && (
          <div className="px-3 py-3 space-y-2 border-t border-black/[0.06] dark:border-[#30363D] mt-2">
            <TrustBadge type="hosting" variant="light" className="dark:!text-[#8B949E]" />
            <TrustBadge type="rgpd" variant="light" className="dark:!text-[#8B949E]" />
          </div>
        )}

        {/* Demo User + CTA */}
        {!isCollapsed && (
          <div className="px-3 py-3 border-t border-black/[0.06] dark:border-[#30363D]">
            <div className="flex items-center gap-3 p-2 rounded-[10px] bg-black/[0.02] dark:bg-white/[0.03]">
              <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-sm font-medium">
                MD
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] truncate">{DEMO_USER.full_name}</p>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] truncate">{DEMO_USER.email}</p>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <Link
                href="/auth/register"
                className="flex-1 px-3 py-2 text-xs font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] text-center transition-colors"
              >
                Creer un compte
              </Link>
              <button
                onClick={resetData}
                data-demo-safe
                className="px-3 py-2 text-xs font-medium text-[#4E525A] dark:text-[#8B949E] hover:text-[#B42318] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] transition-colors"
                title="Reinitialiser les donnees demo"
              >
                Reset
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        data-demo-safe
        className="absolute -right-3 top-20 w-6 h-6 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-full flex items-center justify-center hover:shadow-md transition-all duration-200 shadow-sm active:scale-95"
        aria-label={isCollapsed ? 'Agrandir la sidebar' : 'Reduire la sidebar'}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`transition-transform duration-200 text-[#4E525A] dark:text-[#8B949E] ${isCollapsed ? 'rotate-180' : ''}`} aria-hidden="true">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
    </aside>
    </>
  )
}
