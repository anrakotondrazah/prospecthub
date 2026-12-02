'use client'

import { useState } from 'react'

type CopyState = 'idle' | 'copied' | 'error'

interface CopyButtonProps {
  text: string
  className?: string
}

export function CopyButton({ text, className = '' }: CopyButtonProps) {
  const [state, setState] = useState<CopyState>('idle')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
      setTimeout(() => setState('idle'), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
      setState('error')
      setTimeout(() => setState('idle'), 3000)
    }
  }

  const getButtonText = () => {
    switch (state) {
      case 'copied':
        return 'Copie !'
      case 'error':
        return 'Erreur - Reessayer'
      default:
        return 'Copier le lien'
    }
  }

  const getButtonClass = () => {
    if (className) return className
    const base = 'w-full mt-3 px-4 py-2.5 text-white rounded-[10px] text-sm font-medium transition-colors'
    if (state === 'error') {
      return `${base} bg-[#B42318] hover:bg-[#912018]`
    }
    return `${base} bg-[#7C3AED] hover:bg-[#6D28D9]`
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={getButtonClass()}
      aria-live="polite"
    >
      {getButtonText()}
    </button>
  )
}
