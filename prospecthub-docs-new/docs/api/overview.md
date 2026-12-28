---
sidebar_position: 1
title: Vue d'ensemble de l'API
description: Introduction complete a l'API ProspectHub - comprendre les bases pour commencer a integrer
---

# Vue d'ensemble de l'API

## C'est quoi une API?

Une API (Interface de Programmation d'Application) est comme un **serveur dans un restaurant**. Vous (votre application) passez une commande, le serveur (l'API) transmet votre demande a la cuisine (ProspectHub), et vous recevez votre plat (les donnees).

L'API ProspectHub vous permet de:
- Recuperer vos leads, deals et contacts depuis n'importe quelle application
- Creer automatiquement des leads quand quelqu'un remplit un formulaire
- Synchroniser vos donnees avec d'autres outils (votre site web, Excel, etc.)

## A quoi ca sert?

Imaginez ces situations:

| Situation | Sans API | Avec API |
|-----------|----------|----------|
| Un visiteur remplit un formulaire sur votre site | Vous copiez-collez manuellement les infos dans ProspectHub | Le lead est cree automatiquement |
| Vous voulez exporter vos leads dans Excel | Export manuel chaque semaine | Synchronisation automatique |
| Votre equipe utilise Slack | Pas de notifications | Notification Slack a chaque nouveau lead |

## Comment ca marche?

### Etape 1: Obtenez votre cle API

1. Connectez-vous a ProspectHub
2. Allez dans **Parametres** > **Integrations** > **API**
3. Cliquez sur **Generer une cle API**
4. Copiez et gardez cette cle en securite (comme un mot de passe!)

### Etape 2: Comprenez la structure

Toutes les requetes utilisent cette URL de base:

```
https://api.prospecthub.fr/v1
```

Par exemple:
- Pour les leads: `https://api.prospecthub.fr/v1/leads`
- Pour les deals: `https://api.prospecthub.fr/v1/deals`
- Pour les entreprises: `https://api.prospecthub.fr/v1/companies`

### Etape 3: Faites votre premiere requete

Voici comment recuperer la liste de vos leads:

```bash
curl -X GET "https://api.prospecthub.fr/v1/leads" \
  -H "Authorization: Bearer VOTRE_CLE_API"
```

Vous recevrez une reponse comme:

```json
{
  "data": [
    {
      "id": "lead_abc123",
      "firstName": "Marie",
      "lastName": "Dupont",
      "email": "marie@exemple.fr"
    }
  ],
  "meta": {
    "total": 1,
    "page": 1
  }
}
```

## Les 4 types de requetes

| Methode | Quand l'utiliser | Exemple |
|---------|------------------|---------|
| **GET** | Recuperer des donnees | Voir la liste des leads |
| **POST** | Creer quelque chose | Ajouter un nouveau lead |
| **PUT** | Modifier quelque chose | Changer l'email d'un lead |
| **DELETE** | Supprimer quelque chose | Supprimer un lead |

## Format des donnees

L'API utilise le format **JSON** (JavaScript Object Notation). C'est un format simple qui ressemble a ceci:

```json
{
  "prenom": "Jean",
  "nom": "Martin",
  "email": "jean@exemple.fr",
  "entreprise": "Ma Societe"
}
```

## Ressources disponibles

| Ressource | Description | Lien |
|-----------|-------------|------|
| Leads | Vos prospects et contacts | [Documentation Leads](/docs/api/leads) |
| Deals | Vos opportunites commerciales | [Documentation Deals](/docs/api/deals) |
| Companies | Vos entreprises | [Documentation Companies](/docs/api/companies) |
| Campaigns | Vos campagnes email | [Documentation Campaigns](/docs/api/campaigns) |
| Automations | Vos workflows automatises | [Documentation Automations](/docs/api/automations) |
| Forms | Vos formulaires | [Documentation Forms](/docs/api/forms) |
| Tasks | Vos taches | [Documentation Tasks](/docs/api/tasks) |
| Users | Vos utilisateurs | [Documentation Users](/docs/api/users) |

## Erreurs courantes et solutions

| Erreur | Signification | Solution |
|--------|---------------|----------|
| 401 Unauthorized | Cle API invalide ou manquante | Verifiez que vous avez bien copie votre cle API |
| 403 Forbidden | Vous n'avez pas les droits | Contactez votre admin pour obtenir les permissions |
| 404 Not Found | La ressource n'existe pas | Verifiez l'ID ou l'URL |
| 429 Too Many Requests | Trop de requetes | Attendez quelques secondes et reessayez |
| 500 Server Error | Probleme cote serveur | Reessayez plus tard ou contactez le support |

## FAQ

### J'ai jamais fait d'API, par ou commencer?

1. Creez votre cle API (voir Etape 1)
2. Installez un outil comme [Postman](https://postman.com) (gratuit)
3. Essayez de recuperer vos leads avec GET /leads
4. Une fois que ca marche, passez aux autres endpoints

### C'est quoi un "endpoint"?

Un endpoint est une adresse specifique de l'API. Par exemple:
- `/leads` est l'endpoint pour les leads
- `/deals` est l'endpoint pour les deals

### Est-ce que c'est securise?

Oui! Toutes les communications sont chiffrees (HTTPS) et votre cle API vous identifie de maniere unique. Ne partagez jamais votre cle API.

### Combien de requetes je peux faire?

- Plan Gratuit: 100 requetes/heure
- Plan Pro: 1000 requetes/heure
- Plan Enterprise: Illimite

### J'ai besoin d'aide, qui contacter?

- Documentation: Vous y etes!
- Support technique: support@prospecthub.fr
- Communaute: Notre Discord (bientot disponible)

## Prochaine etape

Maintenant que vous comprenez les bases, apprenez a vous [authentifier](/docs/api/authentication) pour faire vos premieres requetes.
