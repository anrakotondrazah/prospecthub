'use client'

import { useDisplaySettings, TextSize } from '@/hooks/useDisplaySettings'

const TEXT_SIZE_OPTIONS: { value: TextSize; label: string; description: string }[] = [
  { value: 'small', label: 'Petit', description: '87.5%' },
  { value: 'medium', label: 'Normal', description: '100%' },
  { value: 'large', label: 'Grand', description: '112.5%' },
]

export function TextSizeSelector() {
  const { textSize, setTextSize } = useDisplaySettings()

  return (
    <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
      <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
        Taille du texte
      </h2>
      <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
        Ajustez la taille du texte de l'interface
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        {TEXT_SIZE_OPTIONS.map((option) => (
          <button
            key={option.value}
            onClick={() => setTextSize(option.value)}
            className={`flex-1 flex flex-col items-center gap-1 p-4 rounded-[10px] border-2 transition-all duration-200 ${
              textSize === option.value
                ? 'border-[#0066FF] bg-[#0066FF]/5 dark:bg-[#58A6FF]/10'
                : 'border-[#E2E4E6] dark:border-[#30363D] hover:border-[#0066FF]/30 dark:hover:border-[#58A6FF]/30'
            }`}
            aria-label={`Taille ${option.label}`}
            aria-pressed={textSize === option.value}
          >
            <span
              className={`font-medium transition-colors ${
                textSize === option.value
                  ? 'text-[#0066FF] dark:text-[#58A6FF]'
                  : 'text-[#0D0F14] dark:text-[#E6EDF3]'
              }`}
              style={{
                fontSize:
                  option.value === 'small'
                    ? '0.875rem'
                    : option.value === 'large'
                      ? '1.125rem'
                      : '1rem',
              }}
            >
              Aa
            </span>
            <span
              className={`text-sm ${
                textSize === option.value
                  ? 'text-[#0066FF] dark:text-[#58A6FF]'
                  : 'text-[#0D0F14] dark:text-[#E6EDF3]'
              }`}
            >
              {option.label}
            </span>
            <span className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">{option.description}</span>
          </button>
        ))}
      </div>

      {/* Preview */}
      <div className="mt-4 p-4 rounded-[10px] bg-[#F5F6F8] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D]">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-2">Apercu :</p>
        <p
          className="text-[#0D0F14] dark:text-[#E6EDF3]"
          style={{
            fontSize:
              textSize === 'small' ? '0.875rem' : textSize === 'large' ? '1.125rem' : '1rem',
          }}
        >
          Voici un exemple de texte avec la taille selectionnee. Les prospects et contacts seront
          affiches avec cette taille.
        </p>
      </div>
    </div>
  )
}
