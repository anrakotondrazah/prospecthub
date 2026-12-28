---
sidebar_position: 10
title: Users API
description: Gerer les utilisateurs et equipes de votre organisation via l'API ProspectHub
---

# API Utilisateurs

## C'est quoi un utilisateur?

Un **utilisateur** est une personne de votre equipe qui utilise ProspectHub. Chaque utilisateur a:
- Son propre compte et mot de passe
- Un role (admin, manager, membre, lecteur)
- Des leads et deals qui lui sont assignes

## A quoi sert l'API Users?

| Situation | Comment l'API aide |
|-----------|-------------------|
| Synchronisation annuaire | Importer les utilisateurs depuis votre Active Directory |
| Onboarding automatique | Inviter les nouveaux employes automatiquement |
| Gestion des droits | Changer les roles en masse |
| Rapports | Suivre l'activite de chaque commercial |

---

## Endpoints

### Utilisateur connecte

```http
GET /api/v1/users/me
```

Retourne les informations de l'utilisateur authentifie.

**Reponse:**

```json
{
  "id": "user_abc123",
  "email": "marie@urcrm.fr",
  "first_name": "Marie",
  "last_name": "Martin",
  "full_name": "Marie Martin",
  "avatar_url": "https://...",
  "role": "admin",
  "organization": {
    "id": "org_xyz789",
    "name": "Acme Corp",
    "plan": "business"
  },
  "preferences": {
    "language": "fr",
    "timezone": "Europe/Paris",
    "notifications": {
      "email": true,
      "push": true,
      "weekly_digest": true
    }
  },
  "created_at": "2026-06-15T10:00:00Z",
  "last_login_at": "2027-01-25T08:30:00Z"
}
```

### Lister les utilisateurs

```http
GET /api/v1/users
```

**Parametres query:**

| Param | Type | Description |
|-------|------|-------------|
| page | number | Page (defaut: 1) |
| limit | number | Limite par page (defaut: 20) |
| role | string | `admin`, `manager`, `member`, `viewer` |
| team_id | string | Filtrer par equipe |
| status | string | `active`, `invited`, `deactivated` |

**Reponse:**

```json
{
  "data": [
    {
      "id": "user_abc123",
      "email": "marie@urcrm.fr",
      "first_name": "Marie",
      "last_name": "Martin",
      "role": "admin",
      "status": "active",
      "teams": [
        {
          "id": "team_123",
          "name": "Sales"
        }
      ],
      "stats": {
        "leads_count": 45,
        "deals_count": 12,
        "deals_won": 8
      },
      "created_at": "2026-06-15T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 15
  }
}
```

### Inviter un utilisateur

```http
POST /api/v1/users/invite
```

**Body:**

```json
{
  "email": "nouveau@entreprise.com",
  "first_name": "Pierre",
  "last_name": "Durand",
  "role": "member",
  "team_ids": ["team_123"]
}
```

**Roles disponibles:**

| Role | Permissions |
|------|-------------|
| `admin` | Acces complet, gestion utilisateurs |
| `manager` | Gestion equipe, rapports, automations |
| `member` | Leads, deals, taches assignees |
| `viewer` | Lecture seule |

### Recuperer un utilisateur

```http
GET /api/v1/users/:id
```

### Mettre a jour

```http
PATCH /api/v1/users/:id
```

**Body:**

```json
{
  "first_name": "Pierre",
  "role": "manager",
  "team_ids": ["team_123", "team_456"]
}
```

### Desactiver un utilisateur

```http
POST /api/v1/users/:id/deactivate
```

L'utilisateur ne pourra plus se connecter mais ses donnees sont conservees.

### Reactiver un utilisateur

```http
POST /api/v1/users/:id/reactivate
```

### Supprimer un utilisateur

```http
DELETE /api/v1/users/:id
```

:::danger
Suppression definitive. Les leads et deals seront reassignes ou orphelins.
:::

## Equipes

### Lister les equipes

```http
GET /api/v1/teams
```

**Reponse:**

```json
{
  "data": [
    {
      "id": "team_123",
      "name": "Sales France",
      "description": "Equipe commerciale France",
      "members_count": 5,
      "manager": {
        "id": "user_abc123",
        "name": "Marie Martin"
      },
      "created_at": "2026-06-01T00:00:00Z"
    }
  ]
}
```

### Creer une equipe

```http
POST /api/v1/teams
```

**Body:**

```json
{
  "name": "Sales EMEA",
  "description": "Equipe commerciale Europe",
  "manager_id": "user_xyz789",
  "member_ids": ["user_1", "user_2", "user_3"]
}
```

### Mettre a jour une equipe

```http
PATCH /api/v1/teams/:id
```

### Supprimer une equipe

```http
DELETE /api/v1/teams/:id
```

### Ajouter un membre

```http
POST /api/v1/teams/:id/members
```

**Body:**

```json
{
  "user_id": "user_new123"
}
```

### Retirer un membre

```http
DELETE /api/v1/teams/:id/members/:user_id
```
