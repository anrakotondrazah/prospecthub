# Guide des Leads

## Vue d'ensemble

Un **lead** dans ProspectHub represente un contact ou une entreprise potentiellement interessee par vos produits ou services. C'est le point de depart de votre pipeline commercial.

Chaque lead appartient a votre organisation et peut etre:
- Importe depuis un fichier CSV
- Achete depuis la Base Entreprises (marketplace)
- Genere via un formulaire web

---

## Import CSV

L'import est le principal moyen d'ajouter des leads dans ProspectHub.

### Format attendu

Votre fichier CSV doit respecter les colonnes suivantes:

| Colonne | Description | Obligatoire |
|---------|-------------|-------------|
| `first_name` | Prenom du contact | Non* |
| `last_name` | Nom de famille | Non* |
| `email` | Adresse email | Non |
| `phone` | Numero de telephone | Non |
| `company_name` | Nom de l'entreprise | Non* |
| `company_siret` | SIRET de l'entreprise | Non |
| `address_city` | Ville | Non |
| `address_postal_code` | Code postal | Non |
| `source` | Source du lead | Non |

*Au moins un parmi `first_name`, `last_name` ou `company_name` est requis.

### Validation

L'import effectue les validations suivantes:
- **Email**: Format valide (ex: contact@exemple.fr)
- **Telephone**: Minimum 10 chiffres, formats acceptes: 06 12 34 56 78, 0612345678, +33612345678

### Processus d'import

1. Accedez a la page **Leads**
2. Cliquez sur le bouton **Importer** (icone upload)
3. Selectionnez votre fichier CSV
4. Mappez les colonnes de votre fichier aux champs ProspectHub
5. Lancez l'import

**Limite**: Maximum 1000 leads par import.

**Creation automatique des entreprises**: Si un lead contient un `company_name` qui n'existe pas encore dans votre base, l'entreprise sera automatiquement creee.

### Resultats

Apres l'import, vous recevez un rapport detaille:
- `imported`: Nombre de nouveaux leads crees
- `updated`: Nombre de leads existants mis a jour (voir deduplication)
- `errors`: Nombre d'erreurs (avec details par ligne)

### Deduplication intelligente

L'import detecte automatiquement les leads existants par matching sur:
- **Prenom** + **Nom** + **Entreprise** (case-insensitive)

Si un lead existe deja:
- Le **telephone** est mis a jour si different
- L'**email** est mis a jour si different (normalise en minuscules)
- Les autres donnees (notes, activites, deals) sont preservees

---

## Champs disponibles

### Informations contact

| Champ | Type | Description |
|-------|------|-------------|
| `first_name` | Texte | Prenom |
| `last_name` | Texte | Nom de famille |
| `email` | Email | Adresse email (unique par organisation) |
| `phone` | Texte | Numero de telephone |

### Informations entreprise

| Champ | Type | Description |
|-------|------|-------------|
| `company_name` | Texte | Nom de l'entreprise |
| `company_siret` | Texte | Numero SIRET |
| `address_city` | Texte | Ville |
| `address_postal_code` | Texte | Code postal |
| `address_country` | Texte | Pays (defaut: FR) |

### Metadonnees

| Champ | Type | Description |
|-------|------|-------------|
| `status` | Enum | Statut du lead |
| `score` | Nombre | Score de qualite (0-100) |
| `is_hot` | Boolean | Lead prioritaire |
| `source` | Texte | Origine du lead |
| `owner_id` | Reference | Proprietaire du lead |
| `created_at` | Date | Date de creation |

---

## Statuts et cycle de vie

Un lead passe par differents statuts au fil de votre processus commercial:

| Statut | Description |
|--------|-------------|
| `new` | Nouveau lead, pas encore contacte |
| `contacted` | Premier contact effectue |
| `unqualified` | Lead non qualifie (pas interesse ou hors cible) |
| `nurturing` | En cours de nurturing (relances periodiques) |
| `qualified` | Lead qualifie (interesse et budget) |
| `converted` | Converti en client |

### Workflow typique

```
new -> contacted -> qualified -> converted
            |
            v
      unqualified/nurturing
```

---

## Base Entreprises (Marketplace)

ProspectHub propose une base d'entreprises partagee pour acheter des leads qualifies.

### Comment ca fonctionne

1. Accedez a **Base Entreprises** dans le menu
2. Utilisez les filtres disponibles:
   - **Recherche textuelle** (nom, activite)
   - **Ville**
   - **RGE uniquement** (certification energie)
3. Consultez les informations de base (nom, ville, secteur)
4. Cliquez sur **Debloquer** pour acceder aux coordonnees completes

### Systeme de credits

Le deblocage d'un lead coute des credits selon son score de qualite:

| Score | Cout |
|-------|------|
| 80-100 | 3 credits |
| 50-79 | 2 credits |
| 0-49 | 1 credit |

Une fois debloque, le lead est ajoute automatiquement a votre base de leads avec toutes ses informations.

---

## Export

Pour exporter vos leads:

1. Cliquez sur le bouton **Exporter** (icone download)
2. Un fichier CSV sera telecharge avec tous vos leads

Le fichier contient: prenom, nom, email, telephone, entreprise, SIRET, ville, code postal, statut, score, source, date de creation.

---

## API Endpoints

### Endpoints disponibles

| Methode | Endpoint | Description |
|---------|----------|-------------|
| `POST` | `/api/leads/import` | Importer des leads depuis CSV |
| `DELETE` | `/api/leads/delete-import` | Supprimer un import |
| `POST` | `/api/leads/unlock` | Debloquer un lead de la Base Entreprises |

> **Note**: L'API utilise l'authentification par session Supabase. Voir le guide API pour plus de details.

---

## Bonnes pratiques

1. **Nettoyez vos donnees avant import**: Verifiez les formats email et telephone
2. **Utilisez des sources coherentes**: Facilitez l'analyse de vos canaux d'acquisition
3. **Mettez a jour les statuts regulierement**: Gardez votre pipeline a jour
4. **Exploitez le score**: Priorisez les leads avec un score eleve
5. **Exportez regulierement**: Sauvegardez vos donnees
