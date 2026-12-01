'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import { Search, Pipette, Grid3X3, SlidersHorizontal } from 'lucide-react'

// 140 CSS Named Colors avec leurs valeurs hex
const CSS_NAMED_COLORS = [
  { name: 'Alice Blue', value: '#F0F8FF' },
  { name: 'Antique White', value: '#FAEBD7' },
  { name: 'Aqua', value: '#00FFFF' },
  { name: 'Aquamarine', value: '#7FFFD4' },
  { name: 'Azure', value: '#F0FFFF' },
  { name: 'Beige', value: '#F5F5DC' },
  { name: 'Bisque', value: '#FFE4C4' },
  { name: 'Black', value: '#000000' },
  { name: 'Blanched Almond', value: '#FFEBCD' },
  { name: 'Blue', value: '#0000FF' },
  { name: 'Blue Violet', value: '#8A2BE2' },
  { name: 'Brown', value: '#A52A2A' },
  { name: 'Burly Wood', value: '#DEB887' },
  { name: 'Cadet Blue', value: '#5F9EA0' },
  { name: 'Chartreuse', value: '#7FFF00' },
  { name: 'Chocolate', value: '#D2691E' },
  { name: 'Coral', value: '#FF7F50' },
  { name: 'Cornflower Blue', value: '#6495ED' },
  { name: 'Cornsilk', value: '#FFF8DC' },
  { name: 'Crimson', value: '#DC143C' },
  { name: 'Cyan', value: '#00FFFF' },
  { name: 'Dark Blue', value: '#00008B' },
  { name: 'Dark Cyan', value: '#008B8B' },
  { name: 'Dark Golden Rod', value: '#B8860B' },
  { name: 'Dark Gray', value: '#A9A9A9' },
  { name: 'Dark Green', value: '#006400' },
  { name: 'Dark Khaki', value: '#BDB76B' },
  { name: 'Dark Magenta', value: '#8B008B' },
  { name: 'Dark Olive Green', value: '#556B2F' },
  { name: 'Dark Orange', value: '#FF8C00' },
  { name: 'Dark Orchid', value: '#9932CC' },
  { name: 'Dark Red', value: '#8B0000' },
  { name: 'Dark Salmon', value: '#E9967A' },
  { name: 'Dark Sea Green', value: '#8FBC8F' },
  { name: 'Dark Slate Blue', value: '#483D8B' },
  { name: 'Dark Slate Gray', value: '#2F4F4F' },
  { name: 'Dark Turquoise', value: '#00CED1' },
  { name: 'Dark Violet', value: '#9400D3' },
  { name: 'Deep Pink', value: '#FF1493' },
  { name: 'Deep Sky Blue', value: '#00BFFF' },
  { name: 'Dim Gray', value: '#696969' },
  { name: 'Dodger Blue', value: '#1E90FF' },
  { name: 'Fire Brick', value: '#B22222' },
  { name: 'Floral White', value: '#FFFAF0' },
  { name: 'Forest Green', value: '#228B22' },
  { name: 'Fuchsia', value: '#FF00FF' },
  { name: 'Gainsboro', value: '#DCDCDC' },
  { name: 'Ghost White', value: '#F8F8FF' },
  { name: 'Gold', value: '#FFD700' },
  { name: 'Golden Rod', value: '#DAA520' },
  { name: 'Gray', value: '#808080' },
  { name: 'Green', value: '#008000' },
  { name: 'Green Yellow', value: '#ADFF2F' },
  { name: 'Honey Dew', value: '#F0FFF0' },
  { name: 'Hot Pink', value: '#FF69B4' },
  { name: 'Indian Red', value: '#CD5C5C' },
  { name: 'Indigo', value: '#4B0082' },
  { name: 'Ivory', value: '#FFFFF0' },
  { name: 'Khaki', value: '#F0E68C' },
  { name: 'Lavender', value: '#E6E6FA' },
  { name: 'Lavender Blush', value: '#FFF0F5' },
  { name: 'Lawn Green', value: '#7CFC00' },
  { name: 'Lemon Chiffon', value: '#FFFACD' },
  { name: 'Light Blue', value: '#ADD8E6' },
  { name: 'Light Coral', value: '#F08080' },
  { name: 'Light Cyan', value: '#E0FFFF' },
  { name: 'Light Golden Rod', value: '#FAFAD2' },
  { name: 'Light Gray', value: '#D3D3D3' },
  { name: 'Light Green', value: '#90EE90' },
  { name: 'Light Pink', value: '#FFB6C1' },
  { name: 'Light Salmon', value: '#FFA07A' },
  { name: 'Light Sea Green', value: '#20B2AA' },
  { name: 'Light Sky Blue', value: '#87CEFA' },
  { name: 'Light Slate Gray', value: '#778899' },
  { name: 'Light Steel Blue', value: '#B0C4DE' },
  { name: 'Light Yellow', value: '#FFFFE0' },
  { name: 'Lime', value: '#00FF00' },
  { name: 'Lime Green', value: '#32CD32' },
  { name: 'Linen', value: '#FAF0E6' },
  { name: 'Magenta', value: '#FF00FF' },
  { name: 'Maroon', value: '#800000' },
  { name: 'Medium Aquamarine', value: '#66CDAA' },
  { name: 'Medium Blue', value: '#0000CD' },
  { name: 'Medium Orchid', value: '#BA55D3' },
  { name: 'Medium Purple', value: '#9370DB' },
  { name: 'Medium Sea Green', value: '#3CB371' },
  { name: 'Medium Slate Blue', value: '#7B68EE' },
  { name: 'Medium Spring Green', value: '#00FA9A' },
  { name: 'Medium Turquoise', value: '#48D1CC' },
  { name: 'Medium Violet Red', value: '#C71585' },
  { name: 'Midnight Blue', value: '#191970' },
  { name: 'Mint Cream', value: '#F5FFFA' },
  { name: 'Misty Rose', value: '#FFE4E1' },
  { name: 'Moccasin', value: '#FFE4B5' },
  { name: 'Navajo White', value: '#FFDEAD' },
  { name: 'Navy', value: '#000080' },
  { name: 'Old Lace', value: '#FDF5E6' },
  { name: 'Olive', value: '#808000' },
  { name: 'Olive Drab', value: '#6B8E23' },
  { name: 'Orange', value: '#FFA500' },
  { name: 'Orange Red', value: '#FF4500' },
  { name: 'Orchid', value: '#DA70D6' },
  { name: 'Pale Golden Rod', value: '#EEE8AA' },
  { name: 'Pale Green', value: '#98FB98' },
  { name: 'Pale Turquoise', value: '#AFEEEE' },
  { name: 'Pale Violet Red', value: '#DB7093' },
  { name: 'Papaya Whip', value: '#FFEFD5' },
  { name: 'Peach Puff', value: '#FFDAB9' },
  { name: 'Peru', value: '#CD853F' },
  { name: 'Pink', value: '#FFC0CB' },
  { name: 'Plum', value: '#DDA0DD' },
  { name: 'Powder Blue', value: '#B0E0E6' },
  { name: 'Purple', value: '#800080' },
  { name: 'Rebecca Purple', value: '#663399' },
  { name: 'Red', value: '#FF0000' },
  { name: 'Rosy Brown', value: '#BC8F8F' },
  { name: 'Royal Blue', value: '#4169E1' },
  { name: 'Saddle Brown', value: '#8B4513' },
  { name: 'Salmon', value: '#FA8072' },
  { name: 'Sandy Brown', value: '#F4A460' },
  { name: 'Sea Green', value: '#2E8B57' },
  { name: 'Sea Shell', value: '#FFF5EE' },
  { name: 'Sienna', value: '#A0522D' },
  { name: 'Silver', value: '#C0C0C0' },
  { name: 'Sky Blue', value: '#87CEEB' },
  { name: 'Slate Blue', value: '#6A5ACD' },
  { name: 'Slate Gray', value: '#708090' },
  { name: 'Snow', value: '#FFFAFA' },
  { name: 'Spring Green', value: '#00FF7F' },
  { name: 'Steel Blue', value: '#4682B4' },
  { name: 'Tan', value: '#D2B48C' },
  { name: 'Teal', value: '#008080' },
  { name: 'Thistle', value: '#D8BFD8' },
  { name: 'Tomato', value: '#FF6347' },
  { name: 'Turquoise', value: '#40E0D0' },
  { name: 'Violet', value: '#EE82EE' },
  { name: 'Wheat', value: '#F5DEB3' },
  { name: 'White', value: '#FFFFFF' },
  { name: 'White Smoke', value: '#F5F5F5' },
  { name: 'Yellow', value: '#FFFF00' },
  { name: 'Yellow Green', value: '#9ACD32' },
]

// Conversion functions
function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return { h: 0, s: 0, l: 0 }

  let r = parseInt(result[1], 16) / 255
  let g = parseInt(result[2], 16) / 255
  let b = parseInt(result[3], 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) }
}

function hslToHex(h: number, s: number, l: number): string {
  s /= 100
  l /= 100
  const a = s * Math.min(l, 1 - l)
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
    return Math.round(255 * color).toString(16).padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase()
}

// Color swatch grid for the palette
const SWATCH_COLORS = [
  // Grayscale row
  ['#FFFFFF', '#F5F5F5', '#E0E0E0', '#BDBDBD', '#9E9E9E', '#757575', '#616161', '#424242', '#212121', '#000000'],
  // Colors - light to dark
  ['#FFCDD2', '#F8BBD9', '#E1BEE7', '#D1C4E9', '#C5CAE9', '#BBDEFB', '#B3E5FC', '#B2EBF2', '#B2DFDB', '#C8E6C9'],
  ['#EF9A9A', '#F48FB1', '#CE93D8', '#B39DDB', '#9FA8DA', '#90CAF9', '#81D4FA', '#80DEEA', '#80CBC4', '#A5D6A7'],
  ['#E57373', '#F06292', '#BA68C8', '#9575CD', '#7986CB', '#64B5F6', '#4FC3F7', '#4DD0E1', '#4DB6AC', '#81C784'],
  ['#EF5350', '#EC407A', '#AB47BC', '#7E57C2', '#5C6BC0', '#42A5F5', '#29B6F6', '#26C6DA', '#26A69A', '#66BB6A'],
  ['#F44336', '#E91E63', '#9C27B0', '#673AB7', '#3F51B5', '#2196F3', '#03A9F4', '#00BCD4', '#009688', '#4CAF50'],
  ['#E53935', '#D81B60', '#8E24AA', '#5E35B1', '#3949AB', '#1E88E5', '#039BE5', '#00ACC1', '#00897B', '#43A047'],
  ['#C62828', '#AD1457', '#6A1B9A', '#4527A0', '#283593', '#1565C0', '#0277BD', '#00838F', '#00695C', '#2E7D32'],
]

interface ColorPickerProps {
  value: string
  onChange: (color: string) => void
  label?: string
  className?: string
}

export function ColorPicker({ value, onChange, label, className = '' }: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<'swatches' | 'precise'>('swatches')
  const [searchQuery, setSearchQuery] = useState('')
  const [hsl, setHsl] = useState(() => hexToHsl(value || '#7C3AED'))
  const containerRef = useRef<HTMLDivElement>(null)

  // Sync HSL when value changes externally
  useEffect(() => {
    if (value) {
      setHsl(hexToHsl(value))
    }
  }, [value])

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Filter colors by search
  const filteredColors = useMemo(() => {
    if (!searchQuery.trim()) return CSS_NAMED_COLORS
    const query = searchQuery.toLowerCase()
    return CSS_NAMED_COLORS.filter(c =>
      c.name.toLowerCase().includes(query) ||
      c.value.toLowerCase().includes(query)
    )
  }, [searchQuery])

  const handleColorSelect = (hex: string) => {
    onChange(hex.toUpperCase())
    setHsl(hexToHsl(hex))
  }

  const handleHslChange = (key: 'h' | 's' | 'l', newValue: number) => {
    const newHsl = { ...hsl, [key]: newValue }
    setHsl(newHsl)
    const newHex = hslToHex(newHsl.h, newHsl.s, newHsl.l)
    onChange(newHex)
  }

  const handleHexInput = (hex: string) => {
    if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
      onChange(hex.toUpperCase())
      setHsl(hexToHsl(hex))
    }
  }

  const currentHex = hslToHex(hsl.h, hsl.s, hsl.l)

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      {label && (
        <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          {label}
        </label>
      )}

      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 w-full h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] hover:border-[#7C3AED] dark:hover:border-[#58A6FF] transition-colors"
      >
        <div
          className="w-6 h-6 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] shadow-sm"
          style={{ backgroundColor: value || currentHex }}
        />
        <span className="flex-1 text-left text-sm text-[#0D0F14] dark:text-[#E6EDF3] font-mono">
          {(value || currentHex).toUpperCase()}
        </span>
        <Pipette className="w-4 h-4 text-[#9BA0A6]" aria-hidden="true" />
      </button>

      {/* Dropdown picker */}
      {isOpen && (
        <div className="absolute z-50 mt-2 w-[320px] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Tabs */}
          <div className="flex border-b border-[#E2E4E6] dark:border-[#30363D]">
            <button
              type="button"
              onClick={() => setActiveTab('swatches')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'swatches'
                  ? 'text-[#7C3AED] dark:text-[#58A6FF] border-b-2 border-[#7C3AED] dark:border-[#58A6FF] -mb-px'
                  : 'text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]'
              }`}
            >
              <Grid3X3 className="w-4 h-4" aria-hidden="true" />
              Nuancier
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('precise')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'precise'
                  ? 'text-[#7C3AED] dark:text-[#58A6FF] border-b-2 border-[#7C3AED] dark:border-[#58A6FF] -mb-px'
                  : 'text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              Precision
            </button>
          </div>

          {/* Tab content */}
          <div className="p-4">
            {activeTab === 'swatches' ? (
              <div className="space-y-3">
                {/* Search by color name */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BA0A6]" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher une couleur..."
                    className="w-full h-9 pl-9 pr-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F7F9] dark:bg-[#0D1117] text-sm text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                  />
                </div>

                {/* Named colors results */}
                {searchQuery && (
                  <div className="max-h-32 overflow-y-auto space-y-1">
                    {filteredColors.length === 0 ? (
                      <p className="text-sm text-[#9BA0A6] text-center py-2">Aucun resultat</p>
                    ) : (
                      filteredColors.slice(0, 8).map((color) => (
                        <button
                          key={color.value}
                          type="button"
                          onClick={() => {
                            handleColorSelect(color.value)
                            setSearchQuery('')
                          }}
                          className="flex items-center gap-2 w-full px-2 py-1.5 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] transition-colors"
                        >
                          <div
                            className="w-5 h-5 rounded border border-[#E2E4E6] dark:border-[#30363D]"
                            style={{ backgroundColor: color.value }}
                          />
                          <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{color.name}</span>
                          <span className="text-xs text-[#9BA0A6] ml-auto font-mono">{color.value}</span>
                        </button>
                      ))
                    )}
                  </div>
                )}

                {/* Color swatches grid */}
                {!searchQuery && (
                  <div className="space-y-1">
                    {SWATCH_COLORS.map((row, rowIndex) => (
                      <div key={rowIndex} className="flex gap-1">
                        {row.map((color) => (
                          <button
                            key={color}
                            type="button"
                            onClick={() => handleColorSelect(color)}
                            className={`w-7 h-7 rounded-[10px] border transition-transform hover:scale-110 hover:z-10 ${
                              (value || currentHex).toUpperCase() === color.toUpperCase()
                                ? 'border-[#7C3AED] dark:border-[#58A6FF] ring-2 ring-[#7C3AED]/30 dark:ring-[#58A6FF]/30'
                                : 'border-transparent hover:border-[#E2E4E6] dark:hover:border-[#30363D]'
                            }`}
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {/* Hue slider */}
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Teinte</span>
                    <span className="text-xs text-[#9BA0A6] font-mono">{hsl.h}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={hsl.h}
                    onChange={(e) => handleHslChange('h', parseInt(e.target.value))}
                    className="w-full h-3 rounded-full appearance-none cursor-pointer"
                    style={{
                      background: 'linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)',
                    }}
                  />
                </div>

                {/* Saturation slider */}
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Saturation</span>
                    <span className="text-xs text-[#9BA0A6] font-mono">{hsl.s}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={hsl.s}
                    onChange={(e) => handleHslChange('s', parseInt(e.target.value))}
                    className="w-full h-3 rounded-full appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, hsl(${hsl.h}, 0%, ${hsl.l}%), hsl(${hsl.h}, 100%, ${hsl.l}%))`,
                    }}
                  />
                </div>

                {/* Lightness slider */}
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Luminosite</span>
                    <span className="text-xs text-[#9BA0A6] font-mono">{hsl.l}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={hsl.l}
                    onChange={(e) => handleHslChange('l', parseInt(e.target.value))}
                    className="w-full h-3 rounded-full appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, hsl(${hsl.h}, ${hsl.s}%, 0%), hsl(${hsl.h}, ${hsl.s}%, 50%), hsl(${hsl.h}, ${hsl.s}%, 100%))`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Footer: Preview + Hex input */}
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[#E2E4E6] dark:border-[#30363D]">
              <div
                className="w-10 h-10 rounded-full border-2 border-[#E2E4E6] dark:border-[#30363D] shadow-lg"
                style={{ backgroundColor: value || currentHex }}
              />
              <div className="flex-1">
                <div className="flex items-center gap-1">
                  <span className="text-sm text-[#9BA0A6]">#</span>
                  <input
                    type="text"
                    value={(value || currentHex).replace('#', '')}
                    onChange={(e) => handleHexInput('#' + e.target.value)}
                    maxLength={6}
                    className="flex-1 h-8 px-2 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F7F9] dark:bg-[#0D1117] text-sm text-[#0D0F14] dark:text-[#E6EDF3] font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ColorPicker
