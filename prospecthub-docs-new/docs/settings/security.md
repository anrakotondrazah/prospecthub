---
sidebar_position: 6
---

# Securite

## C'est quoi ?

La section Securite, c'est l'endroit ou vous configurez **tout ce qui protege vos donnees** :
- Les regles de mot de passe
- Qui peut se connecter et comment
- Les logs de ce que les gens font
- La conformite RGPD

**Pensez-y comme le systeme d'alarme et les cameras de surveillance de votre ProspectHub.**

---

## Comment y acceder ?

1. Cliquez sur l'icone d'engrenage (roue dentee) en bas a gauche
2. Cliquez sur **Securite**

**Qui peut y acceder ?** Seulement les Administrateurs et le Proprietaire.

---

## Regles de mot de passe

### C'est quoi ?

Ce sont les regles que les mots de passe de tous les utilisateurs doivent respecter.

### Les regles par defaut

Quand quelqu'un cree un mot de passe, il doit avoir :
- **Au moins 12 caracteres** (c'est long mais c'est plus sur)
- **Au moins une majuscule** (A, B, C...)
- **Au moins une minuscule** (a, b, c...)
- **Au moins un chiffre** (0, 1, 2...)
- **Au moins un caractere special** (!, @, #, $, %, &...)

**Bon exemple :** `MonChien2024!Paris` (18 caracteres, majuscules, minuscules, chiffres, caractere special)

**Mauvais exemple :** `password123` (pas de majuscule, pas de caractere special, trop commun)

---

### Modifier les regles

1. Allez dans **Parametres** > **Securite** > **Mot de passe**
2. Vous pouvez changer :
   - Longueur minimum (8 a 32 caracteres)
   - Exiger des majuscules : Oui/Non
   - Exiger des chiffres : Oui/Non
   - Exiger des caracteres speciaux : Oui/Non
3. Cliquez sur **Enregistrer**

**Conseil :** Ne rendez pas les regles trop strictes sinon les gens vont noter leur mot de passe sur un post-it, ce qui est pire !

---

### Expiration des mots de passe

**C'est quoi ?** Forcer les utilisateurs a changer leur mot de passe regulierement.

**Options :**
- Jamais (le mot de passe n'expire pas)
- Tous les 30 jours
- Tous les 60 jours
- Tous les 90 jours

**Comment configurer :**

1. Allez dans **Parametres** > **Securite** > **Mot de passe**
2. Trouvez **Expiration**
3. Selectionnez la frequence
4. Cliquez sur **Enregistrer**

**Que se passe-t-il a l'expiration ?**
- L'utilisateur se connecte normalement
- Un message lui dit "Votre mot de passe a expire"
- Il doit en creer un nouveau pour continuer

---

### Historique des mots de passe

**C'est quoi ?** Empecher les gens de reutiliser leurs anciens mots de passe.

**Exemple :** Si vous configurez "5 derniers mots de passe", l'utilisateur ne peut pas utiliser un mot de passe qu'il a utilise dans les 5 dernieres fois.

**Comment configurer :**

1. Allez dans **Parametres** > **Securite** > **Mot de passe**
2. Trouvez **Historique**
3. Selectionnez le nombre (1 a 24)
4. Cliquez sur **Enregistrer**

---

### Verrouillage apres echecs

**C'est quoi ?** Bloquer un compte apres trop de tentatives de connexion echouees (protection contre les pirates).

**Comment ca marche :**
- Quelqu'un essaie de se connecter avec le mauvais mot de passe
- Apres X tentatives, le compte est bloque
- Il reste bloque pendant Y minutes (ou jusqu'a deblocage manuel)

**Comment configurer :**

1. Allez dans **Parametres** > **Securite** > **Mot de passe**
2. Trouvez **Verrouillage**
3. Configurez :
   - Nombre de tentatives avant blocage (3 a 10)
   - Duree du blocage (15 min, 1 heure, ou Manuel)
4. Cliquez sur **Enregistrer**

**Debloquer un compte manuellement :**

1. Allez dans **Parametres** > **Utilisateurs** > **Membres**
2. Trouvez l'utilisateur bloque (il a une icone de cadenas)
3. Cliquez sur son nom
4. Cliquez sur **Debloquer le compte**

---

## Authentification a deux facteurs (2FA)

### C'est quoi la 2FA ?

La 2FA (ou authentification a deux facteurs), c'est une **double verification** quand on se connecte :

1. **Premiere verification :** Votre mot de passe (ce que vous savez)
2. **Deuxieme verification :** Un code sur votre telephone (ce que vous avez)

**Pourquoi c'est plus sur ?**
Meme si quelqu'un vole votre mot de passe, il ne peut pas se connecter sans avoir aussi votre telephone.

---

### Comment activer la 2FA pour votre compte

1. Allez dans **Parametres** > **Compte** > **Securite**
2. Trouvez **Authentification a deux facteurs**
3. Cliquez sur **Activer**
4. Choisissez la methode :
   - **Application** (recommande) : Google Authenticator, Authy, Microsoft Authenticator
   - **SMS** : Code envoye par texto
5. Suivez les instructions a l'ecran

**Pour l'application (methode recommandee) :**

1. Installez Google Authenticator sur votre telephone (gratuit)
2. Dans ProspectHub, un QR code s'affiche
3. Ouvrez Google Authenticator et scannez le QR code
4. Un code a 6 chiffres apparait dans l'app
5. Tapez ce code dans ProspectHub pour confirmer
6. **Tres important :** Sauvegardez les codes de secours qu'on vous donne !

---

### Forcer la 2FA pour tout le monde

**En tant qu'admin, vous pouvez obliger tous les utilisateurs a activer la 2FA.**

1. Allez dans **Parametres** > **Securite** > **Authentification**
2. Activez **Exiger la 2FA pour tous les utilisateurs**
3. Cliquez sur **Enregistrer**

**Que se passe-t-il ?**
- Tous les utilisateurs recevront une notification
- Ils devront configurer la 2FA sous 7 jours
- Apres 7 jours, ils ne pourront plus se connecter sans 2FA

---

### J'ai perdu mon telephone, comment je fais ?

**Si vous avez vos codes de secours :**
1. Sur l'ecran de connexion, entrez votre email et mot de passe
2. Quand on vous demande le code 2FA, cliquez sur **Utiliser un code de secours**
3. Entrez un de vos codes de secours
4. Allez immediatement desactiver et reactiver la 2FA avec votre nouveau telephone

**Si vous n'avez PAS vos codes de secours :**
1. Contactez votre administrateur
2. Il peut temporairement desactiver la 2FA pour votre compte
3. Vous pourrez alors vous connecter et reconfigurer

---

## Restrictions par adresse IP

### C'est quoi ?

Les restrictions IP permettent de **limiter l'acces a ProspectHub** uniquement depuis certains endroits (bureaux, VPN d'entreprise).

**Exemple :** Vous pouvez configurer pour que les gens ne puissent se connecter QUE depuis le bureau (pas depuis chez eux ou un cafe).

---

### Configurer les restrictions IP

1. Allez dans **Parametres** > **Securite** > **Restrictions IP**
2. Activez **Restreindre l'acces par IP**
3. Ajoutez les adresses IP autorisees :
   - Cliquez sur **Ajouter une IP**
   - Tapez l'adresse IP (ex: 192.168.1.100)
   - Donnez-lui un nom (ex: "Bureau Paris")
4. Cliquez sur **Enregistrer**

**Comment trouver votre adresse IP ?**
Allez sur https://whatismyip.com depuis l'ordinateur du bureau.

---

### Formats d'adresse IP acceptes

| Format | Exemple | Ce que ca fait |
|--------|---------|----------------|
| **IP unique** | 192.168.1.100 | Autorise cette seule IP |
| **Plage CIDR** | 192.168.1.0/24 | Autorise toutes les IP de 192.168.1.0 a 192.168.1.255 |
| **Intervalle** | 192.168.1.1-192.168.1.50 | Autorise les IP de 1 a 50 |

---

### Attention aux blocages !

**Ajoutez TOUJOURS une IP de secours** (votre adresse IP personnelle, ou une IP VPN) pour eviter de vous bloquer vous-meme.

**Si vous etes bloque :**
1. Appelez quelqu'un qui a acces pour qu'il ajoute votre IP
2. Ou contactez le support ProspectHub

---

## Logs d'audit

### C'est quoi ?

Les logs d'audit, c'est **l'historique de tout ce qui se passe** dans ProspectHub.

**Exemples d'evenements enregistres :**
- Jean s'est connecte a 9h15
- Marie a cree un lead "Acme Corp"
- Paul a exporte la liste des leads
- L'admin a modifie les parametres de securite

---

### Voir les logs

1. Allez dans **Parametres** > **Securite** > **Logs d'audit**
2. Vous voyez la liste des evenements recents
3. Pour chaque evenement, vous voyez :
   - Date et heure
   - Qui l'a fait
   - Quoi (type d'action)
   - Depuis ou (adresse IP)

---

### Filtrer les logs

Utilisez les filtres pour trouver ce que vous cherchez :

| Filtre | Ce qu'il fait |
|--------|---------------|
| **Periode** | Evenements entre deux dates |
| **Utilisateur** | Evenements d'une personne specifique |
| **Type d'action** | Connexions, modifications, exports... |
| **IP** | Evenements depuis une IP specifique |

---

### Exporter les logs

Pour vos audits ou votre conformite :

1. Configurez vos filtres
2. Cliquez sur **Exporter**
3. Choisissez le format :
   - **CSV** : Pour Excel ou Google Sheets
   - **JSON** : Pour les developpeurs
4. Le fichier se telecharge

---

### Combien de temps sont gardes les logs ?

| Plan | Duree |
|------|-------|
| **Starter** | 30 jours |
| **Pro** | 90 jours |
| **Enterprise** | 365 jours ou plus |

Apres cette periode, les logs sont supprimes automatiquement.

---

## Conformite RGPD

### C'est quoi le RGPD ?

Le RGPD (Reglement General sur la Protection des Donnees), c'est une loi europeenne qui protege les donnees personnelles des gens.

**En resume :**
- Les gens ont le droit de savoir quelles donnees vous avez sur eux
- Ils peuvent demander a les recuperer
- Ils peuvent demander a les supprimer
- Vous devez proteger ces donnees

---

### Comment ProspectHub vous aide ?

| Ce que dit le RGPD | Comment ProspectHub aide |
|--------------------|--------------------------|
| **Droit d'acces** | Exportez toutes les donnees d'un contact en 1 clic |
| **Droit a l'oubli** | Supprimez completement un contact |
| **Droit de portabilite** | Exportez les donnees en format standard (JSON/CSV) |
| **Securite** | Chiffrement, audit, restrictions |

---

### Quelqu'un vous demande ses donnees ?

**Comment exporter ses donnees :**

1. Allez dans la fiche du contact
2. Cliquez sur les 3 petits points (...)
3. Cliquez sur **Exporter les donnees RGPD**
4. Un fichier JSON/CSV avec toutes ses donnees se telecharge
5. Envoyez-le a la personne

---

### Quelqu'un veut etre supprime ?

**Comment supprimer completement :**

1. Allez dans la fiche du contact
2. Cliquez sur les 3 petits points (...)
3. Cliquez sur **Supprimer (RGPD)**
4. Confirmez en tapant "SUPPRIMER"
5. Le contact et toutes ses donnees sont supprimes

**Ce qui est supprime :**
- Fiche contact
- Emails echanges
- Notes
- Historique d'activite
- Tout !

---

### Le DPA (Data Processing Agreement)

**C'est quoi ?** Un document legal qui dit comment ProspectHub protege vos donnees.

**Comment l'obtenir :**

1. Allez dans **Parametres** > **Securite** > **RGPD**
2. Cliquez sur **Telecharger le DPA**
3. Le PDF se telecharge
4. Gardez-le avec vos documents de conformite

---

## Chiffrement des donnees

### Comment vos donnees sont protegees

**En transit (quand les donnees voyagent) :**
- Protocole TLS 1.3 (le plus recent)
- HTTPS obligatoire
- Comme une lettre dans une enveloppe scellee

**Au repos (quand les donnees sont stockees) :**
- Chiffrement AES-256 (niveau bancaire)
- Meme si quelqu'un vole le serveur, il ne peut pas lire les donnees

**Donnees extra-sensibles :**
- Mots de passe : Jamais stockes en clair, uniquement le "hash"
- Cles API : Chiffrees
- Donnees de paiement : Gerees par Stripe, ne passent jamais par nos serveurs

---

## Signaler un probleme de securite

### Si vous trouvez une faille

1. **Ne l'exploitez pas** et ne la partagez pas publiquement
2. Envoyez un email a security@prospecthub.io avec :
   - Description du probleme
   - Comment le reproduire
   - Impact potentiel
3. Nous repondons sous 48h
4. Nous corrigeons en priorite
5. Nous vous credirons dans notre Hall of Fame (si vous le souhaitez)

---

### Si vous pensez que votre compte est compromis

**Actions immediates :**

1. Changez votre mot de passe MAINTENANT
2. Deconnectez toutes les sessions (Parametres > Compte > Sessions > Deconnecter toutes)
3. Verifiez les logs d'audit pour voir ce qui s'est passe
4. Activez la 2FA si ce n'est pas deja fait
5. Prevenez votre admin
6. Contactez le support si necessaire

---

## Questions frequentes

**Q: Les employes de ProspectHub peuvent-ils voir mes donnees ?**
Seulement le support technique, et seulement pour vous aider si vous le demandez. Tout acces est logue.

**Q: Ou sont stockees mes donnees ?**
En Europe (France et Allemagne) sur des serveurs AWS et Supabase.

**Q: Mes donnees sont-elles sauvegardees ?**
Oui, automatiquement tous les jours. Les sauvegardes sont chiffrees et conservees 30 jours.

**Q: Comment je sais si quelqu'un a pirate mon compte ?**
Verifiez les sessions actives et les logs d'audit. Si vous voyez des connexions depuis des lieux inconnus, changez votre mot de passe.

**Q: Le RGPD s'applique-t-il a moi ?**
Si vous avez des contacts europeens ou si votre entreprise est en Europe, oui.

**Q: J'ai oublie de noter mes codes de secours 2FA, comment les retrouver ?**
Vous ne pouvez pas les retrouver. Desactivez et reactivez la 2FA pour en obtenir de nouveaux.
