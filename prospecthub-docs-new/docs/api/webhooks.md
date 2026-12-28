---
sidebar_position: 11
title: Webhooks API
description: Recevoir des notifications en temps reel quand quelque chose se passe dans ProspectHub
---

# Webhooks

## C'est quoi un webhook?

Un **webhook** est une notification automatique envoyee a votre serveur quand quelque chose se passe. Au lieu de demander "y a-t-il du nouveau?" toutes les 5 secondes, ProspectHub vous previent instantanement!

**Exemple concret:**
1. Un nouveau lead est cree dans ProspectHub
2. ProspectHub envoie immediatement un message a votre serveur
3. Votre serveur recoit l'info et peut agir (envoyer un SMS, notifier Slack, etc.)

## A quoi servent les webhooks?

| Situation | Comment le webhook aide |
|-----------|------------------------|
| Notification Slack | Recevoir un message Slack quand un deal est gagne |
| Synchronisation CRM | Mettre a jour votre autre CRM quand un lead change |
| SMS automatique | Envoyer un SMS au commercial quand un formulaire est soumis |
| Dashboard temps reel | Mettre a jour vos graphiques instantanement |

---

## Configuration

### Lister les webhooks

```http
GET /api/v1/webhooks
```

**Reponse:**

```json
{
  "data": [
    {
      "id": "wh_abc123",
      "url": "https://example.com/webhooks/urcrm",
      "events": ["lead.created", "deal.won"],
      "status": "active",
      "secret": "whsec_...",
      "created_at": "2027-01-01T00:00:00Z",
      "last_triggered_at": "2027-01-25T10:00:00Z"
    }
  ]
}
```

### Creer un webhook

```http
POST /api/v1/webhooks
```

**Body:**

```json
{
  "url": "https://example.com/webhooks/urcrm",
  "events": ["lead.created", "lead.updated", "deal.created", "deal.won"]
}
```

**Reponse:**

```json
{
  "id": "wh_xyz789",
  "url": "https://example.com/webhooks/urcrm",
  "events": ["lead.created", "lead.updated", "deal.created", "deal.won"],
  "status": "active",
  "secret": "whsec_a1b2c3d4e5f6..."
}
```

:::tip
Conservez le `secret` en securite. Il est utilise pour verifier la signature des webhooks.
:::

### Mettre a jour

```http
PATCH /api/v1/webhooks/:id
```

### Supprimer

```http
DELETE /api/v1/webhooks/:id
```

### Tester un webhook

```http
POST /api/v1/webhooks/:id/test
```

Envoie un evenement de test a l'URL configuree.

## Evenements disponibles

### Leads

| Evenement | Description |
|-----------|-------------|
| `lead.created` | Nouveau lead cree |
| `lead.updated` | Lead mis a jour |
| `lead.deleted` | Lead supprime |
| `lead.converted` | Lead converti en deal |
| `lead.assigned` | Lead assigne a un utilisateur |

### Deals

| Evenement | Description |
|-----------|-------------|
| `deal.created` | Nouveau deal cree |
| `deal.updated` | Deal mis a jour |
| `deal.stage_changed` | Deal change d'etape |
| `deal.won` | Deal gagne |
| `deal.lost` | Deal perdu |
| `deal.deleted` | Deal supprime |

### Companies

| Evenement | Description |
|-----------|-------------|
| `company.created` | Nouvelle entreprise |
| `company.updated` | Entreprise mise a jour |
| `company.deleted` | Entreprise supprimee |

### Formulaires

| Evenement | Description |
|-----------|-------------|
| `form.submitted` | Formulaire soumis |

### Utilisateurs

| Evenement | Description |
|-----------|-------------|
| `user.invited` | Utilisateur invite |
| `user.joined` | Utilisateur a rejoint |
| `user.deactivated` | Utilisateur desactive |

## Format du payload

Chaque webhook envoie un payload JSON:

```json
{
  "id": "evt_abc123xyz",
  "type": "lead.created",
  "created_at": "2027-01-25T14:30:00Z",
  "data": {
    "id": "lead_xyz789",
    "email": "prospect@example.com",
    "first_name": "Jean",
    "last_name": "Dupont",
    "company": "Acme Corp",
    "status": "new",
    "created_at": "2027-01-25T14:30:00Z"
  },
  "previous_data": null
}
```

Pour les evenements `*.updated`, `previous_data` contient les anciennes valeurs.

## Verification de signature

Chaque requete webhook inclut un header `X-Webhook-Signature`:

```
X-Webhook-Signature: sha256=a1b2c3d4e5f6...
```

**Verification en Node.js:**

```javascript
const crypto = require('crypto');

function verifyWebhook(payload, signature, secret) {
  const expected = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
  
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(`sha256=${expected}`)
  );
}
```

## Retry policy

En cas d'echec (timeout, erreur 5xx), nous reessayons:

| Tentative | Delai |
|-----------|-------|
| 1 | Immediat |
| 2 | 1 minute |
| 3 | 5 minutes |
| 4 | 30 minutes |
| 5 | 2 heures |

Apres 5 echecs consecutifs, le webhook est automatiquement desactive.

## Historique des deliveries

```http
GET /api/v1/webhooks/:id/deliveries
```

**Reponse:**

```json
{
  "data": [
    {
      "id": "del_abc123",
      "event_type": "lead.created",
      "status": "success",
      "response_code": 200,
      "response_time_ms": 145,
      "attempts": 1,
      "created_at": "2027-01-25T14:30:00Z"
    },
    {
      "id": "del_xyz789",
      "event_type": "deal.won",
      "status": "failed",
      "response_code": 500,
      "error": "Internal Server Error",
      "attempts": 3,
      "created_at": "2027-01-25T10:00:00Z"
    }
  ]
}
```
