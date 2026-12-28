---
title: Creer une campagne email
description: Guide complet pour creer et lancer votre premiere campagne d'emailing dans ProspectHub, etape par etape.
sidebar_position: 1
---

# Creer une campagne email

## Resume

Apprenez a creer et envoyer une campagne d'emailing pour contacter vos prospects. Vous pourrez personnaliser vos emails, cibler les bons contacts et suivre les resultats.

## Avant de commencer

Vous aurez besoin de:
- Au moins 10 contacts dans votre base
- Votre email d'envoi configure (voir Parametres puis Integrations puis Email)
- Le contenu de votre email (texte, objet)

## Instructions

### 1. Acceder aux campagnes

1. Connectez-vous a ProspectHub
2. Dans le menu de gauche, cliquez sur **Campaigns**
3. La liste de vos campagnes s'affiche (vide si c'est votre premiere)
4. Cliquez sur le bouton **+ Nouvelle campagne** en haut a droite

### 2. Choisir le type de campagne

Vous voyez plusieurs options:

| Type | Description | Quand l'utiliser |
|------|-------------|------------------|
| **Email simple** | Un seul email | Annonce, newsletter, promo |
| **Sequence** | Plusieurs emails automatiques | Prospection, nurturing |
| **A/B Test** | Tester 2 versions | Optimiser vos taux d'ouverture |

Pour debuter, choisissez **Email simple** et cliquez dessus.

### 3. Nommer votre campagne

1. Dans le champ **Nom de la campagne**, tapez un nom explicite
2. Exemple: "Promo Janvier 2024" ou "Relance prospects chauds"
3. Ce nom est pour vous, les destinataires ne le voient pas
4. Cliquez sur **Continuer**

### 4. Selectionner les destinataires

**Option A - Utiliser une liste existante**:
1. Cliquez sur **Choisir une liste**
2. Selectionnez une liste dans le menu deroulant
3. Le nombre de contacts s'affiche

**Option B - Creer un filtre**:
1. Cliquez sur **Creer un filtre**
2. Ajoutez des conditions:
   - Statut = Qualifie
   - Score superieur a 50
   - Derniere activite moins de 30 jours
3. Le nombre de contacts correspondants s'affiche

**Conseil**: Commencez avec un petit groupe (50-100) pour tester.

### 5. Rediger l'email

**Remplir l'expediteur**:
1. **De**: Votre nom (ex: "Marie de ProspectHub")
2. **Email**: Votre adresse email connectee

**Remplir l'objet**:
1. Cliquez dans le champ **Objet**
2. Ecrivez un objet accrocheur (moins de 50 caracteres)
3. Exemples: "Une question pour vous" / "Nouveau: notre offre"

**Rediger le contenu**:
1. Cliquez dans la zone de texte principale
2. Ecrivez votre message
3. Utilisez la barre d'outils pour:
   - **Gras**: Selectionnez du texte et cliquez sur B
   - **Lien**: Selectionnez du texte et cliquez sur l'icone chaine
   - **Image**: Cliquez sur l'icone image et uploadez

### 6. Personnaliser avec des variables

Les variables inserent automatiquement le nom du destinataire, etc.

**Comment ajouter une variable**:
1. Placez votre curseur la ou vous voulez inserer la variable
2. Cliquez sur l'icone **Variables** (un x entre accolades)
3. Choisissez dans la liste: prenom, nom, entreprise, etc.

**Exemple de texte personnalise**:
```
Bonjour [prenom],

J'ai vu que [entreprise] travaille sur...
```

**Conseil**: Ajoutez toujours une valeur par defaut (ex: "Bonjour" si le prenom est vide).

### 7. Envoyer un email de test

**Tres important avant d'envoyer a tous!**

1. Cliquez sur le bouton **Envoyer un test**
2. Entrez votre propre adresse email
3. Cliquez sur **Envoyer**
4. Allez verifier votre boite email
5. Verifiez:
   - L'objet s'affiche correctement
   - Les liens fonctionnent
   - Les images apparaissent
   - Le texte est lisible

### 8. Choisir le moment d'envoi

**Option A - Envoyer maintenant**:
1. Cliquez sur **Envoyer maintenant**
2. Confirmez en cliquant sur **Oui, envoyer**
3. La campagne part immediatement

**Option B - Planifier**:
1. Cliquez sur **Planifier**
2. Choisissez la **date** dans le calendrier
3. Choisissez l'**heure** (9h-11h ou 14h-16h recommande)
4. Cliquez sur **Planifier la campagne**

### 9. Suivre les resultats

Apres l'envoi, retournez dans Campaigns et cliquez sur votre campagne.

| Metrique | Bon resultat | Ce que ca signifie |
|----------|-------------|-------------------|
| Delivres | Plus de 95% | Vos emails arrivent bien |
| Ouverts | Plus de 20% | Votre objet attire |
| Cliques | Plus de 2% | Votre contenu interesse |
| Reponses | Plus de 1% | Vous engagez vos prospects |

## Conseils

- **Testez toujours** avant d'envoyer a toute votre liste
- **Evitez les mots spam** comme GRATUIT, URGENT, 100%
- **Envoyez le mardi ou jeudi** entre 9h et 11h pour de meilleurs resultats
- **Gardez vos emails courts** (moins de 150 mots)

## Depannage

| Probleme | Cause | Solution |
|----------|-------|----------|
| "Pas d'expediteur" | Email non configure | Allez dans Parametres puis Integrations puis Email |
| Faible taux d'ouverture | Objet pas assez accrocheur | Testez differents objets avec l'A/B testing |
| Beaucoup de rebonds | Emails invalides | Nettoyez votre liste de contacts |
| Email en spam | Contenu problematique | Evitez les mots spam, ajoutez du texte |

## Articles lies

- [Utiliser les variables de personnalisation](/help/campagnes/variables-personnalisation)
- [Connecter votre email Gmail](/help/integrations/connecter-gmail)
- [Analyser vos resultats](/help/rapports/creer-rapport)
