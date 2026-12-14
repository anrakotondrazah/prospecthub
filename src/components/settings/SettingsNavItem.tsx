'use client'

import Link from 'next/link'
import { Lock, LucideIcon } from 'lucide-react'
import * as LucideIcons from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import type { SettingsNavItem as NavItemType, SettingsBadge } from '@/lib/settings/types'

interface SettingsNavItemProps {
 item: NavItemType
 active: boolean
}

/**
 * Item de navigation Settings
 * Link avec active state, badges et indicateurs
 */
export function SettingsNavItem({ item, active }: SettingsNavItemProps) {
 // Dynamically get icon from Lucide
 const IconComponent = item.icon
  ? (LucideIcons[item.icon as keyof typeof LucideIcons] as LucideIcon) || LucideIcons.Circle
  : null

 const isDisabled = item.disabled || !item.href

 const baseClassName = cn(
  'group flex items-center gap-2.5 px-3 py-2 rounded-[10px]',
  'text-sm transition-all duration-200',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-inset',
  isDisabled
   ? 'text-[#9BA0A6] dark:text-[#6E7681] cursor-not-allowed'
   : active
    ? 'bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#58A6FF]/15 dark:text-[#58A6FF]'
    : 'text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F6F8] dark:hover:bg-[#21262D] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]'
 )

 const content = (
  <>
   {/* Icon */}
   {IconComponent && (
    <IconComponent
     className={cn(
      'w-4 h-4 shrink-0 transition-colors',
      isDisabled
       ? 'text-[#9BA0A6] dark:text-[#6E7681]'
       : active
        ? 'text-[#7C3AED] dark:text-[#58A6FF]'
        : 'text-[#9BA0A6] dark:text-[#6E7681] group-hover:text-[#4E525A] dark:group-hover:text-[#8B949E]'
     )}
    />
   )}

   {/* Label */}
   <span className="flex-1 truncate">{item.label}</span>

   {item.disabled && (
    <span className="shrink-0 text-xs text-[#9BA0A6] dark:text-[#6E7681]">
     Bientôt
    </span>
   )}

   {/* Badges & indicators */}
   <div className="flex items-center gap-1.5 shrink-0">
    {/* Feature badge */}
    {item.badge && <ItemBadge badge={item.badge} />}

    {/* Admin only */}
    {item.adminOnly && (
     <span
      className={cn(
       'inline-flex items-center px-1.5 py-0.5 rounded text-xs font-semibold uppercase',
       'bg-[#FDE8E5] text-[#B42318]',
       'dark:bg-[#B42318]/20 dark:text-[#F87171]'
      )}
     >
      Admin
     </span>
    )}

    {/* Sensitive */}
    {item.sensitive && (
     <Lock
      className={cn(
       'w-3 h-3',
       active
        ? 'text-[#7C3AED]/60 dark:text-[#58A6FF]/60'
        : 'text-[#9BA0A6] dark:text-[#6E7681]'
      )}
      aria-label="Donnees sensibles"
     />
    )}
   </div>
  </>
 )

 // Render as span for disabled items, Link for active items
 if (isDisabled) {
  return (
   <span className={baseClassName} aria-disabled="true" title={item.description}>
    {content}
   </span>
  )
 }

 return (
  <Link
   href={item.href!}
   className={baseClassName}
   aria-current={active ? 'page' : undefined}
  >
   {content}
  </Link>
 )
}

/**
 * Badge d'item (new, beta, enterprise)
 */
function ItemBadge({ badge }: { badge: SettingsBadge }) {
 const styles: Record<SettingsBadge, string> = {
  new: 'bg-[#E5F5ED] text-[#116D3B] dark:bg-[#116D3B]/20 dark:text-[#4ADE80]',
  beta: 'bg-[#FEF3C7] text-[#92400E] dark:bg-[#92400E]/20 dark:text-[#FCD34D]',
  enterprise: 'bg-[#EDE9FE] text-[#5B21B6] dark:bg-[#5B21B6]/20 dark:text-[#A78BFA]',
 }

 const labels: Record<SettingsBadge, string> = {
  new: 'New',
  beta: 'Beta',
  enterprise: 'Ent.',
 }

 return (
  <span
   className={cn(
    'inline-flex px-1.5 py-0.5 rounded text-xs font-semibold uppercase',
    styles[badge]
   )}
  >
   {labels[badge]}
  </span>
 )
}
