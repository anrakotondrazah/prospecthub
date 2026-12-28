---
title: Gerer le consentement des contacts
description: Suivez et documentez le consentement de vos contacts pour vos communications marketing, en conformite avec le RGPD.
sidebar_position: 2
---

# Gerer le consentement des contacts

## Resume

Le consentement est l'autorisation donnee par un contact pour recevoir vos communications. Ce guide vous explique comment le suivre et le documenter dans ProspectHub.

## Avant de commencer

Vous devez comprendre:
- Le consentement doit etre libre et explicite
- Vous devez pouvoir prouver qu'il a ete donne
- Le retrait doit etre aussi simple que l'inscription

## Instructions

### 1. Voir le statut de consentement d'un contact

1. Ouvrez la fiche d'un contact
2. Cliquez sur l'onglet **Conformite** (ou **RGPD**)
3. Vous voyez le statut actuel:

| Statut | Signification | Pouvez-vous lui envoyer des emails marketing? |
|--------|---------------|----------------------------------------------|
| **Consenti** | Il a dit oui | Oui |
| **Refuse** | Il a dit non | Non |
| **Non defini** | On ne sait pas | Prudence - mieux vaut demander |
| **Retire** | Il a retire son consentement | Non |

### 2. Modifier le consentement manuellement

Si un contact vous dit qu'il veut ou ne veut plus recevoir d'emails:

1. Ouvrez sa fiche
2. Allez dans l'onglet **Conformite**
3. Cliquez sur **Modifier le consentement**
4. Choisissez le nouveau statut:
   - Consenti
   - Refuse
5. Dans le champ **Source**, notez comment vous avez obtenu cette info:
   - "Email du 15/01/2024"
   - "Appel telephonique"
   - "Formulaire site web"
6. Cliquez sur **Enregistrer**

**Important**: Documentez toujours la source du consentement!

### 3. Types de consentement

ProspectHub gere plusieurs types de consentement:

| Type | Pour quoi | Exemple |
|------|-----------|---------|
| **Email marketing** | Newsletters, promos | "Je veux recevoir vos offres" |
| **Email transactionnel** | Confirmations, factures | Toujours autorise si client |
| **Telephone** | Appels commerciaux | "Vous pouvez m'appeler" |
| **SMS** | Messages texte | "J'accepte les SMS" |

**Configurer les types:**
1. Allez dans **Parametres** puis **Conformite**
2. Activez/desactivez les types de consentement
3. Chaque type est gere separement

### 4. Consentement automatique via formulaires

Quand un contact remplit un formulaire avec une case de consentement:

**Ce qui se passe:**
1. Le contact coche "J'accepte de recevoir des emails"
2. ProspectHub enregistre automatiquement:
   - Statut: Consenti
   - Source: Formulaire "Nom du formulaire"
   - Date: Date de soumission
   - Preuve: La case cochee

**Configurer un formulaire:**
1. Allez dans **Forms**
2. Modifiez ou creez un formulaire
3. Ajoutez un champ **Case a cocher**
4. Liez-le au consentement marketing
5. Le texte doit etre clair: "J'accepte de recevoir des emails de la part de [Votre entreprise]"

### 5. Voir l'historique du consentement

Chaque changement est enregistre:

1. Ouvrez la fiche du contact
2. Allez dans **Conformite**
3. Cliquez sur **Voir l'historique**
4. Vous voyez tous les changements:
   - Date du changement
   - Ancien statut vers nouveau statut
   - Source (comment ca a change)
   - Qui a fait le changement

**Exemple d'historique:**
```
15/01/2024 - Consenti via Formulaire "Contact"
20/03/2024 - Refuse via Lien de desabonnement
```

### 6. Desabonnement automatique

Quand un contact clique sur "Se desabonner" dans un email:

**Ce qui se passe automatiquement:**
1. Son statut passe a "Refuse"
2. L'historique est mis a jour
3. Il ne recoit plus d'emails marketing
4. Vous recevez une notification (optionnel)

**Configurer le lien de desabonnement:**
1. Allez dans **Parametres** puis **Email**
2. Dans **Pied de page**, verifiez que le lien est present
3. Personnalisez le texte si necessaire

**Important**: Le lien de desabonnement est obligatoire dans tous vos emails marketing!

### 7. Reabonnement

Si un contact change d'avis et veut se reabonner:

1. Il doit donner un nouveau consentement explicite
2. Par exemple via un formulaire sur votre site
3. Vous ne pouvez pas le reabonner vous-meme sans preuve

### 8. Export du consentement

Pour vos audits ou demandes RGPD:

1. Allez dans **Parametres** puis **Conformite**
2. Cliquez sur **Exporter les consentements**
3. Choisissez la periode
4. Un fichier CSV se telecharge avec:
   - Contact
   - Type de consentement
   - Statut
   - Date
   - Source

## Conseils

- **Documentez toujours la source** - "Il m'a dit OK par telephone" ne suffit pas, notez la date et le contexte
- **Ne presumez jamais** - Un contact qui ne dit pas non n'a pas dit oui
- **Facilitez le desabonnement** - Un contact frustre peut vous signaler a la CNIL
- **Verifiez avant d'importer** - Les contacts importes ont-ils consenti?

## Depannage

| Probleme | Cause | Solution |
|----------|-------|----------|
| Pas d'onglet Conformite | Interface ancienne | Rafraichissez ou contactez le support |
| Historique vide | Contact importe | L'historique commence a l'import |
| Desabonnement non pris en compte | Email en cours | Le prochain envoi sera bloque |
| Contact reabonne tout seul | Bug ou erreur | Verifiez l'historique et corrigez |

## Articles lies

- [RGPD et conformite](/help/securite/rgpd-conformite)
- [Creer une campagne email](/help/campagnes/creer-campagne)
- [Importer des contacts](/help/contacts/importer-csv)
