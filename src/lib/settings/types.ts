/**
 * Types pour la navigation Settings de ProspectHub
 * Style HubSpot - Navigation hierarchique avec sections et items
 */

/** Badge indiquant le statut d'une fonctionnalite */
export type SettingsBadge = 'new' | 'beta' | 'enterprise'

/** Item de navigation dans une section Settings */
export interface SettingsNavItem {
  /** Identifiant unique de l'item (ex: "profile", "security") */
  id: string
  /** Libelle affiche dans la navigation */
  label: string
  /** Chemin URL relatif (ex: "/settings/account/profile") */
  href?: string
  /** Description courte pour le hover/tooltip */
  description?: string
  /** Nom de l'icone Lucide (ex: "User", "Shield") */
  icon?: string
  /** Badge de statut (new, beta, enterprise) */
  badge?: SettingsBadge
  /** Indique si la page contient des donnees sensibles */
  sensitive?: boolean
  /** Acces reserve aux administrateurs */
  adminOnly?: boolean
  /** Page temporairement indisponible */
  disabled?: boolean
}

/** Section de navigation regroupant plusieurs items */
export interface SettingsNavSection {
  /** Identifiant unique de la section (ex: "account", "security") */
  id: string
  /** Libelle de la section */
  label: string
  /** Nom de l'icone Lucide pour la section */
  icon: string
  /** Description de la section */
  description: string
  /** Section ouverte par defaut dans l'accordeon */
  defaultExpanded?: boolean
  /** Liste des items de navigation */
  items: SettingsNavItem[]
  /** Section entiere reservee aux admins */
  adminOnly?: boolean
  /** Section entiere marquee comme sensible */
  sensitive?: boolean
  /** Badge de statut pour la section entiere */
  badge?: SettingsBadge
}

/** Configuration complete de la navigation Settings */
export interface SettingsNavigation {
  /** Liste des sections de navigation */
  sections: SettingsNavSection[]
}

/** Etat de navigation pour le composant Settings */
export interface SettingsNavState {
  /** ID de la section active */
  activeSection: string
  /** ID de l'item actif */
  activeItem: string
  /** Sections actuellement ouvertes (accordeon) */
  expandedSections: string[]
}
