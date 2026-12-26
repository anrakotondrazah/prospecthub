'use client'

import { GlobalSearch } from '@/components/search/GlobalSearch'
import { NotificationBell } from '@/components/notifications/NotificationBell'
import { ToastProvider } from '@/components/ui/Toast'
import { InactivityProvider } from '@/components/providers/InactivityProvider'

interface AppShellProps {
 children: React.ReactNode
 userId: string
 organizationId: number | null
}

export function AppShell({ children, userId, organizationId }: AppShellProps) {
 return (
  <ToastProvider>
   <InactivityProvider>
    <GlobalSearch organizationId={organizationId} />
    {organizationId && (
     <div className="fixed top-4 right-4 z-30 lg:right-6">
      <NotificationBell userId={userId} organizationId={organizationId} />
     </div>
    )}
    {children}
   </InactivityProvider>
  </ToastProvider>
 )
}
