-- Migration 035: Legacy SECURITY DEFINER Functions - Add search_path
-- Date: 2026-12-26
-- Purpose: Fix 11 SECURITY DEFINER functions from migrations 001-021 that lack search_path
-- IDEMPOTENT: Safe to run multiple times (uses CREATE OR REPLACE)
-- Security: Prevents search_path injection attacks on privileged functions

-- =============================================
-- 1. handle_new_user() from 001_initial_schema.sql
-- =============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, first_name, last_name)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'first_name', ''),
    COALESCE(new.raw_user_meta_data->>'last_name', '')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public;

-- =============================================
-- 2. unlock_lead() from 002_credits_system.sql
-- =============================================
CREATE OR REPLACE FUNCTION unlock_lead(
  p_org_id INT,
  p_shared_company_id INT,
  p_user_id UUID
)
RETURNS TABLE(
  success BOOLEAN,
  message TEXT,
  lead_id INT,
  credits_spent INT,
  new_balance INT
) AS $$
DECLARE
  v_shared_company shared_companies%ROWTYPE;
  v_cost INT;
  v_current_balance INT;
  v_new_balance INT;
  v_new_lead_id INT;
  v_already_unlocked BOOLEAN;
BEGIN
  -- Verifier si deja debloque
  SELECT EXISTS (
    SELECT 1 FROM unlocked_leads
    WHERE organization_id = p_org_id AND shared_company_id = p_shared_company_id
  ) INTO v_already_unlocked;

  IF v_already_unlocked THEN
    RETURN QUERY SELECT false, 'Lead deja debloque'::TEXT, NULL::INT, NULL::INT, NULL::INT;
    RETURN;
  END IF;

  -- Recuperer info shared_company
  SELECT * INTO v_shared_company FROM shared_companies WHERE id = p_shared_company_id;
  IF NOT FOUND THEN
    RETURN QUERY SELECT false, 'Entreprise introuvable'::TEXT, NULL::INT, NULL::INT, NULL::INT;
    RETURN;
  END IF;

  -- Calculer cout
  v_cost := get_lead_credit_cost(v_shared_company.quality_score);

  -- Verifier solde
  SELECT credits_balance INTO v_current_balance FROM organizations WHERE id = p_org_id;
  IF v_current_balance < v_cost THEN
    RETURN QUERY SELECT false, 'Solde insuffisant'::TEXT, NULL::INT, v_cost, v_current_balance;
    RETURN;
  END IF;

  -- Creer le lead
  INSERT INTO leads (
    organization_id,
    shared_company_id,
    company_name,
    company_siret,
    phone,
    email,
    address_city,
    address_postal_code,
    address_country,
    source,
    status,
    score,
    created_by
  ) VALUES (
    p_org_id,
    p_shared_company_id,
    v_shared_company.company_name,
    v_shared_company.siret,
    v_shared_company.phone,
    v_shared_company.email,
    v_shared_company.address_city,
    v_shared_company.address_postal_code,
    COALESCE(v_shared_company.address_country, 'FR'),
    'base_entreprises',
    'new',
    v_shared_company.quality_score,
    NULL
  ) RETURNING id INTO v_new_lead_id;

  -- Deduire credits
  v_new_balance := v_current_balance - v_cost;
  UPDATE organizations SET credits_balance = v_new_balance WHERE id = p_org_id;

  -- Enregistrer transaction
  INSERT INTO credit_transactions (
    organization_id, type, amount, balance_after, description, reference_type, reference_id
  ) VALUES (
    p_org_id, 'spend', -v_cost, v_new_balance,
    'Deblocage lead: ' || v_shared_company.company_name,
    'lead', v_new_lead_id::TEXT
  );

  -- Enregistrer deblocage
  INSERT INTO unlocked_leads (
    organization_id, shared_company_id, lead_id, credits_spent, unlocked_by
  ) VALUES (
    p_org_id, p_shared_company_id, v_new_lead_id, v_cost, p_user_id
  );

  RETURN QUERY SELECT true, 'Lead debloque avec succes'::TEXT, v_new_lead_id, v_cost, v_new_balance;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public;

-- =============================================
-- 3. get_entity_associations() from 005_associations.sql
-- =============================================
-- Drop to ensure clean replacement
DROP FUNCTION IF EXISTS get_entity_associations(INT, VARCHAR, INT);

CREATE OR REPLACE FUNCTION get_entity_associations(
  p_org_id INT,
  p_entity_type VARCHAR,
  p_entity_id INT
)
RETURNS TABLE (
  id INT,
  related_type VARCHAR,
  related_id INT,
  direction VARCHAR,
  created_by UUID,
  created_at TIMESTAMPTZ
) AS $$
BEGIN
  RETURN QUERY
  -- Outgoing associations (entity is source)
  SELECT
    a.id,
    a.target_type::VARCHAR as related_type,
    a.target_id as related_id,
    'outgoing'::VARCHAR as direction,
    a.created_by,
    a.created_at
  FROM associations a
  WHERE a.organization_id = p_org_id
    AND a.source_type = p_entity_type
    AND a.source_id = p_entity_id

  UNION ALL

  -- Incoming associations (entity is target)
  SELECT
    a.id,
    a.source_type::VARCHAR as related_type,
    a.source_id as related_id,
    'incoming'::VARCHAR as direction,
    a.created_by,
    a.created_at
  FROM associations a
  WHERE a.organization_id = p_org_id
    AND a.target_type = p_entity_type
    AND a.target_id = p_entity_id

  ORDER BY created_at DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public;

-- =============================================
-- 4. increment_template_usage() from 007_message_templates.sql
-- =============================================
CREATE OR REPLACE FUNCTION increment_template_usage(p_template_id INT)
RETURNS VOID AS $$
BEGIN
  UPDATE message_templates
  SET usage_count = usage_count + 1,
      last_used_at = NOW()
  WHERE id = p_template_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public;

-- =============================================
-- 5. get_user_org_id() (no params) from 011_storage_policies.sql
-- NOTE: This is DIFFERENT from get_user_org_id(UUID) in 031
-- =============================================
CREATE OR REPLACE FUNCTION get_user_org_id()
RETURNS INT AS $$
  SELECT organization_id FROM profiles WHERE id = auth.uid()
$$ LANGUAGE sql SECURITY DEFINER STABLE
SET search_path = public;

-- =============================================
-- 6. reorder_sequence_steps() from 016_reorder_steps_function.sql
-- =============================================
CREATE OR REPLACE FUNCTION reorder_sequence_steps(
  p_sequence_id INTEGER,
  p_step_ids INTEGER[]
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_existing_ids INTEGER[];
  v_temp_offset INTEGER := -1000000;
  v_i INTEGER;
  v_user_org_id INTEGER;
  v_sequence_org_id INTEGER;
  v_row_count INTEGER;
BEGIN
  -- Validate: reject null elements in p_step_ids
  IF EXISTS (SELECT 1 FROM unnest(p_step_ids) AS id WHERE id IS NULL) THEN
    RAISE EXCEPTION 'Invalid step IDs: null elements not allowed';
  END IF;

  -- Validate: reject duplicate IDs
  IF (SELECT COUNT(*) FROM unnest(p_step_ids)) != (SELECT COUNT(DISTINCT id) FROM unnest(p_step_ids) AS id) THEN
    RAISE EXCEPTION 'Invalid step IDs: duplicates not allowed';
  END IF;

  -- Verify user belongs to organization that owns the sequence
  SELECT organization_id INTO v_user_org_id
  FROM profiles
  WHERE id = auth.uid();

  -- Lock the sequence row to prevent race conditions with enrollment inserts
  SELECT organization_id INTO v_sequence_org_id
  FROM sequences
  WHERE id = p_sequence_id
  FOR UPDATE;

  IF v_user_org_id IS NULL OR v_sequence_org_id IS NULL OR v_user_org_id != v_sequence_org_id THEN
    RAISE EXCEPTION 'Unauthorized: sequence does not belong to user organization';
  END IF;

  -- Check for active enrollments (safe after parent lock)
  IF EXISTS (
    SELECT 1 FROM sequence_enrollments
    WHERE sequence_id = p_sequence_id
    AND status IN ('active', 'paused')
  ) THEN
    RAISE EXCEPTION 'Cannot reorder steps while enrollments are active. Pause or complete all enrollments first.';
  END IF;

  -- Get existing step IDs for this sequence (with row lock to prevent race conditions)
  SELECT ARRAY_AGG(id ORDER BY id)
  INTO v_existing_ids
  FROM (
    SELECT id FROM sequence_steps
    WHERE sequence_id = p_sequence_id
    FOR UPDATE
  ) locked_rows;

  -- Handle empty sequence case: if both are empty, return successfully
  IF v_existing_ids IS NULL AND (p_step_ids IS NULL OR array_length(p_step_ids, 1) IS NULL) THEN
    RETURN;
  END IF;

  -- Validate: provided IDs must be exact permutation of existing IDs
  IF v_existing_ids IS NULL OR
     array_length(p_step_ids, 1) IS NULL OR
     array_length(p_step_ids, 1) != array_length(v_existing_ids, 1) OR
     NOT (SELECT bool_and(id = ANY(v_existing_ids)) FROM unnest(p_step_ids) AS id) THEN
    RAISE EXCEPTION 'Invalid step IDs: must be exact permutation of sequence steps';
  END IF;

  -- First pass: set temporary negative values to avoid unique constraint
  FOR v_i IN 1..array_length(p_step_ids, 1) LOOP
    UPDATE sequence_steps
    SET step_order = v_temp_offset - v_i
    WHERE id = p_step_ids[v_i]
    AND sequence_id = p_sequence_id;

    GET DIAGNOSTICS v_row_count = ROW_COUNT;
    IF v_row_count = 0 THEN
      RAISE EXCEPTION 'Reorder failed: step % not found or was deleted', p_step_ids[v_i];
    END IF;
  END LOOP;

  -- Second pass: set final positive values
  FOR v_i IN 1..array_length(p_step_ids, 1) LOOP
    UPDATE sequence_steps
    SET step_order = v_i
    WHERE id = p_step_ids[v_i]
    AND sequence_id = p_sequence_id;

    GET DIAGNOSTICS v_row_count = ROW_COUNT;
    IF v_row_count = 0 THEN
      RAISE EXCEPTION 'Reorder failed: step % not found during finalization', p_step_ids[v_i];
    END IF;
  END LOOP;
END;
$$;

-- =============================================
-- 7. close_user_session() from 017_workforce_management.sql
-- =============================================
CREATE OR REPLACE FUNCTION close_user_session(p_user_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_now TIMESTAMPTZ;
BEGIN
  -- Authorization: verify user is closing their own session
  IF auth.uid() != p_user_id THEN
    RAISE EXCEPTION 'Unauthorized: cannot close session for another user';
  END IF;

  -- Acquire per-user advisory lock to prevent race conditions
  PERFORM pg_advisory_xact_lock(hashtext('user_lifecycle'), hashtext(p_user_id::text));

  -- Capture current timestamp once for consistency
  v_now := clock_timestamp();

  -- Close all active sessions for the user
  UPDATE user_sessions
  SET
    ended_at = v_now,
    is_active = FALSE
  WHERE user_id = p_user_id
    AND is_active = TRUE
    AND ended_at IS NULL;

  -- Also close any open presence records
  UPDATE presence_history
  SET ended_at = v_now
  WHERE user_id = p_user_id
    AND ended_at IS NULL;
END;
$$;

-- =============================================
-- 8. log_presence_change() from 017_workforce_management.sql
-- =============================================
-- Drop all possible signatures (PostgreSQL normalizes types)
DROP FUNCTION IF EXISTS log_presence_change(uuid, integer, character varying);
DROP FUNCTION IF EXISTS log_presence_change(UUID, INT, VARCHAR);
DROP FUNCTION IF EXISTS log_presence_change(UUID, INT, VARCHAR(20));

CREATE OR REPLACE FUNCTION log_presence_change(
  p_user_id UUID,
  p_organization_id INT,
  p_new_status VARCHAR(20)
)
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_session_id BIGINT;
  v_new_presence_id BIGINT;
  v_now TIMESTAMPTZ;
BEGIN
  -- Authorization: verify user is changing their own presence
  IF auth.uid() != p_user_id THEN
    RAISE EXCEPTION 'Unauthorized: cannot change presence for another user';
  END IF;

  -- Acquire per-user advisory lock to prevent race conditions
  PERFORM pg_advisory_xact_lock(hashtext('user_lifecycle'), hashtext(p_user_id::text));

  -- Capture current timestamp once for consistency
  v_now := clock_timestamp();

  -- Get current active session in the same organization
  SELECT id INTO v_session_id
  FROM user_sessions
  WHERE user_id = p_user_id
    AND organization_id = p_organization_id
    AND is_active = TRUE
    AND ended_at IS NULL
  ORDER BY started_at DESC
  LIMIT 1;

  -- Close current presence status
  UPDATE presence_history
  SET ended_at = v_now
  WHERE user_id = p_user_id
    AND ended_at IS NULL;

  -- Insert new presence status
  INSERT INTO presence_history (
    user_id,
    organization_id,
    session_id,
    status,
    started_at
  ) VALUES (
    p_user_id,
    p_organization_id,
    v_session_id,
    p_new_status,
    v_now
  )
  RETURNING id INTO v_new_presence_id;

  RETURN v_new_presence_id;
END;
$$;

-- =============================================
-- 9. start_user_session() from 017_workforce_management.sql
-- =============================================
-- Drop all possible signatures to avoid ambiguity
DROP FUNCTION IF EXISTS start_user_session(UUID, INT, VARCHAR, VARCHAR, VARCHAR);
DROP FUNCTION IF EXISTS start_user_session(UUID, INT, VARCHAR(45), VARCHAR(500), VARCHAR(50));

CREATE OR REPLACE FUNCTION start_user_session(
  p_user_id UUID,
  p_organization_id INT,
  p_ip_address VARCHAR(45) DEFAULT NULL,
  p_user_agent VARCHAR(500) DEFAULT NULL,
  p_device_type VARCHAR(50) DEFAULT 'desktop'
)
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_session_id BIGINT;
  v_now TIMESTAMPTZ;
BEGIN
  -- Authorization: verify user is starting their own session
  IF auth.uid() != p_user_id THEN
    RAISE EXCEPTION 'Unauthorized: cannot start session for another user';
  END IF;

  -- Acquire per-user advisory lock to prevent race conditions
  PERFORM pg_advisory_xact_lock(hashtext('user_lifecycle'), hashtext(p_user_id::text));

  -- Capture current timestamp once for consistency
  v_now := clock_timestamp();

  -- Close any existing active sessions first (using same timestamp)
  UPDATE user_sessions
  SET
    ended_at = v_now,
    is_active = FALSE
  WHERE user_id = p_user_id
    AND is_active = TRUE
    AND ended_at IS NULL;

  -- Also close any open presence records
  UPDATE presence_history
  SET ended_at = v_now
  WHERE user_id = p_user_id
    AND ended_at IS NULL;

  -- Create new session
  INSERT INTO user_sessions (
    user_id,
    organization_id,
    started_at,
    is_active,
    ip_address,
    user_agent,
    device_type
  ) VALUES (
    p_user_id,
    p_organization_id,
    v_now,
    TRUE,
    p_ip_address,
    p_user_agent,
    p_device_type
  )
  RETURNING id INTO v_session_id;

  -- Set initial presence to 'available'
  INSERT INTO presence_history (
    user_id,
    organization_id,
    session_id,
    status,
    started_at
  ) VALUES (
    p_user_id,
    p_organization_id,
    v_session_id,
    'available',
    v_now
  );

  RETURN v_session_id;
END;
$$;

-- =============================================
-- 10. get_active_subscription() from 021_billing.sql
-- =============================================
CREATE OR REPLACE FUNCTION get_active_subscription(org_id INT)
RETURNS JSONB AS $$
DECLARE
  result JSONB;
  user_org_id INT;
BEGIN
  -- Auth check: verify caller belongs to the requested org
  SELECT organization_id INTO user_org_id
  FROM profiles WHERE id = auth.uid();

  IF user_org_id IS NULL OR user_org_id != org_id THEN
    RAISE EXCEPTION 'Access denied to organization %', org_id;
  END IF;

  -- Get active/trialing subscription, most recent first (excludes canceled)
  SELECT jsonb_build_object(
    'subscription', row_to_json(s.*),
    'plan', row_to_json(p.*),
    'add_ons', COALESCE((
      SELECT jsonb_agg(row_to_json(a.*))
      FROM subscription_add_ons a
      WHERE a.subscription_id = s.id
    ), '[]'::jsonb)
  ) INTO result
  FROM subscriptions s
  JOIN subscription_plans p ON s.plan_id = p.id
  WHERE s.organization_id = org_id
    AND s.status NOT IN ('canceled')
  ORDER BY s.created_at DESC
  LIMIT 1;

  RETURN COALESCE(result, '{}'::jsonb);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public;

-- =============================================
-- 11. get_current_usage() from 021_billing.sql
-- =============================================
CREATE OR REPLACE FUNCTION get_current_usage(org_id INT)
RETURNS JSONB AS $$
DECLARE
  period_start_ts TIMESTAMPTZ;
  result JSONB;
  user_org_id INT;
BEGIN
  -- Auth check: verify caller belongs to the requested org
  SELECT organization_id INTO user_org_id
  FROM profiles WHERE id = auth.uid();

  IF user_org_id IS NULL OR user_org_id != org_id THEN
    RAISE EXCEPTION 'Access denied to organization %', org_id;
  END IF;

  -- Get current period start from active subscription (excludes canceled)
  SELECT current_period_start INTO period_start_ts
  FROM subscriptions
  WHERE organization_id = org_id AND status NOT IN ('canceled')
  ORDER BY created_at DESC
  LIMIT 1;

  IF period_start_ts IS NULL THEN
    period_start_ts := date_trunc('month', NOW());
  END IF;

  SELECT jsonb_object_agg(metric, value) INTO result
  FROM (
    SELECT metric, SUM(value) as value
    FROM usage_records
    WHERE organization_id = org_id
      AND period_start >= period_start_ts
    GROUP BY metric
  ) sub;

  RETURN COALESCE(result, '{}'::jsonb);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public;

-- =============================================
-- DOCUMENTATION (with explicit signatures)
-- =============================================
COMMENT ON FUNCTION handle_new_user() IS 'Creates profile on user signup - secured with search_path';
COMMENT ON FUNCTION unlock_lead(INT, INT, UUID) IS 'Unlocks a lead atomically - secured with search_path';
COMMENT ON FUNCTION get_entity_associations(INT, VARCHAR, INT) IS 'Gets associations for an entity - secured with search_path';
COMMENT ON FUNCTION increment_template_usage(INT) IS 'Increments template usage counter - secured with search_path';
COMMENT ON FUNCTION get_user_org_id() IS 'Returns org_id for current user (no params) - secured with search_path';
COMMENT ON FUNCTION reorder_sequence_steps(INTEGER, INTEGER[]) IS 'Reorders sequence steps atomically - secured with search_path';
COMMENT ON FUNCTION close_user_session(UUID) IS 'Closes user session - secured with search_path';
COMMENT ON FUNCTION log_presence_change(UUID, INT, VARCHAR) IS 'Logs presence change - secured with search_path';
COMMENT ON FUNCTION start_user_session(UUID, INT, VARCHAR, VARCHAR, VARCHAR) IS 'Starts new user session - secured with search_path';
COMMENT ON FUNCTION get_active_subscription(INT) IS 'Gets active subscription for org - secured with search_path';
COMMENT ON FUNCTION get_current_usage(INT) IS 'Gets usage for current period - secured with search_path';
