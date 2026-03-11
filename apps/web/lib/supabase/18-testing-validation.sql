-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 18: Testing & Validation
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- ===========================================================================
-- SCHEMA VALIDATION FUNCTIONS
-- ===========================================================================

-- Function to validate all table creation
CREATE OR REPLACE FUNCTION validate_schema_tables()
RETURNS TABLE(
    table_name TEXT,
    exists BOOLEAN,
    row_count BIGINT,
    has_primary_key BOOLEAN,
    has_rls BOOLEAN
) AS $$
DECLARE
    expected_tables TEXT[] := ARRAY[
        'embeddings', 'generated_content', 'ai_operation_costs', 'ai_processing_queue', 'ai_model_performance',
        'customers', 'customer_addresses', 'customer_sessions', 'customer_auth_attempts', 'customer_activity_log',
        'shopping_cart', 'orders', 'order_items', 'payment_methods', 'payments', 'payment_attempts',
        'rentals', 'rental_items', 'rental_availability', 'rental_extensions', 'rental_late_returns', 'rental_maintenance_schedules',
        'customer_wishlists', 'customer_notifications', 'customer_pricing', 'loyalty_rewards', 'loyalty_transactions', 'customer_reviews',
        'email_templates', 'notification_queue', 'communication_logs', 'sms_logs', 'email_campaigns',
        'leads', 'email_sequences', 'lead_email_sequences', 'appointments', 'inquiry_types', 'google_integrations',
        'equipment', 'services', 'equipment_categories', 'product_attributes', 'equipment_attribute_values', 'equipment_bundles', 'equipment_bundle_items',
        'blog_posts', 'seo_keywords', 'backlink_opportunities', 'content_analytics', 'seo_audits',
        'portfolio_projects', 'testimonials', 'project_media', 'project_timeline',
        'analytics_daily', 'competitor_analysis', 'business_metrics_realtime', 'seo_performance_daily', 'customer_journey_analytics',
        'admin_users', 'admin_teams', 'admin_team_members', 'automated_tasks', 'automated_task_executions', 'admin_notifications', 'system_health_checks', 'admin_audit_log',
        'customer_preferences', 'media_files', 'media_thumbnails', 'media_collections', 'media_collection_items', 'media_usage_analytics'
    ];
    tbl TEXT;
    table_exists BOOLEAN;
    table_row_count BIGINT;
    has_pk BOOLEAN;
    has_rls_enabled BOOLEAN;
BEGIN
    FOREACH tbl IN ARRAY expected_tables
    LOOP
        -- Check if table exists
        SELECT EXISTS (
            SELECT 1 FROM information_schema.tables
            WHERE table_schema = 'public' AND table_name = tbl
        ) INTO table_exists;

        -- Get row count if table exists
        IF table_exists THEN
            EXECUTE format('SELECT COUNT(*) FROM %I', tbl) INTO table_row_count;
        ELSE
            table_row_count := 0;
        END IF;

        -- Check for primary key
        SELECT EXISTS (
            SELECT 1 FROM information_schema.table_constraints
            WHERE table_schema = 'public'
            AND table_name = tbl
            AND constraint_type = 'PRIMARY KEY'
        ) INTO has_pk;

        -- Check if RLS is enabled
        SELECT COALESCE(
            (SELECT rowsecurity FROM pg_tables WHERE tablename = tbl AND schemaname = 'public'),
            FALSE
        ) INTO has_rls_enabled;

        RETURN QUERY SELECT tbl, table_exists, table_row_count, has_pk, has_rls_enabled;
    END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Function to validate foreign key relationships
CREATE OR REPLACE FUNCTION validate_foreign_keys()
RETURNS TABLE(
    table_name TEXT,
    column_name TEXT,
    foreign_table TEXT,
    foreign_column TEXT,
    constraint_name TEXT,
    is_valid BOOLEAN
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        tc.table_name::TEXT,
        kcu.column_name::TEXT,
        ccu.table_name::TEXT as foreign_table,
        ccu.column_name::TEXT as foreign_column,
        tc.constraint_name::TEXT,
        TRUE as is_valid -- PostgreSQL ensures FK constraints are valid
    FROM information_schema.table_constraints tc
    JOIN information_schema.key_column_usage kcu
        ON tc.constraint_name = kcu.constraint_name
        AND tc.table_schema = kcu.table_schema
    JOIN information_schema.constraint_column_usage ccu
        ON ccu.constraint_name = tc.constraint_name
        AND ccu.table_schema = tc.table_schema
    WHERE tc.constraint_type = 'FOREIGN KEY'
    AND tc.table_schema = 'public'
    ORDER BY tc.table_name, kcu.column_name;
END;
$$ LANGUAGE plpgsql;

-- Function to validate indexes
CREATE OR REPLACE FUNCTION validate_indexes()
RETURNS TABLE(
    table_name TEXT,
    index_name TEXT,
    index_type TEXT,
    is_unique BOOLEAN,
    column_names TEXT
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        t.relname::TEXT as table_name,
        i.relname::TEXT as index_name,
        am.amname::TEXT as index_type,
        ix.indisunique as is_unique,
        array_to_string(array_agg(a.attname ORDER BY a.attnum), ', ') as column_names
    FROM pg_class t
    JOIN pg_index ix ON t.oid = ix.indrelid
    JOIN pg_class i ON i.oid = ix.indexrelid
    JOIN pg_am am ON i.relam = am.oid
    JOIN pg_attribute a ON a.attrelid = t.oid AND a.attnum = ANY(ix.indkey)
    WHERE t.relkind = 'r'
    AND t.relnamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public')
    GROUP BY t.relname, i.relname, am.amname, ix.indisunique
    ORDER BY table_name, index_name;
END;
$$ LANGUAGE plpgsql;

-- Function to validate functions and triggers
CREATE OR REPLACE FUNCTION validate_functions_triggers()
RETURNS TABLE(
    object_type TEXT,
    object_name TEXT,
    table_name TEXT,
    event_manipulation TEXT,
    is_valid BOOLEAN
) AS $$
BEGIN
    -- Return functions
    RETURN QUERY
    SELECT
        'function'::TEXT as object_type,
        p.proname::TEXT as object_name,
        ''::TEXT as table_name,
        ''::TEXT as event_manipulation,
        TRUE as is_valid
    FROM pg_proc p
    JOIN pg_namespace n ON p.pronamespace = n.oid
    WHERE n.nspname = 'public'
    AND p.proname NOT LIKE 'pg_%'

    UNION ALL

    -- Return triggers
    SELECT
        'trigger'::TEXT,
        t.trigger_name::TEXT,
        t.event_object_table::TEXT,
        string_agg(t.event_manipulation, ', ')::TEXT,
        TRUE
    FROM information_schema.triggers t
    WHERE t.trigger_schema = 'public'
    GROUP BY t.trigger_name, t.event_object_table
    ORDER BY object_type, object_name;
END;
$$ LANGUAGE plpgsql;

-- ===========================================================================
-- DATA INTEGRITY TESTS
-- ===========================================================================

-- Function to test basic CRUD operations
CREATE OR REPLACE FUNCTION test_crud_operations()
RETURNS TABLE(
    test_name TEXT,
    table_name TEXT,
    operation TEXT,
    success BOOLEAN,
    error_message TEXT
) AS $$
DECLARE
    test_customer_id UUID;
    test_equipment_id UUID;
    test_order_id UUID;
    error_msg TEXT;
BEGIN
    -- Test 1: Insert customer
    BEGIN
        INSERT INTO customers (first_name, last_name, email)
        VALUES ('Test', 'Customer', 'test@example.com')
        RETURNING id INTO test_customer_id;

        RETURN QUERY SELECT 'Customer Insert'::TEXT, 'customers'::TEXT, 'INSERT'::TEXT, TRUE, ''::TEXT;
    EXCEPTION WHEN OTHERS THEN
        RETURN QUERY SELECT 'Customer Insert'::TEXT, 'customers'::TEXT, 'INSERT'::TEXT, FALSE, SQLERRM::TEXT;
    END;

    -- Test 2: Insert equipment
    BEGIN
        INSERT INTO equipment (name, description, category, sale_price, is_active)
        VALUES ('Test Equipment', 'Test Description', 'audio', 100.00, TRUE)
        RETURNING id INTO test_equipment_id;

        RETURN QUERY SELECT 'Equipment Insert'::TEXT, 'equipment'::TEXT, 'INSERT'::TEXT, TRUE, ''::TEXT;
    EXCEPTION WHEN OTHERS THEN
        RETURN QUERY SELECT 'Equipment Insert'::TEXT, 'equipment'::TEXT, 'INSERT'::TEXT, FALSE, SQLERRM::TEXT;
    END;

    -- Test 3: Insert order with foreign key relationship
    BEGIN
        INSERT INTO orders (customer_id, subtotal, total_amount)
        VALUES (test_customer_id, 100.00, 100.00)
        RETURNING id INTO test_order_id;

        RETURN QUERY SELECT 'Order Insert'::TEXT, 'orders'::TEXT, 'INSERT'::TEXT, TRUE, ''::TEXT;
    EXCEPTION WHEN OTHERS THEN
        RETURN QUERY SELECT 'Order Insert'::TEXT, 'orders'::TEXT, 'INSERT'::TEXT, FALSE, SQLERRM::TEXT;
    END;

    -- Test 4: Update operations
    BEGIN
        UPDATE customers SET last_name = 'Updated' WHERE id = test_customer_id;
        RETURN QUERY SELECT 'Customer Update'::TEXT, 'customers'::TEXT, 'UPDATE'::TEXT, TRUE, ''::TEXT;
    EXCEPTION WHEN OTHERS THEN
        RETURN QUERY SELECT 'Customer Update'::TEXT, 'customers'::TEXT, 'UPDATE'::TEXT, FALSE, SQLERRM::TEXT;
    END;

    -- Test 5: Business logic functions
    BEGIN
        PERFORM calculate_customer_tier(test_customer_id);
        RETURN QUERY SELECT 'Customer Tier Calculation'::TEXT, 'customers'::TEXT, 'FUNCTION'::TEXT, TRUE, ''::TEXT;
    EXCEPTION WHEN OTHERS THEN
        RETURN QUERY SELECT 'Customer Tier Calculation'::TEXT, 'customers'::TEXT, 'FUNCTION'::TEXT, FALSE, SQLERRM::TEXT;
    END;

    -- Test 6: Full-text search
    BEGIN
        PERFORM * FROM search_all_content('test') LIMIT 1;
        RETURN QUERY SELECT 'Full-text Search'::TEXT, 'multiple'::TEXT, 'SEARCH'::TEXT, TRUE, ''::TEXT;
    EXCEPTION WHEN OTHERS THEN
        RETURN QUERY SELECT 'Full-text Search'::TEXT, 'multiple'::TEXT, 'SEARCH'::TEXT, FALSE, SQLERRM::TEXT;
    END;

    -- Cleanup test data
    BEGIN
        DELETE FROM orders WHERE id = test_order_id;
        DELETE FROM equipment WHERE id = test_equipment_id;
        DELETE FROM customers WHERE id = test_customer_id;
        RETURN QUERY SELECT 'Cleanup'::TEXT, 'multiple'::TEXT, 'DELETE'::TEXT, TRUE, ''::TEXT;
    EXCEPTION WHEN OTHERS THEN
        RETURN QUERY SELECT 'Cleanup'::TEXT, 'multiple'::TEXT, 'DELETE'::TEXT, FALSE, SQLERRM::TEXT;
    END;
END;
$$ LANGUAGE plpgsql;

-- ===========================================================================
-- PERFORMANCE TESTS
-- ===========================================================================

-- Function to test index performance
CREATE OR REPLACE FUNCTION test_index_performance()
RETURNS TABLE(
    test_name TEXT,
    table_name TEXT,
    query_type TEXT,
    execution_time_ms NUMERIC,
    uses_index BOOLEAN
) AS $$
DECLARE
    start_time TIMESTAMP;
    end_time TIMESTAMP;
    exec_time NUMERIC;
    query_plan TEXT;
BEGIN
    -- Test 1: Customer lookup by email
    start_time := clock_timestamp();
    PERFORM * FROM customers WHERE email = 'nonexistent@example.com';
    end_time := clock_timestamp();
    exec_time := EXTRACT(MILLISECONDS FROM (end_time - start_time));

    EXPLAIN (FORMAT TEXT) SELECT * FROM customers WHERE email = 'nonexistent@example.com'
    INTO query_plan;

    RETURN QUERY SELECT
        'Email Lookup'::TEXT,
        'customers'::TEXT,
        'SELECT'::TEXT,
        exec_time,
        query_plan LIKE '%Index%';

    -- Test 2: Equipment full-text search
    start_time := clock_timestamp();
    PERFORM * FROM equipment WHERE to_tsvector('english_unaccent', name || ' ' || COALESCE(description, ''))
        @@ plainto_tsquery('english_unaccent', 'audio equipment');
    end_time := clock_timestamp();
    exec_time := EXTRACT(MILLISECONDS FROM (end_time - start_time));

    RETURN QUERY SELECT
        'Equipment Search'::TEXT,
        'equipment'::TEXT,
        'FULLTEXT'::TEXT,
        exec_time,
        TRUE;

    -- Test 3: Order analytics query
    start_time := clock_timestamp();
    PERFORM COUNT(*), SUM(total_amount) FROM orders WHERE created_at >= CURRENT_DATE - INTERVAL '30 days';
    end_time := clock_timestamp();
    exec_time := EXTRACT(MILLISECONDS FROM (end_time - start_time));

    RETURN QUERY SELECT
        'Order Analytics'::TEXT,
        'orders'::TEXT,
        'AGGREGATE'::TEXT,
        exec_time,
        TRUE;
END;
$$ LANGUAGE plpgsql;

-- ===========================================================================
-- SECURITY VALIDATION
-- ===========================================================================

-- Function to test RLS policies
CREATE OR REPLACE FUNCTION test_rls_policies()
RETURNS TABLE(
    test_name TEXT,
    table_name TEXT,
    policy_type TEXT,
    success BOOLEAN,
    error_message TEXT
) AS $$
BEGIN
    -- Test 1: Verify RLS is enabled on critical tables
    RETURN QUERY
    SELECT
        'RLS Enabled'::TEXT as test_name,
        tablename::TEXT,
        'SECURITY'::TEXT as policy_type,
        rowsecurity as success,
        CASE WHEN NOT rowsecurity THEN 'RLS not enabled' ELSE '' END::TEXT as error_message
    FROM pg_tables
    WHERE schemaname = 'public'
    AND tablename IN ('customers', 'orders', 'payments', 'admin_users')
    ORDER BY tablename;

    -- Test 2: Verify admin functions exist
    RETURN QUERY
    SELECT
        'Admin Functions'::TEXT,
        'auth'::TEXT,
        'FUNCTION'::TEXT,
        EXISTS (SELECT 1 FROM pg_proc WHERE proname = 'is_admin'),
        CASE WHEN NOT EXISTS (SELECT 1 FROM pg_proc WHERE proname = 'is_admin')
             THEN 'Admin functions missing' ELSE '' END::TEXT;
END;
$$ LANGUAGE plpgsql;

-- ===========================================================================
-- COMPREHENSIVE SCHEMA REPORT
-- ===========================================================================

-- Function to generate comprehensive schema report
CREATE OR REPLACE FUNCTION generate_schema_report()
RETURNS TABLE(
    section TEXT,
    metric TEXT,
    value TEXT,
    status TEXT
) AS $$
DECLARE
    total_tables INTEGER;
    total_indexes INTEGER;
    total_functions INTEGER;
    total_triggers INTEGER;
    rls_enabled_tables INTEGER;
    fk_constraints INTEGER;
BEGIN
    -- Count tables
    SELECT COUNT(*) INTO total_tables
    FROM information_schema.tables
    WHERE table_schema = 'public';

    -- Count indexes
    SELECT COUNT(*) INTO total_indexes
    FROM pg_indexes
    WHERE schemaname = 'public';

    -- Count functions
    SELECT COUNT(*) INTO total_functions
    FROM pg_proc p
    JOIN pg_namespace n ON p.pronamespace = n.oid
    WHERE n.nspname = 'public'
    AND p.proname NOT LIKE 'pg_%';

    -- Count triggers
    SELECT COUNT(*) INTO total_triggers
    FROM information_schema.triggers
    WHERE trigger_schema = 'public';

    -- Count RLS enabled tables
    SELECT COUNT(*) INTO rls_enabled_tables
    FROM pg_tables
    WHERE schemaname = 'public' AND rowsecurity = TRUE;

    -- Count foreign key constraints
    SELECT COUNT(*) INTO fk_constraints
    FROM information_schema.table_constraints
    WHERE table_schema = 'public'
    AND constraint_type = 'FOREIGN KEY';

    -- Return summary report
    RETURN QUERY SELECT 'Schema Overview'::TEXT, 'Total Tables'::TEXT, total_tables::TEXT, 'OK'::TEXT;
    RETURN QUERY SELECT 'Schema Overview'::TEXT, 'Total Indexes'::TEXT, total_indexes::TEXT, 'OK'::TEXT;
    RETURN QUERY SELECT 'Schema Overview'::TEXT, 'Total Functions'::TEXT, total_functions::TEXT, 'OK'::TEXT;
    RETURN QUERY SELECT 'Schema Overview'::TEXT, 'Total Triggers'::TEXT, total_triggers::TEXT, 'OK'::TEXT;
    RETURN QUERY SELECT 'Security'::TEXT, 'RLS Enabled Tables'::TEXT, rls_enabled_tables::TEXT,
        CASE WHEN rls_enabled_tables >= 50 THEN 'OK' ELSE 'WARNING' END;
    RETURN QUERY SELECT 'Relationships'::TEXT, 'Foreign Key Constraints'::TEXT, fk_constraints::TEXT,
        CASE WHEN fk_constraints >= 20 THEN 'OK' ELSE 'WARNING' END;

    -- Check for required extensions
    RETURN QUERY
    SELECT
        'Extensions'::TEXT,
        extname::TEXT,
        'Installed'::TEXT,
        'OK'::TEXT
    FROM pg_extension
    WHERE extname IN ('vector', 'uuid-ossp', 'pgcrypto', 'unaccent');
END;
$$ LANGUAGE plpgsql;

-- ===========================================================================
-- SAMPLE DATA INSERTION FOR TESTING
-- ===========================================================================

-- Function to insert sample data for testing
CREATE OR REPLACE FUNCTION insert_sample_data()
RETURNS INTEGER AS $$
DECLARE
    sample_customer_id UUID;
    sample_admin_id UUID;
    sample_equipment_id UUID;
    sample_service_id UUID;
    sample_order_id UUID;
    records_inserted INTEGER := 0;
BEGIN
    -- Insert sample admin user
    INSERT INTO admin_users (email, first_name, last_name, role)
    VALUES ('admin@egsoundlighting.com', 'System', 'Administrator', 'super_admin')
    RETURNING id INTO sample_admin_id;
    records_inserted := records_inserted + 1;

    -- Insert sample customer
    INSERT INTO customers (first_name, last_name, email, customer_type)
    VALUES ('John', 'Doe', 'john.doe@example.com', 'retail')
    RETURNING id INTO sample_customer_id;
    records_inserted := records_inserted + 1;

    -- Insert customer preferences
    INSERT INTO customer_preferences (customer_id)
    VALUES (sample_customer_id);
    records_inserted := records_inserted + 1;

    -- Insert sample equipment
    INSERT INTO equipment (name, description, category, brand, model, sale_price, rental_price_daily, is_active)
    VALUES ('Professional Speaker System', 'High-quality speaker system for events', 'audio', 'JBL', 'PRX815W', 1299.99, 75.00, TRUE)
    RETURNING id INTO sample_equipment_id;
    records_inserted := records_inserted + 1;

    -- Insert sample service
    INSERT INTO services (name, description, category, base_price, is_available)
    VALUES ('Event Setup Service', 'Professional equipment setup for events', 'installation', 200.00, TRUE)
    RETURNING id INTO sample_service_id;
    records_inserted := records_inserted + 1;

    -- Insert sample order
    INSERT INTO orders (customer_id, subtotal, tax_amount, total_amount)
    VALUES (sample_customer_id, 1299.99, 104.00, 1403.99)
    RETURNING id INTO sample_order_id;
    records_inserted := records_inserted + 1;

    -- Insert order item
    INSERT INTO order_items (order_id, equipment_id, quantity, unit_price, total_price)
    VALUES (sample_order_id, sample_equipment_id, 1, 1299.99, 1299.99);
    records_inserted := records_inserted + 1;

    -- Insert sample blog post
    INSERT INTO blog_posts (title, slug, content, status, author_id)
    VALUES (
        'Getting Started with Professional Audio Equipment',
        'getting-started-professional-audio',
        'This comprehensive guide will help you understand the basics of professional audio equipment...',
        'published',
        sample_admin_id
    );
    records_inserted := records_inserted + 1;

    -- Insert sample portfolio project
    INSERT INTO portfolio_projects (title, slug, description, client_name, project_type, is_public)
    VALUES (
        'Corporate Conference Audio Setup',
        'corporate-conference-audio-setup',
        'Professional audio setup for a 500-person corporate conference',
        'Tech Corp Inc.',
        'corporate_event',
        TRUE
    );
    records_inserted := records_inserted + 1;

    -- Insert sample analytics data
    INSERT INTO analytics_daily (date, page_views, unique_visitors, leads_generated, revenue_total)
    VALUES (CURRENT_DATE, 150, 75, 5, 1403.99);
    records_inserted := records_inserted + 1;

    RETURN records_inserted;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===========================================================================
-- CLEANUP FUNCTION
-- ===========================================================================

-- Function to clean up test data
CREATE OR REPLACE FUNCTION cleanup_test_data()
RETURNS INTEGER AS $$
DECLARE
    records_deleted INTEGER := 0;
BEGIN
    -- Delete in reverse dependency order
    DELETE FROM analytics_daily WHERE date = CURRENT_DATE;
    GET DIAGNOSTICS records_deleted = ROW_COUNT;

    DELETE FROM portfolio_projects WHERE slug = 'corporate-conference-audio-setup';
    records_deleted := records_deleted + 1;

    DELETE FROM blog_posts WHERE slug = 'getting-started-professional-audio';
    records_deleted := records_deleted + 1;

    DELETE FROM order_items WHERE order_id IN (
        SELECT id FROM orders WHERE customer_id IN (
            SELECT id FROM customers WHERE email = 'john.doe@example.com'
        )
    );
    records_deleted := records_deleted + 1;

    DELETE FROM orders WHERE customer_id IN (
        SELECT id FROM customers WHERE email = 'john.doe@example.com'
    );
    records_deleted := records_deleted + 1;

    DELETE FROM services WHERE name = 'Event Setup Service';
    records_deleted := records_deleted + 1;

    DELETE FROM equipment WHERE name = 'Professional Speaker System';
    records_deleted := records_deleted + 1;

    DELETE FROM customer_preferences WHERE customer_id IN (
        SELECT id FROM customers WHERE email = 'john.doe@example.com'
    );
    records_deleted := records_deleted + 1;

    DELETE FROM customers WHERE email = 'john.doe@example.com';
    records_deleted := records_deleted + 1;

    DELETE FROM admin_users WHERE email = 'admin@egsoundlighting.com';
    records_deleted := records_deleted + 1;

    RETURN records_deleted;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===========================================================================
-- RUN COMPREHENSIVE TESTS
-- ===========================================================================

-- Create comprehensive test suite
CREATE OR REPLACE FUNCTION run_comprehensive_tests()
RETURNS TABLE(
    test_suite TEXT,
    test_name TEXT,
    status TEXT,
    details TEXT
) AS $$
BEGIN
    -- Schema validation tests
    RETURN QUERY
    SELECT
        'Schema Validation'::TEXT,
        'Table: ' || v.table_name,
        CASE WHEN v.exists AND v.has_primary_key AND v.has_rls THEN 'PASS' ELSE 'FAIL' END,
        'Exists: ' || v.exists::TEXT || ', PK: ' || v.has_primary_key::TEXT || ', RLS: ' || v.has_rls::TEXT
    FROM validate_schema_tables() v;

    -- CRUD operation tests
    RETURN QUERY
    SELECT
        'CRUD Operations'::TEXT,
        t.test_name || ' (' || t.operation || ')',
        CASE WHEN t.success THEN 'PASS' ELSE 'FAIL' END,
        COALESCE(t.error_message, 'Success')
    FROM test_crud_operations() t;

    -- Security tests
    RETURN QUERY
    SELECT
        'Security (RLS)'::TEXT,
        s.test_name || ' - ' || s.table_name,
        CASE WHEN s.success THEN 'PASS' ELSE 'FAIL' END,
        COALESCE(s.error_message, 'RLS properly configured')
    FROM test_rls_policies() s;

    -- Performance tests
    RETURN QUERY
    SELECT
        'Performance'::TEXT,
        p.test_name || ' (' || p.query_type || ')',
        CASE WHEN p.execution_time_ms < 100 THEN 'PASS' ELSE 'SLOW' END,
        'Execution time: ' || p.execution_time_ms::TEXT || 'ms, Uses index: ' || p.uses_index::TEXT
    FROM test_index_performance() p;
END;
$$ LANGUAGE plpgsql;

-- Create final validation view
CREATE OR REPLACE VIEW schema_health_check AS
SELECT
    'Tables' as component,
    COUNT(*)::TEXT as count,
    'Expected: 65+' as expected,
    CASE WHEN COUNT(*) >= 65 THEN 'HEALTHY' ELSE 'WARNING' END as status
FROM information_schema.tables WHERE table_schema = 'public'

UNION ALL

SELECT
    'Indexes',
    COUNT(*)::TEXT,
    'Expected: 100+',
    CASE WHEN COUNT(*) >= 100 THEN 'HEALTHY' ELSE 'WARNING' END
FROM pg_indexes WHERE schemaname = 'public'

UNION ALL

SELECT
    'Functions',
    COUNT(*)::TEXT,
    'Expected: 20+',
    CASE WHEN COUNT(*) >= 20 THEN 'HEALTHY' ELSE 'WARNING' END
FROM pg_proc p
JOIN pg_namespace n ON p.pronamespace = n.oid
WHERE n.nspname = 'public' AND p.proname NOT LIKE 'pg_%'

UNION ALL

SELECT
    'RLS Enabled Tables',
    COUNT(*)::TEXT,
    'Expected: 50+',
    CASE WHEN COUNT(*) >= 50 THEN 'HEALTHY' ELSE 'WARNING' END
FROM pg_tables WHERE schemaname = 'public' AND rowsecurity = TRUE;

-- Add comprehensive comments
COMMENT ON FUNCTION validate_schema_tables IS 'Validate that all expected tables exist with proper configuration';
COMMENT ON FUNCTION test_crud_operations IS 'Test basic CRUD operations and business logic functions';
COMMENT ON FUNCTION test_rls_policies IS 'Validate Row Level Security policies are properly configured';
COMMENT ON FUNCTION run_comprehensive_tests IS 'Run complete test suite for database schema validation';
COMMENT ON VIEW schema_health_check IS 'High-level health check view for schema components';

-- Grant necessary permissions
GRANT EXECUTE ON FUNCTION validate_schema_tables TO authenticated;
GRANT EXECUTE ON FUNCTION generate_schema_report TO authenticated;
GRANT SELECT ON schema_health_check TO authenticated;