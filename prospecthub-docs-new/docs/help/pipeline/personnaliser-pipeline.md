---
title: Personnaliser votre pipeline
description: Configurez les etapes de votre pipeline de vente selon votre processus commercial unique.
sidebar_position: 2
---

# Personnaliser votre pipeline

## Resume

Le pipeline represente les etapes par lesquelles passent vos opportunites de vente. Personnalisez-le pour qu'il corresponde exactement a votre facon de vendre.

## Avant de commencer

Vous aurez besoin de:
- Un compte ProspectHub avec les droits administrateur
- Une idee claire de votre processus de vente

## Instructions

### 1. Acceder aux parametres du pipeline

1. Connectez-vous a ProspectHub
2. Cliquez sur **Parametres** (icone engrenage en bas a gauche)
3. Dans le menu, cliquez sur **Donnees**
4. Cliquez sur **Pipelines**
5. Vous voyez la liste de vos pipelines (au moins un par defaut)

### 2. Modifier un pipeline existant

1. Cliquez sur le nom du pipeline a modifier
2. La page d'edition s'ouvre avec toutes les etapes

**Renommer le pipeline:**
1. En haut, cliquez sur le nom actuel
2. Tapez le nouveau nom (ex: "Ventes France")
3. Appuyez sur Entree

### 3. Renommer une etape

1. Trouvez l'etape a renommer
2. Cliquez sur son nom
3. Tapez le nouveau nom
4. Appuyez sur Entree

**Exemples de noms d'etapes:**
| Etape generique | Votre entreprise (exemple) |
|-----------------|---------------------------|
| Nouveau | Premier contact |
| Qualification | Decouverte des besoins |
| Proposition | Devis envoye |
| Negociation | Discussion prix |

### 4. Ajouter une nouvelle etape

1. Cliquez sur **+ Ajouter une etape** (a droite de la derniere etape)
2. Tapez le nom de la nouvelle etape
3. Appuyez sur Entree
4. L'etape apparait a la fin

**Ou placer la nouvelle etape:**
1. L'etape est creee a la fin
2. Pour la deplacer, voir l'etape 5

### 5. Reordonner les etapes

1. Passez votre souris sur l'etape a deplacer
2. A gauche, vous voyez une icone de deplacement (6 points)
3. Cliquez et maintenez sur cette icone
4. Faites glisser l'etape vers sa nouvelle position
5. Relachez

**L'ordre des etapes** doit refleter la progression naturelle de vos ventes.

### 6. Definir les probabilites

Chaque etape a une probabilite de gagner le deal:

1. Cliquez sur l'etape a configurer
2. Trouvez le champ **Probabilite**
3. Entrez un pourcentage (0 a 100)

**Exemple de probabilites:**
| Etape | Probabilite | Explication |
|-------|-------------|-------------|
| Nouveau | 10% | Contact etabli mais rien de concret |
| Qualification | 25% | Besoin identifie |
| Demo | 50% | Demonstration faite |
| Proposition | 75% | Devis envoye |
| Negociation | 90% | Discussion du prix |
| Gagne | 100% | Affaire conclue |

**A quoi ca sert:** Le chiffre d'affaires previsionnel est calcule automatiquement:
- Deal de 10 000 EUR a l'etape "Demo" (50%) = 5 000 EUR previsionnel

### 7. Choisir les couleurs

1. Cliquez sur l'etape a personnaliser
2. Trouvez le champ **Couleur**
3. Cliquez sur le carre de couleur
4. Choisissez une nouvelle couleur
5. La couleur s'applique immediatement

**Conseils couleurs:**
- Vert pour les etapes positives (Gagne)
- Rouge pour les etapes negatives (Perdu)
- Bleu/Violet pour les etapes intermediaires

### 8. Supprimer une etape

**Attention:** Vous ne pouvez supprimer une etape que si elle ne contient aucun deal.

1. Deplacez d'abord tous les deals vers une autre etape
2. Passez votre souris sur l'etape vide
3. Cliquez sur l'icone poubelle a droite
4. Confirmez la suppression

**Les etapes "Gagne" et "Perdu"** ne peuvent pas etre supprimees.

### 9. Creer un nouveau pipeline

Si vous avez plusieurs types de ventes differents:

1. Dans la page Pipelines, cliquez sur **+ Nouveau pipeline**
2. Donnez-lui un nom (ex: "Partenariats", "Renouvellements")
3. Configurez les etapes specifiques a ce processus

**Quand creer plusieurs pipelines:**
- Ventes directes vs Ventes partenaires
- Nouveaux clients vs Renouvellements
- Produit A vs Produit B

### 10. Enregistrer les modifications

Les modifications sont sauvegardees automatiquement.

Pour verifier:
1. Allez dans **Deals**
2. Vos nouvelles etapes apparaissent dans le pipeline
3. Les couleurs et noms sont mis a jour

## Conseils

- **Gardez votre pipeline simple** - 5 a 7 etapes maximum
- **Utilisez des noms clairs** que toute l'equipe comprend
- **Alignez les probabilites** avec votre taux de conversion reel
- **Revoyez votre pipeline** tous les 6 mois

## Depannage

| Probleme | Cause | Solution |
|----------|-------|----------|
| Impossible de supprimer une etape | Deals presents | Deplacez les deals d'abord |
| Etapes non visibles | Mauvais pipeline | Verifiez que vous etes sur le bon pipeline |
| Probabilites non calculees | Pipeline par defaut | Configurez les probabilites |
| Changements non sauvegardes | Erreur de connexion | Rafraichissez et refaites |

## Articles lies

- [Gerer vos deals](/help/pipeline/gerer-deals)
- [Creer un rapport pipeline](/help/rapports/creer-rapport)
- [Configurer votre espace](/help/premiers-pas/configurer-espace)
