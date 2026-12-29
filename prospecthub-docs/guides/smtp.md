# Configuration SMTP

Ce guide explique comment configurer l'envoi d'emails dans ProspectHub.

## Acces aux parametres

1. Accedez a **Parametres > Communications > Envoi d'emails**
2. Vous verrez la configuration actuelle et le statut DNS

## Configuration du domaine

### Domaine d'envoi

Par defaut, les emails sont envoyes depuis `mail.prospecthub.com`. Pour utiliser votre propre domaine:

1. Entrez votre domaine (ex: `votreentreprise.com`)
2. Configurez l'adresse expediteur (ex: `contact@votreentreprise.com`)
3. Cliquez sur **Verifier le domaine**

### Records DNS requis

Pour que vos emails arrivent en boite de reception, configurez ces enregistrements DNS:

| Type | Nom | Valeur |
|------|-----|--------|
| TXT (SPF) | `votredomaine.com` | `v=spf1 include:_spf.resend.com ~all` |
| CNAME (DKIM) | `resend._domainkey.votredomaine.com` | `resend._domainkey.votredomaine.com.cust-pk.resend.dev` |
| TXT (DMARC) | `_dmarc.votredomaine.com` | `v=DMARC1; p=quarantine; rua=mailto:dmarc@votredomaine.com` |

### Verification du statut

Chaque record affiche un statut:
- **Verifie** (vert) - Configuration correcte
- **En attente** (jaune) - Propagation DNS en cours (jusqu'a 48h)
- **Erreur** (rouge) - Configuration incorrecte

## Test de connexion

1. Cliquez sur **Verifier les DNS**
2. Le systeme verifie tous les enregistrements
3. Corrigez les erreurs eventuelles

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

### Variables de signature

| Variable | Description |
|----------|-------------|
| `{{nom}}` | Votre nom complet |
| `{{fonction}}` | Votre poste |
| `{{tel}}` | Votre telephone |
| `{{email}}` | Votre email |
| `{{entreprise}}` | Nom de votre entreprise |

## Quotas d'envoi

Selon votre plan:

| Plan | Limite/jour | Limite/mois |
|------|-------------|-------------|
| Starter | 100 | 1 000 |
| Pro | 1 000 | 10 000 |
| Enterprise | 10 000 | 100 000 |

Le tableau de bord affiche votre consommation en temps reel.

## Score de deliverabilite

ProspectHub calcule un score de deliverabilite (0-100%):

- **90-100%**: Excellent - Vos emails arrivent en boite de reception
- **70-89%**: Bon - Quelques ameliorations possibles
- **50-69%**: Moyen - Verifiez vos DNS et reputation
- **< 50%**: Faible - Action requise

### Ameliorer votre score

1. **Configurez tous les DNS** (SPF, DKIM, DMARC)
2. **Evitez les mots spam** dans vos sujets
3. **Maintenez une liste propre** (supprimez les bounces)
4. **Envoyez regulierement** (pas de pics soudains)
5. **Incluez un lien de desinscription**

## Troubleshooting

### Les emails n'arrivent pas

1. Verifiez le statut DNS (tous en vert?)
2. Verifiez les quotas (limite atteinte?)
3. Verifiez le spam du destinataire
4. Testez avec une autre adresse

### Erreur "Domaine non verifie"

1. Attendez 24-48h apres ajout des DNS
2. Cliquez sur **Verifier les DNS** pour forcer
3. Verifiez la syntaxe exacte des records

### Score de deliverabilite bas

1. Configurez DMARC (souvent oublie)
2. Reduisez le volume d'envoi temporairement
3. Nettoyez votre liste de contacts
