-- ============================================================================
-- COMPLETE FIX FOR AUTHENTICATION SYSTEM
-- Run this SQL in Supabase Dashboard SQL Editor
-- https://supabase.com/dashboard/project/camfzsdrrslkvsgcmyxm/sql/new
-- ============================================================================

-- Step 1: Drop all broken "Service role bypass" policies
DO $$
DECLARE
    table_record RECORD;
BEGIN
    FOR table_record IN
        SELECT schemaname, tablename
        FROM pg_tables
        WHERE schemaname = 'public'
    LOOP
        BEGIN
            EXECUTE format('DROP POLICY IF EXISTS "Service role bypass" ON %I.%I',
                table_record.schemaname, table_record.tablename);
        EXCEPTION
            WHEN undefined_object THEN NULL;
        END;
    END LOOP;
END
$$;

-- Step 2: Create proper service role bypass policies for all tables
DO $$
DECLARE
    table_record RECORD;
BEGIN
    FOR table_record IN
        SELECT schemaname, tablename
        FROM pg_tables
        WHERE schemaname = 'public'
          AND tablename NOT LIKE 'pg_%'
          AND tablename NOT LIKE 'sql_%'
    LOOP
        BEGIN
            EXECUTE format('
                CREATE POLICY "service_role_bypass" ON %I.%I
                FOR ALL
                TO service_role
                USING (true)
                WITH CHECK (true)
            ', table_record.schemaname, table_record.tablename);
        EXCEPTION
            WHEN duplicate_object THEN NULL;
            WHEN undefined_table THEN NULL;
        END;
    END LOOP;
END
$$;

-- Step 3: Insert the missing customer record for your user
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
  'e4dfc96e-9de5-456b-8a89-223a006221ab',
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
  updated_at = NOW();

-- Step 4: Verify the fix
SELECT
  'Customer record created!' as status,
  id,
  email,
  first_name,
  last_name,
  customer_tier,
  account_status
FROM public.customers
WHERE id = 'e4dfc96e-9de5-456b-8a89-223a006221ab';

-- ============================================================================
-- After running this SQL:
-- 1. Refresh your browser at http://localhost:3002
-- 2. You should see your user dropdown in the top right
-- 3. Sign In and Get Started buttons should be hidden
-- ============================================================================
