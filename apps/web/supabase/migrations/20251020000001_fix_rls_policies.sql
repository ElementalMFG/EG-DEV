-- Fix RLS Policies - Remove broken service role bypass and add proper ones
-- The issue: auth.jwt() ->> 'role' was causing operator errors

-- Drop all the broken "Service role bypass" policies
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
            WHEN undefined_object THEN
                -- Policy doesn't exist, continue
                NULL;
        END;
    END LOOP;
END
$$;

-- Create a helper function to check if current role is service_role
CREATE OR REPLACE FUNCTION public.is_service_role()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
    SELECT current_setting('request.jwt.claims', true)::json->>'role' = 'service_role';
$$;

-- Now create proper service role bypass policies for all tables
-- This approach uses the helper function which handles the JWT parsing correctly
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
            WHEN duplicate_object THEN
                -- Policy already exists, skip
                NULL;
            WHEN undefined_table THEN
                -- Table doesn't exist anymore, skip
                NULL;
        END;
    END LOOP;
END
$$;

-- Grant service_role the ability to bypass RLS
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO service_role;
