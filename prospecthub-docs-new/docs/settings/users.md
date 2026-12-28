---
sidebar_position: 4
---

# Utilisateurs et equipes

Gerez les membres de votre organisation, leurs roles et permissions dans ProspectHub.

![Utilisateurs](/img/screenshots/settings-users.png)

## Gestion des membres

Administrez les utilisateurs de votre espace de travail.

### Inviter un nouveau membre

1. Accedez a **Parametres** > **Utilisateurs** > **Membres**
2. Cliquez sur **Inviter un membre**
3. Saisissez l'adresse email
4. Selectionnez le role a attribuer
5. (Optionnel) Assignez a une equipe
6. Cliquez sur **Envoyer l'invitation**

L'utilisateur recevra un email avec un lien pour creer son compte.

:::tip
Invitez plusieurs membres en une fois en separant les emails par des virgules.
:::

### Statuts des membres

| Statut | Description |
|--------|-------------|
| **Actif** | Membre connecte et operationnel |
| **Invite** | Invitation envoyee, en attente d'acceptation |
| **Desactive** | Acces suspendu temporairement |
| **Supprime** | Membre retire de l'organisation |

### Modifier un membre

Cliquez sur un membre pour acceder a ses parametres :
- Modifier son role
- Changer d'equipe
- Voir son historique d'activite
- Reinitialiser son mot de passe

### Desactiver un membre

La desactivation est reversible et conserve l'historique :
1. Selectionnez le membre
2. Cliquez sur **Desactiver**
3. Confirmez l'action

:::warning
Un membre desactive perd immediatement l'acces mais ses donnees sont conservees.
:::

### Supprimer un membre

La suppression est definitive :
- Les leads/deals assignes doivent etre reassignes
- L'historique des activites est anonymise
- Les donnees personnelles sont supprimees

## Roles et permissions

Controlez finement les acces de chaque membre.

### Roles predefinies

| Role | Description | Acces |
|------|-------------|-------|
| **Proprietaire** | Createur de l'organisation | Acces total, ne peut etre supprime |
| **Administrateur** | Gestion complete | Parametres, utilisateurs, facturation |
| **Manager** | Supervision d'equipe | Rapports, assignations, equipe |
| **Commercial** | Utilisateur standard | Leads, deals, activites |
| **Visualiseur** | Lecture seule | Consultation sans modification |

### Matrice des permissions

| Permission | Proprio | Admin | Manager | Commercial | Visualiseur |
|------------|---------|-------|---------|------------|-------------|
| Voir leads | Oui | Oui | Equipe | Assignes | Oui |
| Creer leads | Oui | Oui | Oui | Oui | Non |
| Supprimer leads | Oui | Oui | Non | Non | Non |
| Exporter donnees | Oui | Oui | Oui | Non | Non |
| Gerer utilisateurs | Oui | Oui | Non | Non | Non |
| Facturation | Oui | Oui | Non | Non | Non |
| Parametres orga | Oui | Oui | Non | Non | Non |

### Creer un role personnalise

1. Accedez a **Parametres** > **Utilisateurs** > **Roles**
2. Cliquez sur **Nouveau role**
3. Nommez le role
4. Selectionnez les permissions souhaitees
5. Enregistrez

:::tip
Partez d'un role existant comme base pour gagner du temps.
:::

## Equipes

Organisez vos membres en equipes pour une meilleure collaboration.

### Creer une equipe

1. Accedez a **Parametres** > **Utilisateurs** > **Equipes**
2. Cliquez sur **Nouvelle equipe**
3. Nommez l'equipe (ex: "Ventes France", "SDR", "Account Managers")
4. Selectionnez un responsable d'equipe
5. Ajoutez les membres

### Hierarchie des equipes

Creez des sous-equipes pour refleter votre organisation :

```
Commercial
├── Ventes France
│   ├── Paris
│   └── Lyon
├── Ventes International
│   ├── EMEA
│   └── Americas
└── SDR
```

### Parametres d'equipe

| Parametre | Description |
|-----------|-------------|
| **Pipeline** | Pipeline par defaut pour l'equipe |
| **Territoire** | Zone geographique assignee |
| **Quota** | Objectifs de vente mensuels |
| **Visibilite** | Acces aux donnees des autres equipes |

### Attribution automatique

Configurez des regles d'attribution des leads par equipe :
- **Round-robin** : Distribution equitable
- **Charge de travail** : Selon la capacite disponible
- **Territoire** : Par zone geographique
- **Expertise** : Par secteur ou produit

## Presets utilisateur

Definissez des configurations par defaut pour accelerer l'onboarding.

### Creer un preset

1. Accedez a **Parametres** > **Utilisateurs** > **Presets**
2. Cliquez sur **Nouveau preset**
3. Configurez :
   - Role par defaut
   - Equipe par defaut
   - Vues et filtres predefinis
   - Notifications par defaut
   - Signature email
4. Enregistrez le preset

### Appliquer un preset

Lors de l'invitation d'un nouveau membre :
1. Selectionnez le preset dans le menu deroulant
2. Toutes les configurations sont automatiquement appliquees

:::tip
Creez un preset par type de poste (SDR, AE, CSM) pour un onboarding rapide.
:::

## Audit des utilisateurs

Suivez l'activite de vos membres pour la securite et la conformite.

### Journal d'activite

Visualisez les actions de chaque utilisateur :
- Connexions et deconnexions
- Modifications de donnees
- Exports realises
- Parametres modifies

### Export des logs

Exportez les logs d'activite pour audit externe :
- Format CSV ou JSON
- Filtrage par periode
- Filtrage par utilisateur
- Filtrage par type d'action

:::warning
Conservez les logs d'audit selon les exigences de votre politique de securite.
:::
