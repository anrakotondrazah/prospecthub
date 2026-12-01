# Backlog Sprint 13 - Features a implementer

## Feature: Suppression d'imports (PRIORITE HAUTE)

### Contexte
Permettre aux admins de supprimer tardivement les leads d'un import effectue par erreur (ex: mauvais mapping de colonnes).

### Specifications

**Localisation:** Settings > Gestion des donnees > Historique des imports

**Acces:** 
- Superadmin: acces complet
- Admin: acces avec confirmation supplementaire
- Autres roles: AUCUN acces (bouton invisible)

**Securite (CRITIQUE):**
1. Bouton cache dans sous-menu (pas visible directement)
2. Double confirmation avant suppression:
   - "Etes-vous sur?" + nombre de leads concernes
   - Saisir "SUPPRIMER" pour confirmer
3. Log de l'action (qui, quand, combien de leads)
4. Cooldown 24h entre suppressions massives (>100 leads)
5. Base B2B JAMAIS touchee (table separee)

**Implementation technique:**

1. **Table `import_history`:**
```sql
CREATE TABLE import_history (
  id SERIAL PRIMARY KEY,
  organization_id INTEGER REFERENCES organizations(id),
  user_id UUID REFERENCES profiles(id),
  filename VARCHAR(255),
  leads_count INTEGER,
  source VARCHAR(50) DEFAULT 'import_csv',
  import_batch_id UUID DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ,
  deleted_by UUID
);
```

2. **Modifier table `leads`:**
```sql
ALTER TABLE leads ADD COLUMN import_batch_id UUID;
```

3. **API route:** `/api/imports/[batchId]/delete`
   - Verifier role admin/superadmin
   - Supprimer leads avec ce `import_batch_id`
   - Mettre a jour `import_history.deleted_at`

4. **UI:**
   - Liste des imports dans Settings
   - Bouton "Supprimer" (rouge, discret)
   - Modal de double confirmation
   - Toast de succes/erreur

### Protection Base B2B
- Table `base_entreprises` = donnees internes JAMAIS touchees
- Suppression filtre UNIQUEMENT sur `source = 'import_csv'` ET `import_batch_id` specifique
- Leads manuels (`source = 'manual'`) JAMAIS touches

### Estimation
- Backend: 2h
- Frontend: 3h
- Tests: 1h
- Total: 6h

---

## Autres features Sprint 13

(A completer)
