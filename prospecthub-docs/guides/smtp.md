# Configuration SMTP

Ce guide explique comment configurer l'envoi d'emails dans ProspectHub.

> **Note importante:** La configuration SMTP est actuellement en mode demonstration. Les parametres sont sauvegardes localement mais ne sont pas appliques au moteur d'envoi reel.

## Acces aux parametres

1. Accedez a **Parametres > Communications > Envoi d'emails**
2. Vous verrez la configuration actuelle et le statut DNS

## Configuration du domaine (Demo)

### Domaine d'envoi

La page permet de configurer un domaine personnalise, mais cette configuration est sauvegardee uniquement dans le navigateur (localStorage) a des fins de demonstration.

1. Entrez votre domaine (ex: `votreentreprise.com`)
2. Configurez l'adresse expediteur (ex: `contact@votreentreprise.com`)
3. Cliquez sur **Verifier le domaine**

> **Mode Demo:** Le bouton "Verifier les DNS" affiche un message de succes apres 2 secondes, sans verification reelle de vos enregistrements DNS.

### Records DNS (Reference)

Pour une future integration reelle, voici les enregistrements DNS a configurer:

| Type | Nom | Valeur |
|------|-----|--------|
| TXT (SPF) | `votredomaine.com` | `v=spf1 include:_spf.resend.com ~all` |
| CNAME (DKIM) | `resend._domainkey.votredomaine.com` | `resend._domainkey.votredomaine.com.cust-pk.resend.dev` |
| TXT (DMARC) | `_dmarc.votredomaine.com` | `v=DMARC1; p=quarantine; rua=mailto:dmarc@votredomaine.com` |

### Statuts DNS (Demo)

Les statuts affiches sont des donnees de demonstration fixes:
- **Verifie** (vert) - Affichage de demonstration
- **En attente** (jaune) - Affichage de demonstration
- **Erreur** (rouge) - Affichage de demonstration

Ces statuts ne refletent pas la configuration reelle de votre domaine.

## Templates d'emails

### Variables disponibles

Utilisez ces variables dans vos templates:

| Variable | Description |
|----------|-------------|
| `{{nom}}` | Nom complet du contact |
| `{{prenom}}` | Prenom |
| `{{entreprise}}` | Nom de l'entreprise |
| `{{email}}` | Adresse email |
| `{{tel}}` | Numero de telephone |
| `{{fonction}}` | Fonction/Poste |

### Exemple de template

```
Bonjour {{prenom}},

Je me permets de vous contacter suite a notre echange concernant {{entreprise}}.

Cordialement,
{{signature}}
```

## Signatures

1. Accedez a **Parametres > Communications > Signatures**
2. Creez plusieurs signatures pour differents usages
3. Definissez une signature par defaut

Les signatures sont sauvegardees par utilisateur dans le navigateur.

### Variables de signature

| Variable | Description |
|----------|-------------|
| `{{nom}}` | Votre nom complet |
| `{{fonction}}` | Votre poste |
| `{{tel}}` | Votre telephone |
| `{{email}}` | Votre email |
| `{{entreprise}}` | Nom de votre entreprise |

## Quotas d'envoi (Demo)

Les quotas affiches sont des donnees de demonstration:

| Plan | Limite/jour | Limite/mois |
|------|-------------|-------------|
| Starter | 100 | 1 000 |
| Pro | 1 000 | 10 000 |
| Enterprise | 10 000 | 100 000 |

> **Note:** La consommation affichee provient de donnees fictives et ne reflete pas votre utilisation reelle.

## Score de deliverabilite (Demo)

Le score affiche (fixe a 94%) est une valeur de demonstration:

- **90-100%**: Excellent
- **70-89%**: Bon
- **50-69%**: Moyen
- **< 50%**: Faible

> **Note:** Ce score ne reflete pas la deliverabilite reelle de vos emails.

### Bonnes pratiques pour la deliverabilite

1. **Configurez tous les DNS** (SPF, DKIM, DMARC)
2. **Evitez les mots spam** dans vos sujets
3. **Maintenez une liste propre** (supprimez les bounces)
4. **Envoyez regulierement** (pas de pics soudains)
5. **Incluez un lien de desinscription**

## Prochaines etapes

La configuration SMTP complete avec envoi reel sera disponible dans une prochaine version. En attendant, utilisez cette page pour vous familiariser avec l'interface.
