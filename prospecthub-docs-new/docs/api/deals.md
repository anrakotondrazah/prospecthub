---
sidebar_position: 4
title: Deals API
description: Gerer vos opportunites commerciales via l'API ProspectHub
---

# Deals API

## C'est quoi un Deal?

Un **deal** (ou opportunite) represente une vente potentielle en cours. C'est quand un lead devient serieux et que vous commencez a negocier.

Pensez-y comme un "panier" qui avance dans votre processus de vente:

```
Nouveau → Contact → Proposition → Negociation → Gagne ou Perdu
```

## A quoi sert l'API Deals?

| Situation | Comment l'API aide |
|-----------|-------------------|
| Lead qualifie | Creer automatiquement un deal quand un lead atteint un certain score |
| CRM externe | Synchroniser les opportunites avec votre outil existant |
| Tableau de bord | Afficher vos deals en cours sur un ecran de suivi |
| Rapports | Calculer vos previsions de ventes |

---

## Lister tous les deals

### C'est quoi?
Recuperer la liste de toutes vos opportunites commerciales avec leurs montants et etapes.

### Requete

```bash
GET /v1/deals
```

### Exemple complet

```bash
curl -X GET "https://api.prospecthub.fr/v1/deals" \
  -H "Authorization: Bearer VOTRE_CLE_API"
```

### Exemple JavaScript

```javascript
const response = await fetch('https://api.prospecthub.fr/v1/deals', {
  headers: {
    'Authorization': 'Bearer VOTRE_CLE_API'
  }
});
const deals = await response.json();

console.log('Nombre de deals:', deals.meta.total);
console.log('Montant total:', deals.meta.totalAmount, 'EUR');
```

### Reponse

```json
{
  "data": [
    {
      "id": "deal_abc123",
      "name": "Contrat SaaS Acme Corp",
      "amount": 15000,
      "currency": "EUR",
      "stage": "proposal",
      "probability": 60,
      "expectedCloseDate": "2027-02-15",
      "lead": {
        "id": "lead_xyz789",
        "firstName": "Marie",
        "lastName": "Dupont",
        "email": "marie@acme.fr"
      },
      "company": {
        "id": "comp_456",
        "name": "Acme Corp"
      },
      "owner": {
        "id": "user_123",
        "name": "Thomas Martin"
      },
      "createdAt": "2026-12-01T10:00:00Z",
      "updatedAt": "2026-12-20T14:30:00Z"
    }
  ],
  "meta": {
    "total": 25,
    "totalAmount": 450000,
    "page": 1
  }
}
```

### Filtrer les deals

```bash
# Deals a l'etape "proposal"
GET /v1/deals?stage=proposal

# Deals de plus de 10000 EUR
GET /v1/deals?amountMin=10000

# Deals qui doivent clore ce mois
GET /v1/deals?closeMonth=2027-01

# Deals d'un commercial specifique
GET /v1/deals?ownerId=user_123
```

### Parametres disponibles

| Parametre | Type | Description | Exemple |
|-----------|------|-------------|---------|
| `stage` | string | Etape du pipeline | `new`, `proposal`, `negotiation`, `won`, `lost` |
| `amountMin` | number | Montant minimum | `10000` |
| `amountMax` | number | Montant maximum | `50000` |
| `ownerId` | string | ID du commercial | `user_123` |
| `companyId` | string | ID de l'entreprise | `comp_456` |
| `closeMonth` | string | Mois de cloture prevu | `2027-01` |
| `probability` | number | Probabilite minimum | `50` |
| `page` | number | Page de resultats | `1` |
| `limit` | number | Resultats par page | `20` |

---

## Creer un deal

### C'est quoi?
Creer une nouvelle opportunite commerciale.

### Pourquoi l'utiliser?
- Quand un lead est qualifie et pret pour une proposition
- Pour automatiser la creation de deals depuis un formulaire de demande de devis
- Pour synchroniser avec un autre CRM

### Comment faire?

**Etape 1:** Preparez les informations du deal

**Etape 2:** Envoyez la requete avec les donnees

### Requete

```bash
POST /v1/deals
```

### Exemple complet

```bash
curl -X POST "https://api.prospecthub.fr/v1/deals" \
  -H "Authorization: Bearer VOTRE_CLE_API" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Contrat annuel TechStartup",
    "amount": 25000,
    "currency": "EUR",
    "stage": "new",
    "expectedCloseDate": "2027-03-31",
    "leadId": "lead_abc123",
    "ownerId": "user_456",
    "notes": "Contact tres interesse, budget valide"
  }'
```

### Exemple JavaScript

```javascript
const newDeal = {
  name: "Contrat annuel TechStartup",
  amount: 25000,
  currency: "EUR",
  stage: "new",
  expectedCloseDate: "2027-03-31",
  leadId: "lead_abc123"
};

const response = await fetch('https://api.prospecthub.fr/v1/deals', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer VOTRE_CLE_API',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(newDeal)
});

const deal = await response.json();
console.log('Deal cree:', deal.id);
console.log('Montant:', deal.amount, deal.currency);
```

### Reponse

```json
{
  "id": "deal_new789",
  "name": "Contrat annuel TechStartup",
  "amount": 25000,
  "currency": "EUR",
  "stage": "new",
  "probability": 10,
  "expectedCloseDate": "2027-03-31",
  "createdAt": "2026-12-28T15:00:00Z"
}
```

### Champs disponibles

| Champ | Type | Obligatoire | Description |
|-------|------|-------------|-------------|
| `name` | string | Oui | Nom du deal (ex: "Contrat SaaS Acme") |
| `amount` | number | Non | Montant en devise |
| `currency` | string | Non | Code devise: `EUR`, `USD`, `GBP` |
| `stage` | string | Non | Etape: `new`, `contacted`, `proposal`, `negotiation`, `won`, `lost` |
| `probability` | number | Non | Probabilite 0-100 |
| `expectedCloseDate` | date | Non | Date de cloture prevue (YYYY-MM-DD) |
| `leadId` | string | Non | ID du lead associe |
| `companyId` | string | Non | ID de l'entreprise |
| `ownerId` | string | Non | ID du commercial responsable |
| `notes` | string | Non | Notes internes |

---

## Modifier un deal

### Changer l'etape (avancer dans le pipeline)

```bash
curl -X PUT "https://api.prospecthub.fr/v1/deals/deal_abc123" \
  -H "Authorization: Bearer VOTRE_CLE_API" \
  -H "Content-Type: application/json" \
  -d '{
    "stage": "proposal",
    "probability": 60,
    "notes": "Proposition envoyee le 15/01"
  }'
```

### Marquer comme gagne

```bash
curl -X PUT "https://api.prospecthub.fr/v1/deals/deal_abc123" \
  -H "Authorization: Bearer VOTRE_CLE_API" \
  -H "Content-Type: application/json" \
  -d '{
    "stage": "won",
    "probability": 100,
    "wonAt": "2026-12-28",
    "wonReason": "Meilleur rapport qualite/prix"
  }'
```

### Marquer comme perdu

```bash
curl -X PUT "https://api.prospecthub.fr/v1/deals/deal_abc123" \
  -H "Authorization: Bearer VOTRE_CLE_API" \
  -H "Content-Type: application/json" \
  -d '{
    "stage": "lost",
    "probability": 0,
    "lostReason": "Budget insuffisant"
  }'
```

---

## Supprimer un deal

### Attention
Cette action est irreversible. Le deal et son historique seront supprimes.

```bash
curl -X DELETE "https://api.prospecthub.fr/v1/deals/deal_abc123" \
  -H "Authorization: Bearer VOTRE_CLE_API"
```

### Reponse

```json
{
  "message": "Deal deleted successfully",
  "deletedAt": "2026-12-28T12:00:00Z"
}
```

---

## Statistiques des deals

### Obtenir les totaux par etape

```bash
GET /v1/deals/stats
```

### Exemple

```bash
curl -X GET "https://api.prospecthub.fr/v1/deals/stats" \
  -H "Authorization: Bearer VOTRE_CLE_API"
```

### Reponse

```json
{
  "pipeline": {
    "new": { "count": 10, "amount": 150000 },
    "contacted": { "count": 8, "amount": 120000 },
    "proposal": { "count": 5, "amount": 85000 },
    "negotiation": { "count": 3, "amount": 60000 }
  },
  "totals": {
    "open": { "count": 26, "amount": 415000 },
    "won": { "count": 15, "amount": 280000 },
    "lost": { "count": 8, "amount": 95000 }
  },
  "conversionRate": 65.2,
  "averageDealSize": 18667,
  "averageCycleTime": 45
}
```

---

## Erreurs courantes et solutions

| Code | Erreur | Cause | Solution |
|------|--------|-------|----------|
| 400 | `Invalid stage` | Etape invalide | Utilisez: `new`, `contacted`, `proposal`, `negotiation`, `won`, `lost` |
| 400 | `Amount must be positive` | Montant negatif | Le montant doit etre > 0 |
| 404 | `Lead not found` | Lead inexistant | Verifiez que le leadId existe |
| 404 | `Deal not found` | Deal inexistant | Verifiez l'ID du deal |
| 422 | `Invalid date format` | Mauvais format date | Utilisez le format YYYY-MM-DD |

---

## Exemples pratiques

### Calculer les previsions de ventes

```javascript
async function calculateForecast() {
  const response = await fetch(
    'https://api.prospecthub.fr/v1/deals?stage=proposal,negotiation',
    {
      headers: { 'Authorization': 'Bearer VOTRE_CLE_API' }
    }
  );
  const { data: deals } = await response.json();
  
  const forecast = deals.reduce((total, deal) => {
    return total + (deal.amount * deal.probability / 100);
  }, 0);
  
  console.log('Prevision de ventes:', forecast.toFixed(2), 'EUR');
  return forecast;
}
```

### Automatiser la creation de deal depuis un formulaire

```javascript
// Quand un lead demande un devis
async function createDealFromQuoteRequest(leadId, productName, estimatedAmount) {
  const deal = {
    name: `Devis ${productName}`,
    amount: estimatedAmount,
    currency: 'EUR',
    stage: 'new',
    leadId: leadId,
    expectedCloseDate: getDateIn30Days()
  };
  
  const response = await fetch('https://api.prospecthub.fr/v1/deals', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer VOTRE_CLE_API',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(deal)
  });
  
  return response.json();
}
```

---

## FAQ

### Comment calculer mes previsions de ventes?

Multipliez le montant de chaque deal par sa probabilite. Voir l'exemple ci-dessus.

### Quelle est la difference entre lead et deal?

| Lead | Deal |
|------|------|
| Contact potentiel | Opportunite concrete |
| Pas encore qualifie | En cours de negociation |
| Pas de montant | Montant estime |
| Peut devenir plusieurs deals | Lie a un lead specifique |

### Comment automatiser le passage d'etape?

Utilisez les webhooks pour declencher des actions quand un deal change d'etape. Voir [Documentation Webhooks](/docs/api/webhooks).

### Puis-je avoir plusieurs pipelines?

Oui! Creez des pipelines personnalises dans Parametres > Donnees > Pipelines, puis utilisez le parametre `pipelineId` lors de la creation.

---

## Prochaine etape

Apprenez a gerer vos [Companies](/docs/api/companies) pour organiser vos leads et deals par entreprise.
