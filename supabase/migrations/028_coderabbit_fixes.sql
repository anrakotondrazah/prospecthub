-- Migration 028: Booking System Fixes
-- Fixes CodeRabbit review comments on migrations 022 and 023
-- Date: 2026-12-05

-- =====================================================
-- FIX 1: Idempotency key must be scoped to meeting type
-- Prevents cross-meeting-type replay attacks
-- =====================================================

CREATE OR REPLACE FUNCTION create_public_booking(
  p_meeting_type_id UUID,
  p_scheduled_at TIMESTAMPTZ,
  p_booker_name TEXT,
  p_booker_email TEXT,
  p_booker_phone TEXT DEFAULT NULL,
  p_timezone TEXT DEFAULT 'Europe/Paris',
  p_responses JSONB DEFAULT '{}'::jsonb,
  p_notes TEXT DEFAULT NULL,
  p_idempotency_key UUID DEFAULT NULL
)
RETURNS JSONB AS $$
DECLARE
  v_meeting_type meeting_types%ROWTYPE;
  v_booking meeting_bookings%ROWTYPE;
  v_existing_booking meeting_bookings%ROWTYPE;
  v_contact_id INT;
  v_first_name TEXT;
  v_last_name TEXT;
  v_now TIMESTAMPTZ;
  v_buffer_start TIMESTAMPTZ;
  v_buffer_end TIMESTAMPTZ;
  v_slot_exists BOOLEAN;
  v_owner_tz TEXT;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtext('booking_' || p_meeting_type_id::TEXT));

  -- FIX: Check idempotency key SCOPED to meeting type (prevents cross-type replay)
  IF p_idempotency_key IS NOT NULL THEN
    SELECT * INTO v_existing_booking FROM meeting_bookings
    WHERE idempotency_key = p_idempotency_key
      AND meeting_type_id = p_meeting_type_id;

    IF FOUND THEN
      RETURN jsonb_build_object(
        'success', true,
        'booking', jsonb_build_object(
          'id', v_existing_booking.id,
          'scheduled_at', v_existing_booking.scheduled_at,
          'duration', v_existing_booking.duration,
          'status', v_existing_booking.status,
          'requires_confirmation', v_existing_booking.status = 'pending'
        ),
        'idempotent_retry', true
      );
    END IF;
  END IF;

  IF trim(COALESCE(p_booker_name, '')) = '' THEN
    RETURN jsonb_build_object('success', false, 'error', 'Booker name is required');
  END IF;
  IF p_booker_email IS NULL OR p_booker_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
    RETURN jsonb_build_object('success', false, 'error', 'Valid email is required');
  END IF;

  IF p_responses IS NOT NULL THEN
    IF jsonb_typeof(p_responses) != 'object' THEN
      RETURN jsonb_build_object('success', false, 'error', 'Responses must be an object');
    END IF;
    IF pg_column_size(p_responses) > 100000 THEN
      RETURN jsonb_build_object('success', false, 'error', 'Responses too large');
    END IF;
  END IF;

  IF length(COALESCE(p_notes, '')) > 5000 THEN
    RETURN jsonb_build_object('success', false, 'error', 'Notes too long');
  END IF;

  -- Validate timezone is a valid IANA identifier (after idempotency check, before use)
  IF NOT EXISTS (SELECT 1 FROM pg_timezone_names WHERE name = p_timezone) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Invalid timezone');
  END IF;

  SELECT * INTO v_meeting_type FROM meeting_types
  WHERE id = p_meeting_type_id AND is_active = true
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Meeting type not found or inactive');
  END IF;

  SELECT COALESCE(ms.timezone, 'Europe/Paris') INTO v_owner_tz
  FROM meeting_slots ms
  WHERE ms.meeting_type_id = p_meeting_type_id
  LIMIT 1;

  IF v_owner_tz IS NULL THEN
    v_owner_tz := 'Europe/Paris';
  END IF;

  v_now := NOW();

  IF p_scheduled_at < v_now + (COALESCE(v_meeting_type.min_notice, 60) || ' minutes')::INTERVAL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Booking too close to current time');
  END IF;

  IF (p_scheduled_at AT TIME ZONE v_owner_tz)::DATE > (v_now AT TIME ZONE v_owner_tz)::DATE + COALESCE(v_meeting_type.max_days_ahead, 60) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Booking too far in advance');
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM get_available_slots(p_meeting_type_id, (p_scheduled_at AT TIME ZONE p_timezone)::DATE, p_timezone)
    WHERE slot_start = p_scheduled_at
  ) INTO v_slot_exists;

  IF NOT v_slot_exists THEN
    RETURN jsonb_build_object('success', false, 'error', 'Requested time is not within available slots');
  END IF;

  v_buffer_start := p_scheduled_at - (COALESCE(v_meeting_type.buffer_before, 0) || ' minutes')::INTERVAL;
  v_buffer_end := p_scheduled_at + ((v_meeting_type.duration + COALESCE(v_meeting_type.buffer_after, 0)) || ' minutes')::INTERVAL;

  IF EXISTS (
    SELECT 1 FROM meeting_bookings mb
    WHERE mb.meeting_type_id = p_meeting_type_id
      AND mb.status NOT IN ('cancelled')
      AND (
        v_buffer_start < mb.scheduled_at + ((mb.duration + COALESCE(v_meeting_type.buffer_after, 0)) || ' minutes')::INTERVAL
        AND v_buffer_end > mb.scheduled_at - (COALESCE(v_meeting_type.buffer_before, 0) || ' minutes')::INTERVAL
      )
  ) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Time slot no longer available');
  END IF;

  v_first_name := LEFT(split_part(p_booker_name, ' ', 1), 100);
  v_last_name := CASE
    WHEN position(' ' in p_booker_name) > 0
    THEN LEFT(trim(substring(p_booker_name from position(' ' in p_booker_name) + 1)), 100)
    ELSE NULL
  END;

  INSERT INTO leads (organization_id, first_name, last_name, email, phone, source, status)
  VALUES (v_meeting_type.organization_id, v_first_name, v_last_name, p_booker_email, p_booker_phone, 'booking', 'new')
  ON CONFLICT (organization_id, LOWER(email)) DO UPDATE SET
    updated_at = NOW()
  RETURNING id INTO v_contact_id;

  INSERT INTO meeting_bookings (
    meeting_type_id, organization_id, contact_id,
    booker_name, booker_email, booker_phone,
    scheduled_at, duration, timezone,
    location_type, location_details,
    status, responses, notes, idempotency_key
  ) VALUES (
    p_meeting_type_id, v_meeting_type.organization_id, v_contact_id,
    p_booker_name, p_booker_email, p_booker_phone,
    p_scheduled_at, v_meeting_type.duration, p_timezone,
    v_meeting_type.location_type, v_meeting_type.location_details,
    CASE WHEN v_meeting_type.requires_confirmation THEN 'pending' ELSE 'confirmed' END,
    p_responses, p_notes, p_idempotency_key
  ) RETURNING * INTO v_booking;

  RETURN jsonb_build_object(
    'success', true,
    'booking', jsonb_build_object(
      'id', v_booking.id,
      'scheduled_at', v_booking.scheduled_at,
      'duration', v_booking.duration,
      'status', v_booking.status,
      'requires_confirmation', v_meeting_type.requires_confirmation
    )
  );
EXCEPTION WHEN unique_violation OR exclusion_violation THEN
  RETURN jsonb_build_object('success', false, 'error', 'Time slot no longer available');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp;

-- =====================================================
-- FIX 2: Safe delete must lock ALL bookings (including cancelled)
-- Prevents race condition where cancelled booking gets confirmed during delete
-- =====================================================

CREATE OR REPLACE FUNCTION delete_meeting_type_safe(
  p_meeting_type_id UUID,
  p_organization_id INT
)
RETURNS JSONB AS $$
DECLARE
  v_meeting_type meeting_types%ROWTYPE;
  v_has_future_bookings BOOLEAN;
  v_caller_org_id INT;
BEGIN
  SELECT organization_id INTO v_caller_org_id
  FROM profiles
  WHERE id = auth.uid();

  IF v_caller_org_id IS NULL OR v_caller_org_id != p_organization_id THEN
    RETURN jsonb_build_object('success', false, 'error', 'Unauthorized: not a member of this organization');
  END IF;

  PERFORM pg_advisory_xact_lock(hashtext('booking_' || p_meeting_type_id::TEXT));

  SELECT * INTO v_meeting_type
  FROM meeting_types
  WHERE id = p_meeting_type_id AND organization_id = p_organization_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Meeting type not found');
  END IF;

  -- FIX: Lock ALL future bookings (including cancelled) to prevent status changes during delete
  -- Then check only pending/confirmed for the actual decision
  PERFORM 1 FROM meeting_bookings
  WHERE meeting_type_id = p_meeting_type_id
    AND booking_end >= NOW()
  FOR UPDATE;

  SELECT EXISTS (
    SELECT 1 FROM meeting_bookings
    WHERE meeting_type_id = p_meeting_type_id
      AND booking_end >= NOW()
      AND status IN ('pending', 'confirmed')
  ) INTO v_has_future_bookings;

  IF v_has_future_bookings THEN
    RETURN jsonb_build_object('success', false, 'error', 'Cannot delete: future bookings exist');
  END IF;

  DELETE FROM meeting_types
  WHERE id = p_meeting_type_id AND organization_id = p_organization_id;

  RETURN jsonb_build_object('success', true);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp;

-- =====================================================
-- FIX 3: Profile visibility - create a view with limited columns
-- Prevents exposing phone, settings, 2FA flags to org members
-- NOTE: RLS cannot filter columns, only rows. For column-level security,
-- application code should use profile_directory view for member lookups.
-- =====================================================

-- Create a restricted view for org member lookups (safe columns only)
CREATE OR REPLACE VIEW profile_directory AS
SELECT
  id,
  organization_id,
  first_name,
  last_name,
  avatar_url,
  is_active
FROM profiles;

-- Grant access to the view
GRANT SELECT ON profile_directory TO authenticated;

-- RLS policy allows org members to see each other (required for ticket sender names, etc.)
-- Column-level filtering must be done at application layer via profile_directory view
-- Policy unchanged from 023 - apps should migrate to use profile_directory for listings
DROP POLICY IF EXISTS "Org members can view same-org profiles" ON profiles;
CREATE POLICY "Org members can view same-org profiles" ON profiles
  FOR SELECT USING (
    id = auth.uid() OR organization_id = get_current_user_org_id()
  );

-- =====================================================
-- FIX 4: Backfill legacy comments - handle NULL created_at
-- =====================================================

-- Re-run backfill with COALESCE for NULL timestamps
DO $$
DECLARE
  v_migrated_count INT := 0;
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_name = 'ticket_comments' AND table_schema = 'public'
  ) THEN
    INSERT INTO ticket_messages (
      ticket_id,
      sender_id,
      sender_type,
      message,
      is_internal,
      created_at
    )
    SELECT
      tc.ticket_id,
      tc.user_id,
      CASE WHEN tc.user_id IS NULL THEN 'system' ELSE 'agent' END,
      tc.content,
      COALESCE(tc.is_internal, false),
      COALESCE(tc.created_at, NOW())
    FROM ticket_comments tc
    WHERE NOT EXISTS (
      SELECT 1 FROM ticket_messages tm
      WHERE tm.ticket_id = tc.ticket_id
        AND tm.message = tc.content
        AND (tm.created_at = tc.created_at OR (tm.created_at IS NOT NULL AND tc.created_at IS NULL))
    );

    GET DIAGNOSTICS v_migrated_count = ROW_COUNT;

    IF v_migrated_count > 0 THEN
      RAISE NOTICE 'Migrated % additional legacy ticket comments with NULL timestamps', v_migrated_count;
    END IF;
  END IF;
END $$;

-- =====================================================
-- FIX 5: Add unique constraint scoped to meeting type for idempotency
-- This is a more robust solution than just checking in the function
-- Idempotent: safe to run multiple times
-- =====================================================

-- Drop old constraint if exists
ALTER TABLE meeting_bookings DROP CONSTRAINT IF EXISTS meeting_bookings_idempotency_key_unique;

-- Create new scoped constraint only if it doesn't exist (idempotent)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'meeting_bookings_idempotency_scoped_unique'
  ) THEN
    ALTER TABLE meeting_bookings ADD CONSTRAINT meeting_bookings_idempotency_scoped_unique
      UNIQUE (meeting_type_id, idempotency_key);
  END IF;
END $$;
