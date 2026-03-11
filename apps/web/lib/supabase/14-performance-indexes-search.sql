-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 14: Performance Indexes & Full-Text Search
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- ===========================================================================
-- FULL-TEXT SEARCH CONFIGURATION
-- ===========================================================================

-- Create custom text search configuration for unaccented English
CREATE TEXT SEARCH CONFIGURATION english_unaccent (COPY = english);
ALTER TEXT SEARCH CONFIGURATION english_unaccent
    ALTER MAPPING FOR hword, hword_part, word WITH unaccent, english_stem;

-- ===========================================================================
-- AI OPERATIONS PERFORMANCE INDEXES
-- ===========================================================================

-- Vector similarity search indexes for embeddings
CREATE INDEX idx_embeddings_vector_cosine ON embeddings
    USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

CREATE INDEX idx_embeddings_vector_l2 ON embeddings
    USING ivfflat (embedding vector_l2_ops) WITH (lists = 100);

CREATE INDEX idx_embeddings_vector_ip ON embeddings
    USING ivfflat (embedding vector_ip_ops) WITH (lists = 100);

-- AI processing queue optimization
CREATE INDEX idx_ai_queue_priority_status ON ai_processing_queue(priority DESC, status, scheduled_at)
    WHERE status IN ('pending', 'processing');

CREATE INDEX idx_ai_queue_retry ON ai_processing_queue(retry_count, next_retry_at)
    WHERE status = 'failed' AND retry_count < max_retries;

-- AI cost optimization indexes
CREATE INDEX idx_ai_costs_daily_model ON ai_operation_costs(created_at::date, model_used, cost_cents);
CREATE INDEX idx_ai_costs_monthly_total ON ai_operation_costs(date_trunc('month', created_at), cost_cents);

-- ===========================================================================
-- FULL-TEXT SEARCH INDEXES
-- ===========================================================================

-- Equipment full-text search with AI optimization
CREATE INDEX idx_equipment_fulltext_search ON equipment USING gin(
    to_tsvector('english_unaccent',
        name || ' ' ||
        COALESCE(description, '') || ' ' ||
        COALESCE(brand, '') || ' ' ||
        COALESCE(model, '') || ' ' ||
        COALESCE(ai_generated_description, '') || ' ' ||
        array_to_string(seo_keywords, ' ') || ' ' ||
        array_to_string(search_tags, ' ')
    )
);

-- Services full-text search
CREATE INDEX idx_services_fulltext_search ON services USING gin(
    to_tsvector('english_unaccent',
        name || ' ' ||
        COALESCE(description, '') || ' ' ||
        COALESCE(conversational_summary, '') || ' ' ||
        array_to_string(features, ' ') || ' ' ||
        array_to_string(semantic_tags, ' ')
    )
);

-- Blog posts comprehensive search
CREATE INDEX idx_blog_posts_fulltext_search ON blog_posts USING gin(
    to_tsvector('english_unaccent',
        title || ' ' ||
        COALESCE(excerpt, '') || ' ' ||
        content || ' ' ||
        array_to_string(seo_keywords, ' ') || ' ' ||
        array_to_string(tags, ' ')
    )
);

-- Customer search for admin interface
CREATE INDEX idx_customers_fulltext_search ON customers USING gin(
    to_tsvector('english_unaccent',
        first_name || ' ' ||
        last_name || ' ' ||
        COALESCE(company, '') || ' ' ||
        email
    )
);

-- Leads comprehensive search
CREATE INDEX idx_leads_fulltext_search ON leads USING gin(
    to_tsvector('english_unaccent',
        name || ' ' ||
        COALESCE(company, '') || ' ' ||
        COALESCE(message, '') || ' ' ||
        email || ' ' ||
        COALESCE(initial_inquiry, '')
    )
);

-- Portfolio projects search
CREATE INDEX idx_portfolio_projects_fulltext_search ON portfolio_projects USING gin(
    to_tsvector('english_unaccent',
        title || ' ' ||
        COALESCE(description, '') || ' ' ||
        COALESCE(client_name, '') || ' ' ||
        COALESCE(client_company, '') || ' ' ||
        array_to_string(services_provided, ' ')
    )
);

-- Media files search
CREATE INDEX idx_media_files_fulltext_search ON media_files USING gin(
    to_tsvector('english_unaccent',
        filename || ' ' ||
        COALESCE(title, '') || ' ' ||
        COALESCE(description, '') || ' ' ||
        COALESCE(alt_text, '') || ' ' ||
        COALESCE(ai_description, '') || ' ' ||
        array_to_string(ai_tags, ' ')
    )
);

-- ===========================================================================
-- BUSINESS INTELLIGENCE INDEXES
-- ===========================================================================

-- Customer analytics and segmentation
CREATE INDEX idx_customers_business_metrics ON customers(
    customer_tier, total_spent DESC, total_orders DESC, created_at DESC
) WHERE account_status = 'active';

CREATE INDEX idx_customers_geo_analysis ON customers(
    id
) INCLUDE (customer_tier, total_spent, created_at)
WHERE account_status = 'active';

-- Order analytics optimization
CREATE INDEX idx_orders_revenue_analysis ON orders(
    created_at::date, status, total_amount
) WHERE status NOT IN ('cancelled', 'refunded');

CREATE INDEX idx_orders_customer_analysis ON orders(
    customer_id, created_at DESC, total_amount DESC
) WHERE customer_id IS NOT NULL;

-- Rental business intelligence
CREATE INDEX idx_rentals_utilization ON rentals(
    rental_start_date, rental_end_date, status, total_rental_cost
) WHERE status IN ('active', 'completed');

CREATE INDEX idx_rental_items_equipment_performance ON rental_items(
    equipment_id, created_at DESC
) INCLUDE (quantity_requested, total_item_cost)
WHERE equipment_id IS NOT NULL;

-- Lead conversion analysis
CREATE INDEX idx_leads_conversion_funnel ON leads(
    status, qualification_status, lead_score DESC, created_at DESC
);

CREATE INDEX idx_leads_source_analysis ON leads(
    source, created_at::date, converted_to_customer
) WHERE source IS NOT NULL;

-- ===========================================================================
-- E-COMMERCE PERFORMANCE INDEXES
-- ===========================================================================

-- Shopping cart optimization for checkout flow
CREATE INDEX idx_shopping_cart_active_sessions ON shopping_cart(
    session_id, updated_at DESC
) WHERE session_id IS NOT NULL AND updated_at > NOW() - INTERVAL '24 hours';

CREATE INDEX idx_shopping_cart_customer_recent ON shopping_cart(
    customer_id, updated_at DESC
) WHERE customer_id IS NOT NULL;

-- Payment processing optimization
CREATE INDEX idx_payments_processing ON payments(
    status, created_at DESC
) WHERE status IN ('pending', 'processing');

CREATE INDEX idx_payments_stripe_webhook ON payments(
    stripe_payment_intent_id, updated_at DESC
) WHERE stripe_payment_intent_id IS NOT NULL;

-- Order fulfillment optimization
CREATE INDEX idx_orders_fulfillment ON orders(
    fulfillment_status, created_at ASC
) WHERE fulfillment_status IN ('pending', 'processing');

CREATE INDEX idx_order_items_shipping ON order_items(
    item_status, order_id
) WHERE item_status IN ('pending', 'processing');

-- ===========================================================================
-- CRM AND COMMUNICATION INDEXES
-- ===========================================================================

-- Customer engagement optimization
CREATE INDEX idx_customer_notifications_delivery ON customer_notifications(
    customer_id, scheduled_at ASC
) WHERE read = FALSE AND expires_at > NOW();

CREATE INDEX idx_notification_queue_processing ON notification_queue(
    status, priority DESC, scheduled_at ASC
) WHERE status = 'pending' AND scheduled_at <= NOW();

-- Email campaign performance
CREATE INDEX idx_email_campaigns_performance ON email_campaigns(
    status, open_rate DESC, click_rate DESC
) WHERE status = 'sent';

CREATE INDEX idx_communication_logs_analytics ON communication_logs(
    channel, created_at::date, status
) WHERE created_at >= CURRENT_DATE - INTERVAL '90 days';

-- Customer service optimization
CREATE INDEX idx_communication_logs_response_time ON communication_logs(
    requires_followup, followup_date
) WHERE requires_followup = TRUE AND response_received = FALSE;

-- ===========================================================================
-- INVENTORY AND EQUIPMENT MANAGEMENT
-- ===========================================================================

-- Equipment availability optimization
CREATE INDEX idx_equipment_availability_check ON equipment(
    category, availability_status, is_for_rent
) WHERE is_active = TRUE AND availability_status IN ('available', 'rented');

CREATE INDEX idx_equipment_maintenance_schedule ON equipment(
    next_maintenance_date ASC
) WHERE next_maintenance_date IS NOT NULL AND availability_status != 'maintenance';

-- Rental availability optimization
CREATE INDEX idx_rental_availability_calendar ON rental_availability(
    equipment_id, start_date, end_date, available_quantity
) WHERE is_active = TRUE AND available_quantity > 0;

-- Inventory management
CREATE INDEX idx_equipment_reorder_alerts ON equipment(
    available_quantity, reorder_point
) WHERE available_quantity <= reorder_point AND is_active = TRUE;

-- ===========================================================================
-- SEO AND CONTENT PERFORMANCE
-- ===========================================================================

-- SEO keyword tracking optimization
CREATE INDEX idx_seo_keywords_ranking_monitoring ON seo_keywords(
    monitoring_active, last_ranking_check ASC
) WHERE monitoring_active = TRUE;

CREATE INDEX idx_seo_keywords_performance ON seo_keywords(
    business_value_score DESC, llmo_optimization_score DESC
) WHERE content_created = TRUE;

-- Content performance analytics
CREATE INDEX idx_blog_posts_performance ON blog_posts(
    status, view_count DESC, lead_generation_count DESC
) WHERE status = 'published';

CREATE INDEX idx_content_analytics_performance ON content_analytics(
    date DESC, content_type, page_views DESC
) WHERE date >= CURRENT_DATE - INTERVAL '90 days';

-- Backlink opportunity tracking
CREATE INDEX idx_backlink_opportunities_outreach ON backlink_opportunities(
    status, priority_level DESC, last_contact_date ASC
) WHERE status IN ('identified', 'contacted', 'follow_up');

-- ===========================================================================
-- ANALYTICS AND REPORTING OPTIMIZATION
-- ===========================================================================

-- Daily analytics performance
CREATE INDEX idx_analytics_daily_trends ON analytics_daily(
    date DESC
) INCLUDE (page_views, unique_visitors, leads_generated, revenue_total);

-- AI search performance tracking
CREATE INDEX idx_analytics_ai_search ON analytics_daily(
    date DESC
) INCLUDE (ai_search_referrals, llm_recommendation_clicks, perplexity_visits);

-- Competitor analysis trends
CREATE INDEX idx_competitor_analysis_monitoring ON competitor_analysis(
    last_analyzed ASC, monitoring_active
) WHERE monitoring_active = TRUE;

-- Customer journey analytics
CREATE INDEX idx_customer_journey_conversion ON customer_journey_analytics(
    date DESC
) INCLUDE (visitors_to_leads, leads_to_customers, ai_search_assisted_conversions);

-- ===========================================================================
-- SYSTEM ADMINISTRATION INDEXES
-- ===========================================================================

-- Admin user activity tracking
CREATE INDEX idx_admin_users_activity ON admin_users(
    is_active, last_activity DESC
) WHERE is_active = TRUE;

CREATE INDEX idx_admin_audit_log_recent ON admin_audit_log(
    created_at DESC, risk_level
) WHERE created_at >= CURRENT_DATE - INTERVAL '30 days';

-- Automated task monitoring
CREATE INDEX idx_automated_tasks_monitoring ON automated_tasks(
    status, next_run_at ASC
) WHERE status = 'active' AND next_run_at IS NOT NULL;

CREATE INDEX idx_automated_task_executions_performance ON automated_task_executions(
    task_id, started_at DESC
) INCLUDE (duration_ms, status);

-- System health monitoring
CREATE INDEX idx_system_health_checks_recent ON system_health_checks(
    check_time DESC
) INCLUDE (overall_health_score, database_response_time_ms);

-- ===========================================================================
-- COMPOSITE INDEXES FOR COMPLEX QUERIES
-- ===========================================================================

-- Customer lifetime value calculation
CREATE INDEX idx_customers_clv_calculation ON customers(
    id
) INCLUDE (customer_tier, total_spent, total_orders, created_at, last_activity)
WHERE account_status = 'active';

-- Equipment utilization analysis
CREATE INDEX idx_equipment_utilization ON equipment(
    category, is_for_rent
) INCLUDE (rental_count, view_count, availability_status)
WHERE is_active = TRUE;

-- Lead scoring and qualification
CREATE INDEX idx_leads_scoring ON leads(
    lead_score DESC, qualification_status, status
) INCLUDE (created_at, estimated_value, source);

-- Revenue analysis by time periods
CREATE INDEX idx_orders_revenue_periods ON orders(
    created_at, status
) INCLUDE (total_amount, customer_id, order_type)
WHERE status NOT IN ('cancelled', 'refunded');

-- ===========================================================================
-- PARTIAL INDEXES FOR OPTIMIZED QUERIES
-- ===========================================================================

-- Active equipment only
CREATE INDEX idx_equipment_active_catalog ON equipment(
    category, brand, sale_price
) WHERE is_active = TRUE AND availability_status != 'discontinued';

-- Published content only
CREATE INDEX idx_blog_posts_published ON blog_posts(
    published_at DESC, category
) WHERE status = 'published';

-- High-priority notifications
CREATE INDEX idx_notifications_urgent ON customer_notifications(
    customer_id, created_at DESC
) WHERE priority >= 4 AND read = FALSE;

-- Recent high-value orders
CREATE INDEX idx_orders_high_value_recent ON orders(
    created_at DESC, customer_id
) WHERE total_amount >= 1000 AND created_at >= CURRENT_DATE - INTERVAL '90 days';

-- Equipment low stock alerts
CREATE INDEX idx_equipment_low_stock ON equipment(
    category, available_quantity, reorder_point
) WHERE available_quantity <= reorder_point AND is_active = TRUE;

-- ===========================================================================
-- SPECIALIZED FUNCTIONAL INDEXES
-- ===========================================================================

-- Email domain analysis
CREATE INDEX idx_customers_email_domain ON customers(
    LOWER(SPLIT_PART(email, '@', 2)), customer_tier
) WHERE account_status = 'active';

-- Phone number formatting for search
CREATE INDEX idx_customers_phone_normalized ON customers(
    REGEXP_REPLACE(phone, '[^0-9]', '', 'g')
) WHERE phone IS NOT NULL;

-- Date-based partitioning support
CREATE INDEX idx_analytics_daily_month ON analytics_daily(
    DATE_TRUNC('month', date), date
);

CREATE INDEX idx_communication_logs_month ON communication_logs(
    DATE_TRUNC('month', created_at), created_at
);

-- ===========================================================================
-- SEARCH OPTIMIZATION FUNCTIONS
-- ===========================================================================

-- Create function for weighted search across multiple tables
CREATE OR REPLACE FUNCTION search_all_content(search_query TEXT)
RETURNS TABLE(
    entity_type TEXT,
    entity_id UUID,
    title TEXT,
    snippet TEXT,
    rank REAL
)
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    WITH search_results AS (
        -- Equipment search
        SELECT
            'equipment'::TEXT as entity_type,
            e.id as entity_id,
            e.name as title,
            COALESCE(LEFT(e.description, 150), '') as snippet,
            ts_rank(to_tsvector('english_unaccent',
                e.name || ' ' || COALESCE(e.description, '') || ' ' ||
                COALESCE(e.brand, '') || ' ' || COALESCE(e.model, '')),
                plainto_tsquery('english_unaccent', search_query)) as rank
        FROM equipment e
        WHERE is_active = TRUE
          AND to_tsvector('english_unaccent',
                e.name || ' ' || COALESCE(e.description, '') || ' ' ||
                COALESCE(e.brand, '') || ' ' || COALESCE(e.model, ''))
              @@ plainto_tsquery('english_unaccent', search_query)

        UNION ALL

        -- Services search
        SELECT
            'service'::TEXT,
            s.id,
            s.name,
            COALESCE(LEFT(s.description, 150), ''),
            ts_rank(to_tsvector('english_unaccent',
                s.name || ' ' || COALESCE(s.description, '')),
                plainto_tsquery('english_unaccent', search_query))
        FROM services s
        WHERE is_available = TRUE
          AND to_tsvector('english_unaccent',
                s.name || ' ' || COALESCE(s.description, ''))
              @@ plainto_tsquery('english_unaccent', search_query)

        UNION ALL

        -- Blog posts search
        SELECT
            'blog_post'::TEXT,
            b.id,
            b.title,
            COALESCE(LEFT(b.excerpt, 150), LEFT(b.content, 150)),
            ts_rank(to_tsvector('english_unaccent',
                b.title || ' ' || b.content),
                plainto_tsquery('english_unaccent', search_query))
        FROM blog_posts b
        WHERE status = 'published'
          AND to_tsvector('english_unaccent', b.title || ' ' || b.content)
              @@ plainto_tsquery('english_unaccent', search_query)

        UNION ALL

        -- Portfolio projects search
        SELECT
            'portfolio_project'::TEXT,
            p.id,
            p.title,
            COALESCE(LEFT(p.description, 150), ''),
            ts_rank(to_tsvector('english_unaccent',
                p.title || ' ' || COALESCE(p.description, '') || ' ' ||
                COALESCE(p.client_name, '')),
                plainto_tsquery('english_unaccent', search_query))
        FROM portfolio_projects p
        WHERE status = 'active' AND is_public = TRUE
          AND to_tsvector('english_unaccent',
                p.title || ' ' || COALESCE(p.description, '') || ' ' ||
                COALESCE(p.client_name, ''))
              @@ plainto_tsquery('english_unaccent', search_query)
    )
    SELECT * FROM search_results
    ORDER BY rank DESC
    LIMIT 50;
END;
$$;

-- Add comments for documentation
COMMENT ON INDEX idx_equipment_fulltext_search IS 'Full-text search index for equipment with AI-generated content';
COMMENT ON INDEX idx_embeddings_vector_cosine IS 'Vector similarity search using cosine distance for AI embeddings';
COMMENT ON FUNCTION search_all_content IS 'Unified search function across all content types with relevance ranking';

-- Create index usage monitoring view
CREATE OR REPLACE VIEW index_usage_stats AS
SELECT
    schemaname,
    tablename,
    indexname,
    idx_scan as scans,
    idx_tup_read as tuples_read,
    idx_tup_fetch as tuples_fetched,
    pg_size_pretty(pg_relation_size(indexrelid)) as size
FROM pg_stat_user_indexes
ORDER BY idx_scan DESC;

COMMENT ON VIEW index_usage_stats IS 'Monitor index usage statistics for performance optimization';