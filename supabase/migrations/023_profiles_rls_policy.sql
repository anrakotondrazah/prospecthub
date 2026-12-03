-- Sprint 13: Fix ticket sender names visibility
-- Date: 2026-12-02
-- Fix: Allow org members to see other org members (for ticket sender names in messages)
-- IDEMPOTENT: Safe to run multiple times

-- =============================================
-- HELPER FUNCTION (SECURITY DEFINER to bypass RLS)
-- =============================================

-- This function returns the organization_id of the current user
-- Uses SECURITY DEFINER to bypass RLS and avoid infinite recursion
CREATE OR REPLACE FUNCTION get_current_user_org_id()
RETURNS INT AS $$
  SELECT organization_id FROM profiles WHERE id = auth.uid() LIMIT 1;
$$ LANGUAGE SQL SECURITY DEFINER STABLE SET search_path = public, pg_temp;

-- =============================================
-- PROFILES RLS POLICIES
-- =============================================

-- Allow users to view their own profile (direct id check, no recursion risk)
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (
    id = auth.uid()
  );

-- Allow org members to view other members in same organization
-- Uses SECURITY DEFINER function to avoid RLS recursion
-- This enables ticket messages to show sender names from other agents
DROP POLICY IF EXISTS "Org members can view same-org profiles" ON profiles;
CREATE POLICY "Org members can view same-org profiles" ON profiles
  FOR SELECT USING (
    organization_id = get_current_user_org_id()
  );

-- Allow users to update their own profile
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (
    id = auth.uid()
  );
