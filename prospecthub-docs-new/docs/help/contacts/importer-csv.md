---
title: Importer des contacts depuis un fichier CSV
description: Apprenez a importer une liste de contacts depuis un fichier Excel ou CSV dans ProspectHub en quelques minutes.
sidebar_position: 1
---

# Importer des contacts depuis un fichier CSV

## Resume

Ce guide vous explique comment importer vos contacts existants dans ProspectHub a partir d'un fichier CSV ou Excel. Vous pourrez ainsi recuperer tous vos prospects d'un ancien CRM ou d'un fichier Excel.

## Avant de commencer

Vous aurez besoin de:
- Un fichier CSV ou Excel avec vos contacts
- Les colonnes: Prenom, Nom, Email (minimum)
- Acces a ProspectHub avec les droits d'import

## Instructions

### 1. Preparer votre fichier

Votre fichier doit avoir ces colonnes (l'ordre n'est pas important):

| Colonne | Obligatoire | Exemple |
|---------|-------------|---------|
| Prenom | Oui | Jean |
| Nom | Oui | Dupont |
| Email | Oui | jean@exemple.fr |
| Telephone | Non | 0612345678 |
| Entreprise | Non | Acme Corp |
| Poste | Non | Directeur Commercial |

**Comment verifier votre fichier**:
1. Ouvrez votre fichier dans Excel ou Google Sheets
2. Verifiez que la **premiere ligne** contient les noms des colonnes
3. Verifiez qu'il n'y a pas de lignes vides au milieu
4. Sauvegardez au format CSV si ce n'est pas deja fait

### 2. Acceder a l'import

1. Connectez-vous a ProspectHub
2. Cliquez sur **Leads** dans le menu de gauche
3. Regardez en haut a droite de la page
4. Cliquez sur l'icone **Import** (une fleche pointant vers le haut)
5. Un panneau s'ouvre sur le cote droit

### 3. Selectionner votre fichier

1. Cliquez sur le bouton **Choisir un fichier**
2. Naviguez jusqu'a l'emplacement de votre fichier sur votre ordinateur
3. Selectionnez votre fichier CSV ou Excel
4. Double-cliquez dessus pour le selectionner
5. Le nom du fichier apparait a l'ecran avec un apercu

**Taille maximale**: 10 Mo (environ 50 000 contacts)

### 4. Mapper les colonnes

ProspectHub vous montre vos colonnes a gauche et ses champs a droite.

**Comment faire le mapping**:
1. Pour chaque colonne de **votre fichier** (a gauche)
2. Cliquez sur le **menu deroulant** a droite
3. Selectionnez le **champ ProspectHub** correspondant

**Exemples de mapping**:
| Votre colonne | Champ ProspectHub |
|---------------|-------------------|
| Prenom | Prenom |
| Nom | Nom |
| E-mail | Email |
| Societe | Entreprise |
| Tel | Telephone |

**Astuce**: ProspectHub essaie de deviner automatiquement. Verifiez quand meme!

### 5. Gerer les doublons

Choisissez que faire si un contact existe deja (meme email):

| Option | Ce qui se passe | Quand l'utiliser |
|--------|-----------------|------------------|
| **Ignorer** | Le doublon n'est pas importe | Vous voulez garder vos donnees actuelles |
| **Mettre a jour** | Les infos sont remplacees | Vous voulez rafraichir les donnees |
| **Creer quand meme** | Vous aurez 2 fiches | Deconseille |

**Conseil**: Choisissez **Ignorer** si vous n'etes pas sur.

### 6. Lancer l'import

1. Verifiez l'apercu en bas de la page
2. Cliquez sur le bouton **Importer**
3. Une barre de progression s'affiche
4. **Attendez** la fin (peut prendre quelques minutes si beaucoup de contacts)
5. Ne fermez pas la page pendant l'import

### 7. Verifier le resultat

Une fois l'import termine, un rapport s'affiche:

| Indicateur | Signification |
|------------|---------------|
| Importes | Nombre de contacts crees avec succes |
| Doublons ignores | Contacts deja existants (non importes) |
| Erreurs | Lignes avec problemes (email invalide, etc.) |

**Que faire en cas d'erreurs**:
1. Telechargez le rapport d'erreurs
2. Corrigez les lignes problematiques dans votre fichier
3. Re-importez uniquement les lignes corrigees

## Conseils

- **Testez d'abord avec 5-10 contacts** avant d'importer des milliers
- **Sauvegardez votre fichier original** au cas ou
- **Verifiez l'encodage UTF-8** pour que les accents s'affichent correctement

**Comment sauvegarder en UTF-8 dans Excel**:
1. Fichier puis Enregistrer sous
2. Choisissez "CSV UTF-8" comme format
3. Cliquez sur Enregistrer

## Depannage

| Probleme | Cause | Solution |
|----------|-------|----------|
| Accents mal affiches (Ã©, Ã ) | Mauvais encodage | Sauvegardez en UTF-8 |
| Colonnes non reconnues | Noms differents | Faites le mapping manuellement |
| Import tres lent | Fichier trop gros | Divisez en plusieurs fichiers de 10 000 lignes |
| "Fichier invalide" | Format incorrect | Verifiez que c'est bien un CSV |
| Beaucoup de doublons | Contacts deja presents | Normal, choisissez "Ignorer" |

## Articles lies

- [Creer un lead manuellement](/help/contacts/creer-lead)
- [Creer votre premiere campagne](/help/campagnes/creer-campagne)
- [Configurer votre pipeline](/help/pipeline/personnaliser-pipeline)
