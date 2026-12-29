# Automations

Les automations permettent d'executer des actions automatiquement en reponse a des evenements dans votre CRM.

## Vue d'ensemble

Une automation se compose de 3 elements:
1. **Declencheur** - L'evenement qui demarre l'automation
2. **Conditions** (optionnel) - Filtres pour cibler des cas specifiques
3. **Actions** - Ce qui est execute automatiquement

## Creer une automation

1. Accedez a **Automations** dans le menu principal
2. Cliquez sur **Nouvelle automation**
3. Donnez un nom descriptif (ex: "Bienvenue nouveau lead")
4. Selectionnez le declencheur
5. Ajoutez des conditions si necessaire
6. Configurez les actions
7. Cliquez sur **Activer**

## Declencheurs disponibles

| Declencheur | Description | Statut |
|-------------|-------------|--------|
| `lead_created` | Nouveau lead cree | Actif |
| `lead_updated` | Lead modifie | Defini (non branche) |
| `deal_created` | Nouveau deal cree | Actif |
| `deal_stage_changed` | Deal change d'etape | Actif |
| `deal_stale` | Deal inactif X jours | Defini (non branche) |
| `form_submitted` | Formulaire soumis | Actif |
| `task_completed` | Tache terminee | Defini (non branche) |

> **Note:** Les declencheurs marques "Defini (non branche)" existent dans le code mais ne sont pas encore connectes aux parcours de l'application. Une automation configuree avec ces declencheurs ne recevra pas les evenements.

### Configuration avancee

Certains declencheurs ont des options:

**deal_stage_changed:**
- Etape source (ex: "Prospection")
- Etape cible (ex: "Negociation")

**deal_stale:**
- Nombre de jours d'inactivite (ex: 7 jours)

## Conditions

Les conditions filtrent quand l'automation s'execute.

> **Limitation actuelle:** Les conditions utilisent des chemins de champs nus (ex: `source`) qui sont evalues a la racine du contexte. Les donnees de lead sont placees sous `context.lead`, ce qui peut causer des incompatibilites. Cette limitation sera corrigee dans une prochaine version.

### Operateurs disponibles

| Operateur | Description | Exemple |
|-----------|-------------|---------|
| `equals` | Egal a | status = "new" |
| `not_equals` | Different de | source != "import" |
| `contains` | Contient | email contient "@gmail" |
| `starts_with` | Commence par | phone commence par "06" |
| `gt` / `gte` | Superieur (ou egal) | score > 50 |
| `lt` / `lte` | Inferieur (ou egal) | amount <= 10000 |
| `is_empty` | Est vide | company est vide |
| `is_not_empty` | N'est pas vide | email n'est pas vide |

### Groupes de conditions

Combinez plusieurs conditions avec:
- **ET (AND)** : Toutes les conditions doivent etre vraies
- **OU (OR)** : Au moins une condition doit etre vraie

> **Note:** Le comportement OU peut ne pas fonctionner comme attendu dans la version actuelle.

## Actions disponibles

| Action | Description | Statut |
|--------|-------------|--------|
| `send_email` | Envoyer un email | En developpement |
| `create_task` | Creer une tache | Actif |
| `update_lead` | Modifier le lead | Actif |
| `update_deal` | Modifier le deal | Actif |
| `add_to_sequence` | Ajouter a une sequence | Actif |
| `send_notification` | Notification in-app | Actif |
| `wait` | Attendre X temps | Actif |

> **Note:** L'action `send_email` est definie mais l'envoi reel n'est pas encore implemente. L'execution enregistrera un succes sans envoi effectif.

### Exemples d'actions

**create_task:**
```
Titre: "Appeler {{lead.first_name}} {{lead.last_name}}"
Assigne a: Proprietaire du lead
Deadline: +2 jours
```

**wait:**
```
Attendre: 24 heures
Puis: Action suivante
```

## Statuts d'automation

| Statut | Description |
|--------|-------------|
| **Brouillon** | En cours de creation, non active |
| **Active** | S'execute automatiquement |
| **En pause** | Temporairement desactivee |
| **Archivee** | Desactivee definitivement |

## Historique et logs

Pour chaque automation, consultez:
- **Declenchements**: Nombre de fois executee
- **Completees**: Executions reussies
- **Echouees**: Executions en erreur

Accedez aux logs detailles:
1. Cliquez sur une automation
2. Onglet **Historique**
3. Voir chaque execution avec date et resultat

## Bonnes pratiques

1. **Testez en brouillon** avant d'activer
2. **Commencez simple** - Une action, puis ajoutez
3. **Nommez clairement** - "Lead chaud -> Tache", pas "Auto 1"
4. **Utilisez des conditions** pour eviter les envois massifs
5. **Surveillez les logs** regulierement
6. **Desactivez plutot que supprimer** pour garder l'historique

## Exemples d'automations

### 1. Tache sur nouveau lead

```
Declencheur: lead_created
Conditions: source = "site_web"
Actions:
  1. create_task: "Qualifier le lead" (deadline +1 jour)
```

### 2. Notification deal inactif

```
Declencheur: deal_stage_changed
Conditions: to_stage = "Proposition"
Actions:
  1. create_task: "Preparer devis" (deadline +2 jours)
  2. send_notification: "Nouveau deal en proposition"
```

## Troubleshooting

### L'automation ne se declenche pas

1. Verifiez le statut (doit etre "Active")
2. Verifiez que le declencheur est "Actif" (voir tableau ci-dessus)
3. Verifiez les conditions (trop restrictives?)
4. Consultez les logs pour les erreurs

### Actions qui semblent ne rien faire

1. Verifiez les logs d'execution
2. Certaines actions (send_email) sont en developpement
3. Consultez la colonne "Statut" dans le tableau des actions
