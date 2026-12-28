'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { MegaMenu } from '@/components/landing/MegaMenu'
import { ThemeToggle } from '@/components/landing/ThemeToggle'

export function MarketingNavbar() {
 const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

 const mobileLinks: Array<{ href: string; label: string; external?: boolean }> = [
  { href: '/features', label: 'Fonctionnalites' },
  { href: '/pricing', label: 'Tarifs' },
  { href: '/integrations', label: 'Integrations' },
  { href: 'https://prospecthub-docs-new.vercel.app/', label: 'Documentation', external: true },
  { href: '/demo', label: 'Demo' },
  { href: '/about', label: 'A propos' },
 ]

 return (
  <>
  <nav className="sticky top-0 z-50 h-[72px] border-b border-border bg-background/98 backdrop-blur-sm">
   <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
    <Link href="/" className="flex items-center gap-3 group" aria-label="urcrm - Accueil">
     <div className="w-10 h-10 bg-[#7C3AED] rounded-[10px] flex items-center justify-center shadow-lg shadow-gray-200 dark:shadow-gray-800 group-hover:shadow-xl transition-all duration-300">
      <div className="w-6 h-6 text-white relative">
       <Logo size="sm" color="white" animated />
      </div>
     </div>
     <div className="flex flex-col">
      <LogoText className="text-xl" />
      <span className="text-xs text-muted-foreground/70 tracking-wide hidden sm:block">Our CRM is Your CRM.</span>
     </div>
    </Link>

    <div className="hidden md:flex">
     <MegaMenu />
    </div>

    <button
     onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
     className="md:hidden flex items-center justify-center w-10 h-10 rounded-[10px] hover:bg-muted transition-colors"
     aria-label="Menu"
     aria-expanded={mobileMenuOpen}
    >
     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
     </svg>
    </button>

    <div className="flex items-center gap-2">
     <ThemeToggle />
     <Link
      href="/demo"
      className="hidden sm:flex px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
     >
      Demo
     </Link>
     <Link
      href="/auth/login"
      className="hidden sm:flex px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
     >
      Connexion
     </Link>
     <Link
      href="/auth/register"
      className="relative px-4 py-2 text-sm font-medium text-white bg-[#17191F] rounded-[10px] overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:bg-[#7C3AED] before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full active:scale-95"
     >
      Commencer
     </Link>
    </div>
   </div>
  </nav>

  {mobileMenuOpen && (
   <div className="md:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-sm pt-[72px]">
    <div className="p-6 space-y-2">
     {mobileLinks.map((link) =>
      link.external ? (
       <a
        key={link.href}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setMobileMenuOpen(false)}
        className="block px-4 py-3 text-lg font-medium text-foreground hover:bg-muted rounded-[10px] transition-colors"
       >
        {link.label}
       </a>
      ) : (
       <Link
        key={link.href}
        href={link.href}
        onClick={() => setMobileMenuOpen(false)}
        className="block px-4 py-3 text-lg font-medium text-foreground hover:bg-muted rounded-[10px] transition-colors"
       >
        {link.label}
       </Link>
      )
     )}
     <div className="pt-4 border-t border-border mt-4 space-y-2">
      <Link
       href="/auth/login"
       onClick={() => setMobileMenuOpen(false)}
       className="block px-4 py-3 text-lg font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
       Connexion
      </Link>
      <Link
       href="/auth/register"
       onClick={() => setMobileMenuOpen(false)}
       className="block px-4 py-3 text-lg font-medium text-white bg-[#7C3AED] rounded-[10px] text-center"
      >
       Commencer gratuitement
      </Link>
     </div>
    </div>
   </div>
  )}
  </>
 )
}
