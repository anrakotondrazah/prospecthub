import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { TicketDetailClient } from './TicketDetailClient'
import { TicketControls } from './TicketControls'

export const instant = false

interface TicketMessage {
  id: string
  sender_id: string | null
  sender_type: 'agent' | 'contact' | 'system'
  message: string
  is_internal: boolean
  created_at: string
  sender?: {
    id: string
    first_name: string
    last_name: string
  } | null
}

interface Contact {
  id: string
  first_name: string | null
  last_name: string | null
  email: string | null
}

interface AssignedTo {
  id: string
  first_name: string
  last_name: string
}

interface Ticket {
  id: number
  uuid: string
  subject: string
  description: string | null
  status: 'open' | 'pending' | 'in_progress' | 'resolved' | 'closed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  category: string | null
  source: string | null
  first_response_at: string | null
  resolved_at: string | null
  closed_at: string | null
  created_at: string
  lead_id: number | null
  assigned_to: string | null
}

export default async function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return notFound()

  const { data: profile } = await supabase
    .from('profiles')
    .select('organization_id')
    .eq('id', user.id)
    .single()

  const orgId = typeof profile?.organization_id === 'number' ? profile.organization_id : null
  if (!orgId) return notFound()

  // Fetch ticket by UUID (URL param is UUID, not INT id)
  const { data: ticket, error } = await supabase
    .from('tickets')
    .select(`
      id,
      uuid,
      subject,
      description,
      status,
      priority,
      category,
      source,
      first_response_at,
      resolved_at,
      closed_at,
      created_at,
      lead_id,
      assigned_to
    `)
    .eq('uuid', id)
    .eq('organization_id', orgId)
    .single()

  if (error || !ticket) {
    return notFound()
  }

  // Fetch contact (lead)
  let contact: Contact | null = null
  if (ticket.lead_id) {
    const { data } = await supabase
      .from('leads')
      .select('id, first_name, last_name, email')
      .eq('id', ticket.lead_id)
      .single()
    contact = data
  }

  // Fetch assigned user
  let assignedTo: AssignedTo | null = null
  if (ticket.assigned_to) {
    const { data } = await supabase
      .from('profiles')
      .select('id, first_name, last_name')
      .eq('id', ticket.assigned_to)
      .single()
    assignedTo = data
  }

  // Fetch messages using ticket.id (INT), not UUID
  const { data: messages, error: messagesError } = await supabase
    .from('ticket_messages')
    .select(`
      id,
      sender_id,
      sender_type,
      message,
      is_internal,
      created_at
    `)
    .eq('ticket_id', ticket.id)
    .order('created_at', { ascending: true })

  // Track if messages failed to load (vs empty conversation)
  const messagesLoadFailed = !!messagesError

  // Fetch sender profiles for messages
  const messageSenderIds = messages?.map(m => m.sender_id).filter(Boolean) as string[] || []
  const sendersMap: Record<string, AssignedTo> = {}

  if (messageSenderIds.length > 0) {
    const { data: senders } = await supabase
      .from('profiles')
      .select('id, first_name, last_name')
      .in('id', messageSenderIds)

    if (senders) {
      senders.forEach(s => {
        sendersMap[s.id] = s
      })
    }
  }

  const messagesWithSenders: TicketMessage[] = (messages || []).map(m => ({
    ...m,
    sender: m.sender_id ? sendersMap[m.sender_id] : null
  }))

  const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
    open: { bg: 'bg-[#E3F2FD]', text: 'text-[#1565C0]', label: 'Ouvert' },
    pending: { bg: 'bg-[#FFF3E0]', text: 'text-[#E65100]', label: 'En attente' },
    in_progress: { bg: 'bg-[#E8F5E9]', text: 'text-[#147A3A]', label: 'En cours' },
    resolved: { bg: 'bg-[#F5F7F9]', text: 'text-[#9BA0A6]', label: 'Résolu' },
    closed: { bg: 'bg-[#F5F7F9]', text: 'text-[#9BA0A6]', label: 'Fermé' },
  }

  const priorityConfig: Record<string, { bg: string; text: string; label: string }> = {
    urgent: { bg: 'bg-[#FDE8E5]', text: 'text-[#B42318]', label: 'Urgent' },
    high: { bg: 'bg-[#FFEBEE]', text: 'text-[#C62828]', label: 'Haute' },
    medium: { bg: 'bg-[#FFF3E0]', text: 'text-[#E65100]', label: 'Moyenne' },
    low: { bg: 'bg-[#F5F7F9]', text: 'text-[#9BA0A6]', label: 'Faible' },
  }

  const status = statusConfig[ticket.status] || statusConfig.open
  const priority = priorityConfig[ticket.priority] || priorityConfig.medium

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/tickets"
          className="w-9 h-9 rounded-[10px] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] flex items-center justify-center transition-all duration-200 active:scale-95"
          aria-label="Retour aux tickets"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Ticket #{ticket.id}
            </h1>
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${status.bg} ${status.text}`}>
              {status.label}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${priority.bg} ${priority.text}`}>
              {priority.label}
            </span>
          </div>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">{ticket.subject}</p>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info + Messages */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          {ticket.description && (
            <div className="bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 shadow-sm">
              <h2 className="text-sm font-medium text-[#9BA0A6] dark:text-[#8B949E] mb-2">Description</h2>
              <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3] whitespace-pre-wrap">
                {ticket.description}
              </p>
            </div>
          )}

          {/* Client component for messages and reply */}
          {/* Pass UUID for API calls, ticket.id is INT for internal use */}
          <TicketDetailClient
            ticketId={ticket.uuid}
            messages={messagesWithSenders}
            messagesLoadFailed={messagesLoadFailed}
          />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Ticket Controls - Editable status/priority/assignee */}
          <TicketControls
            ticketId={ticket.id}
            ticketUuid={ticket.uuid}
            currentStatus={ticket.status}
            currentPriority={ticket.priority}
            currentAssigneeId={ticket.assigned_to}
            organizationId={orgId}
          />

          {/* Details Card */}
          <div className="bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
              Details
            </h2>

            {/* Contact */}
            {contact && (
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Contact</p>
                <Link
                  href={`/leads/${contact.id}`}
                  className="text-sm font-medium text-[#7C3AED] hover:underline"
                >
                  {contact.first_name} {contact.last_name}
                </Link>
                {contact.email && (
                  <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mt-0.5">{contact.email}</p>
                )}
              </div>
            )}

            {/* Category */}
            {ticket.category && (
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Catégorie</p>
                <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{ticket.category}</p>
              </div>
            )}

            {/* Source */}
            {ticket.source && (
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Source</p>
                <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3] capitalize">{ticket.source}</p>
              </div>
            )}

            {/* Created At */}
            <div>
              <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Créé le</p>
              <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                {new Date(ticket.created_at).toLocaleDateString('fr-FR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>

            {/* First Response */}
            {ticket.first_response_at && (
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Première réponse</p>
                <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                  {new Date(ticket.first_response_at).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            )}

            {/* Resolved At */}
            {ticket.resolved_at && (
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Résolu le</p>
                <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                  {new Date(ticket.resolved_at).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
