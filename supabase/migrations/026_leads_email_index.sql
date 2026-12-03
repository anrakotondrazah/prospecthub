-- Sprint 14: Add direct unique index for upsert compatibility
-- Date: 2026-12-03
-- Fix: PostgreSQL upsert requires index columns to exactly match onConflict target

-- Called by: src/app/api/leads/import/route.ts:147-150
--   .upsert(insertData, { onConflict: 'organization_id,email', ignoreDuplicates: true })
--
-- No existing file serves this purpose:
--   022_support_booking.sql:41-42 creates idx_leads_org_email_unique on LOWER(email)
--   which cannot be matched by PostgREST's onConflict syntax
--
-- Schema: Table leads, columns organization_id (INT), email (TEXT)
-- User instruction: "vas y on corrige ca" after CodeRabbit Major finding

-- The existing index uses LOWER(email) expression which cannot be matched by
-- PostgREST's onConflict: 'organization_id,email' syntax.
-- Since all emails are now normalized to lowercase in the application layer,
-- we can safely create a direct index that matches the upsert conflict target.

-- First, ensure all existing emails are lowercase (idempotent)
UPDATE leads SET email = LOWER(email) WHERE email IS NOT NULL AND email != LOWER(email);

-- Create the direct index that matches onConflict: 'organization_id,email'
CREATE UNIQUE INDEX IF NOT EXISTS idx_leads_org_email_direct
ON leads (organization_id, email);

-- Keep the LOWER() index for backward compatibility with any direct SQL queries
-- that use LOWER(email) in WHERE clauses
