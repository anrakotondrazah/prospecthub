'use client'

import { ReactNode, useState } from 'react'
import { cn } from '@/lib/utils/cn'

interface SettingsLayoutProps {
  children: ReactNode
  sidebar: ReactNode
}

/**
 * Layout 2 colonnes pour les pages Settings
 * Sidebar (280px) + Content area
 * Responsive: sidebar collapses en mobile (<768px)
 */
export function SettingsLayout({ children, sidebar }: SettingsLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#FAFBFC] dark:bg-[#0D1117]">
      {/* Mobile header with toggle */}
      <div className="md:hidden sticky top-0 z-40 bg-white dark:bg-[#161B22] border-b border-[#E2E4E6] dark:border-[#30363D] px-4 py-3 rounded-b-[14px]">
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={cn(
            'flex items-center gap-2 text-sm font-medium transition-colors',
            'text-[#0D0F14] dark:text-[#E6EDF3]',
            'hover:text-[#7C3AED] dark:hover:text-[#58A6FF]'
          )}
          aria-expanded={isMobileMenuOpen}
          aria-controls="settings-sidebar-mobile"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0"
          >
            {isMobileMenuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
          <span>Menu Parametres</span>
        </button>
      </div>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-30 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="flex">
        {/* Sidebar - Desktop */}
        <aside
          className={cn(
            'hidden md:block w-[280px] shrink-0',
            'bg-white dark:bg-[#161B22]',
            'border border-[#E2E4E6] dark:border-[#30363D]',
            'rounded-[14px] m-4 mr-0',
            'h-[calc(100vh-64px-32px)] sticky top-[calc(64px+16px)]',
            'overflow-y-auto shadow-sm'
          )}
        >
          {sidebar}
        </aside>

        {/* Sidebar - Mobile */}
        <aside
          id="settings-sidebar-mobile"
          className={cn(
            'md:hidden fixed left-0 top-[57px] z-40',
            'w-[280px] h-[calc(100vh-57px)]',
            'bg-white dark:bg-[#161B22]',
            'border-r border-[#E2E4E6] dark:border-[#30363D]',
            'overflow-y-auto',
            'transition-transform duration-200 ease-out',
            isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          {sidebar}
        </aside>

        {/* Main content */}
        <main
          className={cn(
            'flex-1 min-w-0',
            'p-4 md:p-6 lg:p-8',
            'max-w-5xl'
          )}
        >
          {children}
        </main>
      </div>
    </div>
  )
}
