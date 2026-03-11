-- ============================================================
-- Seed Script: Create Default Admin Account
-- ============================================================
--
-- This SQL script creates a default admin account for development
-- Run this in your Supabase SQL Editor
--
-- Default Credentials:
--   Email: admin@egsound.com
--   Password: Admin123!@#
--   Role: super_admin
--
-- ⚠️  SECURITY WARNING:
--   Change the default password immediately in production!
--   Enable two-factor authentication for enhanced security.
-- ============================================================

-- Step 1: Create the auth user (you need to do this via Supabase Dashboard)
-- Go to: Authentication > Users > Add User
-- Email: admin@egsound.com
-- Password: Admin123!@#
-- Email Confirm: Yes
-- Auto Confirm User: Yes
--
-- After creating the user, copy the user ID and replace 'USER_ID_HERE' below

-- Step 2: Create the admin_users record
-- Replace 'USER_ID_HERE' with the actual UUID from Step 1
INSERT INTO admin_users (
  id,
  email,
  first_name,
  last_name,
  role,
  department,
  job_title,
  is_active,
  email_verified,
  email_notifications,
  sms_notifications,
  desktop_notifications,
  two_factor_enabled,
  theme_preference,
  language,
  timezone,
  date_format,
  access_level,
  api_access_enabled,
  employment_status
) VALUES (
  'USER_ID_HERE', -- ⚠️ REPLACE THIS with the UUID from the auth user created in Step 1
  'admin@egsound.com',
  'System',
  'Administrator',
  'super_admin',
  'IT',
  'System Administrator',
  true,
  true,
  true,
  false,
  true,
  false,
  'dark',
  'en',
  'America/New_York',
  'MM/DD/YYYY',
  100, -- Maximum access level
  true,
  'active'
)
ON CONFLICT (id) DO UPDATE SET
  email = EXCLUDED.email,
  first_name = EXCLUDED.first_name,
  last_name = EXCLUDED.last_name,
  role = EXCLUDED.role,
  department = EXCLUDED.department,
  job_title = EXCLUDED.job_title,
  is_active = EXCLUDED.is_active,
  updated_at = now();

-- Step 3: Verify the admin account was created
SELECT
  id,
  email,
  first_name,
  last_name,
  role,
  department,
  is_active,
  created_at
FROM admin_users
WHERE email = 'admin@egsound.com';

-- ============================================================
-- Alternative: If you already have an auth user
-- ============================================================
-- If you already created an auth user and just need to add
-- the admin_users record, you can find the user ID with:
--
-- SELECT id, email FROM auth.users WHERE email = 'admin@egsound.com';
--
-- Then use that ID in the INSERT statement above.
-- ============================================================
