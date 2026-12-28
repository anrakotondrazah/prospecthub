---
sidebar_position: 18
---

# Listes

## C'est quoi une liste?

Une liste, c'est un groupe de contacts que vous regroupez ensemble. Comme une playlist de musique, mais avec des prospects. Vous creez des listes pour organiser vos contacts par criteres.

**En termes simples:** Liste = un groupe de contacts avec quelque chose en commun.

## A quoi ca sert?

- **Organiser vos contacts** - Par campagne, par statut, par region...
- **Cibler vos campagnes** - Envoyer le bon message au bon groupe
- **Segmenter** - Diviser pour mieux regner
- **Automatiser** - Faire des actions sur tout un groupe
- **Analyser** - Comparer les performances par segment

## Comment acceder aux listes?

1. Connectez-vous a ProspectHub
2. Dans le menu a gauche, cliquez sur **Listes**
3. Vous voyez toutes vos listes

![Listes](/img/screenshots/app-lists.png)

## Les deux types de listes

### Liste statique
Les contacts sont ajoutes manuellement et ne bougent pas.

**Exemple:** "Participants salon Tech 2024" - Vous ajoutez les 50 cartes de visite collectees.

**Avantages:**
- Controle total sur qui est dedans
- Ne change pas automatiquement

### Liste dynamique
Les contacts sont ajoutes automatiquement selon des regles.

**Exemple:** "Leads chauds" = Score > 70 ET Derniere activite < 7 jours

**Avantages:**
- Se met a jour toute seule
- Toujours a jour

## Creer une liste statique

### Etape 1: Creer la liste
1. Cliquez sur **+ Nouvelle liste**
2. Selectionnez **Liste statique**
3. Nommez-la (ex: "Clients VIP 2024")

### Etape 2: Ajouter des contacts

**Methode 1: Selection manuelle**
1. Cliquez sur **Ajouter des contacts**
2. Recherchez et cochez les contacts
3. Cliquez sur **Ajouter**

**Methode 2: Import CSV**
1. Cliquez sur **Importer**
2. Selectionnez votre fichier
3. Les contacts sont ajoutes

**Methode 3: Depuis la vue Leads**
1. Dans Leads, selectionnez des contacts
2. Cliquez sur **Actions > Ajouter a une liste**
3. Choisissez la liste

## Creer une liste dynamique

### Etape 1: Creer la liste
1. Cliquez sur **+ Nouvelle liste**
2. Selectionnez **Liste dynamique**
3. Nommez-la (ex: "A relancer cette semaine")

### Etape 2: Definir les regles

**Ajoutez des conditions:**
1. Cliquez sur **+ Ajouter une condition**
2. Choisissez le champ (Score, Statut, Source, etc.)
3. Choisissez l'operateur (est, contient, superieur a...)
4. Entrez la valeur

**Combinez les conditions:**
- **ET** : Toutes les conditions doivent etre vraies
- **OU** : Au moins une condition doit etre vraie

### Exemples de listes dynamiques

**Leads chauds:**
- Score > 70
- ET Statut = Qualifie

**A relancer:**
- Derniere activite > 14 jours
- ET Statut != Converti
- ET Statut != Perdu

**Prospects IDF:**
- Region = Ile-de-France
- ET Taille entreprise > 10

**Nouveaux cette semaine:**
- Date creation >= Debut de semaine

## Utiliser les listes

### Dans une campagne
1. Creez une campagne
2. A l'etape "Destinataires", selectionnez **Liste**
3. Choisissez votre liste
4. Tous les contacts de la liste recevront l'email

### Dans une automatisation
1. Creez une automatisation
2. Ajoutez une condition **Est dans la liste**
3. Selectionnez la liste
4. L'automatisation ne s'applique qu'aux membres de cette liste

### Pour exporter
1. Ouvrez la liste
2. Cliquez sur **Exporter**
3. Choisissez le format (CSV, Excel)

## Gerer les membres

### Voir les membres
Ouvrez la liste. Vous voyez tous les contacts avec leurs infos.

### Retirer un contact (liste statique)
1. Cochez le contact
2. Cliquez sur **Retirer de la liste**

### Pourquoi un contact est dans une liste dynamique?
1. Ouvrez le contact
2. Dans l'onglet **Listes**, voyez les regles qui le qualifient

## Statistiques des listes

Pour chaque liste, voyez:
- **Nombre de contacts** : Combien de membres
- **Croissance** : Evolution dans le temps
- **Engagement** : Taux d'ouverture des campagnes envoyees

## Astuces de pro

1. **Nommez clairement** - "PME-Tech-IDF-2024" pas "Liste 1"
2. **Privilegiez les listes dynamiques** - Moins de maintenance
3. **Testez vos regles** - Verifiez que les bons contacts sont inclus
4. **Une liste par objectif** - Campagne de relance, newsletter, upsell...
5. **Nettoyez regulierement** - Supprimez les listes obsoletes

## Erreurs a eviter

- **Listes trop larges** - "Tous les contacts" n'est pas une liste utile
- **Listes statiques non mises a jour** - Ajoutez les nouveaux contacts
- **Regles trop complexes** - Si vous ne comprenez pas, simplifiez
- **Doublons** - Un contact peut etre dans plusieurs listes, attention aux envois multiples
- **Pas de test** - Verifiez avant d'envoyer a toute une liste

## Questions frequentes

**Q: Un contact peut-il etre dans plusieurs listes?**
Oui, c'est meme recommande (ex: "Clients" ET "Newsletter").

**Q: Que se passe-t-il si je supprime une liste?**
Les contacts ne sont pas supprimes, juste la liste. Les contacts restent dans votre base.

**Q: La liste dynamique se met a jour quand?**
En temps reel. Des qu'un contact remplit les conditions, il entre dans la liste.

**Q: Puis-je copier une liste?**
Oui, cliquez sur les 3 points (...) > Dupliquer.

**Q: Comment voir quelles listes contiennent un contact?**
Ouvrez la fiche du contact, onglet "Listes".

## Prochaines etapes

- [Creer des campagnes](/features/campaigns) - Envoyer des emails a vos listes
- [Automatiser](/features/automations) - Creer des actions sur les listes
- [Gerer vos leads](/features/leads) - Alimenter vos listes
