/**
 * Definitions des actions d'automatisation
 * Sprint 8 - ProspectHub CRM
 */

import {
  Mail,
  ListTodo,
  UserCog,
  Briefcase,
  ListPlus,
  Bell,
  Timer,
  FileSignature,
  type LucideIcon,
} from 'lucide-react'
import type { ActionType, ActionConfig } from './types'

// Definition complete d'une action
export interface ActionDefinition {
  /** Type technique de l'action */
  type: ActionType
  /** Label affiche a l'utilisateur */
  label: string
  /** Description de l'action */
  description: string
  /** Icone Lucide */
  icon: LucideIcon
  /** Configuration requise */
  requiredConfig: (keyof ActionConfig)[]
  /** Configuration optionnelle */
  optionalConfig: (keyof ActionConfig)[]
  /** Categorie pour regroupement UI */
  category: 'communication' | 'task' | 'update' | 'workflow'
}

// Definitions de toutes les actions disponibles
export const ACTION_DEFINITIONS: Record<ActionType, ActionDefinition> = {
  send_email: {
    type: 'send_email',
    label: 'Envoyer email',
    description: 'Envoie un email base sur un template',
    icon: Mail,
    requiredConfig: ['template_id'],
    optionalConfig: ['subject', 'body'],
    category: 'communication',
  },

  create_task: {
    type: 'create_task',
    label: 'Creer tache',
    description: 'Cree une nouvelle tache assignee',
    icon: ListTodo,
    requiredConfig: ['task_title'],
    optionalConfig: [
      'task_description',
      'task_type',
      'task_priority',
      'assigned_to',
      'due_days',
    ],
    category: 'task',
  },

  update_lead: {
    type: 'update_lead',
    label: 'Modifier lead',
    description: 'Met a jour les champs du lead',
    icon: UserCog,
    requiredConfig: ['field_updates'],
    optionalConfig: [],
    category: 'update',
  },

  update_deal: {
    type: 'update_deal',
    label: 'Modifier deal',
    description: 'Met a jour les champs du deal',
    icon: Briefcase,
    requiredConfig: ['field_updates'],
    optionalConfig: [],
    category: 'update',
  },

  add_to_sequence: {
    type: 'add_to_sequence',
    label: 'Ajouter a une sequence',
    description: 'Inscrit le lead dans une sequence email',
    icon: ListPlus,
    requiredConfig: ['sequence_id'],
    optionalConfig: [],
    category: 'workflow',
  },

  send_notification: {
    type: 'send_notification',
    label: 'Envoyer notification',
    description: 'Envoie une notification in-app aux utilisateurs',
    icon: Bell,
    requiredConfig: ['notification_title', 'notification_message'],
    optionalConfig: ['notify_owner', 'notify_user_ids'],
    category: 'communication',
  },

  wait: {
    type: 'wait',
    label: 'Attendre',
    description: 'Ajoute un delai avant l\'action suivante',
    icon: Timer,
    requiredConfig: [],
    optionalConfig: ['wait_minutes', 'wait_hours', 'wait_days'],
    category: 'workflow',
  },

  send_for_signature: {
    type: 'send_for_signature',
    label: 'Envoyer en signature',
    description: 'Envoie un document pour signature electronique via OpenSign',
    icon: FileSignature,
    requiredConfig: ['signature_template_id', 'signer_field'],
    optionalConfig: ['signature_message', 'signature_expires_days'],
    category: 'communication',
  },
}

/**
 * Recupere la definition d'une action par son type
 */
export function getActionDefinition(type: ActionType): ActionDefinition {
  return ACTION_DEFINITIONS[type]
}

/**
 * Recupere la liste des actions disponibles
 */
export function getAvailableActions(): ActionDefinition[] {
  return Object.values(ACTION_DEFINITIONS)
}

/**
 * Recupere les actions par categorie
 */
export function getActionsByCategory(
  category: ActionDefinition['category']
): ActionDefinition[] {
  return Object.values(ACTION_DEFINITIONS).filter(
    (action) => action.category === category
  )
}

/**
 * Recupere les categories d'actions disponibles
 */
export function getActionCategories(): { key: ActionDefinition['category']; label: string }[] {
  return [
    { key: 'communication', label: 'Communication' },
    { key: 'task', label: 'Taches' },
    { key: 'update', label: 'Mise a jour' },
    { key: 'workflow', label: 'Workflow' },
  ]
}

/**
 * Valide qu'une configuration contient tous les champs requis
 */
export function validateActionConfig(
  type: ActionType,
  config: ActionConfig
): { valid: boolean; missingFields: string[] } {
  const definition = ACTION_DEFINITIONS[type]
  const missingFields: string[] = []

  for (const field of definition.requiredConfig) {
    const value = config[field]
    if (value === undefined || value === null || value === '') {
      missingFields.push(field)
    }
  }

  // Validation specifique pour l'action wait: au moins une duree positive requise
  if (type === 'wait') {
    const totalDelay = calculateWaitDelayMinutes(config)
    if (totalDelay <= 0) {
      missingFields.push('wait_duration')
    }
  }

  return {
    valid: missingFields.length === 0,
    missingFields,
  }
}

/**
 * Calcule le delai total en minutes pour une action wait
 */
export function calculateWaitDelayMinutes(config: ActionConfig): number {
  let totalMinutes = 0

  if (config.wait_minutes) {
    totalMinutes += config.wait_minutes
  }
  if (config.wait_hours) {
    totalMinutes += config.wait_hours * 60
  }
  if (config.wait_days) {
    totalMinutes += config.wait_days * 24 * 60
  }

  return totalMinutes
}
