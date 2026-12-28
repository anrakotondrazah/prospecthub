---
title: Connecter Gmail
description: Synchronisez votre compte Gmail pour envoyer des emails depuis ProspectHub et suivre automatiquement vos conversations.
sidebar_position: 1
---

# Connecter Gmail

## Resume

Connectez votre compte Gmail a ProspectHub pour envoyer des emails directement depuis l'application, et voir automatiquement tous vos echanges avec vos prospects dans leur fiche.

## Avant de commencer

Vous aurez besoin de:
- Un compte Gmail (personnel ou Google Workspace)
- Votre mot de passe Gmail
- 5 minutes

## Instructions

### 1. Acceder aux parametres d'integration

1. Connectez-vous a ProspectHub
2. Cliquez sur **Parametres** (icone engrenage en bas a gauche)
3. Dans le menu, cliquez sur **Integrations**
4. Cliquez sur **Email**

### 2. Choisir Gmail

1. Vous voyez plusieurs options: Gmail, Outlook, SMTP
2. Trouvez la ligne **Gmail**
3. Cliquez sur le bouton **Connecter** a droite

### 3. Se connecter a Google

Une fenetre Google s'ouvre:

1. **Choisir un compte**: Si vous avez plusieurs comptes Google, selectionnez celui a connecter
2. **Entrer votre email**: Si demande, tapez votre adresse Gmail
3. **Entrer votre mot de passe**: Tapez votre mot de passe
4. **Validation en 2 etapes**: Si active, entrez le code recu par SMS ou application

### 4. Autoriser ProspectHub

Google vous demande d'autoriser l'acces:

1. Lisez les autorisations demandees:
   - Lire vos emails
   - Envoyer des emails en votre nom
   - Gerer vos contacts
2. Cliquez sur **Autoriser** ou **Allow**
3. La fenetre se ferme automatiquement

**Note de securite**: ProspectHub a besoin de ces autorisations pour fonctionner. Vos donnees restent securisees.

### 5. Verifier la connexion

De retour dans ProspectHub:

1. Vous voyez maintenant **Gmail connecte** avec une coche verte
2. Votre adresse email s'affiche
3. La connexion est active

### 6. Configurer les options de synchronisation

Plusieurs options sont disponibles:

**Synchroniser les emails existants:**
1. Cliquez sur **Options** ou l'icone engrenage
2. Choisissez la periode a importer:
   - 7 derniers jours
   - 30 derniers jours
   - 90 derniers jours
3. Les emails avec vos contacts seront importes

**Definir Gmail par defaut:**
1. Cochez **Utiliser comme expediteur par defaut**
2. Tous vos emails partiront de cette adresse

### 7. Tester l'envoi d'email

Verifiez que tout fonctionne:

1. Allez dans **Leads**
2. Ouvrez un lead
3. Cliquez sur **Envoyer un email**
4. Redigez un message de test
5. Envoyez-le a vous-meme
6. Verifiez dans votre boite Gmail qu'il est bien envoye

## Ce qui se passe apres la connexion

**Envoi d'emails:**
- Vous pouvez envoyer des emails depuis ProspectHub
- Les emails apparaissent dans votre dossier "Envoyes" Gmail

**Synchronisation:**
- Les emails recus de vos contacts apparaissent dans leur fiche
- Les reponses sont detectees automatiquement
- L'historique complet est visible

**Campagnes:**
- Vos campagnes partent depuis votre adresse Gmail
- Meilleure delivrabilite qu'une adresse generique

## Deconnecter Gmail

Si vous voulez arreter la synchronisation:

1. Allez dans **Parametres** puis **Integrations** puis **Email**
2. Cliquez sur **Deconnecter** a cote de Gmail
3. Confirmez en cliquant sur **Oui, deconnecter**
4. La connexion est supprimee

**Note**: Les emails deja synchronises restent dans ProspectHub.

## Conseils

- **Utilisez votre email professionnel** pour une meilleure credibilite
- **Activez la double authentification** sur Gmail pour plus de securite
- **Verifiez vos limites d'envoi** - Gmail limite a 500 emails/jour (2000 pour Workspace)
- **Configurez votre signature** dans les parametres ProspectHub

## Depannage

| Probleme | Cause | Solution |
|----------|-------|----------|
| Connexion echouee | Mot de passe incorrect | Verifiez votre mot de passe Gmail |
| "Acces refuse" | Autorisation bloquee | Autorisez les applications tierces dans Google |
| Emails non synchronises | Delai normal | Attendez quelques minutes et rafraichissez |
| Erreur d'envoi | Limite atteinte | Attendez 24h ou utilisez un autre compte |
| Bouton Connecter grise | Deja connecte | Verifiez si Gmail est deja connecte |

## Articles lies

- [Connecter Google Calendar](/help/integrations/connecter-google-calendar)
- [Creer une campagne email](/help/campagnes/creer-campagne)
- [Creer un lead](/help/contacts/creer-lead)
