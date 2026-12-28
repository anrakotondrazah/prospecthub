---
title: Guide du debutant CRM
description: Decouvrez les fondamentaux du CRM moderne - qualification des leads, suivi des opportunites, analyse des performances et automatisation. Guide complet pour maitriser ProspectHub.
sidebar_position: 1
---

# Guide du debutant CRM

> Ce guide vous accompagne dans la maitrise des fondamentaux du CRM moderne. De la qualification des leads a l'analyse des performances, vous apprendrez a utiliser ProspectHub pour optimiser votre prospection B2B et augmenter vos conversions.

## Table des matieres

- [Introduction au CRM](#introduction-au-crm)
- [Qualification des leads](#qualification-des-leads)
- [Pipeline de ventes](#pipeline-de-ventes)
- [Suivi des opportunites](#suivi-des-opportunites)
- [Metriques cles](#metriques-cles)
- [Automatisation basique](#automatisation-basique)
- [Rapports essentiels](#rapports-essentiels)
- [Bonnes pratiques](#bonnes-pratiques)

---

## Introduction au CRM

### Qu'est-ce qu'un CRM ?

Un CRM (Customer Relationship Management) est un systeme centralise pour gerer toutes vos interactions avec les prospects et clients. ProspectHub va au-dela du simple carnet d'adresses : c'est votre copilote commercial.

### Les 4 piliers d'un CRM moderne

| Pilier | Description | Benefice |
|--------|-------------|----------|
| **Centralisation** | Toutes les donnees au meme endroit | Fin des fichiers Excel disperses |
| **Automatisation** | Taches repetitives automatisees | Gain de temps 40% |
| **Collaboration** | Equipe synchronisee en temps reel | Zero perte d'information |
| **Analyse** | Tableaux de bord en temps reel | Decisions basees sur les donnees |

### Pourquoi ProspectHub ?

ProspectHub a ete concu specifiquement pour la prospection B2B avec :

- **Enrichissement automatique** des donnees entreprise
- **Scoring predictif** des leads
- **Templates email** optimises
- **Pipeline visuel** en mode Kanban
- **Rapports personnalisables** en temps reel

### Premiere connexion

1. Accedez a [prospecthub-silk.vercel.app](https://prospecthub-silk.vercel.app)
2. Cliquez sur **Commencer gratuitement**
3. Completez l'onboarding en 4 etapes :
   - Informations du compte
   - Details de l'organisation
   - Invitation de l'equipe (optionnel)
   - Configuration terminee

---

## Qualification des leads

La qualification est l'etape la plus critique de votre processus commercial. Un lead bien qualifie = 3x plus de chances de conversion.

### Methode BANT

BANT est l'acronyme de reference pour qualifier rapidement un prospect :

#### B - Budget

> Le prospect a-t-il les moyens financiers ?

**Questions a poser :**
- Quel budget avez-vous alloue a ce projet ?
- Y a-t-il un processus d'approbation budgetaire ?
- Comment ce projet se positionne parmi vos priorites d'investissement ?

**Indicateurs dans ProspectHub :**
- Taille de l'entreprise (champ `company_size`)
- Chiffre d'affaires (enrichissement automatique)
- Secteur d'activite (marge moyenne du secteur)

#### A - Autorite

> Parlez-vous au decideur ?

**Questions a poser :**
- Qui d'autre est implique dans cette decision ?
- Quel est le processus de validation interne ?
- Avez-vous deja pris des decisions similaires ?

**Mapping des roles dans ProspectHub :**
| Role | Pouvoir de decision | Action recommandee |
|------|--------------------|--------------------|
| CEO / DG | Decision finale | Presentation executive |
| Directeur | Influence forte | Demo approfondie |
| Manager | Recommandation | Cas d'usage concrets |
| Operationnel | Utilisateur final | Trial / POC |

#### N - Need (Besoin)

> Le besoin est-il reel et urgent ?

**Questions a poser :**
- Quel probleme essayez-vous de resoudre ?
- Quelles sont les consequences si vous ne faites rien ?
- Avez-vous deja essaye d'autres solutions ?

**Score de besoin dans ProspectHub :**
- Besoin explicite mentionne : +30 points
- Probleme identifie : +20 points
- Simple curiosite : +5 points

#### T - Timeline (Calendrier)

> Quand le prospect veut-il agir ?

**Questions a poser :**
- Avez-vous une date limite pour ce projet ?
- Quelles sont les prochaines etapes de votre cote ?
- Y a-t-il des evenements declencheurs (fin de contrat, croissance) ?

**Categorisation temporelle :**
| Timeline | Priorite | Action |
|----------|----------|--------|
| < 1 mois | Urgente | Accelerer le closing |
| 1-3 mois | Haute | Nurturing intensif |
| 3-6 mois | Moyenne | Nurturing regulier |
| > 6 mois | Basse | Campagne long terme |

### Methode MEDDIC

Pour les ventes complexes (> 10k EUR), utilisez MEDDIC :

#### M - Metrics

Quantifiez la valeur pour le client :
- ROI attendu
- Economies realisees
- Gains de productivite

**Exemple :** "Avec ProspectHub, nos clients reduisent leur temps de qualification de 60%"

#### E - Economic Buyer

Identifiez LE decideur economique :
- Qui signe le cheque ?
- Qui a le pouvoir de dire non ?
- Qui valide le budget ?

#### D - Decision Criteria

Comprenez les criteres de selection :
- Fonctionnalites requises
- Contraintes techniques
- Exigences de securite
- Budget et pricing

#### D - Decision Process

Mappez le processus d'achat :
- Etapes de validation
- Parties prenantes
- Calendrier interne

#### I - Identify Pain

Identifiez la douleur principale :
- Impact business mesurable
- Urgence de resolution
- Cout de l'inaction

#### C - Champion

Trouvez votre allie interne :
- Quelqu'un qui beneficie de votre solution
- Qui a de l'influence en interne
- Qui peut vendre pour vous

### Scoring des leads dans ProspectHub

ProspectHub calcule automatiquement un score de 0 a 100 :

| Score | Qualification | Action recommandee |
|-------|--------------|-------------------|
| 80-100 | Hot | Contact immediat |
| 60-79 | Warm | Demo dans 48h |
| 40-59 | Lukewarm | Nurturing email |
| 20-39 | Cold | Campagne automatisee |
| 0-19 | Ice | Requalification ou archive |

**Criteres de scoring :**
- Taille entreprise : 0-20 points
- Secteur cible : 0-15 points
- Engagement email : 0-25 points
- Visites site web : 0-20 points
- Interactions commerciales : 0-20 points

---

## Pipeline de ventes

Le pipeline visualise votre processus commercial de bout en bout.

### Structure recommandee

ProspectHub propose un pipeline en 7 etapes :

```
PROSPECTION → QUALIFICATION → DEMO → PROPOSITION → NEGOCIATION → CLOSING → GAGNE
```

#### Etape 1 : Prospection

**Objectif :** Identifier des prospects potentiels

**Actions :**
- Import de listes CSV
- Enrichissement automatique
- Premiere prise de contact

**Critere de sortie :** Premier echange etabli

#### Etape 2 : Qualification

**Objectif :** Valider le potentiel (BANT/MEDDIC)

**Actions :**
- Appel de decouverte (15-30 min)
- Questionnaire de qualification
- Verification du budget

**Critere de sortie :** Lead qualifie (score > 60)

#### Etape 3 : Demo

**Objectif :** Presenter la solution

**Actions :**
- Demo personnalisee (45-60 min)
- Reponses aux questions techniques
- Identification des objections

**Critere de sortie :** Interet confirme, next steps definis

#### Etape 4 : Proposition

**Objectif :** Formaliser l'offre

**Actions :**
- Envoi du devis personnalise
- Configuration sur mesure
- Presentation du ROI

**Critere de sortie :** Devis recu et etudie

#### Etape 5 : Negociation

**Objectif :** Ajuster l'offre

**Actions :**
- Discussion tarifaire
- Ajustement du scope
- Validation des conditions

**Critere de sortie :** Accord de principe

#### Etape 6 : Closing

**Objectif :** Finaliser la vente

**Actions :**
- Envoi du contrat
- Signature electronique
- Validation administrative

**Critere de sortie :** Contrat signe

#### Etape 7 : Gagne

**Objectif :** Celebrer et onboarder

**Actions :**
- Kick-off client
- Configuration du compte
- Formation utilisateurs

### Regles d'or du pipeline

1. **Jamais plus de 7 etapes** - au-dela, le suivi devient complexe
2. **Criteres de sortie clairs** - evite les leads qui stagnent
3. **Mise a jour quotidienne** - donnees fraiches = previsions fiables
4. **Review hebdomadaire** - passez en revue chaque deal avec l'equipe

### Metriques du pipeline

| Metrique | Formule | Objectif sain |
|----------|---------|---------------|
| **Taux de conversion** | Gagnes / Total deals | > 25% |
| **Vitesse du pipeline** | Jours moyens par etape | < 14 jours |
| **Valeur du pipeline** | Somme des deals ponderes | 3x objectif |
| **Age moyen** | Anciennete moyenne des deals | < 45 jours |

---

## Suivi des opportunites

### Vue Kanban

La vue Kanban de ProspectHub vous permet de :

- **Glisser-deposer** les deals entre etapes
- **Filtrer** par commercial, montant, date
- **Colorer** par priorite ou probabilite
- **Alerter** sur les deals inactifs

### Fiche Deal

Chaque opportunite contient :

**Informations cle :**
- Nom du deal
- Entreprise associee
- Contacts impliques
- Montant estime
- Date de closing previsionnelle
- Probabilite de succes

**Activites :**
- Historique des echanges
- Prochaines taches
- Notes et commentaires
- Documents attaches

### Probabilite et ponderation

ProspectHub calcule la **valeur ponderee** :

```
Valeur ponderee = Montant x Probabilite
```

**Probabilites par etape :**
| Etape | Probabilite |
|-------|-------------|
| Prospection | 10% |
| Qualification | 20% |
| Demo | 40% |
| Proposition | 60% |
| Negociation | 80% |
| Closing | 90% |
| Gagne | 100% |

**Exemple :**
Un deal de 10 000 EUR en etape Demo a une valeur ponderee de 4 000 EUR.

### Alertes et rappels

Configurez des alertes automatiques :

- **Deal inactif** : Pas d'activite depuis 7 jours
- **Date de closing proche** : J-7, J-3, J-1
- **Deal bloque** : Plus de 30 jours dans la meme etape
- **Montant eleve** : Deal > seuil personnalise

---

## Metriques cles

### Taux de conversion

Le taux de conversion global mesure l'efficacite de votre pipeline :

```
Taux = (Deals gagnes / Deals crees) x 100
```

**Benchmarks B2B :**
| Secteur | Taux moyen |
|---------|------------|
| SaaS | 20-30% |
| Services B2B | 15-25% |
| E-commerce B2B | 10-20% |
| Industrie | 25-35% |

**Taux par etape (exemple) :**
- Prospection → Qualification : 40%
- Qualification → Demo : 60%
- Demo → Proposition : 50%
- Proposition → Negociation : 70%
- Negociation → Closing : 80%
- Closing → Gagne : 90%

Taux global = 0.4 x 0.6 x 0.5 x 0.7 x 0.8 x 0.9 = **6%**

### Cycle de vente

Le cycle de vente est le temps moyen entre le premier contact et la signature.

**Comment le mesurer :**
1. Exportez vos deals gagnes
2. Calculez : Date closing - Date creation
3. Faites la moyenne

**Facteurs d'influence :**
| Facteur | Impact sur le cycle |
|---------|---------------------|
| Montant du deal | + elevé = + long |
| Nombre de decideurs | + de decideurs = + long |
| Urgence du besoin | + urgent = + court |
| Concurrence | + de concurrents = + long |

### Autres KPIs essentiels

| KPI | Description | Formule |
|-----|-------------|---------|
| **CAC** | Cout d'acquisition client | Depenses marketing+sales / Nouveaux clients |
| **LTV** | Valeur vie client | ARPU x Duree moyenne |
| **LTV/CAC** | Ratio rentabilite | LTV / CAC (objectif > 3) |
| **Panier moyen** | Valeur moyenne par deal | Total revenus / Nombre de deals |
| **Win rate** | Taux de succes | Gagnes / (Gagnes + Perdus) |

---

## Automatisation basique

### Workflows simples

ProspectHub permet d'automatiser les taches repetitives :

#### Workflow 1 : Nurturing automatique

**Declencheur :** Nouveau lead importe

**Actions :**
1. Enrichissement des donnees (J+0)
2. Email de bienvenue (J+0)
3. Email de presentation (J+3)
4. Email cas d'usage (J+7)
5. Appel de qualification (J+10)

#### Workflow 2 : Relance inactivite

**Declencheur :** Aucune activite depuis 14 jours

**Actions :**
1. Notification au commercial
2. Email de relance automatique
3. Si pas de reponse J+7 : archivage

#### Workflow 3 : Post-demo

**Declencheur :** Deal passe en etape "Demo"

**Actions :**
1. Email de remerciement (J+0)
2. Envoi documentation (J+1)
3. Rappel follow-up au commercial (J+3)
4. Email de relance (J+7)

### Regles d'automatisation

| Si... | Alors... |
|-------|----------|
| Score > 80 | Notifier le commercial |
| Email ouvert 3x | Passer en "Warm" |
| Aucune reponse 30 jours | Archiver |
| Deal > 10k EUR | Alerter le manager |

### Sequences email

Les sequences sont des series d'emails programmes :

**Sequence type (8 touches) :**

| Jour | Email | Objectif |
|------|-------|----------|
| J+0 | Introduction | Premier contact |
| J+3 | Valeur ajoutee | Partager un cas client |
| J+7 | Question | Engager la conversation |
| J+10 | Ressource | Envoyer un guide |
| J+14 | Social proof | Temoignage client |
| J+21 | Urgence douce | Offre limitee |
| J+28 | Derniere chance | Message final |
| J+35 | Break-up | Sortie elegante |

---

## Rapports essentiels

### Tableau de bord commercial

Les 5 widgets indispensables :

1. **Pipeline value** - Valeur totale des opportunites
2. **Deals par etape** - Repartition visuelle
3. **Activites du jour** - Taches a realiser
4. **Performance equipe** - Classement des commerciaux
5. **Previsions** - Objectif vs realise

### Rapport hebdomadaire

Generez chaque lundi :

- Nouveaux leads : X
- Deals crees : X
- Deals gagnes : X EUR
- Deals perdus : X EUR
- Taux de conversion : X%
- Activites realisees : X

### Rapport mensuel

Metriques strategiques :

- **MRR** (Monthly Recurring Revenue)
- **ARR** (Annual Recurring Revenue)
- **Churn** (Taux d'attrition)
- **NRR** (Net Revenue Retention)
- **Pipeline coverage** (Couverture du pipeline)

### Export et partage

ProspectHub permet :

- Export CSV / Excel
- Export PDF avec graphiques
- Envoi automatique par email
- Integration Slack / Teams

---

## Bonnes pratiques

### Les 10 commandements du CRM

1. **Mettez a jour quotidiennement** - Un CRM pas a jour ne sert a rien
2. **Un lead = une fiche** - Evitez les doublons
3. **Documentez chaque interaction** - Votre memoire n'est pas fiable
4. **Utilisez les tags** - Facilitez la segmentation
5. **Definissez des criteres clairs** - Quand passer a l'etape suivante ?
6. **Automatisez le repetitif** - Gardez du temps pour vendre
7. **Analysez vos pertes** - Apprenez de vos echecs
8. **Nettoyez regulierement** - Archivez les leads morts
9. **Formez votre equipe** - Adoption = succes
10. **Iterez** - Ameliorez continuellement votre process

### Erreurs a eviter

| Erreur | Consequence | Solution |
|--------|-------------|----------|
| Donnees incompletes | Qualification impossible | Champs obligatoires |
| Mise a jour tardive | Previsions fausses | Routine quotidienne |
| Trop d'etapes | Pipeline complexe | Max 7 etapes |
| Pas de suivi | Leads perdus | Rappels automatiques |
| Silos d'info | Equipe desynchronisee | CRM unique |

### Routine quotidienne recommandee

**Matin (15 min) :**
1. Consulter les taches du jour
2. Verifier les notifications
3. Prioriser les actions

**Midi (10 min) :**
1. Mettre a jour les deals en cours
2. Logger les appels du matin
3. Repondre aux urgences

**Soir (10 min) :**
1. Planifier les taches de demain
2. Mettre a jour les probabilites
3. Nettoyer l'inbox

---

## Points cles

- Le CRM est votre **copilote commercial**, pas un outil de flicage
- La **qualification** (BANT/MEDDIC) est l'etape la plus critique
- Un **pipeline structure** permet des previsions fiables
- L'**automatisation** libere du temps pour vendre
- Les **metriques** guident vos decisions
- La **discipline quotidienne** fait la difference

---

## Ressources

- [Documentation complete ProspectHub](/docs/features/dashboard)
- [Templates emails de prospection](/docs/guides/templates-emails-prospection)
- [Checklist qualification leads](/docs/guides/checklist-qualification-leads)
- [ROI de l'enrichissement](/docs/guides/roi-enrichissement)

---

*Ce guide est regulierement mis a jour. Derniere revision : Decembre 2026*
