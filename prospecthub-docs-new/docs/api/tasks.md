---
sidebar_position: 9
title: Tasks API
description: Creer et gerer les taches de votre equipe via l'API ProspectHub
---

# API Taches

## C'est quoi une tache?

Une **tache** est une action a faire, avec une date limite et un responsable. C'est votre to-do list professionnelle integree a vos leads et deals!

**Exemples:**
- "Appeler Jean Dupont demain a 10h"
- "Envoyer la proposition a Acme Corp avant vendredi"
- "Faire le suivi du deal TechStartup"

## A quoi sert l'API Tasks?

| Situation | Comment l'API aide |
|-----------|-------------------|
| Synchronisation calendrier | Creer des taches depuis Google Calendar ou Outlook |
| App mobile | Gerer les taches de votre equipe depuis une app |
| Automatisation | Creer des taches automatiquement apres certains evenements |
| Rapports | Suivre la productivite de votre equipe |

---

## Endpoints

### Lister les taches

```http
GET /api/v1/tasks
```

**Parametres query:**

| Param | Type | Description |
|-------|------|-------------|
| page | number | Page (defaut: 1) |
| limit | number | Limite par page (defaut: 20) |
| status | string | `pending`, `completed`, `overdue` |
| assignee_id | string | ID de l'utilisateur assigne |
| due_date_from | string | Date debut (ISO 8601) |
| due_date_to | string | Date fin (ISO 8601) |
| entity_type | string | `lead`, `deal`, `company` |
| entity_id | string | ID de l'entite associee |

**Reponse:**

```json
{
  "data": [
    {
      "id": "task_abc123",
      "title": "Appeler Jean Dupont",
      "description": "Faire le point sur la proposition",
      "status": "pending",
      "priority": "high",
      "due_date": "2027-01-26T10:00:00Z",
      "assignee": {
        "id": "user_xyz789",
        "name": "Marie Martin",
        "avatar_url": "https://..."
      },
      "entity": {
        "type": "deal",
        "id": "deal_123",
        "name": "Contrat Acme Corp"
      },
      "created_at": "2027-01-20T14:00:00Z",
      "completed_at": null
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 45
  }
}
```

### Creer une tache

```http
POST /api/v1/tasks
```

**Body:**

```json
{
  "title": "Envoyer proposition commerciale",
  "description": "Inclure les options premium",
  "priority": "high",
  "due_date": "2027-01-27T14:00:00Z",
  "assignee_id": "user_xyz789",
  "entity_type": "deal",
  "entity_id": "deal_123",
  "reminder": {
    "enabled": true,
    "minutes_before": 30
  }
}
```

**Priorites disponibles:**

| Valeur | Description |
|--------|-------------|
| `low` | Basse priorite |
| `medium` | Priorite normale |
| `high` | Haute priorite |
| `urgent` | Urgent |

### Recuperer une tache

```http
GET /api/v1/tasks/:id
```

### Mettre a jour

```http
PATCH /api/v1/tasks/:id
```

**Body:**

```json
{
  "title": "Nouveau titre",
  "due_date": "2027-01-28T10:00:00Z",
  "priority": "medium"
}
```

### Supprimer une tache

```http
DELETE /api/v1/tasks/:id
```

### Marquer comme terminee

```http
POST /api/v1/tasks/:id/complete
```

**Reponse:**

```json
{
  "id": "task_abc123",
  "status": "completed",
  "completed_at": "2027-01-26T09:45:00Z",
  "completed_by": {
    "id": "user_xyz789",
    "name": "Marie Martin"
  }
}
```

### Rouvrir une tache

```http
POST /api/v1/tasks/:id/reopen
```

### Taches en retard

```http
GET /api/v1/tasks/overdue
```

Retourne toutes les taches dont la date d'echeance est passee.

### Taches du jour

```http
GET /api/v1/tasks/today
```

Retourne les taches dues aujourd'hui pour l'utilisateur connecte.

### Statistiques

```http
GET /api/v1/tasks/stats
```

**Reponse:**

```json
{
  "total": 156,
  "pending": 45,
  "completed": 108,
  "overdue": 3,
  "completion_rate": 69.2,
  "average_completion_time_hours": 18.5,
  "by_priority": {
    "urgent": 2,
    "high": 15,
    "medium": 20,
    "low": 8
  }
}
```
