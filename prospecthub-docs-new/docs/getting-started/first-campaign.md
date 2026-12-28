---
sidebar_position: 5
---

# Votre premiere campagne

> Creez et lancez une campagne d'emailing pour engager vos prospects et generer des opportunites.

## Prerequis

- Au moins 10 leads dans votre base
- Email d'envoi configure (Parametres > Integrations > Email)
- Template d'email pret (optionnel)

## Types de campagnes

ProspectHub supporte plusieurs types de campagnes:

| Type | Description | Cas d'usage |
|------|-------------|-------------|
| Email unique | Un seul envoi | Annonces, newsletters |
| Sequence | Serie d'emails programmes | Nurturing, onboarding |
| A/B Test | Test de variantes | Optimiser les objets |

## Creer une campagne email

### Etape 1: Acceder aux campagnes

1. Cliquez sur **Campaigns** dans la sidebar
2. Cliquez sur **+ Nouvelle campagne**

![Campagnes](/img/screenshots/app-campaigns.png)

### Etape 2: Configurer la campagne

**Informations de base:**

| Champ | Description |
|-------|-------------|
| Nom | Nom interne (ex: "Relance Q1 2024") |
| Type | Email unique ou Sequence |
| Objectif | Sensibilisation, Conversion, Retention |

### Etape 3: Selectionner l'audience

Definissez qui recevra la campagne:

**Option 1: Liste existante**
- Selectionnez une liste dynamique ou statique

**Option 2: Filtres en direct**
- Statut: Qualifie
- Source: Site web
- Score: > 50
- Derniere activite: < 30 jours

:::tip Conseil
Commencez par une audience reduite (50-100 contacts) pour tester avant d'elargir.
:::

### Etape 4: Creer le contenu

**Editeur d'email:**

1. **Objet** - Court et accrocheur (< 50 caracteres)
2. **Preheader** - Apercu complementaire
3. **Corps** - Votre message principal
4. **CTA** - Bouton d'action clair

**Variables de personnalisation:**

```
Bonjour {{prenom}},

J'ai vu que {{entreprise}} travaille sur {{secteur}}.
...

{{signature}}
```

Variables disponibles:
- prenom - Prenom du contact
- nom - Nom de famille
- entreprise - Nom de l'entreprise
- poste - Poste occupe
- signature - Votre signature

### Etape 5: Planifier l'envoi

**Options de planification:**

- **Envoyer maintenant** - Lancement immediat
- **Planifier** - Date et heure specifiques
- **Fuseau horaire** - Envoyer a 9h locale du destinataire

**Bonnes pratiques horaires:**
- B2B: Mardi-Jeudi, 9h-11h ou 14h-16h
- Eviter: Lundi matin, Vendredi apres-midi

### Etape 6: Tester et lancer

1. Cliquez sur **Envoyer un test**
2. Verifiez l'email dans votre boite
3. Validez l'affichage et les liens
4. Cliquez sur **Lancer la campagne**

## Creer une sequence (multi-etapes)

Pour une campagne de nurturing sur plusieurs jours:

### Configuration de la sequence

1. Selectionnez **Type: Sequence**
2. Definissez le nombre d'etapes (3-5 recommande)
3. Configurez le delai entre chaque email

**Exemple de sequence de prospection:**

| Etape | Delai | Objet |
|-------|-------|-------|
| 1 | J0 | Introduction et proposition de valeur |
| 2 | J+3 | Partage d'une etude de cas |
| 3 | J+7 | Question ouverte + CTA meeting |
| 4 | J+14 | Derniere relance |

### Conditions d'arret

La sequence s'arrete automatiquement si:
- Le contact repond a un email
- Le contact clique sur un lien de desabonnement
- Le contact est converti en deal

## Suivi des performances

Apres l'envoi, suivez les metriques:

| Metrique | Bon | Excellent |
|----------|-----|-----------|
| Taux d'ouverture | > 20% | > 35% |
| Taux de clic | > 2% | > 5% |
| Taux de reponse | > 1% | > 3% |
| Taux de desabonnement | < 1% | < 0.5% |

## Points importants

:::warning Conformite RGPD
- N'envoyez qu'aux contacts ayant donne leur consentement
- Incluez toujours un lien de desabonnement
- Identifiez clairement l'expediteur
:::

:::tip Optimisation
Testez systematiquement vos objets avec l'A/B testing. Une difference de 2 mots peut doubler votre taux d'ouverture.
:::

## Prochaines etapes

- [Automatiser avec les workflows](/features/automations)
- [Analyser vos rapports](/features/reports)
- [Templates d'emails efficaces](/features/templates)
