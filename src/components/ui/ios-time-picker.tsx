'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Clock } from 'lucide-react'

interface IOSTimePickerProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
  className?: string
  id?: string
  label?: string
  placeholder?: string
}

export function IOSTimePicker({
  value,
  onChange,
  disabled = false,
  className = '',
  id,
  label,
  placeholder = 'HH:MM',
}: IOSTimePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [hours, setHours] = useState(() => {
    if (value) {
      const [h] = value.split(':')
      return h?.padStart(2, '0') || '09'
    }
    return '09'
  })
  const [minutes, setMinutes] = useState(() => {
    if (value) {
      const parts = value.split(':')
      return parts[1]?.padStart(2, '0') || '00'
    }
    return '00'
  })
  const containerRef = useRef<HTMLDivElement>(null)

  const syncFromValue = useCallback(() => {
    if (value) {
      const [h, m] = value.split(':')
      if (h) setHours(h.padStart(2, '0'))
      if (m) setMinutes(m.padStart(2, '0'))
    }
  }, [value])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleConfirm = useCallback(() => {
    onChange(`${hours}:${minutes}`)
    setIsOpen(false)
  }, [hours, minutes, onChange])

  const hoursList = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'))
  const minutesList = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'))

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          {label}
        </label>
      )}
      <button
        id={id}
        type="button"
        onClick={() => {
          if (disabled) return
          if (!isOpen) syncFromValue()
          setIsOpen(!isOpen)
        }}
        disabled={disabled}
        className={`
          w-full flex items-center gap-3 px-4 py-2.5
          bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm
          border border-black/[0.08] dark:border-[#30363D]
          rounded-[10px] text-sm text-left
          transition-all duration-200
          hover:border-black/[0.12] dark:hover:border-[#484F58]
          focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/10
          disabled:opacity-50 disabled:cursor-not-allowed
        `}
      >
        <Clock className="w-4 h-4 text-[#9BA0A6] dark:text-[#8B949E]" />
        <span className={value ? 'text-[#0D0F14] dark:text-[#E6EDF3]' : 'text-[#9BA0A6] dark:text-[#8B949E]'}>
          {value || placeholder}
        </span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 z-50 bg-white/95 dark:bg-[#161B22]/95 backdrop-blur-xl rounded-[14px] border border-black/[0.08] dark:border-[#30363D] shadow-lg overflow-hidden min-w-[200px]">
          <div className="p-3 border-b border-black/[0.06] dark:border-[#30363D]">
            <span className="text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wide">
              Selectionner l&apos;heure
            </span>
          </div>

          <div className="flex">
            <TimeColumn
              values={hoursList}
              selected={hours}
              onSelect={setHours}
              label="Heures"
            />
            <div className="w-px bg-black/[0.06] dark:bg-[#30363D]" />
            <TimeColumn
              values={minutesList}
              selected={minutes}
              onSelect={setMinutes}
              label="Minutes"
            />
          </div>

          <div className="p-3 border-t border-black/[0.06] dark:border-[#30363D] flex gap-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex-1 px-3 py-2 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] hover:bg-black/[0.03] dark:hover:bg-white/[0.03] rounded-[10px] transition-colors"
            >
              Annuler
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="flex-1 px-3 py-2 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
            >
              Confirmer
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

interface TimeColumnProps {
  values: string[]
  selected: string
  onSelect: (value: string) => void
  label: string
}

function TimeColumn({ values, selected, onSelect, label }: TimeColumnProps) {
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (listRef.current) {
      const selectedIndex = values.indexOf(selected)
      if (selectedIndex >= 0) {
        const itemHeight = 36
        listRef.current.scrollTop = selectedIndex * itemHeight - 72
      }
    }
  }, [selected, values])

  return (
    <div className="flex-1">
      <div className="text-center py-1.5 text-[10px] font-medium text-[#9BA0A6] dark:text-[#8B949E] uppercase tracking-wider">
        {label}
      </div>
      <div
        ref={listRef}
        className="h-[180px] overflow-y-auto scrollbar-thin scrollbar-thumb-black/10 dark:scrollbar-thumb-white/10"
      >
        <div className="py-[72px]">
          {values.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => onSelect(val)}
              className={`
                w-full h-9 flex items-center justify-center text-sm font-medium transition-all
                ${selected === val
                  ? 'text-[#7C3AED] bg-[#7C3AED]/10'
                  : 'text-[#0D0F14] dark:text-[#E6EDF3] hover:bg-black/[0.03] dark:hover:bg-white/[0.03]'
                }
              `}
            >
              {val}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
