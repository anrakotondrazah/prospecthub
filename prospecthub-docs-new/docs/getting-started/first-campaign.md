---
sidebar_position: 5
---

# Creer votre premiere campagne email

## Objectif

A la fin de cette page, vous aurez cree et envoye votre premiere campagne d'emailing pour contacter plusieurs prospects en meme temps.

## Prerequis

- Avoir au moins **10 leads** dans votre base ([Creer un lead](/getting-started/first-lead))
- Avoir configure votre email d'envoi (voir etape 1 ci-dessous)
- Etre connecte a l'application

## Temps estime

15 minutes

---

## Qu'est-ce qu'une campagne email?

Une campagne email, c'est envoyer le meme message a plusieurs personnes en meme temps, mais en personnalisant automatiquement chaque email avec le prenom, le nom de l'entreprise, etc.

**Exemple:**
- Vous ecrivez: "Bonjour prenom, j'ai vu que entreprise..."
- Marie recoit: "Bonjour Marie, j'ai vu que Acme Corp..."
- Pierre recoit: "Bonjour Pierre, j'ai vu que Beta SA..."

---

## Guide pas-a-pas

### Etape 1: Verifier que votre email d'envoi est configure

Avant d'envoyer des emails, vous devez connecter votre boite email:

1. Cliquez sur **Parametres** (icone engrenage en bas a gauche)
2. Cliquez sur **Integrations**
3. Cliquez sur **Email**
4. Si vous voyez "Gmail connecte" ou "Outlook connecte", c'est bon!
5. Sinon, cliquez sur **Connecter Gmail** ou **Connecter Outlook** et suivez les instructions

### Etape 2: Acceder aux campagnes

1. Dans le menu a gauche, cliquez sur **Campaigns**
2. La liste des campagnes s'affiche (vide au debut)

### Etape 3: Creer une nouvelle campagne

1. Cliquez sur le bouton **+ Nouvelle campagne** en haut a droite
2. Un formulaire s'ouvre

### Etape 4: Configurer les informations de base

Remplissez ces champs:

| Champ | Ce qu'il faut ecrire | Exemple |
|-------|---------------------|---------|
| **Nom de la campagne** | Un nom pour vous y retrouver (vos contacts ne le voient pas) | Relance clients janvier |
| **Type** | Choisissez "Email unique" pour commencer | Email unique |

Cliquez sur **Continuer**.

### Etape 5: Choisir qui va recevoir l'email

Maintenant, selectionnez vos destinataires:

**Option A: Choisir tous les leads**
1. Cliquez sur **Tous les leads**
2. Tous vos contacts recevront l'email

**Option B: Filtrer les destinataires (recommande)**
1. Cliquez sur **Filtrer**
2. Choisissez des criteres:
   - **Statut** = Qualifie (pour envoyer aux prospects qualifies)
   - **Source** = Site web (pour envoyer aux gens venus de votre site)
   - **Score** > 50 (pour envoyer aux meilleurs prospects)

3. Verifiez le nombre de destinataires en bas: "X contacts selectionnes"

**Conseil:** Commencez petit (50-100 contacts) pour tester votre email avant d'envoyer a tout le monde.

Cliquez sur **Continuer**.

### Etape 6: Rediger votre email

C'est le moment d'ecrire votre message:

**L'objet de l'email (ce que le destinataire voit en premier):**
1. Dans le champ **Objet**, ecrivez un titre accrocheur
2. Maximum 50 caracteres pour qu'il s'affiche completement
3. Exemple: "Une question pour vous, prenom"

**Le corps de l'email:**
1. Dans l'editeur, ecrivez votre message
2. Vous pouvez utiliser les **variables** pour personnaliser:

| Variable | Sera remplace par | Exemple |
|----------|------------------|---------|
| prenom | Le prenom du contact | Marie |
| nom | Le nom de famille | Dupont |
| entreprise | Son entreprise | Acme Corp |
| poste | Son poste | Directrice Marketing |

**Exemple d'email:**

```
Bonjour prenom,

Je me permets de vous contacter car j'ai vu que entreprise 
travaille dans le secteur du digital.

Auriez-vous 15 minutes cette semaine pour echanger?

Bien cordialement,
Votre nom
```

**Pour inserer une variable:**
1. Placez votre curseur la ou vous voulez la variable
2. Tapez le nom de la variable
3. Elle sera automatiquement remplacee a l'envoi

Cliquez sur **Continuer**.

### Etape 7: Choisir quand envoyer

Deux options:

**Option A: Envoyer maintenant**
1. Selectionnez **Envoyer maintenant**
2. L'email part immediatement apres validation

**Option B: Planifier pour plus tard (recommande)**
1. Selectionnez **Planifier**
2. Choisissez une date et une heure
3. **Conseil:** Mardi a Jeudi, entre 9h-11h ou 14h-16h = meilleur moment pour le B2B

### Etape 8: Envoyer un email de test

**Tres important:** Toujours tester avant d'envoyer!

1. Cliquez sur **Envoyer un test**
2. Entrez votre propre adresse email
3. Cliquez sur **Envoyer**
4. Allez verifier dans votre boite email
5. Verifiez que:
   - L'objet est correct
   - Le texte est bien formate
   - Les variables sont remplacees (prenom, entreprise...)
   - Les liens fonctionnent

### Etape 9: Lancer la campagne

Quand tout est bon:

1. Cliquez sur le bouton **Lancer la campagne**
2. Une confirmation apparait: "Etes-vous sur de vouloir envoyer a X contacts?"
3. Cliquez sur **Confirmer**
4. Un message vert apparait: "Campagne lancee avec succes!"

---

## Comment savoir si ca a marche?

Vous devez voir:

- La campagne dans la liste avec le statut **"En cours"** puis **"Terminee"**
- Les statistiques qui s'affichent apres quelques heures:

| Metrique | Bon resultat | Tres bon resultat |
|----------|-------------|-------------------|
| **Taux d'ouverture** | Plus de 20% | Plus de 35% |
| **Taux de clic** | Plus de 2% | Plus de 5% |
| **Taux de reponse** | Plus de 1% | Plus de 3% |

---

## Problemes courants

| Probleme | Solution |
|----------|----------|
| Je ne peux pas creer de campagne | Verifiez que vous avez connecte votre email dans Parametres > Integrations > Email |
| "Aucun destinataire selectionne" | Verifiez vos filtres - ils sont peut-etre trop restrictifs. Essayez "Tous les leads" |
| L'email de test n'arrive pas | 1. Verifiez vos spams. 2. Attendez 5 minutes. 3. Verifiez que votre email est bien connecte |
| Les variables ne sont pas remplacees dans le test | C'est normal pour le test - elles seront remplacees pour les vrais envois |
| Beaucoup de mes emails sont marques spam | Verifiez que vous avez configure SPF/DKIM pour votre domaine (demandez a votre informaticien) |
| Le bouton Lancer est grise | Verifiez que vous avez complete toutes les etapes: destinataires, contenu, et planification |

---

## Prochaine etape

Felicitations! Vous avez envoye votre premiere campagne.

Continuez avec: [Configurer votre equipe](/getting-started/team-setup) pour inviter vos collegues a utiliser ProspectHub.
