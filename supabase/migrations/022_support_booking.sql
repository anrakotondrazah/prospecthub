-- Migration 022: Support & Booking (Tickets + Meetings)
-- Sprint 13: Help Desk + Meeting Scheduler

-- =====================================================
-- TICKETS SYSTEM (Help Desk)
-- =====================================================

CREATE TABLE IF NOT EXISTS tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  contact_id UUID REFERENCES leads(id) ON DELETE SET NULL,
  assigned_to UUID REFERENCES profiles(id) ON DELETE SET NULL,

  -- Ticket info
  ticket_number TEXT NOT NULL UNIQUE,
  subject TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'pending', 'in_progress', 'resolved', 'closed')),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  category TEXT,
  tags TEXT[] DEFAULT '{}',

  -- Source tracking
  source TEXT DEFAULT 'manual' CHECK (source IN ('manual', 'email', 'chat', 'form', 'api')),
  source_id TEXT,

  -- SLA tracking
  first_response_at TIMESTAMPTZ,
  resolved_at TIMESTAMPTZ,
  closed_at TIMESTAMPTZ,

  -- Metadata
  custom_fields JSONB DEFAULT '{}'::jsonb,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Generate ticket number atomically
CREATE OR REPLACE FUNCTION generate_ticket_number()
RETURNS TRIGGER AS $$
DECLARE
  next_num INTEGER;
  prefix TEXT;
BEGIN
  IF NEW.ticket_number IS NULL THEN
    prefix := 'TKT-';
    PERFORM pg_advisory_xact_lock(hashtext('ticket_number_gen'));

    SELECT COALESCE(MAX(SUBSTRING(ticket_number FROM 5)::INTEGER), 0) + 1
    INTO next_num
    FROM tickets
    WHERE ticket_number LIKE prefix || '%';

    NEW.ticket_number := prefix || LPAD(next_num::TEXT, 6, '0');
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_generate_ticket_number ON tickets;
CREATE TRIGGER trigger_generate_ticket_number
  BEFORE INSERT ON tickets
  FOR EACH ROW
  EXECUTE FUNCTION generate_ticket_number();

-- Ticket messages (conversation thread)
CREATE TABLE IF NOT EXISTS ticket_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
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

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for tickets
CREATE INDEX IF NOT EXISTS idx_tickets_org ON tickets(organization_id);
CREATE INDEX IF NOT EXISTS idx_tickets_status ON tickets(organization_id, status);
CREATE INDEX IF NOT EXISTS idx_tickets_assigned ON tickets(assigned_to);
CREATE INDEX IF NOT EXISTS idx_tickets_contact ON tickets(contact_id);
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
  duration INTEGER NOT NULL DEFAULT 30, -- minutes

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

  UNIQUE(organization_id, slug)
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
  contact_id UUID REFERENCES leads(id) ON DELETE SET NULL,
  booker_name TEXT NOT NULL,
  booker_email TEXT NOT NULL,
  booker_phone TEXT,

  -- Meeting details
  scheduled_at TIMESTAMPTZ NOT NULL,
  duration INTEGER NOT NULL, -- actual duration in minutes
  timezone TEXT NOT NULL,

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

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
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

ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE ticket_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE meeting_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE meeting_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE meeting_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE meeting_date_overrides ENABLE ROW LEVEL SECURITY;

-- Tickets: org members can view/manage
CREATE POLICY "Tickets viewable by org members" ON tickets
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
  );

CREATE POLICY "Tickets manageable by org members" ON tickets
  FOR ALL USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
  );

-- Ticket messages: same as tickets
CREATE POLICY "Ticket messages viewable by org members" ON ticket_messages
  FOR SELECT USING (
    ticket_id IN (
      SELECT id FROM tickets
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "Ticket messages manageable by org members" ON ticket_messages
  FOR ALL USING (
    ticket_id IN (
      SELECT id FROM tickets
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

-- Meeting types: org members can manage
CREATE POLICY "Meeting types viewable by org members" ON meeting_types
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
  );

CREATE POLICY "Meeting types manageable by org members" ON meeting_types
  FOR ALL USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
  );

-- Meeting slots: same as meeting types
CREATE POLICY "Meeting slots viewable by org members" ON meeting_slots
  FOR SELECT USING (
    meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "Meeting slots manageable by org members" ON meeting_slots
  FOR ALL USING (
    meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

-- Meeting bookings: org members can view/manage, public can create
CREATE POLICY "Meeting bookings viewable by org members" ON meeting_bookings
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
  );

CREATE POLICY "Meeting bookings manageable by org members" ON meeting_bookings
  FOR ALL USING (
    organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
  );

-- Allow public booking creation (for /book/[slug] page)
CREATE POLICY "Meeting bookings creatable by anyone" ON meeting_bookings
  FOR INSERT WITH CHECK (true);

-- Date overrides: same as meeting types
CREATE POLICY "Date overrides viewable by org members" ON meeting_date_overrides
  FOR SELECT USING (
    meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "Date overrides manageable by org members" ON meeting_date_overrides
  FOR ALL USING (
    meeting_type_id IN (
      SELECT id FROM meeting_types
      WHERE organization_id IN (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Get available slots for a meeting type on a specific date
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
BEGIN
  -- Get meeting type
  SELECT * INTO v_meeting_type FROM meeting_types WHERE id = p_meeting_type_id;

  IF NOT FOUND OR NOT v_meeting_type.is_active THEN
    RETURN;
  END IF;

  -- Check if date is blocked
  SELECT * INTO v_override
  FROM meeting_date_overrides
  WHERE meeting_type_id = p_meeting_type_id AND override_date = p_date;

  IF FOUND AND v_override.is_blocked THEN
    RETURN;
  END IF;

  v_day_of_week := EXTRACT(DOW FROM p_date)::INTEGER;

  -- Get slots for this day, excluding already booked times
  RETURN QUERY
  WITH base_slots AS (
    SELECT
      (p_date + ms.start_time) AT TIME ZONE ms.timezone AS slot_start,
      (p_date + ms.end_time) AT TIME ZONE ms.timezone AS slot_end
    FROM meeting_slots ms
    WHERE ms.meeting_type_id = p_meeting_type_id
      AND ms.day_of_week = v_day_of_week
  ),
  booked_times AS (
    SELECT
      mb.scheduled_at,
      mb.scheduled_at + (mb.duration || ' minutes')::INTERVAL AS end_time
    FROM meeting_bookings mb
    WHERE mb.meeting_type_id = p_meeting_type_id
      AND mb.scheduled_at::DATE = p_date
      AND mb.status NOT IN ('cancelled')
  )
  SELECT bs.slot_start, bs.slot_end
  FROM base_slots bs
  WHERE NOT EXISTS (
    SELECT 1 FROM booked_times bt
    WHERE bs.slot_start < bt.end_time AND bs.slot_end > bt.scheduled_at
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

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
