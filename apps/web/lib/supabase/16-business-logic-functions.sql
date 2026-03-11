-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 16: Business Logic Functions
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- ===========================================================================
-- CUSTOMER TIER CALCULATION AND MANAGEMENT
-- ===========================================================================

-- Function to calculate customer tier based on spending and activity
CREATE OR REPLACE FUNCTION calculate_customer_tier(customer_id UUID)
RETURNS TEXT AS $$
DECLARE
    total_spent DECIMAL(10,2);
    total_orders INTEGER;
    total_rentals INTEGER;
    account_age_months INTEGER;
    loyalty_points INTEGER;
    calculated_tier TEXT;
BEGIN
    -- Get customer metrics
    SELECT
        c.total_spent,
        c.total_orders,
        c.total_rentals,
        EXTRACT(MONTH FROM AGE(NOW(), c.created_at))::INTEGER,
        COALESCE(lr.points_balance, 0)
    INTO
        total_spent,
        total_orders,
        total_rentals,
        account_age_months,
        loyalty_points
    FROM customers c
    LEFT JOIN loyalty_rewards lr ON lr.customer_id = c.id
    WHERE c.id = customer_id;

    -- If customer not found, return retail
    IF total_spent IS NULL THEN
        RETURN 'retail';
    END IF;

    -- Calculate tier based on business rules
    IF total_spent >= 50000 AND total_orders >= 50 AND account_age_months >= 12 THEN
        calculated_tier := 'platinum';
    ELSIF total_spent >= 25000 AND total_orders >= 25 AND account_age_months >= 6 THEN
        calculated_tier := 'vip';
    ELSIF total_spent >= 10000 AND (total_orders >= 10 OR total_rentals >= 20) THEN
        calculated_tier := 'dealer';
    ELSIF total_spent >= 5000 AND (total_orders >= 5 OR total_rentals >= 10) THEN
        calculated_tier := 'contractor';
    ELSE
        calculated_tier := 'retail';
    END IF;

    -- Update customer tier if changed
    UPDATE customers
    SET customer_tier = calculated_tier,
        updated_at = NOW()
    WHERE id = customer_id
    AND customer_tier != calculated_tier;

    RETURN calculated_tier;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to recalculate all customer tiers
CREATE OR REPLACE FUNCTION recalculate_all_customer_tiers()
RETURNS INTEGER AS $$
DECLARE
    updated_count INTEGER := 0;
    customer_record RECORD;
BEGIN
    FOR customer_record IN
        SELECT id FROM customers WHERE account_status = 'active'
    LOOP
        PERFORM calculate_customer_tier(customer_record.id);
        updated_count := updated_count + 1;
    END LOOP;

    INSERT INTO automated_task_executions (
        task_id,
        execution_id,
        status,
        processed_records,
        completed_at
    ) VALUES (
        (SELECT id FROM automated_tasks WHERE task_name = 'customer_tier_recalculation' LIMIT 1),
        gen_random_uuid()::TEXT,
        'completed',
        updated_count,
        NOW()
    );

    RETURN updated_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===========================================================================
-- PRICING AUTOMATION FUNCTIONS
-- ===========================================================================

-- Function to get customer-specific pricing for equipment
CREATE OR REPLACE FUNCTION get_customer_equipment_price(
    p_customer_id UUID,
    p_equipment_id UUID,
    p_quantity INTEGER DEFAULT 1,
    p_pricing_type TEXT DEFAULT 'sale' -- 'sale' or 'rental'
)
RETURNS DECIMAL(10,2) AS $$
DECLARE
    base_price DECIMAL(10,2);
    customer_tier TEXT;
    custom_pricing DECIMAL(10,2);
    bulk_discount DECIMAL(5,2) := 0.00;
    tier_discount DECIMAL(5,2) := 0.00;
    final_price DECIMAL(10,2);
BEGIN
    -- Get base price from equipment
    SELECT
        CASE
            WHEN p_pricing_type = 'rental' THEN rental_price_daily
            ELSE sale_price
        END,
        bulk_discount_threshold,
        bulk_discount_percentage
    INTO
        base_price,
        bulk_discount_threshold,
        bulk_discount
    FROM equipment
    WHERE id = p_equipment_id AND is_active = TRUE;

    IF base_price IS NULL THEN
        RETURN NULL;
    END IF;

    -- Get customer tier
    SELECT customer_tier INTO customer_tier
    FROM customers
    WHERE id = p_customer_id;

    -- Check for custom pricing
    SELECT
        CASE pricing_type
            WHEN 'fixed' THEN fixed_price
            WHEN 'percentage' THEN base_price * (1 - discount_percentage / 100)
            ELSE base_price
        END
    INTO custom_pricing
    FROM customer_pricing cp
    WHERE cp.customer_id = p_customer_id
    AND cp.equipment_id = p_equipment_id
    AND cp.is_active = TRUE
    AND cp.approved = TRUE
    AND (cp.valid_until IS NULL OR cp.valid_until >= CURRENT_DATE)
    AND p_quantity >= cp.minimum_quantity
    ORDER BY cp.created_at DESC
    LIMIT 1;

    -- Use custom pricing if available
    IF custom_pricing IS NOT NULL THEN
        final_price := custom_pricing;
    ELSE
        final_price := base_price;

        -- Apply tier-based discounts
        tier_discount := CASE customer_tier
            WHEN 'platinum' THEN 15.0
            WHEN 'vip' THEN 12.0
            WHEN 'dealer' THEN 10.0
            WHEN 'contractor' THEN 7.5
            ELSE 0.0
        END;

        -- Apply bulk discount if quantity qualifies
        IF p_quantity >= bulk_discount_threshold AND bulk_discount > 0 THEN
            bulk_discount := GREATEST(bulk_discount, tier_discount);
            tier_discount := 0; -- Don't double-discount
        END IF;

        -- Apply discounts
        final_price := final_price * (1 - (tier_discount + bulk_discount) / 100);
    END IF;

    RETURN ROUND(final_price, 2);
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- Function to calculate order totals with all discounts
CREATE OR REPLACE FUNCTION calculate_order_total(p_order_id UUID)
RETURNS JSONB AS $$
DECLARE
    order_record RECORD;
    item_record RECORD;
    subtotal DECIMAL(10,2) := 0.00;
    tax_amount DECIMAL(10,2) := 0.00;
    shipping_amount DECIMAL(10,2) := 0.00;
    discount_amount DECIMAL(10,2) := 0.00;
    total_amount DECIMAL(10,2) := 0.00;
    tax_rate DECIMAL(5,4) := 0.0875; -- Default tax rate
    result JSONB;
BEGIN
    -- Get order details
    SELECT * INTO order_record FROM orders WHERE id = p_order_id;

    IF order_record IS NULL THEN
        RETURN '{"error": "Order not found"}'::jsonb;
    END IF;

    -- Calculate subtotal from order items
    FOR item_record IN
        SELECT * FROM order_items WHERE order_id = p_order_id
    LOOP
        subtotal := subtotal + item_record.total_price;
    END LOOP;

    -- Calculate shipping (simplified logic)
    IF subtotal < 500 THEN
        shipping_amount := 25.00;
    ELSIF subtotal < 1000 THEN
        shipping_amount := 15.00;
    ELSE
        shipping_amount := 0.00; -- Free shipping
    END IF;

    -- Calculate tax on subtotal
    tax_amount := ROUND(subtotal * tax_rate, 2);

    -- Calculate total
    total_amount := subtotal + tax_amount + shipping_amount - discount_amount;

    -- Update order totals
    UPDATE orders SET
        subtotal = subtotal,
        tax_amount = tax_amount,
        shipping_amount = shipping_amount,
        total_amount = total_amount,
        updated_at = NOW()
    WHERE id = p_order_id;

    -- Return calculation breakdown
    result := jsonb_build_object(
        'subtotal', subtotal,
        'tax_amount', tax_amount,
        'shipping_amount', shipping_amount,
        'discount_amount', discount_amount,
        'total_amount', total_amount,
        'tax_rate', tax_rate
    );

    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===========================================================================
-- INVENTORY MANAGEMENT FUNCTIONS
-- ===========================================================================

-- Function to check equipment availability for rental period
CREATE OR REPLACE FUNCTION check_equipment_availability(
    p_equipment_id UUID,
    p_start_date TIMESTAMP WITH TIME ZONE,
    p_end_date TIMESTAMP WITH TIME ZONE,
    p_quantity INTEGER DEFAULT 1
)
RETURNS JSONB AS $$
DECLARE
    total_quantity INTEGER;
    reserved_quantity INTEGER := 0;
    available_quantity INTEGER;
    result JSONB;
BEGIN
    -- Get total equipment quantity
    SELECT equipment.total_quantity
    INTO total_quantity
    FROM equipment
    WHERE id = p_equipment_id AND is_active = TRUE;

    IF total_quantity IS NULL THEN
        RETURN '{"available": false, "error": "Equipment not found"}'::jsonb;
    END IF;

    -- Calculate reserved quantity for the period
    SELECT COALESCE(SUM(ri.quantity_requested), 0)
    INTO reserved_quantity
    FROM rental_items ri
    JOIN rentals r ON r.id = ri.rental_id
    WHERE ri.equipment_id = p_equipment_id
    AND r.status IN ('confirmed', 'picked_up', 'active')
    AND (
        (r.rental_start_date <= p_start_date AND r.rental_end_date > p_start_date)
        OR (r.rental_start_date < p_end_date AND r.rental_end_date >= p_end_date)
        OR (r.rental_start_date >= p_start_date AND r.rental_end_date <= p_end_date)
    );

    available_quantity := total_quantity - reserved_quantity;

    result := jsonb_build_object(
        'available', available_quantity >= p_quantity,
        'total_quantity', total_quantity,
        'reserved_quantity', reserved_quantity,
        'available_quantity', available_quantity,
        'requested_quantity', p_quantity
    );

    RETURN result;
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- Function to update equipment quantities after rental status change
CREATE OR REPLACE FUNCTION update_equipment_quantities(p_equipment_id UUID)
RETURNS VOID AS $$
DECLARE
    total_reserved INTEGER := 0;
    total_rented INTEGER := 0;
    total_maintenance INTEGER := 0;
    new_available INTEGER;
    equipment_record RECORD;
BEGIN
    -- Get equipment info
    SELECT * INTO equipment_record FROM equipment WHERE id = p_equipment_id;

    IF equipment_record IS NULL THEN
        RETURN;
    END IF;

    -- Calculate reserved quantity (confirmed but not picked up)
    SELECT COALESCE(SUM(ri.quantity_requested), 0)
    INTO total_reserved
    FROM rental_items ri
    JOIN rentals r ON r.id = ri.rental_id
    WHERE ri.equipment_id = p_equipment_id
    AND r.status = 'confirmed';

    -- Calculate actively rented quantity
    SELECT COALESCE(SUM(ri.quantity_requested), 0)
    INTO total_rented
    FROM rental_items ri
    JOIN rentals r ON r.id = ri.rental_id
    WHERE ri.equipment_id = p_equipment_id
    AND r.status IN ('picked_up', 'active');

    -- Get maintenance quantity
    SELECT maintenance_quantity INTO total_maintenance
    FROM equipment
    WHERE id = p_equipment_id;

    -- Calculate available quantity
    new_available := equipment_record.total_quantity - total_reserved - total_rented - total_maintenance;

    -- Update equipment quantities
    UPDATE equipment SET
        reserved_quantity = total_reserved,
        available_quantity = GREATEST(0, new_available),
        updated_at = NOW()
    WHERE id = p_equipment_id;

    -- Update availability status
    UPDATE equipment SET
        availability_status = CASE
            WHEN available_quantity <= 0 THEN 'rented'
            WHEN available_quantity <= reorder_point THEN 'available'
            ELSE 'available'
        END
    WHERE id = p_equipment_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===========================================================================
-- LOYALTY POINTS MANAGEMENT
-- ===========================================================================

-- Function to calculate and award loyalty points
CREATE OR REPLACE FUNCTION award_loyalty_points(
    p_customer_id UUID,
    p_order_id UUID DEFAULT NULL,
    p_rental_id UUID DEFAULT NULL,
    p_points_type TEXT DEFAULT 'purchase'
)
RETURNS INTEGER AS $$
DECLARE
    points_to_award INTEGER := 0;
    order_total DECIMAL(10,2);
    rental_total DECIMAL(10,2);
    customer_tier TEXT;
    multiplier DECIMAL(3,2) := 1.00;
    current_balance INTEGER;
BEGIN
    -- Get customer tier for multiplier
    SELECT customer_tier INTO customer_tier FROM customers WHERE id = p_customer_id;

    -- Set multiplier based on tier
    multiplier := CASE customer_tier
        WHEN 'platinum' THEN 2.00
        WHEN 'vip' THEN 1.75
        WHEN 'dealer' THEN 1.50
        WHEN 'contractor' THEN 1.25
        ELSE 1.00
    END;

    -- Calculate points based on type
    IF p_points_type = 'purchase' AND p_order_id IS NOT NULL THEN
        SELECT total_amount INTO order_total FROM orders WHERE id = p_order_id;
        points_to_award := FLOOR(order_total * multiplier); -- 1 point per dollar spent
    ELSIF p_points_type = 'rental' AND p_rental_id IS NOT NULL THEN
        SELECT total_rental_cost INTO rental_total FROM rentals WHERE id = p_rental_id;
        points_to_award := FLOOR(rental_total * 0.5 * multiplier); -- 0.5 points per dollar on rentals
    ELSIF p_points_type = 'referral' THEN
        points_to_award := FLOOR(500 * multiplier); -- Bonus for referrals
    ELSIF p_points_type = 'review' THEN
        points_to_award := FLOOR(100 * multiplier); -- Bonus for reviews
    END IF;

    IF points_to_award > 0 THEN
        -- Update loyalty rewards
        INSERT INTO loyalty_rewards (customer_id, points_earned, points_balance)
        VALUES (p_customer_id, points_to_award, points_to_award)
        ON CONFLICT (customer_id) DO UPDATE SET
            points_earned = loyalty_rewards.points_earned + points_to_award,
            points_balance = loyalty_rewards.points_balance + points_to_award,
            last_activity_date = NOW(),
            updated_at = NOW();

        -- Log transaction
        SELECT points_balance INTO current_balance FROM loyalty_rewards WHERE customer_id = p_customer_id;

        INSERT INTO loyalty_transactions (
            customer_id,
            loyalty_rewards_id,
            transaction_type,
            points_amount,
            description,
            source_type,
            source_id,
            order_id,
            rental_id,
            balance_after
        ) VALUES (
            p_customer_id,
            (SELECT id FROM loyalty_rewards WHERE customer_id = p_customer_id),
            'earned',
            points_to_award,
            'Points earned for ' || p_points_type,
            p_points_type,
            COALESCE(p_order_id, p_rental_id),
            p_order_id,
            p_rental_id,
            current_balance
        );
    END IF;

    RETURN points_to_award;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===========================================================================
-- RENTAL BUSINESS LOGIC
-- ===========================================================================

-- Function to calculate rental late fees
CREATE OR REPLACE FUNCTION calculate_late_fees(p_rental_id UUID)
RETURNS DECIMAL(10,2) AS $$
DECLARE
    rental_record RECORD;
    days_late INTEGER;
    daily_late_fee DECIMAL(10,2) := 50.00; -- Default daily late fee
    total_late_fee DECIMAL(10,2) := 0.00;
    grace_period_days INTEGER := 1; -- 1 day grace period
BEGIN
    -- Get rental details
    SELECT
        rental_end_date,
        actual_return_date,
        total_rental_cost,
        status
    INTO rental_record
    FROM rentals
    WHERE id = p_rental_id;

    -- Only calculate for overdue or returned late rentals
    IF rental_record.status NOT IN ('overdue', 'returned') THEN
        RETURN 0.00;
    END IF;

    -- Calculate days late
    days_late := GREATEST(0,
        EXTRACT(DAY FROM (
            COALESCE(rental_record.actual_return_date, NOW()) -
            rental_record.rental_end_date
        ))::INTEGER - grace_period_days
    );

    -- Calculate late fee (max 100% of rental cost)
    IF days_late > 0 THEN
        total_late_fee := LEAST(
            days_late * daily_late_fee,
            rental_record.total_rental_cost
        );

        -- Update rental with late fees
        UPDATE rentals SET
            late_fees = total_late_fee,
            updated_at = NOW()
        WHERE id = p_rental_id;

        -- Log late return if not already logged
        INSERT INTO rental_late_returns (
            rental_id,
            due_date,
            actual_return_date,
            days_late,
            daily_late_fee,
            total_late_fee
        ) VALUES (
            p_rental_id,
            rental_record.rental_end_date,
            rental_record.actual_return_date,
            days_late,
            daily_late_fee,
            total_late_fee
        ) ON CONFLICT (rental_id) DO UPDATE SET
            actual_return_date = EXCLUDED.actual_return_date,
            days_late = EXCLUDED.days_late,
            total_late_fee = EXCLUDED.total_late_fee;
    END IF;

    RETURN total_late_fee;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===========================================================================
-- AI SEARCH OPTIMIZATION FUNCTIONS
-- ===========================================================================

-- Function to update LLMO scores based on performance
CREATE OR REPLACE FUNCTION update_llmo_scores()
RETURNS INTEGER AS $$
DECLARE
    updated_count INTEGER := 0;
    record_item RECORD;
    performance_score DECIMAL(3,2);
BEGIN
    -- Update equipment LLMO scores
    FOR record_item IN
        SELECT id, view_count, rental_count, rating_average
        FROM equipment
        WHERE is_active = TRUE
    LOOP
        performance_score := LEAST(5.00,
            (record_item.view_count::DECIMAL / 1000 * 1.0) +
            (record_item.rental_count::DECIMAL / 100 * 2.0) +
            (COALESCE(record_item.rating_average, 0) / 5 * 2.0)
        );

        UPDATE equipment SET
            llmo_score = performance_score,
            updated_at = NOW()
        WHERE id = record_item.id;

        updated_count := updated_count + 1;
    END LOOP;

    -- Update blog post LLMO scores
    FOR record_item IN
        SELECT id, view_count, lead_generation_count
        FROM blog_posts
        WHERE status = 'published'
    LOOP
        performance_score := LEAST(5.00,
            (record_item.view_count::DECIMAL / 5000 * 2.0) +
            (record_item.lead_generation_count::DECIMAL / 50 * 3.0)
        );

        UPDATE blog_posts SET
            llmo_optimized = performance_score > 3.0,
            updated_at = NOW()
        WHERE id = record_item.id;

        updated_count := updated_count + 1;
    END LOOP;

    RETURN updated_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===========================================================================
-- NOTIFICATION AUTOMATION
-- ===========================================================================

-- Function to queue automated notifications
CREATE OR REPLACE FUNCTION queue_notification(
    p_recipient_type TEXT,
    p_recipient_id UUID,
    p_notification_type TEXT,
    p_title TEXT,
    p_message TEXT,
    p_channels TEXT[] DEFAULT ARRAY['email'],
    p_template_id UUID DEFAULT NULL,
    p_scheduled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    p_priority INTEGER DEFAULT 3
)
RETURNS UUID AS $$
DECLARE
    notification_id UUID;
    customer_preferences RECORD;
    should_send BOOLEAN := TRUE;
BEGIN
    -- Check customer preferences if recipient is customer
    IF p_recipient_type = 'customer' THEN
        SELECT
            email_transactional,
            email_marketing,
            sms_transactional,
            sms_marketing,
            push_transactional,
            push_marketing,
            quiet_hours_start,
            quiet_hours_end,
            timezone
        INTO customer_preferences
        FROM customer_preferences
        WHERE customer_id = p_recipient_id;

        -- Check if we should send based on preferences
        IF customer_preferences IS NOT NULL THEN
            CASE
                WHEN 'email' = ANY(p_channels) AND p_notification_type LIKE '%marketing%' AND NOT customer_preferences.email_marketing THEN
                    should_send := FALSE;
                WHEN 'sms' = ANY(p_channels) AND p_notification_type LIKE '%marketing%' AND NOT customer_preferences.sms_marketing THEN
                    should_send := FALSE;
                ELSE
                    should_send := TRUE;
            END CASE;
        END IF;
    END IF;

    IF should_send THEN
        INSERT INTO notification_queue (
            recipient_type,
            recipient_id,
            notification_type,
            channel,
            template_id,
            subject,
            content,
            scheduled_at,
            priority
        ) VALUES (
            p_recipient_type,
            p_recipient_id,
            p_notification_type,
            p_channels[1], -- Use first channel for now
            p_template_id,
            p_title,
            p_message,
            p_scheduled_at,
            p_priority
        ) RETURNING id INTO notification_id;
    END IF;

    RETURN notification_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===========================================================================
-- ANALYTICS AND REPORTING FUNCTIONS
-- ===========================================================================

-- Function to calculate customer lifetime value
CREATE OR REPLACE FUNCTION calculate_customer_ltv(p_customer_id UUID)
RETURNS DECIMAL(10,2) AS $$
DECLARE
    total_revenue DECIMAL(10,2) := 0.00;
    months_active INTEGER;
    monthly_avg DECIMAL(10,2);
    predicted_ltv DECIMAL(10,2);
BEGIN
    -- Calculate total revenue from orders and rentals
    SELECT
        COALESCE(SUM(o.total_amount), 0) + COALESCE(SUM(r.total_rental_cost), 0)
    INTO total_revenue
    FROM customers c
    LEFT JOIN orders o ON o.customer_id = c.id AND o.status NOT IN ('cancelled', 'refunded')
    LEFT JOIN rentals r ON r.customer_id = c.id AND r.status = 'completed'
    WHERE c.id = p_customer_id;

    -- Calculate months active
    SELECT EXTRACT(MONTH FROM AGE(NOW(), created_at))::INTEGER
    INTO months_active
    FROM customers
    WHERE id = p_customer_id;

    -- Avoid division by zero
    IF months_active = 0 THEN
        months_active := 1;
    END IF;

    -- Calculate monthly average
    monthly_avg := total_revenue / months_active;

    -- Predict LTV (simple 24-month projection)
    predicted_ltv := monthly_avg * 24;

    -- Update customer record
    UPDATE customers SET
        customer_lifetime_value = predicted_ltv,
        updated_at = NOW()
    WHERE id = p_customer_id;

    RETURN predicted_ltv;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===========================================================================
-- UTILITY FUNCTIONS
-- ===========================================================================

-- Function to generate order number
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
DECLARE
    prefix TEXT := 'EG';
    year_suffix TEXT := TO_CHAR(NOW(), 'YY');
    sequence_num INTEGER;
    order_number TEXT;
BEGIN
    -- Get next sequence number for the year
    SELECT COALESCE(MAX(
        CAST(SUBSTRING(order_number FROM '\d+$') AS INTEGER)
    ), 0) + 1
    INTO sequence_num
    FROM orders
    WHERE order_number LIKE prefix || year_suffix || '%';

    -- Format order number
    order_number := prefix || year_suffix || LPAD(sequence_num::TEXT, 6, '0');

    RETURN order_number;
END;
$$ LANGUAGE plpgsql VOLATILE SECURITY DEFINER;

-- Function to generate rental number
CREATE OR REPLACE FUNCTION generate_rental_number()
RETURNS TEXT AS $$
DECLARE
    prefix TEXT := 'R';
    year_suffix TEXT := TO_CHAR(NOW(), 'YY');
    sequence_num INTEGER;
    rental_number TEXT;
BEGIN
    SELECT COALESCE(MAX(
        CAST(SUBSTRING(rental_number FROM '\d+$') AS INTEGER)
    ), 0) + 1
    INTO sequence_num
    FROM rentals
    WHERE rental_number LIKE prefix || year_suffix || '%';

    rental_number := prefix || year_suffix || LPAD(sequence_num::TEXT, 6, '0');

    RETURN rental_number;
END;
$$ LANGUAGE plpgsql VOLATILE SECURITY DEFINER;

-- ===========================================================================
-- BUSINESS INTELLIGENCE FUNCTIONS
-- ===========================================================================

-- Function to calculate equipment utilization rate
CREATE OR REPLACE FUNCTION calculate_equipment_utilization(
    p_equipment_id UUID,
    p_start_date DATE DEFAULT CURRENT_DATE - INTERVAL '30 days',
    p_end_date DATE DEFAULT CURRENT_DATE
)
RETURNS DECIMAL(5,4) AS $$
DECLARE
    total_days INTEGER;
    rented_days INTEGER;
    utilization_rate DECIMAL(5,4);
BEGIN
    total_days := p_end_date - p_start_date;

    SELECT COUNT(DISTINCT DATE(generate_series(
        GREATEST(r.rental_start_date::DATE, p_start_date),
        LEAST(r.rental_end_date::DATE, p_end_date),
        '1 day'::INTERVAL
    )))
    INTO rented_days
    FROM rentals r
    JOIN rental_items ri ON ri.rental_id = r.id
    WHERE ri.equipment_id = p_equipment_id
    AND r.status IN ('active', 'completed')
    AND r.rental_start_date::DATE <= p_end_date
    AND r.rental_end_date::DATE >= p_start_date;

    utilization_rate := CASE
        WHEN total_days > 0 THEN rented_days::DECIMAL / total_days
        ELSE 0.0000
    END;

    RETURN LEAST(1.0000, utilization_rate);
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- Add comprehensive function comments
COMMENT ON FUNCTION calculate_customer_tier IS 'Calculate and update customer tier based on spending, orders, and activity';
COMMENT ON FUNCTION get_customer_equipment_price IS 'Get customer-specific pricing with tier and bulk discounts applied';
COMMENT ON FUNCTION calculate_order_total IS 'Calculate order totals including tax, shipping, and discounts';
COMMENT ON FUNCTION check_equipment_availability IS 'Check equipment availability for specified rental period';
COMMENT ON FUNCTION award_loyalty_points IS 'Calculate and award loyalty points based on customer activity';
COMMENT ON FUNCTION calculate_late_fees IS 'Calculate late fees for overdue rental returns';
COMMENT ON FUNCTION queue_notification IS 'Queue notifications respecting customer preferences';
COMMENT ON FUNCTION calculate_customer_ltv IS 'Calculate predicted customer lifetime value';
COMMENT ON FUNCTION generate_order_number IS 'Generate unique sequential order numbers';
COMMENT ON FUNCTION calculate_equipment_utilization IS 'Calculate equipment utilization rate over specified period';