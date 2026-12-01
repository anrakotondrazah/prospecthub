'use client'

import { useState, useEffect, useRef } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { FillButton } from '@/components/ui/buttons'
import {
  Users,
  Plus,
  AlertCircle,
  ChevronDown,
} from 'lucide-react'

// Types matching API response
interface Team {
  id: number
  name: string
  description: string | null
  members_count: number
  manager: { id: string; first_name: string | null; last_name: string | null } | null
}

interface ApiResponse {
  success: boolean
  teams: Team[]
}

export default function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)

  // Fetch teams from API
  const fetchTeams = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/teams')
      const data: ApiResponse = await response.json()
      if (data.success) {
        setTeams(data.teams)
      } else {
        setError('Erreur lors du chargement des équipes')
      }
    } catch {
      setError('Impossible de charger les équipes')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTeams()
  }, [])

  // Loading state
  if (loading) {
    return (
      <>
        <SettingsHeader
          title="Équipes"
          description="Organisez vos membres en équipes avec des objectifs et territoires"
          breadcrumbs={[{ label: 'Utilisateurs', href: '/settings/users/members' }]}
        />
        <div className="flex items-center justify-center py-12">
          <div
            className="animate-spin w-6 h-6 border-2 border-[#0066FF] border-t-transparent rounded-full"
            role="status"
            aria-label="Chargement en cours"
          />
        </div>
      </>
    )
  }

  // Error state
  if (error) {
    return (
      <>
        <SettingsHeader
          title="Équipes"
          description="Organisez vos membres en équipes avec des objectifs et territoires"
          breadcrumbs={[{ label: 'Utilisateurs', href: '/settings/users/members' }]}
        />
        <div className="flex flex-col items-center justify-center py-12 gap-4">
          <AlertCircle className="w-12 h-12 text-red-500" aria-hidden="true" />
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">{error}</p>
          <button
            onClick={fetchTeams}
            className="px-4 py-2 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] transition-colors"
          >
            Réessayer
          </button>
        </div>
      </>
    )
  }

  return (
    <>
      <SettingsHeader
        title="Équipes"
        description="Organisez vos membres en équipes avec des objectifs et territoires"
        breadcrumbs={[{ label: 'Utilisateurs', href: '/settings/users/members' }]}
      />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-[#0066FF]/10 text-[#0066FF] dark:bg-[#58A6FF]/10 dark:text-[#58A6FF]">
            {teams.length} équipe{teams.length !== 1 ? 's' : ''}
          </span>
          <FillButton onClick={() => setShowCreateModal(true)}>
            <span className="flex items-center gap-2">
              <Plus className="w-4 h-4" aria-hidden="true" />
              Créer équipe
            </span>
          </FillButton>
        </div>

        {/* Teams List */}
        {teams.length > 0 ? (
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] overflow-hidden">
            <div className="divide-y divide-[#E2E4E6] dark:divide-[#30363D]">
              {teams.map((team) => (
                <div
                  key={team.id}
                  className="flex items-center gap-3 p-4 hover:bg-[#F8F9FA] dark:hover:bg-[#21262D]/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-[10px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] truncate">
                      {team.name}
                    </p>
                    <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] truncate">
                      {team.members_count} membre{team.members_count !== 1 ? 's' : ''}
                      {team.manager &&
                        ` - Manager: ${team.manager.first_name || ''} ${team.manager.last_name || ''}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-8">
            <div className="text-center py-8">
              <Users className="w-12 h-12 mx-auto mb-3 text-[#9BA0A6] dark:text-[#8B949E]" aria-hidden="true" />
              <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                Aucune équipe créée.
              </p>
              <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mt-1">
                Les équipes permettent d&apos;organiser vos membres.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Create Team Modal */}
      {showCreateModal && (
        <CreateTeamModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={fetchTeams}
        />
      )}
    </>
  )
}

// Create Team Modal Component
interface CreateTeamModalProps {
  onClose: () => void
  onSuccess?: () => void
}

function CreateTeamModal({ onClose, onSuccess }: CreateTeamModalProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [region, setRegion] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const modalRef = useRef<HTMLDivElement>(null)

  // Focus trap and keyboard handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault()
          lastElement?.focus()
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault()
          firstElement?.focus()
        }
      }
    }

    // Focus first focusable element
    const firstFocusable = modalRef.current?.querySelector<HTMLElement>(
      'button, input, select, textarea'
    )
    firstFocusable?.focus()

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch('/api/teams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, region }),
      })
      const data = await response.json()

      if (data.success) {
        onSuccess?.()
        setName('')
        setDescription('')
        setRegion('')
        onClose()
      } else {
        setError(data.message || 'Erreur lors de la création')
      }
    } catch (err) {
      console.error('Create team error:', err)
      setError('Erreur de connexion. Veuillez réessayer.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-team-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 w-full max-w-md mx-4 shadow-xl"
      >
        <h2
          id="create-team-modal-title"
          className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4"
        >
          Créer une équipe
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-[14px] bg-red-50 dark:bg-red-900/20 text-sm text-[#B42318] dark:text-red-400">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="team-name"
              className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
            >
              Nom de l&apos;équipe
            </label>
            <input
              id="team-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={isSubmitting}
              className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="Equipe commerciale Paris"
            />
          </div>

          <div>
            <label
              htmlFor="team-description"
              className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
            >
              Description (optionnel)
            </label>
            <textarea
              id="team-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isSubmitting}
              rows={3}
              className="w-full px-3 py-2 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors resize-none disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="Description de l'équipe..."
            />
          </div>

          <div>
            <label
              htmlFor="team-region"
              className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
            >
              Région (optionnel)
            </label>
            <div className="relative">
              <select
                id="team-region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                disabled={isSubmitting}
                className="w-full h-10 pl-3 pr-8 appearance-none border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="">Toutes régions</option>
                <option value="ile-de-france">Ile-de-France</option>
                <option value="auvergne-rhone-alpes">Auvergne-Rhone-Alpes</option>
                <option value="provence-alpes-cote-azur">Provence-Alpes-Cote d&apos;Azur</option>
                <option value="occitanie">Occitanie</option>
                <option value="nouvelle-aquitaine">Nouvelle-Aquitaine</option>
                <option value="bretagne">Bretagne</option>
                <option value="hauts-de-france">Hauts-de-France</option>
                <option value="grand-est">Grand Est</option>
                <option value="pays-de-la-loire">Pays de la Loire</option>
                <option value="normandie">Normandie</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BA0A6] pointer-events-none" aria-hidden="true" />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="h-10 px-4 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] hover:bg-[#F8F9FA] dark:hover:bg-[#21262D] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !name}
              className="h-10 px-4 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Création en cours...' : 'Créer l\'équipe'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
