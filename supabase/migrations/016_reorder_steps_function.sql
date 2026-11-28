-- Function to reorder sequence steps atomically
-- Prevents race conditions and ensures transactional consistency

CREATE OR REPLACE FUNCTION reorder_sequence_steps(
  p_sequence_id INTEGER,
  p_step_ids INTEGER[]
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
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

-- Grant execute to authenticated users
GRANT EXECUTE ON FUNCTION reorder_sequence_steps(INTEGER, INTEGER[]) TO authenticated;
