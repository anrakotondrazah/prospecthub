'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { useDisplaySettings, FontFamily, FONT_OPTIONS } from '@/hooks/useDisplaySettings'

// Font family CSS values for inline preview
const FONT_CSS: Record<FontFamily, string> = {
  inter: "'Inter', sans-serif",
  geist: "'Geist', 'Inter', sans-serif",
  roboto: "'Roboto', sans-serif",
  'open-sans': "'Open Sans', sans-serif",
  lato: "'Lato', sans-serif",
  poppins: "'Poppins', sans-serif",
  montserrat: "'Montserrat', sans-serif",
  'source-sans-pro': "'Source Sans 3', 'Source Sans Pro', sans-serif",
}

export function FontPicker() {
  const { fontFamily, setFontFamily } = useDisplaySettings()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const currentFont = FONT_OPTIONS.find((f) => f.value === fontFamily)

  return (
    <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
      <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
        Police de caracteres
      </h2>
      <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
        Choisissez la police pour l'interface
      </p>

      {/* Dropdown */}
      <div className="relative max-w-md" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full h-12 px-4 flex items-center justify-between rounded-[10px] border transition-all duration-200 ${
            isOpen
              ? 'border-[#0066FF] ring-2 ring-[#0066FF]/20'
              : 'border-[#E2E4E6] dark:border-[#30363D] hover:border-[#0066FF]/30'
          } bg-white dark:bg-[#0D1117]`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label="Selectionner une police"
        >
          <span
            className="text-[#0D0F14] dark:text-[#E6EDF3] font-medium"
            style={{ fontFamily: FONT_CSS[fontFamily] }}
          >
            {currentFont?.label || 'Inter'}
          </span>
          <ChevronDown
            className={`w-5 h-5 text-[#9BA0A6] transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {/* Dropdown menu */}
        {isOpen && (
          <div
            className="absolute z-50 w-full mt-2 py-2 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] shadow-lg max-h-80 overflow-y-auto"
            role="listbox"
            aria-label="Liste des polices"
          >
            {FONT_OPTIONS.map((font) => (
              <button
                key={font.value}
                type="button"
                onClick={() => {
                  setFontFamily(font.value)
                  setIsOpen(false)
                }}
                className={`w-full px-4 py-3 flex items-center justify-between hover:bg-[#F5F6F8] dark:hover:bg-[#21262D] transition-colors ${
                  fontFamily === font.value ? 'bg-[#0066FF]/5 dark:bg-[#58A6FF]/10' : ''
                }`}
                role="option"
                aria-selected={fontFamily === font.value}
              >
                <div className="flex flex-col items-start gap-0.5">
                  <span
                    className={`text-sm font-medium ${
                      fontFamily === font.value
                        ? 'text-[#0066FF] dark:text-[#58A6FF]'
                        : 'text-[#0D0F14] dark:text-[#E6EDF3]'
                    }`}
                  >
                    {font.label}
                  </span>
                  <span
                    className="text-xs text-[#9BA0A6] dark:text-[#8B949E]"
                    style={{ fontFamily: FONT_CSS[font.value] }}
                  >
                    {font.preview}
                  </span>
                </div>
                {fontFamily === font.value && (
                  <Check className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Preview */}
      <div className="mt-4 p-4 rounded-[10px] bg-[#F5F6F8] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D]">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-3">Apercu :</p>
        <div style={{ fontFamily: FONT_CSS[fontFamily] }}>
          <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
            ProspectHub CRM
          </h3>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-3">
            Gerez vos prospects, contacts et opportunites commerciales avec cette police.
          </p>
          <div className="flex gap-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#147A3A]/10 text-[#147A3A] dark:bg-[#147A3A]/20">
              Qualifie
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#0066FF]/10 text-[#0066FF] dark:bg-[#58A6FF]/20 dark:text-[#58A6FF]">
              En cours
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
