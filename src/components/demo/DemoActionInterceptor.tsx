'use client'

import { useCallback, useRef, useEffect } from 'react'
import { useDemo } from './DemoProvider'

interface DemoActionInterceptorProps {
  children: React.ReactNode
}

const ACTION_SELECTORS = [
  'button[type="submit"]',
  'button:not([data-demo-nav])',
  'a[href*="/new"]',
  'a[href*="/create"]',
  'a[href*="/edit"]',
  '[role="menuitem"]',
  '[data-action]',
]

const ALLOWED_PATTERNS = [
  /^\/demo\//,
  /^#/,
  /^javascript:/,
]

export function DemoActionInterceptor({ children }: DemoActionInterceptorProps) {
  const { triggerAction } = useDemo()
  const containerRef = useRef<HTMLDivElement>(null)

  const handleClick = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement
    const actionElement = target.closest(ACTION_SELECTORS.join(', '))

    if (!actionElement) return

    // Allow navigation links within demo
    if (actionElement.tagName === 'A') {
      const href = actionElement.getAttribute('href')
      if (href && ALLOWED_PATTERNS.some(p => p.test(href))) {
        return
      }
    }

    // Allow elements marked as demo-safe
    if (actionElement.hasAttribute('data-demo-safe')) return
    if (actionElement.hasAttribute('data-demo-nav')) return

    // Check if it's a navigation button (tab, filter, etc.)
    const role = actionElement.getAttribute('role')
    if (role === 'tab' || role === 'switch') return

    // Check for aria-pressed (toggle buttons like filters)
    if (actionElement.hasAttribute('aria-pressed')) return

    // Check if inside a nav element
    if (actionElement.closest('nav')) return

    // Block the action and show popup
    e.preventDefault()
    e.stopPropagation()

    triggerAction('create_account')
  }, [triggerAction])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.addEventListener('click', handleClick, true)
    return () => container.removeEventListener('click', handleClick, true)
  }, [handleClick])

  return (
    <div ref={containerRef} className="contents">
      {children}
    </div>
  )
}
