-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 17: Triggers & Automation
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- ===========================================================================
-- AUDIT TRAIL TRIGGERS
-- ===========================================================================

-- Enhanced audit trigger function with business context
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
            (NEW ->> 'id'),
            (OLD ->> 'id'),
            gen_random_uuid()::TEXT
        ),
        COALESCE(
            (NEW ->> 'name'),
            (NEW ->> 'title'),
            (NEW ->> 'email'),
            'Unknown'
        ),
        old_data,
        new_data,
        risk_level,
        COALESCE(
            current_setting('request.headers', true)::json->>'x-forwarded-for',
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

-- Apply audit triggers to sensitive tables
DO $$
DECLARE
    table_name TEXT;
    audit_tables TEXT[] := ARRAY[
        'customers', 'admin_users', 'orders', 'payments', 'rentals',
        'customer_pricing', 'loyalty_rewards', 'equipment', 'services',
        'blog_posts', 'portfolio_projects', 'testimonials'
    ];
BEGIN
    FOREACH table_name IN ARRAY audit_tables
    LOOP
        EXECUTE format('
            CREATE TRIGGER audit_trigger_%s
                AFTER INSERT OR UPDATE OR DELETE ON %I
                FOR EACH ROW EXECUTE FUNCTION audit_trigger_function()
        ', table_name, table_name);
    END LOOP;
END
$$;

-- ===========================================================================
-- AUTOMATED FIELD UPDATES
-- ===========================================================================

-- Function to update customer totals when orders change
CREATE OR REPLACE FUNCTION update_customer_totals()
RETURNS TRIGGER AS $$
DECLARE
    customer_id UUID;
    total_spent DECIMAL(10,2);
    total_orders INTEGER;
BEGIN
    -- Get customer_id from NEW or OLD record
    customer_id := COALESCE(NEW.customer_id, OLD.customer_id);

    IF customer_id IS NULL THEN
        RETURN COALESCE(NEW, OLD);
    END IF;

    -- Calculate new totals
    SELECT
        COALESCE(SUM(total_amount), 0),
        COUNT(*)
    INTO total_spent, total_orders
    FROM orders
    WHERE customer_id = customer_id
    AND status NOT IN ('cancelled', 'refunded');

    -- Update customer record
    UPDATE customers SET
        total_spent = total_spent,
        total_orders = total_orders,
        updated_at = NOW()
    WHERE id = customer_id;

    -- Recalculate customer tier
    PERFORM calculate_customer_tier(customer_id);

    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for order changes affecting customer totals
CREATE TRIGGER update_customer_totals_trigger
    AFTER INSERT OR UPDATE OR DELETE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_customer_totals();

-- Function to update equipment quantities when rentals change
CREATE OR REPLACE FUNCTION update_equipment_rental_counts()
RETURNS TRIGGER AS $$
DECLARE
    equipment_ids UUID[];
    equipment_id UUID;
BEGIN
    -- Collect equipment IDs from rental items
    IF TG_OP = 'DELETE' THEN
        SELECT array_agg(DISTINCT ri.equipment_id)
        INTO equipment_ids
        FROM rental_items ri
        WHERE ri.rental_id = OLD.id;
    ELSE
        SELECT array_agg(DISTINCT ri.equipment_id)
        INTO equipment_ids
        FROM rental_items ri
        WHERE ri.rental_id = NEW.id;
    END IF;

    -- Update each equipment's quantities and counts
    FOREACH equipment_id IN ARRAY equipment_ids
    LOOP
        PERFORM update_equipment_quantities(equipment_id);

        -- Update rental count for completed rentals
        UPDATE equipment SET
            rental_count = (
                SELECT COUNT(*)
                FROM rental_items ri
                JOIN rentals r ON r.id = ri.rental_id
                WHERE ri.equipment_id = equipment_id
                AND r.status = 'completed'
            ),
            updated_at = NOW()
        WHERE id = equipment_id;
    END LOOP;

    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for rental status changes
CREATE TRIGGER update_equipment_rental_counts_trigger
    AFTER INSERT OR UPDATE OR DELETE ON rentals
    FOR EACH ROW EXECUTE FUNCTION update_equipment_rental_counts();

-- ===========================================================================
-- BUSINESS AUTOMATION TRIGGERS
-- ===========================================================================

-- Function to automatically generate order numbers
CREATE OR REPLACE FUNCTION auto_generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.order_number IS NULL THEN
        NEW.order_number := generate_order_number();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER auto_generate_order_number_trigger
    BEFORE INSERT ON orders
    FOR EACH ROW EXECUTE FUNCTION auto_generate_order_number();

-- Function to automatically generate rental numbers
CREATE OR REPLACE FUNCTION auto_generate_rental_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.rental_number IS NULL THEN
        NEW.rental_number := generate_rental_number();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER auto_generate_rental_number_trigger
    BEFORE INSERT ON rentals
    FOR EACH ROW EXECUTE FUNCTION auto_generate_rental_number();

-- Function to auto-calculate order item totals
CREATE OR REPLACE FUNCTION auto_calculate_order_item_total()
RETURNS TRIGGER AS $$
BEGIN
    NEW.total_price := NEW.quantity * NEW.unit_price;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER auto_calculate_order_item_total_trigger
    BEFORE INSERT OR UPDATE ON order_items
    FOR EACH ROW EXECUTE FUNCTION auto_calculate_order_item_total();

-- ===========================================================================
-- NOTIFICATION TRIGGERS
-- ===========================================================================

-- Function to send notifications on order status changes
CREATE OR REPLACE FUNCTION notify_order_status_change()
RETURNS TRIGGER AS $$
DECLARE
    notification_title TEXT;
    notification_message TEXT;
    notification_type TEXT;
BEGIN
    -- Only send notifications for status changes
    IF TG_OP = 'UPDATE' AND OLD.status != NEW.status THEN

        -- Determine notification content based on new status
        CASE NEW.status
            WHEN 'confirmed' THEN
                notification_title := 'Order Confirmed';
                notification_message := 'Your order #' || NEW.order_number || ' has been confirmed.';
                notification_type := 'order_confirmed';
            WHEN 'shipped' THEN
                notification_title := 'Order Shipped';
                notification_message := 'Your order #' || NEW.order_number || ' has been shipped.';
                notification_type := 'order_shipped';
            WHEN 'delivered' THEN
                notification_title := 'Order Delivered';
                notification_message := 'Your order #' || NEW.order_number || ' has been delivered.';
                notification_type := 'order_delivered';
            WHEN 'cancelled' THEN
                notification_title := 'Order Cancelled';
                notification_message := 'Your order #' || NEW.order_number || ' has been cancelled.';
                notification_type := 'order_cancelled';
            ELSE
                RETURN NEW; -- No notification for other statuses
        END CASE;

        -- Queue notification if customer exists
        IF NEW.customer_id IS NOT NULL THEN
            PERFORM queue_notification(
                'customer',
                NEW.customer_id,
                notification_type,
                notification_title,
                notification_message,
                ARRAY['email', 'in_app'],
                NULL,
                NOW(),
                CASE NEW.status
                    WHEN 'cancelled' THEN 4
                    ELSE 3
                END
            );
        END IF;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER notify_order_status_change_trigger
    AFTER UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION notify_order_status_change();

-- Function to send notifications on rental status changes
CREATE OR REPLACE FUNCTION notify_rental_status_change()
RETURNS TRIGGER AS $$
DECLARE
    notification_title TEXT;
    notification_message TEXT;
    notification_type TEXT;
BEGIN
    IF TG_OP = 'UPDATE' AND OLD.status != NEW.status THEN

        CASE NEW.status
            WHEN 'confirmed' THEN
                notification_title := 'Rental Confirmed';
                notification_message := 'Your rental #' || NEW.rental_number || ' has been confirmed.';
                notification_type := 'rental_confirmed';
            WHEN 'picked_up' THEN
                notification_title := 'Equipment Picked Up';
                notification_message := 'Equipment for rental #' || NEW.rental_number || ' has been picked up.';
                notification_type := 'rental_picked_up';
            WHEN 'overdue' THEN
                notification_title := 'Rental Overdue';
                notification_message := 'Your rental #' || NEW.rental_number || ' is overdue. Please return equipment ASAP.';
                notification_type := 'rental_overdue';
            WHEN 'returned' THEN
                notification_title := 'Rental Returned';
                notification_message := 'Thank you for returning rental #' || NEW.rental_number || '.';
                notification_type := 'rental_returned';
            ELSE
                RETURN NEW;
        END CASE;

        IF NEW.customer_id IS NOT NULL THEN
            PERFORM queue_notification(
                'customer',
                NEW.customer_id,
                notification_type,
                notification_title,
                notification_message,
                ARRAY['email', 'sms', 'in_app'],
                NULL,
                NOW(),
                CASE NEW.status
                    WHEN 'overdue' THEN 5
                    ELSE 3
                END
            );
        END IF;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER notify_rental_status_change_trigger
    AFTER UPDATE ON rentals
    FOR EACH ROW EXECUTE FUNCTION notify_rental_status_change();

-- ===========================================================================
-- LOYALTY POINTS AUTOMATION
-- ===========================================================================

-- Function to automatically award loyalty points
CREATE OR REPLACE FUNCTION auto_award_loyalty_points()
RETURNS TRIGGER AS $$
BEGIN
    -- Award points when order is completed
    IF TG_OP = 'UPDATE' AND OLD.status != 'completed' AND NEW.status = 'completed' THEN
        PERFORM award_loyalty_points(NEW.customer_id, NEW.id, NULL, 'purchase');
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER auto_award_loyalty_points_trigger
    AFTER UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION auto_award_loyalty_points();

-- Function to award points for rentals
CREATE OR REPLACE FUNCTION auto_award_rental_points()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'UPDATE' AND OLD.status != 'completed' AND NEW.status = 'completed' THEN
        PERFORM award_loyalty_points(NEW.customer_id, NULL, NEW.id, 'rental');
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER auto_award_rental_points_trigger
    AFTER UPDATE ON rentals
    FOR EACH ROW EXECUTE FUNCTION auto_award_rental_points();

-- ===========================================================================
-- SEO AND CONTENT AUTOMATION
-- ===========================================================================

-- Function to update search index when content changes
CREATE OR REPLACE FUNCTION update_search_vectors()
RETURNS TRIGGER AS $$
BEGIN
    -- This trigger ensures search vectors are updated when content changes
    -- The actual full-text search indexes are automatically maintained by PostgreSQL

    -- Update view count and last activity for analytics
    IF TG_TABLE_NAME = 'blog_posts' AND TG_OP = 'UPDATE' THEN
        -- Track significant content changes
        IF OLD.content != NEW.content OR OLD.title != NEW.title THEN
            NEW.updated_at := NOW();

            -- Reset performance metrics for updated content
            NEW.view_count := GREATEST(NEW.view_count, 0);
        END IF;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to content tables
CREATE TRIGGER update_search_vectors_blog_trigger
    BEFORE UPDATE ON blog_posts
    FOR EACH ROW EXECUTE FUNCTION update_search_vectors();

CREATE TRIGGER update_search_vectors_equipment_trigger
    BEFORE UPDATE ON equipment
    FOR EACH ROW EXECUTE FUNCTION update_search_vectors();

-- ===========================================================================
-- INVENTORY MANAGEMENT TRIGGERS
-- ===========================================================================

-- Function to check stock levels and create alerts
CREATE OR REPLACE FUNCTION check_stock_levels()
RETURNS TRIGGER AS $$
DECLARE
    alert_message TEXT;
BEGIN
    -- Check if equipment is below reorder point
    IF NEW.available_quantity <= NEW.reorder_point AND NEW.is_active = TRUE THEN
        alert_message := 'Equipment "' || NEW.name || '" is below reorder point (' ||
                        NEW.available_quantity || ' remaining, reorder at ' || NEW.reorder_point || ')';

        -- Create admin notification
        INSERT INTO admin_notifications (
            admin_user_id,
            type,
            severity,
            title,
            message,
            action_required,
            related_entity_type,
            related_entity_id
        ) VALUES (
            (SELECT id FROM admin_users WHERE role = 'admin' AND is_active = TRUE LIMIT 1),
            'inventory_alert',
            'medium',
            'Low Stock Alert',
            alert_message,
            TRUE,
            'equipment',
            NEW.id
        );
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER check_stock_levels_trigger
    AFTER UPDATE ON equipment
    FOR EACH ROW EXECUTE FUNCTION check_stock_levels();

-- ===========================================================================
-- MAINTENANCE SCHEDULING TRIGGERS
-- ===========================================================================

-- Function to schedule maintenance based on usage
CREATE OR REPLACE FUNCTION schedule_maintenance()
RETURNS TRIGGER AS $$
DECLARE
    maintenance_needed BOOLEAN := FALSE;
    next_maintenance DATE;
BEGIN
    -- Check if maintenance is needed based on rental count or time
    IF TG_TABLE_NAME = 'equipment' AND TG_OP = 'UPDATE' THEN
        -- Schedule based on rental count
        IF NEW.rental_count % 50 = 0 AND NEW.rental_count > OLD.rental_count THEN
            maintenance_needed := TRUE;
        END IF;

        -- Schedule based on time if next_maintenance_date is past
        IF NEW.next_maintenance_date <= CURRENT_DATE THEN
            maintenance_needed := TRUE;
        END IF;

        IF maintenance_needed THEN
            -- Calculate next maintenance date
            next_maintenance := CURRENT_DATE + INTERVAL '90 days';

            -- Update equipment
            UPDATE equipment SET
                next_maintenance_date = next_maintenance,
                updated_at = NOW()
            WHERE id = NEW.id;

            -- Create maintenance task
            INSERT INTO automated_tasks (
                task_name,
                task_type,
                description,
                status,
                configuration,
                business_critical
            ) VALUES (
                'maintenance_' || NEW.id,
                'maintenance',
                'Scheduled maintenance for ' || NEW.name,
                'active',
                jsonb_build_object(
                    'equipment_id', NEW.id,
                    'maintenance_type', 'preventive',
                    'scheduled_date', next_maintenance
                ),
                TRUE
            );
        END IF;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER schedule_maintenance_trigger
    AFTER UPDATE ON equipment
    FOR EACH ROW EXECUTE FUNCTION schedule_maintenance();

-- ===========================================================================
-- LATE FEE CALCULATION TRIGGERS
-- ===========================================================================

-- Function to automatically calculate late fees
CREATE OR REPLACE FUNCTION auto_calculate_late_fees()
RETURNS TRIGGER AS $$
BEGIN
    -- Calculate late fees when rental becomes overdue or is returned late
    IF TG_OP = 'UPDATE' AND (
        (OLD.status != 'overdue' AND NEW.status = 'overdue') OR
        (OLD.status != 'returned' AND NEW.status = 'returned' AND NEW.actual_return_date > NEW.rental_end_date)
    ) THEN
        PERFORM calculate_late_fees(NEW.id);
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER auto_calculate_late_fees_trigger
    AFTER UPDATE ON rentals
    FOR EACH ROW EXECUTE FUNCTION auto_calculate_late_fees();

-- ===========================================================================
-- ANALYTICS UPDATE TRIGGERS
-- ===========================================================================

-- Function to update daily analytics in real-time
CREATE OR REPLACE FUNCTION update_daily_analytics()
RETURNS TRIGGER AS $$
DECLARE
    today_date DATE := CURRENT_DATE;
BEGIN
    -- Update analytics for completed orders
    IF TG_TABLE_NAME = 'orders' AND TG_OP = 'UPDATE' AND
       OLD.status != 'completed' AND NEW.status = 'completed' THEN

        INSERT INTO analytics_daily (date, orders_placed, revenue_total)
        VALUES (today_date, 1, NEW.total_amount)
        ON CONFLICT (date) DO UPDATE SET
            orders_placed = analytics_daily.orders_placed + 1,
            revenue_total = analytics_daily.revenue_total + NEW.total_amount,
            updated_at = NOW();
    END IF;

    -- Update analytics for leads
    IF TG_TABLE_NAME = 'leads' AND TG_OP = 'INSERT' THEN
        INSERT INTO analytics_daily (date, leads_generated)
        VALUES (today_date, 1)
        ON CONFLICT (date) DO UPDATE SET
            leads_generated = analytics_daily.leads_generated + 1,
            updated_at = NOW();
    END IF;

    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER update_daily_analytics_orders_trigger
    AFTER UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_daily_analytics();

CREATE TRIGGER update_daily_analytics_leads_trigger
    AFTER INSERT ON leads
    FOR EACH ROW EXECUTE FUNCTION update_daily_analytics();

-- ===========================================================================
-- CLEANUP AND MAINTENANCE TRIGGERS
-- ===========================================================================

-- Function to clean up old sessions
CREATE OR REPLACE FUNCTION cleanup_expired_sessions()
RETURNS TRIGGER AS $$
BEGIN
    -- Delete expired sessions older than 30 days
    DELETE FROM customer_sessions
    WHERE expires_at < NOW() - INTERVAL '30 days';

    RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create a scheduled trigger (would need to be called by cron job)
-- This is handled by automated_tasks instead

-- ===========================================================================
-- REFERRAL TRACKING TRIGGERS
-- ===========================================================================

-- Function to handle referral rewards
CREATE OR REPLACE FUNCTION handle_referral_rewards()
RETURNS TRIGGER AS $$
DECLARE
    referrer_id UUID;
BEGIN
    -- Award referral points when referred customer makes first purchase
    IF TG_OP = 'UPDATE' AND OLD.status != 'completed' AND NEW.status = 'completed' THEN

        -- Check if this is the customer's first completed order
        IF (SELECT COUNT(*) FROM orders WHERE customer_id = NEW.customer_id AND status = 'completed') = 1 THEN

            -- Get referrer
            SELECT referred_by INTO referrer_id
            FROM customers
            WHERE id = NEW.customer_id AND referred_by IS NOT NULL;

            IF referrer_id IS NOT NULL THEN
                -- Award referral points to referrer
                PERFORM award_loyalty_points(referrer_id, NULL, NULL, 'referral');

                -- Update referral count
                UPDATE customers SET
                    referral_count = referral_count + 1,
                    updated_at = NOW()
                WHERE id = referrer_id;

                -- Send notification to referrer
                PERFORM queue_notification(
                    'customer',
                    referrer_id,
                    'referral_reward',
                    'Referral Reward Earned',
                    'You earned points for referring a new customer!',
                    ARRAY['email', 'in_app']
                );
            END IF;
        END IF;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER handle_referral_rewards_trigger
    AFTER UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION handle_referral_rewards();

-- ===========================================================================
-- COMPREHENSIVE TRIGGER MONITORING
-- ===========================================================================

-- Create view to monitor trigger performance
CREATE OR REPLACE VIEW trigger_monitoring AS
SELECT
    schemaname,
    tablename,
    trigger_name,
    event_manipulation,
    action_timing,
    action_statement
FROM information_schema.triggers
WHERE trigger_schema = 'public'
ORDER BY tablename, trigger_name;

-- Add comprehensive comments
COMMENT ON FUNCTION audit_trigger_function IS 'Comprehensive audit logging with risk assessment and context';
COMMENT ON FUNCTION update_customer_totals IS 'Automatically update customer spending totals and tier when orders change';
COMMENT ON FUNCTION auto_award_loyalty_points IS 'Automatically award loyalty points for completed transactions';
COMMENT ON FUNCTION check_stock_levels IS 'Monitor inventory levels and create reorder alerts';
COMMENT ON FUNCTION schedule_maintenance IS 'Automatically schedule equipment maintenance based on usage';
COMMENT ON VIEW trigger_monitoring IS 'Monitor all database triggers for performance and maintenance';

-- Grant necessary permissions for trigger functions
GRANT EXECUTE ON FUNCTION audit_trigger_function TO authenticated;
GRANT EXECUTE ON FUNCTION update_customer_totals TO authenticated;
GRANT EXECUTE ON FUNCTION auto_award_loyalty_points TO authenticated;