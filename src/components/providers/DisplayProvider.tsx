'use client'

import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react'

// Types
export type TextSize = 'small' | 'medium' | 'large'
export type FontFamily = 'inter' | 'geist' | 'roboto' | 'open-sans' | 'lato' | 'poppins' | 'montserrat' | 'source-sans-pro'

interface DisplayContextType {
  textSize: TextSize
  setTextSize: (size: TextSize) => void
  fontFamily: FontFamily
  setFontFamily: (font: FontFamily) => void
  textScale: number
  fontClassName: string
}

// Scale values for text sizes
const TEXT_SCALES: Record<TextSize, number> = {
  small: 0.875,
  medium: 1.0,
  large: 1.125,
}

// Font family class names and CSS values
export const FONT_OPTIONS: { value: FontFamily; label: string; className: string; preview: string }[] = [
  { value: 'inter', label: 'Inter', className: 'font-inter', preview: 'The quick brown fox' },
  { value: 'geist', label: 'Geist', className: 'font-geist', preview: 'The quick brown fox' },
  { value: 'roboto', label: 'Roboto', className: 'font-roboto', preview: 'The quick brown fox' },
  { value: 'open-sans', label: 'Open Sans', className: 'font-open-sans', preview: 'The quick brown fox' },
  { value: 'lato', label: 'Lato', className: 'font-lato', preview: 'The quick brown fox' },
  { value: 'poppins', label: 'Poppins', className: 'font-poppins', preview: 'The quick brown fox' },
  { value: 'montserrat', label: 'Montserrat', className: 'font-montserrat', preview: 'The quick brown fox' },
  { value: 'source-sans-pro', label: 'Source Sans Pro', className: 'font-source-sans-pro', preview: 'The quick brown fox' },
]

const DisplayContext = createContext<DisplayContextType | undefined>(undefined)

const STORAGE_KEY_SIZE = 'prospecthub_text_size'
const STORAGE_KEY_FONT = 'prospecthub_font_family'

export function DisplayProvider({ children }: { children: React.ReactNode }) {
  const [textSize, setTextSizeState] = useState<TextSize>('medium')
  const [fontFamily, setFontFamilyState] = useState<FontFamily>('inter')
  const [mounted, setMounted] = useState(false)

  // Load settings from localStorage after mount
  useEffect(() => {
    const storedSize = localStorage.getItem(STORAGE_KEY_SIZE) as TextSize | null
    const storedFont = localStorage.getItem(STORAGE_KEY_FONT) as FontFamily | null

    if (storedSize && TEXT_SCALES[storedSize] !== undefined) {
      setTextSizeState(storedSize)
    }
    if (storedFont && FONT_OPTIONS.some((f) => f.value === storedFont)) {
      setFontFamilyState(storedFont)
    }
    setMounted(true)
  }, [])

  // Apply CSS variables when settings change
  useEffect(() => {
    if (!mounted) return

    const root = document.documentElement
    const scale = TEXT_SCALES[textSize]
    root.style.setProperty('--text-scale', scale.toString())
    root.style.fontSize = `${scale * 16}px`
  }, [textSize, mounted])

  // Apply font family class to body
  useEffect(() => {
    if (!mounted) return

    const body = document.body
    // Remove all font classes
    FONT_OPTIONS.forEach((f) => body.classList.remove(f.className))
    // Add current font class
    const fontOption = FONT_OPTIONS.find((f) => f.value === fontFamily)
    if (fontOption) {
      body.classList.add(fontOption.className)
    }
  }, [fontFamily, mounted])

  const setTextSize = useCallback((size: TextSize) => {
    setTextSizeState(size)
    localStorage.setItem(STORAGE_KEY_SIZE, size)
  }, [])

  const setFontFamily = useCallback((font: FontFamily) => {
    setFontFamilyState(font)
    localStorage.setItem(STORAGE_KEY_FONT, font)
  }, [])

  const textScale = TEXT_SCALES[textSize]
  const fontClassName = FONT_OPTIONS.find((f) => f.value === fontFamily)?.className || 'font-inter'

  const value = useMemo(
    () => ({
      textSize,
      setTextSize,
      fontFamily,
      setFontFamily,
      textScale,
      fontClassName,
    }),
    [textSize, setTextSize, fontFamily, setFontFamily, textScale, fontClassName]
  )

  return <DisplayContext.Provider value={value}>{children}</DisplayContext.Provider>
}

export function useDisplay() {
  const context = useContext(DisplayContext)
  if (context === undefined) {
    throw new Error('useDisplay must be used within a DisplayProvider')
  }
  return context
}
