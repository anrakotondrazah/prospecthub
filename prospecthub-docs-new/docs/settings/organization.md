---
sidebar_position: 2
---

# Organisation

Configurez les parametres globaux de votre entreprise dans ProspectHub.

![Organisation](/img/screenshots/settings-organization.png)

## Informations generales

Definissez les informations de base de votre organisation.

![Organisation generale](/img/screenshots/settings-organization-general.png)

### Identite de l'entreprise

- **Nom de l'entreprise** : Affiche dans les emails et documents
- **Site web** : URL de votre site officiel
- **Secteur d'activite** : Pour les statistiques et benchmarks
- **Taille de l'entreprise** : Nombre d'employes
- **Adresse** : Siege social (pour les devis et factures)

### Coordonnees

- **Email de contact** : Email principal de l'organisation
- **Telephone** : Numero principal
- **SIRET/SIREN** : Numero d'identification (France)
- **TVA intracommunautaire** : Pour la facturation europeenne

## Branding

Personnalisez l'apparence de ProspectHub aux couleurs de votre marque.

![Branding](/img/screenshots/settings-brand.png)

### Logo

Importez le logo de votre entreprise pour :
- L'en-tete de l'application
- Les emails automatiques
- Les devis et factures PDF
- Les formulaires publics

**Specifications recommandees :**
- Format : PNG, SVG ou JPG
- Taille : 200x50 pixels minimum
- Fond : Transparent de preference

### Couleurs de marque

Definissez vos couleurs pour une experience coherente :

| Element | Usage |
|---------|-------|
| **Couleur primaire** | Boutons, liens, accents |
| **Couleur secondaire** | Elements complementaires |
| **Couleur de fond** | Arriere-plan des emails |

### Favicon

Icone affichee dans l'onglet du navigateur (32x32 pixels).

:::tip
Utilisez votre logo en version simplifiee pour le favicon.
:::

## Domaines personnalises

Utilisez votre propre domaine pour une experience de marque complete.

### Domaine d'application

Remplacez `votreentreprise.prospecthub.app` par `crm.votreentreprise.com`.

**Configuration :**
1. Ajoutez un enregistrement CNAME pointant vers `app.prospecthub.io`
2. Verifiez la propriete du domaine
3. Attendez la propagation DNS (jusqu'a 48h)

### Domaine d'email

Envoyez des emails depuis `@votreentreprise.com` au lieu de `@prospecthub.io`.

**Prerequis :**
- Acces aux DNS de votre domaine
- Configuration SPF, DKIM et DMARC

:::warning
Une mauvaise configuration DNS peut affecter la delivrabilite de vos emails.
:::

## Tracking et Analytics

Suivez les performances de vos campagnes avec des outils de tracking.

![Analytics](/img/screenshots/settings-analytics.png)

### Tracking des emails

- **Ouvertures** : Sachez quand un destinataire ouvre votre email
- **Clics** : Tracez les clics sur les liens
- **Reponses** : Detectez automatiquement les reponses

### Tracking web

Integrez le script de tracking sur votre site pour :
- Identifier les visiteurs connus
- Tracker les pages visitees
- Scorer les leads selon leur comportement

### Integrations analytics

Connectez vos outils existants :
- Google Analytics 4
- Segment
- Mixpanel
- Plausible

## Devise et formats

Configurez les parametres financiers de votre organisation.

### Devise par defaut

Selectionnez la devise principale pour :
- Les montants des deals
- Les devis et factures
- Les rapports financiers

**Devises supportees :** EUR, USD, GBP, CHF, CAD, AUD, JPY, et 20+ autres.

### Formats de nombres

| Parametre | Options |
|-----------|---------|
| **Separateur decimal** | Virgule ou point |
| **Separateur milliers** | Espace, virgule ou point |
| **Position devise** | Avant ou apres le montant |

### Annee fiscale

Definissez le debut de votre exercice comptable pour des rapports alignes.

## Parametres globaux

Configurez les comportements par defaut de l'application.

### Parametres des leads

- **Source par defaut** : Source assignee aux nouveaux leads
- **Statut initial** : Statut a la creation
- **Attribution automatique** : Regles d'assignation

### Parametres des deals

- **Pipeline par defaut** : Pipeline utilise par defaut
- **Probabilite par etape** : Pourcentage de conversion par etape
- **Devise des deals** : Devise par defaut pour les montants

### Parametres des emails

- **Signature par defaut** : Signature ajoutee automatiquement
- **Delai entre envois** : Espacement des emails en masse
- **Horaires d'envoi** : Plages horaires autorisees

:::tip
Configurez ces parametres une fois pour gagner du temps sur chaque nouvelle creation.
:::
