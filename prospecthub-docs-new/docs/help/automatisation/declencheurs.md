---
title: Declencheurs de workflow
description: Liste complete des evenements qui peuvent demarrer un workflow automatise, avec des exemples concrets.
sidebar_position: 2
---

# Declencheurs de workflow

## Resume

Un declencheur est l'evenement qui demarre automatiquement votre workflow. Cet article liste tous les declencheurs disponibles et explique quand les utiliser.

## Avant de commencer

Vous devez comprendre:
- Ce qu'est un workflow (voir [Creer un workflow](/help/automatisation/creer-workflow))
- Ce que vous voulez automatiser

## Declencheurs pour les contacts

### Nouveau lead cree

**Quand ca se declenche**: Un nouveau contact est ajoute dans ProspectHub

**Sources possibles**:
- Creation manuelle
- Import CSV
- Formulaire web
- API

**Exemples d'utilisation**:
| Workflow | Actions |
|----------|---------|
| Bienvenue | Envoyer email de bienvenue |
| Notification | Alerter le commercial assigne |
| Enrichissement | Lancer la recherche d'infos |

### Lead mis a jour

**Quand ca se declenche**: Une information du contact est modifiee

**Parametres**:
- Champ specifique modifie (ex: Statut)
- N'importe quel champ

**Exemples d'utilisation**:
| Workflow | Actions |
|----------|---------|
| Statut change | Notifier le manager |
| Email modifie | Verifier le nouveau email |

### Score atteint

**Quand ca se declenche**: Le score du lead depasse un seuil que vous definissez

**Parametres**:
- Seuil de score (ex: 50, 75, 100)

**Exemples d'utilisation**:
| Workflow | Actions |
|----------|---------|
| Lead chaud | Creer tache d'appel urgent |
| Lead qualifie | Notifier le commercial |

## Declencheurs pour les deals

### Nouveau deal cree

**Quand ca se declenche**: Une opportunite commerciale est creee

**Sources possibles**:
- Conversion d'un lead
- Creation directe
- Import

**Exemples d'utilisation**:
| Workflow | Actions |
|----------|---------|
| Nouveau deal | Notifier le manager |
| Pipeline | Creer taches de suivi |

### Deal deplace dans le pipeline

**Quand ca se declenche**: Le deal change d'etape

**Parametres**:
- Toutes les etapes
- Etape specifique (ex: "Proposition envoyee")

**Exemples d'utilisation**:
| Workflow | Actions |
|----------|---------|
| Demo planifiee | Envoyer email de confirmation |
| Negociation | Alerter le directeur commercial |
| Proposition envoyee | Rappel dans 3 jours |

### Deal gagne

**Quand ca se declenche**: Le deal passe en statut "Gagne"

**Exemples d'utilisation**:
| Workflow | Actions |
|----------|---------|
| Celebration | Notifier l'equipe |
| Onboarding | Lancer sequence client |
| Admin | Creer facture |

### Deal perdu

**Quand ca se declenche**: Le deal passe en statut "Perdu"

**Exemples d'utilisation**:
| Workflow | Actions |
|----------|---------|
| Analyse | Envoyer questionnaire |
| Reactivation | Planifier rappel dans 6 mois |

## Declencheurs pour les interactions

### Email ouvert

**Quand ca se declenche**: Le destinataire ouvre un email de campagne

**Exemples d'utilisation**:
| Workflow | Actions |
|----------|---------|
| Engagement | Augmenter le score |
| Suivi | Creer tache de rappel |

### Lien clique

**Quand ca se declenche**: Le destinataire clique sur un lien dans l'email

**Parametres**:
- Tous les liens
- Lien specifique (ex: lien vers tarifs)

**Exemples d'utilisation**:
| Workflow | Actions |
|----------|---------|
| Interet prix | Notifier commercial |
| Demo demandee | Envoyer calendrier |

### Formulaire soumis

**Quand ca se declenche**: Un visiteur remplit un formulaire web

**Parametres**:
- Tous les formulaires
- Formulaire specifique

**Exemples d'utilisation**:
| Workflow | Actions |
|----------|---------|
| Contact | Envoyer confirmation |
| Demo | Creer tache d'appel |
| Newsletter | Ajouter a la liste |

### Reunion planifiee

**Quand ca se declenche**: Un rendez-vous est programme

**Exemples d'utilisation**:
| Workflow | Actions |
|----------|---------|
| Confirmation | Envoyer email avec lien |
| Rappel | Notification 1 jour avant |

## Declencheurs temporels

### Date atteinte

**Quand ca se declenche**: Une date specifique est atteinte

**Parametres**:
- Champ date (ex: Date de renouvellement)
- Delai avant/apres (ex: 30 jours avant)

**Exemples d'utilisation**:
| Workflow | Actions |
|----------|---------|
| Anniversaire contrat | Proposer renouvellement |
| Echeance | Envoyer rappel |

### Inactivite

**Quand ca se declenche**: Pas d'interaction depuis X jours

**Parametres**:
- Duree d'inactivite (ex: 30 jours)

**Exemples d'utilisation**:
| Workflow | Actions |
|----------|---------|
| Reactivation | Envoyer email "Vous nous manquez" |
| Nettoyage | Archiver les leads froids |

## Conseils

- **Un seul declencheur par workflow** - Si vous voulez plusieurs declencheurs, creez plusieurs workflows
- **Ajoutez des conditions** pour filtrer - Le declencheur seul est souvent trop large
- **Testez avant d'activer** - Verifiez que le declencheur se declenche bien comme prevu

## Depannage

| Probleme | Cause | Solution |
|----------|-------|----------|
| Ne se declenche pas | Conditions bloquantes | Retirez ou simplifiez les conditions |
| Se declenche trop souvent | Pas de filtre | Ajoutez des conditions restrictives |
| Declencheur introuvable | Mauvais onglet | Cherchez dans la bonne categorie |

## Articles lies

- [Creer un workflow d'automatisation](/help/automatisation/creer-workflow)
- [Creer une campagne email](/help/campagnes/creer-campagne)
- [Gerer vos deals](/help/pipeline/gerer-deals)
