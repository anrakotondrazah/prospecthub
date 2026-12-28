---
title: Utiliser les variables de personnalisation
description: Personnalisez vos emails avec le prenom et l'entreprise de chaque destinataire pour augmenter vos taux d'ouverture.
sidebar_position: 2
---

# Utiliser les variables de personnalisation

## Resume

Les variables de personnalisation permettent d'inserer automatiquement le prenom, le nom de l'entreprise ou d'autres informations de chaque destinataire dans vos emails. Resultat: vos emails semblent ecrits a la main!

## Avant de commencer

Vous aurez besoin de:
- Une campagne email en cours de creation
- Des contacts avec les informations que vous voulez utiliser (prenom, entreprise, etc.)

## Instructions

### 1. Ouvrir l'editeur d'email

1. Creez ou modifiez une campagne (voir [Creer une campagne](/help/campagnes/creer-campagne))
2. Arrivez a l'etape de redaction du contenu
3. Cliquez dans la zone de texte principale

### 2. Comprendre les variables disponibles

Voici toutes les variables que vous pouvez utiliser:

| Variable | Ce qu'elle insere | Exemple |
|----------|-------------------|---------|
| prenom | Le prenom du contact | Marie |
| nom | Le nom de famille | Dupont |
| email | L'adresse email | marie@acme.fr |
| entreprise | Le nom de l'entreprise | Acme Corp |
| poste | La fonction | Directrice Marketing |
| telephone | Le numero | 06 12 34 56 78 |
| ville | La ville | Paris |

### 3. Inserer une variable dans l'objet

**Methode 1 - Via le bouton**:
1. Cliquez dans le champ **Objet**
2. Placez votre curseur a l'endroit voulu
3. Cliquez sur l'icone **Variables** (a cote du champ)
4. Selectionnez la variable souhaitee (ex: prenom)
5. La variable apparait dans l'objet

**Exemple d'objet personnalise**:
"[prenom], une question rapide pour vous"

### 4. Inserer une variable dans le corps de l'email

**Methode 1 - Via le bouton**:
1. Cliquez dans la zone de texte
2. Placez votre curseur la ou vous voulez la variable
3. Dans la barre d'outils, cliquez sur l'icone **Variables** (un x entre accolades)
4. Une liste deroulante apparait
5. Cliquez sur la variable souhaitee

**Methode 2 - En tapant**:
1. Tapez deux accolades ouvrantes
2. Commencez a taper le nom de la variable
3. Une liste de suggestions apparait
4. Cliquez sur la variable ou appuyez sur Entree

### 5. Definir une valeur par defaut

**Pourquoi c'est important**: Si un contact n'a pas de prenom dans sa fiche, l'email affichera un blanc. La valeur par defaut evite ca.

**Comment faire**:
1. Apres avoir insere la variable, cliquez dessus
2. Un petit menu apparait
3. Dans le champ **Valeur par defaut**, tapez le texte de remplacement
4. Exemple: Pour prenom, mettez "Bonjour"

**Resultat**:
- Contact avec prenom "Marie" recoit: "Bonjour Marie"
- Contact sans prenom recoit: "Bonjour"

### 6. Previsualiser le resultat

**Verifier avant d'envoyer**:
1. Cliquez sur le bouton **Apercu** en haut a droite
2. Un apercu de l'email s'affiche
3. Par defaut, vous voyez avec un contact aleatoire
4. Utilisez les fleches pour voir avec d'autres contacts
5. Verifiez que les variables sont bien remplacees

### 7. Exemple complet

**Ce que vous ecrivez**:
```
Bonjour [prenom],

Je me permets de vous contacter car j'ai vu que [entreprise] 
travaille dans le secteur [secteur].

Auriez-vous 15 minutes cette semaine pour en discuter?

Cordialement,
Votre nom
```

**Ce que Marie Dupont de Acme Corp recoit**:
```
Bonjour Marie,

Je me permets de vous contacter car j'ai vu que Acme Corp 
travaille dans le secteur Technologie.

Auriez-vous 15 minutes cette semaine pour en discuter?

Cordialement,
Votre nom
```

## Conseils

- **Toujours definir une valeur par defaut** pour eviter les blancs embarrassants
- **Testez avec plusieurs contacts** avant d'envoyer pour verifier
- **Utilisez le prenom dans l'objet** pour augmenter le taux d'ouverture de 20%
- **Ne surchargez pas** - 2-3 variables par email suffisent

## Depannage

| Probleme | Cause | Solution |
|----------|-------|----------|
| Variable affiche un blanc | Donnee manquante | Definissez une valeur par defaut |
| Variable non remplacee | Mauvaise syntaxe | Utilisez le bouton au lieu de taper |
| Prenom en minuscules | Format de la donnee | La variable affiche tel quel, verifiez vos donnees |
| Variable inexistante | Champ personnalise | Creez le champ dans Parametres puis Proprietes |

## Articles lies

- [Creer une campagne email](/help/campagnes/creer-campagne)
- [Importer des contacts avec toutes leurs infos](/help/contacts/importer-csv)
- [Creer un workflow automatise](/help/automatisation/creer-workflow)
