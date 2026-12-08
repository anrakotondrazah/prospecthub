'use client'

import { useState, useEffect, ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { TabBar } from '@/components/ui/TabBar'
import { createClient } from '@/lib/supabase/client'
import { ProfileTab } from '@/components/settings/tabs/ProfileTab'
import { PreferencesTab } from '@/components/settings/tabs/PreferencesTab'
import { SecurityTab } from '@/components/settings/tabs/SecurityTab'
import { TeamTab } from '@/components/settings/tabs/TeamTab'
import { AccountTab } from '@/components/settings/tabs/AccountTab'

interface SettingsClientProps {
 fullName: string
 email: string
 initials: string
 firstName: string
 lastName: string
 orgName: string
 orgIndustry: string
 userId: string
 avatarUrl: string | null
 children: ReactNode // ThemeSettings
}

export function SettingsClient({
 fullName,
 email,
 initials,
 firstName,
 lastName,
 orgName,
 orgIndustry,
 userId,
 avatarUrl,
 children,
}: SettingsClientProps) {
 const router = useRouter()
 const [activeTab, setActiveTab] = useState('profile')
 const [isLoggingOut, setIsLoggingOut] = useState(false)
 const [isSaving, setIsSaving] = useState(false)
 const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
 const [currentAvatarUrl, setCurrentAvatarUrl] = useState<string | null>(avatarUrl)

 // Password change state
 const [passwordForm, setPasswordForm] = useState({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
 })
 const [isChangingPassword, setIsChangingPassword] = useState(false)
 const [passwordMessage, setPasswordMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

 // Notification preferences
 const [notifications, setNotifications] = useState({
  emailNewLead: true,
  emailWeeklyReport: false,
  emailTaskReminder: true,
  browserNotifications: false,
 })
 const [isLoadingPreferences, setIsLoadingPreferences] = useState(true)
 const [preferencesError, setPreferencesError] = useState<string | null>(null)

 // Team members state
 interface Member {
  id: string
  first_name: string | null
  last_name: string | null
  avatar_url: string | null
  job_title: string | null
  is_owner: boolean
  is_active: boolean
  role: { id: number; code: string; name: string } | null
 }
 interface Team {
  id: number
  name: string
  description: string | null
  members_count: number
  manager: { id: string; first_name: string | null; last_name: string | null } | null
 }
 const [members, setMembers] = useState<Member[]>([])
 const [teams, setTeams] = useState<Team[]>([])
 const [isLoadingTeam, setIsLoadingTeam] = useState(false)
 const [isOwner, setIsOwner] = useState(false)

 // Load preferences on mount
 useEffect(() => {
  async function loadPreferences() {
   setIsLoadingPreferences(true)
   setPreferencesError(null)
   try {
    const response = await fetch('/api/settings/preferences')
    if (response.ok) {
     const data = await response.json()
     if (data.success && data.settings?.notifications) {
      setNotifications({
       emailNewLead: data.settings.notifications.email_new_lead ?? true,
       emailWeeklyReport: data.settings.notifications.email_weekly_report ?? false,
       emailTaskReminder: data.settings.notifications.email_task_reminder ?? true,
       browserNotifications: data.settings.notifications.browser ?? false,
      })
     }
    } else {
     setPreferencesError('Erreur lors du chargement des preferences')
    }
   } catch (error: unknown) {
    console.error('Failed to load preferences:', error)
    setPreferencesError('Erreur de connexion')
   } finally {
    setIsLoadingPreferences(false)
   }
  }
  loadPreferences()
 }, [])

 const retryLoadPreferences = () => {
  setIsLoadingPreferences(true)
  setPreferencesError(null)
  fetch('/api/settings/preferences')
   .then(res => res.json())
   .then(data => {
    if (data.success && data.settings?.notifications) {
     setNotifications({
      emailNewLead: data.settings.notifications.email_new_lead ?? true,
      emailWeeklyReport: data.settings.notifications.email_weekly_report ?? false,
      emailTaskReminder: data.settings.notifications.email_task_reminder ?? true,
      browserNotifications: data.settings.notifications.browser ?? false,
     })
    }
   })
   .catch(() => setPreferencesError('Erreur de connexion'))
   .finally(() => setIsLoadingPreferences(false))
 }

 // Load team data when switching to team tab
 useEffect(() => {
  if (activeTab !== 'team') return

  async function loadTeamData() {
   setIsLoadingTeam(true)
   try {
    const [membersRes, teamsRes] = await Promise.all([
     fetch('/api/members'),
     fetch('/api/teams'),
    ])

    if (membersRes.ok) {
     const membersData = await membersRes.json()
     if (membersData.success) {
      setMembers(membersData.members || [])
      setIsOwner(membersData.currentUserIsOwner || false)
     }
    }

    if (teamsRes.ok) {
     const teamsData = await teamsRes.json()
     if (teamsData.success) {
      setTeams(teamsData.teams || [])
     }
    }
   } catch (error: unknown) {
    console.error('Failed to load team data:', error)
   } finally {
    setIsLoadingTeam(false)
   }
  }
  loadTeamData()
 }, [activeTab])

 const tabs = [
  {
   id: 'profile',
   label: 'Profil',
   icon: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
     <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
     <circle cx="12" cy="7" r="4" />
    </svg>
   ),
  },
  {
   id: 'preferences',
   label: 'Preferences',
   icon: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
     <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
     <circle cx="12" cy="12" r="3" />
    </svg>
   ),
  },
  {
   id: 'security',
   label: 'Securite',
   icon: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
     <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
   ),
  },
  {
   id: 'team',
   label: 'Equipe',
   icon: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
     <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
     <circle cx="9" cy="7" r="4" />
     <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
     <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
   ),
  },
  {
   id: 'account',
   label: 'Compte',
   icon: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
     <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
     <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
   ),
  },
 ]

 const handleLogout = async () => {
  setIsLoggingOut(true)
  try {
   const supabase = createClient()
   await supabase.auth.signOut()
   router.push('/auth/login')
  } catch {
   setIsLoggingOut(false)
  }
 }

 const handleSaveNotifications = async () => {
  setIsSaving(true)
  setSaveMessage(null)
  try {
   const response = await fetch('/api/settings/preferences', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
     notifications: {
      email_new_lead: notifications.emailNewLead,
      email_weekly_report: notifications.emailWeeklyReport,
      email_task_reminder: notifications.emailTaskReminder,
      browser: notifications.browserNotifications,
     },
    }),
   })
   const data = await response.json()
   if (data.success) {
    setSaveMessage({ type: 'success', text: 'Preferences enregistrees' })
   } else {
    setSaveMessage({ type: 'error', text: data.message || 'Erreur lors de la sauvegarde' })
   }
  } catch (error: unknown) {
   console.error('Save error:', error)
   setSaveMessage({ type: 'error', text: 'Erreur de connexion' })
  } finally {
   setIsSaving(false)
   setTimeout(() => setSaveMessage(null), 3000)
  }
 }

 const handleChangePassword = async () => {
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
   setPasswordMessage({ type: 'error', text: 'Les mots de passe ne correspondent pas' })
   return
  }
  if (passwordForm.newPassword.length < 8) {
   setPasswordMessage({ type: 'error', text: 'Le mot de passe doit contenir au moins 8 caracteres' })
   return
  }

  setIsChangingPassword(true)
  setPasswordMessage(null)
  try {
   const response = await fetch('/api/settings/security', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
     action: 'change_password',
     currentPassword: passwordForm.currentPassword,
     newPassword: passwordForm.newPassword,
    }),
   })
   const data = await response.json()
   if (data.success) {
    setPasswordMessage({ type: 'success', text: 'Mot de passe modifie avec succes' })
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
   } else {
    setPasswordMessage({ type: 'error', text: data.message || 'Erreur lors du changement' })
   }
  } catch (error: unknown) {
   console.error('Password change error:', error)
   setPasswordMessage({ type: 'error', text: 'Erreur de connexion' })
  } finally {
   setIsChangingPassword(false)
   setTimeout(() => setPasswordMessage(null), 5000)
  }
 }

 return (
  <div>
   <div className="mb-6">
    <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Paramètres</h1>
    <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
     Gérez votre compte et vos preferences
    </p>
   </div>

   {/* TabBar Navigation */}
   <div className="mb-6">
    <TabBar
     tabs={tabs}
     defaultTab="profile"
     onChange={setActiveTab}
     variant="pill"
     className="max-w-md"
    />
   </div>

   {/* Tab Content */}
   <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    {/* Main Content - 2/3 */}
    <div className="lg:col-span-2 space-y-6">
     {/* Profile Tab */}
     {activeTab === 'profile' && (
      <ProfileTab
       fullName={fullName}
       email={email}
       initials={initials}
       firstName={firstName}
       lastName={lastName}
       orgName={orgName}
       orgIndustry={orgIndustry}
       userId={userId}
       currentAvatarUrl={currentAvatarUrl}
       onAvatarUpdate={(newUrl) => {
        setCurrentAvatarUrl(newUrl || null)
        router.refresh()
       }}
      />
     )}

     {/* Preferences Tab */}
     {activeTab === 'preferences' && (
      <PreferencesTab
       notifications={notifications}
       setNotifications={setNotifications}
       isLoadingPreferences={isLoadingPreferences}
       preferencesError={preferencesError}
       retryLoadPreferences={retryLoadPreferences}
       isSaving={isSaving}
       saveMessage={saveMessage}
       onSave={handleSaveNotifications}
      >
       {children}
      </PreferencesTab>
     )}

     {/* Security Tab */}
     {activeTab === 'security' && (
      <SecurityTab
       passwordForm={passwordForm}
       setPasswordForm={setPasswordForm}
       passwordMessage={passwordMessage}
       isChangingPassword={isChangingPassword}
       onChangePassword={handleChangePassword}
      />
     )}

     {/* Team Tab */}
     {activeTab === 'team' && (
      <TeamTab
       members={members}
       teams={teams}
       isOwner={isOwner}
       isLoading={isLoadingTeam}
      />
     )}

     {/* Account Tab */}
     {activeTab === 'account' && (
      <AccountTab
       email={email}
       isLoggingOut={isLoggingOut}
       onLogout={handleLogout}
      />
     )}
    </div>

    {/* Sidebar - Quick Links (visible on all tabs) */}
    <div className="space-y-6 order-first lg:order-last">
     <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
      <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Configuration</h2>
      <ul className="space-y-2">
       <li>
        <a
         href="/settings/properties"
         className="flex items-center gap-3 px-3 py-2.5 rounded-[14px] text-[#4E525A] dark:text-[#8B949E] hover:bg-black/[0.03] dark:hover:bg-white/[0.05] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-all"
        >
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7m0-18H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7m0-18v18" />
         </svg>
         <span>Proprietes personnalisées</span>
         <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto" aria-hidden="true">
          <path d="M9 18l6-6-6-6" />
         </svg>
        </a>
       </li>
       <li>
        <a
         href="/settings/integrations"
         className="flex items-center gap-3 px-3 py-2.5 rounded-[14px] text-[#4E525A] dark:text-[#8B949E] hover:bg-black/[0.03] dark:hover:bg-white/[0.05] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-all"
        >
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
         </svg>
         <span>Integrations</span>
         <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto" aria-hidden="true">
          <path d="M9 18l6-6-6-6" />
         </svg>
        </a>
       </li>
       <li>
        <a
         href="/settings/brand"
         className="flex items-center gap-3 px-3 py-2.5 rounded-[14px] text-[#4E525A] dark:text-[#8B949E] hover:bg-black/[0.03] dark:hover:bg-white/[0.05] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-all"
        >
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
         </svg>
         <span>Identite de marque</span>
         <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto" aria-hidden="true">
          <path d="M9 18l6-6-6-6" />
         </svg>
        </a>
       </li>
      </ul>
     </div>

     {/* Mobile: Show plan info */}
     <div className="lg:hidden bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 transition-colors duration-200">
      <div className="flex items-center justify-between">
       <div>
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Plan actuel</p>
        <p className="text-lg font-bold text-[#0D0F14] dark:text-[#E6EDF3]">Free</p>
       </div>
       <button
        onClick={() => setActiveTab('account')}
        className="text-sm text-[#7C3AED] dark:text-[#58A6FF] font-medium"
       >
        Voir details
       </button>
      </div>
     </div>
    </div>
   </div>
  </div>
 )
}
