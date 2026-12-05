'use client'

import { useState, useEffect, useRef } from 'react'

interface Member {
  id: string
  first_name: string | null
  last_name: string | null
  avatar_url: string | null
  is_active: boolean
}

interface TicketControlsProps {
  ticketId: number
  ticketUuid: string
  currentStatus: string
  currentPriority: string
  currentAssigneeId: string | null
  organizationId: number
}

type TicketStatus = 'open' | 'pending' | 'in_progress' | 'resolved' | 'closed'
type TicketPriority = 'low' | 'medium' | 'high' | 'urgent'

const STATUS_OPTIONS: Array<{ value: TicketStatus; label: string; bg: string; text: string }> = [
  { value: 'open', label: 'Ouvert', bg: 'bg-[#E3F2FD]', text: 'text-[#1565C0]' },
  { value: 'pending', label: 'En attente', bg: 'bg-[#FFF3E0]', text: 'text-[#E65100]' },
  { value: 'in_progress', label: 'En cours', bg: 'bg-[#E8F5E9]', text: 'text-[#147A3A]' },
  { value: 'resolved', label: 'Resolu', bg: 'bg-[#F5F7F9]', text: 'text-[#9BA0A6]' },
  { value: 'closed', label: 'Ferme', bg: 'bg-[#F5F7F9]', text: 'text-[#9BA0A6]' },
]

const PRIORITY_OPTIONS: Array<{ value: TicketPriority; label: string; bg: string; text: string }> = [
  { value: 'low', label: 'Faible', bg: 'bg-[#F5F7F9]', text: 'text-[#9BA0A6]' },
  { value: 'medium', label: 'Moyenne', bg: 'bg-[#FFF3E0]', text: 'text-[#E65100]' },
  { value: 'high', label: 'Haute', bg: 'bg-[#FFEBEE]', text: 'text-[#C62828]' },
  { value: 'urgent', label: 'Urgent', bg: 'bg-[#FDE8E5]', text: 'text-[#B42318]' },
]

export function TicketControls({
  ticketUuid,
  currentStatus,
  currentPriority,
  currentAssigneeId,
}: TicketControlsProps) {
  const [status, setStatus] = useState<TicketStatus>(currentStatus as TicketStatus)
  const [priority, setPriority] = useState<TicketPriority>(currentPriority as TicketPriority)
  const [assigneeId, setAssigneeId] = useState<string | null>(currentAssigneeId)

  const [members, setMembers] = useState<Member[]>([])
  const [loadingMembers, setLoadingMembers] = useState(true)

  const [savingStatus, setSavingStatus] = useState(false)
  const [savingPriority, setSavingPriority] = useState(false)
  const [savingAssignee, setSavingAssignee] = useState(false)

  // Track last locally-set values to avoid overwriting successful updates with stale props
  const lastLocalStatus = useRef<TicketStatus | null>(null)
  const lastLocalPriority = useRef<TicketPriority | null>(null)
  const lastLocalAssignee = useRef<string | null | undefined>(undefined)

  // Sync local state with server props when they change (e.g., after router.refresh())
  // Skip sync if: currently saving OR props haven't caught up with our local change yet
  useEffect(() => {
    // Props caught up with our local change - clear marker
    if (lastLocalStatus.current === (currentStatus as TicketStatus)) {
      lastLocalStatus.current = null
    }
    // Sync props to state only when not saving AND no pending local change
    else if (!savingStatus && lastLocalStatus.current === null) {
      setStatus(currentStatus as TicketStatus)
    }
  }, [currentStatus, savingStatus])

  useEffect(() => {
    if (lastLocalPriority.current === (currentPriority as TicketPriority)) {
      lastLocalPriority.current = null
    } else if (!savingPriority && lastLocalPriority.current === null) {
      setPriority(currentPriority as TicketPriority)
    }
  }, [currentPriority, savingPriority])

  useEffect(() => {
    if (lastLocalAssignee.current === currentAssigneeId) {
      lastLocalAssignee.current = undefined
    } else if (!savingAssignee && lastLocalAssignee.current === undefined) {
      setAssigneeId(currentAssigneeId)
    }
  }, [currentAssigneeId, savingAssignee])

  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const [openDropdown, setOpenDropdown] = useState<'status' | 'priority' | 'assignee' | null>(null)

  const statusRef = useRef<HTMLDivElement>(null)
  const priorityRef = useRef<HTMLDivElement>(null)
  const assigneeRef = useRef<HTMLDivElement>(null)

  // Fetch organization members
  useEffect(() => {
    async function fetchMembers() {
      try {
        const res = await fetch('/api/members')
        const data = await res.json()
        if (data.success && data.members) {
          setMembers(data.members.filter((m: Member) => m.is_active !== false))
        }
      } catch (error) {
        console.error('Failed to fetch members:', error)
      } finally {
        setLoadingMembers(false)
      }
    }
    fetchMembers()
  }, [])

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node
      if (
        !statusRef.current?.contains(target) &&
        !priorityRef.current?.contains(target) &&
        !assigneeRef.current?.contains(target)
      ) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Show toast and auto-hide
  function showToast(type: 'success' | 'error', message: string) {
    setToast({ type, message })
    setTimeout(() => setToast(null), 3000)
  }

  // Update ticket via API
  async function updateTicket(field: 'status' | 'priority' | 'assigned_to', value: string | null) {
    try {
      const res = await fetch(`/api/tickets/${ticketUuid}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [field]: value }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Erreur de mise a jour')
      }
      return true
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erreur inconnue'
      showToast('error', message)
      return false
    }
  }

  // Handle status change
  async function handleStatusChange(newStatus: TicketStatus) {
    if (newStatus === status) {
      setOpenDropdown(null)
      return
    }

    setSavingStatus(true)
    setOpenDropdown(null)

    const success = await updateTicket('status', newStatus)
    if (success) {
      lastLocalStatus.current = newStatus
      setStatus(newStatus)
      showToast('success', 'Statut mis a jour')
    }
    setSavingStatus(false)
  }

  // Handle priority change
  async function handlePriorityChange(newPriority: TicketPriority) {
    if (newPriority === priority) {
      setOpenDropdown(null)
      return
    }

    setSavingPriority(true)
    setOpenDropdown(null)

    const success = await updateTicket('priority', newPriority)
    if (success) {
      lastLocalPriority.current = newPriority
      setPriority(newPriority)
      showToast('success', 'Priorite mise a jour')
    }
    setSavingPriority(false)
  }

  // Handle assignee change
  async function handleAssigneeChange(newAssigneeId: string | null) {
    if (newAssigneeId === assigneeId) {
      setOpenDropdown(null)
      return
    }

    setSavingAssignee(true)
    setOpenDropdown(null)

    const success = await updateTicket('assigned_to', newAssigneeId)
    if (success) {
      lastLocalAssignee.current = newAssigneeId
      setAssigneeId(newAssigneeId)
      showToast('success', 'Assignation mise a jour')
    }
    setSavingAssignee(false)
  }

  const currentStatusOption = STATUS_OPTIONS.find(s => s.value === status) || STATUS_OPTIONS[0]
  const currentPriorityOption = PRIORITY_OPTIONS.find(p => p.value === priority) || PRIORITY_OPTIONS[1]
  const currentAssignee = members.find(m => m.id === assigneeId)

  return (
    <div className="bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 shadow-sm space-y-5">
      <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
        Actions
      </h2>

      {/* Status Dropdown */}
      <div ref={statusRef} className="relative">
        <label id="status-label" className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1.5">
          Statut
        </label>
        <button
          onClick={() => setOpenDropdown(openDropdown === 'status' ? null : 'status')}
          disabled={savingStatus}
          aria-labelledby="status-label"
          aria-expanded={openDropdown === 'status'}
          className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-colors disabled:opacity-50"
        >
          <span className={`inline-flex items-center gap-2 px-2 py-0.5 rounded-full text-xs font-semibold ${currentStatusOption.bg} ${currentStatusOption.text}`}>
            {currentStatusOption.label}
          </span>
          {savingStatus ? (
            <svg className="w-4 h-4 animate-spin text-[#7C3AED]" viewBox="0 0 24 24" fill="none" role="status" aria-label="Chargement">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="31.4 31.4" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#9BA0A6]">
              <path d="M6 9l6 6 6-6" />
            </svg>
          )}
        </button>

        {openDropdown === 'status' && (
          <div className="absolute z-20 mt-1 w-full bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] shadow-lg p-1.5">
            {STATUS_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => handleStatusChange(option.value)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-[10px] text-left text-sm transition-colors ${
                  status === option.value
                    ? 'bg-[#7C3AED]/5 text-[#7C3AED] dark:bg-[#A78BFA]/10 dark:text-[#A78BFA]'
                    : 'hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3]'
                }`}
              >
                <span className={`inline-flex items-center gap-2 px-2 py-0.5 rounded-full text-xs font-semibold ${option.bg} ${option.text}`}>
                  {option.label}
                </span>
                {status === option.value && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Priority Dropdown */}
      <div ref={priorityRef} className="relative">
        <label id="priority-label" className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1.5">
          Priorite
        </label>
        <button
          onClick={() => setOpenDropdown(openDropdown === 'priority' ? null : 'priority')}
          disabled={savingPriority}
          aria-labelledby="priority-label"
          aria-expanded={openDropdown === 'priority'}
          className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-colors disabled:opacity-50"
        >
          <span className={`inline-flex items-center gap-2 px-2 py-0.5 rounded-full text-xs font-semibold ${currentPriorityOption.bg} ${currentPriorityOption.text}`}>
            {currentPriorityOption.label}
          </span>
          {savingPriority ? (
            <svg className="w-4 h-4 animate-spin text-[#7C3AED]" viewBox="0 0 24 24" fill="none" role="status" aria-label="Chargement">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="31.4 31.4" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#9BA0A6]">
              <path d="M6 9l6 6 6-6" />
            </svg>
          )}
        </button>

        {openDropdown === 'priority' && (
          <div className="absolute z-20 mt-1 w-full bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] shadow-lg p-1.5">
            {PRIORITY_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => handlePriorityChange(option.value)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-[10px] text-left text-sm transition-colors ${
                  priority === option.value
                    ? 'bg-[#7C3AED]/5 text-[#7C3AED] dark:bg-[#A78BFA]/10 dark:text-[#A78BFA]'
                    : 'hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3]'
                }`}
              >
                <span className={`inline-flex items-center gap-2 px-2 py-0.5 rounded-full text-xs font-semibold ${option.bg} ${option.text}`}>
                  {option.label}
                </span>
                {priority === option.value && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Assignee Dropdown */}
      <div ref={assigneeRef} className="relative">
        <label id="assignee-label" className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1.5">
          Assigne a
        </label>
        <button
          onClick={() => setOpenDropdown(openDropdown === 'assignee' ? null : 'assignee')}
          disabled={savingAssignee || loadingMembers}
          aria-labelledby="assignee-label"
          aria-expanded={openDropdown === 'assignee'}
          className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-colors disabled:opacity-50"
        >
          <span className="flex items-center gap-2 text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
            {loadingMembers ? (
              'Chargement...'
            ) : currentAssignee ? (
              <>
                {currentAssignee.avatar_url?.startsWith('https://') ? (
                  <img
                    src={currentAssignee.avatar_url}
                    alt=""
                    className="w-5 h-5 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="w-5 h-5 rounded-full bg-[#7C3AED]/10 flex items-center justify-center text-xs font-medium text-[#7C3AED]">
                    {(currentAssignee.first_name?.[0] || '').toUpperCase()}
                  </span>
                )}
                {currentAssignee.first_name} {currentAssignee.last_name}
              </>
            ) : (
              <span className="text-[#9BA0A6]">Non assigne</span>
            )}
          </span>
          {savingAssignee ? (
            <svg className="w-4 h-4 animate-spin text-[#7C3AED]" viewBox="0 0 24 24" fill="none" role="status" aria-label="Chargement">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="31.4 31.4" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#9BA0A6]">
              <path d="M6 9l6 6 6-6" />
            </svg>
          )}
        </button>

        {openDropdown === 'assignee' && (
          <div className="absolute z-20 mt-1 w-full bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] shadow-lg p-1.5 max-h-64 overflow-y-auto">
            {/* Unassign option */}
            <button
              onClick={() => handleAssigneeChange(null)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-[10px] text-left text-sm transition-colors ${
                assigneeId === null
                  ? 'bg-[#7C3AED]/5 text-[#7C3AED] dark:bg-[#A78BFA]/10 dark:text-[#A78BFA]'
                  : 'hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3]'
              }`}
            >
              <span className="text-[#9BA0A6]">Non assigne</span>
              {assigneeId === null && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </button>

            {members.map((member) => (
              <button
                key={member.id}
                onClick={() => handleAssigneeChange(member.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-[10px] text-left text-sm transition-colors ${
                  assigneeId === member.id
                    ? 'bg-[#7C3AED]/5 text-[#7C3AED] dark:bg-[#A78BFA]/10 dark:text-[#A78BFA]'
                    : 'hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3]'
                }`}
              >
                <span className="flex items-center gap-2">
                  {member.avatar_url?.startsWith('https://') ? (
                    <img
                      src={member.avatar_url}
                      alt=""
                      className="w-5 h-5 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="w-5 h-5 rounded-full bg-[#7C3AED]/10 flex items-center justify-center text-xs font-medium text-[#7C3AED]">
                      {(member.first_name?.[0] || '').toUpperCase()}
                    </span>
                  )}
                  {member.first_name} {member.last_name}
                </span>
                {assigneeId === member.id && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Toast notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-[10px] shadow-lg flex items-center gap-2 text-sm font-medium transition-all ${
            toast.type === 'success'
              ? 'bg-[#E8F5E9] text-[#147A3A] border border-[#A5D6A7]'
              : 'bg-[#FDE8E5] text-[#B42318] border border-[#FFCDD2]'
          }`}
          role="status"
        >
          {toast.type === 'success' ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          )}
          {toast.message}
        </div>
      )}
    </div>
  )
}
