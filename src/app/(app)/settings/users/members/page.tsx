'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { FillButton } from '@/components/ui/buttons'
import { SmartAvatar } from '@/components/ui/SmartAvatar'
import {
  UserPlus,
  MoreHorizontal,
  Search,
  ChevronDown,
  Shield,
  UserX,
  Trash2,
  Mail,
  AlertCircle,
} from 'lucide-react'

// Types matching API response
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

interface ApiResponse {
  success: boolean
  members: Member[]
  currentUserIsOwner: boolean
}

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([])
  const [isOwner, setIsOwner] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)

  // Fetch members from API
  const fetchMembers = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/members')
      const data: ApiResponse = await response.json()
      if (data.success) {
        setMembers(data.members)
        setIsOwner(data.currentUserIsOwner)
      } else {
        setError('Erreur lors du chargement des membres')
      }
    } catch {
      setError('Impossible de charger les membres')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMembers()
  }, [])

  // Get unique roles for filter
  const uniqueRoles = Array.from(
    new Set(members.map((m) => m.role?.name).filter(Boolean))
  ) as string[]

  // Filter members
  const filteredMembers = members.filter((member) => {
    const fullName = `${member.first_name || ''} ${member.last_name || ''}`.toLowerCase()
    const matchesSearch = fullName.includes(searchQuery.toLowerCase())
    const matchesRole = roleFilter === 'all' || member.role?.name === roleFilter
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'active' && member.is_active) ||
      (statusFilter === 'inactive' && !member.is_active)
    return matchesSearch && matchesRole && matchesStatus
  })

  // Loading state
  if (loading) {
    return (
      <>
        <SettingsHeader
          title="Membres de l'équipe"
          description="Gérez les utilisateurs ayant accès à votre espace de travail"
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
          title="Membres de l'équipe"
          description="Gérez les utilisateurs ayant accès à votre espace de travail"
          breadcrumbs={[{ label: 'Utilisateurs', href: '/settings/users/members' }]}
        />
        <div className="flex flex-col items-center justify-center py-12 gap-4">
          <AlertCircle className="w-12 h-12 text-red-500" aria-hidden="true" />
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">{error}</p>
          <button
            onClick={fetchMembers}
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
        title="Membres de l'équipe"
        description="Gérez les utilisateurs ayant accès à votre espace de travail"
        breadcrumbs={[{ label: 'Utilisateurs', href: '/settings/users/members' }]}
      />

      <div className="space-y-6">
        {/* Header with count and actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-[#0066FF]/10 text-[#0066FF] dark:bg-[#58A6FF]/10 dark:text-[#58A6FF]">
              {filteredMembers.length} membres
            </span>
          </div>
          <FillButton
            onClick={() => setShowInviteModal(true)}
            disabled={!isOwner}
            title={!isOwner ? 'Seul le propriétaire peut inviter des membres' : undefined}
          >
            <span className="flex items-center gap-2">
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              Inviter membre
            </span>
          </FillButton>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BA0A6] dark:text-[#6E7681]" aria-hidden="true" />
            <input
              type="text"
              placeholder="Rechercher par nom..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors"
            />
          </div>

          {/* Role filter */}
          <div className="relative">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="h-10 pl-3 pr-8 appearance-none border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] cursor-pointer"
            >
              <option value="all">Tous les rôles</option>
              {uniqueRoles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BA0A6] pointer-events-none" aria-hidden="true" />
          </div>

          {/* Status filter */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 pl-3 pr-8 appearance-none border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] cursor-pointer"
            >
              <option value="all">Tous les statuts</option>
              <option value="active">Actif</option>
              <option value="inactive">Inactif</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BA0A6] pointer-events-none" aria-hidden="true" />
          </div>
        </div>

        {/* Members List */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] overflow-hidden">
          <div className="divide-y divide-[#E2E4E6] dark:divide-[#30363D]">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-3 p-4 hover:bg-[#F8F9FA] dark:hover:bg-[#21262D]/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0066FF] to-[#0052CC] flex items-center justify-center text-white text-sm font-medium">
                  {member.avatar_url ? (
                    <SmartAvatar
                      firstName={member.first_name}
                      lastName={member.last_name}
                      size="sm"
                    />
                  ) : (
                    member.first_name?.[0] || member.last_name?.[0] || '?'
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] truncate">
                    {member.first_name || ''} {member.last_name || ''}
                    {member.is_owner && (
                      <span className="ml-2 px-1.5 py-0.5 text-[10px] font-semibold bg-[#E8F5E9] dark:bg-[#147A3A]/20 text-[#147A3A] dark:text-[#4ADE80] rounded">
                        Propriétaire
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] truncate">
                    {member.job_title || member.role?.name || 'Membre'}
                  </p>
                </div>
                {!member.is_active && (
                  <span className="px-2 py-1 text-xs font-medium bg-red-50 dark:bg-red-900/20 text-[#B42318] dark:text-red-400 rounded">
                    Inactif
                  </span>
                )}
                {/* Actions menu */}
                <div className="relative">
                  <button
                    onClick={() => setOpenMenuId(openMenuId === member.id ? null : member.id)}
                    className="p-1.5 rounded-[10px] hover:bg-[#E2E4E6] dark:hover:bg-[#30363D] transition-colors"
                    aria-label="Actions"
                  >
                    <MoreHorizontal className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" aria-hidden="true" />
                  </button>

                  {openMenuId === member.id && (
                    <div className="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] shadow-lg z-10 py-1">
                      <button className="w-full px-3 py-2 text-left text-sm text-[#0D0F14] dark:text-[#E6EDF3] hover:bg-[#F8F9FA] dark:hover:bg-[#21262D] flex items-center gap-2">
                        <Shield className="w-4 h-4" aria-hidden="true" />
                        Modifier rôle
                      </button>
                      <button className="w-full px-3 py-2 text-left text-sm text-[#0D0F14] dark:text-[#E6EDF3] hover:bg-[#F8F9FA] dark:hover:bg-[#21262D] flex items-center gap-2">
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        Envoyer email
                      </button>
                      <button className="w-full px-3 py-2 text-left text-sm text-[#0D0F14] dark:text-[#E6EDF3] hover:bg-[#F8F9FA] dark:hover:bg-[#21262D] flex items-center gap-2">
                        <UserX className="w-4 h-4" aria-hidden="true" />
                        {member.is_active ? 'Désactiver' : 'Réactiver'}
                      </button>
                      {!member.is_owner && (
                        <>
                          <div className="border-t border-[#E2E4E6] dark:border-[#30363D] my-1" />
                          <button className="w-full px-3 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2">
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                            Supprimer
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredMembers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                Aucun membre ne correspond aux filtres
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <InviteMemberModal
          onClose={() => setShowInviteModal(false)}
          onSuccess={fetchMembers}
        />
      )}
    </>
  )
}

// Invite Modal Component
interface InviteMemberModalProps {
  onClose: () => void
  onSuccess?: () => void
}

function InviteMemberModal({ onClose, onSuccess }: InviteMemberModalProps) {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('viewer')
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
      const response = await fetch('/api/members/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role }),
      })
      const data = await response.json()

      if (data.success) {
        onSuccess?.()
        setEmail('')
        setRole('viewer')
        onClose()
      } else {
        setError(data.message || 'Erreur lors de l\'invitation')
      }
    } catch (err) {
      console.error('Invite error:', err)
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
      aria-labelledby="invite-modal-title"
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
          id="invite-modal-title"
          className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4"
        >
          Inviter un membre
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-[10px] bg-red-50 dark:bg-red-900/20 text-sm text-[#B42318] dark:text-red-400">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="invite-email"
              className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
            >
              Adresse email
            </label>
            <input
              id="invite-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isSubmitting}
              className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="email@exemple.com"
            />
          </div>

          <div>
            <label
              htmlFor="invite-role"
              className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
            >
              Rôle
            </label>
            <div className="relative">
              <select
                id="invite-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                disabled={isSubmitting}
                className="w-full h-10 pl-3 pr-8 appearance-none border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="viewer">Viewer</option>
                <option value="sales">Sales</option>
                <option value="manager">Manager</option>
                <option value="admin">Admin</option>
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
              disabled={isSubmitting || !email}
              className="h-10 px-4 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Envoi en cours...' : 'Envoyer invitation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
