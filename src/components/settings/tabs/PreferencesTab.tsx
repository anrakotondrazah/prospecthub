'use client'

import { ReactNode } from 'react'
import { AnimatedCheckbox, SaveButton } from '@/components/ui/buttons'

interface NotificationSettings {
 emailNewLead: boolean
 emailWeeklyReport: boolean
 emailTaskReminder: boolean
 browserNotifications: boolean
}

interface PreferencesTabProps {
 children: ReactNode // ThemeSettings component
 notifications: NotificationSettings
 setNotifications: React.Dispatch<React.SetStateAction<NotificationSettings>>
 isLoadingPreferences: boolean
 preferencesError: string | null
 retryLoadPreferences: () => void
 isSaving: boolean
 saveMessage: { type: 'success' | 'error'; text: string } | null
 onSave: () => void
}

export function PreferencesTab({
 children,
 notifications,
 setNotifications,
 isLoadingPreferences,
 preferencesError,
 retryLoadPreferences,
 isSaving,
 saveMessage,
 onSave,
}: PreferencesTabProps) {
 return (
  <>
   {/* ThemeSettings passed as children */}
   {children}

   {/* Notifications */}
   <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
    <div className="flex items-center justify-between mb-4">
     <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">Notifications</h2>
     <div className="flex items-center gap-3">
      {saveMessage && (
       <span className={`text-sm ${saveMessage.type === 'success' ? 'text-[#147A3A]' : 'text-[#B42318]'}`}>
        {saveMessage.text}
       </span>
      )}
      <SaveButton onClick={onSave} disabled={isSaving || isLoadingPreferences || !!preferencesError}>
       {isSaving ? 'Enregistrement...' : 'Enregistrer'}
      </SaveButton>
     </div>
    </div>
    <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-6">
     Configurez vos preferences de notification
    </p>

    {isLoadingPreferences ? (
     <div className="flex items-center justify-center py-8">
      <div
       className="animate-spin w-6 h-6 border-2 border-[#7C3AED] border-t-transparent rounded-full"
       role="status"
       aria-label="Chargement en cours"
      />
     </div>
    ) : preferencesError ? (
     <div className="text-center py-6">
      <p className="text-sm text-[#B42318] dark:text-red-400 mb-3">{preferencesError}</p>
      <button
       onClick={retryLoadPreferences}
       className="h-9 px-4 text-sm font-medium text-[#7C3AED] border border-[#7C3AED] rounded-[10px] hover:bg-[#7C3AED]/10 transition-colors"
      >
       Reessayer
      </button>
     </div>
    ) : (
     <div className="space-y-5">
      <div className="flex items-center justify-between">
       <div>
        <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Nouveaux leads</p>
        <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Recevez un email pour chaque nouveau lead</p>
       </div>
       <AnimatedCheckbox
        id="notif-new-lead"
        checked={notifications.emailNewLead}
        onChange={(checked) => setNotifications(prev => ({ ...prev, emailNewLead: checked }))}
       />
      </div>

      <div className="flex items-center justify-between">
       <div>
        <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Rapport hebdomadaire</p>
        <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Resume de votre activite chaque lundi</p>
       </div>
       <AnimatedCheckbox
        id="notif-weekly"
        checked={notifications.emailWeeklyReport}
        onChange={(checked) => setNotifications(prev => ({ ...prev, emailWeeklyReport: checked }))}
       />
      </div>

      <div className="flex items-center justify-between">
       <div>
        <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Rappels de taches</p>
        <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Notifications pour les taches a venir</p>
       </div>
       <AnimatedCheckbox
        id="notif-tasks"
        checked={notifications.emailTaskReminder}
        onChange={(checked) => setNotifications(prev => ({ ...prev, emailTaskReminder: checked }))}
       />
      </div>

      <div className="flex items-center justify-between">
       <div>
        <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Notifications navigateur</p>
        <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Alertes en temps reel dans votre navigateur</p>
       </div>
       <AnimatedCheckbox
        id="notif-browser"
        checked={notifications.browserNotifications}
        onChange={(checked) => setNotifications(prev => ({ ...prev, browserNotifications: checked }))}
       />
      </div>
     </div>
    )}
   </div>
  </>
 )
}
