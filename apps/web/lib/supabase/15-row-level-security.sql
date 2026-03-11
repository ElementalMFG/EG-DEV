-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 15: Row Level Security Policies
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- ===========================================================================
-- ENABLE ROW LEVEL SECURITY ON ALL TABLES
-- ===========================================================================

-- AI Operations Tables
ALTER TABLE embeddings ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_operation_costs ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_processing_queue ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_model_performance ENABLE ROW LEVEL SECURITY;

-- Customer Management Tables
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_auth_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_activity_log ENABLE ROW LEVEL SECURITY;

-- E-commerce Tables
ALTER TABLE shopping_cart ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_attempts ENABLE ROW LEVEL SECURITY;

-- Rental Management Tables
ALTER TABLE rentals ENABLE ROW LEVEL SECURITY;
ALTER TABLE rental_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE rental_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE rental_extensions ENABLE ROW LEVEL SECURITY;
ALTER TABLE rental_late_returns ENABLE ROW LEVEL SECURITY;
ALTER TABLE rental_maintenance_schedules ENABLE ROW LEVEL SECURITY;

-- CRM Tables
ALTER TABLE customer_wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_pricing ENABLE ROW LEVEL SECURITY;
ALTER TABLE loyalty_rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE loyalty_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_reviews ENABLE ROW LEVEL SECURITY;

-- Communication Tables
ALTER TABLE email_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_queue ENABLE ROW LEVEL SECURITY;
ALTER TABLE communication_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE sms_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_campaigns ENABLE ROW LEVEL SECURITY;

-- Lead Management Tables
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_sequences ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_email_sequences ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiry_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE google_integrations ENABLE ROW LEVEL SECURITY;

-- Product Management Tables
ALTER TABLE equipment ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE equipment_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_attributes ENABLE ROW LEVEL SECURITY;
ALTER TABLE equipment_attribute_values ENABLE ROW LEVEL SECURITY;
ALTER TABLE equipment_bundles ENABLE ROW LEVEL SECURITY;
ALTER TABLE equipment_bundle_items ENABLE ROW LEVEL SECURITY;

-- Content & SEO Tables
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_keywords ENABLE ROW LEVEL SECURITY;
ALTER TABLE backlink_opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_audits ENABLE ROW LEVEL SECURITY;

-- Portfolio Tables
ALTER TABLE portfolio_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_timeline ENABLE ROW LEVEL SECURITY;

-- Analytics Tables
ALTER TABLE analytics_daily ENABLE ROW LEVEL SECURITY;
ALTER TABLE competitor_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_metrics_realtime ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_performance_daily ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_journey_analytics ENABLE ROW LEVEL SECURITY;

-- Admin Tables
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE automated_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE automated_task_executions ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE system_health_checks ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_audit_log ENABLE ROW LEVEL SECURITY;

-- Customer Preferences & Media Tables
ALTER TABLE customer_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_thumbnails ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_collection_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_usage_analytics ENABLE ROW LEVEL SECURITY;

-- ===========================================================================
-- UTILITY FUNCTIONS FOR RLS
-- ===========================================================================

-- Function to check if user is authenticated
CREATE OR REPLACE FUNCTION auth.user_id() RETURNS UUID AS $$
    SELECT COALESCE(
        auth.uid()::UUID,
        (current_setting('request.jwt.claims', TRUE)::jsonb ->> 'sub')::UUID
    );
$$ LANGUAGE SQL STABLE;

-- Function to check if user is admin
CREATE OR REPLACE FUNCTION auth.is_admin() RETURNS BOOLEAN AS $$
    SELECT EXISTS (
        SELECT 1 FROM admin_users
        WHERE id = auth.uid()::UUID
        AND is_active = TRUE
        AND role IN ('super_admin', 'admin')
    );
$$ LANGUAGE SQL STABLE SECURITY DEFINER;

-- Function to check admin role level
CREATE OR REPLACE FUNCTION auth.has_admin_role(required_role TEXT) RETURNS BOOLEAN AS $$
    SELECT EXISTS (
        SELECT 1 FROM admin_users
        WHERE id = auth.uid()::UUID
        AND is_active = TRUE
        AND CASE required_role
            WHEN 'super_admin' THEN role = 'super_admin'
            WHEN 'admin' THEN role IN ('super_admin', 'admin')
            WHEN 'manager' THEN role IN ('super_admin', 'admin', 'manager')
            WHEN 'editor' THEN role IN ('super_admin', 'admin', 'manager', 'editor')
            ELSE role IN ('super_admin', 'admin', 'manager', 'editor', 'viewer')
        END
    );
$$ LANGUAGE SQL STABLE SECURITY DEFINER;

-- Function to check if user has specific permission
CREATE OR REPLACE FUNCTION auth.has_permission(permission_name TEXT) RETURNS BOOLEAN AS $$
    SELECT EXISTS (
        SELECT 1 FROM admin_users
        WHERE id = auth.uid()::UUID
        AND is_active = TRUE
        AND (
            role IN ('super_admin', 'admin')
            OR permissions ? permission_name
            OR permission_name = ANY(permission_groups)
        )
    );
$$ LANGUAGE SQL STABLE SECURITY DEFINER;

-- ===========================================================================
-- CUSTOMER DATA POLICIES
-- ===========================================================================

-- Customers can view and update their own data
CREATE POLICY "Customers can view own profile" ON customers
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Customers can update own profile" ON customers
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can manage all customers" ON customers
    FOR ALL USING (auth.has_admin_role('viewer'));

-- Customer addresses
CREATE POLICY "Customers can manage own addresses" ON customer_addresses
    FOR ALL USING (customer_id = auth.uid());

CREATE POLICY "Admins can view all addresses" ON customer_addresses
    FOR SELECT USING (auth.has_admin_role('viewer'));

-- Customer sessions
CREATE POLICY "Customers can view own sessions" ON customer_sessions
    FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Admins can view all sessions" ON customer_sessions
    FOR SELECT USING (auth.has_admin_role('viewer'));

-- Customer preferences
CREATE POLICY "Customers can manage own preferences" ON customer_preferences
    FOR ALL USING (customer_id = auth.uid());

CREATE POLICY "Admins can view all preferences" ON customer_preferences
    FOR SELECT USING (auth.has_admin_role('viewer'));

-- ===========================================================================
-- E-COMMERCE POLICIES
-- ===========================================================================

-- Shopping cart
CREATE POLICY "Customers can manage own cart" ON shopping_cart
    FOR ALL USING (customer_id = auth.uid());

CREATE POLICY "Admins can view all carts" ON shopping_cart
    FOR SELECT USING (auth.has_admin_role('viewer'));

-- Orders
CREATE POLICY "Customers can view own orders" ON orders
    FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Admins can manage all orders" ON orders
    FOR ALL USING (auth.has_admin_role('viewer'));

-- Order items
CREATE POLICY "Customers can view own order items" ON order_items
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM orders
            WHERE orders.id = order_items.order_id
            AND orders.customer_id = auth.uid()
        )
    );

CREATE POLICY "Admins can manage all order items" ON order_items
    FOR ALL USING (auth.has_admin_role('viewer'));

-- Payment methods
CREATE POLICY "Customers can manage own payment methods" ON payment_methods
    FOR ALL USING (customer_id = auth.uid());

CREATE POLICY "Admins can view payment methods" ON payment_methods
    FOR SELECT USING (auth.has_admin_role('admin'));

-- Payments
CREATE POLICY "Customers can view own payments" ON payments
    FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Admins can manage all payments" ON payments
    FOR ALL USING (auth.has_admin_role('viewer'));

-- ===========================================================================
-- RENTAL MANAGEMENT POLICIES
-- ===========================================================================

-- Rentals
CREATE POLICY "Customers can view own rentals" ON rentals
    FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Admins can manage all rentals" ON rentals
    FOR ALL USING (auth.has_admin_role('viewer'));

-- Rental items
CREATE POLICY "Customers can view own rental items" ON rental_items
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM rentals
            WHERE rentals.id = rental_items.rental_id
            AND rentals.customer_id = auth.uid()
        )
    );

CREATE POLICY "Admins can manage all rental items" ON rental_items
    FOR ALL USING (auth.has_admin_role('viewer'));

-- ===========================================================================
-- CRM POLICIES
-- ===========================================================================

-- Customer wishlists
CREATE POLICY "Customers can manage own wishlists" ON customer_wishlists
    FOR ALL USING (customer_id = auth.uid());

CREATE POLICY "Admins can view all wishlists" ON customer_wishlists
    FOR SELECT USING (auth.has_admin_role('viewer'));

-- Customer notifications
CREATE POLICY "Customers can view own notifications" ON customer_notifications
    FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Customers can update own notifications" ON customer_notifications
    FOR UPDATE USING (customer_id = auth.uid());

CREATE POLICY "Admins can manage all notifications" ON customer_notifications
    FOR ALL USING (auth.has_admin_role('viewer'));

-- Customer pricing
CREATE POLICY "Admins can manage customer pricing" ON customer_pricing
    FOR ALL USING (auth.has_admin_role('manager'));

-- Loyalty rewards
CREATE POLICY "Customers can view own loyalty data" ON loyalty_rewards
    FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Admins can manage loyalty rewards" ON loyalty_rewards
    FOR ALL USING (auth.has_admin_role('viewer'));

-- Customer reviews
CREATE POLICY "Customers can manage own reviews" ON customer_reviews
    FOR ALL USING (customer_id = auth.uid());

CREATE POLICY "Admins can manage all reviews" ON customer_reviews
    FOR ALL USING (auth.has_admin_role('viewer'));

CREATE POLICY "Public can view approved reviews" ON customer_reviews
    FOR SELECT USING (status = 'approved');

-- ===========================================================================
-- LEAD MANAGEMENT POLICIES
-- ===========================================================================

-- Leads
CREATE POLICY "Admins can manage leads" ON leads
    FOR ALL USING (auth.has_admin_role('viewer'));

-- Appointments
CREATE POLICY "Customers can view own appointments" ON appointments
    FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Leads can view own appointments" ON appointments
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM leads
            WHERE leads.id = appointments.lead_id
            AND leads.email = auth.jwt() ->> 'email'
        )
    );

CREATE POLICY "Admins can manage all appointments" ON appointments
    FOR ALL USING (auth.has_admin_role('viewer'));

-- ===========================================================================
-- PRODUCT CATALOG POLICIES
-- ===========================================================================

-- Equipment (public readable, admin manageable)
CREATE POLICY "Equipment is publicly viewable" ON equipment
    FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Admins can manage equipment" ON equipment
    FOR ALL USING (auth.has_admin_role('editor'));

-- Services (public readable, admin manageable)
CREATE POLICY "Services are publicly viewable" ON services
    FOR SELECT USING (is_available = TRUE);

CREATE POLICY "Admins can manage services" ON services
    FOR ALL USING (auth.has_admin_role('editor'));

-- Equipment categories
CREATE POLICY "Categories are publicly viewable" ON equipment_categories
    FOR SELECT USING (is_active = TRUE AND is_visible = TRUE);

CREATE POLICY "Admins can manage categories" ON equipment_categories
    FOR ALL USING (auth.has_admin_role('editor'));

-- ===========================================================================
-- CONTENT POLICIES
-- ===========================================================================

-- Blog posts
CREATE POLICY "Published blog posts are public" ON blog_posts
    FOR SELECT USING (status = 'published');

CREATE POLICY "Admins can manage blog posts" ON blog_posts
    FOR ALL USING (auth.has_admin_role('editor'));

-- Portfolio projects
CREATE POLICY "Public portfolio projects viewable" ON portfolio_projects
    FOR SELECT USING (status = 'active' AND is_public = TRUE);

CREATE POLICY "Admins can manage portfolio" ON portfolio_projects
    FOR ALL USING (auth.has_admin_role('editor'));

-- Testimonials
CREATE POLICY "Approved testimonials are public" ON testimonials
    FOR SELECT USING (status = 'approved' AND public = TRUE);

CREATE POLICY "Admins can manage testimonials" ON testimonials
    FOR ALL USING (auth.has_admin_role('viewer'));

-- ===========================================================================
-- MEDIA POLICIES
-- ===========================================================================

-- Media files
CREATE POLICY "Public media viewable" ON media_files
    FOR SELECT USING (
        usage_rights IN ('public', 'marketing_approved')
        OR approved_for_use = TRUE
    );

CREATE POLICY "Admins can manage media" ON media_files
    FOR ALL USING (auth.has_admin_role('editor'));

-- Media thumbnails
CREATE POLICY "Thumbnails follow parent media policy" ON media_thumbnails
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM media_files
            WHERE media_files.id = media_thumbnails.media_id
            AND (
                usage_rights IN ('public', 'marketing_approved')
                OR approved_for_use = TRUE
            )
        )
    );

-- ===========================================================================
-- ADMIN POLICIES
-- ===========================================================================

-- Admin users
CREATE POLICY "Admins can view admin profiles" ON admin_users
    FOR SELECT USING (auth.has_admin_role('viewer'));

CREATE POLICY "Admins can update own profile" ON admin_users
    FOR UPDATE USING (id = auth.uid());

CREATE POLICY "Super admins can manage all admin users" ON admin_users
    FOR ALL USING (auth.has_admin_role('super_admin'));

-- Admin notifications
CREATE POLICY "Admins can view own notifications" ON admin_notifications
    FOR SELECT USING (admin_user_id = auth.uid());

CREATE POLICY "Admins can update own notifications" ON admin_notifications
    FOR UPDATE USING (admin_user_id = auth.uid());

CREATE POLICY "Managers can manage team notifications" ON admin_notifications
    FOR ALL USING (auth.has_admin_role('manager'));

-- ===========================================================================
-- AI OPERATIONS POLICIES
-- ===========================================================================

-- AI embeddings (admin only)
CREATE POLICY "Admins can manage AI embeddings" ON embeddings
    FOR ALL USING (auth.has_admin_role('editor'));

-- Generated content
CREATE POLICY "Admins can manage AI content" ON generated_content
    FOR ALL USING (auth.has_admin_role('editor'));

-- AI operation costs
CREATE POLICY "Admins can view AI costs" ON ai_operation_costs
    FOR SELECT USING (auth.has_admin_role('viewer'));

CREATE POLICY "Managers can manage AI costs" ON ai_operation_costs
    FOR ALL USING (auth.has_admin_role('manager'));

-- ===========================================================================
-- ANALYTICS POLICIES
-- ===========================================================================

-- Analytics data (admin only)
CREATE POLICY "Admins can view analytics" ON analytics_daily
    FOR SELECT USING (auth.has_admin_role('viewer'));

CREATE POLICY "Managers can manage analytics" ON analytics_daily
    FOR ALL USING (auth.has_admin_role('manager'));

-- Competitor analysis
CREATE POLICY "Admins can manage competitor data" ON competitor_analysis
    FOR ALL USING (auth.has_admin_role('manager'));

-- ===========================================================================
-- COMMUNICATION POLICIES
-- ===========================================================================

-- Email templates
CREATE POLICY "Editors can manage email templates" ON email_templates
    FOR ALL USING (auth.has_admin_role('editor'));

-- Communication logs
CREATE POLICY "Admins can view communication logs" ON communication_logs
    FOR SELECT USING (auth.has_admin_role('viewer'));

CREATE POLICY "Customer service can manage communication" ON communication_logs
    FOR ALL USING (
        auth.has_admin_role('viewer')
        OR auth.has_permission('customer_service')
    );

-- ===========================================================================
-- BYPASS POLICIES FOR SERVICE ROLE
-- ===========================================================================

-- Allow service role to bypass all RLS
CREATE POLICY "Service role bypass" ON customers
    FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');

-- Apply similar bypass to all other tables
DO $$
DECLARE
    table_name TEXT;
    schema_name TEXT := 'public';
BEGIN
    FOR table_name IN
        SELECT tablename FROM pg_tables WHERE schemaname = schema_name
    LOOP
        EXECUTE format('
            CREATE POLICY "Service role bypass" ON %I.%I
            FOR ALL USING (auth.jwt() ->> ''role'' = ''service_role'')
        ', schema_name, table_name);
    END LOOP;
EXCEPTION
    WHEN duplicate_object THEN
        -- Policy already exists, skip
        NULL;
END
$$;

-- ===========================================================================
-- SECURITY FUNCTIONS FOR FINE-GRAINED ACCESS
-- ===========================================================================

-- Function to check if user can access order
CREATE OR REPLACE FUNCTION can_access_order(order_id UUID) RETURNS BOOLEAN AS $$
    SELECT EXISTS (
        SELECT 1 FROM orders o
        WHERE o.id = order_id
        AND (
            o.customer_id = auth.uid()
            OR auth.has_admin_role('viewer')
        )
    );
$$ LANGUAGE SQL STABLE SECURITY DEFINER;

-- Function to check if user can access rental
CREATE OR REPLACE FUNCTION can_access_rental(rental_id UUID) RETURNS BOOLEAN AS $$
    SELECT EXISTS (
        SELECT 1 FROM rentals r
        WHERE r.id = rental_id
        AND (
            r.customer_id = auth.uid()
            OR auth.has_admin_role('viewer')
        )
    );
$$ LANGUAGE SQL STABLE SECURITY DEFINER;

-- Function to check equipment visibility
CREATE OR REPLACE FUNCTION equipment_visible(equipment_id UUID) RETURNS BOOLEAN AS $$
    SELECT EXISTS (
        SELECT 1 FROM equipment e
        WHERE e.id = equipment_id
        AND (
            (e.is_active = TRUE AND e.availability_status != 'discontinued')
            OR auth.has_admin_role('viewer')
        )
    );
$$ LANGUAGE SQL STABLE SECURITY DEFINER;

-- ===========================================================================
-- RLS MONITORING AND LOGGING
-- ===========================================================================

-- Create view for RLS policy monitoring
CREATE OR REPLACE VIEW rls_policy_status AS
SELECT
    schemaname,
    tablename,
    rowsecurity as rls_enabled,
    (SELECT count(*) FROM pg_policies p WHERE p.tablename = t.tablename) as policy_count
FROM pg_tables t
WHERE schemaname = 'public'
ORDER BY tablename;

COMMENT ON VIEW rls_policy_status IS 'Monitor RLS status and policy count for all tables';

-- Add security context logging
CREATE OR REPLACE FUNCTION log_security_context() RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO admin_audit_log (
        admin_user_id,
        action_type,
        action_description,
        resource_type,
        resource_id,
        before_state,
        after_state,
        risk_level
    ) VALUES (
        auth.uid(),
        TG_OP,
        'RLS policy ' || TG_OP || ' on ' || TG_TABLE_NAME,
        TG_TABLE_NAME,
        COALESCE(NEW.id, OLD.id)::TEXT,
        CASE WHEN TG_OP != 'INSERT' THEN to_jsonb(OLD) ELSE '{}'::jsonb END,
        CASE WHEN TG_OP != 'DELETE' THEN to_jsonb(NEW) ELSE '{}'::jsonb END,
        CASE
            WHEN TG_TABLE_NAME IN ('customers', 'payments', 'admin_users') THEN 'high'
            WHEN TG_TABLE_NAME IN ('orders', 'rentals') THEN 'medium'
            ELSE 'low'
        END
    );
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Add comprehensive comments
COMMENT ON FUNCTION auth.is_admin IS 'Check if current user has admin privileges';
COMMENT ON FUNCTION auth.has_admin_role IS 'Check if current user has specific admin role level';
COMMENT ON FUNCTION auth.has_permission IS 'Check if current user has specific permission';
COMMENT ON FUNCTION can_access_order IS 'Security function to check order access rights';
COMMENT ON FUNCTION can_access_rental IS 'Security function to check rental access rights';
COMMENT ON FUNCTION equipment_visible IS 'Security function to check equipment visibility';

-- Grant necessary permissions
GRANT USAGE ON SCHEMA auth TO authenticated, anon;
GRANT EXECUTE ON FUNCTION auth.user_id TO authenticated, anon;
GRANT EXECUTE ON FUNCTION auth.is_admin TO authenticated;
GRANT EXECUTE ON FUNCTION auth.has_admin_role TO authenticated;
GRANT EXECUTE ON FUNCTION auth.has_permission TO authenticated;