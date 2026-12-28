---
sidebar_position: 13
title: Codes d'erreur
description: Comprendre et resoudre les erreurs de l'API ProspectHub
---

# Codes d'erreur

## C'est quoi un code d'erreur?

Quand quelque chose ne va pas avec votre requete, l'API vous renvoie un **code d'erreur** qui explique le probleme. C'est comme un medecin qui vous donne un diagnostic - une fois que vous savez ce qui ne va pas, vous pouvez corriger!

## Comment lire une erreur?

Chaque erreur contient:
- **Code HTTP** (ex: 400, 401, 404): La categorie generale du probleme
- **Code d'erreur** (ex: VALIDATION_ERROR): Le probleme precis
- **Message**: Une explication en francais
- **Details**: Les informations supplementaires pour corriger

---

## Format des erreurs

Toutes les erreurs suivent ce format:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Le champ email est requis",
    "details": {
      "field": "email",
      "reason": "required"
    }
  }
}
```

## Codes HTTP

| Code | Signification | Description |
|------|---------------|-------------|
| `200` | OK | Requete reussie |
| `201` | Created | Ressource creee |
| `204` | No Content | Suppression reussie |
| `400` | Bad Request | Requete invalide |
| `401` | Unauthorized | Authentification requise |
| `403` | Forbidden | Acces refuse |
| `404` | Not Found | Ressource introuvable |
| `409` | Conflict | Conflit (doublon, etc.) |
| `422` | Unprocessable Entity | Validation echouee |
| `429` | Too Many Requests | Limite atteinte |
| `500` | Internal Server Error | Erreur serveur |
| `503` | Service Unavailable | Maintenance |

## Codes d'erreur detailles

### Authentification

| Code | Message | Solution |
|------|---------|----------|
| `AUTH_REQUIRED` | Authentification requise | Ajoutez le header Authorization |
| `INVALID_TOKEN` | Token invalide ou expire | Regenerez votre API key |
| `TOKEN_EXPIRED` | Token expire | Reconnectez-vous |
| `INSUFFICIENT_PERMISSIONS` | Permissions insuffisantes | Verifiez le role de l'utilisateur |

### Validation

| Code | Message | Solution |
|------|---------|----------|
| `VALIDATION_ERROR` | Erreur de validation | Verifiez les champs requis |
| `INVALID_EMAIL` | Format email invalide | Corrigez le format |
| `INVALID_PHONE` | Format telephone invalide | Utilisez E.164 (+33...) |
| `INVALID_DATE` | Format date invalide | Utilisez ISO 8601 |
| `FIELD_REQUIRED` | Champ requis | Ajoutez le champ manquant |
| `FIELD_TOO_LONG` | Champ trop long | Respectez la limite |
| `INVALID_ENUM` | Valeur non autorisee | Utilisez une valeur valide |

### Ressources

| Code | Message | Solution |
|------|---------|----------|
| `RESOURCE_NOT_FOUND` | Ressource introuvable | Verifiez l'ID |
| `RESOURCE_DELETED` | Ressource supprimee | La ressource n'existe plus |
| `DUPLICATE_ENTRY` | Doublon detecte | L'email ou ID existe deja |
| `RESOURCE_LOCKED` | Ressource verrouillee | Attendez ou contactez l'admin |

### Operations

| Code | Message | Solution |
|------|---------|----------|
| `OPERATION_FAILED` | Operation echouee | Reessayez ou contactez le support |
| `QUOTA_EXCEEDED` | Quota depasse | Passez au plan superieur |
| `RATE_LIMIT_EXCEEDED` | Trop de requetes | Attendez et reessayez |
| `MAINTENANCE_MODE` | Maintenance en cours | Reessayez plus tard |

### Integrations

| Code | Message | Solution |
|------|---------|----------|
| `INTEGRATION_ERROR` | Erreur d'integration | Verifiez la configuration |
| `WEBHOOK_FAILED` | Webhook echoue | Verifiez l'URL et le serveur |
| `OAUTH_ERROR` | Erreur OAuth | Reconnectez le service |
| `EXTERNAL_API_ERROR` | API externe en erreur | Reessayez plus tard |

## Gestion des erreurs

### Exemple en JavaScript

```javascript
async function safeApiCall(endpoint, options) {
  try {
    const response = await fetch(endpoint, options);
    
    if (!response.ok) {
      const error = await response.json();
      
      switch (error.error.code) {
        case 'AUTH_REQUIRED':
        case 'INVALID_TOKEN':
          // Redirect to login
          redirectToLogin();
          break;
          
        case 'RATE_LIMIT_EXCEEDED':
          // Wait and retry
          const retryAfter = response.headers.get('Retry-After');
          await sleep(retryAfter * 1000);
          return safeApiCall(endpoint, options);
          
        case 'VALIDATION_ERROR':
          // Show validation message
          showValidationError(error.error.details);
          break;
          
        default:
          // Generic error
          showError(error.error.message);
      }
      
      throw error;
    }
    
    return response.json();
  } catch (err) {
    if (err.name === 'TypeError') {
      // Network error
      showError('Connexion impossible. Verifiez votre reseau.');
    }
    throw err;
  }
}
```

### Exemple en Python

```python
import requests
from time import sleep

class ApiError(Exception):
    def __init__(self, code, message, details=None):
        self.code = code
        self.message = message
        self.details = details

def api_call(method, endpoint, **kwargs):
    response = requests.request(method, endpoint, **kwargs)
    
    if response.status_code == 429:
        retry_after = int(response.headers.get('Retry-After', 60))
        sleep(retry_after)
        return api_call(method, endpoint, **kwargs)
    
    if not response.ok:
        error = response.json().get('error', {})
        raise ApiError(
            code=error.get('code'),
            message=error.get('message'),
            details=error.get('details')
        )
    
    return response.json()
```

## Support

Si vous rencontrez une erreur non documentee:

1. Notez le `request_id` dans les headers de reponse
2. Contactez support@urcrm.fr avec:
   - Le `request_id`
   - L'endpoint appele
   - Le body de la requete (sans donnees sensibles)
   - L'erreur recue

Nous repondons sous 24h ouvrables.
