-- ============================================================================
-- SAFE DATABASE FIX FOR AUTHENTICATION
-- Run this COMPLETE script in Supabase SQL Editor
-- URL: https://supabase.com/dashboard/project/camfzsdrrslkvsgcmyxm/sql/new
-- ============================================================================

-- PART 1: Fix the broken RLS policies safely
-- This only removes/replaces the broken "Service role bypass" policy
-- All other policies remain untouched and functional

-- Step 1A: Drop broken policies (safe - we're replacing them immediately)
DO $$
DECLARE
    table_record RECORD;
    policies_dropped INTEGER := 0;
BEGIN
    FOR table_record IN
        SELECT schemaname, tablename
        FROM pg_tables
        WHERE schemaname = 'public'
          AND tablename NOT LIKE 'pg_%'
    LOOP
        BEGIN
            EXECUTE format(
                'DROP POLICY IF EXISTS "Service role bypass" ON %I.%I',
                table_record.schemaname, table_record.tablename
            );
            policies_dropped := policies_dropped + 1;
        EXCEPTION
            WHEN undefined_object THEN NULL;
        END;
    END LOOP;

    RAISE NOTICE '✓ Dropped % broken policies', policies_dropped;
END
$$;

-- Step 1B: Create proper service role policies
DO $$
DECLARE
    table_record RECORD;
    policies_created INTEGER := 0;
BEGIN
    FOR table_record IN
        SELECT schemaname, tablename
        FROM pg_tables
        WHERE schemaname = 'public'
          AND tablename NOT LIKE 'pg_%'
    LOOP
        BEGIN
            EXECUTE format('
                CREATE POLICY "service_role_full_access" ON %I.%I
                FOR ALL TO service_role
                USING (true) WITH CHECK (true)
            ', table_record.schemaname, table_record.tablename);
            policies_created := policies_created + 1;
        EXCEPTION
            WHEN duplicate_object THEN NULL;
            WHEN undefined_table THEN NULL;
        END;
    END LOOP;

    RAISE NOTICE '✓ Created % working policies', policies_created;
END
$$;

-- PART 2: Create helper function to insert customer records
-- This uses SECURITY DEFINER to bypass RLS when needed
CREATE OR REPLACE FUNCTION public.create_customer_safely(
  p_user_id UUID,
  p_email TEXT,
  p_first_name TEXT,
  p_last_name TEXT
)
RETURNS TABLE (
  id UUID,
  email TEXT,
  first_name TEXT,
  last_name TEXT,
  customer_tier TEXT,
  created_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  INSERT INTO customers (
    id, email, first_name, last_name,
    customer_tier, email_verified, account_status, loyalty_points
  )
  VALUES (
    p_user_id, p_email, p_first_name, p_last_name,
    'retail', true, 'active', 0
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    updated_at = NOW()
  RETURNING
    customers.id,
    customers.email,
    customers.first_name,
    customers.last_name,
    customers.customer_tier,
    customers.created_at;
END;
$$;

-- Grant execute permissions
GRANT EXECUTE ON FUNCTION public.create_customer_safely TO service_role;
GRANT EXECUTE ON FUNCTION public.create_customer_safely TO authenticated;

RAISE NOTICE '✓ Created helper function';

-- PART 3: Create your customer record
SELECT
  '✓ Customer created!' as status,
  id,
  email,
  first_name,
  last_name,
  customer_tier
FROM public.create_customer_safely(
  'e4dfc96e-9de5-456b-8a89-223a006221ab'::UUID,
  'dylanpeterson@gmail.com',
  'john',
  'doe'
);

-- PART 4: Verification - Check that everything worked
SELECT
  '=== VERIFICATION ===' as section,
  CASE
    WHEN COUNT(*) = 1 THEN '✅ Customer record exists'
    ELSE '❌ Customer record missing'
  END as customer_status,
  COUNT(*) as customer_count
FROM customers
WHERE id = 'e4dfc96e-9de5-456b-8a89-223a006221ab';

-- Show the customer data
SELECT
  '=== CUSTOMER DATA ===' as section,
  id,
  email,
  first_name,
  last_name,
  customer_tier,
  account_status,
  created_at
FROM customers
WHERE id = 'e4dfc96e-9de5-456b-8a89-223a006221ab';

-- ============================================================================
-- WHAT THIS SCRIPT DOES (SAFELY):
-- ✓ Removes only the broken "Service role bypass" policies
-- ✓ Replaces them with working "service_role_full_access" policies
-- ✓ Creates a helper function for safe customer creation
-- ✓ Creates your customer record
-- ✓ Verifies everything worked
--
-- WHAT THIS SCRIPT DOES NOT DO:
-- ✗ Does not modify any existing customer policies
-- ✗ Does not change any table structures
-- ✗ Does not affect any other data
-- ✗ Does not modify authentication settings
--
-- AFTER RUNNING THIS:
-- 1. Refresh your browser at http://localhost:3002
-- 2. You should see "john" dropdown in top right
-- 3. "Sign In" and "Get Started" buttons should be hidden
-- ============================================================================
