'use client'

import { useState, useRef, useCallback } from 'react'
import { TokenPicker } from '@/components/templates/TokenPicker'
import type { Token } from '@/lib/utils/tokens'
import { Mail, Type, FileText, Braces } from 'lucide-react'

interface CampaignEditorProps {
  subject: string
  body: string
  onSubjectChange: (value: string) => void
  onBodyChange: (value: string) => void
  disabled?: boolean
}

export function CampaignEditor({
  subject,
  body,
  onSubjectChange,
  onBodyChange,
  disabled = false,
}: CampaignEditorProps) {
  const [isTokenPickerOpen, setIsTokenPickerOpen] = useState(false)
  const [tokenPickerPosition, setTokenPickerPosition] = useState({ top: 0, left: 0 })
  const [activeField, setActiveField] = useState<'subject' | 'body'>('body')

  const subjectRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLTextAreaElement>(null)

  // Handle token insertion
  const handleTokenSelect = useCallback(
    (token: Token) => {
      const tokenText = `{${token.name}}`

      if (activeField === 'subject' && subjectRef.current) {
        const input = subjectRef.current
        const start = input.selectionStart || 0
        const end = input.selectionEnd || 0
        const newValue = subject.slice(0, start) + tokenText + subject.slice(end)
        onSubjectChange(newValue)

        // Restore cursor position after React re-render
        setTimeout(() => {
          input.focus()
          const newPos = start + tokenText.length
          input.setSelectionRange(newPos, newPos)
        }, 0)
      } else if (activeField === 'body' && bodyRef.current) {
        const textarea = bodyRef.current
        const start = textarea.selectionStart || 0
        const end = textarea.selectionEnd || 0
        const newValue = body.slice(0, start) + tokenText + body.slice(end)
        onBodyChange(newValue)

        // Restore cursor position after React re-render
        setTimeout(() => {
          textarea.focus()
          const newPos = start + tokenText.length
          textarea.setSelectionRange(newPos, newPos)
        }, 0)
      }
    },
    [activeField, subject, body, onSubjectChange, onBodyChange]
  )

  // Open token picker
  const openTokenPicker = useCallback(
    (field: 'subject' | 'body', element: HTMLInputElement | HTMLTextAreaElement) => {
      if (disabled) return

      setActiveField(field)
      const rect = element.getBoundingClientRect()
      setTokenPickerPosition({
        top: rect.bottom + window.scrollY + 8,
        left: rect.left + window.scrollX,
      })
      setIsTokenPickerOpen(true)
    },
    [disabled]
  )

  // Handle keyboard shortcut for token picker
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, field: 'subject' | 'body') => {
      if (disabled) return

      // Open token picker on '{' key
      if (e.key === '{') {
        const target = e.target as HTMLInputElement | HTMLTextAreaElement
        openTokenPicker(field, target)
      }
    },
    [disabled, openTokenPicker]
  )

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Editeur de contenu
        </h3>
        <button
          onClick={() => {
            if (bodyRef.current) {
              openTokenPicker('body', bodyRef.current)
            }
          }}
          disabled={disabled}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] text-sm font-medium hover:bg-[#E5E7EB] dark:hover:bg-[#30363D] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Braces className="w-4 h-4" />
          Inserer un token
        </button>
      </div>

      {/* Subject */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          <Mail className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
          Objet de l&apos;email
        </label>
        <div className="relative">
          <input
            ref={subjectRef}
            type="text"
            value={subject}
            onChange={(e) => onSubjectChange(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, 'subject')}
            onFocus={() => setActiveField('subject')}
            placeholder="Ex: Bonjour {prenom}, decouvrez notre offre..."
            disabled={disabled}
            className="w-full px-4 py-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] disabled:opacity-50 disabled:cursor-not-allowed"
          />
          {!disabled && (
            <button
              onClick={() => {
                if (subjectRef.current) {
                  subjectRef.current.focus()
                  openTokenPicker('subject', subjectRef.current)
                }
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors"
              aria-label="Inserer un token dans l&apos;objet"
            >
              <Braces className="w-4 h-4 text-[#9BA0A6]" />
            </button>
          )}
        </div>
        <p className="mt-1.5 text-xs text-[#4E525A] dark:text-[#8B949E]">
          Utilisez des tokens comme {'{'}prenom{'}'} pour personnaliser l&apos;objet
        </p>
      </div>

      {/* Body */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          <Type className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
          Contenu du message
        </label>
        <div className="relative">
          <textarea
            ref={bodyRef}
            value={body}
            onChange={(e) => onBodyChange(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, 'body')}
            onFocus={() => setActiveField('body')}
            placeholder="Redigez votre message ici... Utilisez { pour inserer des tokens de personnalisation."
            rows={12}
            disabled={disabled}
            className="w-full px-4 py-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] resize-none disabled:opacity-50 disabled:cursor-not-allowed"
          />
          {!disabled && (
            <button
              onClick={() => {
                if (bodyRef.current) {
                  bodyRef.current.focus()
                  openTokenPicker('body', bodyRef.current)
                }
              }}
              className="absolute right-3 top-3 p-1.5 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors"
              aria-label="Inserer un token dans le contenu"
            >
              <Braces className="w-4 h-4 text-[#9BA0A6]" />
            </button>
          )}
        </div>
        <p className="mt-1.5 text-xs text-[#4E525A] dark:text-[#8B949E]">
          Tapez {'{'} pour ouvrir le selecteur de tokens. Le contenu accepte du HTML basique.
        </p>
      </div>

      {/* Character count */}
      <div className="flex items-center justify-between text-xs text-[#9BA0A6] dark:text-[#8B949E]">
        <span>Objet: {subject.length} caracteres</span>
        <span>Contenu: {body.length} caracteres</span>
      </div>

      {/* Token Picker */}
      <TokenPicker
        isOpen={isTokenPickerOpen}
        onClose={() => setIsTokenPickerOpen(false)}
        onSelect={handleTokenSelect}
        position={tokenPickerPosition}
      />
    </div>
  )
}
