---
sidebar_position: 5
---

# Facturation

## C'est quoi ?

La section Facturation, c'est l'endroit ou vous gerez **tout ce qui concerne l'argent** :
- Votre abonnement (quel plan vous avez)
- Vos moyens de paiement (cartes bancaires)
- Vos factures

**Qui peut y acceder ?** Seulement les Administrateurs et le Proprietaire.

---

## Comment y acceder ?

1. Cliquez sur l'icone d'engrenage (roue dentee) en bas a gauche
2. Cliquez sur **Facturation**

---

## Comprendre les plans

### Les differents plans disponibles

ProspectHub propose plusieurs plans. Voici ce qu'ils incluent :

| Ce qui est inclus | Starter | Pro | Enterprise |
|-------------------|---------|-----|------------|
| **Prix** | 29 EUR/mois | 79 EUR/mois | Sur devis |
| **Utilisateurs** | 2 personnes max | 10 personnes max | Illimite |
| **Leads** | 1 000 contacts | 10 000 contacts | Illimite |
| **Emails par mois** | 500 emails | 5 000 emails | Illimite |
| **Stockage fichiers** | 1 Go | 10 Go | 100 Go |
| **Automatisations** | 5 workflows | 50 workflows | Illimite |
| **Integrations** | 2 outils | Tous les outils | Tous + API illimitee |
| **Support** | Par email | Prioritaire | Dedie avec un conseiller |

---

### Payer a l'annee = economiser

| Plan | Mensuel | Annuel | Economie |
|------|---------|--------|----------|
| **Starter** | 29 EUR x 12 = 348 EUR | 290 EUR/an | 58 EUR economises |
| **Pro** | 79 EUR x 12 = 948 EUR | 790 EUR/an | 158 EUR economises |

**Conseil :** Si vous savez que vous allez utiliser ProspectHub plus d'un an, prenez l'abonnement annuel. Ca fait 2 mois gratuits !

---

## Voir votre plan actuel

### Ou trouver cette information ?

1. Allez dans **Parametres** > **Facturation**
2. En haut, vous voyez votre plan actuel :
   - Nom du plan (Starter, Pro, Enterprise)
   - Date de renouvellement
   - Nombre d'utilisateurs utilises sur le total
   - Usage actuel (leads, emails, stockage)

### Exemple d'affichage

```
Plan actuel : Pro
Renouvellement : 15 janvier 2027
Utilisateurs : 7 / 10
Leads : 3 245 / 10 000
Stockage : 2.3 Go / 10 Go
```

---

## Changer de plan

### Passer a un plan superieur (upgrade)

**Quand le faire ?**
- Vous atteignez vos limites (trop de leads, trop d'utilisateurs)
- Vous avez besoin de fonctionnalites avancees

**Comment faire :**

1. Allez dans **Parametres** > **Facturation**
2. Cliquez sur **Changer de plan**
3. Selectionnez le nouveau plan souhaite
4. Verifiez le prix calcule au prorata
5. Cliquez sur **Confirmer la mise a niveau**
6. Votre carte est debitee immediatement
7. Les nouvelles fonctionnalites sont disponibles tout de suite !

**Comment est calcule le prix ?**

Si vous passez de Starter (29 EUR) a Pro (79 EUR) au milieu du mois :
- Vous payez la difference pour les jours restants du mois
- Exemple : Le 15 du mois, il reste 15 jours. Vous payez (79-29) / 30 x 15 = 25 EUR

---

### Passer a un plan inferieur (downgrade)

**Attention :** Verifiez d'abord que vous respectez les limites du nouveau plan !

**Comment faire :**

1. Allez dans **Parametres** > **Facturation**
2. Cliquez sur **Changer de plan**
3. Selectionnez le plan inferieur
4. Le systeme verifie si vous respectez les limites
5. Si OK, cliquez sur **Confirmer**
6. Le changement s'applique a la **prochaine date de renouvellement** (pas immediatement)

**Ce qu'il faut verifier avant :**
- Nombre d'utilisateurs actifs < limite du nouveau plan
- Nombre de leads < limite du nouveau plan
- Stockage utilise < limite du nouveau plan

**Que se passe-t-il si vous depassez les limites ?**
- Vous ne pouvez pas changer de plan
- Vous devez d'abord supprimer des utilisateurs, leads ou fichiers

---

## Moyens de paiement

### Cartes acceptees

ProspectHub accepte ces cartes :
- Visa
- Mastercard
- American Express
- Carte Bleue

**Pas de cheques, pas de virements** (sauf plan Enterprise sur devis).

---

### Ajouter une carte bancaire

**Comment faire :**

1. Allez dans **Parametres** > **Facturation** > **Moyens de paiement**
2. Cliquez sur **Ajouter une carte**
3. Remplissez les informations :
   - Numero de la carte (16 chiffres)
   - Date d'expiration (MM/AA)
   - Code CVC (3 chiffres au dos)
   - Nom sur la carte
4. Cliquez sur **Ajouter**
5. Une petite verification peut etre faite (1 EUR debite puis rembourse)

**Securite :** Vos informations de carte sont securisees par Stripe. ProspectHub ne stocke jamais vos numeros de carte.

---

### Choisir la carte par defaut

Si vous avez plusieurs cartes, choisissez celle qui sera utilisee automatiquement :

1. Allez dans **Parametres** > **Facturation** > **Moyens de paiement**
2. Trouvez la carte souhaitee
3. Cliquez sur **Definir par defaut**
4. Cette carte sera utilisee pour les prochains paiements

---

### Supprimer une carte

**Vous pouvez supprimer une carte si :**
- Ce n'est PAS la seule carte enregistree
- Ce n'est PAS la carte par defaut

**Comment faire :**

1. Allez dans **Parametres** > **Facturation** > **Moyens de paiement**
2. Trouvez la carte a supprimer
3. Cliquez sur les 3 petits points (...)
4. Cliquez sur **Supprimer**
5. Confirmez

---

### Ma carte a expire, que faire ?

1. Ajoutez votre nouvelle carte (voir ci-dessus)
2. Definissez-la par defaut
3. Supprimez l'ancienne carte

**Si vous n'avez pas mis a jour votre carte avant le renouvellement :**
- Le paiement echoue
- Vous recevez un email
- Vous avez 7 jours pour mettre a jour
- Apres 7 jours, votre compte peut etre suspendu

---

## Factures

### Voir vos factures

1. Allez dans **Parametres** > **Facturation** > **Factures**
2. Vous voyez la liste de toutes vos factures
3. Chaque facture montre :
   - Numero de facture
   - Date
   - Montant
   - Statut (Payee, En attente, Echouee)

---

### Telecharger une facture

**Pour une seule facture :**

1. Trouvez la facture dans la liste
2. Cliquez sur l'icone de telechargement (fleche vers le bas)
3. Le PDF se telecharge sur votre ordinateur

**Pour plusieurs factures :**

1. Cochez les factures souhaitees
2. Cliquez sur **Telecharger la selection**
3. Un fichier ZIP contenant tous les PDF se telecharge

---

### Envoyer les factures automatiquement au comptable

**Configuration :**

1. Allez dans **Parametres** > **Facturation** > **Parametres**
2. Trouvez **Email de facturation**
3. Ajoutez l'email de votre comptable
4. Cochez **Envoyer automatiquement les factures**
5. Cliquez sur **Enregistrer**

A chaque nouvelle facture, le comptable la recoit automatiquement par email.

---

### Modifier les informations sur les factures

Les factures affichent les informations de votre entreprise. Pour les modifier :

1. Allez dans **Parametres** > **Facturation** > **Informations de facturation**
2. Modifiez les champs :
   - Raison sociale
   - Adresse
   - Numero de TVA intracommunautaire
3. Cliquez sur **Enregistrer**

**Attention :** Les modifications s'appliquent aux futures factures. Les factures deja emises ne peuvent pas etre modifiees.

---

## Add-ons (options supplementaires)

### C'est quoi un add-on ?

Un add-on, c'est une option payante en plus de votre plan.

**Exemples :**
- Vous avez le plan Pro (10 utilisateurs) mais vous etes 12 ? Ajoutez des utilisateurs supplementaires.
- Vous envoyez beaucoup d'emails ? Ajoutez des emails supplementaires.

---

### Add-ons disponibles

| Add-on | Ce que ca fait | Prix |
|--------|----------------|------|
| **+1 utilisateur** | Ajouter un membre a l'equipe | 15 EUR/mois |
| **+10 Go stockage** | Plus d'espace pour vos fichiers | 10 EUR/mois |
| **+5 000 emails** | Plus d'emails a envoyer | 25 EUR/mois |
| **IP dediee** | Votre propre adresse IP pour les emails | 50 EUR/mois |
| **Support premium** | Reponse garantie en 4h | 100 EUR/mois |
| **Formation 1h** | Session avec un expert | 150 EUR (une fois) |

---

### Acheter un add-on

1. Allez dans **Parametres** > **Facturation** > **Add-ons**
2. Trouvez l'add-on souhaite
3. Cliquez sur **Ajouter**
4. Choisissez la quantite (ex: +2 utilisateurs)
5. Verifiez le prix
6. Cliquez sur **Confirmer**
7. L'add-on est actif immediatement

---

### Annuler un add-on

1. Allez dans **Parametres** > **Facturation** > **Add-ons**
2. Trouvez l'add-on actif
3. Cliquez sur **Annuler**
4. L'add-on reste actif jusqu'a la fin du mois en cours
5. Pas de remboursement au prorata

---

## Codes promo et reductions

### Utiliser un code promo

1. Allez dans **Parametres** > **Facturation**
2. Cherchez **Code promotionnel** ou **Coupon**
3. Tapez votre code
4. Cliquez sur **Appliquer**
5. La reduction s'affiche

**Types de reductions :**
- **Pourcentage** : Ex: -20% pendant 3 mois
- **Montant fixe** : Ex: -50 EUR sur la premiere facture
- **Essai prolonge** : Ex: +14 jours d'essai gratuit

---

## Annuler mon abonnement

### Comment annuler

1. Allez dans **Parametres** > **Facturation**
2. En bas de la page, cliquez sur **Annuler l'abonnement**
3. On vous demande pourquoi vous partez (optionnel)
4. Cliquez sur **Confirmer l'annulation**

### Ce qui se passe apres l'annulation

- Vous gardez l'acces jusqu'a la fin de la periode payee
- Apres, vous passez en mode "lecture seule" (vous voyez mais ne modifiez plus)
- Vos donnees sont conservees 30 jours
- Vous pouvez vous reabonner a tout moment

### Peut-on se faire rembourser ?

- **Abonnement mensuel** : Non, pas de remboursement
- **Abonnement annuel** : Contactez le support pour discuter

---

## Questions frequentes

**Q: Ma carte a ete debitee mais je n'ai pas d'acces ?**
Contactez immediatement le support avec votre releve bancaire. C'est probablement un probleme technique.

**Q: Puis-je payer par virement ?**
Seulement pour le plan Enterprise. Contactez-nous pour un devis.

**Q: La TVA est-elle incluse dans les prix ?**
Les prix affiches sont HT. La TVA est ajoutee selon votre pays.

**Q: Comment avoir une facture avec mon numero de TVA ?**
Ajoutez votre numero de TVA dans les informations de facturation AVANT le paiement.

**Q: Je veux upgrader mais j'ai un code promo, comment faire ?**
Appliquez d'abord le code promo, puis faites l'upgrade. Ou contactez le support.

**Q: Comment savoir quand je serai facture ?**
Regardez la "Date de renouvellement" dans votre plan actuel.

**Q: Je depasse mes limites, que se passe-t-il ?**
Vous recevez un avertissement. Si vous ne faites rien, certaines fonctionnalites peuvent etre bloquees (ex: plus d'envoi d'email).
