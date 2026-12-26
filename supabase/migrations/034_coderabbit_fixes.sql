-- Migration 034: CodeRabbit Review Fixes
-- Date: 2026-12-26
-- Purpose: Fix issues identified by CodeRabbit review on PR #64
-- IDEMPOTENT: Safe to run multiple times

-- =============================================
-- 1. FIX: Public forms accessible to anonymous users
-- =============================================
-- Remplace forms_select de 031 pour ajouter acces anonyme aux forms publies

DROP POLICY IF EXISTS "forms_select" ON forms;
CREATE POLICY "forms_select"
  ON forms FOR SELECT
  USING (
    -- Authenticated users with permission
    (auth.uid() IS NOT NULL
     AND organization_id = get_user_org_id(auth.uid())
     AND check_permission(auth.uid(), 'forms.view'))
    OR
    -- Anonymous access to published forms only
    (status = 'published' AND auth.uid() IS NULL)
  );

-- Form responses can be inserted by anonymous users on published forms
DROP POLICY IF EXISTS "form_responses_public_insert" ON form_responses;
CREATE POLICY "form_responses_public_insert"
  ON form_responses FOR INSERT
  WITH CHECK (
    -- Authenticated users with form create permission
    (auth.uid() IS NOT NULL AND check_permission(auth.uid(), 'forms.create'))
    OR
    -- Anonymous users can submit to published forms
    (auth.uid() IS NULL AND EXISTS (
      SELECT 1 FROM forms WHERE id = form_id AND status = 'published'
    ))
  );

-- =============================================
-- 2. FIX: Protect role_permissions table with RLS
-- =============================================
-- Prevent direct writes to role_permissions bypassing API checks

ALTER TABLE role_permissions ENABLE ROW LEVEL SECURITY;

-- SELECT: Authenticated users can read permissions for their org's roles
DROP POLICY IF EXISTS "role_permissions_select" ON role_permissions;
CREATE POLICY "role_permissions_select"
  ON role_permissions FOR SELECT
  USING (
    -- System roles (org_id IS NULL) are readable by all authenticated
    (EXISTS (SELECT 1 FROM roles r WHERE r.id = role_id AND r.organization_id IS NULL))
    OR
    -- Org roles readable by org members
    (EXISTS (
      SELECT 1 FROM roles r
      WHERE r.id = role_id
      AND r.organization_id = get_user_org_id(auth.uid())
    ))
  );

-- INSERT/UPDATE/DELETE: Only org owners or users with settings.edit
DROP POLICY IF EXISTS "role_permissions_insert" ON role_permissions;
CREATE POLICY "role_permissions_insert"
  ON role_permissions FOR INSERT
  WITH CHECK (
    -- Can only modify org-specific roles
    EXISTS (
      SELECT 1 FROM roles r
      WHERE r.id = role_id
      AND r.organization_id = get_user_org_id(auth.uid())
    )
    AND (is_org_owner(auth.uid()) OR check_permission(auth.uid(), 'settings.edit'))
  );

DROP POLICY IF EXISTS "role_permissions_update" ON role_permissions;
CREATE POLICY "role_permissions_update"
  ON role_permissions FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM roles r
      WHERE r.id = role_id
      AND r.organization_id = get_user_org_id(auth.uid())
    )
    AND (is_org_owner(auth.uid()) OR check_permission(auth.uid(), 'settings.edit'))
  );

DROP POLICY IF EXISTS "role_permissions_delete" ON role_permissions;
CREATE POLICY "role_permissions_delete"
  ON role_permissions FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM roles r
      WHERE r.id = role_id
      AND r.organization_id = get_user_org_id(auth.uid())
    )
    AND (is_org_owner(auth.uid()) OR check_permission(auth.uid(), 'settings.edit'))
  );

-- =============================================
-- 3. FIX: Inactivity settings accessible to all org members
-- =============================================
-- Create a dedicated function that doesn't require settings.view
-- Inactivity timeout MUST apply to ALL users, not just admins

CREATE OR REPLACE FUNCTION get_inactivity_settings()
RETURNS JSONB AS $$
DECLARE
  v_org_id INT;
  v_settings JSONB;
BEGIN
  -- Get user's org_id
  SELECT organization_id INTO v_org_id FROM profiles WHERE id = auth.uid();

  IF v_org_id IS NULL THEN
    -- Return defaults if no org
    RETURN jsonb_build_object(
      'inactivityLogoutEnabled', true,
      'inactivityTimeoutMinutes', 30
    );
  END IF;

  -- Get security settings for this org (no permission check - applies to all)
  SELECT settings INTO v_settings
  FROM organization_settings
  WHERE organization_id = v_org_id AND category = 'security';

  -- Return with defaults
  RETURN jsonb_build_object(
    'inactivityLogoutEnabled', COALESCE(v_settings->>'inactivityLogoutEnabled', 'true')::boolean,
    'inactivityTimeoutMinutes', COALESCE((v_settings->>'inactivityTimeoutMinutes')::int, 30)
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE
SET search_path = public;

REVOKE EXECUTE ON FUNCTION get_inactivity_settings() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION get_inactivity_settings() TO authenticated;

COMMENT ON FUNCTION get_inactivity_settings IS 'Returns inactivity settings for current user org - accessible to ALL org members (no settings.view required)';

-- =============================================
-- 4. FIX: Clarify get_user_org_id function signature
-- =============================================
-- Fix ambiguous comment by specifying exact signature

COMMENT ON FUNCTION get_user_org_id(UUID) IS 'Returns organization_id for a given user UUID';

-- =============================================
-- 5. FIX: Secure authorization functions
-- =============================================
-- Add search_path to prevent search_path injection

CREATE OR REPLACE FUNCTION check_permission(
  p_user_id UUID,
  p_permission_code VARCHAR
) RETURNS BOOLEAN AS $$
DECLARE
  v_has_permission BOOLEAN := FALSE;
BEGIN
  SELECT EXISTS (
    SELECT 1
    FROM profiles p
    JOIN role_permissions rp ON rp.role_id = p.role_id
    JOIN permissions perm ON perm.id = rp.permission_id
    WHERE p.id = p_user_id
    AND perm.code = p_permission_code
    AND rp.granted = true
  ) INTO v_has_permission;

  RETURN v_has_permission;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE
SET search_path = public;

CREATE OR REPLACE FUNCTION is_org_owner(p_user_id UUID) RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM profiles WHERE id = p_user_id AND is_owner = true
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE
SET search_path = public;

CREATE OR REPLACE FUNCTION get_user_org_id(p_user_id UUID) RETURNS INT AS $$
BEGIN
  RETURN (SELECT organization_id FROM profiles WHERE id = p_user_id);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE
SET search_path = public;

-- =============================================
-- 6. GRANTS
-- =============================================
GRANT SELECT, INSERT, UPDATE, DELETE ON role_permissions TO authenticated;
