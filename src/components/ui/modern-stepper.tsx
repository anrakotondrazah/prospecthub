'use client'

import { useRef, useState, useCallback, useEffect } from 'react'
import { cn } from '@/lib/utils/cn'

interface ModernStepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  currency?: boolean
  label?: string
  className?: string
}

export function ModernStepper({
  value,
  onChange,
  min = 0,
  max = Infinity,
  step = 1,
  currency = false,
  label,
  className,
}: ModernStepperProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const scrubRef = useRef<HTMLSpanElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [startValue, setStartValue] = useState(0)

  const clamp = useCallback((val: number) => {
    return Math.min(max, Math.max(min, val))
  }, [min, max])

  const handleIncrement = useCallback(() => {
    onChange(clamp(value + step))
  }, [value, step, onChange, clamp])

  const handleDecrement = useCallback(() => {
    onChange(clamp(value - step))
  }, [value, step, onChange, clamp])

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseFloat(e.target.value) || 0
    onChange(clamp(newValue))
  }, [onChange, clamp])

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      handleIncrement()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      handleDecrement()
    }
  }, [handleIncrement, handleDecrement])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true)
    setStartX(e.clientX)
    setStartValue(value)
    document.body.style.cursor = 'ew-resize'
  }, [value])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return
      const deltaX = e.clientX - startX
      const sensitivity = currency ? 10 : step
      const newValue = startValue + Math.round(deltaX / 2) * sensitivity
      onChange(clamp(newValue))
    }

    const handleMouseUp = () => {
      if (!isDragging) return
      setIsDragging(false)
      document.body.style.cursor = ''
    }

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, startX, startValue, currency, step, onChange, clamp])

  const addAmount = useCallback((amount: number) => {
    onChange(clamp(value + amount))
  }, [value, onChange, clamp])

  const resetValue = useCallback(() => {
    onChange(min)
  }, [onChange, min])

  const inputId = `stepper-${label?.replace(/\s+/g, '-').toLowerCase() || 'value'}`

  const quickPillClasses = cn(
    'px-3 py-1.5',
    'bg-white dark:bg-[#1e2128]',
    'border border-[#E2E4E6] dark:border-[#30363D]',
    'rounded-[6px]',
    'text-xs font-medium',
    'text-[#4E525A] dark:text-[#9ca3af]',
    'transition-all duration-150',
    'hover:bg-[#F3F4F6] dark:hover:bg-[#282c36]',
    'hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]',
    'hover:border-[#4E525A] dark:hover:border-[#4b5563]',
    'active:scale-[0.96] motion-reduce:transform-none'
  )

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
          {label}
        </label>
      )}

      <div
        className={cn(
          'relative flex items-center',
          'bg-white dark:bg-[#1e2128]',
          'border border-[#E2E4E6] dark:border-[#30363D]',
          'rounded-[10px]',
          'transition-colors transition-shadow duration-200',
          'focus-within:border-[#7C3AED] focus-within:ring-2 focus-within:ring-[#7C3AED]/20'
        )}
      >
        <button
          type="button"
          onClick={handleDecrement}
          disabled={value <= min}
          aria-label="Diminuer"
          className={cn(
            'w-11 h-11 flex items-center justify-center',
            'rounded-l-[10px]',
            'bg-transparent hover:bg-[#F3F4F6] dark:hover:bg-[#282c36]',
            'text-[#0D0F14] dark:text-[#E6EDF3]',
            'transition-all duration-150',
            'active:scale-[0.92] motion-reduce:transform-none',
            'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent'
          )}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>

        <input
          ref={inputRef}
          id={inputId}
          type="number"
          role="spinbutton"
          aria-valuenow={value}
          aria-valuemin={min}
          aria-valuemax={max === Infinity ? undefined : max}
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className={cn(
            'flex-1 h-10 px-2 text-center',
            'bg-transparent',
            'text-[#0D0F14] dark:text-[#E6EDF3]',
            'text-sm font-semibold tabular-nums',
            'border-none outline-none',
            '[appearance:textfield]',
            '[&::-webkit-outer-spin-button]:appearance-none',
            '[&::-webkit-inner-spin-button]:appearance-none'
          )}
          min={min}
          max={max === Infinity ? undefined : max}
          step={step}
        />

        {currency && (
          <span
            ref={scrubRef}
            onMouseDown={handleMouseDown}
            className={cn(
              'px-3 py-1.5 mr-1',
              'bg-[#F3F4F6] dark:bg-[rgba(255,255,255,0.04)]',
              'rounded-[6px]',
              'text-[#4E525A] dark:text-[#9ca3af]',
              'text-sm font-semibold',
              'cursor-ew-resize select-none',
              'transition-all duration-150',
              'hover:bg-[#7C3AED]/10 hover:text-[#7C3AED]',
              isDragging && 'bg-[#7C3AED]/15 text-[#7C3AED]'
            )}
            title="Glisser horizontalement pour ajuster"
          >
            EUR
          </span>
        )}

        <button
          type="button"
          onClick={handleIncrement}
          disabled={value >= max}
          aria-label="Augmenter"
          className={cn(
            'w-11 h-11 flex items-center justify-center',
            'rounded-r-[10px]',
            'bg-transparent hover:bg-[#F3F4F6] dark:hover:bg-[#282c36]',
            'text-[#0D0F14] dark:text-[#E6EDF3]',
            'transition-all duration-150',
            'active:scale-[0.92] motion-reduce:transform-none',
            'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent'
          )}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>

      {currency && (
        <div className="flex gap-2 flex-wrap">
          <button type="button" onClick={() => addAmount(100)} className={quickPillClasses}>
            +100 EUR
          </button>
          <button type="button" onClick={() => addAmount(500)} className={quickPillClasses}>
            +500 EUR
          </button>
          <button type="button" onClick={() => addAmount(1000)} className={quickPillClasses}>
            +1 000 EUR
          </button>
          <button
            type="button"
            onClick={resetValue}
            className={cn(
              'px-3 py-1.5 ml-auto',
              'bg-transparent',
              'border border-transparent',
              'rounded-[6px]',
              'text-xs font-medium',
              'text-[#4E525A] dark:text-[#9ca3af]',
              'transition-all duration-150',
              'hover:text-[#B42318]',
              'active:scale-[0.96] motion-reduce:transform-none'
            )}
          >
            Effacer
          </button>
        </div>
      )}
    </div>
  )
}

export default ModernStepper
