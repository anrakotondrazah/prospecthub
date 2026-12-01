'use client'

import { useState, useEffect } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'

interface Session {
  id: string
  device: string
  browser: string
  location: string
  lastActive: string
  isCurrent: boolean
}

export default function SecurityPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Password form
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [isChangingPassword, setIsChangingPassword] = useState(false)
  const [passwordMessage, setPasswordMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // 2FA status
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)

  // Sessions
  const [sessions, setSessions] = useState<Session[]>([])
  const [sessionsLoadFailed, setSessionsLoadFailed] = useState(false)
  const [isLoggingOutAll, setIsLoggingOutAll] = useState(false)

  // Load security data
  useEffect(() => {
    async function loadSecurityData() {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch('/api/settings/security')
        if (response.ok) {
          const data = await response.json()
          if (data.success) {
            setTwoFactorEnabled(data.twoFactorEnabled || false)
            setSessions(data.sessions || [
              {
                id: 'current',
                device: 'Navigateur',
                browser: 'Chrome',
                location: 'Session actuelle',
                lastActive: 'En ligne',
                isCurrent: true,
              },
            ])
          }
        } else {
          // Use default values if API not implemented
          setSessionsLoadFailed(true)
          setSessions([
            {
              id: 'current',
              device: 'Navigateur',
              browser: 'Chrome',
              location: 'Session actuelle',
              lastActive: 'En ligne',
              isCurrent: true,
            },
          ])
        }
      } catch (err) {
        console.error('Failed to load security data:', err)
        // Use default values on error
        setSessionsLoadFailed(true)
        setSessions([
          {
            id: 'current',
            device: 'Navigateur',
            browser: 'Chrome',
            location: 'Session actuelle',
            lastActive: 'En ligne',
            isCurrent: true,
          },
        ])
      } finally {
        setIsLoading(false)
      }
    }
    loadSecurityData()
  }, [])

  const handleChangePassword = async () => {
    // Validation
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordMessage({ type: 'error', text: 'Les mots de passe ne correspondent pas' })
      return
    }
    if (passwordForm.newPassword.length < 8) {
      setPasswordMessage({ type: 'error', text: 'Le mot de passe doit contenir au moins 8 caractères' })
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
        setPasswordMessage({ type: 'success', text: 'Mot de passe modifié avec succès' })
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
      } else {
        setPasswordMessage({ type: 'error', text: data.message || 'Erreur lors du changement' })
      }
    } catch (err) {
      console.error('Password change error:', err)
      setPasswordMessage({ type: 'error', text: 'Erreur de connexion' })
    } finally {
      setIsChangingPassword(false)
      setTimeout(() => setPasswordMessage(null), 5000)
    }
  }

  const handleLogoutAllSessions = async () => {
    setIsLoggingOutAll(true)
    try {
      const response = await fetch('/api/settings/security', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout_all' }),
      })

      const data = await response.json()
      if (data.success) {
        // Refresh page to log out current session too
        window.location.href = '/auth/login'
      }
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      setIsLoggingOutAll(false)
    }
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
        title="Sécurité"
        description="Protégez votre accès à ProspectHub"
        breadcrumbs={[{ label: 'Compte & Profil', href: '/settings/account/profile' }]}
      />

      <div className="space-y-6">
        {/* Change Password */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Changer le mot de passe
          </h2>

          {passwordMessage && (
            <div
              className={`mb-4 p-3 rounded-[14px] text-sm ${
                passwordMessage.type === 'success'
                  ? 'bg-[#E8F5E9] text-[#147A3A] dark:bg-[#147A3A]/20 dark:text-[#4ADE80]'
                  : 'bg-red-50 text-[#B42318] dark:bg-red-900/20 dark:text-red-400'
              }`}
            >
              {passwordMessage.text}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label
                htmlFor="currentPassword"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Mot de passe actuel
              </label>
              <input
                id="currentPassword"
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                autoComplete="current-password"
              />
            </div>

            <div>
              <label
                htmlFor="newPassword"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Nouveau mot de passe
              </label>
              <input
                id="newPassword"
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                autoComplete="new-password"
                minLength={8}
              />
              <p className="mt-1 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                Minimum 8 caractères
              </p>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Confirmer le mot de passe
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                autoComplete="new-password"
              />
            </div>

            <button
              onClick={handleChangePassword}
              disabled={
                isChangingPassword ||
                !passwordForm.currentPassword ||
                !passwordForm.newPassword ||
                !passwordForm.confirmPassword
              }
              className="h-10 px-4 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isChangingPassword ? 'Modification...' : 'Modifier le mot de passe'}
            </button>
          </div>
        </div>

        {/* Two-Factor Authentication */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Authentification à deux facteurs
          </h2>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
            Renforcez la sécurité de votre compte avec la vérification en deux étapes.
          </p>

          <div className="flex items-center justify-between p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px]">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  twoFactorEnabled
                    ? 'bg-[#E8F5E9] dark:bg-[#147A3A]/20'
                    : 'bg-[#FFF3E0] dark:bg-[#E65100]/20'
                }`}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={twoFactorEnabled ? '#147A3A' : '#E65100'}
                  strokeWidth="2"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                  {twoFactorEnabled ? '2FA activé' : '2FA non activé'}
                </p>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                  Application TOTP recommandée
                </p>
              </div>
            </div>

            {twoFactorEnabled ? (
              <span className="px-2 py-1 text-xs font-medium bg-[#E8F5E9] dark:bg-[#147A3A]/20 text-[#147A3A] dark:text-[#4ADE80] rounded-full">
                Active
              </span>
            ) : (
              <button
                className="h-9 px-4 text-sm font-medium text-[#9BA0A6] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] cursor-not-allowed"
                disabled
                title="Bientot disponible"
              >
                Configurer
              </button>
            )}
          </div>
        </div>

        {/* Active Sessions */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Sessions actives
              </h2>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mt-1">
                Gerez les appareils connectes a votre compte
              </p>
              {sessionsLoadFailed && (
                <p className="text-sm text-amber-600 dark:text-amber-400 mt-2 flex items-center gap-1">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  Impossible de charger les sessions actives
                </p>
              )}
            </div>
            {sessions.length > 1 && (
              <button
                onClick={handleLogoutAllSessions}
                disabled={isLoggingOutAll}
                className="h-9 px-4 text-sm font-medium text-[#B42318] border border-[#B42318] rounded-[10px] hover:bg-[#B42318]/10 transition-colors disabled:opacity-50"
              >
                {isLoggingOutAll ? 'Déconnexion...' : 'Déconnecter toutes'}
              </button>
            )}
          </div>

          <div className="space-y-3">
            {sessions.map((session) => (
              <div
                key={session.id}
                className="flex items-center justify-between p-3 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px]"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-[10px] flex items-center justify-center ${
                      session.isCurrent
                        ? 'bg-[#E8F5E9] dark:bg-[#147A3A]/20'
                        : 'bg-[#F5F7F9] dark:bg-[#21262D]'
                    }`}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={session.isCurrent ? '#147A3A' : '#9BA0A6'}
                      strokeWidth="2"
                    >
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {session.device} - {session.browser}
                    </p>
                    <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                      {session.location} - {session.lastActive}
                    </p>
                  </div>
                </div>

                {session.isCurrent ? (
                  <span className="px-2 py-1 text-xs font-medium bg-[#E8F5E9] dark:bg-[#147A3A]/20 text-[#147A3A] dark:text-[#4ADE80] rounded-full">
                    Active
                  </span>
                ) : (
                  <button
                    className="h-8 px-3 text-xs font-medium text-[#B42318] hover:bg-[#B42318]/10 rounded-[10px] transition-colors"
                    onClick={() => {
                      // TODO: Implement single session logout
                    }}
                  >
                    Deconnecter
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
