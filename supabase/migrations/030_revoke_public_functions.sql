-- Migration: Revoke execute permissions on sensitive functions
-- Date: 2026-12-26
-- Description: Security fix - Remove public/anon access to 13 sensitive functions
-- Reference: Supabase security audit

DO $$
DECLARE
  f RECORD;
BEGIN
  FOR f IN
    SELECT p.oid::regprocedure AS sig, p.proname
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
    AND p.proname IN (
      'close_user_session',
      'delete_meeting_slot_safe',
      'delete_meeting_type_safe',
      'expire_pending_bookings',
      'get_current_subscription',
      'get_current_usage',
      'get_entity_associations',
      'increment_template_usage',
      'log_presence_change',
      'reorder_sequence_steps',
      'start_user_session',
      'handle_new_user',
      'rls_auto_enable'
    )
  LOOP
    -- Revoke from public and anon for all functions
    EXECUTE format('REVOKE EXECUTE ON FUNCTION %s FROM public, anon', f.sig);

    -- These functions should only be called by service_role:
    -- - handle_new_user, rls_auto_enable: trigger functions
    -- - expire_pending_bookings: global cron function
    -- - get_entity_associations, increment_template_usage: SECURITY DEFINER without org check
    IF f.proname IN ('handle_new_user', 'rls_auto_enable', 'expire_pending_bookings', 'get_entity_associations', 'increment_template_usage') THEN
      EXECUTE format('REVOKE EXECUTE ON FUNCTION %s FROM authenticated', f.sig);
      EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO service_role', f.sig);
    ELSE
      -- Other functions can be called by authenticated users and service_role
      EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO authenticated, service_role', f.sig);
    END IF;
  END LOOP;
END $$;

-- Add comment for documentation
COMMENT ON SCHEMA public IS 'Standard public schema with restricted function access - see migration 030';
