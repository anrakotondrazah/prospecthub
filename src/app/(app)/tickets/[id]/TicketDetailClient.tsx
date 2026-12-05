'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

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

interface TicketDetailClientProps {
  ticketId: string
  messages: TicketMessage[]
  messagesLoadFailed?: boolean
}

export function TicketDetailClient({
  ticketId,
  messages,
  messagesLoadFailed = false,
}: TicketDetailClientProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [isInternal, setIsInternal] = useState(false)
  // Idempotency key - stable for retry of same message, regenerated on success or content change
  const [idempotencyKey, setIdempotencyKey] = useState(() => crypto.randomUUID())
  // Track last submitted content to detect changes requiring new key
  const [lastSubmitted, setLastSubmitted] = useState<{ message: string; isInternal: boolean } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!message.trim()) {
      setError('Le message est obligatoire')
      return
    }

    setIsLoading(true)
    setError(null)

    // If content changed since last failed submission, regenerate key
    const trimmedMessage = message.trim()
    if (lastSubmitted && (lastSubmitted.message !== trimmedMessage || lastSubmitted.isInternal !== isInternal)) {
      setIdempotencyKey(crypto.randomUUID())
    }
    setLastSubmitted({ message: trimmedMessage, isInternal })

    try {
      const response = await fetch(`/api/tickets/${ticketId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: message.trim(),
          is_internal: isInternal,
          idempotency_key: idempotencyKey,
        }),
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.message || 'Erreur lors de l\'envoi du message')
      }

      setMessage('')
      setIsInternal(false)
      setIdempotencyKey(crypto.randomUUID())
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de l\'envoi du message')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Messages */}
      <div className="bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] shadow-sm">
        <div className="p-6 border-b border-[#E2E4E6] dark:border-[#30363D]">
          <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            Conversation
          </h2>
        </div>

        <div className="p-6 space-y-4 max-h-[600px] overflow-y-auto">
          {messagesLoadFailed ? (
            <div className="text-center py-8">
              <p className="text-sm text-[#B42318] mb-2">
                Erreur lors du chargement des messages
              </p>
              <button
                onClick={() => window.location.reload()}
                className="text-sm text-[#7C3AED] hover:underline"
              >
                Réessayer
              </button>
            </div>
          ) : messages.length === 0 ? (
            <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E] text-center py-8">
              Aucun message pour l&apos;instant
            </p>
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className="flex gap-3">
                {/* Avatar */}
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#7C3AED] text-white flex items-center justify-center text-xs font-semibold">
                  {msg.sender_type === 'system' ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="16" x2="12" y2="12" />
                      <line x1="12" y1="8" x2="12.01" y2="8" />
                    </svg>
                  ) : msg.sender && msg.sender.first_name && msg.sender.last_name ? (
                    `${msg.sender.first_name[0]}${msg.sender.last_name[0]}`
                  ) : (
                    '??'
                  )}
                </div>

                {/* Message */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {msg.sender_type === 'system'
                        ? 'Système'
                        : msg.sender
                        ? `${msg.sender.first_name} ${msg.sender.last_name}`
                        : msg.sender_type === 'agent'
                        ? 'Agent'
                        : 'Contact'}
                    </span>
                    <span className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                      {new Date(msg.created_at).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                        timeZone: 'Europe/Paris',
                      })}
                    </span>
                    {msg.is_internal && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FFF3E0] text-[#E65100]">
                        Note interne
                      </span>
                    )}
                  </div>
                  <div
                    className={`text-sm text-[#0D0F14] dark:text-[#E6EDF3] whitespace-pre-wrap ${
                      msg.is_internal ? 'opacity-70 italic' : ''
                    }`}
                  >
                    {msg.message}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Reply Form */}
      <div className="bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
          Répondre
        </h2>

        <div role="status" aria-live="polite" className={error ? "mb-4 p-3 bg-[#FDE8E5] rounded-[14px] text-sm text-[#B42318]" : "sr-only"}>
          {error || ''}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Message */}
          <div>
            <label htmlFor="ticket-message" className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1.5">
              Message *
            </label>
            <textarea
              id="ticket-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              disabled={isLoading}
              className="w-full px-3 py-2.5 bg-[#F5F7F9] dark:bg-white/[0.05] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED] resize-none disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="Votre réponse..."
              required
            />
          </div>

          {/* Internal Note Toggle */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isInternal"
              checked={isInternal}
              onChange={(e) => setIsInternal(e.target.checked)}
              disabled={isLoading}
              className="w-4 h-4 rounded border-[#E2E4E6] dark:border-[#30363D] text-[#7C3AED] focus:ring-[#7C3AED]/20 disabled:opacity-50"
            />
            <label htmlFor="isInternal" className="text-sm text-[#4E525A] dark:text-[#8B949E] cursor-pointer">
              Note interne (invisible au contact)
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 bg-[#7C3AED] text-white rounded-[10px] text-sm font-medium hover:bg-[#6D28D9] transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Envoi...' : 'Envoyer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
