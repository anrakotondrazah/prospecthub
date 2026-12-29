# Guide des Leads

## Vue d'ensemble

Un **lead** dans ProspectHub represente un contact ou une entreprise potentiellement interessee par vos produits ou services. C'est le point de depart de votre pipeline commercial.

Chaque lead appartient a votre organisation et peut etre:
- Cree manuellement
- Importe depuis un fichier CSV
- Achete depuis la Base Entreprises (marketplace)
- Genere via un formulaire web

---

## Creation manuelle

Pour creer un lead manuellement:

1. Accedez a la page **Leads** depuis le menu principal
2. Cliquez sur le bouton **+ Nouveau lead**
3. Remplissez les informations du contact
4. Cliquez sur **Enregistrer**

**Champs minimum requis**: Au moins un nom (prenom ou nom de famille) OU un nom d'entreprise.

---

## Import CSV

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

1. Cliquez sur le bouton **Importer** (icone upload)
2. Selectionnez votre fichier CSV
3. Mappez les colonnes de votre fichier aux champs ProspectHub
4. Lancez l'import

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
| `qualified` | Lead qualifie (interesse et budget) |
| `proposal` | Proposition envoyee |
| `negotiation` | En negociation |
| `won` | Converti en client |
| `lost` | Perdu (non interesse ou concurrent) |

### Workflow typique

```
new -> contacted -> qualified -> proposal -> negotiation -> won/lost
```

---

## Base Entreprises (Marketplace)

ProspectHub propose une base d'entreprises partagee pour acheter des leads qualifies.

### Comment ca fonctionne

1. Accedez a **Base Entreprises** dans le menu
2. Filtrez par secteur, region, taille d'entreprise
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

### Import via API

```bash
POST /api/leads/import
Content-Type: application/json

{
  "leads": [
    {
      "first_name": "Jean",
      "last_name": "Dupont",
      "email": "jean.dupont@exemple.fr",
      "phone": "0612345678",
      "company_name": "Exemple SARL"
    }
  ]
}
```

**Reponse**:
```json
{
  "success": true,
  "imported": 1,
  "errors": 0,
  "details": {
    "validation_errors": [],
    "insert_errors": []
  }
}
```

### Supprimer un import

```bash
DELETE /api/leads/delete-import?source=import_csv&date=2026-01-15
```

Parametres:
- `source`: Source a supprimer (import_csv, api, form)
- `date`: Date de l'import (YYYY-MM-DD)
- `search`: Recherche dans nom/entreprise
- `preview=true`: Mode apercu sans suppression

**Acces requis**: Admin ou Superadmin uniquement.

### Debloquer un lead

```bash
POST /api/leads/unlock
Content-Type: application/json

{
  "shared_company_id": 123
}
```

**Reponse**:
```json
{
  "success": true,
  "lead_id": 456,
  "credits_spent": 2,
  "new_balance": 48
}
```

---

## Bonnes pratiques

1. **Nettoyez vos donnees avant import**: Verifiez les formats email et telephone
2. **Utilisez des sources coherentes**: Facilitez l'analyse de vos canaux d'acquisition
3. **Mettez a jour les statuts regulierement**: Gardez votre pipeline a jour
4. **Exploitez le score**: Priorisez les leads avec un score eleve
5. **Exportez regulierement**: Sauvegardez vos donnees
