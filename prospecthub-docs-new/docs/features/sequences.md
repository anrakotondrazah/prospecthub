---
sidebar_position: 19
---

# Sequences

## C'est quoi une sequence?

Une sequence, c'est une serie d'emails qui s'envoient automatiquement, avec des delais entre chaque. Vous ecrivez 4-5 emails une fois, et ils sont envoyes automatiquement a chaque nouveau prospect.

**En termes simples:** Sequence = une serie d'emails automatiques pour faire du suivi sans effort.

## A quoi ca sert?

- **Automatiser vos relances** - Plus besoin de se souvenir de relancer
- **Ne jamais abandonner un prospect** - Plusieurs emails augmentent vos chances
- **Gagner du temps** - Ecrivez une fois, envoyez a tous
- **Personnaliser quand meme** - Variables de personnalisation
- **Mesurer les resultats** - Savoir quel email marche le mieux

## Comment acceder aux sequences?

1. Connectez-vous a ProspectHub
2. Dans le menu a gauche, cliquez sur **Sequences**
3. Vous voyez la liste de vos sequences

![Sequences](/img/screenshots/app-sequences.png)

## Creer une sequence

### Etape 1: Demarrer
Cliquez sur **+ Nouvelle sequence** en haut a droite.

### Etape 2: Nommer et configurer

| Champ | Description | Exemple |
|-------|-------------|---------|
| **Nom** | Pour vous y retrouver | Sequence prospection PME |
| **Objectif** | Ce que vous voulez obtenir | Prise de RDV |
| **Jours d'envoi** | Quand envoyer | Lun-Ven uniquement |
| **Horaires** | Plage d'envoi | 9h-18h |

### Etape 3: Creer les etapes

Une sequence typique a 4-5 etapes:

| Etape | Delai | Objectif |
|-------|-------|----------|
| **Email 1** | Jour 0 | Premier contact, se presenter |
| **Email 2** | J+3 | Relance, apporter de la valeur |
| **Email 3** | J+7 | Partager un cas client |
| **Email 4** | J+14 | Derniere relance, proposer un appel |

### Etape 4: Rediger chaque email

Pour chaque etape:
1. Cliquez sur **+ Ajouter une etape**
2. Selectionnez **Email**
3. Ecrivez l'objet et le contenu
4. Definissez le delai (jours apres l'etape precedente)

### Etape 5: Activer
Cliquez sur **Activer la sequence**. Elle est prete!

## Exemple de sequence complete

### Email 1 - Jour 0 : Introduction
**Objet:** [Prenom], une question rapide

```
Bonjour [Prenom],

Je me permets de vous contacter car [Entreprise] semble 
correspondre au type d'entreprises que nous accompagnons.

Seriez-vous disponible pour un appel de 15 minutes cette semaine?

Cordialement,
[Votre nom]
```

### Email 2 - Jour 3 : Relance avec valeur
**Objet:** Re: Une question rapide

```
Bonjour [Prenom],

Je n'ai pas eu de retour a mon precedent message.

Je me permets de vous partager un article qui pourrait vous 
interesser : [lien vers article/guide].

Toujours disponible pour echanger si vous le souhaitez.

[Votre nom]
```

### Email 3 - Jour 7 : Preuve sociale
**Objet:** Comment [Client similaire] a resolu [probleme]

```
Bonjour [Prenom],

Je voulais vous partager l'exemple de [Client], une entreprise 
similaire a [Entreprise].

En 3 mois, ils ont [resultat concret].

Si vous faites face aux memes enjeux, je serais ravi d'en discuter.

[Votre nom]
```

### Email 4 - Jour 14 : Derniere relance
**Objet:** Derniere tentative - [Prenom]

```
Bonjour [Prenom],

Je comprends que ce n'est peut-etre pas le bon moment.

Je ne vous solliciterai plus, mais si le sujet devient 
pertinent a l'avenir, n'hesitez pas a me recontacter.

Bonne continuation!

[Votre nom]
```

## Inscrire des contacts

### Methode 1: Manuellement
1. Ouvrez la sequence
2. Cliquez sur **Ajouter des contacts**
3. Selectionnez les contacts
4. Cliquez sur **Inscrire**

### Methode 2: Automatiquement
Via une automatisation:
1. Creez une automatisation
2. Declencheur: "Lead cree" ou "Tag ajoute"
3. Action: "Inscrire a une sequence" > selectionnez la sequence

### Methode 3: Depuis la fiche contact
1. Ouvrez la fiche d'un lead
2. Cliquez sur **Actions > Inscrire a une sequence**
3. Choisissez la sequence

## Conditions d'arret automatique

La sequence s'arrete si:

| Condition | Description |
|-----------|-------------|
| **Reponse recue** | Le contact a repondu a un email |
| **Clic** | Le contact a clique sur un lien (optionnel) |
| **Desabonnement** | Le contact s'est desabonne |
| **Deal cree** | Le contact est devenu une opportunite |
| **Retrait manuel** | Vous l'avez retire de la sequence |

## Statistiques

Pour chaque sequence et chaque etape:

| Metrique | Description | Bon score |
|----------|-------------|-----------|
| **Contacts inscrits** | Nombre de personnes dans la sequence | - |
| **Emails envoyes** | Nombre total d'emails | - |
| **Taux d'ouverture** | % qui ont ouvert | > 30% |
| **Taux de clic** | % qui ont clique | > 5% |
| **Taux de reponse** | % qui ont repondu | > 5% |
| **Taux de conversion** | % devenus deals | > 1% |

## A/B Testing

Testez differentes versions:

### Tester les objets
1. Pour une etape, cliquez sur **A/B Test**
2. Ecrivez 2 versions de l'objet
3. ProspectHub envoie 50/50 et vous dit laquelle marche mieux

### Tester le contenu
Meme principe avec le corps de l'email.

## Astuces de pro

1. **Maximum 4-5 emails** - Au-dela, vous agacez
2. **Espacez les envois** - Minimum 2-3 jours entre chaque
3. **Variez le format** - Pas toujours le meme type d'email
4. **Ajoutez de la valeur** - Pas juste "Je relance"
5. **Testez et iterez** - Ameliorez selon les stats

## Erreurs a eviter

- **Trop d'emails** - 10 relances = spam
- **Pas de personnalisation** - Variables obligatoires
- **Meme heure pour tous** - Variez les horaires
- **Contenu identique** - Chaque email doit apporter quelque chose
- **Pas de suivi** - Regardez les stats et ameliorez

## Questions frequentes

**Q: Puis-je modifier une sequence active?**
Oui, les modifications s'appliquent aux prochains envois, pas aux emails deja programes.

**Q: Que se passe-t-il si un contact repond?**
Il est automatiquement retire de la sequence (si l'option est activee).

**Q: Puis-je sauter une etape pour un contact?**
Oui, ouvrez le contact dans la sequence et cliquez sur "Sauter cette etape".

**Q: Les emails comptent-ils dans ma limite mensuelle?**
Oui, chaque email envoye par sequence compte.

**Q: Puis-je voir ou en est chaque contact?**
Oui, ouvrez la sequence et voyez le statut de chaque contact.

## Prochaines etapes

- [Creer des automatisations](/features/automations) - Inscrire automatiquement a des sequences
- [Gerer vos leads](/features/leads) - Suivre l'avancement
- [Analyser vos rapports](/features/reports) - Performances des sequences
