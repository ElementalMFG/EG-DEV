-- Force drop any remaining broken policies on customers table
-- The error "operator does not exist: customers ->> unknown" indicates a broken policy still exists

DO $$
DECLARE
    policy_record RECORD;
BEGIN
    -- Drop ALL policies on customers table
    FOR policy_record IN
        SELECT policyname
        FROM pg_policies
        WHERE schemaname = 'public'
          AND tablename = 'customers'
    LOOP
        BEGIN
            EXECUTE format('DROP POLICY IF EXISTS %I ON public.customers', policy_record.policyname);
            RAISE NOTICE 'Dropped policy: %', policy_record.policyname;
        EXCEPTION
            WHEN OTHERS THEN
                RAISE NOTICE 'Could not drop policy %: %', policy_record.policyname, SQLERRM;
        END;
    END LOOP;
END
$$;

-- Recreate the correct policies for customers table
CREATE POLICY "Customers can view own profile" ON customers
    FOR SELECT
    TO authenticated
    USING (auth.uid() = id);

CREATE POLICY "Customers can update own profile" ON customers
    FOR UPDATE
    TO authenticated
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

CREATE POLICY "service_role_full_access" ON customers
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Admins can manage all customers" ON customers
    FOR ALL
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM admin_users
            WHERE admin_users.id = auth.uid()
            AND admin_users.role IN ('owner', 'admin', 'viewer')
        )
    );

-- Verify the fix
SELECT
    'Customers table policies recreated' as status,
    COUNT(*) as policy_count
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename = 'customers';
