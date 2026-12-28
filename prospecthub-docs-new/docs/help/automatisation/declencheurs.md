---
title: Declencheurs de workflow
description: Liste complete des evenements pouvant declencher un workflow automatise.
sidebar_position: 2
---

# Declencheurs de workflow

Les declencheurs sont les evenements qui demarrent l'execution d'un workflow. Chaque workflow commence par exactement un declencheur.

## Types de declencheurs

### Contacts

| Declencheur | Description |
|-------------|-------------|
| Nouveau lead | Un lead est cree (import, formulaire, API) |
| Lead mis a jour | Un champ du lead est modifie |
| Statut change | Le statut du lead change (nouveau, contacte, qualifie) |
| Score atteint | Le score du lead depasse un seuil |

### Deals

| Declencheur | Description |
|-------------|-------------|
| Nouveau deal | Un deal est cree |
| Deal deplace | Le deal change d'etape dans le pipeline |
| Deal gagne | Le deal passe en statut "Gagne" |
| Deal perdu | Le deal passe en statut "Perdu" |

### Interactions

| Declencheur | Description |
|-------------|-------------|
| Email ouvert | Le destinataire ouvre un email |
| Lien clique | Un lien dans l'email est clique |
| Formulaire soumis | Un visiteur remplit un formulaire |
| Reunion planifiee | Une reunion est programmee |

## Points importants

- Un workflow ne peut avoir qu'un seul declencheur
- Les conditions permettent de filtrer apres le declencheur
- Certains declencheurs acceptent des parametres (ex: score > 50)

## Voir aussi

- [Creer un workflow](/help/automatisation/creer-workflow)
- [Actions disponibles](/help/automatisation/actions)
