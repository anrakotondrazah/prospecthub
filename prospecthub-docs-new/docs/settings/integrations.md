---
sidebar_position: 3
---

# Integrations

Connectez ProspectHub a vos outils favoris pour centraliser vos donnees et automatiser vos workflows.

![Integrations](/img/screenshots/settings-integrations.png)

## Vue d'ensemble

ProspectHub propose des integrations natives avec les outils les plus populaires. Accedez a **Parametres** > **Integrations** pour gerer vos connexions.

### Statuts des integrations

| Statut | Description |
|--------|-------------|
| **Connecte** | Integration active et fonctionnelle |
| **A configurer** | Connexion etablie, configuration requise |
| **Deconnecte** | Integration disponible mais non active |
| **Erreur** | Probleme de connexion a resoudre |

## Configuration email

Connectez votre messagerie pour envoyer et recevoir des emails directement depuis ProspectHub.

### Gmail / Google Workspace

**Fonctionnalites :**
- Envoi d'emails depuis ProspectHub
- Synchronisation bidirectionnelle
- Tracking des ouvertures et clics
- Acces a l'historique des conversations

**Configuration :**
1. Cliquez sur **Connecter Gmail**
2. Autorisez l'acces a votre compte Google
3. Selectionnez les boites a synchroniser

:::tip
Utilisez un compte Google Workspace pour une meilleure delivrabilite professionnelle.
:::

### Microsoft Outlook / Office 365

**Fonctionnalites :**
- Integration complete avec Outlook
- Synchronisation des emails
- Acces au calendrier
- Support des alias d'email

**Configuration :**
1. Cliquez sur **Connecter Outlook**
2. Authentifiez-vous avec votre compte Microsoft
3. Accordez les permissions requises

### SMTP personnalise

Pour les configurations avancees ou les serveurs email proprietaires.

**Parametres requis :**
- Serveur SMTP (ex: smtp.votredomaine.com)
- Port (587 pour TLS, 465 pour SSL)
- Nom d'utilisateur et mot de passe
- Methode de chiffrement (TLS recommande)

:::warning
Testez votre configuration SMTP avant l'envoi en masse pour eviter les echecs de livraison.
:::

## Calendrier

Synchronisez vos rendez-vous et reunions avec votre calendrier.

### Google Calendar

**Fonctionnalites :**
- Synchronisation bidirectionnelle des evenements
- Creation de reunions depuis ProspectHub
- Affichage des disponibilites
- Rappels automatiques

:::info
L'integration Google Calendar sera bientot disponible.
:::

### Microsoft Outlook Calendar

**Fonctionnalites :**
- Synchronisation avec Outlook
- Integration Teams pour les reunions
- Gestion des invitations

:::info
L'integration Outlook Calendar sera bientot disponible.
:::

### Calendly / Cal.com

Integrez vos outils de prise de rendez-vous pour :
- Proposer des creneaux aux prospects
- Creer automatiquement des activites
- Mettre a jour le statut des leads

## CRM externes

Synchronisez vos donnees avec d'autres CRM.

### HubSpot

**Synchronisation disponible :**
- Contacts et entreprises
- Deals et opportunites
- Activites et notes
- Proprietes personnalisees

**Direction de sync :**
- ProspectHub vers HubSpot
- HubSpot vers ProspectHub
- Bidirectionnelle

:::info
L'integration HubSpot sera bientot disponible.
:::

### Salesforce

**Objets synchronises :**
- Leads et Contacts
- Accounts (Entreprises)
- Opportunities (Deals)
- Tasks et Events

:::info
L'integration Salesforce sera bientot disponible.
:::

### Pipedrive

Importez et synchronisez vos donnees Pipedrive pour une migration en douceur.

## Communication

Connectez vos outils de communication d'equipe.

### Slack

**Notifications disponibles :**
- Nouveau lead assigne
- Deal gagne ou perdu
- Mention dans un commentaire
- Rappel de tache

**Configuration :**
1. Cliquez sur **Connecter Slack**
2. Selectionnez votre workspace
3. Choisissez le canal de notifications

:::info
L'integration Slack sera bientot disponible.
:::

### Microsoft Teams

**Fonctionnalites :**
- Notifications dans les canaux
- Creation de reunions Teams
- Partage de fiches leads/deals

:::info
L'integration Teams sera bientot disponible.
:::

## Automatisation

Connectez des plateformes d'automatisation pour des workflows avances.

### Zapier

Creez des automatisations sans code avec plus de 5000 applications.

**Triggers disponibles :**
- Nouveau lead cree
- Lead converti en deal
- Deal gagne
- Formulaire soumis

**Actions disponibles :**
- Creer un lead
- Mettre a jour un contact
- Ajouter une note
- Assigner a un membre

:::info
L'integration Zapier sera bientot disponible.
:::

### Make (ex-Integromat)

Alternative a Zapier avec des scenarios visuels complexes.

### n8n

Pour les utilisateurs techniques, connectez votre instance n8n self-hosted.

## Signature electronique

Faites signer vos devis et contrats directement depuis ProspectHub.

### OpenSign

**Fonctionnalites :**
- Creation de documents a signer
- Envoi pour signature
- Suivi du statut
- Stockage securise des documents signes

**Configuration :**
1. Creez un compte OpenSign
2. Generez une cle API
3. Collez la cle dans ProspectHub

![OpenSign](/img/screenshots/settings-integrations.png)

:::tip
La signature electronique accelere considerablement le cycle de vente.
:::

## Cles API

Gerez les acces API pour vos integrations personnalisees.

### Creer une cle API

1. Accedez a **Parametres** > **Integrations** > **API**
2. Cliquez sur **Nouvelle cle API**
3. Nommez votre cle (ex: "Integration interne")
4. Selectionnez les permissions
5. Copiez et stockez la cle de maniere securisee

### Permissions disponibles

| Permission | Description |
|------------|-------------|
| **leads:read** | Lecture des leads |
| **leads:write** | Creation/modification des leads |
| **deals:read** | Lecture des deals |
| **deals:write** | Creation/modification des deals |
| **companies:read** | Lecture des entreprises |
| **companies:write** | Creation/modification des entreprises |

:::warning
Ne partagez jamais vos cles API. Regenerez-les immediatement en cas de compromission.
:::
