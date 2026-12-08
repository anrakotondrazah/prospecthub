-- Migration 029.1: Corrections Signature Electronique
-- Corrige les issues P0-2, P0-4, P0-5, P1-4 de l'audit

-- =====================================================
-- P0-4: SECURITY DEFINER sur les functions
-- =====================================================

-- Drop et recreer check_signature_quota avec SECURITY DEFINER
DROP FUNCTION IF EXISTS check_signature_quota(INT);

CREATE OR REPLACE FUNCTION check_signature_quota(org_id INT)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  plan_limit INT;
  current_usage INT;
  current_year INT;
  current_month INT;
BEGIN
  current_year := EXTRACT(YEAR FROM NOW());
  current_month := EXTRACT(MONTH FROM NOW());

  -- Get plan limit
  SELECT (sp.limits->>'signatures_per_month')::INT INTO plan_limit
  FROM subscriptions s
  JOIN subscription_plans sp ON s.plan_id = sp.id
  WHERE s.organization_id = org_id
    AND s.status = 'active'
  LIMIT 1;

  -- No active subscription or no limit defined
  IF plan_limit IS NULL THEN
    RETURN FALSE;
  END IF;

  -- Unlimited (-1)
  IF plan_limit = -1 THEN
    RETURN TRUE;
  END IF;

  -- Zero means feature not available
  IF plan_limit = 0 THEN
    RETURN FALSE;
  END IF;

  -- Get current usage
  SELECT signatures_sent INTO current_usage
  FROM signature_usage
  WHERE organization_id = org_id
    AND year = current_year
    AND month = current_month;

  current_usage := COALESCE(current_usage, 0);

  RETURN current_usage < plan_limit;
END;
$$;

-- Drop et recreer increment_signature_usage avec SECURITY DEFINER
DROP FUNCTION IF EXISTS increment_signature_usage(INT);

CREATE OR REPLACE FUNCTION increment_signature_usage(org_id INT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_year INT;
  current_month INT;
BEGIN
  current_year := EXTRACT(YEAR FROM NOW());
  current_month := EXTRACT(MONTH FROM NOW());

  INSERT INTO signature_usage (organization_id, year, month, signatures_sent)
  VALUES (org_id, current_year, current_month, 1)
  ON CONFLICT (organization_id, year, month)
  DO UPDATE SET
    signatures_sent = signature_usage.signatures_sent + 1,
    updated_at = NOW();
END;
$$;

-- =====================================================
-- P0-2: Fix RLS policies avec auth.uid()::INT
-- Drop toutes les policies existantes avant recreer
-- =====================================================

-- signature_requests policies
DROP POLICY IF EXISTS "Users can view own org signature requests" ON signature_requests;
DROP POLICY IF EXISTS "Users can insert own org signature requests" ON signature_requests;
DROP POLICY IF EXISTS "Users can update own org signature requests" ON signature_requests;

CREATE POLICY "Users can view own org signature requests"
  ON signature_requests FOR SELECT
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Users can insert own org signature requests"
  ON signature_requests FOR INSERT
  WITH CHECK (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Users can update own org signature requests"
  ON signature_requests FOR UPDATE
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

-- signature_templates policies
DROP POLICY IF EXISTS "Users can view own org signature templates" ON signature_templates;
DROP POLICY IF EXISTS "Users can manage own org signature templates" ON signature_templates;

CREATE POLICY "Users can view own org signature templates"
  ON signature_templates FOR SELECT
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Users can manage own org signature templates"
  ON signature_templates FOR ALL
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

-- signature_usage policies
DROP POLICY IF EXISTS "Users can view own org signature usage" ON signature_usage;

CREATE POLICY "Users can view own org signature usage"
  ON signature_usage FOR SELECT
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

-- =====================================================
-- P0-5: Policy service_role pour signature_usage
-- =====================================================

CREATE POLICY "Service role can manage signature usage"
  ON signature_usage FOR ALL
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');

-- =====================================================
-- P1-4: Index FK manquants
-- =====================================================

-- Index sur contact_id pour signature_requests
CREATE INDEX IF NOT EXISTS idx_signature_requests_contact ON signature_requests(contact_id);

-- Index sur quote_id pour signature_requests
CREATE INDEX IF NOT EXISTS idx_signature_requests_quote ON signature_requests(quote_id);

-- Index sur created_by pour signature_requests
CREATE INDEX IF NOT EXISTS idx_signature_requests_created_by ON signature_requests(created_by);

-- Index sur created_by pour signature_templates
CREATE INDEX IF NOT EXISTS idx_signature_templates_created_by ON signature_templates(created_by);

-- =====================================================
-- COMMENT: Documentation des corrections
-- =====================================================
COMMENT ON FUNCTION check_signature_quota IS 'Verifie quota signatures avec SECURITY DEFINER - P0-4 fix';
COMMENT ON FUNCTION increment_signature_usage IS 'Incremente compteur signatures avec SECURITY DEFINER - P0-4 fix';
