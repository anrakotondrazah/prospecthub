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

| Declencheur | Description | Cas d'usage |
|-------------|-------------|-------------|
| `lead_created` | Nouveau lead cree | Email de bienvenue, assignation auto |
| `lead_updated` | Lead modifie | Notification sur changement de statut |
| `deal_created` | Nouveau deal cree | Creer taches de suivi |
| `deal_stage_changed` | Deal change d'etape | Email selon l'etape atteinte |
| `deal_stale` | Deal inactif X jours | Alerte de relance |
| `form_submitted` | Formulaire soumis | Creer lead + email confirmation |
| `task_completed` | Tache terminee | Passer a l'etape suivante |

### Configuration avancee

Certains declencheurs ont des options:

**deal_stage_changed:**
- Etape source (ex: "Prospection")
- Etape cible (ex: "Negociation")

**deal_stale:**
- Nombre de jours d'inactivite (ex: 7 jours)

**lead_updated:**
- Champ specifique modifie (ex: "status")

## Conditions

Les conditions filtrent quand l'automation s'execute.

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
- **ET (AND)** - Toutes les conditions doivent etre vraies
- **OU (OR)** - Au moins une condition doit etre vraie

Exemple:
```
(source = "site_web" ET score >= 80)
OU
(source = "referral")
```

## Actions disponibles

| Action | Description | Configuration |
|--------|-------------|---------------|
| `send_email` | Envoyer un email | Template, destinataire |
| `create_task` | Creer une tache | Titre, assignation, deadline |
| `update_lead` | Modifier le lead | Champs a mettre a jour |
| `update_deal` | Modifier le deal | Champs a mettre a jour |
| `add_to_sequence` | Ajouter a une sequence | Sequence cible |
| `send_notification` | Notification in-app | Message, utilisateur |
| `send_for_signature` | Envoyer a signer | Document, signataire |
| `wait` | Attendre X temps | Duree (heures/jours) |

### Exemples d'actions

**send_email:**
```
Template: "Bienvenue chez [Entreprise]"
Destinataire: {{lead.email}}
```

**create_task:**
```
Titre: "Appeler {{lead.first_name}} {{lead.last_name}}"
Assigne a: Proprietaire du lead
Deadline: +2 jours
```

**wait:**
```
Attendre: 24 heures
Puis: Envoyer email de relance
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
3. **Nommez clairement** - "Lead chaud -> Email + Tache", pas "Auto 1"
4. **Utilisez des conditions** pour eviter les envois massifs
5. **Surveillez les logs** regulierement
6. **Desactivez plutot que supprimer** pour garder l'historique

## Exemples d'automations

### 1. Bienvenue nouveau lead

```
Declencheur: lead_created
Conditions: source = "site_web"
Actions:
  1. send_email: Template "Bienvenue"
  2. create_task: "Qualifier le lead" (deadline +1 jour)
```

### 2. Relance deal inactif

```
Declencheur: deal_stale (7 jours)
Conditions: stage != "Gagne" ET stage != "Perdu"
Actions:
  1. send_notification: "Deal inactif: {{deal.name}}"
  2. create_task: "Relancer {{deal.contact_name}}"
```

### 3. Pipeline automatique

```
Declencheur: deal_stage_changed
Conditions: to_stage = "Proposition"
Actions:
  1. create_task: "Preparer devis" (deadline +2 jours)
  2. send_email: "Confirmation de proposition"
```

## Troubleshooting

### L'automation ne se declenche pas

1. Verifiez le statut (doit etre "Active")
2. Verifiez les conditions (trop restrictives?)
3. Consultez les logs pour les erreurs
4. Testez manuellement le declencheur

### Emails non envoyes

1. Verifiez la configuration SMTP
2. Verifiez le template (existe?)
3. Verifiez les quotas d'envoi
4. Consultez les logs d'erreur

### Actions en doublon

1. Ajoutez une condition "execute_once"
2. Verifiez les declencheurs multiples
3. Utilisez "wait" entre les actions
