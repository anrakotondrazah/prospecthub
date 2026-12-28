---
sidebar_position: 3
title: Leads API
description: Creer, lire, modifier et supprimer vos leads via l'API ProspectHub
---

# Leads API

## C'est quoi un Lead?

Un **lead** est une personne potentiellement interessee par vos produits ou services. C'est un contact que vous voulez transformer en client.

Exemples de leads:
- Quelqu'un qui remplit un formulaire sur votre site
- Une personne qui telecharge votre ebook
- Un contact que vous rencontrez a un salon professionnel

## A quoi sert l'API Leads?

| Cas d'usage | Comment l'API aide |
|-------------|-------------------|
| Formulaire de contact sur votre site | Cree automatiquement un lead quand quelqu'un soumet le formulaire |
| Import depuis Excel | Importe des centaines de leads en quelques secondes |
| Synchronisation CRM | Garde vos leads synchronises avec un autre outil |
| Application mobile | Permet a vos commerciaux d'ajouter des leads en deplacement |

---

## Lister tous les leads

### C'est quoi?
Recuperer la liste de tous vos leads avec leurs informations.

### Requete

```bash
GET /v1/leads
```

### Exemple complet

```bash
curl -X GET "https://api.prospecthub.fr/v1/leads" \
  -H "Authorization: Bearer VOTRE_CLE_API"
```

### Reponse

```json
{
  "data": [
    {
      "id": "lead_abc123",
      "firstName": "Marie",
      "lastName": "Dupont",
      "email": "marie@exemple.fr",
      "phone": "+33612345678",
      "company": "Acme Corp",
      "jobTitle": "Directrice Marketing",
      "status": "qualified",
      "score": 75,
      "source": "website",
      "createdAt": "2026-12-01T10:00:00Z",
      "updatedAt": "2026-12-15T14:30:00Z"
    },
    {
      "id": "lead_def456",
      "firstName": "Pierre",
      "lastName": "Martin",
      "email": "pierre@example.com",
      "status": "new",
      "score": 25,
      "createdAt": "2026-12-20T09:00:00Z"
    }
  ],
  "meta": {
    "total": 150,
    "page": 1,
    "perPage": 20,
    "totalPages": 8
  }
}
```

### Filtrer les resultats

Ajoutez des parametres pour filtrer:

```bash
# Leads avec statut "qualified"
GET /v1/leads?status=qualified

# Leads crees apres une date
GET /v1/leads?createdAfter=2026-12-01

# Leads avec un score superieur a 50
GET /v1/leads?scoreMin=50

# Combiner les filtres
GET /v1/leads?status=qualified&scoreMin=50&limit=10
```

### Parametres disponibles

| Parametre | Type | Description | Exemple |
|-----------|------|-------------|---------|
| `status` | string | Filtrer par statut | `new`, `contacted`, `qualified`, `converted` |
| `source` | string | Filtrer par source | `website`, `manual`, `import`, `api` |
| `scoreMin` | number | Score minimum | `50` |
| `scoreMax` | number | Score maximum | `100` |
| `createdAfter` | date | Crees apres cette date | `2026-12-01` |
| `createdBefore` | date | Crees avant cette date | `2026-12-31` |
| `search` | string | Recherche dans nom/email | `dupont` |
| `page` | number | Numero de page | `1`, `2`, `3`... |
| `limit` | number | Nombre par page (max 100) | `20` |

---

## Recuperer un lead specifique

### C'est quoi?
Obtenir toutes les informations d'un lead particulier en utilisant son ID.

### Requete

```bash
GET /v1/leads/{id}
```

### Exemple complet

```bash
curl -X GET "https://api.prospecthub.fr/v1/leads/lead_abc123" \
  -H "Authorization: Bearer VOTRE_CLE_API"
```

### Reponse

```json
{
  "id": "lead_abc123",
  "firstName": "Marie",
  "lastName": "Dupont",
  "email": "marie@exemple.fr",
  "phone": "+33612345678",
  "company": "Acme Corp",
  "jobTitle": "Directrice Marketing",
  "status": "qualified",
  "score": 75,
  "source": "website",
  "tags": ["prospect-chaud", "saas"],
  "customFields": {
    "budget": "10000-50000",
    "timeline": "Q1 2027"
  },
  "address": {
    "street": "123 Rue Example",
    "city": "Paris",
    "postalCode": "75001",
    "country": "France"
  },
  "socialProfiles": {
    "linkedin": "https://linkedin.com/in/mariedupont"
  },
  "lastContactedAt": "2026-12-10T16:00:00Z",
  "createdAt": "2026-12-01T10:00:00Z",
  "updatedAt": "2026-12-15T14:30:00Z"
}
```

---

## Creer un lead

### C'est quoi?
Ajouter un nouveau lead dans ProspectHub.

### Pourquoi l'utiliser?
- Quand quelqu'un remplit un formulaire sur votre site web
- Pour importer des contacts depuis une autre source
- Pour creer des leads depuis une application mobile

### Requete

```bash
POST /v1/leads
```

### Comment faire?

**Etape 1:** Preparez les donnees du lead

```json
{
  "firstName": "Jean",
  "lastName": "Martin",
  "email": "jean@exemple.fr"
}
```

**Etape 2:** Envoyez la requete

```bash
curl -X POST "https://api.prospecthub.fr/v1/leads" \
  -H "Authorization: Bearer VOTRE_CLE_API" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jean",
    "lastName": "Martin",
    "email": "jean@exemple.fr",
    "phone": "+33698765432",
    "company": "StartupXYZ",
    "jobTitle": "CEO",
    "source": "website"
  }'
```

### Exemple JavaScript

```javascript
const newLead = {
  firstName: "Jean",
  lastName: "Martin",
  email: "jean@exemple.fr",
  phone: "+33698765432",
  company: "StartupXYZ",
  jobTitle: "CEO",
  source: "website"
};

const response = await fetch('https://api.prospecthub.fr/v1/leads', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer VOTRE_CLE_API',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(newLead)
});

const lead = await response.json();
console.log('Lead cree:', lead.id);
```

### Reponse (succes)

```json
{
  "id": "lead_xyz789",
  "firstName": "Jean",
  "lastName": "Martin",
  "email": "jean@exemple.fr",
  "phone": "+33698765432",
  "company": "StartupXYZ",
  "jobTitle": "CEO",
  "status": "new",
  "score": 0,
  "source": "website",
  "createdAt": "2026-12-28T10:30:00Z"
}
```

### Champs disponibles

| Champ | Type | Obligatoire | Description |
|-------|------|-------------|-------------|
| `email` | string | Oui | Adresse email (doit etre unique) |
| `firstName` | string | Non | Prenom |
| `lastName` | string | Non | Nom de famille |
| `phone` | string | Non | Numero de telephone |
| `company` | string | Non | Nom de l'entreprise |
| `jobTitle` | string | Non | Poste occupe |
| `source` | string | Non | Source du lead (`website`, `manual`, `import`, `api`) |
| `status` | string | Non | Statut (`new`, `contacted`, `qualified`, `converted`) |
| `tags` | array | Non | Liste de tags |
| `customFields` | object | Non | Champs personnalises |
| `address` | object | Non | Adresse complete |

---

## Modifier un lead

### C'est quoi?
Mettre a jour les informations d'un lead existant.

### Requete

```bash
PUT /v1/leads/{id}
```

### Exemple complet

```bash
curl -X PUT "https://api.prospecthub.fr/v1/leads/lead_abc123" \
  -H "Authorization: Bearer VOTRE_CLE_API" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "qualified",
    "score": 85,
    "tags": ["prospect-chaud", "decision-maker"]
  }'
```

### Reponse

```json
{
  "id": "lead_abc123",
  "firstName": "Marie",
  "lastName": "Dupont",
  "email": "marie@exemple.fr",
  "status": "qualified",
  "score": 85,
  "tags": ["prospect-chaud", "decision-maker"],
  "updatedAt": "2026-12-28T11:00:00Z"
}
```

---

## Supprimer un lead

### C'est quoi?
Supprimer definitivement un lead de ProspectHub.

### Attention!
Cette action est **irreversible**. Le lead sera place en corbeille pendant 30 jours avant suppression definitive.

### Requete

```bash
DELETE /v1/leads/{id}
```

### Exemple complet

```bash
curl -X DELETE "https://api.prospecthub.fr/v1/leads/lead_abc123" \
  -H "Authorization: Bearer VOTRE_CLE_API"
```

### Reponse

```json
{
  "message": "Lead deleted successfully",
  "deletedAt": "2026-12-28T12:00:00Z",
  "permanentDeletionAt": "2027-01-27T12:00:00Z"
}
```

---

## Erreurs courantes et solutions

| Code | Erreur | Cause probable | Solution |
|------|--------|----------------|----------|
| 400 | `Invalid email format` | Email mal formate | Verifiez le format de l'email |
| 400 | `Email already exists` | Un lead avec cet email existe deja | Utilisez PUT pour modifier ou changez l'email |
| 401 | `Unauthorized` | Cle API invalide | Verifiez votre cle API |
| 404 | `Lead not found` | L'ID du lead n'existe pas | Verifiez l'ID du lead |
| 422 | `Validation error` | Donnees invalides | Verifiez les champs envoyes |

---

## Exemples pratiques

### Formulaire de contact (HTML + JavaScript)

```html
<form id="contact-form">
  <input type="text" name="firstName" placeholder="Prenom" required>
  <input type="text" name="lastName" placeholder="Nom" required>
  <input type="email" name="email" placeholder="Email" required>
  <input type="tel" name="phone" placeholder="Telephone">
  <button type="submit">Envoyer</button>
</form>

<script>
document.getElementById('contact-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const lead = Object.fromEntries(formData);
  lead.source = 'website';
  
  const response = await fetch('https://api.prospecthub.fr/v1/leads', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer VOTRE_CLE_API',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(lead)
  });
  
  if (response.ok) {
    alert('Merci! Nous vous recontacterons bientot.');
  }
});
</script>
```

### Import de leads depuis un CSV (Node.js)

```javascript
const fs = require('fs');
const csv = require('csv-parser');

async function importLeads(csvFile) {
  const leads = [];
  
  // Lire le CSV
  fs.createReadStream(csvFile)
    .pipe(csv())
    .on('data', (row) => {
      leads.push({
        firstName: row.Prenom,
        lastName: row.Nom,
        email: row.Email,
        company: row.Entreprise,
        source: 'import'
      });
    })
    .on('end', async () => {
      // Creer chaque lead
      for (const lead of leads) {
        await fetch('https://api.prospecthub.fr/v1/leads', {
          method: 'POST',
          headers: {
            'Authorization': 'Bearer VOTRE_CLE_API',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(lead)
        });
      }
      console.log(`${leads.length} leads importes!`);
    });
}

importLeads('contacts.csv');
```

---

## FAQ

### Combien de leads puis-je creer par requete?

Une requete = un lead. Pour des imports massifs, utilisez notre endpoint `/v1/leads/batch` ou l'import CSV dans l'interface.

### Les leads supprimes sont-ils vraiment supprimes?

Ils vont d'abord dans la corbeille pendant 30 jours. Apres, ils sont supprimes definitivement. Vous pouvez les restaurer pendant cette periode.

### Comment eviter les doublons?

L'API rejette automatiquement les leads avec un email deja existant. Utilisez GET /leads?search=email pour verifier avant de creer.

### Puis-je ajouter des champs personnalises?

Oui! Utilisez le champ `customFields`:

```json
{
  "email": "jean@exemple.fr",
  "customFields": {
    "budget": "10000",
    "source_detail": "Google Ads",
    "campaign_id": "camp_123"
  }
}
```

### Comment synchroniser avec un autre CRM?

Utilisez les webhooks pour etre notifie des changements, et l'API pour lire/ecrire les donnees. Voir [Documentation Webhooks](/docs/api/webhooks).

---

## Prochaine etape

Apprenez a gerer vos [Deals](/docs/api/deals) pour suivre vos opportunites commerciales.
