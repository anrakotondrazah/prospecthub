/**
 * Configuration unique de l'entite - SOURCE DE VERITE
 * Aucune page ne doit ecrire ces informations en dur.
 *
 * IMPORTANT: Les champs [A COMPLETER] doivent etre remplis par Andry Eudes,
 * jamais par l'IA. Ne pas publier de document avec des champs obligatoires vides.
 */

export type EntityMode = 'pre_llc' | 'llc'

export const ENTITY_MODE: EntityMode = 'pre_llc'

export const entity = {
  // Identite commerciale
  commercialName: 'urcrm', // [A CONFIRMER] Nom commercial du SaaS

  // Identite du dirigeant
  displayName: 'Andry Eudes',
  legalFullName: 'Rakotondrazah Andrianjanahary Eudes, dit Andry Eudes',

  // Qualite (change selon ENTITY_MODE)
  get title() {
    return ENTITY_MODE === 'pre_llc'
      ? 'Fondateur et editeur'
      : 'CEO' // Apres immatriculation LLC
  },

  // Statut actuel
  status: ENTITY_MODE === 'pre_llc'
    ? 'Projet exploite en nom propre, societe en cours de creation'
    : 'LLC enregistree aux Etats-Unis',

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
      dataLocation: 'France (datacenters certifies)', // [A VERIFIER selon projet Supabase]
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

  if (entity.address.includes('[A COMPLETER]')) missing.push('address')
  if (entity.phone.includes('[A COMPLETER]')) missing.push('phone')
  if (entity.euRepresentative.includes('[A DESIGNER]')) missing.push('euRepresentative')

  if (ENTITY_MODE === 'llc' && entity.company) {
    if (entity.company.name.includes('[A COMPLETER]')) missing.push('company.name')
    if (entity.company.state.includes('[A COMPLETER]')) missing.push('company.state')
    if (entity.company.ein.includes('[A COMPLETER]')) missing.push('company.ein')
  }

  return {
    valid: missing.length === 0,
    missing,
  }
}
