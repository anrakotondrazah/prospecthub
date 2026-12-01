'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { ProfileImageUpload } from '@/components/settings/ProfileImageUpload'
import { SaveButton } from '@/components/ui/buttons'

interface ProfileData {
  userId: string
  firstName: string
  lastName: string
  jobTitle: string
  phone: string
  avatarUrl: string | null
  initials: string
}

export default function ProfilePage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [profile, setProfile] = useState<ProfileData>({
    userId: '',
    firstName: '',
    lastName: '',
    jobTitle: '',
    phone: '',
    avatarUrl: null,
    initials: '',
  })

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    jobTitle: '',
    phone: '',
  })

  // Load profile data
  useEffect(() => {
    async function loadProfile() {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch('/api/settings/profile')
        if (response.ok) {
          const data = await response.json()
          if (data.success) {
            const profileData = {
              userId: data.profile.id || '',
              firstName: data.profile.first_name || '',
              lastName: data.profile.last_name || '',
              jobTitle: data.profile.job_title || '',
              phone: data.profile.phone || '',
              avatarUrl: data.profile.avatar_url || null,
              initials: getInitials(data.profile.first_name, data.profile.last_name),
            }
            setProfile(profileData)
            setForm({
              firstName: profileData.firstName,
              lastName: profileData.lastName,
              jobTitle: profileData.jobTitle,
              phone: profileData.phone,
            })
          }
        } else {
          setError('Erreur lors du chargement du profil')
        }
      } catch (err) {
        console.error('Failed to load profile:', err)
        setError('Erreur de connexion')
      } finally {
        setIsLoading(false)
      }
    }
    loadProfile()
  }, [])

  function getInitials(firstName?: string, lastName?: string): string {
    const first = firstName?.[0]?.toUpperCase() || ''
    const last = lastName?.[0]?.toUpperCase() || ''
    return first + last || '?'
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    try {
      const response = await fetch('/api/settings/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: form.firstName,
          last_name: form.lastName,
          job_title: form.jobTitle,
          phone: form.phone,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setSaveMessage({ type: 'success', text: 'Profil enregistré' })
        setProfile((prev) => ({
          ...prev,
          firstName: form.firstName,
          lastName: form.lastName,
          jobTitle: form.jobTitle,
          phone: form.phone,
          initials: getInitials(form.firstName, form.lastName),
        }))
        router.refresh()
      } else {
        setSaveMessage({ type: 'error', text: data.message || 'Erreur lors de la sauvegarde' })
      }
    } catch (err) {
      console.error('Save error:', err)
      setSaveMessage({ type: 'error', text: 'Erreur de connexion' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  const handleAvatarUpdate = (newUrl: string) => {
    setProfile((prev) => ({ ...prev, avatarUrl: newUrl || null }))
    router.refresh()
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div
          className="animate-spin w-8 h-8 border-2 border-[#7C3AED] border-t-transparent rounded-full"
          role="status"
          aria-label="Chargement en cours"
        />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-[#B42318] dark:text-red-400 mb-3">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="h-9 px-4 text-sm font-medium text-[#7C3AED] border border-[#7C3AED] rounded-[10px] hover:bg-[#7C3AED]/10 transition-colors"
        >
          Réessayer
        </button>
      </div>
    )
  }

  return (
    <div>
      <SettingsHeader
        title="Profil"
        description="Gérez votre photo et vos informations personnelles"
        breadcrumbs={[{ label: 'Compte & Profil', href: '/settings/account/profile' }]}
      />

      <div className="space-y-6">
        {/* Photo de profil */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Photo de profil
          </h2>
          <ProfileImageUpload
            currentAvatarUrl={profile.avatarUrl}
            initials={profile.initials}
            userId={profile.userId}
            onUploadComplete={handleAvatarUpdate}
          />
        </div>

        {/* Informations personnelles */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Informations personnelles
            </h2>
            <div className="flex items-center gap-3">
              {saveMessage && (
                <span
                  className={`text-sm ${
                    saveMessage.type === 'success' ? 'text-[#147A3A]' : 'text-[#B42318]'
                  }`}
                >
                  {saveMessage.text}
                </span>
              )}
              <SaveButton onClick={handleSave} disabled={isSaving}>
                {isSaving ? 'Enregistrement...' : 'Enregistrer'}
              </SaveButton>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Prénom
              </label>
              <input
                id="firstName"
                type="text"
                value={form.firstName}
                onChange={(e) => setForm((prev) => ({ ...prev, firstName: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
                placeholder="Votre prénom"
              />
            </div>

            <div>
              <label
                htmlFor="lastName"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Nom
              </label>
              <input
                id="lastName"
                type="text"
                value={form.lastName}
                onChange={(e) => setForm((prev) => ({ ...prev, lastName: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
                placeholder="Votre nom"
              />
            </div>

            <div>
              <label
                htmlFor="jobTitle"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Fonction
              </label>
              <input
                id="jobTitle"
                type="text"
                value={form.jobTitle}
                onChange={(e) => setForm((prev) => ({ ...prev, jobTitle: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
                placeholder="Ex: Responsable Commercial"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Téléphone
              </label>
              <input
                id="phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
                placeholder="+33 6 12 34 56 78"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
