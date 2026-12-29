# API ProspectHub

Ce guide explique comment utiliser l'API ProspectHub pour integrer votre CRM avec d'autres applications.

## Obtenir une cle API

> **Note:** La generation de cles API n'est pas encore disponible. Cette fonctionnalite est prevue pour une prochaine version.

Pour le moment, l'API utilise l'authentification par session (cookies Supabase). Les appels API doivent etre effectues depuis une session authentifiee dans le navigateur.

## Authentification

L'API utilise l'authentification par session Supabase. Les requetes doivent etre effectuees depuis une session authentifiee (navigateur avec cookies de session).

> **Important:** L'authentification par cle API Bearer n'est pas encore implementee. Les exemples curl ci-dessous ne fonctionneront pas sans session active.

## Endpoints principaux

### Leads

| Methode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/leads/import` | Importer des leads (CSV/JSON) |
| POST | `/api/leads/unlock` | Debloquer des leads |
| DELETE | `/api/leads/delete-import` | Supprimer un import |

**Exemple - Importer des leads (depuis l'interface):**

L'import de leads se fait principalement via l'interface utilisateur:
1. Accedez a **Leads**
2. Cliquez sur **Importer**
3. Selectionnez votre fichier CSV
4. Mappez les colonnes
5. Lancez l'import

L'import detecte automatiquement les doublons (nom + prenom + entreprise) et met a jour les coordonnees si necessaire.

### Deals

| Methode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/deals` | Liste tous les deals |
| POST | `/api/deals` | Creer un deal |
| GET | `/api/deals/[id]` | Detail d'un deal |
| PUT | `/api/deals/[id]` | Modifier un deal |

### Automations

| Methode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/automations` | Liste des automations |
| POST | `/api/automations` | Creer une automation |
| POST | `/api/automations/[id]/toggle` | Activer/desactiver |
| GET | `/api/automations/[id]/logs` | Historique d'execution |

### Autres endpoints

- `/api/campaigns` - Gestion des campagnes
- `/api/forms` - Formulaires
- `/api/quotes` - Devis
- `/api/tickets` - Support tickets
- `/api/templates` - Templates d'emails
- `/api/sequences` - Sequences d'emails

## Webhooks

> **Note:** La configuration des webhooks n'est pas encore disponible. Cette fonctionnalite est prevue pour une prochaine version.

### Evenements prevus

| Evenement | Description |
|-----------|-------------|
| `contact.created` | Contact cree |
| `contact.updated` | Contact modifie |
| `deal.created` | Deal cree |
| `deal.won` | Deal gagne |
| `deal.lost` | Deal perdu |
| `deal.stage_changed` | Deal change de phase |
| `task.completed` | Tache terminee |
| `quote.sent` | Devis envoye |
| `quote.accepted` | Devis accepte |

### Format du payload (prevu)

```json
{
  "event": "deal.won",
  "timestamp": "2026-12-29T10:30:00Z",
  "data": {
    "id": 123,
    "name": "Contrat ACME",
    "amount": 15000,
    "contact_id": 456
  }
}
```

## Rate Limiting

- **100 requetes/minute** pour les comptes standard
- **1000 requetes/minute** pour les comptes Premium

En cas de depassement, vous recevrez une reponse `429 Too Many Requests`.

## Codes d'erreur

| Code | Signification |
|------|---------------|
| 200 | Succes |
| 201 | Creation reussie |
| 400 | Requete invalide |
| 401 | Non authentifie |
| 403 | Acces refuse |
| 404 | Ressource non trouvee |
| 429 | Trop de requetes |
| 500 | Erreur serveur |

## Bonnes pratiques

1. **Utilisez l'interface** pour les operations courantes
2. **Implementez la gestion d'erreurs** dans vos scripts
3. **Respectez les rate limits** pour eviter les blocages
