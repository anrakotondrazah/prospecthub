-- Migration 033: Protection des champs sensibles du profil
-- Date: 2026-12-26
-- Purpose: Empecher l'auto-promotion (modification role_id, is_owner, organization_id)
-- IDEMPOTENT: Safe to run multiple times

-- =============================================
-- 1. TRIGGER: Protege les champs sensibles
-- =============================================
-- Un user ne peut PAS modifier: role_id, is_owner, organization_id
-- Sauf s'il est admin/owner et modifie un AUTRE profil

CREATE OR REPLACE FUNCTION protect_profile_sensitive_fields()
RETURNS TRIGGER AS $$
BEGIN
  -- Si l'user modifie son propre profil
  IF NEW.id = auth.uid() THEN
    -- Empecher la modification des champs sensibles
    IF OLD.role_id IS DISTINCT FROM NEW.role_id THEN
      RAISE EXCEPTION 'Cannot modify your own role';
    END IF;

    IF OLD.is_owner IS DISTINCT FROM NEW.is_owner THEN
      RAISE EXCEPTION 'Cannot modify your own owner status';
    END IF;

    IF OLD.organization_id IS DISTINCT FROM NEW.organization_id THEN
      RAISE EXCEPTION 'Cannot modify your own organization';
    END IF;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public;

-- Drop et recree le trigger
DROP TRIGGER IF EXISTS trigger_protect_profile_sensitive_fields ON profiles;
CREATE TRIGGER trigger_protect_profile_sensitive_fields
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION protect_profile_sensitive_fields();

-- =============================================
-- 2. UPDATE RLS POLICY profiles_update_admin
-- =============================================
-- Renforcer la politique pour plus de clarte

DROP POLICY IF EXISTS "profiles_update_admin" ON profiles;
CREATE POLICY "profiles_update_admin"
  ON profiles FOR UPDATE
  USING (
    -- User peut modifier son propre profil (champs non-sensibles via trigger)
    id = auth.uid()
    OR (
      -- Admin peut modifier les profils de son org (sauf le sien)
      id != auth.uid()
      AND organization_id = get_user_org_id(auth.uid())
      AND check_permission(auth.uid(), 'users.edit')
    )
  );

-- =============================================
-- 3. COMMENTS
-- =============================================
COMMENT ON FUNCTION protect_profile_sensitive_fields IS 'Empeche l auto-promotion: un user ne peut pas modifier son role_id, is_owner, organization_id';
COMMENT ON TRIGGER trigger_protect_profile_sensitive_fields ON profiles IS 'Protege les champs sensibles du profil contre auto-modification';
