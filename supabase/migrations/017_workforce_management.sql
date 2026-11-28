-- Migration: Workforce Management (Sessions & Presence)
-- Tables for tracking user sessions and presence history

-- ============================================================================
-- TABLE: user_sessions
-- Tracks user login sessions with device info and duration
-- ============================================================================
CREATE TABLE IF NOT EXISTS user_sessions (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ended_at TIMESTAMPTZ,
  duration_seconds INT GENERATED ALWAYS AS (
    CASE WHEN ended_at IS NOT NULL
    THEN EXTRACT(EPOCH FROM (ended_at - started_at))::INT
    ELSE NULL END
  ) STORED,
  ip_address VARCHAR(45),
  user_agent VARCHAR(500),
  device_type VARCHAR(50), -- desktop, mobile, tablet
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT check_active_no_end CHECK (NOT (is_active = TRUE AND ended_at IS NOT NULL))
);

-- ============================================================================
-- TABLE: presence_history
-- Tracks user presence status changes over time
-- ============================================================================
CREATE TABLE IF NOT EXISTS presence_history (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  session_id BIGINT REFERENCES user_sessions(id) ON DELETE SET NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('online', 'busy', 'away', 'break', 'do-not-disturb', 'offline')), -- allowed presence statuses
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ended_at TIMESTAMPTZ,
  duration_seconds INT GENERATED ALWAYS AS (
    CASE WHEN ended_at IS NOT NULL
    THEN EXTRACT(EPOCH FROM (ended_at - started_at))::INT
    ELSE NULL END
  ) STORED,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- INDEXES: Performance optimization
-- ============================================================================

-- user_sessions indexes
CREATE INDEX IF NOT EXISTS idx_user_sessions_user_started
  ON user_sessions(user_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_sessions_org_started
  ON user_sessions(organization_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_sessions_active
  ON user_sessions(user_id, is_active) WHERE is_active = TRUE;

-- Partial unique index to prevent duplicate active sessions per user
CREATE UNIQUE INDEX IF NOT EXISTS idx_user_sessions_active_unique
  ON user_sessions(user_id) WHERE is_active = true;

-- presence_history indexes
CREATE INDEX IF NOT EXISTS idx_presence_history_user_started
  ON presence_history(user_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_presence_history_org_status
  ON presence_history(organization_id, status);
CREATE INDEX IF NOT EXISTS idx_presence_history_session
  ON presence_history(session_id) WHERE session_id IS NOT NULL;

-- Partial unique index to prevent duplicate open presence records per user
CREATE UNIQUE INDEX IF NOT EXISTS idx_presence_history_open_unique
  ON presence_history(user_id) WHERE ended_at IS NULL;

-- ============================================================================
-- RLS: Row Level Security Policies
-- ============================================================================

-- Enable RLS
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE presence_history ENABLE ROW LEVEL SECURITY;

-- user_sessions policies
CREATE POLICY "Users can view own sessions"
  ON user_sessions FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Managers can view organization sessions"
  ON user_sessions FOR SELECT
  TO authenticated
  USING (
    organization_id IN (
      SELECT p.organization_id
      FROM profiles p
      JOIN roles r ON p.role_id = r.id
      WHERE p.id = auth.uid()
      AND r.hierarchy_level >= 70
    )
  );

CREATE POLICY "Users can insert own sessions"
  ON user_sessions FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own sessions"
  ON user_sessions FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- presence_history policies
CREATE POLICY "Users can view own presence"
  ON presence_history FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Managers can view organization presence"
  ON presence_history FOR SELECT
  TO authenticated
  USING (
    organization_id IN (
      SELECT p.organization_id
      FROM profiles p
      JOIN roles r ON p.role_id = r.id
      WHERE p.id = auth.uid()
      AND r.hierarchy_level >= 70
    )
  );

CREATE POLICY "Users can insert own presence"
  ON presence_history FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own presence"
  ON presence_history FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- ============================================================================
-- GRANTS: Table permissions for authenticated role
-- ============================================================================
GRANT SELECT ON user_sessions TO authenticated;
GRANT SELECT ON presence_history TO authenticated;

-- ============================================================================
-- FUNCTION: close_user_session
-- Closes the active session for a user
-- ============================================================================
CREATE OR REPLACE FUNCTION close_user_session(p_user_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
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

-- ============================================================================
-- FUNCTION: log_presence_change
-- Logs a presence status change, closing the previous status
-- ============================================================================
CREATE OR REPLACE FUNCTION log_presence_change(
  p_user_id UUID,
  p_organization_id INT,
  p_new_status VARCHAR(20)
)
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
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

-- ============================================================================
-- FUNCTION: start_user_session
-- Creates a new session and sets initial presence
-- ============================================================================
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

  -- Close any open presence records (using same timestamp)
  UPDATE presence_history
  SET ended_at = v_now
  WHERE user_id = p_user_id
    AND ended_at IS NULL;

  -- Create new session
  INSERT INTO user_sessions (
    user_id,
    organization_id,
    ip_address,
    user_agent,
    device_type,
    is_active,
    started_at
  ) VALUES (
    p_user_id,
    p_organization_id,
    p_ip_address,
    p_user_agent,
    p_device_type,
    TRUE,
    v_now
  )
  RETURNING id INTO v_session_id;

  -- Set initial presence to online (will use a new timestamp from log_presence_change)
  PERFORM log_presence_change(p_user_id, p_organization_id, 'online');

  RETURN v_session_id;
END;
$$;

-- Grant execute permissions
GRANT EXECUTE ON FUNCTION close_user_session(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION log_presence_change(UUID, INT, VARCHAR) TO authenticated;
GRANT EXECUTE ON FUNCTION start_user_session(UUID, INT, VARCHAR, VARCHAR, VARCHAR) TO authenticated;
