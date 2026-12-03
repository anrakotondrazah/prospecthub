-- Sprint 14: Safe slot deletion with booking lock
-- Date: 2026-12-03
-- Fix: Serialize slot deletion with booking creation to prevent race condition

CREATE OR REPLACE FUNCTION delete_meeting_slot_safe(
  p_slot_id UUID,
  p_organization_id INT
)
RETURNS JSONB AS $$
DECLARE
  v_slot meeting_slots%ROWTYPE;
  v_meeting_type_id UUID;
BEGIN
  -- Get slot and verify ownership
  SELECT ms.* INTO v_slot
  FROM meeting_slots ms
  JOIN meeting_types mt ON ms.meeting_type_id = mt.id
  WHERE ms.id = p_slot_id AND mt.organization_id = p_organization_id;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Slot not found');
  END IF;

  v_meeting_type_id := v_slot.meeting_type_id;

  -- Use same advisory lock as create_public_booking to serialize with booking creation
  -- This prevents the race condition where a slot is deleted after availability check
  -- but before the booking insert
  PERFORM pg_advisory_xact_lock(hashtext('booking_' || v_meeting_type_id::TEXT));

  -- Delete the slot
  DELETE FROM meeting_slots WHERE id = p_slot_id;

  RETURN jsonb_build_object('success', true);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public, pg_temp;

-- Grant execute to authenticated users
GRANT EXECUTE ON FUNCTION delete_meeting_slot_safe(UUID, INT) TO authenticated;
