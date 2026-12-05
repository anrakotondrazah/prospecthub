-- Sprint 14: Fix profile trigger for existing databases
-- Date: 2026-12-03
-- Fix: Replace protect_profile_organization to include is_owner check
-- This migration fixes databases that already applied 021_billing.sql without the is_owner check

-- Replace the trigger function (trigger refers to function by name, no need to recreate trigger)
CREATE OR REPLACE FUNCTION protect_profile_organization()
RETURNS TRIGGER AS $$
BEGIN
  -- Only service_role can change organization_id, role_id, or is_owner
  IF auth.role() != 'service_role' THEN
    IF NEW.organization_id IS DISTINCT FROM OLD.organization_id THEN
      RAISE EXCEPTION 'Cannot modify organization_id';
    END IF;
    IF NEW.role_id IS DISTINCT FROM OLD.role_id THEN
      RAISE EXCEPTION 'Cannot modify role_id';
    END IF;
    IF NEW.is_owner IS DISTINCT FROM OLD.is_owner THEN
      RAISE EXCEPTION 'Cannot modify is_owner';
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
