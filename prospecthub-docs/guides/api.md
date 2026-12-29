# API ProspectHub

Ce guide explique comment utiliser l'API ProspectHub pour integrer votre CRM avec d'autres applications.

## Obtenir une cle API

1. Accedez a **Parametres > Integrations > Cles API**
2. Cliquez sur **Nouvelle cle API**
3. Donnez un nom a votre cle (ex: "Integration Zapier")
4. Selectionnez les permissions:
   - `read` - Lecture seule
   - `write` - Lecture et ecriture
   - `admin` - Acces complet
5. Cliquez sur **Generer**
6. **Copiez immediatement la cle** - elle ne sera plus affichee

## Authentification

Toutes les requetes API doivent inclure votre cle dans le header `Authorization`:

```bash
curl -X GET "https://app.prospecthub.com/api/leads" \
  -H "Authorization: Bearer sk_live_votre_cle_api"
```

## Endpoints principaux

### Leads

| Methode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/leads` | Liste tous les leads |
| POST | `/api/leads/import` | Importer des leads (CSV) |
| POST | `/api/leads/unlock` | Debloquer des leads |
| DELETE | `/api/leads/delete-import` | Supprimer un import |

**Exemple - Importer des leads:**
```bash
curl -X POST "https://app.prospecthub.com/api/leads/import" \
  -H "Authorization: Bearer sk_live_votre_cle" \
  -H "Content-Type: application/json" \
  -d '{
    "leads": [
      {
        "first_name": "Jean",
        "last_name": "Dupont",
        "email": "jean.dupont@exemple.com",
        "phone": "0612345678",
        "company_name": "ACME Corp",
        "source": "api_import"
      }
    ]
  }'
```

### Deals

| Methode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/deals` | Liste tous les deals |
| POST | `/api/deals` | Creer un deal |
| GET | `/api/deals/[id]` | Detail d'un deal |
| PATCH | `/api/deals/[id]` | Modifier un deal |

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

Configurez des webhooks pour etre notifie en temps reel des evenements.

### Evenements disponibles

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

### Configuration

1. Accedez a **Parametres > Integrations > Cles API**
2. Section **Webhooks**, cliquez sur **Nouveau webhook**
3. Entrez l'URL de votre endpoint
4. Selectionnez les evenements a ecouter
5. Cliquez sur **Creer**

### Format du payload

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

- **100 requetes/minute** pour les cles standard
- **1000 requetes/minute** pour les cles Premium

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

1. **Ne partagez jamais vos cles API** - Gardez-les secretes
2. **Utilisez des cles separees** pour chaque integration
3. **Implementez la gestion d'erreurs** dans vos scripts
4. **Respectez les rate limits** pour eviter les blocages
5. **Verifiez les signatures** des webhooks entrants
