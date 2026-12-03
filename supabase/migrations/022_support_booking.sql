-- Migration 022: Support & Booking (Tickets + Meetings)
-- Sprint 13: Help Desk + Meeting Scheduler

-- =====================================================
-- TICKETS SYSTEM - EXTENSION (Migration 014 creates base table)
-- NOTE: tickets table created in 014_tickets.sql with different schema
-- This migration adds missing columns and ticket_messages table
-- =====================================================

-- Add missing columns to existing tickets table (from migration 014)
-- Only add if they don't exist to be idempotent
DO $$
BEGIN
  -- Add tags column if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns
                 WHERE table_name = 'tickets' AND column_name = 'tags') THEN
    ALTER TABLE tickets ADD COLUMN tags TEXT[] DEFAULT '{}';
  END IF;

  -- Add custom_fields column if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns
                 WHERE table_name = 'tickets' AND column_name = 'custom_fields') THEN
    ALTER TABLE tickets ADD COLUMN custom_fields JSONB DEFAULT '{}'::jsonb;
  END IF;

  -- Add metadata column if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns
                 WHERE table_name = 'tickets' AND column_name = 'metadata') THEN
    ALTER TABLE tickets ADD COLUMN metadata JSONB DEFAULT '{}'::jsonb;
  END IF;

  -- Add source_id column if missing
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns
                 WHERE table_name = 'tickets' AND column_name = 'source_id') THEN
    ALTER TABLE tickets ADD COLUMN source_id TEXT;
  END IF;
END $$;

-- Unique constraint on leads (organization_id, email) for ON CONFLICT support
-- Case-insensitive email comparison via LOWER()
CREATE UNIQUE INDEX IF NOT EXISTS idx_leads_org_email_unique
ON leads (organization_id, LOWER(email));

-- Ticket messages (conversation thread) - extends ticket_comments from 014
CREATE TABLE IF NOT EXISTS ticket_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id INT NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES profiles(id) ON DELETE SET NULL,

  -- Message content
  sender_type TEXT NOT NULL DEFAULT 'agent' CHECK (sender_type IN ('agent', 'contact', 'system')),
  message TEXT NOT NULL,
  message_html TEXT,

  -- Attachments
  attachments JSONB DEFAULT '[]'::jsonb,

  -- Status
  is_internal BOOLEAN DEFAULT false,
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMPTZ,

  -- Idempotency for retry safety (scoped to ticket + sender)
  idempotency_key UUID,
  CONSTRAINT ticket_messages_idempotency_unique UNIQUE (ticket_id, sender_id, idempotency_key),

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for ticket_messages
CREATE INDEX IF NOT EXISTS idx_ticket_messages_ticket ON ticket_messages(ticket_id);

-- =====================================================
-- MEETINGS SYSTEM (Scheduler)
-- =====================================================

-- Meeting types (like Calendly event types)
CREATE TABLE IF NOT EXISTS meeting_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  owner_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,

  -- Basic info
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT,
  duration INTEGER NOT NULL DEFAULT 30 CHECK (duration >= 1 AND duration <= 480), -- 1 min to 8 hours

  -- Customization
  color TEXT DEFAULT '#7C3AED',
  location_type TEXT DEFAULT 'video' CHECK (location_type IN ('video', 'phone', 'in_person', 'custom')),
  location_details TEXT,

  -- Availability settings
  buffer_before INTEGER DEFAULT 0, -- minutes before meeting
  buffer_after INTEGER DEFAULT 0, -- minutes after meeting
  min_notice INTEGER DEFAULT 60, -- minimum minutes in advance to book
  max_days_ahead INTEGER DEFAULT 60, -- how far in advance can book

  -- Booking settings
  requires_confirmation BOOLEAN DEFAULT false,
  collect_payment BOOLEAN DEFAULT false,
  payment_amount DECIMAL(10,2),

  -- Questions for booker
  questions JSONB DEFAULT '[]'::jsonb,

  -- Status
  is_active BOOLEAN DEFAULT true,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Slug must be globally unique to prevent cross-tenant URL collision
  -- Public booking URL /book/[slug] must resolve to exactly one meeting type
  UNIQUE(slug)
);

-- Meeting availability slots (recurring weekly schedule)
CREATE TABLE IF NOT EXISTS meeting_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meeting_type_id UUID NOT NULL REFERENCES meeting_types(id) ON DELETE CASCADE,

  -- Day of week (0=Sunday, 1=Monday, etc.)
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),

  -- Time range
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,

  -- Timezone
  timezone TEXT DEFAULT 'Europe/Paris',

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CHECK (end_time > start_time)
);

-- Meeting bookings
CREATE TABLE IF NOT EXISTS meeting_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meeting_type_id UUID NOT NULL REFERENCES meeting_types(id) ON DELETE CASCADE,
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,

  -- Booker info (can be existing contact or new)
  -- Note: leads.id is INT, not UUID
  contact_id INT REFERENCES leads(id) ON DELETE SET NULL,
  booker_name TEXT NOT NULL,
  booker_email TEXT NOT NULL,
  booker_phone TEXT,

  -- Meeting details
  scheduled_at TIMESTAMPTZ NOT NULL,
  duration INTEGER NOT NULL CHECK (duration >= 1 AND duration <= 480), -- 1 min to 8 hours
  timezone TEXT NOT NULL,
  -- End time maintained by trigger (GENERATED ALWAYS not usable: TIMESTAMPTZ + interval is not immutable)
  booking_end TIMESTAMPTZ NOT NULL,
  -- Range column for exclusion constraint (maintained by trigger, not GENERATED - tstzrange is STABLE)
  booking_range tstzrange,

  -- Location
  location_type TEXT NOT NULL,
  location_details TEXT,
  meeting_url TEXT, -- for video calls

  -- Status
  status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed', 'no_show')),
  cancelled_at TIMESTAMPTZ,
  cancellation_reason TEXT,

  -- Responses to questions
  responses JSONB DEFAULT '{}'::jsonb,

  -- Notes
  notes TEXT,
  internal_notes TEXT,

  -- Reminders
  reminder_sent_at TIMESTAMPTZ,

  -- Calendar sync
  google_event_id TEXT,
  outlook_event_id TEXT,

  -- Idempotency key for retry safety (client-generated UUID)
  -- Prevents duplicate bookings when retrying after network failure
  idempotency_key UUID,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Unique constraint on idempotency_key (nullable, so only enforced when set)
  CONSTRAINT meeting_bookings_idempotency_key_unique UNIQUE (idempotency_key)
);

-- Date overrides (block specific dates or modify hours)
CREATE TABLE IF NOT EXISTS meeting_date_overrides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meeting_type_id UUID NOT NULL REFERENCES meeting_types(id) ON DELETE CASCADE,

  override_date DATE NOT NULL,

  -- Either block the whole day or set custom hours
  is_blocked BOOLEAN DEFAULT false,
  start_time TIME,
  end_time TIME,

  reason TEXT,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  UNIQUE(meeting_type_id, override_date)
);

-- Indexes for meetings
CREATE INDEX IF NOT EXISTS idx_meeting_types_org ON meeting_types(organization_id);
CREATE INDEX IF NOT EXISTS idx_meeting_types_slug ON meeting_types(organization_id, slug);
CREATE INDEX IF NOT EXISTS idx_meeting_slots_type ON meeting_slots(meeting_type_id);
CREATE INDEX IF NOT EXISTS idx_meeting_bookings_type ON meeting_bookings(meeting_type_id);
CREATE INDEX IF NOT EXISTS idx_meeting_bookings_scheduled ON meeting_bookings(scheduled_at);
CREATE INDEX IF NOT EXISTS idx_meeting_bookings_contact ON meeting_bookings(contact_id);

-- =====================================================
-- RLS POLICIES
-- =====================================================

-- Note: tickets RLS already enabled in migration 014
ALTER TABLE ticket_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE meeting_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE meeting_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE meeting_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE meeting_date_overrides ENABLE ROW LEVEL SECURITY;

-- Drop existing policies to avoid conflicts (idempotent)
DROP POLICY IF EXISTS "Ticket messages viewable by org members" ON ticket_messages;
DROP POLICY IF EXISTS "Ticket messages manageable by org members" ON ticket_messages;
DROP POLICY IF EXISTS "Ticket messages insertable by org agents" ON ticket_messages;
DROP POLICY IF EXISTS "Ticket messages updatable by org members" ON ticket_messages;

-- Ticket messages: SELECT for org members
CREATE POLICY "Ticket messages viewable by org members" ON ticket_messages
  FOR SELECT USING (
    ticket_id IN (
      SELECT id FROM tickets
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

-- Ticket messages: INSERT - must be sender and belong to org
-- Prevents forging messages as another user
CREATE POLICY "Ticket messages insertable by org agents" ON ticket_messages
  FOR INSERT WITH CHECK (
    sender_id = auth.uid()
    AND sender_type = 'agent'
    AND ticket_id IN (
      SELECT id FROM tickets
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

-- Ticket messages: UPDATE - only allow is_read/read_at updates
-- Use a trigger to protect immutable columns (RLS cannot compare OLD vs NEW)
CREATE POLICY "Ticket messages updatable by org members" ON ticket_messages
  FOR UPDATE USING (
    ticket_id IN (
      SELECT id FROM tickets
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

-- Trigger to prevent changes to immutable columns in ticket_messages
-- Note: sender_id can transition to NULL (via FK ON DELETE SET NULL when profile deleted)
-- but cannot be reassigned to a different user
CREATE OR REPLACE FUNCTION protect_ticket_message_immutable_columns()
RETURNS TRIGGER AS $$
BEGIN
  -- Allow sender_id to become NULL (profile deletion), block reassignment to different user
  IF NEW.sender_id IS DISTINCT FROM OLD.sender_id AND NEW.sender_id IS NOT NULL THEN
    RAISE EXCEPTION 'Cannot reassign sender_id to another user';
  END IF;
  IF NEW.sender_type IS DISTINCT FROM OLD.sender_type THEN
    RAISE EXCEPTION 'Cannot change sender_type';
  END IF;
  IF NEW.message IS DISTINCT FROM OLD.message THEN
    RAISE EXCEPTION 'Cannot change message content';
  END IF;
  IF NEW.ticket_id IS DISTINCT FROM OLD.ticket_id THEN
    RAISE EXCEPTION 'Cannot change ticket_id';
  END IF;
  -- Protect is_internal flag and creation timestamp
  IF NEW.is_internal IS DISTINCT FROM OLD.is_internal THEN
    RAISE EXCEPTION 'Cannot change is_internal flag';
  END IF;
  IF NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'Cannot change created_at timestamp';
  END IF;
  -- Protect idempotency_key (immutable once set)
  IF OLD.idempotency_key IS NOT NULL AND NEW.idempotency_key IS DISTINCT FROM OLD.idempotency_key THEN
    RAISE EXCEPTION 'Cannot change idempotency_key';
  END IF;
  -- Protect message_html (same as message content)
  IF NEW.message_html IS DISTINCT FROM OLD.message_html THEN
    RAISE EXCEPTION 'Cannot change message_html';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_protect_ticket_message_immutable ON ticket_messages;
CREATE TRIGGER trigger_protect_ticket_message_immutable
  BEFORE UPDATE ON ticket_messages
  FOR EACH ROW
  EXECUTE FUNCTION protect_ticket_message_immutable_columns();

-- Drop existing meeting policies to avoid conflicts
DROP POLICY IF EXISTS "Meeting types viewable by org members" ON meeting_types;
DROP POLICY IF EXISTS "Meeting types manageable by org members" ON meeting_types;
DROP POLICY IF EXISTS "Meeting slots viewable by org members" ON meeting_slots;
DROP POLICY IF EXISTS "Meeting slots manageable by org members" ON meeting_slots;
DROP POLICY IF EXISTS "Meeting bookings viewable by org members" ON meeting_bookings;
DROP POLICY IF EXISTS "Meeting bookings manageable by org members" ON meeting_bookings;
DROP POLICY IF EXISTS "Meeting bookings creatable by anyone" ON meeting_bookings;
DROP POLICY IF EXISTS "Date overrides viewable by org members" ON meeting_date_overrides;
DROP POLICY IF EXISTS "Date overrides manageable by org members" ON meeting_date_overrides;

-- Meeting types: org members can manage, public can view active ones
CREATE POLICY "Meeting types viewable by org members" ON meeting_types
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
  );

-- Allow public to view active meeting types (for booking page)
CREATE POLICY "Meeting types viewable by public when active" ON meeting_types
  FOR SELECT USING (is_active = true);

-- Grant SELECT to anon role for public booking page (required for RLS policy to work)
GRANT SELECT ON meeting_types TO anon;
GRANT SELECT ON meeting_slots TO anon;
GRANT SELECT ON meeting_date_overrides TO anon;

-- Split into separate policies: INSERT and UPDATE only (no DELETE via RLS)
-- DELETE must go through delete_meeting_type_safe function which checks for future bookings
CREATE POLICY "Meeting types insertable by org members" ON meeting_types
  FOR INSERT WITH CHECK (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
  );

CREATE POLICY "Meeting types updatable by org members" ON meeting_types
  FOR UPDATE USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
  );

-- Meeting slots: same as meeting types (public needs to see for booking)
CREATE POLICY "Meeting slots viewable by org members" ON meeting_slots
  FOR SELECT USING (
    meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

-- Allow public to view slots for active meeting types
CREATE POLICY "Meeting slots viewable by public" ON meeting_slots
  FOR SELECT USING (
    meeting_type_id IN (SELECT id FROM meeting_types WHERE is_active = true)
  );

-- Split into separate policies: INSERT, UPDATE, DELETE (slots don't have booking dependency)
CREATE POLICY "Meeting slots insertable by org members" ON meeting_slots
  FOR INSERT WITH CHECK (
    meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "Meeting slots updatable by org members" ON meeting_slots
  FOR UPDATE USING (
    meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "Meeting slots deletable by org members" ON meeting_slots
  FOR DELETE USING (
    meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

-- Meeting bookings: org members can view/manage
-- SECURITY: No public INSERT policy - bookings created via API route with SECURITY DEFINER function
-- SECURITY: Verifies org via meeting_type AND direct organization_id to prevent cross-tenant data
CREATE POLICY "Meeting bookings viewable by org members" ON meeting_bookings
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    AND meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

-- Split into separate policies for bookings (UPDATE for status changes, DELETE for cancellations)
CREATE POLICY "Meeting bookings updatable by org members" ON meeting_bookings
  FOR UPDATE USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    AND meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "Meeting bookings deletable by org members" ON meeting_bookings
  FOR DELETE USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    AND meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

-- Date overrides: same as meeting types
CREATE POLICY "Date overrides viewable by org members" ON meeting_date_overrides
  FOR SELECT USING (
    meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

-- Split into separate policies for date overrides
CREATE POLICY "Date overrides insertable by org members" ON meeting_date_overrides
  FOR INSERT WITH CHECK (
    meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "Date overrides updatable by org members" ON meeting_date_overrides
  FOR UPDATE USING (
    meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "Date overrides deletable by org members" ON meeting_date_overrides
  FOR DELETE USING (
    meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Enable btree_gist for exclusion constraints
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- Add exclusion constraint to prevent double booking (race condition protection)
-- This runs at DB level, so even concurrent INSERTs cannot overlap
-- Uses booking_range column (maintained by trigger) to avoid STABLE function in index
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'meeting_bookings_no_overlap'
  ) THEN
    ALTER TABLE meeting_bookings
    ADD CONSTRAINT meeting_bookings_no_overlap
    EXCLUDE USING gist (
      meeting_type_id WITH =,
      booking_range WITH &&
    ) WHERE (status NOT IN ('cancelled'));
  END IF;
END $$;

-- Get available slots for a meeting type on a specific date
-- Returns individual bookable slots, not ranges
CREATE OR REPLACE FUNCTION get_available_slots(
  p_meeting_type_id UUID,
  p_date DATE,
  p_timezone TEXT DEFAULT 'Europe/Paris'
)
RETURNS TABLE (
  slot_start TIMESTAMPTZ,
  slot_end TIMESTAMPTZ
) AS $$
DECLARE
  v_meeting_type meeting_types%ROWTYPE;
  v_day_of_week INTEGER;
  v_override meeting_date_overrides%ROWTYPE;
  v_now TIMESTAMPTZ;
  v_min_booking_time TIMESTAMPTZ;
  v_max_booking_date DATE;
BEGIN
  -- Get meeting type with all settings
  SELECT * INTO v_meeting_type FROM meeting_types WHERE id = p_meeting_type_id;

  IF NOT FOUND OR v_meeting_type.is_active IS NOT TRUE THEN
    RETURN;
  END IF;

  -- Use NOW() directly (TIMESTAMPTZ) for UTC-based comparisons
  -- Timezone conversion happens when displaying/filtering slots, not for cutoff calculation
  v_now := NOW();

  -- Calculate min booking time (now + min_notice minutes)
  v_min_booking_time := v_now + (COALESCE(v_meeting_type.min_notice, 60) || ' minutes')::INTERVAL;

  -- Calculate max booking date (today in requested timezone + max_days_ahead)
  v_max_booking_date := ((v_now AT TIME ZONE p_timezone)::DATE) + COALESCE(v_meeting_type.max_days_ahead, 60);

  -- Check if requested date is within booking window
  IF p_date < (v_now AT TIME ZONE p_timezone)::DATE OR p_date > v_max_booking_date THEN
    RETURN;
  END IF;

  -- Check if date is blocked by override
  SELECT * INTO v_override
  FROM meeting_date_overrides
  WHERE meeting_type_id = p_meeting_type_id AND override_date = p_date;

  IF FOUND THEN
    -- Blocked day: return no slots
    IF v_override.is_blocked THEN
      RETURN;
    END IF;

    -- Custom hours override: require BOTH start_time AND end_time
    -- An override with only one time is invalid; treat as no change
    IF (v_override.start_time IS NOT NULL AND v_override.end_time IS NULL) OR
       (v_override.start_time IS NULL AND v_override.end_time IS NOT NULL) THEN
      -- Invalid partial override: ignore it and use recurring slots
      v_override := NULL;
    END IF;

    -- Validate that start_time < end_time if both are set
    -- Check fields directly (not v_override IS NOT NULL which fails if any field is NULL)
    IF v_override.start_time IS NOT NULL AND v_override.end_time IS NOT NULL AND
       v_override.start_time >= v_override.end_time THEN
      -- Invalid time range: ignore override
      v_override := NULL;
    END IF;
  END IF;

  v_day_of_week := EXTRACT(DOW FROM p_date)::INTEGER;

  -- Generate individual slots based on duration
  -- Excludes booked times with buffer consideration
  RETURN QUERY
  WITH RECURSIVE
  -- Get availability windows for this day (from slots or override)
  -- UNION handles two cases:
  -- 1. Recurring slots (optionally modified by override)
  -- 2. Custom override with no recurring slot for that day
  availability_windows AS (
    -- Case 1: Recurring slots for this day of week (may be modified by override)
    -- Include recurring slots when: no override, reason-only override, or custom-time override
    -- The CASE handles time replacement when override has custom times
    SELECT
      CASE
        WHEN v_override.start_time IS NOT NULL THEN v_override.start_time
        ELSE ms.start_time
      END AS window_start,
      CASE
        WHEN v_override.end_time IS NOT NULL THEN v_override.end_time
        ELSE ms.end_time
      END AS window_end,
      COALESCE(ms.timezone, p_timezone) AS tz
    FROM meeting_slots ms
    WHERE ms.meeting_type_id = p_meeting_type_id
      AND ms.day_of_week = v_day_of_week

    UNION ALL

    -- Case 2: Custom override for a day with no recurring slot
    -- Generates slots from override times directly
    -- Use meeting owner's timezone (from any existing slot) instead of visitor's timezone
    SELECT
      v_override.start_time AS window_start,
      v_override.end_time AS window_end,
      COALESCE(
        (SELECT ms.timezone FROM meeting_slots ms WHERE ms.meeting_type_id = p_meeting_type_id LIMIT 1),
        'Europe/Paris'
      ) AS tz
    WHERE v_override.id IS NOT NULL
      AND NOT v_override.is_blocked
      AND v_override.start_time IS NOT NULL
      AND v_override.end_time IS NOT NULL
      AND NOT EXISTS (
        SELECT 1 FROM meeting_slots ms
        WHERE ms.meeting_type_id = p_meeting_type_id
          AND ms.day_of_week = v_day_of_week
      )
  ),
  -- Generate individual time slots within windows
  -- naive_slot tracks the expected local time to detect DST gaps
  slot_times AS (
    SELECT
      (p_date + aw.window_start) AT TIME ZONE aw.tz AS slot_time,
      (p_date + aw.window_start)::timestamp AS naive_slot,
      (p_date + aw.window_end) AT TIME ZONE aw.tz AS window_end_time,
      aw.tz
    FROM availability_windows aw

    UNION ALL

    SELECT
      -- Generate on local grid, then convert to TIMESTAMPTZ
      -- This ensures DST transitions are handled correctly:
      -- If new naive_slot falls in a DST gap, conversion shifts it forward,
      -- and the validation below (lines 631-634) will reject it
      ((st.naive_slot + (v_meeting_type.duration || ' minutes')::INTERVAL) AT TIME ZONE st.tz),
      st.naive_slot + (v_meeting_type.duration || ' minutes')::INTERVAL,
      st.window_end_time,
      st.tz
    FROM slot_times st
    WHERE ((st.naive_slot + (v_meeting_type.duration || ' minutes')::INTERVAL) AT TIME ZONE st.tz) + (v_meeting_type.duration || ' minutes')::INTERVAL <= st.window_end_time
  ),
  -- Get booked times with buffers for this meeting type
  -- No date prefilter: the exact overlap check at lines 463-467 handles all cases
  -- including overnight bookings and buffer overlaps on adjacent days
  booked_times AS (
    SELECT
      mb.scheduled_at - (COALESCE(v_meeting_type.buffer_before, 0) || ' minutes')::INTERVAL AS blocked_start,
      mb.scheduled_at + ((mb.duration + COALESCE(v_meeting_type.buffer_after, 0)) || ' minutes')::INTERVAL AS blocked_end
    FROM meeting_bookings mb
    WHERE mb.meeting_type_id = p_meeting_type_id
      AND mb.status NOT IN ('cancelled')
  )
  SELECT DISTINCT
    st.slot_time AS slot_start,
    st.slot_time + (v_meeting_type.duration || ' minutes')::INTERVAL AS slot_end
  FROM slot_times st
  WHERE
    -- Slot must be in future (respecting min_notice)
    st.slot_time >= v_min_booking_time
    -- Slot must end before window closes
    AND st.slot_time + (v_meeting_type.duration || ' minutes')::INTERVAL <= st.window_end_time
    -- Filter out DST spring-forward gaps: slot_start local time must match expected naive time
    -- When a slot falls in a DST gap (e.g., 02:15 on March 28, 2027 Europe/Paris),
    -- PostgreSQL silently shifts it forward, causing local time mismatch
    AND (st.slot_time AT TIME ZONE st.tz)::timestamp = st.naive_slot
    -- Also verify slot_end doesn't fall in a DST gap
    AND ((st.slot_time + (v_meeting_type.duration || ' minutes')::INTERVAL) AT TIME ZONE st.tz)::timestamp
        = st.naive_slot + (v_meeting_type.duration || ' minutes')::INTERVAL
    -- No overlap with booked times (including buffers on BOTH sides for consistency with commit)
    -- This ensures listing shows only slots that commit will accept
    AND NOT EXISTS (
      SELECT 1 FROM booked_times bt
      WHERE (st.slot_time - (COALESCE(v_meeting_type.buffer_before, 0) || ' minutes')::INTERVAL) < bt.blocked_end
        AND (st.slot_time + ((v_meeting_type.duration + COALESCE(v_meeting_type.buffer_after, 0)) || ' minutes')::INTERVAL) > bt.blocked_start
    )
  ORDER BY st.slot_time;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp;

-- Function to create booking with conflict check (atomic, for public API)
-- p_idempotency_key: Optional client-generated UUID to prevent duplicate bookings on retry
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
  v_contact_id INT;  -- leads.id is INT, not UUID
  v_first_name TEXT;
  v_last_name TEXT;
  v_now TIMESTAMPTZ;
  v_buffer_start TIMESTAMPTZ;
  v_buffer_end TIMESTAMPTZ;
  v_slot_exists BOOLEAN;
  v_owner_tz TEXT;
BEGIN
  -- Lock to prevent race conditions
  PERFORM pg_advisory_xact_lock(hashtext('booking_' || p_meeting_type_id::TEXT));

  -- Check for existing booking with same idempotency key (retry detection)
  IF p_idempotency_key IS NOT NULL THEN
    SELECT * INTO v_existing_booking FROM meeting_bookings
    WHERE idempotency_key = p_idempotency_key;

    IF FOUND THEN
      -- Return existing booking (idempotent retry)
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

  -- Defense-in-depth: validate booker inputs (API validates with Zod, but RPC can be called directly)
  IF trim(COALESCE(p_booker_name, '')) = '' THEN
    RETURN jsonb_build_object('success', false, 'error', 'Booker name is required');
  END IF;
  IF p_booker_email IS NULL OR p_booker_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
    RETURN jsonb_build_object('success', false, 'error', 'Valid email is required');
  END IF;

  -- Validate timezone is known to PostgreSQL (prevents AT TIME ZONE errors)
  IF NOT EXISTS (SELECT 1 FROM pg_timezone_names WHERE name = p_timezone) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Unknown timezone: ' || p_timezone);
  END IF;

  -- Validate responses JSONB to prevent XSS and abuse (RPC can bypass API validation)
  IF p_responses IS NOT NULL THEN
    IF jsonb_typeof(p_responses) != 'object' THEN
      RETURN jsonb_build_object('success', false, 'error', 'Responses must be an object');
    END IF;
    IF pg_column_size(p_responses) > 100000 THEN
      RETURN jsonb_build_object('success', false, 'error', 'Responses too large');
    END IF;
  END IF;

  -- Validate notes length (API limits to 5000, enforce here too)
  IF length(COALESCE(p_notes, '')) > 5000 THEN
    RETURN jsonb_build_object('success', false, 'error', 'Notes too long');
  END IF;

  -- Get meeting type with row lock to prevent duration changes during booking
  -- This ensures get_available_slots and the insert use the same duration value
  SELECT * INTO v_meeting_type FROM meeting_types
  WHERE id = p_meeting_type_id AND is_active = true
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Meeting type not found or inactive');
  END IF;

  -- Get owner's timezone from meeting slots (for date calculations)
  -- This ensures cross-timezone bookings near midnight work correctly
  SELECT COALESCE(ms.timezone, 'Europe/Paris') INTO v_owner_tz
  FROM meeting_slots ms
  WHERE ms.meeting_type_id = p_meeting_type_id
  LIMIT 1;

  IF v_owner_tz IS NULL THEN
    v_owner_tz := 'Europe/Paris';
  END IF;

  v_now := NOW();

  -- Validate min_notice
  IF p_scheduled_at < v_now + (COALESCE(v_meeting_type.min_notice, 60) || ' minutes')::INTERVAL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Booking too close to current time');
  END IF;

  -- Validate max_days_ahead (use owner's timezone for date comparison)
  IF (p_scheduled_at AT TIME ZONE v_owner_tz)::DATE > (v_now AT TIME ZONE v_owner_tz)::DATE + COALESCE(v_meeting_type.max_days_ahead, 60) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Booking too far in advance');
  END IF;

  -- Validate that the requested time is within an available slot
  -- This prevents booking at times outside configured availability
  -- Use BOOKER's timezone (p_timezone) to derive date - same timezone used by frontend listing
  -- This ensures consistency: what the booker sees in listing matches what validation accepts
  SELECT EXISTS (
    SELECT 1 FROM get_available_slots(p_meeting_type_id, (p_scheduled_at AT TIME ZONE p_timezone)::DATE, p_timezone)
    WHERE slot_start = p_scheduled_at
  ) INTO v_slot_exists;

  IF NOT v_slot_exists THEN
    RETURN jsonb_build_object('success', false, 'error', 'Requested time is not within available slots');
  END IF;

  -- Calculate buffer window
  v_buffer_start := p_scheduled_at - (COALESCE(v_meeting_type.buffer_before, 0) || ' minutes')::INTERVAL;
  v_buffer_end := p_scheduled_at + ((v_meeting_type.duration + COALESCE(v_meeting_type.buffer_after, 0)) || ' minutes')::INTERVAL;

  -- Check for conflicts (including buffers)
  IF EXISTS (
    SELECT 1 FROM meeting_bookings mb
    WHERE mb.meeting_type_id = p_meeting_type_id
      AND mb.status NOT IN ('cancelled')
      AND (
        -- New booking overlaps with existing (with buffers)
        v_buffer_start < mb.scheduled_at + ((mb.duration + COALESCE(v_meeting_type.buffer_after, 0)) || ' minutes')::INTERVAL
        AND v_buffer_end > mb.scheduled_at - (COALESCE(v_meeting_type.buffer_before, 0) || ' minutes')::INTERVAL
      )
  ) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Time slot no longer available');
  END IF;

  -- Parse name and truncate to fit lead columns (100 chars max)
  -- Only extract last name if there is a space separator (single-word names like "Cher" should have NULL last_name)
  v_first_name := LEFT(split_part(p_booker_name, ' ', 1), 100);
  v_last_name := CASE
    WHEN position(' ' in p_booker_name) > 0
    THEN LEFT(trim(substring(p_booker_name from position(' ' in p_booker_name) + 1)), 100)
    ELSE NULL
  END;

  -- Find or create contact using ON CONFLICT for atomicity
  -- The unique index idx_leads_org_email_unique on (organization_id, LOWER(email))
  -- ensures no duplicates even under concurrent requests
  INSERT INTO leads (organization_id, first_name, last_name, email, phone, source, status)
  VALUES (v_meeting_type.organization_id, v_first_name, v_last_name, p_booker_email, p_booker_phone, 'booking', 'new')
  ON CONFLICT (organization_id, LOWER(email)) DO UPDATE SET
    updated_at = NOW()
  RETURNING id INTO v_contact_id;

  -- Create booking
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
      'requires_confirmation', (v_booking.status = 'pending')
    )
  );
EXCEPTION WHEN unique_violation OR exclusion_violation THEN
  -- Exclusion constraint or unique constraint triggered (race condition)
  RETURN jsonb_build_object('success', false, 'error', 'Time slot no longer available');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp;

-- =====================================================
-- BOOKING_END TRIGGER (maintains computed end time)
-- =====================================================

-- Function to compute booking_end and booking_range from scheduled_at + duration
CREATE OR REPLACE FUNCTION compute_booking_end()
RETURNS TRIGGER AS $$
BEGIN
  NEW.booking_end := NEW.scheduled_at + (NEW.duration * INTERVAL '1 minute');
  NEW.booking_range := tstzrange(NEW.scheduled_at, NEW.booking_end);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to maintain booking_end and booking_range on INSERT and UPDATE
-- Includes booking_end and booking_range in column list to prevent direct manipulation
DROP TRIGGER IF EXISTS trg_compute_booking_end ON meeting_bookings;
CREATE TRIGGER trg_compute_booking_end
  BEFORE INSERT OR UPDATE OF scheduled_at, duration, booking_end, booking_range ON meeting_bookings
  FOR EACH ROW EXECUTE FUNCTION compute_booking_end();

-- =====================================================
-- SAFE DELETE FUNCTION (prevents race condition)
-- =====================================================

-- Atomically check for future bookings and delete meeting type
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
  -- SECURITY: Verify caller belongs to the specified organization
  -- This prevents cross-tenant deletion via direct RPC even with valid IDs
  SELECT organization_id INTO v_caller_org_id
  FROM profiles
  WHERE id = auth.uid();

  IF v_caller_org_id IS NULL OR v_caller_org_id != p_organization_id THEN
    RETURN jsonb_build_object('success', false, 'error', 'Unauthorized: not a member of this organization');
  END IF;

  -- Use same advisory lock as create_public_booking to serialize with booking creation
  PERFORM pg_advisory_xact_lock(hashtext('booking_' || p_meeting_type_id::TEXT));

  -- Lock the meeting type row to prevent concurrent modifications
  SELECT * INTO v_meeting_type
  FROM meeting_types
  WHERE id = p_meeting_type_id AND organization_id = p_organization_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Meeting type not found');
  END IF;

  -- Lock and check active bookings (including in-progress ones)
  -- The advisory lock prevents concurrent booking creation
  -- FOR UPDATE on the bookings prevents concurrent status changes (confirm/cancel)
  -- This serializes deletion with any booking status change
  -- Use booking_end instead of scheduled_at to protect ongoing meetings
  SELECT EXISTS (
    SELECT 1 FROM meeting_bookings
    WHERE meeting_type_id = p_meeting_type_id
      AND booking_end >= NOW()
      AND status IN ('pending', 'confirmed')
    FOR UPDATE
  ) INTO v_has_future_bookings;

  IF v_has_future_bookings THEN
    RETURN jsonb_build_object('success', false, 'error', 'Cannot delete: future bookings exist');
  END IF;

  -- Safe to delete (cascade handles slots and past bookings)
  DELETE FROM meeting_types
  WHERE id = p_meeting_type_id AND organization_id = p_organization_id;

  RETURN jsonb_build_object('success', true);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp;

-- =====================================================
-- FUNCTION PERMISSIONS (CRITICAL SECURITY)
-- =====================================================
-- Revoke default public execute and grant only to appropriate roles
-- This prevents direct RPC access to privileged functions

-- get_available_slots: Public booking page needs this
REVOKE EXECUTE ON FUNCTION get_available_slots FROM PUBLIC;
GRANT EXECUTE ON FUNCTION get_available_slots TO anon, authenticated;

-- create_public_booking: Public booking page needs this
REVOKE EXECUTE ON FUNCTION create_public_booking FROM PUBLIC;
GRANT EXECUTE ON FUNCTION create_public_booking TO anon, authenticated;

-- delete_meeting_type_safe: ONLY authenticated users (via API route with session check)
-- This is CRITICAL: prevents cross-tenant deletion via direct RPC
REVOKE EXECUTE ON FUNCTION delete_meeting_type_safe FROM PUBLIC;
GRANT EXECUTE ON FUNCTION delete_meeting_type_safe TO authenticated;

-- =====================================================
-- UPDATED_AT TRIGGERS
-- =====================================================

CREATE TRIGGER update_tickets_updated_at
  BEFORE UPDATE ON tickets
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_meeting_types_updated_at
  BEFORE UPDATE ON meeting_types
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_meeting_bookings_updated_at
  BEFORE UPDATE ON meeting_bookings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- MIGRATE LEGACY TICKET_COMMENTS TO TICKET_MESSAGES
-- =====================================================
-- This copies existing ticket_comments to the new ticket_messages table
-- The old table is preserved for backwards compatibility but new code uses ticket_messages

DO $$
DECLARE
  v_migrated_count INT := 0;
BEGIN
  -- Only migrate if ticket_comments table exists and has data
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_name = 'ticket_comments' AND table_schema = 'public'
  ) THEN
    -- Insert legacy comments into ticket_messages (only if not already migrated)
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
      tc.created_at
    FROM ticket_comments tc
    WHERE NOT EXISTS (
      -- Avoid duplicates by checking if message with same content and time exists
      SELECT 1 FROM ticket_messages tm
      WHERE tm.ticket_id = tc.ticket_id
        AND tm.message = tc.content
        AND tm.created_at = tc.created_at
    );

    GET DIAGNOSTICS v_migrated_count = ROW_COUNT;

    IF v_migrated_count > 0 THEN
      RAISE NOTICE 'Migrated % legacy ticket comments to ticket_messages', v_migrated_count;
    END IF;
  END IF;
END $$;

-- =====================================================
-- ADDITIONAL SECURITY FIXES (CodeRabbit Sprint 13)
-- =====================================================

-- Force created_at to NOW() on ticket_messages insert (prevent antidating)
CREATE OR REPLACE FUNCTION force_ticket_message_created_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.created_at := NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_force_ticket_message_created_at ON ticket_messages;
CREATE TRIGGER trigger_force_ticket_message_created_at
  BEFORE INSERT ON ticket_messages
  FOR EACH ROW
  EXECUTE FUNCTION force_ticket_message_created_at();

-- Cross-owner exclusion constraint: prevent double-booking across meeting types with same owner
-- Uses owner_id from meeting_types to check conflicts across all meeting types for same owner
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'meeting_bookings_owner_no_overlap'
  ) THEN
    -- First add owner_id column if not exists (denormalized for exclusion constraint)
    IF NOT EXISTS (
      SELECT 1 FROM information_schema.columns
      WHERE table_name = 'meeting_bookings' AND column_name = 'owner_id'
    ) THEN
      ALTER TABLE meeting_bookings ADD COLUMN owner_id UUID;

      -- Backfill existing rows
      UPDATE meeting_bookings mb
      SET owner_id = mt.owner_id
      FROM meeting_types mt
      WHERE mb.meeting_type_id = mt.id AND mb.owner_id IS NULL;
    END IF;

    -- Add exclusion constraint on owner_id + booking_range
    ALTER TABLE meeting_bookings
    ADD CONSTRAINT meeting_bookings_owner_no_overlap
    EXCLUDE USING gist (
      owner_id WITH =,
      booking_range WITH &&
    ) WHERE (status NOT IN ('cancelled') AND owner_id IS NOT NULL);
  END IF;
END $$;

-- Trigger to maintain owner_id on insert AND update (prevent bypass via NULL)
CREATE OR REPLACE FUNCTION set_booking_owner_id()
RETURNS TRIGGER AS $$
BEGIN
  -- Always derive owner_id from meeting_type, never trust client value
  SELECT owner_id INTO NEW.owner_id
  FROM meeting_types
  WHERE id = NEW.meeting_type_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_set_booking_owner_id ON meeting_bookings;
CREATE TRIGGER trigger_set_booking_owner_id
  BEFORE INSERT OR UPDATE ON meeting_bookings
  FOR EACH ROW
  EXECUTE FUNCTION set_booking_owner_id();
