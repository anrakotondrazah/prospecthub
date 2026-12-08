'use client'

import { LogoutButton } from '@/components/ui/buttons'

interface AccountTabProps {
 email: string
 isLoggingOut: boolean
 onLogout: () => void
}

export function AccountTab({ email, isLoggingOut, onLogout }: AccountTabProps) {
 return (
  <>
   <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
    <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Plan actuel</h2>
    <div className="flex items-center justify-between mb-4">
     <span className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">Free</span>
     <span className="px-2 py-1 text-xs font-semibold uppercase rounded bg-[#F5F7F9] dark:bg-[#0D1117] text-[#4E525A] dark:text-[#8B949E]">
      Actuel
     </span>
    </div>
    <ul className="space-y-2 text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
     <li className="flex items-center gap-2">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#147A3A" strokeWidth="2" aria-hidden="true">
       <polyline points="20 6 9 17 4 12" />
      </svg>
      50 leads/mois
     </li>
     <li className="flex items-center gap-2">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#147A3A" strokeWidth="2" aria-hidden="true">
       <polyline points="20 6 9 17 4 12" />
      </svg>
      1 utilisateur
     </li>
     <li className="flex items-center gap-2">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#147A3A" strokeWidth="2" aria-hidden="true">
       <polyline points="20 6 9 17 4 12" />
      </svg>
      Export CSV
     </li>
    </ul>
    <button
     className="w-full h-10 text-sm font-medium text-white/60 bg-[#17191F]/60 dark:bg-white/10 rounded-[10px] cursor-not-allowed"
     disabled
     title="Bientôt disponible"
    >
     Passer a Pro
    </button>
   </div>

   <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
    <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Session</h2>
    <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
     Connecte en tant que <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{email}</span>
    </p>
    <div className="flex items-center gap-4">
     <LogoutButton onClick={onLogout} />
     {isLoggingOut && (
      <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Déconnexion...</span>
     )}
    </div>
   </div>

   <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-red-200 dark:border-red-900/50 p-4 lg:p-6 transition-colors duration-200">
    <h2 className="text-lg font-semibold text-[#B42318] dark:text-red-400 mb-4">Zone de danger</h2>
    <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
     Actions irreversibles sur votre compte
    </p>
    <button
     className="w-full h-10 text-sm font-medium text-[#B42318]/60 dark:text-red-400/60 border border-[#B42318]/60 dark:border-red-400/60 rounded-[10px] cursor-not-allowed"
     disabled
     title="Bientôt disponible"
    >
     Supprimer le compte
    </button>
   </div>
  </>
 )
}
