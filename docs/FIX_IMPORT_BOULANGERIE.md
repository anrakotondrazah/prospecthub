# Suppression Import "Boulangerie" - Supabase

## Acces direct

**Dashboard:** https://supabase.com/dashboard/project/nmbcudmcmfsqfdntyjzm

**SQL Editor:** Menu gauche > SQL Editor > New query

---

## ETAPE 1: Trouver ton organization_id

**IMPORTANT:** Remplace `ton.email@example.com` par ton email de connexion:

```sql
SELECT id, first_name, last_name, organization_id, email 
FROM profiles 
WHERE email = 'ton.email@example.com';
```

Copie le numero `organization_id` (ex: 1)

**WARNING:** Ne pas utiliser `LIMIT 5` sans filtre - tu pourrais recuperer l'org de quelqu'un d'autre!

---

## ETAPE 2: PREVIEW (voir avant supprimer)

Remplace `1` par ton organization_id et adapte les DEUX dates (debut ET fin = jour suivant):

```sql
SELECT id, first_name, last_name, company_name, source, created_at
FROM leads
WHERE source = 'import_csv'
  AND created_at >= '2026-11-30 00:00:00'  -- Date de l'import
  AND created_at < '2026-12-01 00:00:00'   -- Jour SUIVANT (sinon intervalle vide!)
  AND organization_id = 1
ORDER BY created_at DESC;
```

**ATTENTION:** Si ton import date du 2026-12-02, utilise `created_at < '2026-12-03 00:00:00'`

**IMPORTANT:** 
1. Verifie le nombre de lignes = nombre de leads importes par erreur
2. **NOTE les IDs de la colonne `id`** (ex: 123, 124, 125...) - tu en auras besoin a l'etape 3

**WARNING:** Si tu vois des leads qui ne sont PAS de ton import "Boulangerie", STOP et affine le timeframe!

---

## ETAPE 3: SUPPRIMER (METHODE SECURISEE)

### Option A: Supprimer par IDs exacts (RECOMMANDE)

Remplace `(123, 124, 125, 126, 127)` par les IDs notes a l'etape 2:

```sql
DELETE FROM leads
WHERE id IN (123, 124, 125, 126, 127)
  AND organization_id = 1;
```

**AVANTAGE:** Meme si un autre import CSV arrive entre le preview et la suppression, il ne sera PAS touche.

### Option B: Supprimer par timeframe (SI PAS D'AUTRE IMPORT PREVU)

Remplace `1` par ton organization_id et les DEUX dates par celles de ton import:
- `2026-11-30` = date de debut de l'import
- `2026-12-01` = jour SUIVANT la date de fin (borne exclusive)

```sql
DELETE FROM leads
WHERE source = 'import_csv'
  AND created_at >= '2026-11-30 00:00:00'
  AND created_at < '2026-12-01 00:00:00'
  AND organization_id = 1;
```

**WARNING CRITIQUE:** Copie les DEUX dates exactes de l'etape 2. Si tu changes seulement la date de debut, tu risques de supprimer des imports non prevus! Prefere l'Option A.

---

## VERIFICATION

Relance ETAPE 2 - doit retourner 0 lignes.

Si Option A utilisee:
```sql
SELECT id, first_name, last_name, company_name 
FROM leads 
WHERE id IN (123, 124, 125, 126, 127);
```
Doit retourner: `0 rows`

---

## Securite

- Base B2B: NON touchee (organization_id different)
- Leads manuels: NON touches (source different)
- Autres imports: PROTEGES si Option A utilisee

**IMPORTANT:** Le SQL Editor Supabase utilise un role privilegie qui **bypass RLS**. Les predicats `organization_id = X` dans ces requetes sont ta SEULE protection. Verifie-les AVANT d'executer!

## Notes futures

Pour eviter ce probleme a l'avenir:
1. Ajouter une colonne `import_batch_id` (UUID unique par import)
2. Implementer un soft delete (`deleted_at`) plutot que DELETE
3. Ajouter une confirmation UI avant import definitif
