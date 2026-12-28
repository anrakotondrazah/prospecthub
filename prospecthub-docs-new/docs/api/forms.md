---
sidebar_position: 8
title: Forms API
description: Creer et gerer vos formulaires de capture de leads via l'API ProspectHub
---

# API Formulaires

## C'est quoi un formulaire?

Un **formulaire** est une page ou un widget que vous integrez sur votre site web pour capturer les informations de vos visiteurs (email, nom, entreprise, etc.). Quand quelqu'un le remplit, un lead est automatiquement cree dans ProspectHub!

## A quoi sert l'API Forms?

| Situation | Comment l'API aide |
|-----------|-------------------|
| Site web personnalise | Creer des formulaires avec votre propre design |
| Multi-sites | Gerer plusieurs formulaires pour differents sites |
| Integration CMS | Connecter WordPress, Webflow, etc. |
| Analytics | Recuperer les stats de conversion de vos formulaires |

---

## Endpoints

### Lister les formulaires

```http
GET /api/v1/forms
```

**Parametres query:**

| Param | Type | Description |
|-------|------|-------------|
| page | number | Page (defaut: 1) |
| limit | number | Limite par page (defaut: 20) |
| status | string | `active`, `inactive`, `archived` |

**Reponse:**

```json
{
  "data": [
    {
      "id": "form_abc123",
      "name": "Formulaire contact",
      "slug": "contact-2027",
      "status": "active",
      "submissions_count": 234,
      "conversion_rate": 12.5,
      "embed_url": "https://forms.urcrm.fr/f/contact-2027",
      "created_at": "2027-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 8
  }
}
```

### Creer un formulaire

```http
POST /api/v1/forms
```

**Body:**

```json
{
  "name": "Demo Request",
  "slug": "demo-request",
  "fields": [
    {
      "name": "email",
      "type": "email",
      "label": "Email professionnel",
      "required": true,
      "placeholder": "vous@entreprise.com"
    },
    {
      "name": "first_name",
      "type": "text",
      "label": "Prenom",
      "required": true
    },
    {
      "name": "last_name",
      "type": "text",
      "label": "Nom",
      "required": true
    },
    {
      "name": "company",
      "type": "text",
      "label": "Entreprise",
      "required": false
    },
    {
      "name": "message",
      "type": "textarea",
      "label": "Message",
      "required": false,
      "rows": 4
    },
    {
      "name": "budget",
      "type": "select",
      "label": "Budget",
      "options": [
        "< 1000 EUR",
        "1000 - 5000 EUR",
        "> 5000 EUR"
      ]
    }
  ],
  "settings": {
    "submit_button_text": "Demander une demo",
    "success_message": "Merci ! Nous vous recontactons sous 24h.",
    "redirect_url": null,
    "notify_emails": ["sales@urcrm.fr"],
    "create_lead": true,
    "lead_owner_id": "user_abc123"
  },
  "style": {
    "theme": "light",
    "primary_color": "#7C3AED",
    "border_radius": 10
  }
}
```

### Types de champs

| Type | Description |
|------|-------------|
| `text` | Texte court |
| `email` | Email avec validation |
| `phone` | Telephone |
| `textarea` | Texte long |
| `select` | Liste deroulante |
| `radio` | Boutons radio |
| `checkbox` | Cases a cocher |
| `date` | Selecteur de date |
| `number` | Nombre |
| `hidden` | Champ cache |

### Recuperer un formulaire

```http
GET /api/v1/forms/:id
```

### Mettre a jour

```http
PATCH /api/v1/forms/:id
```

### Supprimer

```http
DELETE /api/v1/forms/:id
```

### Lister les soumissions

```http
GET /api/v1/forms/:id/submissions
```

**Reponse:**

```json
{
  "data": [
    {
      "id": "sub_xyz789",
      "form_id": "form_abc123",
      "data": {
        "email": "jean@example.com",
        "first_name": "Jean",
        "last_name": "Dupont",
        "company": "Acme Corp"
      },
      "lead_id": "lead_123",
      "source": {
        "url": "https://example.com/contact",
        "referrer": "https://google.com",
        "utm_source": "google",
        "utm_medium": "cpc"
      },
      "submitted_at": "2027-01-25T14:30:00Z"
    }
  ]
}
```

### Code d'integration

```http
GET /api/v1/forms/:id/embed
```

Retourne le code HTML/JS pour integrer le formulaire.

**Reponse:**

```json
{
  "iframe": "<iframe src=\"https://forms.urcrm.fr/f/demo-request\" width=\"100%\" height=\"400\"></iframe>",
  "script": "<script src=\"https://forms.urcrm.fr/embed.js\" data-form=\"demo-request\"></script>",
  "api_endpoint": "https://api.urcrm.fr/v1/forms/form_abc123/submit"
}
```

### Soumettre un formulaire (public)

```http
POST /api/v1/forms/:slug/submit
```

Endpoint public, pas besoin d'authentification.

**Body:**

```json
{
  "email": "prospect@example.com",
  "first_name": "Marie",
  "last_name": "Martin",
  "company": "StartupXYZ"
}
```

**Reponse:** `201 Created`

```json
{
  "success": true,
  "message": "Merci ! Nous vous recontactons sous 24h.",
  "submission_id": "sub_abc123"
}
```
