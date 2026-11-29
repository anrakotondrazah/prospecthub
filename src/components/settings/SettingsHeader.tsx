'use client'

import Link from 'next/link'
import { ChevronRight, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface Breadcrumb {
  label: string
  href?: string
}

interface SettingsHeaderProps {
  title: string
  description?: string
  helpLink?: {
    label?: string
    href: string
  }
  breadcrumbs?: Breadcrumb[]
}

/**
 * Header de page Settings
 * Avec breadcrumb, titre, description et lien d'aide optionnel
 */
export function SettingsHeader({
  title,
  description,
  helpLink,
  breadcrumbs = [],
}: SettingsHeaderProps) {
  // Default breadcrumbs start with "Parametres"
  const fullBreadcrumbs: Breadcrumb[] = [
    { label: 'Parametres', href: '/settings' },
    ...breadcrumbs,
    { label: title }, // Current page (no href)
  ]

  return (
    <header className="mb-6 md:mb-8">
      {/* Breadcrumbs */}
      <nav aria-label="Fil d'Ariane" className="mb-3">
        <ol className="flex items-center gap-1 text-sm flex-wrap">
          {fullBreadcrumbs.map((crumb, index) => {
            const isLast = index === fullBreadcrumbs.length - 1

            return (
              <li key={crumb.label} className="flex items-center gap-1">
                {index > 0 && (
                  <ChevronRight
                    className="w-3.5 h-3.5 text-[#9BA0A6] dark:text-[#6E7681]"
                    aria-hidden="true"
                  />
                )}
                {isLast || !crumb.href ? (
                  <span
                    className={cn(
                      isLast
                        ? 'text-[#0D0F14] dark:text-[#E6EDF3] font-medium'
                        : 'text-[#9BA0A6] dark:text-[#6E7681]'
                    )}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className={cn(
                      'text-[#4E525A] dark:text-[#8B949E]',
                      'hover:text-[#0066FF] dark:hover:text-[#58A6FF]',
                      'transition-colors'
                    )}
                  >
                    {crumb.label}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>

      {/* Title row */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="space-y-1">
          <h1
            className={cn(
              'text-2xl md:text-3xl font-semibold',
              'text-[#0D0F14] dark:text-[#E6EDF3]'
            )}
          >
            {title}
          </h1>

          {description && (
            <p className="text-sm md:text-base text-[#4E525A] dark:text-[#8B949E] max-w-2xl">
              {description}
            </p>
          )}
        </div>

        {/* Help link */}
        {helpLink && (
          <a
            href={helpLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex items-center gap-1.5 shrink-0',
              'text-sm font-medium',
              'text-[#0066FF] dark:text-[#58A6FF]',
              'hover:underline underline-offset-2',
              'transition-colors'
            )}
          >
            <span>{helpLink.label || 'En savoir plus'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </header>
  )
}
