import { useDisplay, TextSize, FontFamily, FONT_OPTIONS } from '@/components/providers/DisplayProvider'

export type { TextSize, FontFamily }
export { FONT_OPTIONS }

/**
 * Hook to access display settings (text size and font family)
 * Must be used within a DisplayProvider
 */
export function useDisplaySettings() {
  const { textSize, setTextSize, fontFamily, setFontFamily, textScale, fontClassName } = useDisplay()

  return {
    // Current values
    textSize,
    fontFamily,
    textScale,
    fontClassName,

    // Setters
    setTextSize,
    setFontFamily,

    // Helper to check if current size
    isTextSize: (size: TextSize) => textSize === size,

    // Helper to check if current font
    isFont: (font: FontFamily) => fontFamily === font,

    // Reset to defaults
    resetToDefaults: () => {
      setTextSize('medium')
      setFontFamily('inter')
    },
  }
}
