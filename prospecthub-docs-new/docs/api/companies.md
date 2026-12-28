---
sidebar_position: 5
title: Companies API
description: Gerer vos entreprises et comptes clients via l'API ProspectHub
---

# Companies API

## C'est quoi une Company?

Une **company** (entreprise) represente une organisation avec laquelle vous faites affaire. Elle regroupe plusieurs contacts (leads) et opportunites (deals).

Exemple:
- Entreprise "Acme Corp" avec 3 contacts: Marie (Directrice), Jean (Manager), Pierre (Acheteur)
- Cette entreprise a 2 deals en cours pour un total de 50 000 EUR

## A quoi sert l'API Companies?

| Situation | Comment l'API aide |
|-----------|-------------------|
| Enrichissement | Ajouter automatiquement les infos entreprise (taille, secteur, CA) |
| Segmentation | Grouper vos leads par entreprise |
| Account-Based Marketing | Cibler des entreprises specifiques |
| Reporting | Analyser le CA par entreprise |

---

## Lister toutes les entreprises

### Requete

```bash
GET /v1/companies
```

### Exemple complet

```bash
curl -X GET "https://api.prospecthub.fr/v1/companies" \
  -H "Authorization: Bearer VOTRE_CLE_API"
```

### Exemple JavaScript

```javascript
const response = await fetch('https://api.prospecthub.fr/v1/companies', {
  headers: {
    'Authorization': 'Bearer VOTRE_CLE_API'
  }
});
const companies = await response.json();

console.log('Nombre d\'entreprises:', companies.meta.total);
```

### Reponse

```json
{
  "data": [
    {
      "id": "comp_abc123",
      "name": "Acme Corp",
      "domain": "acme.com",
      "industry": "Technology",
      "size": "50-200",
      "revenue": "5M-10M",
      "country": "France",
      "city": "Paris",
      "website": "https://acme.com",
      "phone": "+33140123456",
      "linkedinUrl": "https://linkedin.com/company/acme",
      "leadsCount": 5,
      "dealsCount": 2,
      "totalRevenue": 45000,
      "createdAt": "2026-10-15T10:00:00Z",
      "updatedAt": "2026-12-20T14:30:00Z"
    }
  ],
  "meta": {
    "total": 150,
    "page": 1,
    "perPage": 20
  }
}
```

### Filtrer les entreprises

```bash
# Par secteur d'activite
GET /v1/companies?industry=Technology

# Par taille d'entreprise
GET /v1/companies?size=50-200

# Par pays
GET /v1/companies?country=France

# Recherche par nom
GET /v1/companies?search=acme

# Entreprises avec deals en cours
GET /v1/companies?hasOpenDeals=true
```

### Parametres disponibles

| Parametre | Type | Description | Exemple |
|-----------|------|-------------|---------|
| `search` | string | Recherche dans le nom | `acme` |
| `industry` | string | Secteur d'activite | `Technology`, `Finance`, `Healthcare` |
| `size` | string | Taille de l'entreprise | `1-10`, `11-50`, `50-200`, `200+` |
| `country` | string | Pays | `France`, `USA`, `Germany` |
| `hasOpenDeals` | boolean | Avec deals en cours | `true`, `false` |
| `minRevenue` | number | CA minimum | `10000` |
| `page` | number | Page de resultats | `1` |
| `limit` | number | Resultats par page | `20` |

---

## Recuperer une entreprise

### Requete

```bash
GET /v1/companies/{id}
```

### Exemple

```bash
curl -X GET "https://api.prospecthub.fr/v1/companies/comp_abc123" \
  -H "Authorization: Bearer VOTRE_CLE_API"
```

### Reponse

```json
{
  "id": "comp_abc123",
  "name": "Acme Corp",
  "domain": "acme.com",
  "industry": "Technology",
  "size": "50-200",
  "revenue": "5M-10M",
  "description": "Leader des solutions cloud pour PME",
  "address": {
    "street": "123 Avenue des Champs-Elysees",
    "city": "Paris",
    "postalCode": "75008",
    "country": "France"
  },
  "socialProfiles": {
    "linkedin": "https://linkedin.com/company/acme",
    "twitter": "https://twitter.com/acmecorp"
  },
  "leads": [
    {
      "id": "lead_123",
      "firstName": "Marie",
      "lastName": "Dupont",
      "jobTitle": "Directrice Marketing"
    }
  ],
  "deals": [
    {
      "id": "deal_456",
      "name": "Contrat SaaS 2027",
      "amount": 25000,
      "stage": "proposal"
    }
  ],
  "stats": {
    "leadsCount": 5,
    "dealsCount": 2,
    "dealsWon": 1,
    "totalRevenue": 45000
  }
}
```

---

## Creer une entreprise

### C'est quoi?
Ajouter une nouvelle entreprise dans votre base.

### Pourquoi l'utiliser?
- Pour organiser vos leads par entreprise
- Pour enrichir automatiquement les informations
- Pour l'account-based marketing

### Requete

```bash
POST /v1/companies
```

### Exemple complet

```bash
curl -X POST "https://api.prospecthub.fr/v1/companies" \
  -H "Authorization: Bearer VOTRE_CLE_API" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "TechStartup SAS",
    "domain": "techstartup.fr",
    "industry": "Technology",
    "size": "11-50",
    "country": "France",
    "city": "Lyon",
    "website": "https://techstartup.fr"
  }'
```

### Exemple JavaScript

```javascript
const newCompany = {
  name: "TechStartup SAS",
  domain: "techstartup.fr",
  industry: "Technology",
  size: "11-50",
  country: "France",
  city: "Lyon"
};

const response = await fetch('https://api.prospecthub.fr/v1/companies', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer VOTRE_CLE_API',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(newCompany)
});

const company = await response.json();
console.log('Entreprise creee:', company.id);
```

### Reponse

```json
{
  "id": "comp_new789",
  "name": "TechStartup SAS",
  "domain": "techstartup.fr",
  "industry": "Technology",
  "size": "11-50",
  "country": "France",
  "city": "Lyon",
  "createdAt": "2026-12-28T10:00:00Z"
}
```

### Champs disponibles

| Champ | Type | Obligatoire | Description |
|-------|------|-------------|-------------|
| `name` | string | Oui | Nom de l'entreprise |
| `domain` | string | Non | Domaine web (sans https://) |
| `industry` | string | Non | Secteur d'activite |
| `size` | string | Non | Taille: `1-10`, `11-50`, `50-200`, `200+` |
| `revenue` | string | Non | CA: `<1M`, `1M-5M`, `5M-10M`, `10M+` |
| `country` | string | Non | Pays |
| `city` | string | Non | Ville |
| `website` | string | Non | URL du site web |
| `phone` | string | Non | Telephone |
| `description` | string | Non | Description |

---

## Modifier une entreprise

```bash
curl -X PUT "https://api.prospecthub.fr/v1/companies/comp_abc123" \
  -H "Authorization: Bearer VOTRE_CLE_API" \
  -H "Content-Type: application/json" \
  -d '{
    "size": "200+",
    "revenue": "10M+",
    "description": "Leader europeen des solutions cloud"
  }'
```

---

## Supprimer une entreprise

```bash
curl -X DELETE "https://api.prospecthub.fr/v1/companies/comp_abc123" \
  -H "Authorization: Bearer VOTRE_CLE_API"
```

**Attention:** Les leads et deals associes ne sont pas supprimes, mais ils perdent leur lien avec l'entreprise.

---

## Lier un lead a une entreprise

### Methode 1: Lors de la creation du lead

```bash
curl -X POST "https://api.prospecthub.fr/v1/leads" \
  -H "Authorization: Bearer VOTRE_CLE_API" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Pierre",
    "lastName": "Martin",
    "email": "pierre@acme.com",
    "companyId": "comp_abc123"
  }'
```

### Methode 2: Mise a jour d'un lead existant

```bash
curl -X PUT "https://api.prospecthub.fr/v1/leads/lead_xyz789" \
  -H "Authorization: Bearer VOTRE_CLE_API" \
  -H "Content-Type: application/json" \
  -d '{
    "companyId": "comp_abc123"
  }'
```

---

## Enrichissement automatique

ProspectHub peut enrichir automatiquement les informations d'une entreprise a partir de son domaine.

### Requete

```bash
POST /v1/companies/enrich
```

### Exemple

```bash
curl -X POST "https://api.prospecthub.fr/v1/companies/enrich" \
  -H "Authorization: Bearer VOTRE_CLE_API" \
  -H "Content-Type: application/json" \
  -d '{
    "domain": "acme.com"
  }'
```

### Reponse

```json
{
  "domain": "acme.com",
  "name": "Acme Corporation",
  "industry": "Technology",
  "size": "50-200",
  "revenue": "5M-10M",
  "country": "France",
  "city": "Paris",
  "linkedinUrl": "https://linkedin.com/company/acme",
  "description": "Solutions cloud pour entreprises"
}
```

---

## Erreurs courantes et solutions

| Code | Erreur | Cause | Solution |
|------|--------|-------|----------|
| 400 | `Company name required` | Nom manquant | Ajoutez le champ `name` |
| 400 | `Invalid domain format` | Mauvais format de domaine | Utilisez `acme.com` sans `https://` |
| 404 | `Company not found` | Entreprise inexistante | Verifiez l'ID |
| 409 | `Domain already exists` | Doublon | Une entreprise avec ce domaine existe deja |

---

## FAQ

### Comment eviter les doublons d'entreprises?

L'API detecte automatiquement les doublons bases sur le domaine. Utilisez toujours le domaine si disponible.

### Comment trouver l'entreprise d'un lead?

```javascript
// A partir de l'email du lead
const email = "jean@acme.com";
const domain = email.split('@')[1];

const response = await fetch(
  `https://api.prospecthub.fr/v1/companies?search=${domain}`,
  { headers: { 'Authorization': 'Bearer VOTRE_CLE_API' } }
);
```

### Comment voir tous les leads d'une entreprise?

```bash
GET /v1/leads?companyId=comp_abc123
```

### L'enrichissement est-il gratuit?

L'enrichissement consomme des credits selon votre plan. Verifiez votre solde dans Parametres > Facturation.

---

## Prochaine etape

Apprenez a gerer vos [Campaigns](/docs/api/campaigns) pour envoyer des emails a vos contacts.
