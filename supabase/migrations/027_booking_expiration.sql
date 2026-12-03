-- Sprint 14: Add booking expiration for pending bookings
-- Date: 2026-12-03
-- Fix: CodeRabbit Major - Pending bookings hold capacity indefinitely

-- Called by:
--   - Trigger on meeting_bookings INSERT/UPDATE (automatic)
--   - expire_pending_bookings() called by cron/service_role
--   - public_meeting_types view used by src/app/api/book/[slug]/route.ts
--
-- No existing file serves this purpose:
--   - 022_support_booking.sql creates meeting_bookings but no expiration
--   - No existing trigger handles booking expiration
--
-- Schema: Table meeting_bookings, adds expires_at TIMESTAMPTZ column
-- User instruction: "on corrige une derniere fois" after CodeRabbit Major

-- Add expires_at column for pending bookings
ALTER TABLE meeting_bookings
ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ;

-- Set default expiration for new pending bookings (24 hours)
CREATE OR REPLACE FUNCTION set_booking_expiration()
RETURNS TRIGGER AS $$
BEGIN
  -- Only set expiration for pending bookings
  IF NEW.status = 'pending' AND NEW.expires_at IS NULL THEN
    NEW.expires_at := NOW() + INTERVAL '24 hours';
  END IF;
  -- Clear expiration when booking is confirmed
  IF NEW.status = 'confirmed' AND OLD.status = 'pending' THEN
    NEW.expires_at := NULL;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS booking_expiration_trigger ON meeting_bookings;
CREATE TRIGGER booking_expiration_trigger
  BEFORE INSERT OR UPDATE ON meeting_bookings
  FOR EACH ROW
  EXECUTE FUNCTION set_booking_expiration();

-- Function to expire old pending bookings (call via cron or manual)
CREATE OR REPLACE FUNCTION expire_pending_bookings()
RETURNS INT AS $$
DECLARE
  v_expired_count INT;
BEGIN
  UPDATE meeting_bookings
  SET status = 'cancelled',
      cancelled_at = NOW(),
      cancellation_reason = 'Expired: not confirmed within 24 hours'
  WHERE status = 'pending'
    AND expires_at IS NOT NULL
    AND expires_at < NOW();

  GET DIAGNOSTICS v_expired_count = ROW_COUNT;
  RETURN v_expired_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public, pg_temp;

-- Grant to service_role for cron jobs
GRANT EXECUTE ON FUNCTION expire_pending_bookings() TO service_role;

-- Create a view for anonymous booking page with limited columns
-- This restricts what anonymous users can see (CodeRabbit Minor fix)
CREATE OR REPLACE VIEW public_meeting_types AS
SELECT
  id,
  slug,
  name,
  description,
  duration,
  color,
  location_type,
  min_notice,
  max_days_ahead,
  is_active
FROM meeting_types
WHERE is_active = true;

-- Grant anonymous access to view only
GRANT SELECT ON public_meeting_types TO anon;

COMMENT ON VIEW public_meeting_types IS 'Limited view for anonymous booking page - excludes owner_id, payment settings, internal config';
