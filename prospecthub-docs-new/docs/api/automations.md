---
sidebar_position: 7
title: Automations API
description: Creer et gerer vos workflows automatises via l'API ProspectHub
---

# API Automations

## C'est quoi une automation?

Une **automation** (ou workflow automatise) execute des actions automatiquement quand quelque chose se passe. C'est comme avoir un assistant qui travaille 24h/24!

**Exemple:** Quand un nouveau lead arrive → Envoyer un email de bienvenue → Creer une tache de suivi pour le commercial.

## A quoi sert l'API Automations?

| Situation | Comment l'API aide |
|-----------|-------------------|
| Integration CRM | Creer des automations quand des evenements arrivent dans un autre outil |
| Workflows complexes | Programmer des automations avec plusieurs conditions |
| Synchronisation | Activer/desactiver des workflows selon des regles externes |
| Monitoring | Surveiller l'execution de vos automations |

---

## Concepts

Une automation est composee de:
- **Trigger** - Evenement declencheur (nouveau lead, deal cree, etc.)
- **Conditions** - Filtres optionnels (statut, tags, etc.)
- **Actions** - Operations a executer (email, notification, mise a jour)

## Endpoints

### Lister les automations

```http
GET /api/v1/automations
```

**Parametres query:**

| Param | Type | Description |
|-------|------|-------------|
| page | number | Page (defaut: 1) |
| limit | number | Limite par page (defaut: 20) |
| status | string | `active`, `paused`, `draft` |
| trigger_type | string | Type de declencheur |

**Reponse:**

```json
{
  "data": [
    {
      "id": "auto_abc123",
      "name": "Bienvenue nouveau lead",
      "description": "Envoie un email de bienvenue",
      "status": "active",
      "trigger": {
        "type": "lead.created",
        "config": {}
      },
      "runs_count": 1234,
      "last_run_at": "2027-01-25T10:00:00Z",
      "created_at": "2027-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 12
  }
}
```

### Creer une automation

```http
POST /api/v1/automations
```

**Body:**

```json
{
  "name": "Relance apres 7 jours",
  "description": "Relance automatique des leads inactifs",
  "trigger": {
    "type": "lead.inactive",
    "config": {
      "days": 7
    }
  },
  "conditions": [
    {
      "field": "status",
      "operator": "equals",
      "value": "new"
    }
  ],
  "actions": [
    {
      "type": "send_email",
      "config": {
        "template_id": "tpl_abc123",
        "delay_hours": 0
      }
    },
    {
      "type": "update_field",
      "config": {
        "field": "status",
        "value": "contacted"
      }
    }
  ]
}
```

### Types de triggers

| Type | Description |
|------|-------------|
| `lead.created` | Nouveau lead cree |
| `lead.updated` | Lead mis a jour |
| `lead.inactive` | Lead inactif depuis X jours |
| `deal.created` | Nouveau deal cree |
| `deal.stage_changed` | Deal change d'etape |
| `deal.won` | Deal gagne |
| `deal.lost` | Deal perdu |
| `form.submitted` | Formulaire soumis |
| `email.opened` | Email ouvert |
| `email.clicked` | Lien clique |

### Types d'actions

| Type | Description |
|------|-------------|
| `send_email` | Envoyer un email |
| `send_notification` | Notification in-app |
| `update_field` | Mettre a jour un champ |
| `add_tag` | Ajouter un tag |
| `remove_tag` | Supprimer un tag |
| `assign_owner` | Assigner a un utilisateur |
| `create_task` | Creer une tache |
| `webhook` | Appeler un webhook |
| `wait` | Attendre X heures/jours |

### Recuperer une automation

```http
GET /api/v1/automations/:id
```

### Mettre a jour

```http
PATCH /api/v1/automations/:id
```

### Supprimer

```http
DELETE /api/v1/automations/:id
```

### Activer une automation

```http
POST /api/v1/automations/:id/activate
```

### Mettre en pause

```http
POST /api/v1/automations/:id/pause
```

### Historique des executions

```http
GET /api/v1/automations/:id/runs
```

**Reponse:**

```json
{
  "data": [
    {
      "id": "run_xyz789",
      "automation_id": "auto_abc123",
      "status": "completed",
      "trigger_entity": {
        "type": "lead",
        "id": "lead_123"
      },
      "actions_executed": 2,
      "started_at": "2027-01-25T10:00:00Z",
      "completed_at": "2027-01-25T10:00:05Z"
    }
  ]
}
```

### Tester une automation

```http
POST /api/v1/automations/:id/test
```

Execute l'automation sur un enregistrement de test sans consequences reelles.

**Body:**

```json
{
  "entity_type": "lead",
  "entity_id": "lead_abc123"
}
```
