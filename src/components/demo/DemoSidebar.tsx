'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useDemo } from './DemoProvider'

const NAV_ITEMS = [
  {
    href: '/demo',
    label: 'Dashboard',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="9" />
        <rect x="14" y="3" width="7" height="5" />
        <rect x="14" y="12" width="7" height="9" />
        <rect x="3" y="16" width="7" height="5" />
      </svg>
    ),
  },
  {
    href: '/demo/leads',
    label: 'Leads',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    href: '/demo/deals',
    label: 'Deals',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    href: '/demo/quotes',
    label: 'Devis',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    href: '/demo/settings',
    label: 'Parametres',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
]

export function DemoSidebar() {
  const pathname = usePathname()
  const { resetData } = useDemo()

  const isActive = (href: string) => {
    if (href === '/demo') return pathname === '/demo'
    return pathname.startsWith(href)
  }

  return (
    <aside className="w-64 h-screen sticky top-0 flex flex-col bg-white dark:bg-[#0D1117] border-r border-[#E2E4E6] dark:border-[#30363D]">
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
        <Link href="/demo" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-[10px] bg-[#7C3AED] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          </div>
          <span className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            ur<span className="text-[#7C3AED]">crm</span>
          </span>
          <span className="ml-1 px-1.5 py-0.5 text-[10px] font-medium bg-[#7C3AED]/10 text-[#7C3AED] rounded">
            DEMO
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm font-medium transition-colors ${
              isActive(item.href)
                ? 'bg-[#7C3AED]/10 text-[#7C3AED]'
                : 'text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F7F9] dark:hover:bg-[#161B22] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]'
            }`}
          >
            <span className={isActive(item.href) ? 'text-[#7C3AED]' : ''}>
              {item.icon}
            </span>
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Demo Banner */}
      <div className="p-3 border-t border-[#E2E4E6] dark:border-[#30363D]">
        <div className="p-3 bg-[#7C3AED]/5 rounded-[10px] border border-[#7C3AED]/20">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-2">
            Mode demo - donnees fictives
          </p>
          <div className="flex gap-2">
            <Link
              href="/auth/register"
              className="flex-1 px-3 py-1.5 text-xs font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] text-center transition-colors"
            >
              Creer un compte
            </Link>
            <button
              onClick={resetData}
              className="px-3 py-1.5 text-xs font-medium text-[#4E525A] dark:text-[#8B949E] hover:text-[#B42318] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] transition-colors"
              title="Reinitialiser les donnees demo"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}
