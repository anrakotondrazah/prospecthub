-- Migration 032: Organization Settings Table
-- Date: 2026-12-26
-- Purpose: Create organization_settings table to persist settings
--   that were previously stored in localStorage (lost on device change)
-- IDEMPOTENT: Safe to run multiple times

-- =============================================
-- 1. TABLE organization_settings
-- =============================================
-- Stocke les parametres par categorie pour chaque organisation

CREATE TABLE IF NOT EXISTS organization_settings (
  id SERIAL PRIMARY KEY,
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  category VARCHAR(50) NOT NULL,
  settings JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  updated_by UUID REFERENCES profiles(id),
  UNIQUE(organization_id, category)
);

-- Index pour recherche rapide par org + category
CREATE INDEX IF NOT EXISTS idx_org_settings_org_cat ON organization_settings(organization_id, category);

-- =============================================
-- 2. RLS POLICIES
-- =============================================
ALTER TABLE organization_settings ENABLE ROW LEVEL SECURITY;

-- SELECT: Membres de l'org avec settings.view
DROP POLICY IF EXISTS "org_settings_select" ON organization_settings;
CREATE POLICY "org_settings_select"
  ON organization_settings FOR SELECT
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND check_permission(auth.uid(), 'settings.view')
  );

-- INSERT: Owners ou users avec settings.edit
DROP POLICY IF EXISTS "org_settings_insert" ON organization_settings;
CREATE POLICY "org_settings_insert"
  ON organization_settings FOR INSERT
  WITH CHECK (
    organization_id = get_user_org_id(auth.uid())
    AND (is_org_owner(auth.uid()) OR check_permission(auth.uid(), 'settings.edit'))
  );

-- UPDATE: Owners ou users avec settings.edit
DROP POLICY IF EXISTS "org_settings_update" ON organization_settings;
CREATE POLICY "org_settings_update"
  ON organization_settings FOR UPDATE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND (is_org_owner(auth.uid()) OR check_permission(auth.uid(), 'settings.edit'))
  );

-- DELETE: Owners uniquement
DROP POLICY IF EXISTS "org_settings_delete" ON organization_settings;
CREATE POLICY "org_settings_delete"
  ON organization_settings FOR DELETE
  USING (
    organization_id = get_user_org_id(auth.uid())
    AND is_org_owner(auth.uid())
  );

-- =============================================
-- 3. FONCTION upsert_organization_settings
-- =============================================
-- Permet d'inserer ou mettre a jour les settings en une seule operation

CREATE OR REPLACE FUNCTION upsert_organization_settings(
  p_category VARCHAR(50),
  p_settings JSONB
) RETURNS organization_settings AS $$
DECLARE
  v_org_id INT;
  v_result organization_settings;
BEGIN
  -- Obtenir l'org_id du user courant
  SELECT organization_id INTO v_org_id FROM profiles WHERE id = auth.uid();

  IF v_org_id IS NULL THEN
    RAISE EXCEPTION 'User not associated with an organization';
  END IF;

  -- Verifier permission settings.edit ou is_owner
  IF NOT is_org_owner(auth.uid()) AND NOT check_permission(auth.uid(), 'settings.edit') THEN
    RAISE EXCEPTION 'Permission denied: settings.edit required';
  END IF;

  -- Upsert
  INSERT INTO organization_settings (organization_id, category, settings, updated_by)
  VALUES (v_org_id, p_category, p_settings, auth.uid())
  ON CONFLICT (organization_id, category) DO UPDATE SET
    settings = EXCLUDED.settings,
    updated_at = NOW(),
    updated_by = auth.uid()
  RETURNING * INTO v_result;

  RETURN v_result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public;

-- =============================================
-- 4. FONCTION get_organization_settings
-- =============================================
-- Recupere les settings d'une categorie pour l'org du user courant

CREATE OR REPLACE FUNCTION get_organization_settings(
  p_category VARCHAR(50)
) RETURNS JSONB AS $$
DECLARE
  v_org_id INT;
  v_settings JSONB;
BEGIN
  -- Obtenir l'org_id du user courant
  SELECT organization_id INTO v_org_id FROM profiles WHERE id = auth.uid();

  IF v_org_id IS NULL THEN
    RETURN '{}'::JSONB;
  END IF;

  -- Verifier permission settings.view
  IF NOT check_permission(auth.uid(), 'settings.view') THEN
    RETURN '{}'::JSONB;
  END IF;

  -- Recuperer les settings
  SELECT settings INTO v_settings
  FROM organization_settings
  WHERE organization_id = v_org_id AND category = p_category;

  RETURN COALESCE(v_settings, '{}'::JSONB);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE
SET search_path = public;

-- =============================================
-- 5. CATEGORIES VALIDES
-- =============================================
-- Liste des categories supportees (pour validation cote API):
-- - 'general': Parametres generaux de l'organisation
-- - 'branding': Logo, couleurs, theme
-- - 'email': Parametres d'envoi email (SMTP, signatures)
-- - 'signatures': Signatures email par utilisateur
-- - 'subscriptions': Gestion des abonnements/newsletters
-- - 'sequences': Sequences d'emails automatiques
-- - 'triggers': Declencheurs d'automations
-- - 'workflows': Workflows d'automation
-- - 'ai_agents': Configuration des agents IA
-- - 'regional': Langue, timezone, format date
-- - 'email_integration': Integration email (Gmail, Outlook)
-- - 'security': Parametres de securite (timeout, 2FA obligatoire)

-- =============================================
-- 6. GRANTS
-- =============================================
GRANT SELECT, INSERT, UPDATE, DELETE ON organization_settings TO authenticated;
GRANT USAGE, SELECT ON SEQUENCE organization_settings_id_seq TO authenticated;

REVOKE EXECUTE ON FUNCTION upsert_organization_settings(VARCHAR, JSONB) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION upsert_organization_settings(VARCHAR, JSONB) TO authenticated;

REVOKE EXECUTE ON FUNCTION get_organization_settings(VARCHAR) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION get_organization_settings(VARCHAR) TO authenticated;

-- =============================================
-- 7. COMMENTS
-- =============================================
COMMENT ON TABLE organization_settings IS 'Parametres persistants par organisation et categorie (remplace localStorage)';
COMMENT ON FUNCTION upsert_organization_settings IS 'Insere ou met a jour les settings d une categorie';
COMMENT ON FUNCTION get_organization_settings IS 'Recupere les settings d une categorie pour l org du user';
