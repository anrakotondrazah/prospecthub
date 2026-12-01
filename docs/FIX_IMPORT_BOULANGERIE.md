# Suppression Import "Boulangerie" - Supabase

## Acces direct

**Dashboard:** https://supabase.com/dashboard/project/nmbcudmcmfsqfdntyjzm

**SQL Editor:** Menu gauche > SQL Editor > New query

---

## ETAPE 1: Trouver ton organization_id

**IMPORTANT:** Utilise TON email pour identifier TON organization_id:

```sql
SELECT id, email, organization_id FROM profiles WHERE email = 'ton.email@exemple.com';
```

Copie le numero `organization_id` (ex: 1)

**ATTENTION:** Ne PAS utiliser un organization_id d'une autre organisation!

---

## ETAPE 2: PREVIEW (voir avant supprimer)

Remplace `1` par ton organization_id:

```sql
SELECT id, first_name, last_name, company_name, source, created_at
FROM leads
WHERE source = 'import_csv'
  AND created_at >= '2026-11-30'
  AND organization_id = 1;
```

Verifie le nombre de lignes = nombre de leads importes par erreur.

**IMPORTANT:** Note les IDs exacts avant de supprimer. La requete DELETE doit matcher exactement ces IDs.

---

## ETAPE 3: SUPPRIMER

Remplace `1` par ton organization_id:

```sql
DELETE FROM leads
WHERE source = 'import_csv'
  AND created_at >= '2026-11-30'
  AND organization_id = 1;
```

---

## VERIFICATION

Relance ETAPE 2 - doit retourner 0 lignes.

---

## Securite

- Base B2B: NON touchee
- Leads manuels: NON touches (source different)
