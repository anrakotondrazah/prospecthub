---
sidebar_position: 6
---

# Configurer votre equipe

> Invitez vos collaborateurs, definissez les roles et organisez votre equipe pour une collaboration efficace.

## Prerequis

- Droits administrateur sur le compte
- Emails professionnels des membres a inviter

## Structure d'equipe dans ProspectHub

ProspectHub organise votre equipe selon trois niveaux:

```
Organisation
├── Equipe A (ex: Ventes France)
│   ├── Manager
│   ├── Commercial 1
│   └── Commercial 2
└── Equipe B (ex: Ventes Export)
    ├── Manager
    └── Commercial 3
```

## Roles disponibles

| Role | Permissions | Cas d'usage |
|------|-------------|-------------|
| **Admin** | Acces complet, facturation, parametres | Dirigeant, DSI |
| **Manager** | Supervision equipe, rapports, reassignation | Directeur commercial |
| **Commercial** | Leads, deals, campagnes assignees | Account Executive |
| **Viewer** | Lecture seule, tableaux de bord | Direction, partenaires |

### Detail des permissions

**Admin:**
- Gerer les membres et roles
- Acceder a la facturation
- Modifier les parametres globaux
- Supprimer des donnees

**Manager:**
- Voir les leads/deals de son equipe
- Reassigner les opportunites
- Acceder aux rapports d'equipe
- Creer des workflows

**Commercial:**
- Gerer ses leads et deals
- Envoyer des campagnes
- Creer des taches
- Voir ses propres rapports

## Inviter un nouveau membre

### Etape 1: Acceder a la gestion des utilisateurs

1. Allez dans **Parametres** (icone engrenage)
2. Selectionnez **Utilisateurs > Membres**

![Gestion utilisateurs](/img/screenshots/settings-users.png)

### Etape 2: Envoyer une invitation

1. Cliquez sur **+ Inviter un membre**
2. Renseignez:
   - **Email** du collaborateur
   - **Role** (Admin, Manager, Commercial, Viewer)
   - **Equipe** (optionnel)
3. Cliquez sur **Envoyer l'invitation**

### Etape 3: Activation par le collaborateur

Le nouveau membre recoit un email avec:
- Lien d'activation (valide 7 jours)
- Instructions de connexion
- Acces a un guide de demarrage

:::tip Conseil
Envoyez un message interne pour prevenir vos collegues de l'invitation et accelerer l'adoption.
:::

## Creer une equipe

Les equipes permettent de:
- Regrouper les commerciaux par territoire/produit
- Faciliter le reporting
- Gerer les assignations automatiques

### Creer une nouvelle equipe

1. Allez dans **Parametres > Utilisateurs > Equipes**
2. Cliquez sur **+ Nouvelle equipe**
3. Renseignez:
   - **Nom** (ex: "Ventes France")
   - **Description** (optionnel)
   - **Manager** responsable
4. Ajoutez les membres

### Assignation automatique par equipe

Configurez des regles pour router les leads:

| Critere | Equipe assignee |
|---------|-----------------|
| Pays = France | Ventes France |
| Pays = Allemagne | Ventes DACH |
| Source = Inbound | SDR Team |
| Montant > 50k EUR | Enterprise |

## Gerer les presets utilisateur

Les presets permettent de preconfigurer l'experience des nouveaux membres:

**Parametres configurables:**
- Dashboard par defaut
- Filtres pre-enregistres
- Notifications activees
- Vues personnalisees

### Creer un preset

1. Allez dans **Parametres > Utilisateurs > Presets**
2. Cliquez sur **+ Nouveau preset**
3. Configurez les parametres par defaut
4. Assignez aux nouveaux membres

## Desactiver un membre

Quand un collaborateur quitte l'equipe:

1. Allez dans **Parametres > Utilisateurs > Membres**
2. Trouvez le membre et cliquez sur `...`
3. Selectionnez **Desactiver**
4. Choisissez le reassignation des leads/deals:
   - Vers un autre commercial
   - Vers le manager
   - Laisser non assigne

:::warning Attention
Un utilisateur desactive ne peut plus se connecter mais ses donnees sont conservees pour l'historique.
:::

## Points importants

:::tip Bonnes pratiques
- Limitez le nombre d'administrateurs (1-2 max)
- Revoyez les acces chaque trimestre
- Documentez les responsabilites par role
:::

:::warning Securite
Ne partagez jamais les identifiants. Chaque utilisateur doit avoir son propre compte.
:::

## Prochaines etapes

- [Configurer les permissions avancees](/settings/security)
- [Creer des rapports d'equipe](/features/reports)
- [Automatiser les assignations](/features/automations)
