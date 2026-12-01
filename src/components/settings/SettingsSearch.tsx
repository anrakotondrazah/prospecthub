'use client'

import { useRef, useEffect, useCallback } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface SettingsSearchProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

/**
 * Search input pour les parametres
 * Keyboard shortcut: Ctrl+K (dans Settings seulement)
 */
export function SettingsSearch({
  value,
  onChange,
  placeholder = 'Rechercher dans les parametres...',
}: SettingsSearchProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  // Keyboard shortcut handler
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    // Ctrl+K or Cmd+K to focus search
    if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
      event.preventDefault()
      inputRef.current?.focus()
    }

    // Escape to clear and blur
    if (event.key === 'Escape' && document.activeElement === inputRef.current) {
      if (value) {
        onChange('')
      } else {
        inputRef.current?.blur()
      }
    }
  }, [value, onChange])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const handleClear = () => {
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <div className="relative">
      {/* Search icon */}
      <Search
        className={cn(
          'absolute left-3 top-1/2 -translate-y-1/2',
          'w-4 h-4 pointer-events-none',
          'text-[#9BA0A6] dark:text-[#6E7681]'
        )}
        aria-hidden="true"
      />

      {/* Input */}
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'w-full h-10 pl-9 pr-16 rounded-[10px]',
          'text-sm text-[#0D0F14] dark:text-[#E6EDF3]',
          'placeholder:text-[#9BA0A6] dark:placeholder:text-[#6E7681]',
          'bg-[#F5F6F8] dark:bg-[#21262D]',
          'border border-transparent',
          'focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#58A6FF]',
          'focus:bg-white dark:focus:bg-[#161B22]',
          'transition-all duration-200'
        )}
        aria-label="Rechercher dans les parametres"
      />

      {/* Right side: Clear button or shortcut hint */}
      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
        {value ? (
          <button
            type="button"
            onClick={handleClear}
            className={cn(
              'p-1 rounded-[10px]',
              'text-[#9BA0A6] dark:text-[#6E7681]',
              'hover:text-[#4E525A] dark:hover:text-[#8B949E]',
              'hover:bg-[#E2E4E6] dark:hover:bg-[#30363D]',
              'transition-colors'
            )}
            aria-label="Effacer la recherche"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <kbd
            className={cn(
              'hidden sm:inline-flex items-center gap-0.5',
              'px-1.5 py-0.5 rounded text-[10px] font-medium',
              'bg-white dark:bg-[#30363D]',
              'text-[#9BA0A6] dark:text-[#6E7681]',
              'border border-[#E2E4E6] dark:border-[#484F58]'
            )}
            aria-hidden="true"
          >
            <span className="text-[9px]">Ctrl</span>
            <span>K</span>
          </kbd>
        )}
      </div>
    </div>
  )
}
