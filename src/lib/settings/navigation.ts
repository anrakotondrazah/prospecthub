/**
 * Configuration de la navigation Settings de ProspectHub
 * 12 sections inspirees de HubSpot avec items detailles
 */

import type { SettingsNavSection, SettingsNavigation } from './types'

/** Base URL pour les routes Settings */
const SETTINGS_BASE = '/settings'

/** Helper pour construire les hrefs */
const href = (section: string, item: string): string =>
  `${SETTINGS_BASE}/${section}/${item}`

/**
 * Section 1: Compte & Profil
 * Parametres personnels de l'utilisateur
 */
const accountSection: SettingsNavSection = {
  id: 'account',
  label: 'Compte & Profil',
  icon: 'User',
  description: 'Gérez votre profil, préférences et sécurité personnelle',
  defaultExpanded: true,
  items: [
    {
      id: 'profile',
      label: 'Profil',
      href: href('account', 'profile'),
      description: 'Informations personnelles, photo et coordonnées',
      icon: 'UserCircle',
    },
    {
      id: 'preferences',
      label: 'Preferences',
      href: href('account', 'preferences'),
      description: 'Theme, langue et affichage par defaut',
      icon: 'Settings2',
    },
    {
      id: 'regional',
      label: 'Regional',
      href: href('account', 'regional'),
      description: 'Fuseau horaire, format de date et devise',
      icon: 'Globe',
    },
    {
      id: 'notifications',
      label: 'Notifications',
      href: href('account', 'notifications'),
      description: 'Emails, push et alertes en temps reel',
      icon: 'Bell',
    },
    {
      id: 'security',
      label: 'Sécurité du compte',
      href: href('account', 'security'),
      description: 'Mot de passe, sessions actives et appareils',
      icon: 'Lock',
      sensitive: true,
    },
  ],
}

/**
 * Section 2: Organisation
 * Parametres globaux de l'entreprise
 */
const organizationSection: SettingsNavSection = {
  id: 'organization',
  label: 'Organisation',
  icon: 'Building2',
  description: 'Configurez les paramètres globaux de votre entreprise',
  items: [
    {
      id: 'general',
      label: 'Informations generales',
      href: href('organization', 'general'),
      description: 'Nom, adresse et informations legales',
      icon: 'Info',
    },
    {
      id: 'branding',
      label: 'Marque & Design',
      href: href('organization', 'branding'),
      description: 'Logo, couleurs et charte graphique',
      icon: 'Palette',
    },
    {
      id: 'domains',
      label: 'Domaines',
      href: href('organization', 'domains'),
      description: 'Domaines email et web personnalises',
      icon: 'Globe2',
      badge: 'enterprise',
    },
    {
      id: 'tracking',
      label: 'Tracking & Analytics',
      href: href('organization', 'tracking'),
      description: 'Code de suivi et parametres de tracking',
      icon: 'Activity',
    },
    {
      id: 'currency',
      label: 'Devise & Fiscalite',
      href: href('organization', 'currency'),
      description: 'Devise par defaut et parametres fiscaux',
      icon: 'Coins',
    },
  ],
}

/**
 * Section 3: Utilisateurs & Equipes
 * Gestion des acces et permissions
 */
const usersSection: SettingsNavSection = {
  id: 'users',
  label: 'Utilisateurs & Équipes',
  icon: 'Users',
  description: 'Gerez les membres, roles et permissions',
  items: [
    {
      id: 'members',
      label: 'Membres',
      href: href('users', 'members'),
      description: 'Liste des utilisateurs et invitations',
      icon: 'UserPlus',
    },
    {
      id: 'roles',
      label: 'Roles & Permissions',
      href: href('users', 'roles'),
      description: 'Definir les niveaux d\'acces',
      icon: 'Shield',
      adminOnly: true,
    },
    {
      id: 'teams',
      label: 'Équipes',
      href: href('users', 'teams'),
      description: 'Créer et gérer les équipes',
      icon: 'UsersRound',
    },
    {
      id: 'presets',
      label: 'Presets utilisateur',
      href: href('users', 'presets'),
      description: 'Configurations predefinies pour les nouveaux membres',
      icon: 'UserCog',
      badge: 'enterprise',
    },
  ],
}

/**
 * Section 4: Objets & Donnees
 * Configuration du modele de donnees
 */
const dataSection: SettingsNavSection = {
  id: 'data',
  label: 'Objets & Donnees',
  icon: 'Database',
  description: 'Personnalisez la structure de vos données',
  items: [
    {
      id: 'properties',
      label: 'Propriétés',
      href: href('data', 'properties'),
      description: 'Champs personnalises pour contacts, entreprises, deals',
      icon: 'Tags',
    },
    {
      id: 'pipelines',
      label: 'Pipelines',
      href: href('data', 'pipelines'),
      description: 'Etapes de vente et processus commerciaux',
      icon: 'GitBranch',
    },
    {
      id: 'associations',
      label: 'Associations',
      href: href('data', 'associations'),
      description: 'Relations entre objets (contact-entreprise, etc.)',
      icon: 'Link',
    },
    {
      id: 'record-layout',
      label: 'Mise en page',
      href: href('data', 'properties'),
      description: 'Disposition des fiches contacts et entreprises',
      icon: 'LayoutDashboard',
      badge: 'beta',
    },
  ],
}

/**
 * Section 5: Import/Export
 * Gestion des donnees en masse
 */
const dataManagementSection: SettingsNavSection = {
  id: 'data-management',
  label: 'Import/Export',
  icon: 'FileOutput',
  description: 'Importez, exportez et auditez vos données',
  items: [
    {
      id: 'import',
      label: 'Import',
      href: href('data-management', 'import'),
      description: 'Importer des contacts, entreprises ou deals',
      icon: 'Upload',
    },
    {
      id: 'export',
      label: 'Export',
      href: href('data-management', 'export'),
      description: 'Exporter vos données en CSV ou Excel',
      icon: 'Download',
    },
    {
      id: 'audit-logs',
      label: 'Journal d\'audit',
      href: href('data-management', 'audit-logs'),
      description: 'Historique des modifications et connexions',
      icon: 'FileText',
      adminOnly: true,
    },
    {
      id: 'data-quality',
      label: 'Qualité des données',
      href: href('data-management', 'data-quality'),
      description: 'Detection des doublons et nettoyage',
      icon: 'CheckCircle',
    },
  ],
}

/**
 * Section 6: Securite
 * Parametres de securite avances
 */
const securitySection: SettingsNavSection = {
  id: 'security',
  label: 'Sécurité',
  icon: 'Shield',
  description: 'Paramètres de sécurité et conformité',
  sensitive: true,
  items: [
    {
      id: 'login',
      label: 'Connexion',
      href: href('security', 'login'),
      description: 'Politique de mot de passe et expiration de session',
      icon: 'LogIn',
      sensitive: true,
    },
    {
      id: '2fa',
      label: 'Double authentification',
      href: href('security', '2fa'),
      description: 'Configuration 2FA pour tous les utilisateurs',
      icon: 'Smartphone',
      sensitive: true,
    },
    {
      id: 'sso',
      label: 'SSO / SAML',
      href: href('security', 'sso'),
      description: 'Authentification unique avec votre IdP',
      icon: 'KeyRound',
      badge: 'enterprise',
      sensitive: true,
    },
    {
      id: 'ip-restrictions',
      label: 'Restrictions IP',
      href: href('security', 'ip-restrictions'),
      description: 'Limiter l\'acces a certaines adresses IP',
      icon: 'Network',
      sensitive: true,
    },
    {
      id: 'privacy',
      label: 'Confidentialité',
      href: href('security', 'privacy'),
      description: 'RGPD, consentement et suppression des données',
      icon: 'Eye',
      sensitive: true,
    },
  ],
}

/**
 * Section 7: Integrations
 * Applications connectees et API
 */
const integrationsSection: SettingsNavSection = {
  id: 'integrations',
  label: 'Integrations',
  icon: 'Puzzle',
  description: 'Connectez vos outils et applications',
  items: [
    {
      id: 'email',
      label: 'Email',
      href: href('integrations', 'email'),
      description: 'Connecter Gmail, Outlook ou autre client email',
      icon: 'Mail',
    },
    {
      id: 'calendar',
      label: 'Calendrier',
      href: href('integrations', 'calendar'),
      description: 'Synchroniser Google Calendar ou Outlook Calendar',
      icon: 'Calendar',
    },
    {
      id: 'api-keys',
      label: 'Clés API',
      href: href('integrations', 'api-keys'),
      description: 'Générer et gérer les clés d\'accès API',
      icon: 'Key',
      sensitive: true,
    },
    {
      id: 'marketplace',
      label: 'Marketplace',
      href: href('integrations', 'marketplace'),
      description: 'Decouvrir de nouvelles integrations',
      icon: 'Store',
    },
  ],
}

/**
 * Section 8: Emails & Communications
 * Configuration des envois email
 */
const communicationsSection: SettingsNavSection = {
  id: 'communications',
  label: 'Emails & Communications',
  icon: 'Mail',
  description: 'Configurez vos emails et communications',
  items: [
    {
      id: 'email-sending',
      label: 'Envoi d\'emails',
      href: href('communications', 'email-sending'),
      description: 'Domaine d\'envoi, SPF, DKIM et delivrabilite',
      icon: 'Send',
    },
    {
      id: 'templates',
      label: 'Templates',
      href: href('communications', 'templates'),
      description: 'Modeles d\'emails personnalises',
      icon: 'FileCode',
    },
    {
      id: 'signatures',
      label: 'Signatures',
      href: href('communications', 'signatures'),
      description: 'Signatures email de l\'équipe',
      icon: 'PenLine',
    },
    {
      id: 'subscriptions',
      label: 'Abonnements',
      href: href('communications', 'subscriptions'),
      description: 'Gestion des preferences de desabonnement',
      icon: 'BellRing',
    },
  ],
}

/**
 * Section 9: Automatisations
 * Workflows et sequences
 */
const automationSection: SettingsNavSection = {
  id: 'automation',
  label: 'Automatisations',
  icon: 'Workflow',
  description: 'Automatisez vos processus commerciaux',
  items: [
    {
      id: 'workflows',
      label: 'Workflows',
      href: href('automation', 'workflows'),
      description: 'Automatisations basees sur des evenements',
      icon: 'GitMerge',
    },
    {
      id: 'sequences',
      label: 'Sequences',
      href: href('automation', 'sequences'),
      description: 'Series d\'emails automatisees',
      icon: 'ListOrdered',
    },
    {
      id: 'triggers',
      label: 'Déclencheurs',
      href: href('automation', 'triggers'),
      description: 'Evenements et conditions de demarrage',
      icon: 'Zap',
    },
  ],
}

/**
 * Section 10: Rapports & Analytics
 * Tableaux de bord et metriques
 */
const analyticsSection: SettingsNavSection = {
  id: 'analytics',
  label: 'Rapports & Analytics',
  icon: 'BarChart3',
  description: 'Analysez vos performances commerciales',
  items: [
    {
      id: 'dashboards',
      label: 'Tableaux de bord',
      href: href('analytics', 'dashboards'),
      description: 'Créer et personnaliser vos dashboards',
      icon: 'LayoutDashboard',
    },
    {
      id: 'attribution',
      label: 'Attribution',
      href: href('analytics', 'attribution'),
      description: 'Modeles d\'attribution marketing',
      icon: 'TrendingUp',
    },
    {
      id: 'goals',
      label: 'Objectifs',
      href: href('analytics', 'goals'),
      description: 'Définir et suivre les objectifs de l\'équipe',
      icon: 'Target',
    },
  ],
}

/**
 * Section 11: IA & Assistance
 * Fonctionnalites IA (beta)
 */
const aiSection: SettingsNavSection = {
  id: 'ai',
  label: 'IA & Assistance',
  icon: 'Sparkles',
  description: 'Configurez les fonctionnalites IA',
  badge: 'beta',
  items: [
    {
      id: 'breeze',
      label: 'Breeze',
      href: href('ai', 'breeze'),
      description: 'Assistant IA pour la prospection',
      icon: 'Bot',
      badge: 'beta',
    },
    {
      id: 'agents',
      label: 'Agents IA',
      href: href('ai', 'agents'),
      description: 'Configuration des agents automatises',
      icon: 'Cpu',
      badge: 'beta',
    },
    {
      id: 'credits',
      label: 'Crédits IA',
      href: href('ai', 'credits'),
      description: 'Consommation et achat de credits',
      icon: 'Coins',
    },
  ],
}

/**
 * Section 12: Facturation
 * Abonnement et paiements (admin only)
 */
const billingSection: SettingsNavSection = {
  id: 'billing',
  label: 'Facturation',
  icon: 'CreditCard',
  description: 'Gerez votre abonnement et paiements',
  adminOnly: true,
  items: [
    {
      id: 'subscription',
      label: 'Abonnement',
      href: href('billing', 'subscription'),
      description: 'Plan actuel, limites et upgrade',
      icon: 'Package',
    },
    {
      id: 'payment',
      label: 'Moyen de paiement',
      href: href('billing', 'payment'),
      description: 'Carte bancaire et informations de facturation',
      icon: 'Wallet',
      sensitive: true,
    },
    {
      id: 'invoices',
      label: 'Factures',
      href: href('billing', 'invoices'),
      description: 'Historique des factures et reçus',
      icon: 'Receipt',
    },
    {
      id: 'add-ons',
      label: 'Modules complémentaires',
      href: href('billing', 'add-ons'),
      description: 'Acheter des fonctionnalités supplémentaires',
      icon: 'PlusSquare',
    },
  ],
}

/**
 * Configuration complete de la navigation Settings
 * 12 sections ordonnees par importance/frequence d'utilisation
 */
export const settingsNavigation: SettingsNavigation = {
  sections: [
    accountSection,
    organizationSection,
    usersSection,
    dataSection,
    dataManagementSection,
    securitySection,
    integrationsSection,
    communicationsSection,
    automationSection,
    analyticsSection,
    aiSection,
    billingSection,
  ],
}

/**
 * Export des sections individuelles pour usage direct
 */
export {
  accountSection,
  organizationSection,
  usersSection,
  dataSection,
  dataManagementSection,
  securitySection,
  integrationsSection,
  communicationsSection,
  automationSection,
  analyticsSection,
  aiSection,
  billingSection,
}

/**
 * Helper: Trouver une section par ID
 */
export const findSectionById = (sectionId: string): SettingsNavSection | undefined =>
  settingsNavigation.sections.find((s) => s.id === sectionId)

/**
 * Helper: Trouver un item par section ID et item ID
 */
export const findItemById = (
  sectionId: string,
  itemId: string
): { section: SettingsNavSection; item: SettingsNavSection['items'][number] } | undefined => {
  const section = findSectionById(sectionId)
  if (!section) return undefined
  const item = section.items.find((i) => i.id === itemId)
  if (!item) return undefined
  return { section, item }
}

/**
 * Helper: Obtenir tous les items admin-only
 */
export const getAdminOnlyItems = (): Array<{
  sectionId: string
  item: SettingsNavSection['items'][number]
}> =>
  settingsNavigation.sections.flatMap((section) =>
    section.items
      .filter((item) => item.adminOnly || section.adminOnly)
      .map((item) => ({ sectionId: section.id, item }))
  )

/**
 * Helper: Obtenir tous les items sensibles
 */
export const getSensitiveItems = (): Array<{
  sectionId: string
  item: SettingsNavSection['items'][number]
}> =>
  settingsNavigation.sections.flatMap((section) =>
    section.items
      .filter((item) => item.sensitive || section.sensitive)
      .map((item) => ({ sectionId: section.id, item }))
  )

/**
 * Helper: Obtenir tous les items enterprise
 */
export const getEnterpriseItems = (): Array<{
  sectionId: string
  item: SettingsNavSection['items'][number]
}> =>
  settingsNavigation.sections.flatMap((section) =>
    section.items
      .filter((item) => item.badge === 'enterprise')
      .map((item) => ({ sectionId: section.id, item }))
  )
