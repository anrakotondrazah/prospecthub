---
sidebar_position: 6
---

# Securite et conformite

Protegez vos donnees et assurez la conformite de votre organisation avec les reglementations en vigueur.

![Securite](/img/screenshots/settings-security.png)

## Mot de passe

Definissez les politiques de mot de passe pour votre organisation.

### Exigences par defaut

Les mots de passe doivent respecter :
- **Longueur minimale** : 12 caracteres
- **Majuscules** : Au moins une
- **Minuscules** : Au moins une
- **Chiffres** : Au moins un
- **Caracteres speciaux** : Au moins un (!@#$%^&*)

### Politique de renouvellement

| Parametre | Options |
|-----------|---------|
| **Expiration** | 30, 60, 90 jours ou jamais |
| **Historique** | Interdire les N derniers mots de passe |
| **Verrouillage** | Apres X tentatives echouees |
| **Duree verrouillage** | 15 min, 1h ou manuel |

### Modifier les politiques

1. Accedez a **Parametres** > **Securite** > **Mot de passe**
2. Ajustez les parametres souhaites
3. Cliquez sur **Enregistrer**

:::warning
Des politiques trop strictes peuvent frustrer les utilisateurs. Trouvez un equilibre.
:::

## Authentification (SSO/SAML)

Centralisez l'authentification avec votre fournisseur d'identite.

### Methodes supportees

| Methode | Description | Disponibilite |
|---------|-------------|---------------|
| **Email/Mot de passe** | Authentification standard | Tous les plans |
| **Google SSO** | Connexion via Google Workspace | Pro+ |
| **Microsoft SSO** | Connexion via Azure AD | Pro+ |
| **SAML 2.0** | Integration IdP personnalise | Enterprise |
| **OIDC** | OpenID Connect | Enterprise |

### Configurer Google SSO

1. Accedez a **Parametres** > **Securite** > **SSO**
2. Cliquez sur **Configurer Google**
3. Renseignez votre domaine Google Workspace
4. Testez la connexion

:::info
L'authentification SSO/SAML sera bientot disponible.
:::

### Configurer SAML 2.0

**Parametres requis de votre IdP :**
- Entity ID / Issuer
- SSO URL (HTTP-POST)
- Certificat X.509

**Parametres ProspectHub a fournir a votre IdP :**
- ACS URL : `https://app.prospecthub.io/auth/saml/callback`
- Entity ID : `https://app.prospecthub.io`
- NameID Format : Email

### Authentification a deux facteurs (2FA)

Ajoutez une couche de securite supplementaire.

**Methodes 2FA supportees :**
- Application authenticator (TOTP)
- SMS (Plan Pro+)
- Cle de securite FIDO2/WebAuthn (Enterprise)

:::info
La 2FA sera bientot disponible.
:::

## Restrictions IP

Limitez l'acces a ProspectHub a des adresses IP specifiques.

### Configurer les restrictions

1. Accedez a **Parametres** > **Securite** > **Restrictions IP**
2. Activez les restrictions
3. Ajoutez les plages IP autorisees

### Format des IP

| Format | Exemple | Description |
|--------|---------|-------------|
| **IP unique** | 192.168.1.100 | Une seule IP |
| **Plage CIDR** | 192.168.1.0/24 | Sous-reseau complet |
| **Plage explicite** | 192.168.1.1-192.168.1.50 | Intervalle d'IP |

### IP de secours

Definissez des IP de secours pour eviter de vous bloquer :
- IP du bureau principal
- IP VPN de l'entreprise
- IP du responsable IT

:::warning
Testez vos restrictions avant de les activer en production. Un blocage peut empecher tout acces.
:::

## Logs d'audit

Tracez toutes les actions sensibles dans votre organisation.

### Evenements traces

| Categorie | Evenements |
|-----------|------------|
| **Authentification** | Connexion, deconnexion, echec de connexion |
| **Utilisateurs** | Creation, modification, suppression |
| **Donnees** | Export, import, suppression en masse |
| **Parametres** | Modification des configurations |
| **Integrations** | Connexion, deconnexion, erreurs |

### Consulter les logs

1. Accedez a **Parametres** > **Securite** > **Logs d'audit**
2. Filtrez par :
   - Periode
   - Utilisateur
   - Type d'evenement
   - Adresse IP

### Exporter les logs

Exportez les logs pour analyse externe ou archivage :
- Format CSV ou JSON
- Periode personnalisee
- Filtres appliques

### Retention des logs

| Plan | Duree de retention |
|------|--------------------|
| **Starter** | 30 jours |
| **Pro** | 90 jours |
| **Enterprise** | 365 jours ou illimite |

## Conformite RGPD

ProspectHub vous aide a respecter le Reglement General sur la Protection des Donnees.

### Vos obligations

| Obligation | Support ProspectHub |
|------------|---------------------|
| **Consentement** | Formulaires avec cases a cocher |
| **Droit d'acces** | Export des donnees par contact |
| **Droit a l'oubli** | Suppression complete avec logs |
| **Portabilite** | Export JSON/CSV standard |
| **Securite** | Chiffrement, audit, restrictions |

### Registre des traitements

ProspectHub documente automatiquement :
- Les types de donnees collectees
- Les finalites de traitement
- Les destinataires des donnees
- Les durees de conservation

### Demandes des personnes concernees

Gerez les demandes RGPD directement depuis ProspectHub :

1. **Demande d'acces** : Exportez toutes les donnees d'un contact
2. **Demande de rectification** : Modifiez les informations
3. **Demande de suppression** : Supprimez et anonymisez
4. **Demande de portabilite** : Exportez au format standard

### DPA (Data Processing Agreement)

Telechargez notre accord de traitement des donnees :
- Accedez a **Parametres** > **Securite** > **RGPD**
- Telechargez le DPA pre-signe
- Conservez-le avec vos documents de conformite

## Politique de confidentialite

Configurez les mentions legales et politiques pour vos formulaires.

### Lien vers votre politique

Ajoutez le lien vers votre politique de confidentialite :
1. Accedez a **Parametres** > **Securite** > **Confidentialite**
2. Renseignez l'URL de votre politique
3. Elle sera affichee sur tous les formulaires

### Texte de consentement

Personnalisez le texte de consentement affiche :
- Formulaires de capture de leads
- Inscriptions aux newsletters
- Demandes de contact

**Exemple :**
```
En soumettant ce formulaire, j'accepte que mes donnees soient 
traitees conformement a la politique de confidentialite.
```

## Chiffrement des donnees

ProspectHub protege vos donnees avec un chiffrement de niveau bancaire.

### En transit

- **TLS 1.3** pour toutes les connexions
- **HTTPS obligatoire** sur tous les endpoints
- **Certificate pinning** pour les applications mobiles

### Au repos

- **AES-256** pour les donnees stockees
- **Cles gerees** par AWS KMS
- **Backups chiffres** et geolocalises

### Donnees sensibles

Les champs suivants beneficient d'un chiffrement supplementaire :
- Mots de passe (hash bcrypt)
- Cles API (chiffrement asymetrique)
- Tokens d'integration
- Donnees de paiement (via Stripe)

:::tip
Vos donnees de paiement ne transitent jamais par nos serveurs grace a Stripe.
:::

## Incidents de securite

Procedure en cas de detection d'un incident.

### Signaler un incident

Contactez immediatement notre equipe securite :
- Email : security@prospecthub.io
- Formulaire : Parametres > Securite > Signaler

### Notre engagement

- Accusé de reception sous 24h
- Investigation sous 72h
- Notification RGPD si necessaire
- Rapport post-incident
