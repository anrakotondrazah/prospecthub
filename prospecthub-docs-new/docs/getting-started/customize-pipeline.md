---
sidebar_position: 8
---

# Personnaliser votre pipeline

> Adaptez les etapes de votre pipeline de vente a votre processus commercial pour un suivi optimal.

## Prerequis

- Droits Admin ou Manager
- Comprendre votre cycle de vente actuel

## Qu'est-ce qu'un pipeline ?

Le pipeline represente visuellement votre processus de vente. Chaque **deal** (opportunite) progresse a travers des **etapes** jusqu'a la conclusion (gagne ou perdu).

![Pipeline Kanban](/img/screenshots/app-deals.png)

## Pipeline par defaut

ProspectHub propose un pipeline standard:

| Etape | Probabilite | Description |
|-------|-------------|-------------|
| Nouveau | 10% | Lead qualifie, premier contact |
| Qualification | 20% | Besoin confirme, budget identifie |
| Proposition | 40% | Devis envoye |
| Negociation | 60% | Discussion en cours |
| Engagement | 80% | Accord verbal, formalites |
| Gagne | 100% | Deal signe |
| Perdu | 0% | Opportunite fermee |

## Personnaliser les etapes

### Acceder aux parametres du pipeline

1. Allez dans **Parametres > Donnees > Pipelines**
2. Selectionnez le pipeline a modifier
3. Cliquez sur **Modifier**

### Ajouter une etape

1. Cliquez sur **+ Ajouter une etape**
2. Renseignez:
   - **Nom** (ex: "Demo planifiee")
   - **Probabilite** (% de chance de gagner)
   - **Position** (ordre dans le pipeline)
3. Enregistrez

### Modifier une etape

1. Cliquez sur l'etape a modifier
2. Changez le nom, la probabilite ou la couleur
3. Enregistrez

### Supprimer une etape

1. Cliquez sur l'icone corbeille
2. Choisissez ou deplacer les deals existants
3. Confirmez la suppression

:::warning Attention
La suppression d'une etape est irreversible. Deplacez d'abord les deals vers une autre etape.
:::

## Creer un nouveau pipeline

Pour des cycles de vente differents (ex: vente rapide vs grand compte):

### Etape 1: Creer le pipeline

1. Dans **Parametres > Donnees > Pipelines**
2. Cliquez sur **+ Nouveau pipeline**
3. Nommez-le (ex: "Enterprise", "Self-service")

### Etape 2: Definir les etapes

Ajoutez les etapes specifiques a ce cycle:

**Exemple Pipeline Enterprise:**

| Etape | Probabilite |
|-------|-------------|
| Decouverte | 5% |
| Qualification MEDDIC | 15% |
| Demo technique | 25% |
| POC | 40% |
| Proposition | 55% |
| Revue juridique | 70% |
| Negociation finale | 85% |
| Signature | 95% |
| Gagne | 100% |

**Exemple Pipeline Self-service:**

| Etape | Probabilite |
|-------|-------------|
| Trial active | 20% |
| Engagement detecte | 40% |
| Contact commercial | 60% |
| Conversion | 80% |
| Gagne | 100% |

### Etape 3: Definir le pipeline par defaut

Selectionnez quel pipeline s'applique aux nouveaux deals.

## Regles d'automatisation par etape

Configurez des actions automatiques:

### Notifications

| Etape | Action |
|-------|--------|
| Deal cree | Notifier le commercial |
| Proposition | Notifier le manager |
| Negociation > 7j | Alerte de stagnation |
| Gagne | Celebrer en equipe |

### Taches automatiques

| Etape | Tache creee |
|-------|-------------|
| Qualification | "Appeler le decideur" |
| Proposition | "Envoyer le devis" |
| Negociation | "Planifier un call de closing" |

## Champs personnalises par etape

Certains champs peuvent etre requis selon l'etape:

| Etape | Champs requis |
|-------|---------------|
| Qualification | Budget, Timeline, Decideur |
| Proposition | Montant, Date de cloture |
| Negociation | Conditions, Concurrence |

## Bonnes pratiques pipeline

### 1. Limitez le nombre d'etapes
- **5-7 etapes** maximum pour un pipeline clair
- Trop d'etapes = friction et confusion

### 2. Definissez des criteres de sortie
Pour chaque etape, listez les criteres pour passer a la suivante:

**Exemple - Sortie de "Qualification":**
- Budget confirme
- Decideur identifie
- Timeline definie
- Besoin articule

### 3. Alignez les probabilites sur l'historique
Analysez vos donnees passees:
- Sur 100 deals en "Proposition", combien sont gagnes ?
- Ajustez les probabilites en consequence

### 4. Revoyez regulierement
Chaque trimestre:
- Analysez le temps moyen par etape
- Identifiez les goulots d'etranglement
- Ajustez le pipeline

## Metriques par etape

Suivez la sante de votre pipeline:

| Metrique | Description |
|----------|-------------|
| Nombre de deals | Par etape |
| Valeur totale | Montant cumule |
| Age moyen | Jours dans l'etape |
| Taux de conversion | % passant a l'etape suivante |
| Vitesse | Temps moyen de traversee |

## Points importants

:::tip Pipeline efficace
Un bon pipeline reflete votre realite terrain. Impliquez vos commerciaux dans sa conception.
:::

:::warning Erreurs a eviter
- Etapes sans criteres clairs ("En cours")
- Trop d'etapes "parking" (> 2)
- Probabilites non calibrees
:::

## Prochaines etapes

- [Automatiser les transitions](/features/automations)
- [Analyser les performances du pipeline](/features/reports)
- [Configurer les previsions de vente](/features/deals#previsions)
