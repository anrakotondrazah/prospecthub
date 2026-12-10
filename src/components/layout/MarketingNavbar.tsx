'use client'

import Link from 'next/link'
import { LogoWithText } from '@/components/ui/Logo'
import { MegaMenu } from '@/components/landing/MegaMenu'
import { ThemeToggle } from '@/components/landing/ThemeToggle'

export function MarketingNavbar() {
 return (
  <nav className="sticky top-0 z-50 h-[72px] border-b border-border bg-background/98 backdrop-blur-sm">
   <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
    <div className="flex items-center gap-8">
     <Link href="/" className="group">
      <LogoWithText size="md" animated showTagline={false} />
     </Link>
     <MegaMenu />
    </div>

    <div className="flex items-center gap-3">
     <ThemeToggle />
     <Link
      href="/auth/login"
      className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
     >
      Connexion
     </Link>
     <Link
      href="/auth/register"
      className="px-4 py-2 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors"
     >
      Commencer
     </Link>
    </div>
   </div>
  </nav>
 )
}
