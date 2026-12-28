---
title: Creer un workflow d'automatisation
description: Automatisez vos taches repetitives comme l'envoi d'emails de bienvenue ou les rappels de suivi.
sidebar_position: 1
---

# Creer un workflow d'automatisation

## Resume

Un workflow automatise des actions a votre place. Par exemple: quand un nouveau lead arrive, lui envoyer automatiquement un email de bienvenue. Fini les oublis!

## Avant de commencer

Vous aurez besoin de:
- Un compte ProspectHub avec acces aux automatisations
- Une idee claire de ce que vous voulez automatiser
- Les templates d'emails si vous voulez envoyer des emails automatiques

## Instructions

### 1. Acceder aux automatisations

1. Connectez-vous a ProspectHub
2. Dans le menu de gauche, cliquez sur **Automatisations**
3. La liste de vos workflows s'affiche
4. Cliquez sur **+ Nouveau workflow** en haut a droite

### 2. Nommer votre workflow

1. Dans le champ **Nom**, tapez un nom explicite
2. Exemples:
   - "Email de bienvenue nouveau lead"
   - "Rappel 3 jours apres demo"
   - "Notification deal gagne"
3. Ce nom vous aide a retrouver le workflow plus tard

### 3. Choisir le declencheur

Le declencheur est l'evenement qui demarre le workflow.

**Comment choisir**:
1. Cliquez sur **+ Ajouter un declencheur**
2. Une liste d'options apparait
3. Choisissez celui qui correspond:

| Declencheur | Quand il se declenche | Exemple d'utilisation |
|-------------|----------------------|----------------------|
| **Nouveau lead** | Un contact est ajoute | Email de bienvenue |
| **Lead mis a jour** | Une info change | Notification interne |
| **Deal cree** | Une opportunite est creee | Alerte manager |
| **Deal deplace** | Le deal change d'etape | Email de suivi |
| **Formulaire soumis** | Quelqu'un remplit un formulaire | Reponse automatique |

4. Cliquez sur le declencheur choisi

### 4. Ajouter des conditions (optionnel mais recommande)

Les conditions filtrent pour que le workflow ne se declenche que dans certains cas.

**Comment ajouter une condition**:
1. Sous le declencheur, cliquez sur **+ Ajouter une condition**
2. Choisissez le champ a verifier (ex: Source)
3. Choisissez l'operateur (ex: est egal a)
4. Choisissez la valeur (ex: Site web)

**Exemples de conditions utiles**:
| Condition | Effet |
|-----------|-------|
| Source = Site web | Seulement les leads venant du site |
| Score superieur a 50 | Seulement les leads chauds |
| Entreprise n'est pas vide | Seulement les contacts B2B |

### 5. Ajouter une action

L'action est ce que le workflow fait automatiquement.

**Comment ajouter une action**:
1. Cliquez sur **+ Ajouter une action**
2. Choisissez le type d'action:

| Action | Ce qu'elle fait |
|--------|-----------------|
| **Envoyer un email** | Envoie un email au contact |
| **Creer une tache** | Cree un rappel pour votre equipe |
| **Notifier** | Envoie une notification Slack/email interne |
| **Modifier un champ** | Change une info du contact |
| **Assigner** | Attribue le lead a quelqu'un |

3. Configurez l'action:
   - Pour un email: selectionnez ou creez le template
   - Pour une tache: definissez le titre et l'echeance
   - Pour une notification: choisissez le destinataire

### 6. Ajouter un delai (optionnel)

Le delai permet d'attendre avant d'executer une action.

**Comment ajouter un delai**:
1. Entre deux actions, cliquez sur **+ Ajouter un delai**
2. Choisissez la duree:
   - Minutes / Heures / Jours
3. Exemple: "Attendre 2 jours" avant d'envoyer une relance

**Exemple de workflow avec delai**:
1. Declencheur: Nouveau lead
2. Action 1: Envoyer email de bienvenue
3. Delai: Attendre 3 jours
4. Action 2: Envoyer email de suivi
5. Delai: Attendre 7 jours
6. Action 3: Creer tache "Appeler le lead"

### 7. Tester le workflow

**Tres important avant d'activer!**

1. Cliquez sur le bouton **Tester** en haut a droite
2. Selectionnez un contact de test (vous-meme ou un contact fictif)
3. Cliquez sur **Executer le test**
4. Verifiez:
   - Les conditions sont-elles evaluees correctement?
   - Les emails sont-ils envoyes?
   - Les taches sont-elles creees?

### 8. Activer le workflow

1. Verifiez une derniere fois la configuration
2. En haut a droite, cliquez sur le bouton **Activer**
3. Le bouton passe au vert
4. Votre workflow est maintenant actif!

**Pour desactiver**: Cliquez a nouveau sur le bouton (il devient gris)

### 9. Surveiller les executions

1. Cliquez sur votre workflow
2. Allez dans l'onglet **Historique**
3. Vous voyez chaque execution avec:
   - Le contact concerne
   - La date et l'heure
   - Le resultat (succes ou erreur)

## Conseils

- **Commencez simple** avec un seul declencheur et une seule action
- **Testez toujours** avant d'activer pour eviter les envois accidentels
- **Utilisez des conditions** pour cibler precisement
- **Verifiez l'historique** regulierement pour detecter les problemes

## Depannage

| Probleme | Cause | Solution |
|----------|-------|----------|
| Workflow ne se declenche pas | Conditions trop restrictives | Verifiez et simplifiez les conditions |
| Email non envoye | Template manquant | Creez ou selectionnez un template |
| Trop d'executions | Pas de conditions | Ajoutez des filtres |
| Erreur dans l'historique | Donnee manquante | Verifiez les champs du contact |

## Articles lies

- [Declencheurs disponibles](/help/automatisation/declencheurs)
- [Creer une campagne email](/help/campagnes/creer-campagne)
- [Creer un lead](/help/contacts/creer-lead)
