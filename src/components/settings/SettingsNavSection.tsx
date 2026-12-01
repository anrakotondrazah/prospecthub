'use client'

import { ChevronDown, Lock, LucideIcon } from 'lucide-react'
import * as LucideIcons from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { SettingsNavItem } from './SettingsNavItem'
import type { SettingsNavSection as NavSectionType, SettingsBadge } from '@/lib/settings/types'

interface SettingsNavSectionProps {
  section: NavSectionType
  expanded: boolean
  onToggle: () => void
  activeItemId: string | null
}

/**
 * Section expandable de navigation Settings
 * Avec icone, label, chevron et badge si applicable
 */
export function SettingsNavSection({
  section,
  expanded,
  onToggle,
  activeItemId,
}: SettingsNavSectionProps) {
  // Dynamically get icon from Lucide
  const IconComponent = (LucideIcons[section.icon as keyof typeof LucideIcons] as LucideIcon) || LucideIcons.Settings

  const itemCount = section.items.length

  return (
    <div className="mb-1">
      {/* Section header */}
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          'w-full flex items-center gap-2.5 px-4 py-2.5',
          'text-left transition-colors duration-200',
          'hover:bg-[#F5F6F8] dark:hover:bg-[#21262D]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-inset',
          expanded && 'bg-[#F5F6F8]/50 dark:bg-[#21262D]/50'
        )}
        aria-expanded={expanded}
        aria-controls={`section-${section.id}`}
      >
        {/* Icon */}
        <IconComponent
          className={cn(
            'w-[18px] h-[18px] shrink-0',
            'text-[#4E525A] dark:text-[#8B949E]'
          )}
        />

        {/* Label + badges */}
        <span className="flex-1 flex items-center gap-2 min-w-0">
          <span
            className={cn(
              'text-sm font-medium truncate',
              'text-[#0D0F14] dark:text-[#E6EDF3]'
            )}
          >
            {section.label}
          </span>

          {/* Section badge */}
          {section.badge && <SectionBadge badge={section.badge} />}

          {/* Admin only indicator */}
          {section.adminOnly && (
            <span
              className={cn(
                'inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase',
                'bg-[#FDE8E5] text-[#B42318]',
                'dark:bg-[#B42318]/20 dark:text-[#F87171]'
              )}
            >
              Admin
            </span>
          )}

          {/* Sensitive indicator */}
          {section.sensitive && (
            <Lock
              className="w-3.5 h-3.5 text-[#9BA0A6] dark:text-[#8B949E]"
              aria-label="Section sensible"
            />
          )}
        </span>

        {/* Item count */}
        <span
          className={cn(
            'text-xs tabular-nums',
            'text-[#9BA0A6] dark:text-[#8B949E]'
          )}
        >
          {itemCount}
        </span>

        {/* Chevron */}
        <ChevronDown
          className={cn(
            'w-4 h-4 shrink-0 transition-transform duration-200',
            'text-[#9BA0A6] dark:text-[#8B949E]',
            expanded && 'rotate-180'
          )}
        />
      </button>

      {/* Items */}
      <div
        id={`section-${section.id}`}
        className={cn(
          'overflow-hidden transition-all duration-200',
          expanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="pl-4 py-1">
          {section.items.map((item) => (
            <SettingsNavItem
              key={item.id}
              item={item}
              active={activeItemId === item.id}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/**
 * Badge de section (new, beta, enterprise)
 */
function SectionBadge({ badge }: { badge: SettingsBadge }) {
  const styles: Record<SettingsBadge, string> = {
    new: 'bg-[#E5F5ED] text-[#116D3B] dark:bg-[#116D3B]/20 dark:text-[#4ADE80]',
    beta: 'bg-[#FEF3C7] text-[#92400E] dark:bg-[#92400E]/20 dark:text-[#FCD34D]',
    enterprise: 'bg-[#EDE9FE] text-[#5B21B6] dark:bg-[#5B21B6]/20 dark:text-[#A78BFA]',
  }

  const labels: Record<SettingsBadge, string> = {
    new: 'New',
    beta: 'Beta',
    enterprise: 'Enterprise',
  }

  return (
    <span
      className={cn(
        'inline-flex px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase',
        styles[badge]
      )}
    >
      {labels[badge]}
    </span>
  )
}
