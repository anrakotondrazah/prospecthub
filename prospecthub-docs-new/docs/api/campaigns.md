---
sidebar_position: 6
title: Campaigns API
description: Creer et gerer vos campagnes d'emailing via l'API ProspectHub
---

# API Campagnes

## C'est quoi une campagne?

Une **campagne** est l'envoi d'un meme email a plusieurs personnes en meme temps, avec personnalisation automatique. C'est comme envoyer 1000 lettres individuelles en un clic!

## A quoi sert l'API Campaigns?

| Situation | Comment l'API aide |
|-----------|-------------------|
| Newsletter automatique | Envoyer chaque semaine sans intervention manuelle |
| Integration site web | Declencher une campagne quand quelqu'un s'inscrit |
| Synchronisation outils | Lier vos campagnes a un autre outil marketing |
| Rapports personnalises | Recuperer les stats pour vos tableaux de bord |

---

## Endpoints

### Lister les campagnes

```http
GET /api/v1/campaigns
```

**Parametres query:**

| Param | Type | Description |
|-------|------|-------------|
| page | number | Page (defaut: 1) |
| limit | number | Limite par page (defaut: 20, max: 100) |
| status | string | Filtrer par statut: `draft`, `scheduled`, `active`, `paused`, `completed` |
| type | string | Type de campagne: `email`, `sequence`, `outbound` |

**Reponse:**

```json
{
  "data": [
    {
      "id": "camp_abc123",
      "name": "Campagne Q1 2027",
      "type": "email",
      "status": "active",
      "subject": "Decouvrez nos nouvelles fonctionnalites",
      "recipients_count": 1250,
      "sent_count": 980,
      "opened_count": 342,
      "clicked_count": 89,
      "created_at": "2027-01-15T10:30:00Z",
      "scheduled_at": "2027-01-20T09:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "total_pages": 3
  }
}
```

### Creer une campagne

```http
POST /api/v1/campaigns
```

**Body:**

```json
{
  "name": "Campagne Prospection",
  "type": "email",
  "subject": "Bonjour `{{first_name}}`, decouvrez urcrm",
  "content": "<html>...</html>",
  "from_name": "Equipe urcrm",
  "from_email": "contact@urcrm.fr",
  "reply_to": "support@urcrm.fr",
  "list_ids": ["list_abc123", "list_def456"],
  "scheduled_at": "2027-02-01T09:00:00Z"
}
```

**Reponse:** `201 Created`

```json
{
  "id": "camp_xyz789",
  "name": "Campagne Prospection",
  "type": "email",
  "status": "draft",
  "created_at": "2027-01-25T14:00:00Z"
}
```

### Recuperer une campagne

```http
GET /api/v1/campaigns/:id
```

**Reponse:**

```json
{
  "id": "camp_abc123",
  "name": "Campagne Q1 2027",
  "type": "email",
  "status": "active",
  "subject": "Decouvrez nos nouvelles fonctionnalites",
  "content": "<html>...</html>",
  "from_name": "Equipe urcrm",
  "from_email": "contact@urcrm.fr",
  "recipients_count": 1250,
  "stats": {
    "sent": 980,
    "delivered": 965,
    "opened": 342,
    "clicked": 89,
    "bounced": 15,
    "unsubscribed": 3
  },
  "created_at": "2027-01-15T10:30:00Z",
  "updated_at": "2027-01-20T09:00:00Z"
}
```

### Mettre a jour une campagne

```http
PATCH /api/v1/campaigns/:id
```

**Body:**

```json
{
  "name": "Campagne Q1 2027 - MAJ",
  "subject": "Nouveau sujet"
}
```

:::caution
Seules les campagnes en statut `draft` peuvent etre modifiees.
:::

### Supprimer une campagne

```http
DELETE /api/v1/campaigns/:id
```

**Reponse:** `204 No Content`

### Envoyer une campagne

```http
POST /api/v1/campaigns/:id/send
```

Lance l'envoi immediat de la campagne.

**Reponse:**

```json
{
  "id": "camp_abc123",
  "status": "active",
  "sending_started_at": "2027-01-25T15:00:00Z"
}
```

### Mettre en pause

```http
POST /api/v1/campaigns/:id/pause
```

### Reprendre l'envoi

```http
POST /api/v1/campaigns/:id/resume
```

### Statistiques detaillees

```http
GET /api/v1/campaigns/:id/stats
```

**Reponse:**

```json
{
  "overview": {
    "sent": 980,
    "delivered": 965,
    "delivery_rate": 98.5,
    "opened": 342,
    "open_rate": 35.4,
    "clicked": 89,
    "click_rate": 9.2,
    "bounced": 15,
    "bounce_rate": 1.5,
    "unsubscribed": 3
  },
  "timeline": [
    {
      "date": "2027-01-20",
      "sent": 500,
      "opened": 180,
      "clicked": 45
    }
  ],
  "top_links": [
    {
      "url": "https://urcrm.fr/demo",
      "clicks": 45,
      "unique_clicks": 38
    }
  ]
}
```
