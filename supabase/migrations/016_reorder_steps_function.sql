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
BEGIN
  -- Get existing step IDs for this sequence
  SELECT ARRAY_AGG(id ORDER BY id)
  INTO v_existing_ids
  FROM sequence_steps
  WHERE sequence_id = p_sequence_id;

  -- Validate: provided IDs must be exact permutation of existing IDs
  IF v_existing_ids IS NULL OR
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
  END LOOP;

  -- Second pass: set final positive values
  FOR v_i IN 1..array_length(p_step_ids, 1) LOOP
    UPDATE sequence_steps
    SET step_order = v_i
    WHERE id = p_step_ids[v_i]
    AND sequence_id = p_sequence_id;
  END LOOP;
END;
$$;

-- Grant execute to authenticated users
GRANT EXECUTE ON FUNCTION reorder_sequence_steps(INTEGER, INTEGER[]) TO authenticated;
