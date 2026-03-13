-- Fix audit_trigger_function to use the correct JSONB variables instead of RECORD types
-- This was causing: "operator does not exist: customers ->> unknown"

CREATE OR REPLACE FUNCTION audit_trigger_function()
RETURNS TRIGGER AS $$
DECLARE
    audit_data JSONB;
    old_data JSONB;
    new_data JSONB;
    excluded_columns TEXT[] := ARRAY['updated_at', 'last_activity', 'view_count'];
    current_user_id UUID;
    risk_level TEXT := 'low';
BEGIN
    -- Get current user ID
    current_user_id := auth.uid();

    -- Convert OLD and NEW to JSONB, excluding audit columns
    IF TG_OP = 'DELETE' THEN
        old_data := to_jsonb(OLD);
        new_data := '{}'::jsonb;
    ELSIF TG_OP = 'INSERT' THEN
        old_data := '{}'::jsonb;
        new_data := to_jsonb(NEW);
    ELSE -- UPDATE
        old_data := to_jsonb(OLD);
        new_data := to_jsonb(NEW);

        -- Remove excluded columns from comparison
        FOR i IN 1..array_length(excluded_columns, 1) LOOP
            old_data := old_data - excluded_columns[i];
            new_data := new_data - excluded_columns[i];
        END LOOP;

        -- Skip if no meaningful changes
        IF old_data = new_data THEN
            RETURN COALESCE(NEW, OLD);
        END IF;
    END IF;

    -- Determine risk level based on table and operation
    risk_level := CASE
        WHEN TG_TABLE_NAME IN ('customers', 'admin_users', 'payments') THEN 'high'
        WHEN TG_TABLE_NAME IN ('orders', 'rentals', 'customer_pricing') THEN 'medium'
        WHEN TG_OP = 'DELETE' THEN 'high'
        ELSE 'low'
    END;

    -- Create audit record
    -- FIX: Use new_data and old_data (JSONB) instead of NEW and OLD (RECORD)
    INSERT INTO admin_audit_log (
        admin_user_id,
        action_type,
        action_description,
        resource_type,
        resource_id,
        resource_name,
        before_state,
        after_state,
        risk_level,
        ip_address,
        user_agent
    ) VALUES (
        current_user_id,
        TG_OP,
        TG_OP || ' on ' || TG_TABLE_NAME,
        TG_TABLE_NAME,
        COALESCE(
            (new_data ->> 'id'),  -- FIXED: was (NEW ->> 'id')
            (old_data ->> 'id'),  -- FIXED: was (OLD ->> 'id')
            gen_random_uuid()::TEXT
        ),
        COALESCE(
            (new_data ->> 'name'),    -- FIXED: was (NEW ->> 'name')
            (new_data ->> 'title'),   -- FIXED: was (NEW ->> 'title')
            (new_data ->> 'email'),   -- FIXED: was (NEW ->> 'email')
            'Unknown'
        ),
        old_data,
        new_data,
        risk_level,
        COALESCE(
            NULLIF(split_part(current_setting('request.headers', true)::json->>'x-forwarded-for', ',', 1), '')::inet,
            inet_client_addr()
        ),
        COALESCE(
            current_setting('request.headers', true)::json->>'user-agent',
            'Unknown'
        )
    );

    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION audit_trigger_function IS 'Fixed: Comprehensive audit logging with risk assessment and context. Now uses new_data/old_data JSONB variables instead of NEW/OLD RECORD types.';

-- Recreate the audit trigger on customers table
DROP TRIGGER IF EXISTS audit_trigger_customers ON public.customers;

CREATE TRIGGER audit_trigger_customers
    AFTER INSERT OR UPDATE OR DELETE ON customers
    FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

-- Verify the fix
SELECT 'audit_trigger_function fixed and audit_trigger_customers recreated' AS status;
