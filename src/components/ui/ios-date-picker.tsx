'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  startOfWeek,
  endOfWeek,
  isToday,
  parseISO,
  isValid,
} from 'date-fns'
import { fr } from 'date-fns/locale'

interface IOSDatePickerProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
  className?: string
  id?: string
  label?: string
  placeholder?: string
  minDate?: Date
  maxDate?: Date
}

function safeParse(dateStr: string): Date | null {
  try {
    const parsed = parseISO(dateStr)
    return isValid(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function IOSDatePicker({
  value,
  onChange,
  disabled = false,
  className = '',
  id,
  label,
  placeholder = 'Selectionner une date',
  minDate,
  maxDate,
}: IOSDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(() => {
    const parsed = value ? safeParse(value) : null
    return parsed || new Date()
  })
  const containerRef = useRef<HTMLDivElement>(null)

  const selectedDate = value ? safeParse(value) : null

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleDateSelect = useCallback((date: Date) => {
    onChange(format(date, 'yyyy-MM-dd'))
    setIsOpen(false)
  }, [onChange])

  const days = getDaysInMonth(currentMonth)
  const weekDays = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']

  const isDateDisabled = (date: Date) => {
    if (minDate && date < minDate) return true
    if (maxDate && date > maxDate) return true
    return false
  }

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
        onClick={() => !disabled && setIsOpen(!isOpen)}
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
        <CalendarIcon className="w-4 h-4 text-[#9BA0A6] dark:text-[#8B949E]" />
        <span className={value ? 'text-[#0D0F14] dark:text-[#E6EDF3]' : 'text-[#9BA0A6] dark:text-[#8B949E]'}>
          {selectedDate ? format(selectedDate, 'd MMMM yyyy', { locale: fr }) : placeholder}
        </span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 z-50 bg-white/95 dark:bg-[#161B22]/95 backdrop-blur-xl rounded-[14px] border border-black/[0.08] dark:border-[#30363D] shadow-lg overflow-hidden w-[300px]">
          <div className="flex items-center justify-between p-3 border-b border-black/[0.06] dark:border-[#30363D]">
            <button
              type="button"
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              className="w-8 h-8 flex items-center justify-center rounded-[10px] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
            </button>
            <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] capitalize">
              {format(currentMonth, 'MMMM yyyy', { locale: fr })}
            </span>
            <button
              type="button"
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="w-8 h-8 flex items-center justify-center rounded-[10px] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
            </button>
          </div>

          <div className="p-3">
            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="h-8 flex items-center justify-center text-[10px] font-medium text-[#9BA0A6] dark:text-[#8B949E] uppercase"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {days.map((date, index) => {
                const isCurrentMonth = isSameMonth(date, currentMonth)
                const isSelected = selectedDate && isSameDay(date, selectedDate)
                const isTodayDate = isToday(date)
                const isDisabled = isDateDisabled(date)

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => !isDisabled && handleDateSelect(date)}
                    disabled={isDisabled}
                    className={`
                      h-9 w-9 flex items-center justify-center text-sm rounded-full transition-all
                      ${!isCurrentMonth ? 'text-[#C4C8CC] dark:text-[#484F58]' : ''}
                      ${isSelected
                        ? 'bg-[#7C3AED] text-white font-medium'
                        : isTodayDate && isCurrentMonth
                          ? 'bg-[#7C3AED]/10 text-[#7C3AED] font-medium'
                          : isCurrentMonth
                            ? 'text-[#0D0F14] dark:text-[#E6EDF3] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                            : ''
                      }
                      ${isDisabled ? 'opacity-30 cursor-not-allowed' : ''}
                    `}
                  >
                    {format(date, 'd')}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="p-3 border-t border-black/[0.06] dark:border-[#30363D] flex gap-2">
            <button
              type="button"
              onClick={() => {
                onChange('')
                setIsOpen(false)
              }}
              className="flex-1 px-3 py-2 text-sm font-medium text-[#B42318] hover:bg-[#B42318]/5 rounded-[10px] transition-colors"
            >
              Effacer
            </button>
            <button
              type="button"
              onClick={() => {
                const today = new Date()
                if (!isDateDisabled(today)) {
                  handleDateSelect(today)
                }
              }}
              disabled={isDateDisabled(new Date())}
              className="flex-1 px-3 py-2 text-sm font-medium text-[#7C3AED] hover:bg-[#7C3AED]/5 rounded-[10px] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Aujourd&apos;hui
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex-1 px-3 py-2 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] hover:bg-black/[0.03] dark:hover:bg-white/[0.03] rounded-[10px] transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function getDaysInMonth(date: Date): Date[] {
  const start = startOfWeek(startOfMonth(date), { weekStartsOn: 1 })
  const end = endOfWeek(endOfMonth(date), { weekStartsOn: 1 })
  return eachDayOfInterval({ start, end })
}
