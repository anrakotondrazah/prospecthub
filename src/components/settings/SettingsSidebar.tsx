'use client'

import { useState, useMemo } from 'react'
import { usePathname } from 'next/navigation'
import { settingsNavigation } from '@/lib/settings/navigation'
import { SettingsNavSection } from './SettingsNavSection'
import { SettingsSearch } from './SettingsSearch'
import type { SettingsNavSection as NavSectionType, SettingsNavItem } from '@/lib/settings/types'

/**
 * Sidebar de navigation Settings
 * Sections collapsibles avec recherche
 */
export function SettingsSidebar() {
  const pathname = usePathname()

  // Sections expandues - par defaut celles avec defaultExpanded: true
  const [expandedSections, setExpandedSections] = useState<string[]>(() =>
    settingsNavigation.sections
      .filter((s) => s.defaultExpanded)
      .map((s) => s.id)
  )

  // Terme de recherche
  const [searchQuery, setSearchQuery] = useState('')

  // Toggle une section
  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    )
  }

  // Trouve l'item actif base sur le pathname
  const findActiveItem = (): { sectionId: string; itemId: string } | null => {
    for (const section of settingsNavigation.sections) {
      for (const item of section.items) {
        if (item.href === pathname) {
          return { sectionId: section.id, itemId: item.id }
        }
      }
    }
    // Fallback: /settings -> premier item de la premiere section
    if (pathname === '/settings' || pathname === '/settings/') {
      const firstSection = settingsNavigation.sections[0]
      const firstItem = firstSection?.items[0]
      if (firstSection && firstItem) {
        return { sectionId: firstSection.id, itemId: firstItem.id }
      }
    }
    return null
  }

  const activeNav = findActiveItem()

  // Resultats de recherche filtres
  const filteredSections = useMemo<
    Array<{ section: NavSectionType; items: SettingsNavItem[] }>
  >(() => {
    if (!searchQuery.trim()) return []

    const query = searchQuery.toLowerCase()
    const results: Array<{ section: NavSectionType; items: SettingsNavItem[] }> = []

    for (const section of settingsNavigation.sections) {
      const matchingItems = section.items.filter(
        (item) =>
          item.label.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query)
      )
      if (matchingItems.length > 0) {
        results.push({ section, items: matchingItems })
      }
    }

    return results
  }, [searchQuery])

  const isSearching = searchQuery.trim().length > 0
  const sectionsToRender = isSearching
    ? filteredSections
    : settingsNavigation.sections.map((section) => ({
        section,
        items: section.items,
      }))

  return (
    <div className="flex flex-col h-full">
      {/* Search */}
      <div className="p-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
        <SettingsSearch value={searchQuery} onChange={setSearchQuery} />
      </div>

      {/* Navigation */}
      <nav
        className="flex-1 overflow-y-auto py-2"
        aria-label="Navigation Parametres"
      >
        {sectionsToRender.length === 0 && isSearching && (
          <div className="px-4 py-8 text-center">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="mx-auto mb-3 text-[#9BA0A6] dark:text-[#8B949E]"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
              Aucun resultat pour "{searchQuery}"
            </p>
          </div>
        )}

        {sectionsToRender.map(({ section, items }) => (
          <SettingsNavSection
            key={section.id}
            section={{ ...section, items }}
            expanded={isSearching || expandedSections.includes(section.id)}
            onToggle={() => toggleSection(section.id)}
            activeItemId={
              activeNav?.sectionId === section.id ? activeNav.itemId : null
            }
          />
        ))}
      </nav>
    </div>
  )
}
