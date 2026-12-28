---
sidebar_position: 13
---

# Modeles

## C'est quoi un modele?

Un modele, c'est un email pre-ecrit que vous pouvez reutiliser a l'infini. Vous ecrivez une fois, vous envoyez 100 fois. Les infos du contact (nom, entreprise) se remplissent automatiquement.

**En termes simples:** Modele = un email tout pret que vous personnalisez en 1 clic.

## A quoi ca sert?

- **Gagner du temps** - Plus besoin de reecrire le meme email
- **Etre coherent** - Meme qualite de message pour tous
- **Eviter les erreurs** - Pas de fautes de frappe repetees
- **Partager** - Toute l'equipe utilise les meilleurs messages
- **Mesurer** - Savoir quels modeles marchent le mieux

## Comment acceder aux modeles?

1. Connectez-vous a ProspectHub
2. Dans le menu a gauche, cliquez sur **Modeles**
3. Vous voyez tous vos modeles

![Modeles](/img/screenshots/app-templates.png)

## Les types de modeles

| Type | Utilisation | Exemple |
|------|-------------|---------|
| **Email** | Emails de prospection, relance, suivi | Premier contact, proposition RDV |
| **SMS** | Messages courts | Confirmation RDV, rappel |
| **Note** | Notes internes sur les contacts | Compte-rendu appel |

## Creer un modele email

### Etape 1: Demarrer
1. Cliquez sur **+ Nouveau modele**
2. Selectionnez **Email**

### Etape 2: Remplir les infos

| Champ | Description | Exemple |
|-------|-------------|---------|
| **Nom** | Pour vous y retrouver (pas visible par le client) | Premier contact PME |
| **Objet** | La ligne d'objet de l'email | [Prenom], une question rapide |
| **Categorie** | Pour organiser | Prospection / Relance / Suivi |
| **Tags** | Pour filtrer | PME, Tech, B2B |

### Etape 3: Rediger le contenu

Utilisez l'editeur visuel:
- **Gras**, *italique*, sousligne
- Listes a puces
- Liens
- Images

### Etape 4: Ajouter des variables

Les variables se remplissent automatiquement avec les infos du contact:

| Variable | Ce qu'elle affiche |
|----------|-------------------|
| `{{prenom}}` | Prenom du contact |
| `{{nom}}` | Nom de famille |
| `{{entreprise}}` | Nom de l'entreprise |
| `{{poste}}` | Poste occupe |
| `{{email}}` | Adresse email |
| `{{telephone}}` | Numero de telephone |
| `{{ville}}` | Ville de l'entreprise |
| `{{secteur}}` | Secteur d'activite |
| `{{proprietaire}}` | Votre nom |

**Comment inserer une variable:**
1. Placez le curseur la ou vous voulez la variable
2. Cliquez sur le bouton `{x}` dans l'editeur
3. Selectionnez la variable
4. Elle apparait comme `{{prenom}}`

### Etape 5: Enregistrer
Cliquez sur **Enregistrer**. Le modele est pret!

## Exemple de modele complet

**Nom:** Premier contact PME Tech

**Objet:** `{{prenom}}`, une question sur `{{entreprise}}`

**Contenu:**
```
Bonjour {{prenom}},

Je me permets de vous contacter car {{entreprise}} semble 
correspondre au type d'entreprises que nous accompagnons.

En tant que {{poste}}, vous etes surement confronte a [probleme].

Nous avons aide des entreprises similaires a [resultat].

Seriez-vous disponible pour un appel de 15 minutes cette semaine?

Bien cordialement,
{{proprietaire}}
```

## Utiliser un modele

### Depuis un email
1. Ouvrez un contact ou un deal
2. Cliquez sur **Envoyer un email**
3. Cliquez sur **Modeles** (icone en haut)
4. Selectionnez votre modele
5. Les variables sont remplacees automatiquement
6. Verifiez et cliquez sur **Envoyer**

### Dans une sequence
1. Creez ou editez une sequence
2. A l'etape "Email", cliquez sur **Depuis un modele**
3. Selectionnez le modele
4. Le contenu est insere

### Dans une campagne
1. Creez une campagne
2. A l'etape "Contenu", cliquez sur **Modeles**
3. Selectionnez et personnalisez

## Gerer vos modeles

### Organiser par categories

Creez des categories pour retrouver facilement:
- **Prospection** : premiers contacts
- **Relance** : suivi sans reponse
- **Qualification** : questions de decouverte
- **Proposition** : envoi de devis/offre
- **Suivi** : apres RDV, apres vente

### Dupliquer un modele
1. Ouvrez le modele
2. Cliquez sur les 3 points (...) > **Dupliquer**
3. Modifiez la copie
4. Enregistrez

### Partager avec l'equipe
1. Ouvrez le modele
2. Cliquez sur **Partager**
3. Selectionnez les membres ou "Toute l'equipe"

## Statistiques des modeles

Pour chaque modele, voyez:

| Statistique | Description |
|-------------|-------------|
| **Utilise X fois** | Combien de fois envoye |
| **Taux d'ouverture** | % qui ont ouvert l'email |
| **Taux de clic** | % qui ont clique un lien |
| **Taux de reponse** | % qui ont repondu |

**Comment voir les stats:**
1. Ouvrez le modele
2. Cliquez sur l'onglet **Statistiques**

## Modeles HTML avances

Pour des emails plus beaux:

### Utiliser l'editeur visuel
1. Passez en mode **Editeur visuel**
2. Ajoutez des blocs: image, bouton, colonnes
3. Stylisez avec les options de mise en forme

### Importer du HTML
1. Cliquez sur **Mode HTML**
2. Collez votre code HTML
3. Verifiez le rendu

**Attention:** Gardez le HTML simple pour l'affichage email.

## Astuces de pro

1. **Testez sur vous** - Envoyez-vous le modele avant de l'utiliser
2. **Objet court** - Maximum 50 caracteres pour l'objet
3. **Personnalisez au-dela des variables** - Ajoutez une ligne specifique au secteur
4. **Un objectif par email** - Ne pas melanger plusieurs demandes
5. **CTA clair** - Une seule action demandee (repondre, cliquer, appeler)

## Erreurs a eviter

- **Trop de variables** - 3-4 max, sinon ca fait robot
- **Email trop long** - Maximum 150 mots pour un premier contact
- **Pas de test** - Toujours verifier le rendu
- **Objet generique** - "Presentation" ne marche pas
- **Pas de suivi des stats** - Utilisez les donnees pour ameliorer

## Questions frequentes

**Q: Puis-je modifier un modele deja utilise?**
Oui, les modifications s'appliquent aux prochains envois, pas aux emails deja envoyes.

**Q: Comment tester le rendu sur mobile?**
Envoyez-vous un email test et regardez-le sur votre telephone.

**Q: Les variables manquantes?**
Si un contact n'a pas de prenom, la variable reste vide. Remplissez les fiches contacts.

**Q: Puis-je voir qui utilise mes modeles?**
Oui, dans Statistiques > "Utilise par" vous voyez les membres de l'equipe.

**Q: Comment creer des modeles pour differentes langues?**
Creez un modele par langue et nommez-les clairement (ex: "Premier contact - FR", "First contact - EN").

## Prochaines etapes

- [Creer des sequences](/features/sequences) - Enchainer plusieurs modeles automatiquement
- [Lancer des campagnes](/features/campaigns) - Envoyer un modele a toute une liste
- [Automatiser](/features/automations) - Envoyer des modeles automatiquement
