'use client'

import { useState } from 'react'

interface CopyButtonProps {
  text: string
  className?: string
}

export function CopyButton({ text, className = '' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={className || 'w-full mt-3 px-4 py-2.5 bg-[#7C3AED] text-white rounded-[10px] text-sm font-medium hover:bg-[#6D28D9] transition-colors'}
    >
      {copied ? 'Copie !' : 'Copier le lien'}
    </button>
  )
}
