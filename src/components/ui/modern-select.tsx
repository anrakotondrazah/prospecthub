'use client'

import { useState, useRef, useEffect, useCallback, useId } from 'react'
import { cn } from '@/lib/utils/cn'

interface ModernSelectOption {
  value: string
  label: string
}

interface ModernSelectProps {
  value: string
  onChange: (value: string) => void
  options: ModernSelectOption[]
  placeholder?: string
  label?: string
  ariaLabel?: string
  disabled?: boolean
  className?: string
  error?: string
}

export function ModernSelect({
  value,
  onChange,
  options,
  placeholder = 'Sélectionner...',
  label,
  ariaLabel,
  disabled = false,
  className,
  error,
}: ModernSelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const [disabledSnapshot, setDisabledSnapshot] = useState(disabled)
  const containerRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const generatedId = useId()
  const listboxId = `listbox-${generatedId}`
  const triggerId = `trigger-${generatedId}`
  const labelId = label ? `${listboxId}-label` : undefined
  const errorId = error ? `${listboxId}-error` : undefined
  const accessibleName = ariaLabel || label || placeholder
  const activeHighlightedIndex = highlightedIndex < options.length ? highlightedIndex : -1

  if (disabledSnapshot !== disabled) {
    setDisabledSnapshot(disabled)
    if (disabled) {
      setIsOpen(false)
      setHighlightedIndex(-1)
    }
  }

  const selectedOption = options.find((opt) => opt.value === value)
  const getOptionId = (index: number) => `${listboxId}-option-${index}`

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
      setIsOpen(false)
      setHighlightedIndex(-1)
    }
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, handleClickOutside])

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return

    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (isOpen && options[highlightedIndex]) {
          onChange(options[highlightedIndex].value)
          setIsOpen(false)
          setHighlightedIndex(-1)
        } else if (!isOpen) {
          setIsOpen(true)
        }
        break
      case 'Escape':
        if (isOpen) {
          event.stopPropagation()
          setIsOpen(false)
          setHighlightedIndex(-1)
        }
        break
      case 'ArrowDown':
        event.preventDefault()
        if (!isOpen) {
          setIsOpen(true)
        } else if (options.length > 0) {
          setHighlightedIndex((prev) => {
            const currentIndex = prev >= 0 && prev < options.length ? prev : -1
            return currentIndex < options.length - 1 ? currentIndex + 1 : 0
          })
        }
        break
      case 'ArrowUp':
        event.preventDefault()
        if (!isOpen) {
          setIsOpen(true)
        } else if (options.length > 0) {
          setHighlightedIndex((prev) => {
            const currentIndex = prev >= 0 && prev < options.length ? prev : -1
            return currentIndex > 0 ? currentIndex - 1 : options.length - 1
          })
        }
        break
      case 'Tab':
        setIsOpen(false)
        setHighlightedIndex(-1)
        break
    }
  }

  const handleOptionClick = (optionValue: string) => {
    if (disabled) return
    onChange(optionValue)
    setIsOpen(false)
    setHighlightedIndex(-1)
  }

  useEffect(() => {
    if (isOpen && activeHighlightedIndex >= 0 && listRef.current) {
      const option = listRef.current.children.item(activeHighlightedIndex)
      if (option instanceof HTMLElement) {
        option.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [activeHighlightedIndex, isOpen])

  const handleTriggerClick = () => {
    if (!disabled) {
      setIsOpen((prev) => !prev)
    }
  }

  return (
    <div ref={containerRef} className={cn('relative w-full', className)}>
      {/* Label */}
      {label && (
        <label id={labelId} htmlFor={triggerId} className="block mb-1.5 text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
          {label}
        </label>
      )}
      {/* Trigger */}
      <button
        id={triggerId}
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-activedescendant={isOpen && activeHighlightedIndex >= 0 ? getOptionId(activeHighlightedIndex) : undefined}
        aria-label={!label ? accessibleName : undefined}
        aria-labelledby={labelId}
        aria-describedby={errorId}
        aria-disabled={disabled}
        disabled={disabled}
        onClick={handleTriggerClick}
        onKeyDown={handleKeyDown}
        className={cn(
          'relative w-full h-11 px-4 pr-10 rounded-[10px] border',
          'bg-white dark:bg-[#0D1117] text-left',
          'text-sm font-medium cursor-pointer',
          'transition-colors transition-shadow duration-150',
          'focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:ring-offset-2',
          'border-[#E2E4E6] dark:border-[#30363D]',
          'hover:border-[#7C3AED]/50',
          disabled && 'opacity-50 cursor-not-allowed',
          error && 'border-[#B42318] focus:ring-[#B42318]',
          isOpen && 'ring-2 ring-[#7C3AED] ring-offset-2'
        )}
      >
        <span
          className={cn(
            'block truncate',
            selectedOption
              ? 'text-[#0D0F14] dark:text-[#E6EDF3]'
              : 'text-[#9BA0A6] dark:text-[#8B949E]'
          )}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        {/* Chevron */}
        <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">
          <svg
            className={cn(
              'w-5 h-5 text-[#4E525A] dark:text-[#8B949E] transition-transform duration-150 motion-reduce:transition-none',
              isOpen && 'rotate-180'
            )}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-label={placeholder}
          className={cn(
            'absolute z-50 w-full mt-1 py-1',
            'bg-white dark:bg-[#161B22]',
            'border border-[#E2E4E6] dark:border-[#30363D]',
            'rounded-[10px] shadow-lg',
            'max-h-60 overflow-auto',
            'animate-in fade-in-0 zoom-in-95 duration-150 motion-reduce:animate-none'
          )}
        >
          {options.length === 0 ? (
            <li className="px-4 py-2 text-sm text-[#9BA0A6] dark:text-[#8B949E]">
              Aucune option
            </li>
          ) : (
            options.map((option, index) => {
              const isSelected = option.value === value
              const isHighlighted = index === activeHighlightedIndex

              return (
                <li
                  key={option.value}
                  id={getOptionId(index)}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleOptionClick(option.value)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  className={cn(
                    'px-4 py-3 min-h-11 text-sm cursor-pointer transition-colors duration-100',
                    'text-[#0D0F14] dark:text-[#E6EDF3]',
                    isSelected && 'bg-[#7C3AED]/10 text-[#7C3AED] dark:text-[#A78BFA] font-medium',
                    !isSelected && isHighlighted && 'bg-[#F3F4F6] dark:bg-[#21262D]',
                    !isSelected && !isHighlighted && 'hover:bg-[#F3F4F6] dark:hover:bg-[#21262D]'
                  )}
                >
                  <span className="flex items-center gap-2">
                    {isSelected && (
                      <svg
                        className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                    {!isSelected && <span className="w-4" />}
                    {option.label}
                  </span>
                </li>
              )
            })
          )}
        </ul>
      )}

      {/* Error Message */}
      {error && <p id={`${listboxId}-error`} className="mt-1.5 text-sm text-[#B42318]" role="alert">{error}</p>}
    </div>
  )
}

export default ModernSelect
