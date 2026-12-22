'use client'

import { useRef, useState, useCallback, useEffect, useId } from 'react'
import { cn } from '@/lib/utils/cn'

interface ModernStepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  currency?: boolean
  showQuickPills?: boolean
  disabled?: boolean
  label?: string
  ariaLabel?: string
  className?: string
}

export function ModernStepper({
  value,
  onChange,
  min = 0,
  max = Infinity,
  step = 1,
  currency = false,
  showQuickPills = true,
  disabled = false,
  label,
  ariaLabel,
  className,
}: ModernStepperProps) {
  const generatedId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const dragStartRef = useRef({ x: 0, value: 0, previousCursor: '' })
  const lastCommittedRef = useRef(value)

  const clamp = useCallback((val: number) => {
    return Math.min(max, Math.max(min, val))
  }, [min, max])

  const dragConfigRef = useRef({ currency, step, onChange, clamp })
  useEffect(() => {
    dragConfigRef.current = { currency, step, onChange, clamp }
  }, [currency, step, onChange, clamp])

  // Sync input when value changes externally (not from our own commit)
  useEffect(() => {
    if (inputRef.current && value !== lastCommittedRef.current) {
      inputRef.current.value = String(value)
      lastCommittedRef.current = value
    }
  }, [value])

  const commitValue = useCallback((newValue: number) => {
    const clamped = clamp(newValue)
    lastCommittedRef.current = clamped
    if (inputRef.current) {
      inputRef.current.value = String(clamped)
    }
    onChange(clamped)
  }, [clamp, onChange])

  const handleIncrement = useCallback(() => {
    commitValue(value + step)
  }, [value, step, commitValue])

  const handleDecrement = useCallback(() => {
    commitValue(value - step)
  }, [value, step, commitValue])

  const handleInputBlur = useCallback(() => {
    if (!inputRef.current) return
    const inputText = inputRef.current.value.trim()
    const parsed = inputText === '' ? min : Number(inputText)
    const finalValue = Number.isFinite(parsed) ? parsed : min
    commitValue(finalValue)
  }, [min, commitValue])

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      e.currentTarget.blur()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const text = e.currentTarget.value.trim()
      const current = text === '' ? min : (Number.isFinite(Number(text)) ? Number(text) : min)
      commitValue(current + step)
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const text = e.currentTarget.value.trim()
      const current = text === '' ? min : (Number.isFinite(Number(text)) ? Number(text) : min)
      commitValue(current - step)
    }
  }, [min, step, commitValue])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    const text = inputRef.current?.value.trim() ?? ''
    const parsed = text === '' ? value : Number(text)
    const inputValue = clamp(Number.isFinite(parsed) ? parsed : value)
    dragStartRef.current = {
      x: e.clientX,
      value: inputValue,
      previousCursor: document.body.style.cursor,
    }
    setIsDragging(true)
    document.body.style.cursor = 'ew-resize'
  }, [value, clamp])

  useEffect(() => {
    if (!isDragging) return

    const handleMouseMove = (e: MouseEvent) => {
      const { x, value: startValue } = dragStartRef.current
      const { currency: dragCurrency, step: dragStep, onChange: updateValue, clamp: clampValue } = dragConfigRef.current
      const deltaX = e.clientX - x
      const sensitivity = dragCurrency ? 10 : dragStep
      const newValue = startValue + Math.round(deltaX / 2) * sensitivity
      const clamped = clampValue(newValue)
      lastCommittedRef.current = clamped
      if (inputRef.current) {
        inputRef.current.value = String(clamped)
      }
      updateValue(clamped)
    }

    const handleMouseUp = () => {
      setIsDragging(false)
      document.body.style.cursor = dragStartRef.current.previousCursor
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
      document.body.style.cursor = dragStartRef.current.previousCursor
    }
  }, [isDragging])

  const addAmount = useCallback((amount: number) => {
    commitValue(value + amount)
  }, [value, commitValue])

  const resetValue = useCallback(() => {
    commitValue(min)
  }, [min, commitValue])

  const inputId = `stepper-${generatedId}`
  const accessibleName = ariaLabel || label

  const quickPillClasses = cn(
    'px-3 py-1.5 min-h-11 min-w-11',
    'flex items-center justify-center',
    'bg-white dark:bg-[#1e2128]',
    'border border-[#E2E4E6] dark:border-[#30363D]',
    'rounded-[10px]',
    'text-xs font-medium',
    'text-[#4E525A] dark:text-[#9ca3af]',
    'transition-colors transition-shadow duration-150',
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
          disabled={disabled || value <= min}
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
          aria-label={accessibleName || 'Valeur'}
          aria-valuenow={value}
          aria-valuemin={min}
          aria-valuemax={max === Infinity ? undefined : max}
          defaultValue={value}
          disabled={disabled}
          onKeyDown={handleKeyDown}
          onBlur={handleInputBlur}
          className={cn(
            'flex-1 h-10 px-2 text-center',
            'bg-transparent',
            'text-[#0D0F14] dark:text-[#E6EDF3]',
            'text-sm font-semibold tabular-nums',
            'border-none outline-none',
            '[appearance:textfield]',
            '[&::-webkit-outer-spin-button]:appearance-none',
            '[&::-webkit-inner-spin-button]:appearance-none',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
          min={min}
          max={max === Infinity ? undefined : max}
          step={step}
        />

        {currency && (
          <span
            onMouseDown={handleMouseDown}
            className={cn(
              'px-3 py-1.5 mr-1',
              'bg-[#F3F4F6] dark:bg-[rgba(255,255,255,0.04)]',
              'rounded-[10px]',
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
          disabled={disabled || value >= max}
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

      {currency && showQuickPills && (
        <div className="flex gap-2 flex-wrap">
          <button type="button" onClick={() => addAmount(100)} disabled={disabled} className={quickPillClasses}>
            +100 EUR
          </button>
          <button type="button" onClick={() => addAmount(500)} disabled={disabled} className={quickPillClasses}>
            +500 EUR
          </button>
          <button type="button" onClick={() => addAmount(1000)} disabled={disabled} className={quickPillClasses}>
            +1 000 EUR
          </button>
          <button
            type="button"
            onClick={resetValue}
            disabled={disabled}
            className={cn(
              'px-3 py-1.5 min-h-11 min-w-11 ml-auto',
              'flex items-center justify-center',
              'bg-transparent',
              'border border-transparent',
              'rounded-[10px]',
              'text-xs font-medium',
              'text-[#4E525A] dark:text-[#9ca3af]',
              'transition-colors transition-shadow duration-150',
              'hover:text-[#B42318]',
              'active:scale-[0.96] motion-reduce:transform-none',
              'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:text-[#4E525A]'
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
