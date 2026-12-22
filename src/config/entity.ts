/**
 * Configuration unique de l'entite - SOURCE DE VERITE
 * Aucune page ne doit ecrire ces informations en dur.
 *
 * IMPORTANT: Les champs [A COMPLETER] doivent etre remplis par Andry Eudes,
 * jamais par l'IA. Ne pas publier de document avec des champs obligatoires vides.
 */

export type EntityMode = 'pre_llc' | 'llc'

export const ENTITY_MODE: EntityMode = 'pre_llc'
const databaseDataLocation: string | null = null

export const entity = {
  // Identite commerciale
  commercialName: 'urcrm', // [A CONFIRMER] Nom commercial du SaaS

  // Identite du dirigeant
  displayName: 'Andry Eudes',
  legalFullName: 'Rakotondrazah Andrianjanahary Eudes, dit Andry Eudes',
  website: 'https://app.prospecthub.fr',
  apiUrl: 'https://api.prospecthub.fr',

  // Qualite (change selon ENTITY_MODE)
  get title() {
    return ENTITY_MODE === 'pre_llc'
      ? 'Fondateur et éditeur'
      : 'CEO' // Apres immatriculation LLC
  },

  // Statut actuel
  status: ENTITY_MODE === 'pre_llc'
    ? 'Projet exploité en nom propre, société en cours de création'
    : 'LLC enregistrée aux États-Unis',

  // Societe (vide en mode pre_llc)
  company: ENTITY_MODE === 'pre_llc' ? null : {
    name: '[A COMPLETER]', // Nom LLC apres immatriculation
    state: '[A COMPLETER]', // Wyoming, Delaware, etc.
    ein: '[A COMPLETER]', // Employer Identification Number
  },

  // Identification francaise - AUCUNE avant LLC
  siret: null,
  rcs: null,
  tva: null,

  // Contact
  address: 'Antananarivo, Madagascar',
  email: 'contact@prospecthub.fr',
  supportEmail: 'support@prospecthub.fr',
  accessibilityEmail: 'accessibility@prospecthub.fr',
  securityEmail: 'security@prospecthub.fr',
  phone: '+261 34 62 232 89',

  // Publication
  publicationDirector: 'Andry Eudes',

  // Protection des donnees
  // IMPORTANT: Ne pas utiliser le titre "DPO" tant qu'aucun DPO n'est officiellement designe
  privacyContactEmail: 'privacy@prospecthub.fr',
  dpoDesignated: false, // Passer a true quand un DPO sera designe

  // Representant UE (art. 27 RGPD) - Requis si clients UE hors France
  euRepresentative: 'Non applicable (pas de clients UE actuellement)',

  // Hebergement (informations verifiees sur les sites officiels)
  hosting: {
    app: {
      name: 'Vercel Inc.',
      address: '440 N Barranca Ave #4133, Covina, CA 91723, USA',
      website: 'https://vercel.com',
    },
    database: {
      name: 'Supabase Inc.',
      address: '970 Toa Payoh North, #07-04, Singapore 318992',
      website: 'https://supabase.com',
      dataLocation: databaseDataLocation,
    },
  },
} as const

// Version des documents juridiques - incrementer a chaque modification
export const LEGAL_DOCUMENTS_VERSION = {
  cgu: '1.0.0',
  cgv: '1.0.0',
  privacy: '1.0.0',
  mentions: '1.0.0',
  dpa: '1.0.0',
  lastUpdate: '2026-12-22',
} as const

export function getLegalDocumentsLastUpdateLabel(): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${LEGAL_DOCUMENTS_VERSION.lastUpdate}T00:00:00Z`))
}

// Fonction utilitaire pour formater le nom selon le contexte
export function getDisplayName(context: 'marketing' | 'legal'): string {
  if (context === 'marketing') {
    return `${entity.displayName}, fondateur`
  }
  return entity.legalFullName
}

// Fonction pour verifier si les champs obligatoires sont remplis
export function validateEntityConfig(): { valid: boolean; missing: string[] } {
  const missing: string[] = []
  const isMissingValue = (value: string): boolean =>
    !value.trim() || /\[(?:A COMPLETER|A CONFIRMER|A DESIGNER)\]/i.test(value)
  const isValidEmail = (value: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  const requiredFields = {
    commercialName: entity.commercialName,
    legalFullName: entity.legalFullName,
    website: entity.website,
    apiUrl: entity.apiUrl,
    address: entity.address,
    phone: entity.phone,
    publicationDirector: entity.publicationDirector,
    hostingAppName: entity.hosting.app.name,
    hostingAppAddress: entity.hosting.app.address,
    hostingDatabaseName: entity.hosting.database.name,
    hostingDatabaseAddress: entity.hosting.database.address,
  }

  for (const [field, value] of Object.entries(requiredFields)) {
    if (isMissingValue(value)) missing.push(field)
  }

  const emailFields = {
    email: entity.email,
    supportEmail: entity.supportEmail,
    accessibilityEmail: entity.accessibilityEmail,
    securityEmail: entity.securityEmail,
    privacyContactEmail: entity.privacyContactEmail,
  }

  for (const [field, value] of Object.entries(emailFields)) {
    if (isMissingValue(value) || !isValidEmail(value)) missing.push(field)
  }

  if (isMissingValue(entity.euRepresentative)) missing.push('euRepresentative')

  if (ENTITY_MODE === 'llc' && entity.company) {
    if (isMissingValue(entity.company.name)) missing.push('company.name')
    if (isMissingValue(entity.company.state)) missing.push('company.state')
    if (isMissingValue(entity.company.ein)) missing.push('company.ein')
  }

  return {
    valid: missing.length === 0,
    missing,
  }
}
