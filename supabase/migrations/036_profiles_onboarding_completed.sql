-- Migration: Add onboarding_completed column to profiles table
-- This column tracks if a user has completed their onboarding process

ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS onboarding_completed BOOLEAN DEFAULT false;

-- Create index for faster queries on onboarding status
CREATE INDEX IF NOT EXISTS idx_profiles_onboarding_completed
ON profiles(onboarding_completed)
WHERE onboarding_completed = false;

-- Update existing profiles that have an organization_id to mark as completed
UPDATE profiles
SET onboarding_completed = true
WHERE organization_id IS NOT NULL
  AND onboarding_completed = false;
