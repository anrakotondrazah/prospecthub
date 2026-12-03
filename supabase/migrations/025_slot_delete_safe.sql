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
  v_caller_org INT;
BEGIN
  -- Verify caller belongs to the claimed organization (prevents RPC bypass)
  SELECT p.organization_id INTO v_caller_org
  FROM profiles p
  WHERE p.id = auth.uid();

  IF v_caller_org IS NULL OR v_caller_org != p_organization_id THEN
    RETURN jsonb_build_object('success', false, 'error', 'Unauthorized');
  END IF;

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

-- Revoke public access and grant only to authenticated users
REVOKE EXECUTE ON FUNCTION delete_meeting_slot_safe(UUID, INT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION delete_meeting_slot_safe(UUID, INT) TO authenticated;
