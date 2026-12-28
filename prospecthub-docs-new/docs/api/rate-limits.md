---
sidebar_position: 12
title: Limites et quotas
description: Comprendre les limites de requetes et comment les gerer
---

# Limites et quotas

## C'est quoi une limite de requetes?

Une **limite de requetes** (ou rate limit) est le nombre maximum de demandes que vous pouvez faire a l'API par minute ou par jour. C'est comme une file d'attente - si vous en faites trop d'un coup, l'API vous demande d'attendre.

## Pourquoi il y a des limites?

- **Proteger les serveurs**: Eviter qu'une application bugguee ne surcharge tout le systeme
- **Equite**: Garantir que tous les clients ont un acces correct
- **Securite**: Detecter les comportements anormaux (attaques, etc.)

---

## Limites de requetes

Les limites varient selon votre plan:

| Plan | Requetes/minute | Requetes/jour |
|------|-----------------|---------------|
| Free | 60 | 1 000 |
| Starter | 120 | 10 000 |
| Business | 300 | 50 000 |
| Enterprise | 1 000 | Illimite |

## Headers de reponse

Chaque reponse inclut des headers indiquant votre consommation:

```
X-RateLimit-Limit: 300
X-RateLimit-Remaining: 287
X-RateLimit-Reset: 1706190000
```

| Header | Description |
|--------|-------------|
| `X-RateLimit-Limit` | Nombre max de requetes par minute |
| `X-RateLimit-Remaining` | Requetes restantes |
| `X-RateLimit-Reset` | Timestamp UNIX du reset |

## Depassement de limite

Quand la limite est atteinte, l'API retourne:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 32
```

```json
{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Limite de requetes atteinte. Reessayez dans 32 secondes.",
    "retry_after": 32
  }
}
```

## Bonnes pratiques

### Implementer un backoff exponentiel

```javascript
async function apiCallWithRetry(fn, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (error.status === 429) {
        const retryAfter = error.headers['retry-after'] || Math.pow(2, i);
        await sleep(retryAfter * 1000);
      } else {
        throw error;
      }
    }
  }
  throw new Error('Max retries exceeded');
}
```

### Utiliser la pagination

Plutot que de recuperer toutes les donnees d'un coup:

```javascript
// Mauvais - peut depasser les limites
const allLeads = await api.get('/leads?limit=10000');

// Bon - pagination efficace
async function* getAllLeads() {
  let page = 1;
  while (true) {
    const response = await api.get(`/leads?page=${page}&limit=100`);
    yield* response.data;
    if (page >= response.pagination.total_pages) break;
    page++;
  }
}
```

### Utiliser les webhooks

Pour les mises a jour en temps reel, privilegiez les webhooks plutot que le polling:

```javascript
// Mauvais - polling toutes les 10 secondes
setInterval(async () => {
  const leads = await api.get('/leads?updated_since=...');
}, 10000);

// Bon - webhook
app.post('/webhooks/urcrm', (req, res) => {
  const { type, data } = req.body;
  if (type === 'lead.created') {
    processNewLead(data);
  }
  res.sendStatus(200);
});
```

### Mettre en cache les reponses

```javascript
const cache = new Map();
const CACHE_TTL = 60000; // 1 minute

async function getCachedUser(userId) {
  const cacheKey = `user:${userId}`;
  const cached = cache.get(cacheKey);
  
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }
  
  const user = await api.get(`/users/${userId}`);
  cache.set(cacheKey, { data: user, timestamp: Date.now() });
  return user;
}
```

## Quotas par ressource

Certaines operations ont des limites specifiques:

| Operation | Limite |
|-----------|--------|
| Envoi d'emails | 500/heure (Starter), 2000/heure (Business) |
| Import CSV | 10 000 lignes/fichier |
| Export | 1 par 5 minutes |
| Enrichissement | Selon credits disponibles |
| Webhooks | 10 endpoints max |

## Surveillance

### Verifier votre consommation

```http
GET /api/v1/account/usage
```

**Reponse:**

```json
{
  "current_period": {
    "start": "2027-01-01T00:00:00Z",
    "end": "2027-01-31T23:59:59Z"
  },
  "api_calls": {
    "used": 15420,
    "limit": 50000,
    "percentage": 30.8
  },
  "emails_sent": {
    "used": 1250,
    "limit": 10000
  },
  "storage_mb": {
    "used": 245,
    "limit": 1000
  },
  "enrichment_credits": {
    "used": 89,
    "remaining": 411
  }
}
```

## Augmenter vos limites

Pour des besoins specifiques, contactez-nous:

- **Plan Enterprise**: Limites personnalisees
- **API dediee**: Infrastructure separee pour gros volumes
- **Support prioritaire**: File d'attente dediee

Contactez sales@urcrm.fr pour discuter de vos besoins.
