---
sidebar_position: 3
---

# Integrations

## C'est quoi une integration ?

Une integration, c'est quand on **connecte ProspectHub a un autre outil** que vous utilisez deja.

**Exemple concret :**
- Vous utilisez Gmail pour vos emails ? Connectez Gmail a ProspectHub
- Resultat : Vous pouvez envoyer des emails DEPUIS ProspectHub, et tout est automatiquement enregistre

**Pourquoi c'est utile ?**
- Plus besoin de copier-coller entre les outils
- Tout est centralise au meme endroit
- Gain de temps enorme !

---

## Comment y acceder ?

1. Cliquez sur l'icone d'engrenage (roue dentee) en bas a gauche
2. Cliquez sur **Integrations**

Vous verrez la liste de tous les outils que vous pouvez connecter.

---

## Comprendre les statuts

Chaque integration affiche un statut :

| Statut | Ce que ca veut dire | Quoi faire |
|--------|---------------------|------------|
| **Connecte** (vert) | Tout fonctionne ! | Rien, c'est parfait |
| **A configurer** (orange) | Connexion faite mais il manque des reglages | Cliquez dessus et finissez la configuration |
| **Deconnecte** (gris) | Pas encore connecte | Cliquez sur "Connecter" si vous voulez l'utiliser |
| **Erreur** (rouge) | Il y a un probleme | Cliquez dessus pour voir le probleme et le resoudre |

---

## Connecter votre email

### Pourquoi connecter votre email ?

Quand vous connectez votre email (Gmail, Outlook...) a ProspectHub :

- Vous pouvez **envoyer des emails** directement depuis ProspectHub
- Les emails que vous envoyez sont **automatiquement enregistres** dans la fiche du contact
- Vous pouvez voir les **emails recus** de vos contacts
- Vous savez quand quelqu'un **ouvre** votre email ou **clique** sur un lien

---

### Connecter Gmail

**Ce dont vous avez besoin :** Un compte Gmail ou Google Workspace

**Etapes :**

1. Allez dans **Parametres** > **Integrations**
2. Trouvez **Gmail** dans la liste
3. Cliquez sur **Connecter**
4. Une fenetre Google s'ouvre
5. Connectez-vous a votre compte Google
6. Cliquez sur **Autoriser** (ProspectHub vous demande la permission d'acceder a vos emails)
7. Vous etes connecte !

**Que se passe-t-il ensuite ?**
- ProspectHub synchronise vos emails recents
- Quand vous ecrivez a un contact, l'email est enregistre automatiquement
- Vous voyez les reponses directement dans ProspectHub

**Conseil :** Utilisez un compte Google Workspace (professionnel) plutot qu'un compte Gmail personnel pour une meilleure delivrabilite.

---

### Connecter Outlook / Office 365

**Ce dont vous avez besoin :** Un compte Microsoft (Outlook.com ou Office 365)

**Etapes :**

1. Allez dans **Parametres** > **Integrations**
2. Trouvez **Microsoft Outlook** dans la liste
3. Cliquez sur **Connecter**
4. Une fenetre Microsoft s'ouvre
5. Connectez-vous a votre compte Microsoft
6. Cliquez sur **Accepter** pour autoriser ProspectHub
7. Vous etes connecte !

---

### Connecter un serveur SMTP personnalise

**C'est quoi SMTP ?** C'est la methode technique pour envoyer des emails. Utilisez cette option si vous avez un serveur email d'entreprise.

**Ce dont vous avez besoin :**
- Adresse du serveur SMTP (ex: smtp.votreentreprise.com)
- Port (souvent 587 ou 465)
- Nom d'utilisateur (souvent votre email)
- Mot de passe

**Etapes :**

1. Allez dans **Parametres** > **Integrations** > **SMTP**
2. Cliquez sur **Configurer SMTP**
3. Remplissez les champs :
   - **Serveur** : smtp.votreentreprise.com
   - **Port** : 587 (ou 465)
   - **Chiffrement** : TLS (recommande)
   - **Utilisateur** : votre.email@votreentreprise.com
   - **Mot de passe** : votre mot de passe
4. Cliquez sur **Tester la connexion**
5. Si ca marche, cliquez sur **Enregistrer**

**Si ca ne marche pas :** Verifiez les informations avec votre service informatique.

---

## Connecter votre calendrier

### Pourquoi connecter votre calendrier ?

Quand vous connectez votre calendrier a ProspectHub :

- Vos reunions apparaissent dans ProspectHub
- Vous pouvez creer des reunions directement depuis la fiche d'un contact
- Vous voyez vos disponibilites quand vous planifiez un appel
- Les rendez-vous sont automatiquement lies aux contacts

---

### Connecter Google Calendar

**Etapes :**

1. Allez dans **Parametres** > **Integrations**
2. Trouvez **Google Calendar** dans la liste
3. Cliquez sur **Connecter**
4. Autorisez l'acces
5. Choisissez quel(s) calendrier(s) synchroniser
6. Cliquez sur **Enregistrer**

**Options de synchronisation :**
- **Lecture seule** : ProspectHub voit vos evenements mais ne peut pas en creer
- **Lecture et ecriture** : ProspectHub peut aussi creer des evenements

---

### Connecter Outlook Calendar

**Etapes :**

1. Allez dans **Parametres** > **Integrations**
2. Trouvez **Outlook Calendar** dans la liste
3. Cliquez sur **Connecter**
4. Autorisez l'acces avec votre compte Microsoft
5. Choisissez vos calendriers
6. Cliquez sur **Enregistrer**

---

## Connecter Slack

### Pourquoi connecter Slack ?

Slack c'est l'outil de chat de beaucoup d'entreprises. Quand vous le connectez :

- Vous recevez des **notifications** dans Slack quand quelque chose d'important se passe
- Exemple : "Nouveau lead assigne : Jean Dupont de Acme Corp"
- Vous pouvez partager des fiches de leads dans les canaux Slack

---

### Comment connecter Slack

**Etapes :**

1. Allez dans **Parametres** > **Integrations**
2. Trouvez **Slack** dans la liste
3. Cliquez sur **Connecter**
4. Selectionnez votre workspace Slack
5. Choisissez le canal ou envoyer les notifications (ex: #ventes)
6. Cliquez sur **Autoriser**

**Choisir quelles notifications envoyer :**

Apres la connexion, configurez les notifications :
- Nouveau lead assigne : Oui / Non
- Deal gagne : Oui / Non
- Deal perdu : Oui / Non
- Mention dans un commentaire : Oui / Non

---

## Cles API

### C'est quoi une cle API ?

Une cle API, c'est comme un **mot de passe special** qui permet a d'autres programmes de communiquer avec ProspectHub.

**A quoi ca sert ?**
- Connecter des outils qui n'ont pas d'integration directe
- Creer vos propres automatisations
- Faire developper des integrations sur mesure

**Qui en a besoin ?**
- Les developpeurs
- Les personnes qui utilisent des outils comme Zapier, Make, n8n...

---

### Creer une cle API

**Etapes :**

1. Allez dans **Parametres** > **Integrations** > **API**
2. Cliquez sur **Nouvelle cle API**
3. Donnez un nom a la cle (ex: "Integration Zapier" ou "Site web")
4. Selectionnez les permissions (ce que cette cle peut faire)
5. Cliquez sur **Creer**
6. **IMPORTANT** : Copiez la cle immediatement ! Elle ne sera plus affichee apres.

---

### Permissions des cles API

Quand vous creez une cle, vous choisissez ce qu'elle peut faire :

| Permission | Ce que ca permet |
|------------|------------------|
| **leads:read** | Voir les leads |
| **leads:write** | Creer et modifier les leads |
| **deals:read** | Voir les deals |
| **deals:write** | Creer et modifier les deals |
| **companies:read** | Voir les entreprises |
| **companies:write** | Creer et modifier les entreprises |

**Conseil de securite :** Ne donnez que les permissions necessaires. Si un outil a juste besoin de lire les leads, ne lui donnez pas la permission d'ecrire.

---

### Supprimer une cle API

Si vous n'avez plus besoin d'une cle, ou si vous pensez qu'elle a ete compromise :

1. Allez dans **Parametres** > **Integrations** > **API**
2. Trouvez la cle dans la liste
3. Cliquez sur **Supprimer**
4. Confirmez

**Attention :** Les outils qui utilisaient cette cle arreteront de fonctionner immediatement.

---

## Signature electronique (OpenSign)

### C'est quoi ?

OpenSign permet de faire signer des documents (devis, contrats) electroniquement, directement depuis ProspectHub.

### Comment ca marche ?

1. Vous creez un devis dans ProspectHub
2. Vous cliquez sur "Envoyer pour signature"
3. Le client recoit un email avec un lien
4. Il clique et signe sur son ecran (avec sa souris ou son doigt)
5. Vous recevez le document signe

### Configurer OpenSign

**Etapes :**

1. Creez un compte sur [OpenSign](https://opensign.com)
2. Dans OpenSign, allez dans Parametres > API
3. Copiez votre cle API
4. Dans ProspectHub, allez dans **Parametres** > **Integrations** > **OpenSign**
5. Collez votre cle API
6. Cliquez sur **Enregistrer**

---

## Zapier / Make / n8n

### C'est quoi ces outils ?

Ce sont des outils d'**automatisation** qui permettent de connecter ProspectHub a des milliers d'autres applications.

**Exemple d'automatisation :**
- Quand quelqu'un remplit un formulaire sur votre site web
- Zapier cree automatiquement un lead dans ProspectHub
- Et envoie une notification dans Slack

### Comment les utiliser ?

1. Creez une cle API dans ProspectHub (voir section ci-dessus)
2. Dans Zapier/Make/n8n, recherchez "ProspectHub" ou "Webhook"
3. Collez votre cle API
4. Configurez vos automatisations

**Besoin d'aide ?** Consultez notre guide sur les automatisations.

---

## Depannage

### "Erreur de connexion" sur une integration

**Causes possibles :**
1. Votre mot de passe a change
2. Vous avez revoque l'acces
3. L'autre service a un probleme

**Solution :**
1. Cliquez sur l'integration
2. Cliquez sur **Deconnecter**
3. Cliquez sur **Connecter** a nouveau
4. Refaites le processus d'autorisation

---

### Les emails ne se synchronisent pas

**Verifiez :**
1. L'integration email est-elle "Connecte" (vert) ?
2. Avez-vous autorise l'acces aux emails ?
3. L'email du contact est-il correct ?

**Solution :**
1. Allez dans l'integration email
2. Cliquez sur **Synchroniser maintenant**
3. Attendez quelques minutes

---

### Les notifications Slack n'arrivent pas

**Verifiez :**
1. L'integration Slack est-elle connectee ?
2. Le canal choisi existe-t-il toujours ?
3. ProspectHub est-il autorise dans le canal ?

**Solution :**
1. Dans Slack, invitez l'app ProspectHub dans le canal : `/invite @ProspectHub`

---

## Questions frequentes

**Q: Mes donnees sont-elles en securite avec les integrations ?**
Oui. Les integrations utilisent des protocoles securises (OAuth 2.0). Vos mots de passe ne sont jamais stockes dans ProspectHub.

**Q: Puis-je connecter plusieurs comptes email ?**
Oui, chaque utilisateur peut connecter son propre email.

**Q: Une integration coute-t-elle de l'argent en plus ?**
La plupart sont incluses dans votre plan. Certaines integrations premium (comme la signature electronique) peuvent avoir des couts supplementaires.

**Q: Comment je deconnecte une integration ?**
Allez dans Parametres > Integrations, cliquez sur l'integration, puis sur "Deconnecter".

**Q: L'integration que je veux n'existe pas, comment faire ?**
Utilisez Zapier, Make ou n8n, ou contactez-nous pour demander une nouvelle integration.
