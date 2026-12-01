'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import {
  Avatar,
  AvatarImage,
  AvatarText,
  AvatarBadge,
  AvatarBadgeStatus,
  AvatarGroup,
  AvatarGroupAction,
  StatusVariant,
} from '@/components/ui/Avatar'

interface TeamMember {
  id: string
  first_name: string | null
  last_name: string | null
  avatar_url: string | null
  status: StatusVariant
  last_seen: string | null
}

// RBAC: Roles that can see all team members
const MANAGER_ROLES = ['super_admin', 'admin', 'manager', 'owner']

// Valid status variants for runtime validation
const STATUS_VARIANTS: readonly StatusVariant[] = [
  'online', 'busy', 'away', 'offline', 'do-not-disturb', 'recording', 'typing', 'in-call'
]

// Runtime validator: maps invalid/unknown values to 'offline'
const toStatusVariant = (value: unknown): StatusVariant =>
  typeof value === 'string' && (STATUS_VARIANTS as readonly string[]).includes(value)
    ? (value as StatusVariant)
    : 'offline'

interface TeamPresenceProps {
  organizationId: number
  compact?: boolean
  max?: number
  showLabels?: boolean
  // RBAC props
  userRole?: string
  currentUserId?: string
  currentUserStatus?: StatusVariant
}

export function TeamPresence({
  organizationId,
  compact = false,
  max = 5,
  showLabels = true,
  userRole = 'viewer',
  currentUserId,
  currentUserStatus,
}: TeamPresenceProps) {
  const [members, setMembers] = useState<TeamMember[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // RBAC: Check if current user can see all team members
  const canSeeAllMembers = userRole ? MANAGER_ROLES.includes(userRole) : false

  useEffect(() => {
    let isCurrent = true
    const supabase = createClient()

    async function fetchMembers() {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('id, first_name, last_name, avatar_url, settings')
          .eq('organization_id', organizationId)
          .eq('is_active', true)
          .limit(20)

        if (error) throw error

        const membersWithStatus: TeamMember[] = (data || []).map((member) => {
          const settings = member.settings as Record<string, unknown> || {}
          // Use validated status
          const presenceStatus = toStatusVariant(settings.presence_status)

          return {
            id: member.id,
            first_name: member.first_name,
            last_name: member.last_name,
            avatar_url: member.avatar_url,
            status: presenceStatus,
            last_seen: null,
          }
        })

        // Only update state if this effect run is still current
        if (isCurrent) {
          setMembers(membersWithStatus)
        }
      } catch (error) {
        console.error('Error fetching team members:', error)
      } finally {
        if (isCurrent) {
          setIsLoading(false)
        }
      }
    }

    fetchMembers()

    // Subscribe to realtime presence updates (read-only)
    // Note: Publishing is handled by usePresence hook via PresenceContext
    const channel = supabase.channel(`team-presence-${organizationId}`)

    channel
      .on('presence', { event: 'sync' }, () => {
        if (!isCurrent) return

        const state = channel.presenceState()
        setMembers(prev => prev.map(member => {
          const userPresence = state[member.id]
          if (userPresence && userPresence.length > 0) {
            // Validate status from realtime payload
            const presence = userPresence[0] as { status?: unknown }
            return {
              ...member,
              status: presence.status ? toStatusVariant(presence.status) : 'online',
            }
          }
          // Member not in presence state = offline
          return { ...member, status: 'offline' }
        }))
      })
      .on('presence', { event: 'leave' }, ({ key }) => {
        if (!isCurrent) return
        // When a member leaves, set their status to offline
        setMembers(prev => prev.map(member => {
          if (member.id === key) {
            return { ...member, status: 'offline' }
          }
          return member
        }))
      })
      .subscribe()

    return () => {
      isCurrent = false
      supabase.removeChannel(channel)
    }
  }, [organizationId])

  const getInitials = (member: TeamMember): string => {
    const first = member.first_name?.[0] || ''
    const last = member.last_name?.[0] || ''
    return (first + last).toUpperCase() || '?'
  }

  const getFullName = (member: TeamMember): string => {
    return `${member.first_name || ''} ${member.last_name || ''}`.trim() || 'Membre'
  }

  const getStatusLabel = (status: StatusVariant): string => {
    const labels: Record<StatusVariant, string> = {
      'online': 'En ligne',
      'busy': 'Occupe',
      'away': 'Absent',
      'offline': 'Hors ligne',
      'do-not-disturb': 'Ne pas deranger',
      'recording': 'En enregistrement',
      'typing': 'Ecrit...',
      'in-call': 'En appel',
    }
    return labels[status]
  }

  if (isLoading) {
    return (
      <div className="flex items-center gap-2">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="w-10 h-10 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] animate-pulse"
          />
        ))}
      </div>
    )
  }

  // If user can't see all members and we don't have their ID, return null
  if (!canSeeAllMembers && !currentUserId) {
    return null
  }

  // RBAC: Non-managers only see their own status
  if (!canSeeAllMembers && currentUserId) {
    const currentMember = members.find(m => m.id === currentUserId)
    // Priority: prop > stored > default
    const displayStatus = currentUserStatus || currentMember?.status || 'online'

    return (
      <div className="flex items-center gap-3 p-2 rounded-[14px] bg-[#F5F7F9] dark:bg-[#0D1117]">
        <Avatar size="md" variant="default">
          {currentMember?.avatar_url ? (
            <AvatarImage src={currentMember.avatar_url} alt="Vous" />
          ) : (
            <AvatarText>{currentMember ? getInitials(currentMember) : '?'}</AvatarText>
          )}
          <AvatarBadge position="bottom">
            <AvatarBadgeStatus status={displayStatus} />
          </AvatarBadge>
        </Avatar>
        {showLabels && (
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-medium text-[#0D121C] dark:text-white">
              Votre statut
            </h3>
            <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
              {getStatusLabel(displayStatus)}
            </p>
          </div>
        )}
      </div>
    )
  }

  if (members.length === 0) {
    return (
      <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
        Aucun membre dans l'equipe
      </p>
    )
  }

  // Compact mode: AvatarGroup
  if (compact) {
    const onlineCount = members.filter(m => m.status === 'online' || m.status === 'in-call').length

    return (
      <div className="flex items-center gap-3">
        <AvatarGroup size="sm" max={max}>
          {members.map((member) => (
            <Avatar key={member.id} variant="default">
              {member.avatar_url ? (
                <AvatarImage src={member.avatar_url} alt={getFullName(member)} />
              ) : (
                <AvatarText>{getInitials(member)}</AvatarText>
              )}
              <AvatarBadge position="bottom">
                <AvatarBadgeStatus status={member.status} />
              </AvatarBadge>
            </Avatar>
          ))}
        </AvatarGroup>
        {showLabels && (
          <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">
            {onlineCount} en ligne
          </span>
        )}
      </div>
    )
  }

  // Full mode: List with names
  return (
    <div className="space-y-2">
      {members.slice(0, max).map((member) => (
        <div
          key={member.id}
          className="flex items-center gap-3 p-2 rounded-[14px] hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] transition-colors"
        >
          <Avatar size="md" variant="default">
            {member.avatar_url ? (
              <AvatarImage src={member.avatar_url} alt={getFullName(member)} />
            ) : (
              <AvatarText>{getInitials(member)}</AvatarText>
            )}
            <AvatarBadge position="bottom">
              <AvatarBadgeStatus status={member.status} />
            </AvatarBadge>
          </Avatar>
          {showLabels && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] truncate">
                {getFullName(member)}
              </p>
              <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                {getStatusLabel(member.status)}
              </p>
            </div>
          )}
        </div>
      ))}
      {members.length > max && (
        <div className="text-center pt-2">
          <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">
            +{members.length - max} autres membres
          </span>
        </div>
      )}
    </div>
  )
}

// Quick status selector for the current user
interface StatusSelectorProps {
  currentStatus: StatusVariant
  onStatusChange: (status: StatusVariant) => void
}

export function StatusSelector({ currentStatus, onStatusChange }: StatusSelectorProps) {
  const statuses: Array<{ value: StatusVariant; label: string; color: string }> = [
    { value: 'online', label: 'En ligne', color: 'bg-[#16A34A]' },
    { value: 'busy', label: 'Occupe', color: 'bg-[#B42318]' },
    { value: 'away', label: 'Absent', color: 'bg-[#E65100]' },
    { value: 'do-not-disturb', label: 'Ne pas deranger', color: 'bg-[#B42318]' },
    { value: 'offline', label: 'Invisible', color: 'bg-[#9BA0A6]' },
  ]

  return (
    <div className="p-2 bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] shadow-lg">
      <p className="text-xs font-medium text-[#9BA0A6] dark:text-[#8B949E] px-2 pb-2">
        Changer le statut
      </p>
      <div className="space-y-0.5">
        {statuses.map((status) => (
          <button
            key={status.value}
            onClick={() => onStatusChange(status.value)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-[10px] text-left transition-colors ${
              currentStatus === status.value
                ? 'bg-[#7C3AED]/5 text-[#7C3AED] dark:bg-[#A78BFA]/10 dark:text-[#A78BFA]'
                : 'hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3]'
            }`}
          >
            <span className={`w-2.5 h-2.5 rounded-full ${status.color}`} />
            <span className="text-sm">{status.label}</span>
            {currentStatus === status.value && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
