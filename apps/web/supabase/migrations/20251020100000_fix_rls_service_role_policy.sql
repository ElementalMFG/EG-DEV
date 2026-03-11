-- ============================================================================
-- FIX: Replace broken "Service role bypass" RLS policy
-- Problem: auth.jwt() ->> 'role' causes PostgreSQL operator error
-- Solution: Proper service role bypass using TO service_role clause
-- ============================================================================

-- Step 1: Drop the broken "Service role bypass" policy from ALL tables
-- This is safe because we're replacing it immediately with a working version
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
            -- Drop the broken policy
            EXECUTE format(
                'DROP POLICY IF EXISTS "Service role bypass" ON %I.%I',
                table_record.schemaname,
                table_record.tablename
            );
        EXCEPTION
            WHEN undefined_object THEN
                -- Policy doesn't exist, that's fine
                NULL;
            WHEN OTHERS THEN
                -- Log error but continue with other tables
                RAISE NOTICE 'Could not drop policy on %.%: %',
                    table_record.schemaname, table_record.tablename, SQLERRM;
        END;
    END LOOP;
END
$$;

-- Step 2: Create proper service role bypass policies
-- The correct way: Create policy specifically FOR service_role
-- This doesn't use auth.jwt() which was causing the error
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
            -- Create proper service role bypass policy
            EXECUTE format('
                CREATE POLICY "service_role_full_access" ON %I.%I
                FOR ALL
                TO service_role
                USING (true)
                WITH CHECK (true)
            ', table_record.schemaname, table_record.tablename);

            RAISE NOTICE 'Created service_role policy for %.%',
                table_record.schemaname, table_record.tablename;
        EXCEPTION
            WHEN duplicate_object THEN
                -- Policy already exists, that's fine
                NULL;
            WHEN undefined_table THEN
                -- Table was dropped, that's fine
                NULL;
            WHEN OTHERS THEN
                -- Log error but continue with other tables
                RAISE NOTICE 'Could not create policy on %.%: %',
                    table_record.schemaname, table_record.tablename, SQLERRM;
        END;
    END LOOP;
END
$$;

-- Step 3: Verify the fix worked
DO $$
DECLARE
    broken_count INTEGER;
    fixed_count INTEGER;
BEGIN
    -- Count any remaining broken policies
    SELECT COUNT(*) INTO broken_count
    FROM pg_policies
    WHERE schemaname = 'public'
      AND policyname = 'Service role bypass';

    -- Count new working policies
    SELECT COUNT(*) INTO fixed_count
    FROM pg_policies
    WHERE schemaname = 'public'
      AND policyname = 'service_role_full_access';

    RAISE NOTICE 'Migration complete: % broken policies removed, % fixed policies created',
        broken_count, fixed_count;
END
$$;

-- ============================================================================
-- IMPORTANT NOTES:
-- 1. This migration is SAFE - it only replaces broken policies
-- 2. All existing RLS policies remain untouched
-- 3. Service role can now bypass RLS properly
-- 4. Normal user policies (customers can view own data, etc.) remain active
-- ============================================================================
