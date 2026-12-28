---
sidebar_position: 7
---

# Importer vos contacts existants

## Objectif

A la fin de cette page, vous aurez importe tous vos contacts depuis un fichier Excel ou CSV dans ProspectHub.

## Prerequis

- Avoir un compte ProspectHub actif
- Avoir vos contacts dans un fichier Excel (.xlsx) ou CSV (.csv)
- Connaitre les colonnes de votre fichier (prenom, nom, email...)

## Temps estime

15 minutes (selon le nombre de contacts)

---

## Pourquoi importer vos contacts?

Plutot que de creer chaque lead un par un, l'import vous permet d'ajouter des centaines ou milliers de contacts en quelques clics.

**Vous pouvez importer depuis:**
- Un fichier Excel
- Un fichier CSV (exporte depuis un autre CRM)
- Un export LinkedIn
- Toute autre liste de contacts

---

## Guide pas-a-pas

### Etape 1: Preparer votre fichier

Avant d'importer, votre fichier doit etre bien formate.

**Format requis:**
- Type de fichier: **.xlsx** (Excel) ou **.csv**
- Premiere ligne: Les noms des colonnes (en-tetes)
- Une ligne = un contact
- Encodage: UTF-8 (pour les accents)

**Colonnes recommandees:**

| Colonne | Obligatoire? | Exemple |
|---------|-------------|---------|
| **email** | OUI | marie@acme.fr |
| **prenom** | Recommande | Marie |
| **nom** | Recommande | Dupont |
| **entreprise** | Recommande | Acme Corp |
| **telephone** | Optionnel | +33 6 12 34 56 78 |
| **poste** | Optionnel | Directrice Marketing |
| **source** | Optionnel | Site web |

**Exemple de fichier correct:**

```
email,prenom,nom,entreprise,telephone
marie@acme.fr,Marie,Dupont,Acme Corp,+33612345678
pierre@beta.com,Pierre,Martin,Beta SA,+33698765432
```

**Conseil:** Ouvrez votre fichier dans Excel et verifiez qu'il ressemble a un tableau propre avec des en-tetes.

### Etape 2: Acceder a l'outil d'import

1. Cliquez sur **Parametres** (icone engrenage en bas a gauche)
2. Cliquez sur **Donnees**
3. Cliquez sur **Import**
4. Cliquez sur le bouton **+ Nouvel import**

### Etape 3: Choisir le type d'import

1. On vous demande ce que vous voulez importer
2. Choisissez **Leads** (ou **Companies** si ce sont des entreprises)
3. Cliquez sur **Continuer**

### Etape 4: Charger votre fichier

1. Vous voyez une zone avec ecrit "Glissez votre fichier ici"
2. **Option A:** Faites glisser votre fichier depuis votre ordinateur vers cette zone
3. **Option B:** Cliquez sur **Parcourir** et selectionnez votre fichier
4. Attendez le chargement (une barre de progression s'affiche)
5. Un apercu de vos donnees apparait

### Etape 5: Mapper les colonnes

Le "mapping", c'est dire a ProspectHub quelle colonne correspond a quoi.

**Exemple:**
- Votre colonne "mail" doit etre mappee vers le champ "Email"
- Votre colonne "first_name" doit etre mappee vers le champ "Prenom"

**Comment faire:**

1. Vous voyez un tableau avec vos colonnes a gauche et les champs ProspectHub a droite
2. Pour chaque colonne de votre fichier:
   - Verifiez que le champ propose est correct
   - Si non, cliquez sur le menu deroulant et choisissez le bon champ
   - Si la colonne n'est pas utile, choisissez "Ignorer"

**Exemple de mapping:**

| Votre colonne | Champ ProspectHub |
|---------------|-------------------|
| email | Email |
| prenom | Prenom |
| nom | Nom |
| societe | Entreprise > Nom |
| tel | Telephone |
| fonction | Poste |

Cliquez sur **Continuer**.

### Etape 6: Configurer les options d'import

Plusieurs options importantes:

**Gestion des doublons (contacts qui existent deja):**

| Option | Ce que ca fait | Quand l'utiliser |
|--------|---------------|------------------|
| **Ignorer** | Ne pas importer si l'email existe deja | Pour eviter les doublons |
| **Mettre a jour** | Remplacer les infos existantes par les nouvelles | Pour actualiser vos contacts |
| **Creer quand meme** | Creer un doublon | Deconseille |

**Conseil:** Choisissez **Ignorer** si vous n'etes pas sur.

**Autres options:**
- **Proprietaire par defaut:** A qui assigner les leads importes
- **Tag automatique:** Ajouter un tag a tous les leads importes (ex: "Import Janvier")
- **Statut initial:** Definir le statut de tous les leads (ex: "Nouveau")

Cliquez sur **Continuer**.

### Etape 7: Lancer l'import

1. Vous voyez un resume:
   - Nombre de lignes a importer
   - Mapping des colonnes
   - Options choisies
2. Verifiez que tout est correct
3. Cliquez sur **Demarrer l'import**
4. Une barre de progression s'affiche
5. Attendez la fin (quelques secondes a quelques minutes selon le volume)

### Etape 8: Verifier le resultat

Une fois l'import termine, vous voyez un rapport:

| Information | Ce que ca signifie |
|-------------|-------------------|
| **Leads crees** | Nouveaux contacts ajoutes |
| **Leads mis a jour** | Contacts existants modifies |
| **Lignes ignorees** | Contacts non importes (doublons, erreurs) |
| **Erreurs** | Problemes rencontres |

**Pour voir les leads importes:**
1. Allez dans **Leads**
2. Filtrez par le tag que vous avez ajoute (ex: "Import Janvier")
3. Verifiez quelques fiches au hasard

---

## Comment savoir si ca a marche?

Vous devez voir:

- Le rapport d'import avec **X leads crees**
- Vos nouveaux contacts dans la liste des Leads
- Les informations correctement remplies sur les fiches
- Le tag d'import sur tous les leads importes

---

## Problemes courants

| Probleme | Solution |
|----------|----------|
| "Format de fichier non supporte" | Enregistrez votre fichier au format .xlsx ou .csv |
| "Email invalide" sur plusieurs lignes | Verifiez le format des emails (il faut @ et un point) |
| "Colonne non reconnue" | Mappez manuellement la colonne vers le bon champ |
| Les accents sont mal affiches | Enregistrez votre fichier en UTF-8. Dans Excel: Enregistrer sous > Outils > Options web > Encodage > UTF-8 |
| Beaucoup de doublons ignores | C'est normal! Ces contacts existaient deja. |
| L'import est tres lent | Pour les gros fichiers (10 000+), l'import peut prendre plusieurs minutes. Ne fermez pas la page. |
| "Quota atteint" | Votre plan a une limite d'import. Verifiez dans Parametres > Facturation. |
| Je me suis trompe dans l'import | Vous pouvez supprimer les leads importes via le tag, puis reimporter. |

---

## Limites selon votre plan

| Plan | Contacts par import | Imports par mois |
|------|--------------------|--------------------|
| **Starter** | 1 000 | 5 000 |
| **Pro** | 10 000 | 50 000 |
| **Enterprise** | 100 000 | Illimite |

---

## Prochaine etape

Vos contacts sont importes!

Continuez avec: [Personnaliser votre pipeline](/getting-started/customize-pipeline) pour adapter les etapes de vente a votre processus.
