---
title: Creer un rapport personnalise
description: Construisez des rapports sur mesure pour analyser vos performances commerciales et prendre de meilleures decisions.
sidebar_position: 1
---

# Creer un rapport personnalise

## Resume

Les rapports vous permettent de visualiser vos donnees en graphiques et tableaux. Suivez vos ventes, analysez vos leads et mesurez vos performances.

## Avant de commencer

Vous aurez besoin de:
- Un compte ProspectHub avec des donnees (leads, deals, campagnes)
- Une question a laquelle vous voulez repondre avec les donnees

## Instructions

### 1. Acceder aux rapports

1. Connectez-vous a ProspectHub
2. Dans le menu de gauche, cliquez sur **Reports**
3. Vous voyez la liste des rapports existants
4. Cliquez sur **+ Nouveau rapport** en haut a droite

### 2. Choisir le type de visualisation

Selectionnez comment vous voulez voir vos donnees:

| Type | A quoi ca ressemble | Quand l'utiliser |
|------|---------------------|------------------|
| **Graphique en barres** | Barres verticales | Comparer des valeurs |
| **Graphique en ligne** | Courbe evolutive | Suivre une tendance |
| **Camembert** | Cercle avec parts | Voir des proportions |
| **Tableau** | Lignes et colonnes | Voir le detail |
| **Nombre** | Un gros chiffre | Afficher un KPI |

Cliquez sur le type choisi.

### 3. Selectionner la source de donnees

Choisissez sur quoi porte le rapport:

| Source | Ce que vous analysez |
|--------|---------------------|
| **Leads** | Vos prospects (nombre, origine, statut) |
| **Deals** | Vos opportunites (montant, etapes, conversion) |
| **Campagnes** | Vos emails (ouvertures, clics, reponses) |
| **Activites** | Vos actions (appels, reunions, taches) |
| **Utilisateurs** | Performance de l'equipe |

Cliquez sur la source choisie.

### 4. Configurer les dimensions

Les dimensions definissent comment regrouper les donnees.

**Exemple:** Pour voir les leads par source
1. Cliquez sur **+ Ajouter une dimension**
2. Selectionnez **Source** dans la liste
3. Vos leads seront regroupes par source (Site web, LinkedIn, etc.)

**Dimensions courantes:**
| Dimension | Ce qu'elle regroupe |
|-----------|---------------------|
| **Date** | Par jour, semaine, mois |
| **Source** | Par origine du lead |
| **Statut** | Par etat actuel |
| **Responsable** | Par membre de l'equipe |
| **Etape** | Par position dans le pipeline |

### 5. Choisir les metriques

Les metriques sont les valeurs que vous voulez mesurer.

**Exemple:** Compter le nombre de leads
1. Cliquez sur **+ Ajouter une metrique**
2. Selectionnez **Nombre** ou **Somme**
3. Choisissez le champ (ex: Leads pour compter)

**Metriques courantes:**
| Metrique | Ce qu'elle calcule |
|----------|-------------------|
| **Nombre** | Combien d'elements |
| **Somme** | Total d'une valeur (montant) |
| **Moyenne** | Valeur moyenne |
| **Min/Max** | Valeur la plus basse/haute |
| **Taux** | Pourcentage (conversion) |

### 6. Appliquer des filtres

Limitez les donnees a analyser:

1. Cliquez sur **+ Ajouter un filtre**
2. Choisissez le champ (ex: Date de creation)
3. Choisissez l'operateur (est apres, est egal a, etc.)
4. Choisissez la valeur (ex: 1er janvier 2024)

**Filtres utiles:**
| Filtre | Effet |
|--------|-------|
| Date des 30 derniers jours | Donnees recentes |
| Statut = Gagne | Seulement les succes |
| Responsable = Moi | Mes propres donnees |
| Montant > 5000 | Gros deals uniquement |

### 7. Previsualiser le rapport

1. Cliquez sur **Apercu** ou attendez le rafraichissement automatique
2. Le graphique ou tableau s'affiche
3. Verifiez que ca correspond a ce que vous voulez
4. Ajustez les parametres si necessaire

### 8. Nommer et enregistrer

1. En haut, dans le champ **Nom du rapport**, tapez un titre clair
2. Exemple: "Leads par source - Janvier 2024"
3. Cliquez sur **Enregistrer**
4. Le rapport est sauvegarde et accessible dans la liste

### 9. Exporter les donnees

Pour partager ou analyser ailleurs:

1. Ouvrez votre rapport
2. Cliquez sur l'icone **Exporter** (fleche vers le haut)
3. Choisissez le format:
   - **CSV** pour Excel ou Google Sheets
   - **PDF** pour imprimer ou envoyer
4. Le fichier se telecharge

## Exemples de rapports utiles

| Rapport | Configuration |
|---------|---------------|
| **Leads par source ce mois** | Source + Nombre + Filtre: ce mois |
| **Evolution des deals** | Date (semaine) + Somme montant + Ligne |
| **Performance equipe** | Responsable + Nombre deals gagnes |
| **Taux de conversion** | Etape + Nombre + Pipeline |
| **Campagnes efficaces** | Campagne + Taux d'ouverture |

## Conseils

- **Commencez simple** avec une dimension et une metrique
- **Nommez clairement** vos rapports pour les retrouver
- **Ajoutez au tableau de bord** les rapports importants
- **Verifiez regulierement** vos KPIs cles

## Depannage

| Probleme | Cause | Solution |
|----------|-------|----------|
| Rapport vide | Pas de donnees correspondantes | Verifiez vos filtres |
| Graphique illisible | Trop de donnees | Ajoutez des filtres ou changez de vue |
| Chiffres incorrects | Mauvaise metrique | Verifiez la formule (nombre vs somme) |
| Rapport non sauvegarde | Erreur reseau | Verifiez votre connexion et refaites |

## Articles lies

- [Creer un tableau de bord](/help/rapports/creer-dashboard)
- [Gerer vos deals](/help/pipeline/gerer-deals)
- [Importer des contacts](/help/contacts/importer-csv)
