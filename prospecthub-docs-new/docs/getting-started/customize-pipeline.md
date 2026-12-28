---
sidebar_position: 8
---

# Personnaliser votre pipeline de vente

## Objectif

A la fin de cette page, vous aurez personnalise les etapes de votre pipeline pour qu'il corresponde exactement a votre processus de vente.

## Prerequis

- Avoir un compte ProspectHub avec les droits **Admin** ou **Manager**
- Connaitre les etapes de votre processus de vente actuel

## Temps estime

10 minutes

---

## Qu'est-ce qu'un pipeline?

Le pipeline, c'est comme un entonnoir qui montre ou en sont vos opportunites de vente. Imaginez des cartes qui se deplacent de gauche a droite:

```
+----------+    +----------+    +----------+    +----------+    +--------+
|          |    |          |    |          |    |          |    |        |
| NOUVEAU  | -> | QUALIFIE | -> | DEVIS    | -> | NEGOCIE  | -> | GAGNE! |
|          |    |          |    | ENVOYE   |    |          |    |        |
|  3 deals |    |  5 deals |    |  2 deals |    |  1 deal  |    | 4 deals|
+----------+    +----------+    +----------+    +----------+    +--------+
```

Chaque colonne est une **etape**. Chaque carte est un **deal** (opportunite).

---

## Le pipeline par defaut

ProspectHub propose un pipeline standard avec ces etapes:

| Etape | Probabilite | Ce que ca veut dire |
|-------|-------------|---------------------|
| **Nouveau** | 10% | Premier contact, on ne sait pas encore |
| **Qualification** | 20% | On verifie si c'est un bon prospect |
| **Proposition** | 40% | Devis envoye, en attente de reponse |
| **Negociation** | 60% | Discussion sur le prix ou les conditions |
| **Engagement** | 80% | Accord verbal, on finalise |
| **Gagne** | 100% | Bravo! Le client a signe |
| **Perdu** | 0% | Dommage, ca n'a pas marche |

**La probabilite** sert a calculer vos previsions de ventes. Si un deal de 10 000 EUR est en "Proposition" (40%), ProspectHub compte 4 000 EUR dans vos previsions.

---

## Guide pas-a-pas

### Etape 1: Acceder aux parametres du pipeline

1. Cliquez sur **Parametres** (icone engrenage en bas a gauche)
2. Cliquez sur **Donnees**
3. Cliquez sur **Pipelines**
4. Vous voyez la liste des pipelines (il y en a un par defaut)

### Etape 2: Modifier une etape existante

Pour changer le nom ou la probabilite d'une etape:

1. Cliquez sur le nom du pipeline pour l'ouvrir
2. Trouvez l'etape a modifier
3. Cliquez sur l'icone crayon (Modifier)
4. Changez ce que vous voulez:

| Champ | Ce que ca fait |
|-------|---------------|
| **Nom** | Le texte affiche sur la colonne |
| **Probabilite** | Le % de chance de gagner a cette etape |
| **Couleur** | La couleur de la colonne (pour reperer facilement) |

5. Cliquez sur **Enregistrer**

### Etape 3: Ajouter une nouvelle etape

Si votre processus a une etape que ProspectHub n'a pas:

1. Cliquez sur **+ Ajouter une etape**
2. Remplissez:

| Champ | Exemple |
|-------|---------|
| **Nom** | Demo planifiee |
| **Probabilite** | 30% |
| **Couleur** | Bleu |

3. Cliquez sur **Enregistrer**
4. L'etape apparait a la fin - vous pouvez la deplacer (voir etape suivante)

### Etape 4: Changer l'ordre des etapes

Pour mettre les etapes dans le bon ordre:

1. Trouvez l'etape a deplacer
2. Cliquez sur les **6 points** a gauche de l'etape (icone de glissement)
3. Maintenez le clic et faites glisser vers le haut ou le bas
4. Relachez quand l'etape est a la bonne position
5. Les changements sont enregistres automatiquement

### Etape 5: Supprimer une etape

**Attention:** Supprimer une etape est definitif!

1. Trouvez l'etape a supprimer
2. Cliquez sur l'icone corbeille (Supprimer)
3. Si des deals sont dans cette etape, on vous demande ou les deplacer:
   - Choisissez une autre etape
   - Ou choisissez "Non assigne"
4. Cliquez sur **Confirmer**

**Conseil:** Plutot que supprimer, vous pouvez "cacher" une etape si vous n'en avez plus besoin temporairement.

---

## Creer un nouveau pipeline

Si vous avez plusieurs types de ventes differentes (ex: nouveaux clients vs renouvellements), creez des pipelines separes.

### Comment faire:

1. Dans **Parametres > Donnees > Pipelines**
2. Cliquez sur **+ Nouveau pipeline**
3. Donnez-lui un nom (ex: "Grands comptes", "Self-service", "Partenaires")
4. Ajoutez les etapes une par une
5. Cliquez sur **Creer**

### Exemples de pipelines par type de vente:

**Pipeline "Grands comptes" (vente longue):**

| Etape | Probabilite |
|-------|-------------|
| Decouverte | 5% |
| Qualification MEDDIC | 15% |
| Demo technique | 25% |
| Proof of Concept | 40% |
| Proposition | 55% |
| Revue juridique | 70% |
| Negociation | 85% |
| Signature | 95% |
| Gagne | 100% |

**Pipeline "Self-service" (vente rapide):**

| Etape | Probabilite |
|-------|-------------|
| Essai gratuit | 20% |
| Utilisateur actif | 40% |
| Contact commercial | 60% |
| Conversion | 80% |
| Gagne | 100% |

---

## Choisir le pipeline par defaut

Quand vous creez un nouveau deal, quel pipeline utiliser par defaut?

1. Dans **Parametres > Donnees > Pipelines**
2. Trouvez le pipeline que vous voulez par defaut
3. Cliquez sur les **...** a droite
4. Cliquez sur **Definir par defaut**
5. Une etoile apparait a cote du nom

---

## Bonnes pratiques

| Conseil | Pourquoi |
|---------|----------|
| **5 a 7 etapes maximum** | Trop d'etapes = confusion et perte de temps |
| **Des noms clairs** | "Demo faite" est mieux que "Etape 3" |
| **Des criteres de sortie** | Definissez quand passer a l'etape suivante |
| **Revoyez chaque trimestre** | Votre processus evolue, votre pipeline aussi |

### Exemple de criteres de sortie:

Pour passer de "Qualification" a "Proposition", le deal doit avoir:
- Budget confirme
- Decideur identifie
- Besoin compris
- Timeline definie

---

## Comment savoir si ca a marche?

Vous devez voir:

- Vos nouvelles etapes dans le pipeline (section **Deals**)
- Les couleurs que vous avez choisies
- Les deals qui se deplacent correctement entre les etapes
- Les previsions de ventes qui se calculent avec vos probabilites

Pour verifier:
1. Allez dans **Deals**
2. Regardez les colonnes: ce sont vos etapes
3. Creez un deal de test et deplacez-le entre les etapes

---

## Problemes courants

| Probleme | Solution |
|----------|----------|
| Je ne peux pas modifier le pipeline | Verifiez que vous avez les droits Admin ou Manager |
| Une etape a disparu | Elle a peut-etre ete supprimee. Recreez-la. |
| Je ne peux pas supprimer une etape | Deplacez d'abord tous les deals vers une autre etape |
| Les previsions sont fausses | Verifiez les pourcentages de probabilite de chaque etape |
| Je ne vois pas mon nouveau pipeline | Rafraichissez la page (F5). Verifiez qu'il est bien cree dans Parametres. |
| Je ne sais pas quelle probabilite mettre | Regardez votre historique: sur 10 deals a cette etape, combien se concluent? |

---

## Prochaine etape

Felicitations! Votre pipeline est personnalise.

Vous avez termine le guide de demarrage! Voici les prochaines actions possibles:

| Pour... | Allez sur... |
|---------|--------------|
| Automatiser les etapes | [Automations](/features/automations) |
| Voir vos statistiques | [Reports](/features/reports) |
| Explorer toutes les fonctionnalites | [Documentation complete](/intro) |
