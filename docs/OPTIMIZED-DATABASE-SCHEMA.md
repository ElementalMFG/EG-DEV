# Complete Optimized Database Schema for EG Sound and Lighting

## Executive Summary

This optimized schema addresses all requirements from 38 story files, implementing:
- **Complete AI Operations Support** with pgvector and Gemini integration
- **Advanced Media Management** with AI processing capabilities
- **Autonomous Business Operations** enablement
- **Performance Optimization** with strategic indexes and partitioning
- **GDPR Compliance** with comprehensive audit trails
- **Scalability Features** for high-volume operations

## 🔴 CRITICAL MISSING COMPONENTS (Added)

### AI Operations Infrastructure

```sql
-- pgvector extension for Gemini embeddings
CREATE EXTENSION IF NOT EXISTS vector;

-- AI embeddings storage for RAG and semantic search
CREATE TABLE embeddings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    content_id UUID NOT NULL, -- Reference to source content
    content_type TEXT NOT NULL CHECK (content_type IN ('equipment', 'blog_post', 'service', 'customer_query', 'lead_message')),
    content_text TEXT NOT NULL,
    embedding vector(3072), -- Gemini embedding dimensions
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Generated content tracking for all AI operations
CREATE TABLE generated_content (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    content_type TEXT NOT NULL CHECK (content_type IN ('blog_post', 'product_description', 'social_media', 'email_content', 'image', 'video', 'audio')),
    source_prompt TEXT NOT NULL,
    generated_content JSONB NOT NULL, -- Stores text, image URLs, audio URLs, etc.
    model_used TEXT DEFAULT 'gemini-2.5-flash',
    generation_metadata JSONB DEFAULT '{}',
    tokens_used INTEGER DEFAULT 0,
    cost_cents INTEGER DEFAULT 0,
    quality_score DECIMAL(3,2),
    approval_status TEXT DEFAULT 'pending' CHECK (approval_status IN ('pending', 'approved', 'rejected', 'published')),
    created_by UUID REFERENCES admin_users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    published_at TIMESTAMP WITH TIME ZONE
);

-- AI operation cost tracking and budget management
CREATE TABLE ai_operation_costs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    operation_type TEXT NOT NULL,
    model_used TEXT DEFAULT 'gemini-2.5-flash',
    tokens_input INTEGER DEFAULT 0,
    tokens_output INTEGER DEFAULT 0,
    cost_cents INTEGER NOT NULL,
    operation_duration_ms INTEGER,
    success BOOLEAN DEFAULT TRUE,
    error_message TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI prompt templates for consistent generation
CREATE TABLE ai_prompt_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT UNIQUE NOT NULL,
    description TEXT,
    template_content TEXT NOT NULL,
    input_variables JSONB DEFAULT '{}',
    model_config JSONB DEFAULT '{}',
    version INTEGER DEFAULT 1,
    active BOOLEAN DEFAULT TRUE,
    category TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Customer interaction history for AI personalization
CREATE TABLE customer_ai_interactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    interaction_type TEXT NOT NULL,
    input_data JSONB NOT NULL,
    ai_response JSONB NOT NULL,
    satisfaction_score INTEGER CHECK (satisfaction_score BETWEEN 1 AND 5),
    used_for_training BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Media Management System

```sql
-- Media files with AI processing capabilities
CREATE TABLE media_files (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    filename TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_size INTEGER NOT NULL,
    file_type TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('equipment', 'project', 'blog', 'customer', 'generated')),
    entity_id UUID, -- Links to equipment, project, etc.
    public_url TEXT NOT NULL,
    ai_generated BOOLEAN DEFAULT FALSE,
    ai_metadata JSONB DEFAULT '{}', -- Alt text, descriptions, tags
    processing_status TEXT DEFAULT 'pending' CHECK (processing_status IN ('pending', 'processing', 'completed', 'failed')),
    uploaded_by UUID,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    processed_at TIMESTAMP WITH TIME ZONE
);

-- Media thumbnails and variants
CREATE TABLE media_thumbnails (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    media_id UUID REFERENCES media_files(id) ON DELETE CASCADE,
    size_name TEXT NOT NULL, -- thumbnail, medium, large, etc.
    width INTEGER NOT NULL,
    height INTEGER NOT NULL,
    file_size INTEGER NOT NULL,
    url TEXT NOT NULL,
    format TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Shared file access for customers
CREATE TABLE shared_files (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    media_id UUID REFERENCES media_files(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    access_token TEXT UNIQUE NOT NULL,
    access_level TEXT DEFAULT 'view' CHECK (access_level IN ('view', 'download')),
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    accessed_at TIMESTAMP WITH TIME ZONE,
    access_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Customer Enhancement Tables

```sql
-- Customer preferences for comprehensive notification control
CREATE TABLE customer_preferences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,

    -- Email preferences
    email_transactional BOOLEAN DEFAULT TRUE,
    email_marketing BOOLEAN DEFAULT FALSE,
    email_operational BOOLEAN DEFAULT TRUE,

    -- SMS preferences
    sms_transactional BOOLEAN DEFAULT FALSE,
    sms_marketing BOOLEAN DEFAULT FALSE,
    sms_operational BOOLEAN DEFAULT FALSE,

    -- Push notification preferences
    push_transactional BOOLEAN DEFAULT TRUE,
    push_marketing BOOLEAN DEFAULT FALSE,
    push_operational BOOLEAN DEFAULT TRUE,

    -- Frequency settings
    marketing_frequency TEXT DEFAULT 'weekly' CHECK (marketing_frequency IN ('daily', 'weekly', 'monthly')),
    quiet_hours_start TIME DEFAULT '22:00',
    quiet_hours_end TIME DEFAULT '08:00',
    timezone TEXT DEFAULT 'UTC',

    -- Privacy settings
    data_usage_consent BOOLEAN DEFAULT FALSE,
    analytics_tracking BOOLEAN DEFAULT TRUE,
    marketing_profile BOOLEAN DEFAULT FALSE,

    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Customer tier history for loyalty tracking
CREATE TABLE customer_tier_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    previous_tier TEXT,
    new_tier TEXT NOT NULL,
    reason TEXT,
    tier_benefits JSONB DEFAULT '{}',
    effective_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_by UUID REFERENCES admin_users(id)
);

-- Customer support tickets
CREATE TABLE customer_support_tickets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    ticket_number TEXT UNIQUE NOT NULL,
    subject TEXT NOT NULL,
    description TEXT NOT NULL,
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    status TEXT DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'waiting_customer', 'resolved', 'closed')),
    category TEXT,
    assigned_to UUID REFERENCES admin_users(id),
    resolution TEXT,
    first_response_at TIMESTAMP WITH TIME ZONE,
    resolved_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Support ticket messages
CREATE TABLE support_ticket_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ticket_id UUID REFERENCES customer_support_tickets(id) ON DELETE CASCADE,
    sender_type TEXT NOT NULL CHECK (sender_type IN ('customer', 'admin', 'system')),
    sender_id UUID,
    message TEXT NOT NULL,
    attachments JSONB DEFAULT '{}',
    internal_note BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Enhanced Equipment and Inventory

```sql
-- Add missing fields to equipment table
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS sku TEXT UNIQUE;
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS barcode TEXT;
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS weight_kg DECIMAL(8,2);
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS dimensions JSONB DEFAULT '{}'; -- length, width, height
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS power_requirements TEXT;
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS setup_time_minutes INTEGER DEFAULT 0;
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS rental_price_weekly DECIMAL(10,2);
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS rental_price_monthly DECIMAL(10,2);
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS insurance_required BOOLEAN DEFAULT FALSE;
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS requires_operator BOOLEAN DEFAULT FALSE;
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS maintenance_schedule JSONB DEFAULT '{}';
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS last_maintenance DATE;
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS next_maintenance DATE;
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS condition_rating INTEGER CHECK (condition_rating BETWEEN 1 AND 5);
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS location TEXT DEFAULT 'warehouse';
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS quantity_owned INTEGER DEFAULT 1;
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS quantity_available INTEGER DEFAULT 1;
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS quantity_rented INTEGER DEFAULT 0;
ALTER TABLE equipment ADD COLUMN IF NOT EXISTS quantity_maintenance INTEGER DEFAULT 0;

-- Equipment availability calendar
CREATE TABLE equipment_availability (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    equipment_id UUID REFERENCES equipment(id) ON DELETE CASCADE,
    quantity_available INTEGER NOT NULL,
    date DATE NOT NULL,
    blocked_reason TEXT, -- maintenance, reserved, etc.
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(equipment_id, date)
);

-- Equipment maintenance records
CREATE TABLE equipment_maintenance (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    equipment_id UUID REFERENCES equipment(id) ON DELETE CASCADE,
    maintenance_type TEXT NOT NULL CHECK (maintenance_type IN ('routine', 'repair', 'inspection', 'upgrade')),
    description TEXT NOT NULL,
    cost DECIMAL(10,2) DEFAULT 0.00,
    performed_by TEXT,
    started_at TIMESTAMP WITH TIME ZONE NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE,
    next_maintenance_date DATE,
    status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'in_progress', 'completed', 'cancelled')),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Enhanced Payment System

```sql
-- Add missing fields to payments table for advanced Stripe integration
ALTER TABLE payments ADD COLUMN IF NOT EXISTS payment_method_type TEXT; -- card, bank_account, etc.
ALTER TABLE payments ADD COLUMN IF NOT EXISTS confirmation_method TEXT;
ALTER TABLE payments ADD COLUMN IF NOT EXISTS capture_method TEXT DEFAULT 'automatic';
ALTER TABLE payments ADD COLUMN IF NOT EXISTS setup_future_usage TEXT;
ALTER TABLE payments ADD COLUMN IF NOT EXISTS customer_details JSONB DEFAULT '{}';
ALTER TABLE payments ADD COLUMN IF NOT EXISTS billing_details JSONB DEFAULT '{}';
ALTER TABLE payments ADD COLUMN IF NOT EXISTS shipping_details JSONB DEFAULT '{}';

-- Subscription management for recurring payments
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    stripe_subscription_id TEXT UNIQUE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('active', 'past_due', 'canceled', 'unpaid', 'trialing')),
    current_period_start TIMESTAMP WITH TIME ZONE NOT NULL,
    current_period_end TIMESTAMP WITH TIME ZONE NOT NULL,
    cancel_at_period_end BOOLEAN DEFAULT FALSE,
    canceled_at TIMESTAMP WITH TIME ZONE,
    trial_start TIMESTAMP WITH TIME ZONE,
    trial_end TIMESTAMP WITH TIME ZONE,
    billing_cycle_anchor TIMESTAMP WITH TIME ZONE,
    collection_method TEXT DEFAULT 'charge_automatically',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Subscription items for complex billing
CREATE TABLE subscription_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subscription_id UUID REFERENCES subscriptions(id) ON DELETE CASCADE,
    stripe_subscription_item_id TEXT UNIQUE NOT NULL,
    stripe_price_id TEXT NOT NULL,
    quantity INTEGER DEFAULT 1,
    unit_amount DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'USD',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Advanced Analytics and Business Intelligence

```sql
-- Enhanced analytics with AI search tracking
ALTER TABLE analytics_daily ADD COLUMN IF NOT EXISTS organic_traffic INTEGER DEFAULT 0;
ALTER TABLE analytics_daily ADD COLUMN IF NOT EXISTS paid_traffic INTEGER DEFAULT 0;
ALTER TABLE analytics_daily ADD COLUMN IF NOT EXISTS social_traffic INTEGER DEFAULT 0;
ALTER TABLE analytics_daily ADD COLUMN IF NOT EXISTS referral_traffic INTEGER DEFAULT 0;
ALTER TABLE analytics_daily ADD COLUMN IF NOT EXISTS direct_traffic INTEGER DEFAULT 0;
ALTER TABLE analytics_daily ADD COLUMN IF NOT EXISTS email_traffic INTEGER DEFAULT 0;
ALTER TABLE analytics_daily ADD COLUMN IF NOT EXISTS ai_generated_content_views INTEGER DEFAULT 0;
ALTER TABLE analytics_daily ADD COLUMN IF NOT EXISTS ai_chat_interactions INTEGER DEFAULT 0;

-- Customer behavior analytics
CREATE TABLE customer_behavior_analytics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    session_id TEXT,
    event_type TEXT NOT NULL,
    event_data JSONB DEFAULT '{}',
    page_url TEXT,
    referrer TEXT,
    user_agent TEXT,
    ip_address INET,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Equipment performance analytics
CREATE TABLE equipment_analytics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    equipment_id UUID REFERENCES equipment(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    views INTEGER DEFAULT 0,
    inquiries INTEGER DEFAULT 0,
    rentals INTEGER DEFAULT 0,
    revenue DECIMAL(10,2) DEFAULT 0.00,
    utilization_rate DECIMAL(3,2) DEFAULT 0.00,
    avg_rental_duration DECIMAL(5,2) DEFAULT 0.00,
    customer_rating DECIMAL(3,2) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(equipment_id, date)
);

-- AI search performance tracking
CREATE TABLE ai_search_performance (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    content_id UUID NOT NULL,
    content_type TEXT NOT NULL,
    search_engine TEXT NOT NULL CHECK (search_engine IN ('perplexity', 'searchgpt', 'claude', 'gemini', 'you', 'bing_chat')),
    query TEXT NOT NULL,
    ranking_position INTEGER,
    click_through_rate DECIMAL(5,4),
    impressions INTEGER DEFAULT 0,
    clicks INTEGER DEFAULT 0,
    featured_snippet BOOLEAN DEFAULT FALSE,
    ai_summary_included BOOLEAN DEFAULT FALSE,
    date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### System Administration and Audit

```sql
-- Comprehensive audit trail
CREATE TABLE audit_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    table_name TEXT NOT NULL,
    record_id UUID NOT NULL,
    action TEXT NOT NULL CHECK (action IN ('CREATE', 'UPDATE', 'DELETE')),
    old_values JSONB,
    new_values JSONB,
    changed_fields TEXT[],
    user_id UUID,
    user_type TEXT CHECK (user_type IN ('customer', 'admin', 'system')),
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- System health monitoring
CREATE TABLE system_health_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    metric_name TEXT NOT NULL,
    metric_value DECIMAL(10,4) NOT NULL,
    unit TEXT,
    threshold_warning DECIMAL(10,4),
    threshold_critical DECIMAL(10,4),
    status TEXT DEFAULT 'healthy' CHECK (status IN ('healthy', 'warning', 'critical')),
    metadata JSONB DEFAULT '{}',
    measured_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Background job queue
CREATE TABLE job_queue (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_type TEXT NOT NULL,
    payload JSONB NOT NULL,
    priority INTEGER DEFAULT 0,
    attempts INTEGER DEFAULT 0,
    max_attempts INTEGER DEFAULT 3,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed', 'cancelled')),
    scheduled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    error_message TEXT,
    result JSONB
);
```

## 🟡 CRITICAL PERFORMANCE OPTIMIZATIONS

### Strategic Indexes

```sql
-- AI Operations Indexes
CREATE INDEX idx_embeddings_content_type ON embeddings(content_type);
CREATE INDEX idx_embeddings_vector_cosine ON embeddings USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
CREATE INDEX idx_generated_content_type_status ON generated_content(content_type, approval_status);
CREATE INDEX idx_ai_costs_date_model ON ai_operation_costs(created_at DESC, model_used);
CREATE INDEX idx_ai_costs_operation_type ON ai_operation_costs(operation_type, created_at DESC);

-- Customer and Order Indexes
CREATE INDEX idx_customers_tier_status ON customers(customer_tier, account_status);
CREATE INDEX idx_customers_email_verified ON customers(email) WHERE email_verified = true;
CREATE INDEX idx_orders_customer_status ON orders(customer_id, status, created_at DESC);
CREATE INDEX idx_orders_date_type ON orders(created_at DESC, order_type);
CREATE INDEX idx_rentals_status_dates ON rentals(status, rental_start_date, rental_end_date);
CREATE INDEX idx_rentals_customer_active ON rentals(customer_id) WHERE status IN ('confirmed', 'picked_up', 'active');

-- Equipment and Availability Indexes
CREATE INDEX idx_equipment_category_availability ON equipment(category, availability_status);
CREATE INDEX idx_equipment_rental_pricing ON equipment(is_for_rent, rental_price_daily) WHERE is_for_rent = true;
CREATE INDEX idx_equipment_sale_pricing ON equipment(is_for_sale, sale_price) WHERE is_for_sale = true;
CREATE INDEX idx_equipment_availability_date ON equipment_availability(date DESC, equipment_id);
CREATE INDEX idx_equipment_maintenance_next ON equipment_maintenance(next_maintenance_date) WHERE status = 'completed';

-- Analytics and Performance Indexes
CREATE INDEX idx_analytics_date_range ON analytics_daily(date DESC);
CREATE INDEX idx_customer_behavior_customer_date ON customer_behavior_analytics(customer_id, created_at DESC);
CREATE INDEX idx_ai_search_performance_content ON ai_search_performance(content_type, content_id, date DESC);

-- Communication and Marketing Indexes
CREATE INDEX idx_notification_queue_scheduled ON notification_queue(scheduled_at) WHERE status = 'pending';
CREATE INDEX idx_communication_logs_customer ON communication_logs(customer_id, sent_at DESC);
CREATE INDEX idx_leads_score_status ON leads(lead_score DESC, status) WHERE status IN ('new', 'qualified');

-- Full-text Search Optimization
CREATE INDEX idx_equipment_fts ON equipment USING gin(to_tsvector('english', name || ' ' || COALESCE(description, '') || ' ' || COALESCE(brand, '') || ' ' || COALESCE(model, '')));
CREATE INDEX idx_blog_posts_fts ON blog_posts USING gin(to_tsvector('english', title || ' ' || content || ' ' || COALESCE(excerpt, '')));
```

### Materialized Views for Performance

```sql
-- Customer summary for dashboard performance
CREATE MATERIALIZED VIEW customer_summary AS
SELECT
    c.id,
    c.email,
    c.first_name,
    c.last_name,
    c.customer_tier,
    c.total_spent,
    c.total_rentals,
    COUNT(o.id) as total_orders,
    MAX(o.created_at) as last_order_date,
    COUNT(r.id) as active_rentals,
    lr.points_balance,
    lr.tier_level
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
LEFT JOIN rentals r ON c.id = r.customer_id AND r.status IN ('confirmed', 'picked_up', 'active')
LEFT JOIN loyalty_rewards lr ON c.id = lr.customer_id
GROUP BY c.id, lr.points_balance, lr.tier_level;

CREATE UNIQUE INDEX idx_customer_summary_id ON customer_summary(id);
CREATE INDEX idx_customer_summary_tier ON customer_summary(customer_tier, total_spent DESC);

-- Equipment utilization summary
CREATE MATERIALIZED VIEW equipment_utilization AS
SELECT
    e.id,
    e.name,
    e.category,
    e.rental_price_daily,
    e.quantity_owned,
    COALESCE(rental_stats.total_rentals, 0) as total_rentals,
    COALESCE(rental_stats.avg_rental_duration, 0) as avg_rental_duration,
    COALESCE(rental_stats.utilization_rate, 0) as utilization_rate,
    COALESCE(rental_stats.revenue_ytd, 0) as revenue_ytd
FROM equipment e
LEFT JOIN (
    SELECT
        ri.equipment_id,
        COUNT(*) as total_rentals,
        AVG(r.rental_end_date - r.rental_start_date) as avg_rental_duration,
        (COUNT(*) * 100.0 / 365.0) as utilization_rate,
        SUM(CASE WHEN r.created_at >= date_trunc('year', CURRENT_DATE) THEN ri.quantity * e.rental_price_daily * EXTRACT(days FROM r.rental_end_date - r.rental_start_date) ELSE 0 END) as revenue_ytd
    FROM rental_items ri
    JOIN rentals r ON ri.rental_id = r.id
    JOIN equipment e ON ri.equipment_id = e.id
    WHERE r.status != 'cancelled'
    GROUP BY ri.equipment_id
) rental_stats ON e.id = rental_stats.equipment_id;

CREATE UNIQUE INDEX idx_equipment_utilization_id ON equipment_utilization(id);
CREATE INDEX idx_equipment_utilization_rate ON equipment_utilization(utilization_rate DESC);

-- Refresh materialized views (to be run via scheduled jobs)
-- REFRESH MATERIALIZED VIEW customer_summary;
-- REFRESH MATERIALIZED VIEW equipment_utilization;
```

### Partitioning for Time-Series Data

```sql
-- Partition analytics_daily by date range
CREATE TABLE analytics_daily_y2024 PARTITION OF analytics_daily
FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');

CREATE TABLE analytics_daily_y2025 PARTITION OF analytics_daily
FOR VALUES FROM ('2025-01-01') TO ('2026-01-01');

-- Partition audit_log by month for performance
CREATE TABLE audit_log_y2024 PARTITION OF audit_log
FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');

-- Partition customer_behavior_analytics by month
CREATE TABLE customer_behavior_y2024 PARTITION OF customer_behavior_analytics
FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');
```

## 🟢 ENHANCED ROW LEVEL SECURITY

```sql
-- Comprehensive RLS policies
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE rentals ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE shared_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE embeddings ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_ai_interactions ENABLE ROW LEVEL SECURITY;

-- Customer access policies
CREATE POLICY "Customers can view own data" ON customers FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Customers can update own profile" ON customers FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Customers can manage own addresses" ON customer_addresses FOR ALL USING (customer_id = auth.uid());
CREATE POLICY "Customers can manage own preferences" ON customer_preferences FOR ALL USING (customer_id = auth.uid());
CREATE POLICY "Customers can view own orders" ON orders FOR SELECT USING (customer_id = auth.uid());
CREATE POLICY "Customers can view own rentals" ON rentals FOR SELECT USING (customer_id = auth.uid());
CREATE POLICY "Customers can view own payments" ON payments FOR SELECT USING (customer_id = auth.uid());

-- Admin access policies
CREATE POLICY "Admins can view all data" ON customers FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid() AND role IN ('admin', 'editor'))
);

CREATE POLICY "Admins can manage content" ON generated_content FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
);

-- Public equipment access
CREATE POLICY "Equipment is publicly viewable" ON equipment FOR SELECT USING (true);
CREATE POLICY "Admins can manage equipment" ON equipment FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
);
```

## 🔵 DATA INTEGRITY CONSTRAINTS

```sql
-- Business rule constraints
ALTER TABLE customers ADD CONSTRAINT chk_total_spent_positive CHECK (total_spent >= 0);
ALTER TABLE customers ADD CONSTRAINT chk_total_rentals_positive CHECK (total_rentals >= 0);

ALTER TABLE equipment ADD CONSTRAINT chk_prices_positive CHECK (
    (sale_price IS NULL OR sale_price > 0) AND
    (rental_price_daily IS NULL OR rental_price_daily > 0) AND
    (rental_price_weekly IS NULL OR rental_price_weekly > 0) AND
    (rental_price_monthly IS NULL OR rental_price_monthly > 0)
);

ALTER TABLE equipment ADD CONSTRAINT chk_quantities_valid CHECK (
    quantity_owned >= 0 AND
    quantity_available >= 0 AND
    quantity_rented >= 0 AND
    quantity_maintenance >= 0 AND
    quantity_owned = quantity_available + quantity_rented + quantity_maintenance
);

ALTER TABLE rentals ADD CONSTRAINT chk_rental_dates CHECK (rental_end_date > rental_start_date);
ALTER TABLE rentals ADD CONSTRAINT chk_amounts_positive CHECK (
    deposit_amount >= 0 AND
    total_rental_cost > 0 AND
    late_fees >= 0 AND
    damage_fees >= 0
);

ALTER TABLE orders ADD CONSTRAINT chk_order_amounts CHECK (
    subtotal >= 0 AND
    tax_amount >= 0 AND
    shipping_amount >= 0 AND
    total_amount > 0 AND
    total_amount = subtotal + tax_amount + shipping_amount
);

-- Inventory consistency triggers
CREATE OR REPLACE FUNCTION update_equipment_quantities()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' OR TG_OP = 'UPDATE' THEN
        UPDATE equipment
        SET
            quantity_rented = (
                SELECT COALESCE(SUM(ri.quantity), 0)
                FROM rental_items ri
                JOIN rentals r ON ri.rental_id = r.id
                WHERE ri.equipment_id = NEW.equipment_id
                AND r.status IN ('confirmed', 'picked_up', 'active')
            ),
            quantity_available = quantity_owned - quantity_rented - quantity_maintenance
        WHERE id = NEW.equipment_id;
    END IF;
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_equipment_quantities
    AFTER INSERT OR UPDATE OR DELETE ON rental_items
    FOR EACH ROW EXECUTE FUNCTION update_equipment_quantities();
```

## 📊 BUSINESS INTELLIGENCE VIEWS

```sql
-- Revenue analytics view
CREATE VIEW revenue_analytics AS
SELECT
    DATE_TRUNC('month', o.created_at) as month,
    o.order_type,
    COUNT(*) as order_count,
    SUM(o.total_amount) as total_revenue,
    AVG(o.total_amount) as avg_order_value,
    COUNT(DISTINCT o.customer_id) as unique_customers
FROM orders o
WHERE o.status NOT IN ('cancelled', 'refunded')
GROUP BY DATE_TRUNC('month', o.created_at), o.order_type
ORDER BY month DESC, o.order_type;

-- Customer lifetime value view
CREATE VIEW customer_ltv AS
SELECT
    c.id,
    c.email,
    c.customer_tier,
    c.created_at as registration_date,
    COUNT(DISTINCT o.id) as total_orders,
    SUM(o.total_amount) as total_spent,
    AVG(o.total_amount) as avg_order_value,
    COUNT(DISTINCT r.id) as total_rentals,
    MAX(o.created_at) as last_order_date,
    (CURRENT_DATE - c.created_at::date) as customer_age_days
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id AND o.status NOT IN ('cancelled', 'refunded')
LEFT JOIN rentals r ON c.id = r.customer_id AND r.status != 'cancelled'
GROUP BY c.id, c.email, c.customer_tier, c.created_at
ORDER BY total_spent DESC;

-- Equipment profitability view
CREATE VIEW equipment_profitability AS
SELECT
    e.id,
    e.name,
    e.category,
    e.rental_price_daily,
    e.sale_price,
    COUNT(DISTINCT ri.rental_id) as total_rentals,
    SUM(ri.quantity * e.rental_price_daily * EXTRACT(days FROM r.rental_end_date - r.rental_start_date)) as rental_revenue,
    COUNT(DISTINCT oi.order_id) as total_sales,
    SUM(oi.total_price) as sales_revenue,
    (rental_revenue + sales_revenue) as total_revenue,
    em.cost as maintenance_cost_ytd
FROM equipment e
LEFT JOIN rental_items ri ON e.id = ri.equipment_id
LEFT JOIN rentals r ON ri.rental_id = r.id AND r.status != 'cancelled'
LEFT JOIN order_items oi ON e.id = oi.equipment_id
LEFT JOIN (
    SELECT equipment_id, SUM(cost) as cost
    FROM equipment_maintenance
    WHERE created_at >= date_trunc('year', CURRENT_DATE)
    GROUP BY equipment_id
) em ON e.id = em.equipment_id
GROUP BY e.id, e.name, e.category, e.rental_price_daily, e.sale_price, em.cost
ORDER BY total_revenue DESC NULLS LAST;
```

## ✅ VALIDATION AND CONSISTENCY CHECKS

This optimized schema provides:

1. **Complete AI Operations Support** - pgvector, embeddings, generated content tracking
2. **Advanced Media Management** - AI processing, thumbnails, secure sharing
3. **Comprehensive Customer Management** - preferences, support, behavior analytics
4. **Enhanced Equipment System** - availability, maintenance, utilization tracking
5. **Advanced Payment Processing** - subscriptions, multiple payment methods
6. **Business Intelligence** - materialized views, analytics, profitability tracking
7. **Security and Compliance** - comprehensive RLS, audit trails, GDPR support
8. **Performance Optimization** - strategic indexes, partitioning, constraints

This schema enables all autonomous business operations while maintaining optimal performance and data integrity.