---
title: Creer un tableau de bord
description: Assemblez plusieurs rapports sur une seule page pour avoir une vue d'ensemble de votre activite commerciale.
sidebar_position: 2
---

# Creer un tableau de bord

## Resume

Un tableau de bord regroupe plusieurs rapports sur une seule page. C'est votre cockpit pour voir en un coup d'oeil comment va votre business.

## Avant de commencer

Vous aurez besoin de:
- Un compte ProspectHub
- Au moins 2-3 rapports deja crees (optionnel mais recommande)

## Instructions

### 1. Acceder aux tableaux de bord

1. Connectez-vous a ProspectHub
2. Dans le menu de gauche, cliquez sur **Reports**
3. En haut, cliquez sur l'onglet **Tableaux de bord**
4. Vous voyez la liste des tableaux existants
5. Cliquez sur **+ Nouveau tableau de bord**

### 2. Nommer votre tableau de bord

1. Dans le champ en haut, tapez un nom clair
2. Exemples:
   - "Vue d'ensemble commerciale"
   - "Performance equipe"
   - "Suivi mensuel"
3. Le nom est sauvegarde automatiquement

### 3. Ajouter des widgets (rapports)

Les widgets sont les "boites" qui contiennent vos rapports.

**Ajouter un rapport existant:**
1. Cliquez sur **+ Ajouter un widget**
2. Selectionnez **Rapport existant**
3. Choisissez le rapport dans la liste
4. Cliquez sur **Ajouter**
5. Le rapport apparait sur votre tableau de bord

**Creer un nouveau rapport:**
1. Cliquez sur **+ Ajouter un widget**
2. Selectionnez **Nouveau rapport**
3. Configurez le rapport (voir [Creer un rapport](/help/rapports/creer-rapport))
4. Il s'ajoute automatiquement au tableau de bord

### 4. Organiser la mise en page

**Deplacer un widget:**
1. Cliquez sur la barre de titre du widget (en haut)
2. Maintenez et faites glisser vers la position souhaitee
3. Relachez

**Redimensionner un widget:**
1. Passez votre souris dans le coin inferieur droit du widget
2. Le curseur devient une fleche diagonale
3. Cliquez et faites glisser pour agrandir ou reduire

**Organisation recommandee:**
| Position | Type de widget |
|----------|---------------|
| **En haut** | Chiffres cles (KPIs) |
| **Au milieu** | Graphiques principaux |
| **En bas** | Tableaux de detail |

### 5. Configurer la periode globale

Tous les widgets peuvent utiliser la meme periode:

1. En haut a droite, trouvez le selecteur de periode
2. Choisissez une option:
   - Aujourd'hui
   - 7 derniers jours
   - 30 derniers jours
   - Ce mois
   - Ce trimestre
   - Personnalise

3. Tous les widgets se mettent a jour avec cette periode

**Conseil:** "30 derniers jours" est un bon choix par defaut.

### 6. Ajouter des widgets de chiffres cles

Pour afficher des KPIs importants:

1. Cliquez sur **+ Ajouter un widget**
2. Selectionnez **Nombre**
3. Configurez:
   - **Source**: Deals
   - **Metrique**: Somme du montant
   - **Filtre**: Statut = Gagne
4. Donnez un titre: "CA Gagne"
5. Le chiffre s'affiche en gros

**KPIs recommandes:**
| KPI | Configuration |
|-----|---------------|
| CA Gagne | Deals gagnes + Somme montant |
| Leads ce mois | Leads + Nombre + Ce mois |
| Pipeline | Deals en cours + Somme montant |
| Taux conversion | Deals gagnes / Total deals |

### 7. Partager le tableau de bord

**Partager avec l'equipe:**
1. Cliquez sur l'icone **Partager** en haut a droite
2. Choisissez:
   - **Prive**: Visible que par vous
   - **Equipe**: Visible par tous les membres
   - **Specifique**: Choisissez les personnes
3. Cliquez sur **Enregistrer**

**Envoyer par email:**
1. Cliquez sur **...** (menu) puis **Programmer l'envoi**
2. Choisissez la frequence: Quotidien, Hebdomadaire, Mensuel
3. Entrez les adresses email des destinataires
4. Cliquez sur **Activer**
5. Les destinataires recevront un PDF du tableau de bord

### 8. Dupliquer un tableau de bord

Pour creer une variante:

1. Dans la liste des tableaux de bord
2. Cliquez sur **...** a cote du tableau a dupliquer
3. Selectionnez **Dupliquer**
4. Un nouveau tableau "Copie de..." est cree
5. Modifiez-le selon vos besoins

## Exemple de tableau de bord commercial

**Disposition recommandee:**

```
+------------------+------------------+------------------+
|   CA Gagne       |   Pipeline       |   Leads ce mois  |
|   125 000 EUR    |   350 000 EUR    |      47          |
+------------------+------------------+------------------+
+----------------------------------------+
|   Evolution CA par mois (graphique)    |
+----------------------------------------+
+-------------------+--------------------+
| Deals par etape   | Leads par source   |
| (camembert)       | (barres)           |
+-------------------+--------------------+
+----------------------------------------+
|   Top 10 deals en cours (tableau)      |
+----------------------------------------+
```

## Conseils

- **Maximum 8-10 widgets** pour garder une vue claire
- **Mettez les KPIs en haut** - c'est ce qu'on regarde en premier
- **Utilisez des couleurs coherentes** entre les graphiques
- **Verifiez votre tableau chaque matin** pour suivre votre activite

## Depannage

| Probleme | Cause | Solution |
|----------|-------|----------|
| Widget vide | Pas de donnees | Verifiez les filtres du rapport source |
| Mise en page cassee | Trop de widgets | Supprimez ou regroupez des widgets |
| Donnees non a jour | Cache | Cliquez sur Rafraichir |
| Envoi email non recu | Spam | Verifiez les spams |

## Articles lies

- [Creer un rapport personnalise](/help/rapports/creer-rapport)
- [Gerer vos deals](/help/pipeline/gerer-deals)
- [Configurer votre espace](/help/premiers-pas/configurer-espace)
