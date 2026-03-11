-- ============================================================================
-- RUN THIS SQL IN SUPABASE SQL EDITOR
-- URL: https://supabase.com/dashboard/project/camfzsdrrslkvsgcmyxm/sql/new
-- ============================================================================

-- This SQL will create your missing customer record
-- Running in the SQL editor bypasses all RLS policies and triggers

-- Temporarily disable RLS (safe in SQL editor as superuser)
ALTER TABLE public.customers DISABLE ROW LEVEL SECURITY;

-- Insert your customer record
INSERT INTO public.customers (
  id,
  email,
  first_name,
  last_name,
  customer_tier,
  email_verified,
  account_status,
  loyalty_points
) VALUES (
  'e4dfc96e-9de5-456b-8a89-223a006221ab'::UUID,
  'dylanpeterson@gmail.com',
  'john',
  'doe',
  'retail',
  true,
  'active',
  0
)
ON CONFLICT (id) DO UPDATE SET
  email = EXCLUDED.email,
  first_name = EXCLUDED.first_name,
  last_name = EXCLUDED.last_name,
  email_verified = EXCLUDED.email_verified,
  updated_at = NOW();

-- Re-enable RLS
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;

-- Verify the insert worked
SELECT
  '✅ Customer record created!' as status,
  id,
  email,
  first_name,
  last_name,
  customer_tier,
  account_status,
  email_verified,
  created_at
FROM public.customers
WHERE id = 'e4dfc96e-9de5-456b-8a89-223a006221ab';

-- ============================================================================
-- AFTER RUNNING THIS:
-- 1. You should see "✅ Customer record created!" with your data
-- 2. Go to http://localhost:3002 and refresh
-- 3. The "Sign In" and "Get Started" buttons should disappear
-- 4. You should see "john" dropdown in the top right navigation
-- ============================================================================
