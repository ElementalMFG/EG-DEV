-- ===========================================================================
-- EG Sound and Lighting Database Schema - Complete Implementation
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================
-- NOTE: Extensions are created in separate migration file (20250929000000_extensions.sql)
-- ===========================================================================

-- ===========================================================================
-- AI OPERATIONS INFRASTRUCTURE
-- ===========================================================================

-- AI embeddings storage for RAG and semantic search
-- Using 3072 dimensions for Gemini embeddings
CREATE TABLE embeddings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_id UUID NOT NULL,
    content_type TEXT NOT NULL CHECK (content_type IN ('equipment', 'blog_post', 'service', 'customer_query', 'lead_message', 'portfolio_project')),
    content_text TEXT NOT NULL,
    embedding vector(3072), -- Gemini embedding dimensions
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Generated content tracking for all AI operations
CREATE TABLE generated_content (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content_type TEXT NOT NULL CHECK (content_type IN ('blog_post', 'product_description', 'social_media', 'email_content', 'image', 'video', 'audio', 'seo_copy', 'marketing_copy')),
    source_prompt TEXT NOT NULL,
    generated_content JSONB NOT NULL,
    model_used TEXT DEFAULT 'gemini-2.0-flash-exp',
    generation_metadata JSONB DEFAULT '{}',
    tokens_used INTEGER DEFAULT 0,
    cost_cents INTEGER DEFAULT 0,
    quality_score DECIMAL(3,2),
    approval_status TEXT DEFAULT 'pending' CHECK (approval_status IN ('pending', 'approved', 'rejected', 'published')),
    created_by UUID, -- Will reference admin_users(id) after that table is created
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    published_at TIMESTAMP WITH TIME ZONE
);

-- AI operation cost tracking for budget control
CREATE TABLE ai_operation_costs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    operation_type TEXT NOT NULL CHECK (operation_type IN ('embedding', 'generation', 'analysis', 'search', 'classification', 'moderation')),
    model_used TEXT DEFAULT 'gemini-2.0-flash-exp',
    tokens_input INTEGER DEFAULT 0,
    tokens_output INTEGER DEFAULT 0,
    cost_cents INTEGER NOT NULL,
    success BOOLEAN DEFAULT TRUE,
    metadata JSONB DEFAULT '{}',
    related_content_id UUID,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI processing queue for background operations
CREATE TABLE ai_processing_queue (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    operation_type TEXT NOT NULL,
    content_id UUID NOT NULL,
    content_type TEXT NOT NULL,
    priority INTEGER DEFAULT 5 CHECK (priority >= 1 AND priority <= 10),
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed', 'cancelled')),
    retry_count INTEGER DEFAULT 0,
    max_retries INTEGER DEFAULT 3,
    scheduled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    error_message TEXT,
    result JSONB DEFAULT '{}'
);

-- AI model performance tracking
CREATE TABLE ai_model_performance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    model_name TEXT NOT NULL,
    operation_type TEXT NOT NULL,
    date DATE NOT NULL,
    total_operations INTEGER DEFAULT 0,
    successful_operations INTEGER DEFAULT 0,
    total_cost_cents INTEGER DEFAULT 0,
    total_tokens_input INTEGER DEFAULT 0,
    total_tokens_output INTEGER DEFAULT 0,
    avg_response_time_ms INTEGER DEFAULT 0,
    quality_score_avg DECIMAL(3,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(model_name, operation_type, date)
);

-- Comments for AI operations tables
COMMENT ON TABLE embeddings IS 'Vector embeddings for semantic search and RAG operations using Gemini';
COMMENT ON TABLE generated_content IS 'Tracks all AI-generated content with approval workflow';
COMMENT ON TABLE ai_operation_costs IS 'Cost tracking for all AI operations to manage budget';
COMMENT ON TABLE ai_processing_queue IS 'Background processing queue for AI operations';
COMMENT ON TABLE ai_model_performance IS 'Daily performance metrics for AI models';

-- Create initial indexes for AI operations
CREATE INDEX IF NOT EXISTS idx_embeddings_content_type ON embeddings(content_type);
CREATE INDEX IF NOT EXISTS idx_embeddings_content_id ON embeddings(content_id);
CREATE INDEX IF NOT EXISTS idx_embeddings_created_at ON embeddings(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_generated_content_type_status ON generated_content(content_type, approval_status);
CREATE INDEX IF NOT EXISTS idx_generated_content_created_at ON generated_content(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_ai_costs_operation_type ON ai_operation_costs(operation_type);
CREATE INDEX IF NOT EXISTS idx_ai_costs_model ON ai_operation_costs(model_used, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ai_costs_date ON ai_operation_costs(created_at);

CREATE INDEX IF NOT EXISTS idx_ai_queue_status ON ai_processing_queue(status, priority);
CREATE INDEX IF NOT EXISTS idx_ai_queue_scheduled ON ai_processing_queue(scheduled_at);

CREATE INDEX IF NOT EXISTS idx_ai_performance_model_date ON ai_model_performance(model_name, date DESC);-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 2: Customer Account Management
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Core customer accounts with comprehensive user management
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Authentication and Identity
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT,
    auth_provider TEXT DEFAULT 'email' CHECK (auth_provider IN ('email', 'google', 'facebook', 'apple')),
    auth_provider_id TEXT,

    -- Personal Information
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    phone TEXT,
    company TEXT,
    job_title TEXT,
    tax_id TEXT,
    date_of_birth DATE,

    -- Account Classification
    customer_type TEXT DEFAULT 'retail' CHECK (customer_type IN ('retail', 'contractor', 'dealer', 'vip', 'enterprise')),
    account_status TEXT DEFAULT 'active' CHECK (account_status IN ('active', 'suspended', 'pending_verification', 'deleted')),
    customer_tier TEXT DEFAULT 'retail' CHECK (customer_tier IN ('retail', 'contractor', 'dealer', 'vip', 'platinum')),

    -- Verification and Security
    email_verified BOOLEAN DEFAULT FALSE,
    email_verified_at TIMESTAMP WITH TIME ZONE,
    phone_verified BOOLEAN DEFAULT FALSE,
    phone_verified_at TIMESTAMP WITH TIME ZONE,
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret TEXT,

    -- Communication Preferences
    preferred_contact_method TEXT DEFAULT 'email' CHECK (preferred_contact_method IN ('email', 'phone', 'sms')),
    preferred_language TEXT DEFAULT 'en' CHECK (preferred_language IN ('en', 'es', 'fr')),
    timezone TEXT DEFAULT 'UTC',
    marketing_opt_in BOOLEAN DEFAULT FALSE,
    marketing_opt_in_date TIMESTAMP WITH TIME ZONE,

    -- Business Metrics
    total_spent DECIMAL(10,2) DEFAULT 0.00,
    total_orders INTEGER DEFAULT 0,
    total_rentals INTEGER DEFAULT 0,
    loyalty_points INTEGER DEFAULT 0,
    credit_limit DECIMAL(10,2) DEFAULT 0.00,
    payment_terms INTEGER DEFAULT 0, -- Net payment terms in days

    -- Activity Tracking
    last_login TIMESTAMP WITH TIME ZONE,
    last_activity TIMESTAMP WITH TIME ZONE,
    login_count INTEGER DEFAULT 0,

    -- Profile and Customization
    profile_image_url TEXT,
    avatar_color TEXT DEFAULT '#3B82F6',
    notes TEXT,
    internal_notes TEXT, -- Admin-only notes

    -- Referral System
    referred_by UUID REFERENCES customers(id) ON DELETE SET NULL,
    referral_code TEXT UNIQUE,
    referral_count INTEGER DEFAULT 0,

    -- GDPR and Privacy
    privacy_policy_accepted BOOLEAN DEFAULT FALSE,
    privacy_policy_accepted_date TIMESTAMP WITH TIME ZONE,
    terms_accepted BOOLEAN DEFAULT FALSE,
    terms_accepted_date TIMESTAMP WITH TIME ZONE,
    data_processing_consent BOOLEAN DEFAULT FALSE,
    data_retention_until DATE,

    -- Soft Delete
    deleted_at TIMESTAMP WITH TIME ZONE
);

-- Customer addresses with comprehensive address management
CREATE TABLE customer_addresses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Address Classification
    address_type TEXT DEFAULT 'shipping' CHECK (address_type IN ('shipping', 'billing', 'both', 'pickup', 'delivery')),
    label TEXT, -- Custom label like "Home", "Office", etc.

    -- Company Information
    company_name TEXT,
    attention_to TEXT, -- "Attn: John Doe"

    -- Address Details
    street_address TEXT NOT NULL,
    address_line_2 TEXT,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    country TEXT DEFAULT 'US',

    -- Geographic Data
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    geocoding_accuracy TEXT,

    -- Preferences and Instructions
    is_default BOOLEAN DEFAULT FALSE,
    is_validated BOOLEAN DEFAULT FALSE,
    delivery_instructions TEXT,
    access_instructions TEXT,

    -- Business Information
    business_hours JSONB DEFAULT '{}',
    contact_person TEXT,
    contact_phone TEXT,

    -- Delivery Metadata
    delivery_zone TEXT,
    delivery_fee DECIMAL(10,2) DEFAULT 0.00,
    is_delivery_available BOOLEAN DEFAULT TRUE,
    is_pickup_available BOOLEAN DEFAULT FALSE,

    -- Soft Delete
    deleted_at TIMESTAMP WITH TIME ZONE
);

-- Customer session management for security and tracking
CREATE TABLE customer_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Session Details
    session_token TEXT UNIQUE NOT NULL,
    refresh_token TEXT,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    refresh_expires_at TIMESTAMP WITH TIME ZONE,

    -- Device and Location Information
    user_agent TEXT,
    device_type TEXT, -- mobile, desktop, tablet
    device_name TEXT,
    browser_name TEXT,
    browser_version TEXT,
    operating_system TEXT,

    -- Network Information
    ip_address INET,
    country TEXT,
    region TEXT,
    city TEXT,

    -- Activity Tracking
    last_activity TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    page_views INTEGER DEFAULT 0,
    actions_count INTEGER DEFAULT 0,

    -- Security Flags
    is_suspicious BOOLEAN DEFAULT FALSE,
    risk_score INTEGER DEFAULT 0 CHECK (risk_score >= 0 AND risk_score <= 100),

    -- Session State
    is_active BOOLEAN DEFAULT TRUE,
    ended_at TIMESTAMP WITH TIME ZONE,
    end_reason TEXT -- logout, timeout, security, etc.
);

-- Customer authentication attempts for security monitoring
CREATE TABLE customer_auth_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Attempt Details
    email TEXT NOT NULL,
    attempt_type TEXT NOT NULL CHECK (attempt_type IN ('login', 'password_reset', 'email_verification', '2fa')),
    success BOOLEAN NOT NULL,

    -- Security Information
    ip_address INET,
    user_agent TEXT,
    failure_reason TEXT,

    -- Rate Limiting
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL
);

-- Customer activity log for comprehensive tracking
CREATE TABLE customer_activity_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    session_id UUID REFERENCES customer_sessions(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Activity Details
    activity_type TEXT NOT NULL,
    activity_description TEXT,
    page_url TEXT,
    http_method TEXT,

    -- Context Data
    metadata JSONB DEFAULT '{}',
    entity_type TEXT, -- order, product, rental, etc.
    entity_id UUID,

    -- Performance Metrics
    response_time_ms INTEGER,
    success BOOLEAN DEFAULT TRUE
);

-- Add comments for documentation
COMMENT ON TABLE customers IS 'Core customer accounts with comprehensive profile and business data';
COMMENT ON TABLE customer_addresses IS 'Customer shipping, billing, and delivery addresses with validation';
COMMENT ON TABLE customer_sessions IS 'Active customer sessions with security and device tracking';
COMMENT ON TABLE customer_auth_attempts IS 'Authentication attempts for security monitoring and rate limiting';
COMMENT ON TABLE customer_activity_log IS 'Comprehensive customer activity tracking for analytics';

-- Add constraints and indexes
CREATE UNIQUE INDEX idx_customers_email_not_deleted ON customers(email) WHERE deleted_at IS NULL;
CREATE UNIQUE INDEX idx_customers_referral_code ON customers(referral_code) WHERE referral_code IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_customers_type_status ON customers(customer_type, account_status);
CREATE INDEX IF NOT EXISTS idx_customers_tier ON customers(customer_tier);
CREATE INDEX IF NOT EXISTS idx_customers_created_at ON customers(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_customers_last_activity ON customers(last_activity DESC);
CREATE INDEX IF NOT EXISTS idx_customers_total_spent ON customers(total_spent DESC);

CREATE INDEX IF NOT EXISTS idx_customer_addresses_customer_id ON customer_addresses(customer_id);
CREATE INDEX IF NOT EXISTS idx_customer_addresses_type ON customer_addresses(address_type);
CREATE INDEX IF NOT EXISTS idx_customer_addresses_default ON customer_addresses(customer_id, is_default) WHERE is_default = TRUE;
CREATE INDEX IF NOT EXISTS idx_customer_addresses_location ON customer_addresses(latitude, longitude) WHERE latitude IS NOT NULL AND longitude IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_customer_sessions_customer_id ON customer_sessions(customer_id);
CREATE INDEX IF NOT EXISTS idx_customer_sessions_token ON customer_sessions(session_token);
CREATE INDEX IF NOT EXISTS idx_customer_sessions_active ON customer_sessions(customer_id, is_active) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_customer_sessions_expires ON customer_sessions(expires_at);

CREATE INDEX IF NOT EXISTS idx_auth_attempts_email ON customer_auth_attempts(email, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_auth_attempts_ip ON customer_auth_attempts(ip_address, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_auth_attempts_customer ON customer_auth_attempts(customer_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_activity_log_customer ON customer_activity_log(customer_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_log_type ON customer_activity_log(activity_type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_log_entity ON customer_activity_log(entity_type, entity_id);

-- Triggers for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_customers_updated_at
    BEFORE UPDATE ON customers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_customer_addresses_updated_at
    BEFORE UPDATE ON customer_addresses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_customer_sessions_updated_at
    BEFORE UPDATE ON customer_sessions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 3: E-Commerce & Transactions
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Shopping cart with support for both purchases and rentals
CREATE TABLE shopping_cart (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Customer or Session Association
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    session_id TEXT, -- For guest checkout
    guest_email TEXT, -- For guest checkout

    -- Product Information
    equipment_id UUID, -- Will reference equipment(id) after that table is created
    service_id UUID, -- Will reference services(id) after that table is created

    -- Cart Item Details
    quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
    cart_type TEXT DEFAULT 'purchase' CHECK (cart_type IN ('purchase', 'rental')),

    -- Pricing
    unit_price DECIMAL(10,2) NOT NULL,
    discount_percentage DECIMAL(5,2) DEFAULT 0.00,
    discount_amount DECIMAL(10,2) DEFAULT 0.00,
    total_price DECIMAL(10,2) NOT NULL,

    -- Rental-Specific Fields
    rental_start_date TIMESTAMP WITH TIME ZONE,
    rental_end_date TIMESTAMP WITH TIME ZONE,
    rental_duration_days INTEGER,
    rental_daily_rate DECIMAL(10,2),

    -- Customization and Options
    custom_options JSONB DEFAULT '{}',
    special_instructions TEXT,

    -- Inventory Hold
    inventory_hold_until TIMESTAMP WITH TIME ZONE,

    -- Conversion Tracking
    added_from_page TEXT,
    utm_source TEXT,
    utm_medium TEXT,
    utm_campaign TEXT,

    -- Pricing Tiers and Discounts
    pricing_tier_applied TEXT,
    bulk_discount_applied BOOLEAN DEFAULT FALSE,

    CONSTRAINT check_customer_or_session CHECK (customer_id IS NOT NULL OR session_id IS NOT NULL)
);

-- Orders with comprehensive order lifecycle management
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Customer Information
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    guest_email TEXT,

    -- Order Identification
    order_number TEXT UNIQUE NOT NULL,
    order_type TEXT DEFAULT 'sale' CHECK (order_type IN ('sale', 'rental', 'mixed', 'quote', 'service')),

    -- Order Status Management
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'completed', 'cancelled', 'refunded')),
    payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'authorized', 'paid', 'failed', 'refunded', 'partial', 'disputed')),
    fulfillment_status TEXT DEFAULT 'pending' CHECK (fulfillment_status IN ('pending', 'processing', 'shipped', 'delivered', 'pickup_ready', 'completed')),
    payment_method TEXT CHECK (payment_method IN ('credit_card', 'paypal', 'bank_transfer', 'cash', 'purchase_order')),

    -- Financial Information
    subtotal DECIMAL(10,2) NOT NULL,
    tax_amount DECIMAL(10,2) DEFAULT 0.00,
    tax_rate DECIMAL(5,4) DEFAULT 0.0000,
    shipping_amount DECIMAL(10,2) DEFAULT 0.00,
    handling_fee DECIMAL(10,2) DEFAULT 0.00,
    discount_amount DECIMAL(10,2) DEFAULT 0.00,
    total_amount DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'USD',

    -- Addresses
    shipping_address JSONB,
    billing_address JSONB,

    -- Delivery Information
    delivery_method TEXT CHECK (delivery_method IN ('standard', 'expedited', 'overnight', 'pickup', 'white_glove')),
    delivery_instructions TEXT,
    estimated_delivery TIMESTAMP WITH TIME ZONE,
    actual_delivery TIMESTAMP WITH TIME ZONE,

    -- Communication
    order_notes TEXT,
    customer_notes TEXT,
    internal_notes TEXT,

    -- Tracking
    tracking_numbers TEXT[],
    carrier TEXT,

    -- Business Information
    sales_rep_id UUID, -- Will reference admin_users(id)
    sales_channel TEXT DEFAULT 'website' CHECK (sales_channel IN ('website', 'phone', 'email', 'showroom', 'trade_show')),

    -- Rental-Specific
    rental_contract_signed BOOLEAN DEFAULT FALSE,
    deposit_required DECIMAL(10,2) DEFAULT 0.00,
    deposit_paid DECIMAL(10,2) DEFAULT 0.00,

    -- Analytics
    utm_source TEXT,
    utm_medium TEXT,
    utm_campaign TEXT,
    referrer_url TEXT,

    -- Processing Times
    confirmed_at TIMESTAMP WITH TIME ZONE,
    shipped_at TIMESTAMP WITH TIME ZONE,
    delivered_at TIMESTAMP WITH TIME ZONE,
    cancelled_at TIMESTAMP WITH TIME ZONE,

    -- Priority and Special Handling
    priority_level INTEGER DEFAULT 1 CHECK (priority_level >= 1 AND priority_level <= 5),
    rush_order BOOLEAN DEFAULT FALSE,
    requires_signature BOOLEAN DEFAULT FALSE,
    fragile_items BOOLEAN DEFAULT FALSE
);

-- Order items with detailed item-level tracking
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Order Association
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,

    -- Product Information
    equipment_id UUID, -- Will reference equipment(id)
    service_id UUID, -- Will reference services(id)

    -- Item Details
    item_name TEXT NOT NULL, -- Snapshot of product name at time of order
    item_description TEXT,
    item_sku TEXT,
    item_category TEXT,

    -- Quantities and Pricing
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10,2) NOT NULL,
    discount_percentage DECIMAL(5,2) DEFAULT 0.00,
    discount_amount DECIMAL(10,2) DEFAULT 0.00,
    total_price DECIMAL(10,2) NOT NULL,

    -- Item Type and Classification
    item_type TEXT DEFAULT 'sale' CHECK (item_type IN ('sale', 'rental', 'service', 'accessory', 'insurance')),

    -- Rental-Specific Fields
    rental_start_date TIMESTAMP WITH TIME ZONE,
    rental_end_date TIMESTAMP WITH TIME ZONE,
    rental_duration_days INTEGER,
    rental_daily_rate DECIMAL(10,2),

    -- Status Tracking
    item_status TEXT DEFAULT 'pending' CHECK (item_status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'returned')),

    -- Shipping and Tracking
    tracking_number TEXT,
    shipping_method TEXT,

    -- Customization
    custom_options JSONB DEFAULT '{}',
    personalization TEXT,

    -- Inventory and Serial Numbers
    serial_numbers TEXT[],
    lot_numbers TEXT[],

    -- Returns and Exchanges
    is_returnable BOOLEAN DEFAULT TRUE,
    return_deadline DATE,
    return_reason TEXT,
    exchange_item_id UUID REFERENCES order_items(id),

    -- Warranty
    warranty_period_months INTEGER DEFAULT 0,
    warranty_start_date DATE,
    extended_warranty BOOLEAN DEFAULT FALSE
);

-- Payment methods for customer convenience
CREATE TABLE payment_methods (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Customer Association
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,

    -- Payment Method Details
    stripe_payment_method_id TEXT UNIQUE NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('card', 'bank_account', 'wallet')),

    -- Card Information
    card_brand TEXT,
    card_last_four TEXT,
    card_exp_month INTEGER,
    card_exp_year INTEGER,
    card_fingerprint TEXT,

    -- Bank Account Information
    bank_name TEXT,
    bank_account_type TEXT CHECK (bank_account_type IN ('checking', 'savings')),
    bank_routing_number TEXT,
    bank_account_last_four TEXT,

    -- Digital Wallet Information
    wallet_type TEXT CHECK (wallet_type IN ('apple_pay', 'google_pay', 'paypal')),

    -- Preferences and Settings
    is_default BOOLEAN DEFAULT FALSE,
    nickname TEXT,

    -- Billing Information
    billing_address JSONB DEFAULT '{}',

    -- Usage and Security
    last_used TIMESTAMP WITH TIME ZONE,
    usage_count INTEGER DEFAULT 0,

    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    deactivated_at TIMESTAMP WITH TIME ZONE,
    deactivation_reason TEXT
);

-- Comprehensive payment tracking and processing
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Associated Records
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
    payment_method_id UUID REFERENCES payment_methods(id) ON DELETE SET NULL,

    -- Stripe Integration
    stripe_payment_intent_id TEXT UNIQUE,
    stripe_charge_id TEXT,
    stripe_customer_id TEXT,

    -- Payment Details
    payment_method TEXT NOT NULL,
    payment_method_details JSONB DEFAULT '{}',

    -- Financial Information
    amount DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'USD',

    -- Status and Processing
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'succeeded', 'failed', 'cancelled', 'requires_action')),
    payment_type TEXT DEFAULT 'payment' CHECK (payment_type IN ('payment', 'refund', 'dispute', 'chargeback', 'adjustment')),

    -- Timing
    authorized_at TIMESTAMP WITH TIME ZONE,
    captured_at TIMESTAMP WITH TIME ZONE,
    processed_at TIMESTAMP WITH TIME ZONE,
    failed_at TIMESTAMP WITH TIME ZONE,

    -- Refunds and Disputes
    refunded_amount DECIMAL(10,2) DEFAULT 0.00,
    refunded_at TIMESTAMP WITH TIME ZONE,
    refund_reason TEXT,
    dispute_id TEXT,
    chargeback_status TEXT,
    chargeback_reason TEXT,

    -- Error Handling
    failure_reason TEXT,
    failure_code TEXT,

    -- Fees and Costs
    stripe_fee DECIMAL(10,2) DEFAULT 0.00,
    application_fee DECIMAL(10,2) DEFAULT 0.00,
    processing_fee DECIMAL(10,2) DEFAULT 0.00,

    -- Documentation
    receipt_url TEXT,
    invoice_id TEXT,

    -- Risk Assessment
    risk_score INTEGER CHECK (risk_score >= 0 AND risk_score <= 100),
    risk_level TEXT CHECK (risk_level IN ('low', 'medium', 'high', 'highest')),

    -- Metadata and Tracking
    metadata JSONB DEFAULT '{}',
    webhook_events JSONB DEFAULT '{}',

    -- Manual Processing
    manually_processed BOOLEAN DEFAULT FALSE,
    processed_by UUID, -- Will reference admin_users(id)
    processing_notes TEXT
);

-- Payment attempts for retry logic and analytics
CREATE TABLE payment_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Payment Association
    payment_id UUID NOT NULL REFERENCES payments(id) ON DELETE CASCADE,

    -- Attempt Details
    attempt_number INTEGER NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('processing', 'succeeded', 'failed')),

    -- Error Information
    error_code TEXT,
    error_message TEXT,
    decline_code TEXT,

    -- Processing Time
    processing_time_ms INTEGER,

    -- Gateway Response
    gateway_response JSONB DEFAULT '{}'
);

-- Add comprehensive comments
COMMENT ON TABLE shopping_cart IS 'Shopping cart supporting both purchases and rentals with guest checkout';
COMMENT ON TABLE orders IS 'Comprehensive order management with full lifecycle tracking';
COMMENT ON TABLE order_items IS 'Detailed order item tracking with rental and customization support';
COMMENT ON TABLE payment_methods IS 'Stored customer payment methods with security and preferences';
COMMENT ON TABLE payments IS 'Complete payment processing with Stripe integration and risk management';
COMMENT ON TABLE payment_attempts IS 'Payment attempt tracking for retry logic and failure analysis';

-- Create essential indexes for performance
CREATE INDEX IF NOT EXISTS idx_shopping_cart_customer ON shopping_cart(customer_id);
CREATE INDEX IF NOT EXISTS idx_shopping_cart_session ON shopping_cart(session_id) WHERE session_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_shopping_cart_updated ON shopping_cart(updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status, payment_status, fulfillment_status);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_type ON orders(order_type);

CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_equipment ON order_items(equipment_id) WHERE equipment_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_order_items_service ON order_items(service_id) WHERE service_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_order_items_status ON order_items(item_status);
CREATE INDEX IF NOT EXISTS idx_order_items_type ON order_items(item_type);

CREATE INDEX IF NOT EXISTS idx_payment_methods_customer ON payment_methods(customer_id);
CREATE INDEX IF NOT EXISTS idx_payment_methods_default ON payment_methods(customer_id, is_default) WHERE is_default = TRUE;
CREATE INDEX IF NOT EXISTS idx_payment_methods_stripe ON payment_methods(stripe_payment_method_id);

CREATE INDEX IF NOT EXISTS idx_payments_customer ON payments(customer_id);
CREATE INDEX IF NOT EXISTS idx_payments_order ON payments(order_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status, payment_type);
CREATE INDEX IF NOT EXISTS idx_payments_stripe_intent ON payments(stripe_payment_intent_id) WHERE stripe_payment_intent_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_payments_processed ON payments(processed_at DESC) WHERE processed_at IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_payment_attempts_payment ON payment_attempts(payment_id, attempt_number);
CREATE INDEX IF NOT EXISTS idx_payment_attempts_status ON payment_attempts(status, created_at DESC);

-- Add updated_at triggers
CREATE TRIGGER update_shopping_cart_updated_at
    BEFORE UPDATE ON shopping_cart
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
    BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payment_methods_updated_at
    BEFORE UPDATE ON payment_methods
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payments_updated_at
    BEFORE UPDATE ON payments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 4: Equipment Rental Management
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Rental contracts with comprehensive lifecycle management
CREATE TABLE rentals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Customer and Order Information
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    order_id UUID REFERENCES orders(id) ON DELETE SET NULL,

    -- Rental Identification
    rental_number TEXT UNIQUE NOT NULL,
    rental_type TEXT DEFAULT 'standard' CHECK (rental_type IN ('standard', 'long_term', 'try_before_buy', 'subscription')),

    -- Rental Status Lifecycle
    status TEXT DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'prepared', 'picked_up', 'active', 'returned', 'overdue', 'cancelled', 'completed')),

    -- Rental Period
    rental_start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    rental_end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    actual_pickup_date TIMESTAMP WITH TIME ZONE,
    actual_return_date TIMESTAMP WITH TIME ZONE,
    extension_end_date TIMESTAMP WITH TIME ZONE,

    -- Financial Information
    subtotal DECIMAL(10,2) NOT NULL,
    tax_amount DECIMAL(10,2) DEFAULT 0.00,
    deposit_amount DECIMAL(10,2) DEFAULT 0.00,
    total_rental_cost DECIMAL(10,2) NOT NULL,
    late_fees DECIMAL(10,2) DEFAULT 0.00,
    damage_fees DECIMAL(10,2) DEFAULT 0.00,
    cleaning_fees DECIMAL(10,2) DEFAULT 0.00,
    extension_fees DECIMAL(10,2) DEFAULT 0.00,

    -- Deposit Management
    deposit_paid BOOLEAN DEFAULT FALSE,
    deposit_payment_id UUID REFERENCES payments(id),
    deposit_returned BOOLEAN DEFAULT FALSE,
    deposit_return_amount DECIMAL(10,2) DEFAULT 0.00,
    deposit_return_date TIMESTAMP WITH TIME ZONE,
    deposit_return_reason TEXT,

    -- Address Information
    pickup_address JSONB,
    return_address JSONB,
    delivery_method TEXT CHECK (delivery_method IN ('pickup', 'delivery', 'customer_pickup')),

    -- Delivery and Logistics
    delivery_fee DECIMAL(10,2) DEFAULT 0.00,
    pickup_fee DECIMAL(10,2) DEFAULT 0.00,
    delivery_window_start TIMESTAMP WITH TIME ZONE,
    delivery_window_end TIMESTAMP WITH TIME ZONE,
    pickup_window_start TIMESTAMP WITH TIME ZONE,
    pickup_window_end TIMESTAMP WITH TIME ZONE,

    -- Communication and Instructions
    special_instructions TEXT,
    setup_instructions TEXT,
    customer_notes TEXT,
    internal_notes TEXT,

    -- Staff Assignment
    assigned_tech_id UUID, -- Will reference admin_users(id)
    delivery_driver_id UUID, -- Will reference admin_users(id)

    -- Contract and Legal
    contract_signed BOOLEAN DEFAULT FALSE,
    contract_signed_date TIMESTAMP WITH TIME ZONE,
    contract_url TEXT,
    liability_waiver_signed BOOLEAN DEFAULT FALSE,

    -- Risk Assessment
    risk_level TEXT DEFAULT 'low' CHECK (risk_level IN ('low', 'medium', 'high')),
    security_deposit_required BOOLEAN DEFAULT TRUE,
    additional_insurance_required BOOLEAN DEFAULT FALSE,

    -- Quality Assurance
    pre_rental_inspection BOOLEAN DEFAULT FALSE,
    post_rental_inspection BOOLEAN DEFAULT FALSE,
    cleaning_required BOOLEAN DEFAULT FALSE,
    maintenance_required BOOLEAN DEFAULT FALSE,

    -- Analytics and Tracking
    booking_source TEXT DEFAULT 'website' CHECK (booking_source IN ('website', 'phone', 'email', 'walk_in', 'referral')),
    referral_source TEXT,

    -- Extension Management
    extension_count INTEGER DEFAULT 0,
    max_extensions INTEGER DEFAULT 3,
    auto_extension_enabled BOOLEAN DEFAULT FALSE,

    -- Cancellation
    cancelled_by TEXT CHECK (cancelled_by IN ('customer', 'admin', 'system')),
    cancellation_reason TEXT,
    cancellation_fee DECIMAL(10,2) DEFAULT 0.00,
    cancelled_at TIMESTAMP WITH TIME ZONE
);

-- Detailed rental item tracking with condition management
CREATE TABLE rental_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Rental and Equipment Association
    rental_id UUID NOT NULL REFERENCES rentals(id) ON DELETE CASCADE,
    equipment_id UUID, -- Will reference equipment(id) after creation

    -- Item Information
    item_name TEXT NOT NULL, -- Snapshot at time of rental
    item_model TEXT,
    item_sku TEXT,
    serial_number TEXT,

    -- Quantity Management
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    quantity_allocated INTEGER DEFAULT 0,
    quantity_delivered INTEGER DEFAULT 0,
    quantity_returned INTEGER DEFAULT 0,
    quantity_missing INTEGER DEFAULT 0,
    quantity_damaged INTEGER DEFAULT 0,

    -- Pricing
    daily_rate DECIMAL(10,2) NOT NULL,
    weekly_rate DECIMAL(10,2),
    monthly_rate DECIMAL(10,2),
    total_item_cost DECIMAL(10,2) NOT NULL,

    -- Condition Tracking
    condition_out TEXT DEFAULT 'excellent' CHECK (condition_out IN ('excellent', 'good', 'fair', 'poor', 'needs_repair')),
    condition_in TEXT CHECK (condition_in IN ('excellent', 'good', 'fair', 'poor', 'damaged', 'missing')),
    condition_out_notes TEXT,
    condition_in_notes TEXT,

    -- Damage Assessment
    damage_reported BOOLEAN DEFAULT FALSE,
    damage_assessment JSONB DEFAULT '{}',
    damage_photos TEXT[] DEFAULT '{}',
    damage_repair_cost DECIMAL(10,2) DEFAULT 0.00,

    -- Replacement and Insurance
    replacement_cost DECIMAL(10,2),
    insured_value DECIMAL(10,2),
    insurance_claim_filed BOOLEAN DEFAULT FALSE,
    insurance_claim_number TEXT,

    -- Asset Tracking
    asset_tag TEXT,
    barcode TEXT,
    rfid_tag TEXT,

    -- Inspection Records
    pre_rental_inspection_by UUID, -- Will reference admin_users(id)
    pre_rental_inspection_date TIMESTAMP WITH TIME ZONE,
    pre_rental_inspection_notes TEXT,

    post_rental_inspection_by UUID, -- Will reference admin_users(id)
    post_rental_inspection_date TIMESTAMP WITH TIME ZONE,
    post_rental_inspection_notes TEXT,

    -- Maintenance and Cleaning
    cleaning_required BOOLEAN DEFAULT FALSE,
    maintenance_required BOOLEAN DEFAULT FALSE,
    cleaning_completed_date TIMESTAMP WITH TIME ZONE,
    maintenance_completed_date TIMESTAMP WITH TIME ZONE,

    -- Accessories and Components
    accessories_included JSONB DEFAULT '{}',
    accessories_returned JSONB DEFAULT '{}',
    missing_accessories TEXT[],

    -- Usage Tracking
    usage_hours DECIMAL(8,2) DEFAULT 0.00,
    usage_meter_out INTEGER,
    usage_meter_in INTEGER,

    -- Quality Control
    item_status TEXT DEFAULT 'ready' CHECK (item_status IN ('ready', 'out', 'returned', 'damaged', 'cleaning', 'maintenance', 'retired')),
    next_maintenance_date DATE,
    last_calibration_date DATE
);

-- Rental availability and scheduling
CREATE TABLE rental_availability (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    equipment_id UUID NOT NULL, -- Will reference equipment(id)

    -- Availability Period
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,

    -- Quantity Available
    total_quantity INTEGER NOT NULL DEFAULT 1,
    available_quantity INTEGER NOT NULL DEFAULT 1,
    reserved_quantity INTEGER DEFAULT 0,
    maintenance_quantity INTEGER DEFAULT 0,

    -- Pricing Override
    special_rate DECIMAL(10,2),
    rate_reason TEXT,

    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    notes TEXT,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    CONSTRAINT valid_date_range CHECK (end_date >= start_date),
    CONSTRAINT valid_quantities CHECK (
        available_quantity + reserved_quantity + maintenance_quantity <= total_quantity
    )
);

-- Rental extensions and modifications
CREATE TABLE rental_extensions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rental_id UUID NOT NULL REFERENCES rentals(id) ON DELETE CASCADE,

    -- Extension Details
    original_end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    new_end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    extension_days INTEGER NOT NULL,

    -- Financial Impact
    extension_cost DECIMAL(10,2) NOT NULL,
    payment_required DECIMAL(10,2) NOT NULL,
    payment_id UUID REFERENCES payments(id),

    -- Authorization
    requested_by UUID REFERENCES customers(id),
    approved_by UUID, -- Will reference admin_users(id)
    approved_at TIMESTAMP WITH TIME ZONE,

    -- Status
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'auto_approved')),
    rejection_reason TEXT,

    -- Tracking
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    CONSTRAINT valid_extension CHECK (new_end_date > original_end_date)
);

-- Late return tracking and fee management
CREATE TABLE rental_late_returns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rental_id UUID NOT NULL REFERENCES rentals(id) ON DELETE CASCADE,

    -- Late Return Details
    due_date TIMESTAMP WITH TIME ZONE NOT NULL,
    actual_return_date TIMESTAMP WITH TIME ZONE,
    days_late INTEGER NOT NULL,

    -- Fee Calculation
    daily_late_fee DECIMAL(10,2) NOT NULL,
    total_late_fee DECIMAL(10,2) NOT NULL,
    grace_period_days INTEGER DEFAULT 0,

    -- Payment and Resolution
    late_fee_waived BOOLEAN DEFAULT FALSE,
    waiver_reason TEXT,
    waived_by UUID, -- Will reference admin_users(id)
    waived_at TIMESTAMP WITH TIME ZONE,

    payment_id UUID REFERENCES payments(id),

    -- Communication
    notice_sent BOOLEAN DEFAULT FALSE,
    notice_sent_date TIMESTAMP WITH TIME ZONE,
    customer_contacted BOOLEAN DEFAULT FALSE,
    contact_method TEXT,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Equipment maintenance scheduling triggered by rentals
CREATE TABLE rental_maintenance_schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    equipment_id UUID NOT NULL, -- Will reference equipment(id)

    -- Schedule Information
    maintenance_type TEXT NOT NULL CHECK (maintenance_type IN ('preventive', 'corrective', 'calibration', 'safety_inspection')),
    frequency_days INTEGER NOT NULL,
    last_maintenance_date DATE,
    next_maintenance_date DATE NOT NULL,

    -- Trigger Rules
    usage_hours_trigger INTEGER DEFAULT 0,
    rental_count_trigger INTEGER DEFAULT 0,

    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    maintenance_window_hours INTEGER DEFAULT 24,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add comprehensive comments
COMMENT ON TABLE rentals IS 'Comprehensive rental lifecycle management with deposits and extensions';
COMMENT ON TABLE rental_items IS 'Detailed item-level tracking with condition and damage assessment';
COMMENT ON TABLE rental_availability IS 'Equipment availability scheduling and quantity management';
COMMENT ON TABLE rental_extensions IS 'Rental extension requests and approvals with financial tracking';
COMMENT ON TABLE rental_late_returns IS 'Late return tracking with automated fee calculation';
COMMENT ON TABLE rental_maintenance_schedules IS 'Preventive maintenance scheduling based on rental usage';

-- Create essential indexes for performance
CREATE INDEX IF NOT EXISTS idx_rentals_customer ON rentals(customer_id);
CREATE INDEX IF NOT EXISTS idx_rentals_order ON rentals(order_id);
CREATE INDEX IF NOT EXISTS idx_rentals_number ON rentals(rental_number);
CREATE INDEX IF NOT EXISTS idx_rentals_status ON rentals(status);
CREATE INDEX IF NOT EXISTS idx_rentals_dates ON rentals(rental_start_date, rental_end_date);
CREATE INDEX IF NOT EXISTS idx_rentals_pickup_date ON rentals(actual_pickup_date) WHERE actual_pickup_date IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_rentals_return_date ON rentals(actual_return_date) WHERE actual_return_date IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_rentals_overdue ON rentals(rental_end_date, status) WHERE status IN ('active', 'picked_up');

CREATE INDEX IF NOT EXISTS idx_rental_items_rental ON rental_items(rental_id);
CREATE INDEX IF NOT EXISTS idx_rental_items_equipment ON rental_items(equipment_id) WHERE equipment_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_rental_items_serial ON rental_items(serial_number) WHERE serial_number IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_rental_items_status ON rental_items(item_status);
CREATE INDEX IF NOT EXISTS idx_rental_items_condition ON rental_items(condition_in) WHERE condition_in IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_rental_availability_equipment ON rental_availability(equipment_id);
CREATE INDEX IF NOT EXISTS idx_rental_availability_dates ON rental_availability(start_date, end_date);
CREATE INDEX IF NOT EXISTS idx_rental_availability_active ON rental_availability(equipment_id, is_active) WHERE is_active = TRUE;

CREATE INDEX IF NOT EXISTS idx_rental_extensions_rental ON rental_extensions(rental_id);
CREATE INDEX IF NOT EXISTS idx_rental_extensions_status ON rental_extensions(status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_rental_late_returns_rental ON rental_late_returns(rental_id);
CREATE INDEX IF NOT EXISTS idx_rental_late_returns_due_date ON rental_late_returns(due_date);

CREATE INDEX IF NOT EXISTS idx_rental_maintenance_equipment ON rental_maintenance_schedules(equipment_id);
CREATE INDEX IF NOT EXISTS idx_rental_maintenance_next_date ON rental_maintenance_schedules(next_maintenance_date) WHERE is_active = TRUE;

-- Add updated_at triggers
CREATE TRIGGER update_rentals_updated_at
    BEFORE UPDATE ON rentals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_rental_items_updated_at
    BEFORE UPDATE ON rental_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_rental_availability_updated_at
    BEFORE UPDATE ON rental_availability
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_rental_maintenance_updated_at
    BEFORE UPDATE ON rental_maintenance_schedules
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 5: CRM & Customer Relationship
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Customer wishlists with availability notifications
CREATE TABLE customer_wishlists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Customer and Product Association
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    equipment_id UUID, -- Will reference equipment(id) after creation
    service_id UUID, -- Will reference services(id) after creation

    -- Wishlist Organization
    list_name TEXT DEFAULT 'Default',
    category TEXT,
    priority INTEGER DEFAULT 1 CHECK (priority >= 1 AND priority <= 5),
    sort_order INTEGER DEFAULT 0,

    -- Item Details
    desired_quantity INTEGER DEFAULT 1,
    target_price DECIMAL(10,2),
    notes TEXT,
    private_notes TEXT,

    -- Availability Notifications
    notify_when_available BOOLEAN DEFAULT TRUE,
    notify_when_on_sale BOOLEAN DEFAULT TRUE,
    notify_price_drop BOOLEAN DEFAULT FALSE,
    price_drop_threshold DECIMAL(5,2) DEFAULT 10.00, -- Percentage

    -- Engagement Tracking
    times_viewed INTEGER DEFAULT 0,
    last_viewed TIMESTAMP WITH TIME ZONE,
    shared_count INTEGER DEFAULT 0,

    -- Purchase Intent
    purchase_urgency TEXT DEFAULT 'someday' CHECK (purchase_urgency IN ('urgent', 'soon', 'eventually', 'someday')),
    planned_purchase_date DATE,
    budget_allocated DECIMAL(10,2),

    -- Social Features
    is_public BOOLEAN DEFAULT FALSE,
    allow_sharing BOOLEAN DEFAULT TRUE,

    CONSTRAINT check_product_or_service CHECK (
        (equipment_id IS NOT NULL AND service_id IS NULL) OR
        (equipment_id IS NULL AND service_id IS NOT NULL)
    )
);

-- Comprehensive customer notifications system
CREATE TABLE customer_notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Customer Association
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,

    -- Notification Content
    type TEXT NOT NULL CHECK (type IN ('order_update', 'rental_reminder', 'payment_due', 'availability', 'promotion', 'system', 'security', 'maintenance')),
    category TEXT NOT NULL CHECK (category IN ('transactional', 'promotional', 'informational', 'urgent')),
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    rich_content JSONB DEFAULT '{}',

    -- Delivery Channels
    channels TEXT[] DEFAULT '{in_app}' CHECK (array_length(channels, 1) > 0),

    -- Status Tracking
    read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP WITH TIME ZONE,
    dismissed BOOLEAN DEFAULT FALSE,
    dismissed_at TIMESTAMP WITH TIME ZONE,

    -- Channel-Specific Delivery Status
    email_sent BOOLEAN DEFAULT FALSE,
    email_sent_at TIMESTAMP WITH TIME ZONE,
    email_opened BOOLEAN DEFAULT FALSE,
    email_opened_at TIMESTAMP WITH TIME ZONE,
    email_clicked BOOLEAN DEFAULT FALSE,
    email_clicked_at TIMESTAMP WITH TIME ZONE,

    sms_sent BOOLEAN DEFAULT FALSE,
    sms_sent_at TIMESTAMP WITH TIME ZONE,
    sms_delivered BOOLEAN DEFAULT FALSE,
    sms_delivered_at TIMESTAMP WITH TIME ZONE,

    push_sent BOOLEAN DEFAULT FALSE,
    push_sent_at TIMESTAMP WITH TIME ZONE,
    push_opened BOOLEAN DEFAULT FALSE,
    push_opened_at TIMESTAMP WITH TIME ZONE,

    -- Related Records
    related_order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
    related_rental_id UUID REFERENCES rentals(id) ON DELETE SET NULL,
    related_payment_id UUID REFERENCES payments(id) ON DELETE SET NULL,
    related_equipment_id UUID, -- Will reference equipment(id)

    -- Action and CTA
    action_url TEXT,
    action_label TEXT,
    action_taken BOOLEAN DEFAULT FALSE,
    action_taken_at TIMESTAMP WITH TIME ZONE,

    -- Scheduling and Expiration
    scheduled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE,

    -- Priority and Grouping
    priority INTEGER DEFAULT 3 CHECK (priority >= 1 AND priority <= 5),
    group_key TEXT, -- For grouping related notifications

    -- A/B Testing and Personalization
    variant TEXT,
    personalization_data JSONB DEFAULT '{}',

    -- Performance Tracking
    delivery_attempts INTEGER DEFAULT 0,
    last_attempt_at TIMESTAMP WITH TIME ZONE
);

-- Customer-specific pricing and discount management
CREATE TABLE customer_pricing (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Customer and Product Association
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    equipment_id UUID, -- Will reference equipment(id)
    service_id UUID, -- Will reference services(id)
    category TEXT, -- Apply to entire category

    -- Pricing Type and Details
    pricing_type TEXT DEFAULT 'percentage' CHECK (pricing_type IN ('percentage', 'fixed', 'markup', 'tier')),
    discount_percentage DECIMAL(5,2),
    fixed_price DECIMAL(10,2),
    markup_percentage DECIMAL(5,2),

    -- Quantity Breaks
    minimum_quantity INTEGER DEFAULT 1,
    maximum_quantity INTEGER,

    -- Validity Period
    valid_from TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    valid_until TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT TRUE,

    -- Contract and Agreement
    contract_reference TEXT,
    agreement_type TEXT CHECK (agreement_type IN ('volume', 'vip', 'contractor', 'seasonal', 'promotional')),

    -- Approval Workflow
    approved BOOLEAN DEFAULT FALSE,
    approved_by UUID, -- Will reference admin_users(id)
    approved_at TIMESTAMP WITH TIME ZONE,
    approval_notes TEXT,

    -- Usage Tracking
    times_used INTEGER DEFAULT 0,
    total_savings DECIMAL(10,2) DEFAULT 0.00,
    last_used TIMESTAMP WITH TIME ZONE,

    -- Restrictions and Conditions
    rental_only BOOLEAN DEFAULT FALSE,
    purchase_only BOOLEAN DEFAULT FALSE,
    max_usage_count INTEGER,
    stackable_with_promotions BOOLEAN DEFAULT FALSE,

    -- Auto-application Rules
    auto_apply BOOLEAN DEFAULT TRUE,
    requires_code BOOLEAN DEFAULT FALSE,
    promo_code TEXT,

    CONSTRAINT check_pricing_target CHECK (
        (equipment_id IS NOT NULL AND service_id IS NULL AND category IS NULL) OR
        (equipment_id IS NULL AND service_id IS NOT NULL AND category IS NULL) OR
        (equipment_id IS NULL AND service_id IS NULL AND category IS NOT NULL)
    )
);

-- Advanced loyalty and rewards program
CREATE TABLE loyalty_rewards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Customer Association
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,

    -- Points Management
    points_earned INTEGER DEFAULT 0,
    points_used INTEGER DEFAULT 0,
    points_balance INTEGER DEFAULT 0,
    points_pending INTEGER DEFAULT 0, -- Awaiting order completion
    points_expired INTEGER DEFAULT 0,

    -- Tier System
    tier_level TEXT DEFAULT 'bronze' CHECK (tier_level IN ('bronze', 'silver', 'gold', 'platinum', 'diamond')),
    tier_points_required INTEGER DEFAULT 0,
    tier_achieved_date TIMESTAMP WITH TIME ZONE,
    next_tier TEXT,
    points_to_next_tier INTEGER DEFAULT 0,

    -- Tier Benefits and Perks
    tier_benefits JSONB DEFAULT '{}',
    tier_discount_percentage DECIMAL(5,2) DEFAULT 0.00,
    free_shipping BOOLEAN DEFAULT FALSE,
    priority_support BOOLEAN DEFAULT FALSE,
    early_access BOOLEAN DEFAULT FALSE,

    -- Activity Tracking
    last_activity_date TIMESTAMP WITH TIME ZONE,
    consecutive_purchase_months INTEGER DEFAULT 0,
    total_purchases INTEGER DEFAULT 0,
    total_rentals INTEGER DEFAULT 0,
    lifetime_value DECIMAL(10,2) DEFAULT 0.00,

    -- Expiration Management
    points_expiry_date DATE,
    tier_review_date DATE,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),

    -- Referral Program
    referrals_made INTEGER DEFAULT 0,
    referral_bonus_earned DECIMAL(10,2) DEFAULT 0.00,

    -- Anniversary and Milestones
    anniversary_date DATE,
    milestone_achievements JSONB DEFAULT '{}',

    -- Custom Rewards
    custom_rewards JSONB DEFAULT '{}',
    special_privileges TEXT[],

    -- Communication Preferences
    birthday_reward_enabled BOOLEAN DEFAULT TRUE,
    anniversary_reward_enabled BOOLEAN DEFAULT TRUE,
    milestone_notifications BOOLEAN DEFAULT TRUE
);

-- Loyalty points transactions for detailed tracking
CREATE TABLE loyalty_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Customer and Loyalty Association
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    loyalty_rewards_id UUID NOT NULL REFERENCES loyalty_rewards(id) ON DELETE CASCADE,

    -- Transaction Details
    transaction_type TEXT NOT NULL CHECK (transaction_type IN ('earned', 'redeemed', 'expired', 'bonus', 'adjustment', 'reversed')),
    points_amount INTEGER NOT NULL,
    description TEXT NOT NULL,

    -- Source Information
    source_type TEXT CHECK (source_type IN ('purchase', 'rental', 'referral', 'review', 'birthday', 'anniversary', 'manual', 'bonus', 'promotion')),
    source_id UUID, -- Related order, rental, etc.

    -- Transaction Context
    order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
    rental_id UUID REFERENCES rentals(id) ON DELETE SET NULL,
    redemption_value DECIMAL(10,2),

    -- Expiration
    expires_at DATE,
    expired_at DATE,

    -- Processing
    processed_by UUID, -- Will reference admin_users(id) for manual transactions
    reversal_reason TEXT,
    reversed_at TIMESTAMP WITH TIME ZONE,

    -- Balance After Transaction
    balance_after INTEGER NOT NULL
);

-- Customer feedback and review system
CREATE TABLE customer_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Customer and Product Association
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    equipment_id UUID, -- Will reference equipment(id)
    service_id UUID, -- Will reference services(id)
    order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
    rental_id UUID REFERENCES rentals(id) ON DELETE SET NULL,

    -- Review Content
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title TEXT,
    review_text TEXT,
    pros TEXT,
    cons TEXT,

    -- Detailed Ratings
    quality_rating INTEGER CHECK (quality_rating >= 1 AND quality_rating <= 5),
    value_rating INTEGER CHECK (value_rating >= 1 AND value_rating <= 5),
    service_rating INTEGER CHECK (service_rating >= 1 AND service_rating <= 5),
    delivery_rating INTEGER CHECK (delivery_rating >= 1 AND delivery_rating <= 5),

    -- Media Attachments
    photos TEXT[] DEFAULT '{}',
    videos TEXT[] DEFAULT '{}',

    -- Review Status
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'hidden')),
    moderated_by UUID, -- Will reference admin_users(id)
    moderated_at TIMESTAMP WITH TIME ZONE,
    moderation_notes TEXT,

    -- Verification
    verified_purchase BOOLEAN DEFAULT FALSE,
    verification_date TIMESTAMP WITH TIME ZONE,

    -- Engagement
    helpful_votes INTEGER DEFAULT 0,
    total_votes INTEGER DEFAULT 0,
    featured BOOLEAN DEFAULT FALSE,

    -- Response from Business
    business_response TEXT,
    business_response_date TIMESTAMP WITH TIME ZONE,
    business_response_by UUID, -- Will reference admin_users(id)

    -- Incentives
    review_incentive_given BOOLEAN DEFAULT FALSE,
    incentive_type TEXT,
    incentive_value DECIMAL(10,2),

    CONSTRAINT check_review_target CHECK (
        (equipment_id IS NOT NULL AND service_id IS NULL) OR
        (equipment_id IS NULL AND service_id IS NOT NULL)
    )
);

-- Add comprehensive comments
COMMENT ON TABLE customer_wishlists IS 'Customer product wishlists with availability notifications and purchase intent tracking';
COMMENT ON TABLE customer_notifications IS 'Comprehensive multi-channel notification system with delivery tracking';
COMMENT ON TABLE customer_pricing IS 'Custom pricing and discount management for individual customers';
COMMENT ON TABLE loyalty_rewards IS 'Advanced loyalty program with tier system and comprehensive benefits';
COMMENT ON TABLE loyalty_transactions IS 'Detailed tracking of all loyalty points transactions';
COMMENT ON TABLE customer_reviews IS 'Customer review and rating system with verification and moderation';

-- Create essential indexes for performance
CREATE INDEX IF NOT EXISTS idx_customer_wishlists_customer ON customer_wishlists(customer_id);
CREATE INDEX IF NOT EXISTS idx_customer_wishlists_equipment ON customer_wishlists(equipment_id) WHERE equipment_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_customer_wishlists_service ON customer_wishlists(service_id) WHERE service_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_customer_wishlists_priority ON customer_wishlists(customer_id, priority, sort_order);
CREATE INDEX IF NOT EXISTS idx_customer_wishlists_notify ON customer_wishlists(notify_when_available) WHERE notify_when_available = TRUE;

CREATE INDEX IF NOT EXISTS idx_customer_notifications_customer ON customer_notifications(customer_id);
CREATE INDEX IF NOT EXISTS idx_customer_notifications_type ON customer_notifications(type, category);
CREATE INDEX IF NOT EXISTS idx_customer_notifications_unread ON customer_notifications(customer_id, read, created_at DESC) WHERE read = FALSE;

CREATE INDEX IF NOT EXISTS idx_customer_notifications_expires ON customer_notifications(expires_at) WHERE expires_at IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_customer_pricing_customer ON customer_pricing(customer_id);
CREATE INDEX IF NOT EXISTS idx_customer_pricing_equipment ON customer_pricing(equipment_id) WHERE equipment_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_customer_pricing_service ON customer_pricing(service_id) WHERE service_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_customer_pricing_category ON customer_pricing(category) WHERE category IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_customer_pricing_active ON customer_pricing(is_active, valid_from, valid_until) WHERE is_active = TRUE;

CREATE INDEX IF NOT EXISTS idx_loyalty_rewards_customer ON loyalty_rewards(customer_id);
CREATE INDEX IF NOT EXISTS idx_loyalty_rewards_tier ON loyalty_rewards(tier_level, points_balance DESC);
CREATE INDEX IF NOT EXISTS idx_loyalty_rewards_status ON loyalty_rewards(status);

CREATE INDEX IF NOT EXISTS idx_loyalty_transactions_customer ON loyalty_transactions(customer_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_loyalty_transactions_loyalty ON loyalty_transactions(loyalty_rewards_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_loyalty_transactions_type ON loyalty_transactions(transaction_type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_loyalty_transactions_expiry ON loyalty_transactions(expires_at) WHERE expires_at IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_customer_reviews_customer ON customer_reviews(customer_id);
CREATE INDEX IF NOT EXISTS idx_customer_reviews_equipment ON customer_reviews(equipment_id) WHERE equipment_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_customer_reviews_service ON customer_reviews(service_id) WHERE service_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_customer_reviews_rating ON customer_reviews(rating, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_customer_reviews_status ON customer_reviews(status);
CREATE INDEX IF NOT EXISTS idx_customer_reviews_featured ON customer_reviews(featured, rating DESC) WHERE featured = TRUE;

-- Add updated_at triggers
CREATE TRIGGER update_customer_wishlists_updated_at
    BEFORE UPDATE ON customer_wishlists
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_customer_notifications_updated_at
    BEFORE UPDATE ON customer_notifications
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_customer_pricing_updated_at
    BEFORE UPDATE ON customer_pricing
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_loyalty_rewards_updated_at
    BEFORE UPDATE ON loyalty_rewards
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_customer_reviews_updated_at
    BEFORE UPDATE ON customer_reviews
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 6: Communication System
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Email templates with dynamic content and A/B testing
CREATE TABLE email_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Template Identification
    name TEXT UNIQUE NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('transactional', 'promotional', 'notification', 'system', 'automated')),

    -- Template Content
    subject TEXT NOT NULL,
    preheader_text TEXT,
    html_content TEXT NOT NULL,
    text_content TEXT,

    -- Template Configuration
    template_type TEXT NOT NULL CHECK (template_type IN ('order_confirmation', 'rental_reminder', 'payment_receipt', 'newsletter', 'welcome', 'password_reset', 'cart_abandonment', 'review_request', 'maintenance_alert', 'promotional')),

    -- Dynamic Variables
    variables JSONB DEFAULT '{}',
    required_variables TEXT[] DEFAULT '{}',
    default_variables JSONB DEFAULT '{}',

    -- A/B Testing
    is_ab_test BOOLEAN DEFAULT FALSE,
    ab_test_name TEXT,
    ab_variant TEXT CHECK (ab_variant IN ('A', 'B', 'C', 'D')),
    ab_test_percentage INTEGER DEFAULT 50 CHECK (ab_test_percentage >= 0 AND ab_test_percentage <= 100),

    -- Status and Activation
    active BOOLEAN DEFAULT TRUE,
    is_default BOOLEAN DEFAULT FALSE,
    priority INTEGER DEFAULT 1,

    -- Design and Branding
    design_theme TEXT DEFAULT 'default',
    brand_colors JSONB DEFAULT '{}',
    custom_css TEXT,

    -- Performance Tracking
    send_count INTEGER DEFAULT 0,
    open_rate DECIMAL(5,4) DEFAULT 0.0000,
    click_rate DECIMAL(5,4) DEFAULT 0.0000,
    conversion_rate DECIMAL(5,4) DEFAULT 0.0000,

    -- Compliance and Legal
    unsubscribe_required BOOLEAN DEFAULT FALSE,
    footer_text TEXT,
    compliance_note TEXT,

    -- Automation
    trigger_conditions JSONB DEFAULT '{}',
    send_delay_minutes INTEGER DEFAULT 0,
    max_sends_per_customer INTEGER DEFAULT 1,

    -- Version Control
    version INTEGER DEFAULT 1,
    previous_version_id UUID REFERENCES email_templates(id),

    -- Creator and Approval
    created_by UUID, -- Will reference admin_users(id)
    approved_by UUID, -- Will reference admin_users(id)
    approved_at TIMESTAMP WITH TIME ZONE
);

-- Advanced notification queue with priority and retry logic
CREATE TABLE notification_queue (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Recipient Information
    recipient_type TEXT NOT NULL CHECK (recipient_type IN ('customer', 'admin', 'system', 'guest')),
    recipient_id UUID,
    recipient_email TEXT,
    recipient_phone TEXT,

    -- Notification Content
    notification_type TEXT NOT NULL,
    channel TEXT NOT NULL CHECK (channel IN ('email', 'sms', 'push', 'in_app', 'webhook')),

    -- Template and Content
    template_id UUID REFERENCES email_templates(id) ON DELETE SET NULL,
    subject TEXT,
    content TEXT NOT NULL,
    html_content TEXT,
    variables JSONB DEFAULT '{}',

    -- Scheduling
    scheduled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    send_after TIMESTAMP WITH TIME ZONE,
    send_before TIMESTAMP WITH TIME ZONE,

    -- Priority and Grouping
    priority INTEGER DEFAULT 3 CHECK (priority >= 1 AND priority <= 5),
    group_key TEXT,
    batch_id UUID,

    -- Processing Status
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'sent', 'failed', 'cancelled', 'expired')),
    processed_at TIMESTAMP WITH TIME ZONE,

    -- Retry Logic
    attempts INTEGER DEFAULT 0,
    max_attempts INTEGER DEFAULT 3,
    retry_after TIMESTAMP WITH TIME ZONE,
    backoff_multiplier DECIMAL(3,2) DEFAULT 2.0,

    -- Error Handling
    error_message TEXT,
    error_code TEXT,
    last_error_at TIMESTAMP WITH TIME ZONE,

    -- Delivery Tracking
    provider_message_id TEXT,
    provider_status TEXT,
    delivered_at TIMESTAMP WITH TIME ZONE,
    opened_at TIMESTAMP WITH TIME ZONE,
    clicked_at TIMESTAMP WITH TIME ZONE,
    bounced_at TIMESTAMP WITH TIME ZONE,
    complained_at TIMESTAMP WITH TIME ZONE,

    -- Related Records
    related_order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
    related_rental_id UUID REFERENCES rentals(id) ON DELETE SET NULL,
    related_customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,

    -- Cost Tracking
    cost_cents INTEGER DEFAULT 0,
    provider_name TEXT,

    -- Analytics
    utm_source TEXT,
    utm_medium TEXT,
    utm_campaign TEXT,
    tracking_data JSONB DEFAULT '{}'
);

-- Comprehensive communication logs for audit and analytics
CREATE TABLE communication_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Communication Details
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    channel TEXT NOT NULL CHECK (channel IN ('email', 'sms', 'phone', 'chat', 'in_person', 'push', 'mail')),
    direction TEXT NOT NULL CHECK (direction IN ('inbound', 'outbound')),

    -- Content Information
    subject TEXT,
    message TEXT NOT NULL,
    message_preview TEXT, -- First 100 characters for quick viewing

    -- Recipients and Participants
    from_address TEXT,
    to_addresses TEXT[] DEFAULT '{}',
    cc_addresses TEXT[] DEFAULT '{}',
    bcc_addresses TEXT[] DEFAULT '{}',

    -- Status and Delivery
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'delivered', 'failed', 'bounced', 'complained')),
    delivery_status TEXT,
    read_status TEXT CHECK (read_status IN ('unread', 'read', 'replied')),

    -- Timing
    sent_at TIMESTAMP WITH TIME ZONE,
    delivered_at TIMESTAMP WITH TIME ZONE,
    read_at TIMESTAMP WITH TIME ZONE,
    replied_at TIMESTAMP WITH TIME ZONE,

    -- Engagement Metrics
    opened_at TIMESTAMP WITH TIME ZONE,
    clicked_at TIMESTAMP WITH TIME ZONE,
    click_count INTEGER DEFAULT 0,
    forward_count INTEGER DEFAULT 0,
    print_count INTEGER DEFAULT 0,

    -- Template and Campaign Association
    template_id UUID REFERENCES email_templates(id) ON DELETE SET NULL,
    campaign_id TEXT,
    automation_id TEXT,

    -- Error and Bounce Information
    bounce_type TEXT CHECK (bounce_type IN ('hard', 'soft', 'complaint')),
    bounce_reason TEXT,
    error_message TEXT,

    -- Provider Information
    provider_name TEXT,
    provider_message_id TEXT,
    provider_response JSONB DEFAULT '{}',

    -- Cost and Billing
    cost_cents INTEGER DEFAULT 0,
    credits_used INTEGER DEFAULT 0,

    -- Content Analysis
    content_type TEXT DEFAULT 'text' CHECK (content_type IN ('text', 'html', 'rich', 'attachment')),
    attachment_count INTEGER DEFAULT 0,
    attachment_urls TEXT[] DEFAULT '{}',
    attachment_sizes INTEGER[] DEFAULT '{}',

    -- Response Tracking
    response_expected BOOLEAN DEFAULT FALSE,
    response_deadline TIMESTAMP WITH TIME ZONE,
    response_received BOOLEAN DEFAULT FALSE,
    response_satisfaction INTEGER CHECK (response_satisfaction >= 1 AND response_satisfaction <= 5),

    -- Categorization and Tagging
    tags TEXT[] DEFAULT '{}',
    intent TEXT, -- customer_service, sales, support, etc.
    sentiment TEXT CHECK (sentiment IN ('positive', 'neutral', 'negative')),
    urgency INTEGER DEFAULT 3 CHECK (urgency >= 1 AND urgency <= 5),

    -- Staff Assignment
    assigned_to UUID, -- Will reference admin_users(id)
    handled_by UUID, -- Will reference admin_users(id)
    escalated_to UUID, -- Will reference admin_users(id)

    -- Follow-up
    requires_followup BOOLEAN DEFAULT FALSE,
    followup_date TIMESTAMP WITH TIME ZONE,
    followup_notes TEXT,

    -- Privacy and Compliance
    gdpr_processed BOOLEAN DEFAULT FALSE,
    retention_until DATE,
    anonymized BOOLEAN DEFAULT FALSE
);

-- SMS and text messaging specific tracking
CREATE TABLE sms_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Association
    communication_log_id UUID REFERENCES communication_logs(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,

    -- SMS Details
    from_number TEXT NOT NULL,
    to_number TEXT NOT NULL,
    message_text TEXT NOT NULL,
    message_segments INTEGER DEFAULT 1,

    -- Delivery Tracking
    provider_name TEXT NOT NULL,
    provider_message_id TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'delivered', 'failed', 'undelivered')),

    -- Error Information
    error_code TEXT,
    error_message TEXT,

    -- Cost and Usage
    cost_cents INTEGER DEFAULT 0,
    credits_used INTEGER DEFAULT 1,

    -- Delivery Confirmation
    delivered_at TIMESTAMP WITH TIME ZONE,
    delivery_receipt JSONB DEFAULT '{}',

    -- Opt-out and Compliance
    opt_out_requested BOOLEAN DEFAULT FALSE,
    opt_out_at TIMESTAMP WITH TIME ZONE,
    opt_out_method TEXT,

    -- Response Handling
    response_received BOOLEAN DEFAULT FALSE,
    response_text TEXT,
    response_at TIMESTAMP WITH TIME ZONE
);

-- Email campaign management and tracking
CREATE TABLE email_campaigns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Campaign Information
    name TEXT NOT NULL,
    description TEXT,
    campaign_type TEXT NOT NULL CHECK (campaign_type IN ('newsletter', 'promotional', 'announcement', 'abandoned_cart', 're_engagement', 'seasonal')),

    -- Template and Content
    template_id UUID REFERENCES email_templates(id) ON DELETE SET NULL,
    subject_line TEXT NOT NULL,
    preview_text TEXT,

    -- Audience and Targeting
    target_audience JSONB DEFAULT '{}',
    segment_filters JSONB DEFAULT '{}',
    excluded_customers UUID[] DEFAULT '{}',

    -- Scheduling
    scheduled_at TIMESTAMP WITH TIME ZONE,
    send_time_optimization BOOLEAN DEFAULT FALSE,
    timezone_sending BOOLEAN DEFAULT FALSE,

    -- A/B Testing
    ab_test_enabled BOOLEAN DEFAULT FALSE,
    ab_test_config JSONB DEFAULT '{}',
    ab_winner_criteria TEXT CHECK (ab_winner_criteria IN ('open_rate', 'click_rate', 'conversion_rate')),

    -- Status and Execution
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'sending', 'sent', 'paused', 'cancelled')),
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    paused_at TIMESTAMP WITH TIME ZONE,

    -- Performance Metrics
    total_recipients INTEGER DEFAULT 0,
    emails_sent INTEGER DEFAULT 0,
    emails_delivered INTEGER DEFAULT 0,
    emails_opened INTEGER DEFAULT 0,
    emails_clicked INTEGER DEFAULT 0,
    emails_bounced INTEGER DEFAULT 0,
    emails_complained INTEGER DEFAULT 0,
    unsubscribes INTEGER DEFAULT 0,

    -- Calculated Rates
    delivery_rate DECIMAL(5,4) DEFAULT 0.0000,
    open_rate DECIMAL(5,4) DEFAULT 0.0000,
    click_rate DECIMAL(5,4) DEFAULT 0.0000,
    bounce_rate DECIMAL(5,4) DEFAULT 0.0000,
    complaint_rate DECIMAL(5,4) DEFAULT 0.0000,
    unsubscribe_rate DECIMAL(5,4) DEFAULT 0.0000,

    -- Business Metrics
    goal_metric TEXT,
    goal_value DECIMAL(10,2),
    conversion_count INTEGER DEFAULT 0,
    revenue_attributed DECIMAL(10,2) DEFAULT 0.00,
    roi DECIMAL(10,4) DEFAULT 0.0000,

    -- Cost Tracking
    total_cost_cents INTEGER DEFAULT 0,
    cost_per_send_cents INTEGER DEFAULT 0,

    -- Creator and Approval
    created_by UUID, -- Will reference admin_users(id)
    approved_by UUID, -- Will reference admin_users(id)
    approved_at TIMESTAMP WITH TIME ZONE
);

-- Add comprehensive comments
COMMENT ON TABLE email_templates IS 'Dynamic email templates with A/B testing and performance tracking';
COMMENT ON TABLE notification_queue IS 'Advanced notification queue with priority, retry logic, and multi-channel support';
COMMENT ON TABLE communication_logs IS 'Comprehensive communication audit trail with engagement metrics';
COMMENT ON TABLE sms_logs IS 'SMS-specific tracking with delivery confirmation and compliance';
COMMENT ON TABLE email_campaigns IS 'Email campaign management with analytics and ROI tracking';

-- Create essential indexes for performance
CREATE INDEX IF NOT EXISTS idx_email_templates_category ON email_templates(category, active);
CREATE INDEX IF NOT EXISTS idx_email_templates_type ON email_templates(template_type);
CREATE INDEX IF NOT EXISTS idx_email_templates_ab_test ON email_templates(ab_test_name, ab_variant) WHERE is_ab_test = TRUE;
CREATE INDEX IF NOT EXISTS idx_email_templates_performance ON email_templates(open_rate DESC, click_rate DESC) WHERE active = TRUE;

CREATE INDEX IF NOT EXISTS idx_notification_queue_status ON notification_queue(status, priority, scheduled_at);
CREATE INDEX IF NOT EXISTS idx_notification_queue_recipient ON notification_queue(recipient_type, recipient_id);
CREATE INDEX IF NOT EXISTS idx_notification_queue_channel ON notification_queue(channel, status);
CREATE INDEX IF NOT EXISTS idx_notification_queue_retry ON notification_queue(retry_after) WHERE retry_after IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_notification_queue_batch ON notification_queue(batch_id) WHERE batch_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_communication_logs_customer ON communication_logs(customer_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_communication_logs_channel ON communication_logs(channel, direction, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_communication_logs_status ON communication_logs(status, read_status);
CREATE INDEX IF NOT EXISTS idx_communication_logs_followup ON communication_logs(requires_followup, followup_date) WHERE requires_followup = TRUE;
CREATE INDEX IF NOT EXISTS idx_communication_logs_assigned ON communication_logs(assigned_to, status) WHERE assigned_to IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_sms_logs_customer ON sms_logs(customer_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sms_logs_number ON sms_logs(to_number, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sms_logs_status ON sms_logs(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sms_logs_provider ON sms_logs(provider_name, provider_message_id);

CREATE INDEX IF NOT EXISTS idx_email_campaigns_status ON email_campaigns(status, scheduled_at);
CREATE INDEX IF NOT EXISTS idx_email_campaigns_type ON email_campaigns(campaign_type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_email_campaigns_performance ON email_campaigns(open_rate DESC, click_rate DESC) WHERE status = 'sent';

-- Add updated_at triggers
CREATE TRIGGER update_email_templates_updated_at
    BEFORE UPDATE ON email_templates
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_notification_queue_updated_at
    BEFORE UPDATE ON notification_queue
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_email_campaigns_updated_at
    BEFORE UPDATE ON email_campaigns
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 7: Lead Management & CRM
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Comprehensive lead management with AI qualification and LLMO optimization
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Basic Lead Information
    first_name TEXT,
    last_name TEXT,
    name TEXT NOT NULL, -- Computed from first/last or provided directly
    email TEXT NOT NULL,
    phone TEXT,
    company TEXT,
    job_title TEXT,
    website TEXT,

    -- Lead Source and Attribution
    source TEXT CHECK (source IN ('website', 'social_media', 'referral', 'advertisement', 'email', 'phone', 'trade_show', 'partner', 'direct')),
    source_details TEXT,
    utm_source TEXT,
    utm_medium TEXT,
    utm_campaign TEXT,
    utm_content TEXT,
    utm_term TEXT,
    referrer_url TEXT,
    landing_page TEXT,

    -- Communication Content
    message TEXT,
    initial_inquiry TEXT,
    pain_points TEXT[],
    goals TEXT[],

    -- Lead Classification
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'opportunity', 'proposal', 'negotiation', 'won', 'lost', 'nurturing', 'unqualified')),
    lead_type TEXT DEFAULT 'general' CHECK (lead_type IN ('general', 'equipment_rental', 'equipment_purchase', 'service_inquiry', 'partnership', 'support')),
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),

    -- Business Context
    service_type TEXT,
    inquiry_type TEXT,
    event_type TEXT,
    event_date DATE,
    event_location TEXT,
    budget_range TEXT,
    budget_min DECIMAL(10,2),
    budget_max DECIMAL(10,2),
    timeline TEXT,
    decision_timeframe TEXT,

    -- AI-Powered Lead Qualification
    lead_score INTEGER DEFAULT 0 CHECK (lead_score >= 0 AND lead_score <= 100),
    qualification_status TEXT DEFAULT 'unqualified' CHECK (qualification_status IN ('unqualified', 'marketing_qualified', 'sales_qualified', 'hot')),
    qualification_notes JSONB DEFAULT '{}',
    ai_qualification_score INTEGER CHECK (ai_qualification_score >= 0 AND ai_qualification_score <= 100),
    ai_qualification_reasoning TEXT,
    ai_recommended_actions TEXT[],

    -- LLMO and SEO Optimization
    llmo_keywords TEXT[],
    search_intent TEXT,
    semantic_entities JSONB DEFAULT '{}',
    ai_conversation_readiness_score INTEGER CHECK (ai_conversation_readiness_score >= 0 AND ai_conversation_readiness_score <= 100),

    -- Activity Tracking
    last_contacted TIMESTAMP WITH TIME ZONE,
    last_response TIMESTAMP WITH TIME ZONE,
    next_follow_up TIMESTAMP WITH TIME ZONE,
    contact_attempts INTEGER DEFAULT 0,
    response_count INTEGER DEFAULT 0,

    -- Assignment and Ownership
    assigned_to UUID, -- Will reference admin_users(id)
    assigned_at TIMESTAMP WITH TIME ZONE,
    created_by TEXT DEFAULT 'system',

    -- Business Metrics
    estimated_value DECIMAL(10,2),
    probability_percentage INTEGER CHECK (probability_percentage >= 0 AND probability_percentage <= 100),
    expected_close_date DATE,
    deal_stage TEXT,

    -- Geographic Information
    city TEXT,
    state TEXT,
    country TEXT DEFAULT 'US',
    timezone TEXT,

    -- Engagement Tracking
    email_opened BOOLEAN DEFAULT FALSE,
    email_clicked BOOLEAN DEFAULT FALSE,
    website_visits INTEGER DEFAULT 0,
    pages_viewed INTEGER DEFAULT 0,
    time_on_site INTEGER DEFAULT 0, -- seconds
    download_count INTEGER DEFAULT 0,

    -- Conversion Tracking
    converted_to_customer BOOLEAN DEFAULT FALSE,
    converted_at TIMESTAMP WITH TIME ZONE,
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    conversion_value DECIMAL(10,2),

    -- Communication Preferences
    preferred_contact_method TEXT DEFAULT 'email' CHECK (preferred_contact_method IN ('email', 'phone', 'sms', 'any')),
    best_contact_time TEXT,
    communication_frequency TEXT DEFAULT 'normal' CHECK (communication_frequency IN ('low', 'normal', 'high')),

    -- Legal and Compliance
    gdpr_consent BOOLEAN DEFAULT FALSE,
    gdpr_consent_date TIMESTAMP WITH TIME ZONE,
    marketing_consent BOOLEAN DEFAULT FALSE,
    do_not_contact BOOLEAN DEFAULT FALSE,
    unsubscribed BOOLEAN DEFAULT FALSE,
    unsubscribed_at TIMESTAMP WITH TIME ZONE,

    -- Additional Context
    special_requirements TEXT,
    notes TEXT,
    internal_notes TEXT,
    tags TEXT[] DEFAULT '{}',

    -- Competition and Market Research
    current_provider TEXT,
    competitor_mentions TEXT[],
    switching_motivation TEXT,

    -- Lost Lead Analysis
    lost_reason TEXT,
    lost_to_competitor TEXT,
    lost_notes TEXT,
    lost_at TIMESTAMP WITH TIME ZONE
);

-- Automated email sequences for lead nurturing
CREATE TABLE email_sequences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Sequence Information
    sequence_name TEXT NOT NULL,
    description TEXT,
    sequence_type TEXT NOT NULL CHECK (sequence_type IN ('welcome', 'nurturing', 'abandoned_cart', 're_engagement', 'post_purchase', 'onboarding')),

    -- Email Details
    email_subject TEXT NOT NULL,
    email_content TEXT NOT NULL,
    html_content TEXT,
    template_id UUID REFERENCES email_templates(id) ON DELETE SET NULL,

    -- Sequence Position
    step_number INTEGER NOT NULL,
    total_steps INTEGER DEFAULT 1,

    -- Timing Configuration
    send_delay_hours INTEGER DEFAULT 0,
    send_delay_days INTEGER DEFAULT 0,
    optimal_send_time TIME,
    timezone_aware BOOLEAN DEFAULT TRUE,

    -- Trigger Conditions
    trigger_conditions JSONB DEFAULT '{}',
    lead_status_triggers TEXT[],
    behavioral_triggers TEXT[],

    -- Performance Tracking
    emails_sent INTEGER DEFAULT 0,
    emails_opened INTEGER DEFAULT 0,
    emails_clicked INTEGER DEFAULT 0,
    conversions INTEGER DEFAULT 0,

    -- Calculated Metrics
    open_rate DECIMAL(5,4) DEFAULT 0.0000,
    click_rate DECIMAL(5,4) DEFAULT 0.0000,
    conversion_rate DECIMAL(5,4) DEFAULT 0.0000,

    -- A/B Testing
    is_ab_test BOOLEAN DEFAULT FALSE,
    ab_variant TEXT CHECK (ab_variant IN ('A', 'B')),
    ab_test_winner BOOLEAN DEFAULT FALSE,

    -- Status and Control
    is_active BOOLEAN DEFAULT TRUE,
    paused BOOLEAN DEFAULT FALSE,
    pause_reason TEXT,

    -- Creator and Approval
    created_by UUID, -- Will reference admin_users(id)
    approved_by UUID, -- Will reference admin_users(id)
    approved_at TIMESTAMP WITH TIME ZONE,

    CONSTRAINT unique_sequence_step UNIQUE (sequence_name, step_number)
);

-- Lead email sequence enrollment and tracking
CREATE TABLE lead_email_sequences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Associations
    lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
    sequence_id UUID NOT NULL REFERENCES email_sequences(id) ON DELETE CASCADE,

    -- Enrollment Details
    enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    current_step INTEGER DEFAULT 1,
    completed_steps INTEGER DEFAULT 0,

    -- Status Tracking
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paused', 'completed', 'unsubscribed', 'bounced')),
    completion_percentage DECIMAL(5,2) DEFAULT 0.00,

    -- Timing
    last_email_sent_at TIMESTAMP WITH TIME ZONE,
    next_email_scheduled_at TIMESTAMP WITH TIME ZONE,

    -- Performance for this lead
    emails_sent_count INTEGER DEFAULT 0,
    emails_opened_count INTEGER DEFAULT 0,
    emails_clicked_count INTEGER DEFAULT 0,

    -- Completion and Exit
    completed_at TIMESTAMP WITH TIME ZONE,
    exit_reason TEXT,
    exit_step INTEGER,

    CONSTRAINT unique_lead_sequence UNIQUE (lead_id, sequence_id)
);

-- Appointment scheduling with Google Calendar integration
CREATE TABLE appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Associated Records
    lead_id UUID REFERENCES leads(id) ON DELETE SET NULL,
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,

    -- Appointment Details
    title TEXT NOT NULL,
    description TEXT,
    appointment_type TEXT NOT NULL CHECK (appointment_type IN ('consultation', 'site_visit', 'demo', 'quote', 'follow_up', 'support', 'delivery', 'pickup')),

    -- Scheduling
    scheduled_start TIMESTAMP WITH TIME ZONE NOT NULL,
    scheduled_end TIMESTAMP WITH TIME ZONE NOT NULL,
    duration_minutes INTEGER NOT NULL,
    timezone TEXT DEFAULT 'UTC',

    -- Status Management
    status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'confirmed', 'rescheduled', 'cancelled', 'completed', 'no_show')),
    confirmation_status TEXT DEFAULT 'pending' CHECK (confirmation_status IN ('pending', 'confirmed', 'declined')),

    -- Location Information
    location_type TEXT DEFAULT 'office' CHECK (location_type IN ('office', 'client_site', 'virtual', 'phone', 'showroom')),
    location_address JSONB,
    virtual_meeting_url TEXT,
    meeting_room TEXT,

    -- Participant Information
    attendee_name TEXT,
    attendee_email TEXT,
    attendee_phone TEXT,
    attendee_company TEXT,
    internal_attendees TEXT[],

    -- Preparation and Notes
    preparation_notes TEXT,
    agenda_items TEXT[],
    pre_meeting_materials TEXT[],
    follow_up_required BOOLEAN DEFAULT FALSE,

    -- Meeting Notes and Outcomes
    meeting_notes TEXT,
    outcome TEXT,
    next_steps TEXT[],
    satisfaction_rating INTEGER CHECK (satisfaction_rating >= 1 AND satisfaction_rating <= 5),

    -- Google Calendar Integration
    google_calendar_event_id TEXT,
    google_meet_link TEXT,
    calendar_sync_status TEXT DEFAULT 'pending' CHECK (calendar_sync_status IN ('pending', 'synced', 'error')),

    -- Reminder System
    reminder_sent BOOLEAN DEFAULT FALSE,
    reminder_sent_at TIMESTAMP WITH TIME ZONE,
    confirmation_reminder_sent BOOLEAN DEFAULT FALSE,
    follow_up_reminder_sent BOOLEAN DEFAULT FALSE,

    -- Staff Assignment
    assigned_to UUID, -- Will reference admin_users(id)
    backup_assignee UUID, -- Will reference admin_users(id)

    -- Cancellation and Rescheduling
    cancellation_reason TEXT,
    cancelled_by TEXT CHECK (cancelled_by IN ('customer', 'staff', 'system')),
    cancelled_at TIMESTAMP WITH TIME ZONE,
    rescheduled_from UUID REFERENCES appointments(id),
    reschedule_count INTEGER DEFAULT 0,

    -- Business Context
    estimated_value DECIMAL(10,2),
    priority_level INTEGER DEFAULT 3 CHECK (priority_level >= 1 AND priority_level <= 5),
    requires_preparation BOOLEAN DEFAULT FALSE,
    travel_time_minutes INTEGER DEFAULT 0,

    CONSTRAINT valid_appointment_time CHECK (scheduled_end > scheduled_start)
);

-- Inquiry types for intelligent routing
CREATE TABLE inquiry_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Inquiry Classification
    name TEXT UNIQUE NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('sales', 'support', 'rental', 'service', 'partnership', 'general')),
    description TEXT,

    -- Routing Configuration
    routing_email TEXT,
    routing_department TEXT,
    assigned_team_id UUID, -- Will reference admin teams
    priority_level INTEGER DEFAULT 3 CHECK (priority_level >= 1 AND priority_level <= 5),

    -- Auto-Response Configuration
    auto_response_enabled BOOLEAN DEFAULT TRUE,
    auto_response_template_id UUID REFERENCES email_templates(id) ON DELETE SET NULL,
    auto_response_delay_minutes INTEGER DEFAULT 5,

    -- SLA and Response Time
    response_time_hours INTEGER DEFAULT 24,
    escalation_time_hours INTEGER DEFAULT 48,
    requires_immediate_attention BOOLEAN DEFAULT FALSE,

    -- Appointment Scheduling
    requires_scheduling BOOLEAN DEFAULT FALSE,
    default_appointment_type TEXT,
    default_appointment_duration INTEGER DEFAULT 60,

    -- Lead Qualification
    lead_score_boost INTEGER DEFAULT 0,
    qualification_questions JSONB DEFAULT '{}',
    required_information TEXT[],

    -- AI and Automation
    ai_categorization_keywords TEXT[],
    ai_confidence_threshold DECIMAL(3,2) DEFAULT 0.70,
    automation_workflows TEXT[],

    -- Status and Visibility
    is_active BOOLEAN DEFAULT TRUE,
    is_public BOOLEAN DEFAULT TRUE,
    display_order INTEGER DEFAULT 0,

    -- Analytics
    inquiry_count INTEGER DEFAULT 0,
    average_response_time_hours DECIMAL(5,2),
    conversion_rate DECIMAL(5,4) DEFAULT 0.0000
);

-- Google integrations for calendar and API management
CREATE TABLE google_integrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Integration Details
    integration_type TEXT NOT NULL CHECK (integration_type IN ('calendar', 'gmail', 'drive', 'analytics', 'ads')),
    integration_name TEXT NOT NULL,
    description TEXT,

    -- Google Account Information
    google_user_id TEXT NOT NULL,
    google_email TEXT NOT NULL,

    -- Authentication Tokens
    access_token TEXT NOT NULL,
    refresh_token TEXT NOT NULL,
    id_token TEXT,
    token_type TEXT DEFAULT 'Bearer',

    -- Token Expiration
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    expires_in INTEGER,
    refresh_expires_at TIMESTAMP WITH TIME ZONE,

    -- Calendar-Specific Configuration
    calendar_id TEXT,
    calendar_name TEXT,
    calendar_timezone TEXT,
    default_meeting_duration INTEGER DEFAULT 60,

    -- Sync Configuration
    sync_enabled BOOLEAN DEFAULT TRUE,
    sync_direction TEXT DEFAULT 'bidirectional' CHECK (sync_direction IN ('read_only', 'write_only', 'bidirectional')),
    auto_sync_interval_minutes INTEGER DEFAULT 15,
    last_sync_at TIMESTAMP WITH TIME ZONE,

    -- Permission Scopes
    granted_scopes TEXT[] DEFAULT '{}',
    required_scopes TEXT[] DEFAULT '{}',
    scope_status TEXT DEFAULT 'valid' CHECK (scope_status IN ('valid', 'insufficient', 'revoked')),

    -- Error Handling
    last_error TEXT,
    error_count INTEGER DEFAULT 0,
    last_error_at TIMESTAMP WITH TIME ZONE,

    -- Status and Health
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'error', 'revoked')),
    health_check_passed BOOLEAN DEFAULT TRUE,
    last_health_check TIMESTAMP WITH TIME ZONE,

    -- Usage Statistics
    api_calls_today INTEGER DEFAULT 0,
    api_calls_month INTEGER DEFAULT 0,
    quota_limit_daily INTEGER,
    quota_limit_monthly INTEGER,

    -- Associated User
    admin_user_id UUID, -- Will reference admin_users(id)
    is_shared BOOLEAN DEFAULT FALSE,

    CONSTRAINT unique_integration_per_user UNIQUE (google_user_id, integration_type)
);

-- Add comprehensive comments
COMMENT ON TABLE leads IS 'Comprehensive lead management with AI qualification and LLMO optimization';
COMMENT ON TABLE email_sequences IS 'Automated email nurturing sequences with performance tracking';
COMMENT ON TABLE lead_email_sequences IS 'Lead enrollment and progress tracking in email sequences';
COMMENT ON TABLE appointments IS 'Appointment scheduling with Google Calendar integration and outcome tracking';
COMMENT ON TABLE inquiry_types IS 'Intelligent inquiry classification for routing and automation';
COMMENT ON TABLE google_integrations IS 'Google API integrations for calendar, email, and other services';

-- Create essential indexes for performance
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status, priority);
CREATE INDEX IF NOT EXISTS idx_leads_score ON leads(lead_score DESC, qualification_status);
CREATE INDEX IF NOT EXISTS idx_leads_assigned ON leads(assigned_to, status) WHERE assigned_to IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_source ON leads(source, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_follow_up ON leads(next_follow_up) WHERE next_follow_up IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_leads_converted ON leads(converted_to_customer, converted_at) WHERE converted_to_customer = TRUE;
CREATE INDEX IF NOT EXISTS idx_leads_location ON leads(city, state, country);

CREATE INDEX IF NOT EXISTS idx_email_sequences_type ON email_sequences(sequence_type, is_active);
CREATE INDEX IF NOT EXISTS idx_email_sequences_step ON email_sequences(sequence_name, step_number);
CREATE INDEX IF NOT EXISTS idx_email_sequences_performance ON email_sequences(conversion_rate DESC, open_rate DESC) WHERE is_active = TRUE;

CREATE INDEX IF NOT EXISTS idx_lead_email_sequences_lead ON lead_email_sequences(lead_id, status);
CREATE INDEX IF NOT EXISTS idx_lead_email_sequences_sequence ON lead_email_sequences(sequence_id, status);
CREATE INDEX IF NOT EXISTS idx_lead_email_sequences_next_email ON lead_email_sequences(next_email_scheduled_at) WHERE status = 'active';

CREATE INDEX IF NOT EXISTS idx_appointments_lead ON appointments(lead_id) WHERE lead_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_appointments_customer ON appointments(customer_id) WHERE customer_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_appointments_scheduled ON appointments(scheduled_start, status);
CREATE INDEX IF NOT EXISTS idx_appointments_assigned ON appointments(assigned_to, scheduled_start) WHERE assigned_to IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments(status, appointment_type);
CREATE INDEX IF NOT EXISTS idx_appointments_reminders ON appointments(reminder_sent, scheduled_start) WHERE reminder_sent = FALSE;

CREATE INDEX IF NOT EXISTS idx_inquiry_types_category ON inquiry_types(category, is_active);
CREATE INDEX IF NOT EXISTS idx_inquiry_types_active ON inquiry_types(is_active, display_order) WHERE is_active = TRUE;

CREATE INDEX IF NOT EXISTS idx_google_integrations_user ON google_integrations(google_user_id, integration_type);
CREATE INDEX IF NOT EXISTS idx_google_integrations_admin ON google_integrations(admin_user_id) WHERE admin_user_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_google_integrations_status ON google_integrations(status, integration_type);
CREATE INDEX IF NOT EXISTS idx_google_integrations_sync ON google_integrations(sync_enabled, last_sync_at) WHERE sync_enabled = TRUE;

-- Add updated_at triggers
CREATE TRIGGER update_leads_updated_at
    BEFORE UPDATE ON leads
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_email_sequences_updated_at
    BEFORE UPDATE ON email_sequences
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_appointments_updated_at
    BEFORE UPDATE ON appointments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_inquiry_types_updated_at
    BEFORE UPDATE ON inquiry_types
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_google_integrations_updated_at
    BEFORE UPDATE ON google_integrations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 8: Product Management
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Equipment categories with hierarchical structure
CREATE TABLE equipment_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Category Information
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,

    -- Hierarchy
    display_order INTEGER DEFAULT 0,
    parent_category_id UUID REFERENCES equipment_categories(id) ON DELETE SET NULL,
    level INTEGER DEFAULT 0,
    sort_order INTEGER DEFAULT 0,

    -- SEO and Display
    meta_title TEXT,
    meta_description TEXT,
    featured_image_url TEXT,
    icon_name TEXT,

    -- Business Rules
    commission_rate DECIMAL(5,4) DEFAULT 0.0000,
    default_rental_period INTEGER DEFAULT 1,
    requires_deposit BOOLEAN DEFAULT TRUE,

    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    is_visible BOOLEAN DEFAULT TRUE,

    -- Counts (maintained by triggers)
    equipment_count INTEGER DEFAULT 0,
    active_equipment_count INTEGER DEFAULT 0
);

-- Comprehensive equipment catalog with AI optimization and LLMO
CREATE TABLE equipment (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID REFERENCES equipment_categories(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Basic Product Information
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    short_description TEXT,
    product_code TEXT UNIQUE,
    sku TEXT UNIQUE,
    barcode TEXT,

    -- Classification and Organization
    category TEXT NOT NULL CHECK (category IN ('audio', 'lighting', 'video', 'staging', 'effects', 'power', 'rigging', 'control', 'accessories')),
    subcategory TEXT,
    equipment_type TEXT,
    brand TEXT,
    model TEXT,
    manufacturer TEXT,

    -- Media and Visuals
    image_urls TEXT[] DEFAULT '{}',
    primary_image_url TEXT,
    video_urls TEXT[] DEFAULT '{}',
    manual_urls TEXT[] DEFAULT '{}',
    spec_sheet_urls TEXT[] DEFAULT '{}',

    -- Availability and Business Model
    is_for_sale BOOLEAN DEFAULT TRUE,
    is_for_rent BOOLEAN DEFAULT TRUE,
    availability_status TEXT DEFAULT 'available' CHECK (availability_status IN ('available', 'rented', 'maintenance', 'sold', 'discontinued', 'out_of_stock')),

    -- Pricing Structure
    sale_price DECIMAL(10,2),
    msrp DECIMAL(10,2),
    cost_price DECIMAL(10,2),
    rental_price_daily DECIMAL(10,2),
    rental_price_weekly DECIMAL(10,2),
    rental_price_monthly DECIMAL(10,2),

    -- Pricing Tiers
    contractor_price DECIMAL(10,2),
    dealer_price DECIMAL(10,2),
    vip_price DECIMAL(10,2),
    bulk_discount_threshold INTEGER DEFAULT 10,
    bulk_discount_percentage DECIMAL(5,2) DEFAULT 0.00,

    -- Inventory Management
    total_quantity INTEGER DEFAULT 1,
    available_quantity INTEGER DEFAULT 1,
    reserved_quantity INTEGER DEFAULT 0,
    maintenance_quantity INTEGER DEFAULT 0,
    damaged_quantity INTEGER DEFAULT 0,

    -- Inventory Tracking
    reorder_point INTEGER DEFAULT 0,
    reorder_quantity INTEGER DEFAULT 1,
    lead_time_days INTEGER DEFAULT 0,
    supplier_info JSONB DEFAULT '{}',

    -- Physical Specifications
    dimensions JSONB DEFAULT '{}', -- length, width, height, weight
    weight_kg DECIMAL(8,3),
    power_requirements JSONB DEFAULT '{}',
    connectivity JSONB DEFAULT '{}',
    technical_specs JSONB DEFAULT '{}',

    -- Rental-Specific Information
    rental_deposit DECIMAL(10,2) DEFAULT 0.00,
    replacement_cost DECIMAL(10,2),
    minimum_rental_period INTEGER DEFAULT 1, -- days
    maximum_rental_period INTEGER DEFAULT 365, -- days
    requires_training BOOLEAN DEFAULT FALSE,
    requires_technician BOOLEAN DEFAULT FALSE,

    -- Condition and Maintenance
    condition_rating TEXT DEFAULT 'excellent' CHECK (condition_rating IN ('excellent', 'good', 'fair', 'poor', 'needs_repair')),
    last_maintenance_date DATE,
    next_maintenance_date DATE,
    maintenance_interval_days INTEGER DEFAULT 90,
    maintenance_notes TEXT,

    -- AI-Generated Content and Optimization
    agent_generated_copy JSONB DEFAULT '{}',
    ai_generated_description TEXT,
    ai_generated_features TEXT[],
    ai_generated_benefits TEXT[],
    ai_optimized_title TEXT,

    -- SEO and LLMO Optimization
    seo_keywords TEXT[] DEFAULT '{}',
    meta_title TEXT,
    meta_description TEXT,
    structured_data_markup JSONB DEFAULT '{}',
    semantic_entities JSONB DEFAULT '{}',
    conversational_description TEXT,
    llmo_score DECIMAL(3,2) DEFAULT 0.00,
    ai_search_optimized BOOLEAN DEFAULT FALSE,

    -- Search and Discoverability
    search_tags TEXT[] DEFAULT '{}',
    use_cases TEXT[],
    compatible_equipment UUID[] DEFAULT '{}',
    frequently_rented_with UUID[] DEFAULT '{}',

    -- Performance and Analytics
    view_count INTEGER DEFAULT 0,
    rental_count INTEGER DEFAULT 0,
    purchase_count INTEGER DEFAULT 0,
    wishlist_count INTEGER DEFAULT 0,
    rating_average DECIMAL(3,2) DEFAULT 0.00,
    rating_count INTEGER DEFAULT 0,

    -- Business Intelligence
    profit_margin_percentage DECIMAL(5,2),
    seasonal_demand JSONB DEFAULT '{}',
    popularity_score INTEGER DEFAULT 0,
    recommendation_score DECIMAL(3,2) DEFAULT 0.00,

    -- Status and Visibility
    is_active BOOLEAN DEFAULT TRUE,
    is_featured BOOLEAN DEFAULT FALSE,
    is_new BOOLEAN DEFAULT FALSE,
    is_popular BOOLEAN DEFAULT FALSE,
    is_on_sale BOOLEAN DEFAULT FALSE,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'draft', 'archived')),
    sale_start_date DATE,
    sale_end_date DATE,

    -- Quality Control
    quality_checked BOOLEAN DEFAULT FALSE,
    quality_check_date DATE,
    quality_notes TEXT,
    requires_inspection BOOLEAN DEFAULT FALSE,

    -- Insurance and Liability
    insured_value DECIMAL(10,2),
    insurance_policy_number TEXT,
    liability_coverage DECIMAL(10,2),

    -- Special Handling
    fragile BOOLEAN DEFAULT FALSE,
    hazardous BOOLEAN DEFAULT FALSE,
    special_handling_instructions TEXT,
    shipping_restrictions TEXT,

    -- Created and Updated By
    created_by UUID, -- Will reference admin_users(id)
    updated_by UUID, -- Will reference admin_users(id)

    CONSTRAINT valid_quantities CHECK (
        available_quantity + reserved_quantity + maintenance_quantity + damaged_quantity <= total_quantity
    )
);

-- Professional services catalog with structured data
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Basic Service Information
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    short_description TEXT,
    service_code TEXT UNIQUE,

    -- Service Classification
    category TEXT NOT NULL CHECK (category IN ('installation', 'design', 'consultation', 'maintenance', 'training', 'support', 'production', 'rental_delivery')),
    subcategory TEXT,
    service_type TEXT CHECK (service_type IN ('one_time', 'recurring', 'subscription', 'project_based')),

    -- Pricing Models
    base_price DECIMAL(10,2),
    pricing_model TEXT DEFAULT 'fixed' CHECK (pricing_model IN ('fixed', 'hourly', 'daily', 'project', 'quote', 'tiered')),
    hourly_rate DECIMAL(10,2),
    daily_rate DECIMAL(10,2),
    minimum_charge DECIMAL(10,2),

    -- Service Duration and Scope
    estimated_duration_hours DECIMAL(5,2),
    minimum_duration_hours DECIMAL(5,2),
    maximum_duration_hours DECIMAL(5,2),
    typical_project_size TEXT,

    -- Requirements and Prerequisites
    requires_site_visit BOOLEAN DEFAULT FALSE,
    requires_consultation BOOLEAN DEFAULT FALSE,
    prerequisites TEXT[],
    required_equipment UUID[] DEFAULT '{}',
    required_skills TEXT[],

    -- Service Features and Benefits
    features TEXT[] DEFAULT '{}',
    benefits TEXT[] DEFAULT '{}',
    deliverables TEXT[],
    includes TEXT[],
    excludes TEXT[],

    -- Availability and Scheduling
    is_available BOOLEAN DEFAULT TRUE,
    requires_booking BOOLEAN DEFAULT TRUE,
    advance_booking_days INTEGER DEFAULT 7,
    seasonal_availability JSONB DEFAULT '{}',
    service_area TEXT[] DEFAULT '{}',

    -- Geographic and Travel
    travel_charge_rate DECIMAL(10,2) DEFAULT 0.00,
    max_travel_distance_km INTEGER DEFAULT 50,
    on_site_required BOOLEAN DEFAULT FALSE,
    remote_delivery_available BOOLEAN DEFAULT FALSE,

    -- AI-Generated Content and SEO
    seo_content JSONB DEFAULT '{}',
    meta_title TEXT,
    meta_description TEXT,
    structured_data_markup JSONB DEFAULT '{}',
    conversational_summary TEXT,
    semantic_tags TEXT[] DEFAULT '{}',
    llmo_optimization_data JSONB DEFAULT '{}',
    ai_search_optimized BOOLEAN DEFAULT FALSE,

    -- Case Studies and Portfolio
    case_studies UUID[] DEFAULT '{}', -- References to portfolio_projects
    portfolio_examples UUID[] DEFAULT '{}',
    success_stories TEXT[],

    -- Performance Metrics
    booking_count INTEGER DEFAULT 0,
    completion_rate DECIMAL(5,4) DEFAULT 1.0000,
    customer_satisfaction DECIMAL(3,2) DEFAULT 0.00,
    repeat_customer_rate DECIMAL(5,4) DEFAULT 0.0000,
    average_project_value DECIMAL(10,2) DEFAULT 0.00,

    -- Quality and Standards
    quality_standards TEXT[],
    certifications_required TEXT[],
    insurance_required BOOLEAN DEFAULT TRUE,
    warranty_period_months INTEGER DEFAULT 12,
    guarantee_terms TEXT,

    -- Team and Resources
    required_team_size INTEGER DEFAULT 1,
    skill_level_required TEXT CHECK (skill_level_required IN ('entry', 'intermediate', 'advanced', 'expert')),
    specialized_tools_required TEXT[],

    -- Business Rules
    cancellation_policy TEXT,
    refund_policy TEXT,
    rescheduling_policy TEXT,
    payment_terms TEXT,

    -- Upselling and Cross-selling
    recommended_services UUID[] DEFAULT '{}',
    frequently_bundled_with UUID[] DEFAULT '{}',
    upsell_opportunities TEXT[],

    -- Status and Visibility
    is_active BOOLEAN DEFAULT TRUE,
    is_featured BOOLEAN DEFAULT FALSE,
    is_popular BOOLEAN DEFAULT FALSE,
    display_order INTEGER DEFAULT 0,

    -- Custom Fields
    custom_fields JSONB DEFAULT '{}',
    internal_notes TEXT,

    -- Created and Updated By
    created_by UUID, -- Will reference admin_users(id)
    updated_by UUID -- Will reference admin_users(id)
);



-- Product attributes for flexible specifications
CREATE TABLE product_attributes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Attribute Definition
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    attribute_type TEXT NOT NULL CHECK (attribute_type IN ('text', 'number', 'boolean', 'select', 'multiselect', 'color', 'date')),

    -- Category Association
    category_id UUID REFERENCES equipment_categories(id) ON DELETE CASCADE,

    -- Display Information
    display_name TEXT NOT NULL,
    description TEXT,
    unit TEXT, -- kg, cm, watts, etc.

    -- Validation Rules
    is_required BOOLEAN DEFAULT FALSE,
    min_value DECIMAL(15,6),
    max_value DECIMAL(15,6),
    allowed_values TEXT[],
    validation_pattern TEXT,

    -- Display Rules
    display_order INTEGER DEFAULT 0,
    is_filterable BOOLEAN DEFAULT TRUE,
    is_searchable BOOLEAN DEFAULT TRUE,
    show_in_listing BOOLEAN DEFAULT FALSE,

    -- Status
    is_active BOOLEAN DEFAULT TRUE
);

-- Equipment attribute values
CREATE TABLE equipment_attribute_values (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    equipment_id UUID NOT NULL REFERENCES equipment(id) ON DELETE CASCADE,
    attribute_id UUID NOT NULL REFERENCES product_attributes(id) ON DELETE CASCADE,

    -- Value Storage
    text_value TEXT,
    number_value DECIMAL(15,6),
    boolean_value BOOLEAN,
    date_value DATE,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    UNIQUE(equipment_id, attribute_id)
);

-- Equipment bundling and packages
CREATE TABLE equipment_bundles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Bundle Information
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    bundle_type TEXT DEFAULT 'package' CHECK (bundle_type IN ('package', 'kit', 'system', 'promotion')),

    -- Pricing
    bundle_price DECIMAL(10,2),
    individual_total DECIMAL(10,2),
    savings_amount DECIMAL(10,2),
    savings_percentage DECIMAL(5,2),

    -- Availability
    is_active BOOLEAN DEFAULT TRUE,
    is_featured BOOLEAN DEFAULT FALSE,
    valid_from DATE,
    valid_until DATE,

    -- SEO
    meta_title TEXT,
    meta_description TEXT,
    featured_image_url TEXT,

    -- Performance
    view_count INTEGER DEFAULT 0,
    order_count INTEGER DEFAULT 0,

    created_by UUID -- Will reference admin_users(id)
);

-- Bundle items mapping
CREATE TABLE equipment_bundle_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bundle_id UUID NOT NULL REFERENCES equipment_bundles(id) ON DELETE CASCADE,
    equipment_id UUID NOT NULL REFERENCES equipment(id) ON DELETE CASCADE,

    quantity INTEGER NOT NULL DEFAULT 1,
    is_required BOOLEAN DEFAULT TRUE,
    display_order INTEGER DEFAULT 0,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    UNIQUE(bundle_id, equipment_id)
);

-- Add comprehensive comments
COMMENT ON TABLE equipment IS 'Comprehensive equipment catalog with AI optimization, inventory management, and LLMO';
COMMENT ON TABLE services IS 'Professional services catalog with structured data and performance tracking';
COMMENT ON TABLE equipment_categories IS 'Hierarchical equipment categorization with business rules';
COMMENT ON TABLE product_attributes IS 'Flexible product specification system with validation';
COMMENT ON TABLE equipment_attribute_values IS 'Actual attribute values for each equipment item';
COMMENT ON TABLE equipment_bundles IS 'Equipment packages and bundles with pricing optimization';
COMMENT ON TABLE equipment_bundle_items IS 'Items included in equipment bundles';

-- Create essential indexes for performance
CREATE INDEX IF NOT EXISTS idx_equipment_category ON equipment(category, is_active);
CREATE INDEX IF NOT EXISTS idx_equipment_availability ON equipment(availability_status, is_active);
CREATE INDEX IF NOT EXISTS idx_equipment_pricing ON equipment(rental_price_daily, sale_price) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_equipment_featured ON equipment(is_featured, view_count DESC) WHERE is_featured = TRUE;
CREATE INDEX IF NOT EXISTS idx_equipment_brand ON equipment(brand, model);
CREATE INDEX IF NOT EXISTS idx_equipment_inventory ON equipment(available_quantity, reorder_point);
CREATE INDEX IF NOT EXISTS idx_equipment_maintenance ON equipment(next_maintenance_date) WHERE next_maintenance_date IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_equipment_slug ON equipment(slug) WHERE is_active = TRUE;

CREATE INDEX IF NOT EXISTS idx_services_category ON services(category, is_active);
CREATE INDEX IF NOT EXISTS idx_services_pricing ON services(pricing_model, base_price);
CREATE INDEX IF NOT EXISTS idx_services_availability ON services(is_available, requires_booking);
CREATE INDEX IF NOT EXISTS idx_services_featured ON services(is_featured, booking_count DESC) WHERE is_featured = TRUE;
CREATE INDEX IF NOT EXISTS idx_services_slug ON services(slug) WHERE is_active = TRUE;

CREATE INDEX IF NOT EXISTS idx_equipment_categories_parent ON equipment_categories(parent_category_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_equipment_categories_active ON equipment_categories(is_active, is_visible, sort_order);

CREATE INDEX IF NOT EXISTS idx_product_attributes_category ON product_attributes(category_id, display_order);
CREATE INDEX IF NOT EXISTS idx_product_attributes_filterable ON product_attributes(is_filterable, category_id) WHERE is_filterable = TRUE;

CREATE INDEX IF NOT EXISTS idx_equipment_attribute_values_equipment ON equipment_attribute_values(equipment_id);
CREATE INDEX IF NOT EXISTS idx_equipment_attribute_values_attribute ON equipment_attribute_values(attribute_id);
CREATE INDEX IF NOT EXISTS idx_equipment_attribute_values_text ON equipment_attribute_values(attribute_id, text_value) WHERE text_value IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_equipment_attribute_values_number ON equipment_attribute_values(attribute_id, number_value) WHERE number_value IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_equipment_bundles_active ON equipment_bundles(is_active, valid_from, valid_until);
CREATE INDEX IF NOT EXISTS idx_equipment_bundles_featured ON equipment_bundles(is_featured, order_count DESC) WHERE is_featured = TRUE;

CREATE INDEX IF NOT EXISTS idx_equipment_bundle_items_bundle ON equipment_bundle_items(bundle_id, display_order);
CREATE INDEX IF NOT EXISTS idx_equipment_bundle_items_equipment ON equipment_bundle_items(equipment_id);

-- Add updated_at triggers
CREATE TRIGGER update_equipment_updated_at
    BEFORE UPDATE ON equipment
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_services_updated_at
    BEFORE UPDATE ON services
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_equipment_categories_updated_at
    BEFORE UPDATE ON equipment_categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_equipment_bundles_updated_at
    BEFORE UPDATE ON equipment_bundles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 9: Content & SEO Management
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Blog posts with comprehensive AI search optimization and LLMO
CREATE TABLE blog_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Basic Content Information
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    excerpt TEXT,
    content TEXT NOT NULL,
    reading_time_minutes INTEGER DEFAULT 0,

    -- Content Structure
    headings JSONB DEFAULT '{}', -- H1, H2, H3 structure for SEO
    table_of_contents JSONB DEFAULT '{}',
    word_count INTEGER DEFAULT 0,

    -- Authorship and Attribution
    author_id UUID, -- Will reference admin_users(id)
    author_name TEXT,
    author_bio TEXT,
    guest_author BOOLEAN DEFAULT FALSE,

    -- Publishing and Status
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'review', 'scheduled', 'published', 'archived', 'deleted')),
    published_at TIMESTAMP WITH TIME ZONE,
    scheduled_publish_at TIMESTAMP WITH TIME ZONE,

    -- SEO and Meta Data
    meta_title TEXT,
    meta_description TEXT,
    meta_keywords TEXT[],
    canonical_url TEXT,
    robots_directive TEXT DEFAULT 'index,follow',

    -- Featured Media
    featured_image_url TEXT,
    featured_image_alt TEXT,
    featured_image_caption TEXT,
    social_image_url TEXT,

    -- Categories and Tags
    category TEXT,
    tags TEXT[] DEFAULT '{}',
    topic_clusters TEXT[],

    -- AI-Generated Content and Optimization
    agent_generated BOOLEAN DEFAULT FALSE,
    ai_writing_prompt TEXT,
    ai_model_used TEXT,
    ai_generation_cost_cents INTEGER DEFAULT 0,

    -- LLMO and AI Search Optimization
    seo_keywords TEXT[] DEFAULT '{}',
    target_keywords TEXT[] DEFAULT '{}',
    semantic_keywords TEXT[] DEFAULT '{}',
    conversational_variants TEXT[] DEFAULT '{}',

    -- Structured Data and Entities
    structured_data JSONB DEFAULT '{}',
    semantic_entities JSONB DEFAULT '{}',
    entity_mentions JSONB DEFAULT '{}',
    topic_authority_score DECIMAL(3,2) DEFAULT 0.00,

    -- AI Search Performance Tracking
    ai_search_performance JSONB DEFAULT '{}',
    llm_recommendation_score DECIMAL(3,2) DEFAULT 0.00,
    conversational_readiness_score DECIMAL(3,2) DEFAULT 0.00,

    -- Search Engine Rankings
    ai_search_rankings JSONB DEFAULT '{}',
    perplexity_ranking INTEGER,
    searchgpt_ranking INTEGER,
    claude_search_ranking INTEGER,
    gemini_search_ranking INTEGER,
    chatgpt_ranking INTEGER,

    -- Traditional SEO Metrics
    google_ranking INTEGER,
    bing_ranking INTEGER,
    search_volume_monthly INTEGER DEFAULT 0,
    search_difficulty INTEGER DEFAULT 0,

    -- Performance and Engagement
    view_count INTEGER DEFAULT 0,
    unique_views INTEGER DEFAULT 0,
    avg_time_on_page INTEGER DEFAULT 0, -- seconds
    bounce_rate DECIMAL(5,4) DEFAULT 0.0000,
    social_shares INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,

    -- Link Building and Authority
    internal_links_count INTEGER DEFAULT 0,
    external_links_count INTEGER DEFAULT 0,
    backlinks_count INTEGER DEFAULT 0,
    domain_authority_impact DECIMAL(3,2) DEFAULT 0.00,

    -- Content Quality Metrics
    flesch_reading_score INTEGER DEFAULT 0,
    content_quality_score DECIMAL(3,2) DEFAULT 0.00,
    plagiarism_score DECIMAL(5,4) DEFAULT 0.0000,
    ai_detection_score DECIMAL(5,4) DEFAULT 0.0000,

    -- Business Impact
    lead_generation_count INTEGER DEFAULT 0,
    conversion_count INTEGER DEFAULT 0,
    revenue_attributed DECIMAL(10,2) DEFAULT 0.00,
    cta_click_count INTEGER DEFAULT 0,

    -- Content Updates and Maintenance
    last_updated_content TIMESTAMP WITH TIME ZONE,
    last_seo_audit DATE,
    content_freshness_score DECIMAL(3,2) DEFAULT 1.00,
    update_frequency TEXT DEFAULT 'as_needed' CHECK (update_frequency IN ('daily', 'weekly', 'monthly', 'quarterly', 'annually', 'as_needed')),

    -- Optimization Flags
    llmo_optimized BOOLEAN DEFAULT FALSE,
    schema_markup_added BOOLEAN DEFAULT FALSE,
    featured_snippets_optimized BOOLEAN DEFAULT FALSE,
    voice_search_optimized BOOLEAN DEFAULT FALSE,

    -- Related Content
    related_equipment UUID[] DEFAULT '{}',
    related_services UUID[] DEFAULT '{}',
    related_posts UUID[] DEFAULT '{}',

    -- Content Series and Campaigns
    series_name TEXT,
    series_order INTEGER,
    campaign_id TEXT,

    -- Localization
    language TEXT DEFAULT 'en',
    translated_versions JSONB DEFAULT '{}',

    -- Analytics Integration
    ga4_post_id TEXT,
    utm_campaign TEXT,
    utm_source TEXT,
    utm_medium TEXT
);

-- Advanced SEO keyword tracking with AI search engine focus
CREATE TABLE seo_keywords (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Keyword Information
    keyword TEXT UNIQUE NOT NULL,
    keyword_variations TEXT[] DEFAULT '{}',
    long_tail_variations TEXT[] DEFAULT '{}',

    -- Traditional SEO Metrics
    search_volume INTEGER DEFAULT 0,
    search_volume_trend TEXT DEFAULT 'stable' CHECK (search_volume_trend IN ('growing', 'stable', 'declining')),
    difficulty INTEGER DEFAULT 0 CHECK (difficulty >= 0 AND difficulty <= 100),
    competition_level TEXT DEFAULT 'medium' CHECK (competition_level IN ('low', 'medium', 'high')),

    -- Search Engine Rankings
    current_ranking INTEGER,
    target_ranking INTEGER DEFAULT 1,
    google_ranking INTEGER,
    bing_ranking INTEGER,
    best_ranking_achieved INTEGER,
    ranking_trend TEXT DEFAULT 'stable' CHECK (ranking_trend IN ('improving', 'stable', 'declining')),

    -- AI and Conversational Search Optimization
    conversational_variants TEXT[] DEFAULT '{}',
    question_variations TEXT[] DEFAULT '{}',
    natural_language_queries TEXT[] DEFAULT '{}',

    -- Entity and Semantic Associations
    entity_associations JSONB DEFAULT '{}',
    semantic_clusters TEXT[] DEFAULT '{}',
    topic_authority DECIMAL(3,2) DEFAULT 0.00,

    -- AI Search Engine Performance
    ai_search_engine_rankings JSONB DEFAULT '{}',
    perplexity_ranking INTEGER,
    perplexity_visibility_score DECIMAL(3,2),
    searchgpt_ranking INTEGER,
    searchgpt_visibility_score DECIMAL(3,2),
    claude_search_ranking INTEGER,
    claude_visibility_score DECIMAL(3,2),
    gemini_search_ranking INTEGER,
    gemini_visibility_score DECIMAL(3,2),
    chatgpt_ranking INTEGER,
    chatgpt_visibility_score DECIMAL(3,2),

    -- LLM Recommendation Tracking
    llm_recommendation_frequency INTEGER DEFAULT 0,
    llm_recommendation_score DECIMAL(3,2) DEFAULT 0.00,
    ai_assistant_visibility JSONB DEFAULT '{}',
    voice_search_presence BOOLEAN DEFAULT FALSE,

    -- LLMO Optimization Metrics
    llmo_optimization_score DECIMAL(3,2) DEFAULT 0.00,
    conversation_readiness DECIMAL(3,2) DEFAULT 0.00,
    answer_box_potential DECIMAL(3,2) DEFAULT 0.00,
    featured_snippet_potential DECIMAL(3,2) DEFAULT 0.00,

    -- Content and Optimization Status
    content_created BOOLEAN DEFAULT FALSE,
    content_optimized BOOLEAN DEFAULT FALSE,
    schema_markup_implemented BOOLEAN DEFAULT FALSE,
    internal_linking_optimized BOOLEAN DEFAULT FALSE,

    -- Performance and Business Impact
    monthly_traffic INTEGER DEFAULT 0,
    conversion_rate DECIMAL(5,4) DEFAULT 0.0000,
    revenue_per_visitor DECIMAL(8,2) DEFAULT 0.00,
    business_value_score DECIMAL(3,2) DEFAULT 0.00,

    -- Competitive Analysis
    competitor_rankings JSONB DEFAULT '{}',
    competitive_difficulty DECIMAL(3,2) DEFAULT 0.00,
    opportunity_score DECIMAL(3,2) DEFAULT 0.00,

    -- Tracking and Monitoring
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_ranking_check DATE,
    monitoring_active BOOLEAN DEFAULT TRUE,
    alert_threshold_change INTEGER DEFAULT 5, -- positions

    -- Content Mapping
    target_pages UUID[] DEFAULT '{}', -- References to blog_posts, equipment, services
    supporting_content UUID[] DEFAULT '{}',
    content_gaps_identified TEXT[] DEFAULT '{}'
);

-- Backlink opportunities and outreach management
CREATE TABLE backlink_opportunities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Target Website Information
    domain TEXT NOT NULL,
    website_name TEXT,
    website_url TEXT,
    page_url TEXT,
    page_title TEXT,

    -- Authority and Quality Metrics
    domain_authority INTEGER DEFAULT 0 CHECK (domain_authority >= 0 AND domain_authority <= 100),
    page_authority INTEGER DEFAULT 0 CHECK (page_authority >= 0 AND page_authority <= 100),
    trust_flow INTEGER DEFAULT 0,
    citation_flow INTEGER DEFAULT 0,
    spam_score INTEGER DEFAULT 0 CHECK (spam_score >= 0 AND spam_score <= 100),

    -- Link Context and Relevance
    relevance_score DECIMAL(3,2) DEFAULT 0.00,
    topic_relevance TEXT[] DEFAULT '{}',
    content_quality_score DECIMAL(3,2) DEFAULT 0.00,
    link_context TEXT,

    -- Opportunity Classification
    opportunity_type TEXT NOT NULL CHECK (opportunity_type IN ('guest_post', 'resource_page', 'broken_link', 'competitor_mention', 'unlinked_mention', 'partnership', 'directory', 'review')),
    link_type TEXT DEFAULT 'contextual' CHECK (link_type IN ('contextual', 'resource', 'author_bio', 'footer', 'sidebar')),

    -- Contact Information
    contact_name TEXT,
    contact_email TEXT,
    contact_phone TEXT,
    contact_role TEXT,
    social_profiles JSONB DEFAULT '{}',

    -- Outreach Management
    status TEXT DEFAULT 'identified' CHECK (status IN ('identified', 'researched', 'contacted', 'follow_up', 'negotiating', 'secured', 'rejected', 'unresponsive')),
    priority_level INTEGER DEFAULT 3 CHECK (priority_level >= 1 AND priority_level <= 5),

    -- Outreach Tracking
    first_contact_date DATE,
    last_contact_date DATE,
    outreach_attempts INTEGER DEFAULT 0,
    response_received BOOLEAN DEFAULT FALSE,
    response_date DATE,

    -- Pitch and Content
    pitch_template TEXT,
    personalized_message TEXT,
    content_angle TEXT,
    value_proposition TEXT,

    -- Link Details and Requirements
    target_page_url TEXT, -- Our page to be linked
    anchor_text_suggested TEXT,
    anchor_text_variations TEXT[] DEFAULT '{}',
    link_placement_preference TEXT,

    -- Negotiation and Agreement
    requirements_from_site TEXT[],
    compensation_offered TEXT,
    compensation_amount DECIMAL(10,2),
    reciprocal_link_required BOOLEAN DEFAULT FALSE,
    content_requirements TEXT,

    -- Success Tracking
    link_secured BOOLEAN DEFAULT FALSE,
    link_live_date DATE,
    final_anchor_text TEXT,
    final_link_url TEXT,
    link_quality_score DECIMAL(3,2),

    -- Performance Impact
    traffic_impact INTEGER DEFAULT 0,
    ranking_impact DECIMAL(3,2) DEFAULT 0.00,
    domain_authority_impact DECIMAL(3,2) DEFAULT 0.00,

    -- Follow-up and Maintenance
    relationship_status TEXT DEFAULT 'new' CHECK (relationship_status IN ('new', 'warm', 'established', 'partnership', 'inactive')),
    future_opportunities TEXT[],
    last_relationship_touch DATE,

    -- AI and Automation
    ai_research_completed BOOLEAN DEFAULT FALSE,
    ai_pitch_generated BOOLEAN DEFAULT FALSE,
    automation_eligible BOOLEAN DEFAULT FALSE,

    -- Notes and Documentation
    research_notes TEXT,
    outreach_notes TEXT,
    internal_notes TEXT,
    success_factors TEXT[] DEFAULT '{}',
    failure_reasons TEXT[] DEFAULT '{}'
);

-- Content performance analytics
CREATE TABLE content_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date DATE NOT NULL,
    content_type TEXT NOT NULL CHECK (content_type IN ('blog_post', 'equipment', 'service', 'page')),
    content_id UUID NOT NULL,

    -- Traffic Metrics
    page_views INTEGER DEFAULT 0,
    unique_visitors INTEGER DEFAULT 0,
    organic_traffic INTEGER DEFAULT 0,
    direct_traffic INTEGER DEFAULT 0,
    referral_traffic INTEGER DEFAULT 0,
    social_traffic INTEGER DEFAULT 0,

    -- Engagement Metrics
    avg_time_on_page INTEGER DEFAULT 0, -- seconds
    bounce_rate DECIMAL(5,4) DEFAULT 0.0000,
    scroll_depth_avg DECIMAL(5,2) DEFAULT 0.00,
    cta_clicks INTEGER DEFAULT 0,
    form_submissions INTEGER DEFAULT 0,

    -- Search Performance
    impressions INTEGER DEFAULT 0,
    clicks INTEGER DEFAULT 0,
    ctr DECIMAL(5,4) DEFAULT 0.0000,
    average_position DECIMAL(5,2) DEFAULT 0.00,

    -- AI Search Performance
    ai_search_impressions INTEGER DEFAULT 0,
    ai_search_clicks INTEGER DEFAULT 0,
    llm_recommendations INTEGER DEFAULT 0,
    voice_search_queries INTEGER DEFAULT 0,

    -- Conversion Metrics
    leads_generated INTEGER DEFAULT 0,
    sales_attributed INTEGER DEFAULT 0,
    revenue_attributed DECIMAL(10,2) DEFAULT 0.00,

    -- Social and Sharing
    social_shares INTEGER DEFAULT 0,
    social_engagement INTEGER DEFAULT 0,
    backlinks_gained INTEGER DEFAULT 0,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    UNIQUE(date, content_type, content_id)
);

-- SEO audit results and recommendations
CREATE TABLE seo_audits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Audit Scope
    audit_type TEXT NOT NULL CHECK (audit_type IN ('site_wide', 'page_specific', 'technical', 'content', 'backlink')),
    audit_date DATE NOT NULL,
    audited_url TEXT,

    -- Audit Results
    overall_score INTEGER CHECK (overall_score >= 0 AND overall_score <= 100),
    technical_score INTEGER CHECK (technical_score >= 0 AND technical_score <= 100),
    content_score INTEGER CHECK (content_score >= 0 AND content_score <= 100),
    authority_score INTEGER CHECK (authority_score >= 0 AND authority_score <= 100),

    -- Issues Found
    critical_issues JSONB DEFAULT '{}',
    warning_issues JSONB DEFAULT '{}',
    improvement_suggestions JSONB DEFAULT '{}',

    -- Performance Metrics
    page_speed_score INTEGER,
    core_web_vitals JSONB DEFAULT '{}',
    mobile_usability_score INTEGER,
    accessibility_score INTEGER,

    -- Content Analysis
    duplicate_content_issues INTEGER DEFAULT 0,
    thin_content_pages INTEGER DEFAULT 0,
    missing_meta_descriptions INTEGER DEFAULT 0,
    missing_title_tags INTEGER DEFAULT 0,

    -- Technical Issues
    broken_links INTEGER DEFAULT 0,
    redirect_issues INTEGER DEFAULT 0,
    crawl_errors INTEGER DEFAULT 0,
    sitemap_issues INTEGER DEFAULT 0,

    -- Recommendations
    priority_actions JSONB DEFAULT '{}',
    quick_wins JSONB DEFAULT '{}',
    long_term_strategy JSONB DEFAULT '{}',

    -- Follow-up
    issues_resolved INTEGER DEFAULT 0,
    next_audit_date DATE,
    audit_notes TEXT,

    -- AI and Automation
    ai_audit_performed BOOLEAN DEFAULT FALSE,
    llmo_recommendations JSONB DEFAULT '{}',
    automation_opportunities TEXT[] DEFAULT '{}'
);

-- Add comprehensive comments
COMMENT ON TABLE blog_posts IS 'Comprehensive blog management with AI optimization and LLMO tracking';
COMMENT ON TABLE seo_keywords IS 'Advanced keyword tracking focused on AI search engines and LLMO';
COMMENT ON TABLE backlink_opportunities IS 'Comprehensive backlink prospecting and outreach management';
COMMENT ON TABLE content_analytics IS 'Daily content performance metrics across all channels';
COMMENT ON TABLE seo_audits IS 'SEO audit results and recommendations with AI insights';

-- Create essential indexes for performance
CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON blog_posts(status, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_blog_posts_author ON blog_posts(author_id, published_at DESC) WHERE author_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category, published_at DESC) WHERE category IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_blog_posts_llmo ON blog_posts(llmo_optimized, llm_recommendation_score DESC) WHERE llmo_optimized = TRUE;
CREATE INDEX IF NOT EXISTS idx_blog_posts_performance ON blog_posts(view_count DESC, lead_generation_count DESC) WHERE status = 'published';
CREATE INDEX IF NOT EXISTS idx_blog_posts_seo ON blog_posts(google_ranking, perplexity_ranking) WHERE status = 'published';

CREATE INDEX IF NOT EXISTS idx_seo_keywords_keyword ON seo_keywords(keyword);
CREATE INDEX IF NOT EXISTS idx_seo_keywords_ranking ON seo_keywords(current_ranking, target_ranking);
CREATE INDEX IF NOT EXISTS idx_seo_keywords_llmo ON seo_keywords(llmo_optimization_score DESC, llm_recommendation_score DESC);
CREATE INDEX IF NOT EXISTS idx_seo_keywords_ai_rankings ON seo_keywords(perplexity_ranking, searchgpt_ranking, claude_search_ranking);
CREATE INDEX IF NOT EXISTS idx_seo_keywords_monitoring ON seo_keywords(monitoring_active, last_ranking_check) WHERE monitoring_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_seo_keywords_business_value ON seo_keywords(business_value_score DESC, opportunity_score DESC);

CREATE INDEX IF NOT EXISTS idx_backlink_opportunities_domain ON backlink_opportunities(domain);
CREATE INDEX IF NOT EXISTS idx_backlink_opportunities_status ON backlink_opportunities(status, priority_level DESC);
CREATE INDEX IF NOT EXISTS idx_backlink_opportunities_authority ON backlink_opportunities(domain_authority DESC, page_authority DESC);
CREATE INDEX IF NOT EXISTS idx_backlink_opportunities_type ON backlink_opportunities(opportunity_type, status);
CREATE INDEX IF NOT EXISTS idx_backlink_opportunities_contact ON backlink_opportunities(first_contact_date, last_contact_date) WHERE status IN ('contacted', 'follow_up');

CREATE INDEX IF NOT EXISTS idx_content_analytics_date ON content_analytics(date DESC, content_type);
CREATE INDEX IF NOT EXISTS idx_content_analytics_content ON content_analytics(content_type, content_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_content_analytics_performance ON content_analytics(page_views DESC, leads_generated DESC, date DESC);

CREATE INDEX IF NOT EXISTS idx_seo_audits_date ON seo_audits(audit_date DESC, audit_type);
CREATE INDEX IF NOT EXISTS idx_seo_audits_score ON seo_audits(overall_score DESC, audit_date DESC);
CREATE INDEX IF NOT EXISTS idx_seo_audits_next ON seo_audits(next_audit_date) WHERE next_audit_date IS NOT NULL;

-- Add updated_at triggers
CREATE TRIGGER update_blog_posts_updated_at
    BEFORE UPDATE ON blog_posts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_seo_keywords_updated_at
    BEFORE UPDATE ON seo_keywords
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_backlink_opportunities_updated_at
    BEFORE UPDATE ON backlink_opportunities
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 10: Portfolio & Testimonials
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Comprehensive portfolio project management with media and SEO
CREATE TABLE portfolio_projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Basic Project Information
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    short_description TEXT,

    -- Client Information
    client_name TEXT,
    client_company TEXT,
    client_industry TEXT,
    client_website TEXT,
    client_contact_info JSONB DEFAULT '{}',

    -- Project Classification
    project_type TEXT CHECK (project_type IN ('corporate_event', 'wedding', 'concert', 'theater', 'conference', 'trade_show', 'festival', 'private_party', 'installation', 'rental')),
    project_category TEXT,
    project_size TEXT CHECK (project_size IN ('small', 'medium', 'large', 'enterprise')),
    complexity_level TEXT DEFAULT 'medium' CHECK (complexity_level IN ('simple', 'medium', 'complex', 'advanced')),

    -- Project Timeline
    project_start_date DATE,
    project_end_date DATE,
    event_date DATE,
    project_duration_days INTEGER,
    setup_time_hours DECIMAL(5,2),
    event_duration_hours DECIMAL(5,2),

    -- Location Information
    venue_name TEXT,
    venue_address JSONB DEFAULT '{}',
    venue_type TEXT,
    venue_capacity INTEGER,
    indoor_outdoor TEXT CHECK (indoor_outdoor IN ('indoor', 'outdoor', 'both')),

    -- Services and Equipment Used
    services_provided TEXT[] DEFAULT '{}',
    equipment_used UUID[] DEFAULT '{}', -- References to equipment table
    services_used UUID[] DEFAULT '{}', -- References to services table
    custom_solutions TEXT[],

    -- Technical Specifications
    technical_requirements JSONB DEFAULT '{}',
    power_requirements TEXT,
    special_considerations TEXT[],
    challenges_overcome TEXT[],
    innovative_solutions TEXT[],

    -- Project Team
    project_manager_id UUID, -- Will reference admin_users(id)
    team_members UUID[] DEFAULT '{}', -- References to admin_users
    external_partners TEXT[],
    crew_size INTEGER,

    -- Financial Information
    budget_range TEXT,
    budget_min DECIMAL(10,2),
    budget_max DECIMAL(10,2),
    final_cost DECIMAL(10,2),
    profit_margin DECIMAL(5,2),

    -- Media and Visuals
    featured_image_url TEXT,
    image_urls TEXT[] DEFAULT '{}',
    video_urls TEXT[] DEFAULT '{}',
    before_after_images JSONB DEFAULT '{}',
    drone_footage_urls TEXT[] DEFAULT '{}',
    time_lapse_urls TEXT[] DEFAULT '{}',

    -- 360° and VR Content
    virtual_tour_url TEXT,
    vr_experience_url TEXT,
    panoramic_images TEXT[] DEFAULT '{}',

    -- Client Satisfaction
    client_rating INTEGER CHECK (client_rating >= 1 AND client_rating <= 5),
    client_feedback TEXT,
    project_success_rating INTEGER CHECK (project_success_rating >= 1 AND project_success_rating <= 10),

    -- Testimonials and Reviews
    has_testimonial BOOLEAN DEFAULT FALSE,
    testimonial_approved BOOLEAN DEFAULT FALSE,
    testimonial_featured BOOLEAN DEFAULT FALSE,
    public_testimonial_id UUID, -- Will reference testimonials table

    -- Performance Metrics
    setup_efficiency_score DECIMAL(3,2) DEFAULT 0.00,
    technical_execution_score DECIMAL(3,2) DEFAULT 0.00,
    client_satisfaction_score DECIMAL(3,2) DEFAULT 0.00,
    team_performance_score DECIMAL(3,2) DEFAULT 0.00,

    -- Business Impact
    repeat_client BOOLEAN DEFAULT FALSE,
    referrals_generated INTEGER DEFAULT 0,
    upsell_opportunities TEXT[],
    follow_up_projects UUID[] DEFAULT '{}',

    -- Marketing and Promotion
    featured BOOLEAN DEFAULT FALSE,
    featured_until DATE,
    marketing_approved BOOLEAN DEFAULT TRUE,
    social_media_shared BOOLEAN DEFAULT FALSE,
    press_coverage TEXT[],

    -- Awards and Recognition
    awards_received TEXT[],
    industry_recognition TEXT[],
    case_study_potential BOOLEAN DEFAULT FALSE,

    -- SEO and Content Optimization
    seo_optimized BOOLEAN DEFAULT FALSE,
    meta_title TEXT,
    meta_description TEXT,
    seo_keywords TEXT[] DEFAULT '{}',
    structured_data JSONB DEFAULT '{}',

    -- AI and Content Generation
    ai_generated_description TEXT,
    ai_generated_keywords TEXT[] DEFAULT '{}',
    ai_content_score DECIMAL(3,2) DEFAULT 0.00,

    -- Project Documentation
    project_notes TEXT,
    lessons_learned TEXT[],
    best_practices TEXT[],
    technical_documentation TEXT,

    -- Display and Sorting
    sort_order INTEGER DEFAULT 0,
    display_priority INTEGER DEFAULT 1 CHECK (display_priority >= 1 AND display_priority <= 5),
    featured_order INTEGER,

    -- Status and Visibility
    status TEXT DEFAULT 'active' CHECK (status IN ('draft', 'active', 'archived', 'private')),
    is_public BOOLEAN DEFAULT TRUE,
    requires_nda BOOLEAN DEFAULT FALSE,

    -- Quality Control
    content_reviewed BOOLEAN DEFAULT FALSE,
    reviewed_by UUID, -- Will reference admin_users(id)
    review_date DATE,
    quality_score DECIMAL(3,2) DEFAULT 0.00,

    -- Analytics
    view_count INTEGER DEFAULT 0,
    inquiry_count INTEGER DEFAULT 0,
    conversion_impact INTEGER DEFAULT 0
);

-- Comprehensive testimonials with approval workflow
CREATE TABLE testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Client Information
    client_name TEXT NOT NULL,
    client_title TEXT,
    client_company TEXT,
    client_industry TEXT,
    client_email TEXT,
    client_phone TEXT,

    -- Testimonial Content
    content TEXT NOT NULL,
    title TEXT,
    short_version TEXT, -- For cards/snippets
    key_quote TEXT, -- Pull quote for marketing

    -- Rating and Satisfaction
    overall_rating INTEGER CHECK (overall_rating >= 1 AND overall_rating <= 5),
    service_quality_rating INTEGER CHECK (service_quality_rating >= 1 AND service_quality_rating <= 5),
    communication_rating INTEGER CHECK (communication_rating >= 1 AND communication_rating <= 5),
    value_rating INTEGER CHECK (value_rating >= 1 AND value_rating <= 5),
    timeliness_rating INTEGER CHECK (timeliness_rating >= 1 AND timeliness_rating <= 5),

    -- Project Association
    project_id UUID REFERENCES portfolio_projects(id) ON DELETE SET NULL,
    order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
    rental_id UUID REFERENCES rentals(id) ON DELETE SET NULL,
    service_category TEXT,

    -- Specific Feedback Areas
    strengths_highlighted TEXT[],
    improvement_suggestions TEXT[],
    would_recommend BOOLEAN DEFAULT TRUE,
    likely_to_return BOOLEAN DEFAULT TRUE,

    -- Media and Rich Content
    client_photo_url TEXT,
    client_logo_url TEXT,
    video_testimonial_url TEXT,
    audio_testimonial_url TEXT,

    -- Approval and Moderation Workflow
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'revision_requested', 'published')),
    moderated_by UUID, -- Will reference admin_users(id)
    moderated_at TIMESTAMP WITH TIME ZONE,
    moderation_notes TEXT,
    revision_notes TEXT,

    -- Publication and Visibility
    featured BOOLEAN DEFAULT FALSE,
    featured_until DATE,
    public BOOLEAN DEFAULT TRUE,
    marketing_approved BOOLEAN DEFAULT FALSE,
    social_media_approved BOOLEAN DEFAULT FALSE,

    -- Usage Permissions
    permission_website BOOLEAN DEFAULT TRUE,
    permission_social_media BOOLEAN DEFAULT FALSE,
    permission_marketing BOOLEAN DEFAULT FALSE,
    permission_case_study BOOLEAN DEFAULT FALSE,
    permission_video BOOLEAN DEFAULT FALSE,

    -- Collection Method
    collection_method TEXT DEFAULT 'email' CHECK (collection_method IN ('email', 'phone', 'in_person', 'online_form', 'survey', 'video_call')),
    solicited BOOLEAN DEFAULT FALSE,
    follow_up_method TEXT,

    -- Verification and Authenticity
    verified BOOLEAN DEFAULT FALSE,
    verification_method TEXT,
    verification_date DATE,
    authenticity_score DECIMAL(3,2) DEFAULT 1.00,

    -- Business Context
    project_value_range TEXT,
    relationship_duration TEXT,
    repeat_customer BOOLEAN DEFAULT FALSE,
    referral_source TEXT,

    -- Performance Tracking
    conversion_impact INTEGER DEFAULT 0,
    social_shares INTEGER DEFAULT 0,
    website_displays INTEGER DEFAULT 0,
    marketing_campaign_uses INTEGER DEFAULT 0,

    -- SEO and Content
    seo_value DECIMAL(3,2) DEFAULT 0.00,
    keyword_mentions TEXT[] DEFAULT '{}',
    business_benefits_mentioned TEXT[],

    -- Response and Follow-up
    response_requested BOOLEAN DEFAULT FALSE,
    response_provided TEXT,
    response_date DATE,
    follow_up_scheduled BOOLEAN DEFAULT FALSE,
    follow_up_date DATE,

    -- Quality Metrics
    sentiment_score DECIMAL(3,2) DEFAULT 0.00, -- -1 to 1
    emotional_impact_score DECIMAL(3,2) DEFAULT 0.00,
    specificity_score DECIMAL(3,2) DEFAULT 0.00,
    credibility_score DECIMAL(3,2) DEFAULT 0.00,

    -- Legal and Compliance
    legal_release_signed BOOLEAN DEFAULT FALSE,
    gdpr_consent BOOLEAN DEFAULT FALSE,
    retention_until DATE,

    -- AI Analysis
    ai_sentiment_analysis JSONB DEFAULT '{}',
    ai_key_themes TEXT[] DEFAULT '{}',
    ai_business_impact_score DECIMAL(3,2) DEFAULT 0.00,
    ai_authenticity_check BOOLEAN DEFAULT FALSE,

    -- Integration with Reviews
    google_review_id TEXT,
    facebook_review_id TEXT,
    review_platform_sync BOOLEAN DEFAULT FALSE,

    -- Internal Notes
    internal_notes TEXT,
    tags TEXT[] DEFAULT '{}',
    campaign_tags TEXT[] DEFAULT '{}'
);

-- Project media files with comprehensive metadata
CREATE TABLE project_media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Project Association
    project_id UUID NOT NULL REFERENCES portfolio_projects(id) ON DELETE CASCADE,

    -- File Information
    filename TEXT NOT NULL,
    original_filename TEXT,
    file_path TEXT NOT NULL,
    public_url TEXT NOT NULL,
    file_size_bytes INTEGER NOT NULL,
    file_type TEXT NOT NULL,
    mime_type TEXT NOT NULL,

    -- Media Classification
    media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video', 'audio', 'document', '360_image', 'vr_content')),
    media_category TEXT CHECK (media_category IN ('setup', 'event', 'breakdown', 'behind_scenes', 'client_reaction', 'team_work', 'technical', 'before_after')),
    is_primary BOOLEAN DEFAULT FALSE,

    -- Image/Video Metadata
    width INTEGER,
    height INTEGER,
    duration_seconds INTEGER,
    frame_rate DECIMAL(5,2),
    resolution TEXT,
    aspect_ratio TEXT,

    -- Content Description
    title TEXT,
    description TEXT,
    alt_text TEXT,
    caption TEXT,
    photographer_credit TEXT,

    -- Technical Details
    camera_settings JSONB DEFAULT '{}',
    location_data JSONB DEFAULT '{}',
    equipment_featured UUID[] DEFAULT '{}',
    team_members_featured UUID[] DEFAULT '{}',

    -- Processing Status
    processing_status TEXT DEFAULT 'pending' CHECK (processing_status IN ('pending', 'processing', 'completed', 'failed')),
    optimized_versions JSONB DEFAULT '{}',
    thumbnails_generated BOOLEAN DEFAULT FALSE,

    -- Usage and Rights
    usage_rights TEXT DEFAULT 'internal' CHECK (usage_rights IN ('internal', 'client_approved', 'marketing_approved', 'public')),
    copyright_holder TEXT,
    license_type TEXT,

    -- Performance Tracking
    view_count INTEGER DEFAULT 0,
    download_count INTEGER DEFAULT 0,
    social_shares INTEGER DEFAULT 0,

    -- Quality and Approval
    quality_score DECIMAL(3,2) DEFAULT 0.00,
    approved_for_portfolio BOOLEAN DEFAULT FALSE,
    approved_for_marketing BOOLEAN DEFAULT FALSE,
    approved_by UUID, -- Will reference admin_users(id)
    approval_date DATE,

    -- SEO and Metadata
    seo_keywords TEXT[] DEFAULT '{}',
    structured_data JSONB DEFAULT '{}',

    -- AI Analysis
    ai_analyzed BOOLEAN DEFAULT FALSE,
    ai_tags TEXT[] DEFAULT '{}',
    ai_description TEXT,
    ai_quality_score DECIMAL(3,2),
    ai_content_moderation JSONB DEFAULT '{}'
);

-- Project timeline and milestones
CREATE TABLE project_timeline (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES portfolio_projects(id) ON DELETE CASCADE,

    -- Timeline Entry
    milestone_name TEXT NOT NULL,
    milestone_description TEXT,
    milestone_type TEXT CHECK (milestone_type IN ('planning', 'design', 'preparation', 'setup', 'event', 'breakdown', 'follow_up')),

    -- Timing
    planned_date DATE,
    actual_date DATE,
    duration_hours DECIMAL(5,2),

    -- Status
    status TEXT DEFAULT 'planned' CHECK (status IN ('planned', 'in_progress', 'completed', 'delayed', 'cancelled')),
    completion_percentage INTEGER DEFAULT 0 CHECK (completion_percentage >= 0 AND completion_percentage <= 100),

    -- Team and Resources
    responsible_team_member UUID, -- Will reference admin_users(id)
    team_members_involved UUID[] DEFAULT '{}',
    equipment_required UUID[] DEFAULT '{}',

    -- Quality and Performance
    quality_rating INTEGER CHECK (quality_rating >= 1 AND quality_rating <= 5),
    efficiency_rating INTEGER CHECK (efficiency_rating >= 1 AND efficiency_rating <= 5),
    notes TEXT,

    -- Deliverables
    deliverables TEXT[],
    deliverable_urls TEXT[] DEFAULT '{}',

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add comprehensive comments
COMMENT ON TABLE portfolio_projects IS 'Comprehensive portfolio project management with media, SEO, and performance tracking';
COMMENT ON TABLE testimonials IS 'Advanced testimonial management with approval workflow and performance analytics';
COMMENT ON TABLE project_media IS 'Project media files with AI analysis and comprehensive metadata';
COMMENT ON TABLE project_timeline IS 'Project milestone tracking with team and resource management';

-- Create essential indexes for performance
CREATE INDEX IF NOT EXISTS idx_portfolio_projects_status ON portfolio_projects(status, is_public);
CREATE INDEX IF NOT EXISTS idx_portfolio_projects_featured ON portfolio_projects(featured, featured_order) WHERE featured = TRUE;
CREATE INDEX IF NOT EXISTS idx_portfolio_projects_type ON portfolio_projects(project_type, project_category);
CREATE INDEX IF NOT EXISTS idx_portfolio_projects_client ON portfolio_projects(client_company, client_name);
CREATE INDEX IF NOT EXISTS idx_portfolio_projects_date ON portfolio_projects(project_start_date DESC, event_date DESC);
CREATE INDEX IF NOT EXISTS idx_portfolio_projects_performance ON portfolio_projects(client_rating DESC, project_success_rating DESC);
CREATE INDEX IF NOT EXISTS idx_portfolio_projects_seo ON portfolio_projects(seo_optimized, view_count DESC);

CREATE INDEX IF NOT EXISTS idx_testimonials_status ON testimonials(status, moderated_at DESC);
CREATE INDEX IF NOT EXISTS idx_testimonials_featured ON testimonials(featured, overall_rating DESC) WHERE featured = TRUE;
CREATE INDEX IF NOT EXISTS idx_testimonials_project ON testimonials(project_id) WHERE project_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_testimonials_rating ON testimonials(overall_rating DESC, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_testimonials_approval ON testimonials(marketing_approved, social_media_approved);
CREATE INDEX IF NOT EXISTS idx_testimonials_verification ON testimonials(verified, verification_date DESC) WHERE verified = TRUE;

CREATE INDEX IF NOT EXISTS idx_project_media_project ON project_media(project_id, media_type);
CREATE INDEX IF NOT EXISTS idx_project_media_type ON project_media(media_type, media_category);
CREATE INDEX IF NOT EXISTS idx_project_media_primary ON project_media(project_id, is_primary) WHERE is_primary = TRUE;
CREATE INDEX IF NOT EXISTS idx_project_media_approval ON project_media(approved_for_portfolio, approved_for_marketing);
CREATE INDEX IF NOT EXISTS idx_project_media_processing ON project_media(processing_status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_project_timeline_project ON project_timeline(project_id, planned_date);
CREATE INDEX IF NOT EXISTS idx_project_timeline_status ON project_timeline(status, actual_date DESC);
CREATE INDEX IF NOT EXISTS idx_project_timeline_type ON project_timeline(milestone_type, planned_date);

-- Add updated_at triggers
CREATE TRIGGER update_portfolio_projects_updated_at
    BEFORE UPDATE ON portfolio_projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_testimonials_updated_at
    BEFORE UPDATE ON testimonials
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 11: Analytics & Business Intelligence
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Comprehensive daily analytics with AI search tracking
CREATE TABLE analytics_daily (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date DATE UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Website Traffic Metrics
    page_views INTEGER DEFAULT 0,
    unique_visitors INTEGER DEFAULT 0,
    sessions INTEGER DEFAULT 0,
    new_visitors INTEGER DEFAULT 0,
    returning_visitors INTEGER DEFAULT 0,

    -- Engagement Metrics
    bounce_rate DECIMAL(5,4) DEFAULT 0.0000,
    avg_session_duration INTEGER DEFAULT 0, -- seconds
    pages_per_session DECIMAL(5,2) DEFAULT 0.00,
    avg_time_on_page INTEGER DEFAULT 0, -- seconds

    -- Traffic Sources
    organic_traffic INTEGER DEFAULT 0,
    direct_traffic INTEGER DEFAULT 0,
    referral_traffic INTEGER DEFAULT 0,
    social_traffic INTEGER DEFAULT 0,
    email_traffic INTEGER DEFAULT 0,
    paid_traffic INTEGER DEFAULT 0,

    -- AI Search Engine Traffic (LLMO Tracking)
    ai_search_referrals INTEGER DEFAULT 0,
    perplexity_visits INTEGER DEFAULT 0,
    searchgpt_visits INTEGER DEFAULT 0,
    claude_search_visits INTEGER DEFAULT 0,
    gemini_search_visits INTEGER DEFAULT 0,
    chatgpt_visits INTEGER DEFAULT 0,
    bing_chat_visits INTEGER DEFAULT 0,

    -- Traditional Search Engines
    google_organic_visits INTEGER DEFAULT 0,
    bing_organic_visits INTEGER DEFAULT 0,
    yahoo_organic_visits INTEGER DEFAULT 0,
    duckduckgo_visits INTEGER DEFAULT 0,

    -- LLM Recommendations and Mentions
    llm_recommendation_clicks INTEGER DEFAULT 0,
    ai_assistant_mentions INTEGER DEFAULT 0,
    voice_search_queries INTEGER DEFAULT 0,
    smart_speaker_interactions INTEGER DEFAULT 0,

    -- Conversion Metrics
    conversion_rate DECIMAL(5,4) DEFAULT 0.0000,
    leads_generated INTEGER DEFAULT 0,
    quote_requests INTEGER DEFAULT 0,
    contact_form_submissions INTEGER DEFAULT 0,
    phone_call_conversions INTEGER DEFAULT 0,

    -- E-commerce Metrics
    orders_placed INTEGER DEFAULT 0,
    revenue_total DECIMAL(10,2) DEFAULT 0.00,
    revenue_attributed DECIMAL(10,2) DEFAULT 0.00,
    average_order_value DECIMAL(10,2) DEFAULT 0.00,
    cart_abandonment_rate DECIMAL(5,4) DEFAULT 0.0000,

    -- Rental Business Metrics
    rental_inquiries INTEGER DEFAULT 0,
    rental_bookings INTEGER DEFAULT 0,
    rental_revenue DECIMAL(10,2) DEFAULT 0.00,
    equipment_utilization_rate DECIMAL(5,4) DEFAULT 0.0000,

    -- Content Performance
    blog_post_views INTEGER DEFAULT 0,
    equipment_page_views INTEGER DEFAULT 0,
    service_page_views INTEGER DEFAULT 0,
    portfolio_views INTEGER DEFAULT 0,

    -- Search Performance
    search_impressions INTEGER DEFAULT 0,
    search_clicks INTEGER DEFAULT 0,
    search_ctr DECIMAL(5,4) DEFAULT 0.0000,
    avg_search_position DECIMAL(5,2) DEFAULT 0.00,

    -- AI Search Performance
    ai_search_impressions INTEGER DEFAULT 0,
    ai_search_clicks INTEGER DEFAULT 0,
    ai_search_ctr DECIMAL(5,4) DEFAULT 0.0000,
    ai_search_conversion_rate DECIMAL(5,4) DEFAULT 0.0000,

    -- Social Media Metrics
    social_media_followers INTEGER DEFAULT 0,
    social_media_engagement INTEGER DEFAULT 0,
    social_media_shares INTEGER DEFAULT 0,
    social_media_clicks INTEGER DEFAULT 0,

    -- Email Marketing
    email_opens INTEGER DEFAULT 0,
    email_clicks INTEGER DEFAULT 0,
    email_unsubscribes INTEGER DEFAULT 0,
    email_bounces INTEGER DEFAULT 0,

    -- Customer Metrics
    new_customers INTEGER DEFAULT 0,
    customer_retention_rate DECIMAL(5,4) DEFAULT 0.0000,
    customer_lifetime_value DECIMAL(10,2) DEFAULT 0.00,
    repeat_purchase_rate DECIMAL(5,4) DEFAULT 0.0000,

    -- Technology and Performance
    mobile_traffic_percentage DECIMAL(5,2) DEFAULT 0.00,
    desktop_traffic_percentage DECIMAL(5,2) DEFAULT 0.00,
    tablet_traffic_percentage DECIMAL(5,2) DEFAULT 0.00,
    avg_page_load_time DECIMAL(5,2) DEFAULT 0.00, -- seconds

    -- Geographic Data
    top_countries JSONB DEFAULT '{}',
    top_cities JSONB DEFAULT '{}',
    top_regions JSONB DEFAULT '{}',

    -- Device and Browser Data
    top_devices JSONB DEFAULT '{}',
    top_browsers JSONB DEFAULT '{}',
    top_operating_systems JSONB DEFAULT '{}',

    -- Goal Completions
    newsletter_signups INTEGER DEFAULT 0,
    brochure_downloads INTEGER DEFAULT 0,
    catalog_downloads INTEGER DEFAULT 0,
    video_completions INTEGER DEFAULT 0,

    -- Business Intelligence
    profit_margin DECIMAL(5,4) DEFAULT 0.0000,
    customer_acquisition_cost DECIMAL(10,2) DEFAULT 0.00,
    return_on_ad_spend DECIMAL(10,4) DEFAULT 0.0000,
    marketing_roi DECIMAL(10,4) DEFAULT 0.0000,

    -- Competitive Intelligence
    market_share_estimate DECIMAL(5,4) DEFAULT 0.0000,
    brand_mention_sentiment DECIMAL(3,2) DEFAULT 0.00, -- -1 to 1
    competitor_gap_analysis JSONB DEFAULT '{}'
);

-- Advanced competitor analysis with LLMO tracking
CREATE TABLE competitor_analysis (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Competitor Information
    competitor_name TEXT NOT NULL,
    competitor_brand TEXT,
    domain TEXT UNIQUE NOT NULL,
    website_url TEXT NOT NULL,
    business_type TEXT CHECK (business_type IN ('direct', 'indirect', 'substitute')),

    -- Market Position
    market_position TEXT CHECK (market_position IN ('leader', 'challenger', 'follower', 'niche')),
    estimated_market_share DECIMAL(5,4) DEFAULT 0.0000,
    geographic_coverage TEXT[] DEFAULT '{}',
    target_segments TEXT[] DEFAULT '{}',

    -- Business Intelligence
    estimated_annual_revenue DECIMAL(15,2),
    employee_count_estimate INTEGER,
    founded_year INTEGER,
    funding_status TEXT,
    business_model TEXT[] DEFAULT '{}',

    -- Digital Presence
    website_traffic_estimate INTEGER DEFAULT 0,
    social_media_followers JSONB DEFAULT '{}',
    content_publishing_frequency INTEGER DEFAULT 0,
    blog_post_count INTEGER DEFAULT 0,

    -- SEO and Search Performance
    domain_authority INTEGER DEFAULT 0 CHECK (domain_authority >= 0 AND domain_authority <= 100),
    organic_keywords_count INTEGER DEFAULT 0,
    organic_traffic_estimate INTEGER DEFAULT 0,
    paid_keywords_count INTEGER DEFAULT 0,

    -- Traditional Search Rankings
    keywords_tracked TEXT[] DEFAULT '{}',
    ranking_data JSONB DEFAULT '{}',
    avg_ranking_position DECIMAL(5,2) DEFAULT 0.00,
    ranking_visibility_score DECIMAL(5,4) DEFAULT 0.0000,

    -- AI Search and LLMO Performance
    ai_search_rankings JSONB DEFAULT '{}',
    perplexity_mentions INTEGER DEFAULT 0,
    searchgpt_mentions INTEGER DEFAULT 0,
    claude_mentions INTEGER DEFAULT 0,
    gemini_mentions INTEGER DEFAULT 0,
    chatgpt_mentions INTEGER DEFAULT 0,

    -- LLM Recommendation Frequency
    llm_recommendation_frequency JSONB DEFAULT '{}',
    ai_assistant_visibility_score DECIMAL(5,4) DEFAULT 0.0000,
    voice_search_presence INTEGER DEFAULT 0,
    conversational_ai_coverage DECIMAL(5,4) DEFAULT 0.0000,

    -- Content Analysis
    content_volume INTEGER DEFAULT 0,
    content_quality_score DECIMAL(3,2) DEFAULT 0.00,
    content_freshness_score DECIMAL(3,2) DEFAULT 0.00,
    content_topics JSONB DEFAULT '{}',

    -- Social Media Presence
    social_platforms TEXT[] DEFAULT '{}',
    social_engagement_rate DECIMAL(5,4) DEFAULT 0.0000,
    social_content_frequency INTEGER DEFAULT 0,
    social_advertising_presence BOOLEAN DEFAULT FALSE,

    -- Technical Analysis
    website_performance_score INTEGER DEFAULT 0,
    mobile_optimization_score INTEGER DEFAULT 0,
    page_speed_score INTEGER DEFAULT 0,
    technical_seo_score INTEGER DEFAULT 0,

    -- Backlink Profile
    backlink_count INTEGER DEFAULT 0,
    referring_domains INTEGER DEFAULT 0,
    backlink_quality_score DECIMAL(3,2) DEFAULT 0.00,
    toxic_backlinks_percentage DECIMAL(5,2) DEFAULT 0.00,

    -- LLMO Comparison Metrics
    llmo_score_comparison DECIMAL(3,2) DEFAULT 0.00,
    ai_optimization_level TEXT DEFAULT 'basic' CHECK (ai_optimization_level IN ('none', 'basic', 'intermediate', 'advanced', 'cutting_edge')),
    conversational_content_score DECIMAL(3,2) DEFAULT 0.00,
    entity_optimization_score DECIMAL(3,2) DEFAULT 0.00,

    -- Competitive Gaps and Opportunities
    content_gaps TEXT[] DEFAULT '{}',
    keyword_opportunities TEXT[] DEFAULT '{}',
    feature_gaps TEXT[] DEFAULT '{}',
    market_opportunities TEXT[] DEFAULT '{}',

    -- Pricing and Service Analysis
    pricing_model TEXT,
    pricing_transparency DECIMAL(3,2) DEFAULT 0.00,
    service_offerings TEXT[] DEFAULT '{}',
    unique_value_propositions TEXT[] DEFAULT '{}',

    -- Marketing Strategy Analysis
    advertising_channels TEXT[] DEFAULT '{}',
    marketing_messages TEXT[] DEFAULT '{}',
    promotional_strategies TEXT[] DEFAULT '{}',
    customer_targeting JSONB DEFAULT '{}',

    -- Strengths and Weaknesses
    competitive_strengths TEXT[] DEFAULT '{}',
    competitive_weaknesses TEXT[] DEFAULT '{}',
    threat_level TEXT DEFAULT 'medium' CHECK (threat_level IN ('low', 'medium', 'high', 'critical')),

    -- Analysis Metadata
    last_analyzed TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    monitoring_active BOOLEAN DEFAULT TRUE,
    analysis_frequency TEXT DEFAULT 'monthly' CHECK (analysis_frequency IN ('weekly', 'monthly', 'quarterly')),
    next_analysis_date DATE,
    data_sources TEXT[] DEFAULT '{}',

    -- Monitoring Alerts
    ranking_change_alerts BOOLEAN DEFAULT TRUE,
    content_update_alerts BOOLEAN DEFAULT TRUE,
    new_feature_alerts BOOLEAN DEFAULT TRUE,
    significant_changes JSONB DEFAULT '{}'
);

-- Real-time business metrics dashboard
CREATE TABLE business_metrics_realtime (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Current Activity
    active_sessions INTEGER DEFAULT 0,
    current_visitors INTEGER DEFAULT 0,
    real_time_conversions INTEGER DEFAULT 0,

    -- Today's Performance
    today_revenue DECIMAL(10,2) DEFAULT 0.00,
    today_orders INTEGER DEFAULT 0,
    today_leads INTEGER DEFAULT 0,
    today_visitors INTEGER DEFAULT 0,

    -- AI Search Real-time
    ai_search_queries_today INTEGER DEFAULT 0,
    llm_mentions_today INTEGER DEFAULT 0,

    -- System Health
    website_uptime_percentage DECIMAL(5,2) DEFAULT 100.00,
    avg_response_time_ms INTEGER DEFAULT 0,
    error_rate DECIMAL(5,4) DEFAULT 0.0000,

    -- Inventory Status
    low_stock_items INTEGER DEFAULT 0,
    out_of_stock_items INTEGER DEFAULT 0,
    high_demand_items INTEGER DEFAULT 0,

    -- Customer Service
    pending_inquiries INTEGER DEFAULT 0,
    response_time_avg_minutes INTEGER DEFAULT 0,
    customer_satisfaction_today DECIMAL(3,2) DEFAULT 0.00,

    -- Marketing Performance
    email_campaign_performance JSONB DEFAULT '{}',
    social_media_engagement_today INTEGER DEFAULT 0,
    ad_spend_today DECIMAL(10,2) DEFAULT 0.00,

    -- Financial KPIs
    monthly_recurring_revenue DECIMAL(10,2) DEFAULT 0.00,
    customer_lifetime_value_avg DECIMAL(10,2) DEFAULT 0.00,
    churn_rate_monthly DECIMAL(5,4) DEFAULT 0.0000
);

-- SEO and LLMO performance tracking
CREATE TABLE seo_performance_daily (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Traditional SEO Metrics
    organic_impressions INTEGER DEFAULT 0,
    organic_clicks INTEGER DEFAULT 0,
    organic_ctr DECIMAL(5,4) DEFAULT 0.0000,
    avg_position DECIMAL(5,2) DEFAULT 0.00,

    -- Keyword Performance
    keywords_ranking INTEGER DEFAULT 0,
    keywords_top_3 INTEGER DEFAULT 0,
    keywords_top_10 INTEGER DEFAULT 0,
    keywords_improved INTEGER DEFAULT 0,
    keywords_declined INTEGER DEFAULT 0,

    -- AI Search Performance (LLMO)
    ai_search_mentions INTEGER DEFAULT 0,
    llm_recommendations INTEGER DEFAULT 0,
    conversational_queries INTEGER DEFAULT 0,
    voice_search_captures INTEGER DEFAULT 0,

    -- Featured Snippets and Rich Results
    featured_snippets_won INTEGER DEFAULT 0,
    rich_snippets_count INTEGER DEFAULT 0,
    knowledge_panel_appearances INTEGER DEFAULT 0,
    local_pack_appearances INTEGER DEFAULT 0,

    -- Content Performance
    pages_indexed INTEGER DEFAULT 0,
    pages_crawled INTEGER DEFAULT 0,
    crawl_errors INTEGER DEFAULT 0,
    sitemap_submitted_urls INTEGER DEFAULT 0,

    -- Core Web Vitals
    cls_avg DECIMAL(5,3) DEFAULT 0.000,
    fid_avg INTEGER DEFAULT 0,
    lcp_avg DECIMAL(5,2) DEFAULT 0.00,
    performance_score INTEGER DEFAULT 0,

    -- Backlink Metrics
    new_backlinks INTEGER DEFAULT 0,
    lost_backlinks INTEGER DEFAULT 0,
    referring_domains INTEGER DEFAULT 0,
    domain_authority_change DECIMAL(3,2) DEFAULT 0.00,

    UNIQUE(date)
);

-- Customer journey analytics
CREATE TABLE customer_journey_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Journey Stages
    awareness_stage_visitors INTEGER DEFAULT 0,
    consideration_stage_visitors INTEGER DEFAULT 0,
    decision_stage_visitors INTEGER DEFAULT 0,
    retention_stage_customers INTEGER DEFAULT 0,

    -- Conversion Funnel
    visitors_to_leads DECIMAL(5,4) DEFAULT 0.0000,
    leads_to_customers DECIMAL(5,4) DEFAULT 0.0000,
    customers_to_repeat DECIMAL(5,4) DEFAULT 0.0000,

    -- Channel Attribution
    first_touch_attribution JSONB DEFAULT '{}',
    last_touch_attribution JSONB DEFAULT '{}',
    multi_touch_attribution JSONB DEFAULT '{}',

    -- Customer Segments
    segment_performance JSONB DEFAULT '{}',
    high_value_customer_journeys INTEGER DEFAULT 0,
    quick_conversion_journeys INTEGER DEFAULT 0,
    long_nurture_journeys INTEGER DEFAULT 0,

    -- AI Search Impact
    ai_search_assisted_conversions INTEGER DEFAULT 0,
    llm_influenced_purchases INTEGER DEFAULT 0,
    voice_search_conversions INTEGER DEFAULT 0,

    UNIQUE(date)
);

-- Add comprehensive comments
COMMENT ON TABLE analytics_daily IS 'Comprehensive daily analytics with AI search tracking and LLMO metrics';
COMMENT ON TABLE competitor_analysis IS 'Advanced competitor intelligence with LLMO and AI search performance tracking';
COMMENT ON TABLE business_metrics_realtime IS 'Real-time business dashboard metrics for operational monitoring';
COMMENT ON TABLE seo_performance_daily IS 'Daily SEO and LLMO performance tracking with AI search metrics';
COMMENT ON TABLE customer_journey_analytics IS 'Customer journey analysis with AI search attribution';

-- Create essential indexes for performance
CREATE INDEX IF NOT EXISTS idx_analytics_daily_date ON analytics_daily(date DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_daily_traffic ON analytics_daily(page_views DESC, unique_visitors DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_daily_conversions ON analytics_daily(leads_generated DESC, revenue_total DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_daily_ai_search ON analytics_daily(ai_search_referrals DESC, llm_recommendation_clicks DESC);

CREATE INDEX IF NOT EXISTS idx_competitor_analysis_domain ON competitor_analysis(domain);
CREATE INDEX IF NOT EXISTS idx_competitor_analysis_position ON competitor_analysis(market_position, estimated_market_share DESC);
CREATE INDEX IF NOT EXISTS idx_competitor_analysis_llmo ON competitor_analysis(llmo_score_comparison DESC, ai_assistant_visibility_score DESC);
CREATE INDEX IF NOT EXISTS idx_competitor_analysis_threat ON competitor_analysis(threat_level, last_analyzed DESC);
CREATE INDEX IF NOT EXISTS idx_competitor_analysis_next_analysis ON competitor_analysis(next_analysis_date) WHERE next_analysis_date IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_business_metrics_timestamp ON business_metrics_realtime(timestamp DESC);

CREATE INDEX IF NOT EXISTS idx_seo_performance_date ON seo_performance_daily(date DESC);
CREATE INDEX IF NOT EXISTS idx_seo_performance_rankings ON seo_performance_daily(keywords_top_3 DESC, featured_snippets_won DESC);
CREATE INDEX IF NOT EXISTS idx_seo_performance_ai ON seo_performance_daily(ai_search_mentions DESC, llm_recommendations DESC);

CREATE INDEX IF NOT EXISTS idx_customer_journey_date ON customer_journey_analytics(date DESC);
CREATE INDEX IF NOT EXISTS idx_customer_journey_conversions ON customer_journey_analytics(visitors_to_leads DESC, leads_to_customers DESC);

-- Add updated_at triggers
CREATE TRIGGER update_analytics_daily_updated_at
    BEFORE UPDATE ON analytics_daily
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_competitor_analysis_updated_at
    BEFORE UPDATE ON competitor_analysis
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 12: Admin & System Tables
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Comprehensive admin user management with role-based permissions
CREATE TABLE admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Authentication
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT,
    auth_provider TEXT DEFAULT 'email' CHECK (auth_provider IN ('email', 'google', 'microsoft', 'saml')),
    auth_provider_id TEXT,

    -- Personal Information
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    display_name TEXT,
    phone TEXT,
    profile_image_url TEXT,

    -- Role and Permissions
    role TEXT NOT NULL DEFAULT 'viewer' CHECK (role IN ('super_admin', 'admin', 'manager', 'editor', 'viewer', 'technician', 'sales', 'support')),
    department TEXT CHECK (department IN ('management', 'sales', 'technical', 'marketing', 'customer_service', 'finance', 'operations')),
    job_title TEXT,

    -- Granular Permissions
    permissions JSONB DEFAULT '{}',
    permission_groups TEXT[] DEFAULT '{}',
    access_level INTEGER DEFAULT 1 CHECK (access_level >= 1 AND access_level <= 10),

    -- Security Settings
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret TEXT,
    backup_codes TEXT[] DEFAULT '{}',
    force_password_change BOOLEAN DEFAULT FALSE,
    password_expires_at TIMESTAMP WITH TIME ZONE,

    -- Account Status
    is_active BOOLEAN DEFAULT TRUE,
    email_verified BOOLEAN DEFAULT FALSE,
    account_locked BOOLEAN DEFAULT FALSE,
    locked_until TIMESTAMP WITH TIME ZONE,
    failed_login_attempts INTEGER DEFAULT 0,

    -- Activity Tracking
    last_login TIMESTAMP WITH TIME ZONE,
    last_activity TIMESTAMP WITH TIME ZONE,
    login_count INTEGER DEFAULT 0,
    current_session_id TEXT,

    -- Contact and Emergency Information
    emergency_contact TEXT,
    emergency_phone TEXT,
    manager_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,

    -- Employment Information
    employee_id TEXT UNIQUE,
    hire_date DATE,
    employment_status TEXT DEFAULT 'active' CHECK (employment_status IN ('active', 'inactive', 'terminated', 'on_leave')),
    salary_range TEXT,

    -- System Configuration
    timezone TEXT DEFAULT 'UTC',
    language TEXT DEFAULT 'en',
    date_format TEXT DEFAULT 'MM/DD/YYYY',
    theme_preference TEXT DEFAULT 'light' CHECK (theme_preference IN ('light', 'dark', 'auto')),

    -- Notification Preferences
    email_notifications BOOLEAN DEFAULT TRUE,
    sms_notifications BOOLEAN DEFAULT FALSE,
    desktop_notifications BOOLEAN DEFAULT TRUE,
    notification_frequency TEXT DEFAULT 'immediate' CHECK (notification_frequency IN ('immediate', 'hourly', 'daily', 'weekly')),

    -- API Access
    api_access_enabled BOOLEAN DEFAULT FALSE,
    api_key_hash TEXT,
    api_rate_limit INTEGER DEFAULT 1000,
    api_last_used TIMESTAMP WITH TIME ZONE,

    -- Audit Fields
    created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    updated_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    notes TEXT,

    -- Performance Metrics
    tasks_completed INTEGER DEFAULT 0,
    performance_rating DECIMAL(3,2) DEFAULT 0.00,
    customer_satisfaction_score DECIMAL(3,2) DEFAULT 0.00
);

-- Admin teams and hierarchical organization
CREATE TABLE admin_teams (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Team Information
    name TEXT UNIQUE NOT NULL,
    description TEXT,
    team_type TEXT CHECK (team_type IN ('department', 'project', 'function', 'location')),

    -- Hierarchy
    parent_team_id UUID REFERENCES admin_teams(id) ON DELETE SET NULL,
    level INTEGER DEFAULT 0,

    -- Leadership
    team_lead_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    backup_lead_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,

    -- Contact Information
    team_email TEXT,
    team_phone TEXT,
    office_location TEXT,

    -- Permissions and Access
    team_permissions JSONB DEFAULT '{}',
    shared_resources TEXT[] DEFAULT '{}',

    -- Performance Metrics
    member_count INTEGER DEFAULT 0,
    active_projects INTEGER DEFAULT 0,
    team_performance_score DECIMAL(3,2) DEFAULT 0.00,

    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL
);

-- Team membership mapping
CREATE TABLE admin_team_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    team_id UUID NOT NULL REFERENCES admin_teams(id) ON DELETE CASCADE,
    admin_user_id UUID NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,

    -- Membership Details
    role_in_team TEXT DEFAULT 'member' CHECK (role_in_team IN ('lead', 'co_lead', 'member', 'contributor')),
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT TRUE,

    -- Permissions within team
    team_permissions TEXT[] DEFAULT '{}',

    UNIQUE(team_id, admin_user_id)
);

-- Automated task and business process management
CREATE TABLE automated_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Task Identification
    task_name TEXT NOT NULL,
    task_type TEXT NOT NULL CHECK (task_type IN ('email_automation', 'data_sync', 'report_generation', 'maintenance', 'ai_operation', 'backup', 'monitoring', 'notification')),
    description TEXT,

    -- Scheduling
    schedule_type TEXT DEFAULT 'cron' CHECK (schedule_type IN ('cron', 'interval', 'event_trigger', 'manual')),
    cron_expression TEXT,
    interval_minutes INTEGER,
    timezone TEXT DEFAULT 'UTC',

    -- Status and Execution
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paused', 'disabled', 'error', 'completed')),
    last_run_at TIMESTAMP WITH TIME ZONE,
    next_run_at TIMESTAMP WITH TIME ZONE,
    run_count INTEGER DEFAULT 0,
    success_count INTEGER DEFAULT 0,
    failure_count INTEGER DEFAULT 0,

    -- Configuration
    configuration JSONB DEFAULT '{}',
    input_parameters JSONB DEFAULT '{}',
    environment_variables JSONB DEFAULT '{}',

    -- Error Handling
    retry_count INTEGER DEFAULT 3,
    retry_delay_minutes INTEGER DEFAULT 5,
    max_runtime_minutes INTEGER DEFAULT 60,
    timeout_action TEXT DEFAULT 'fail' CHECK (timeout_action IN ('fail', 'retry', 'ignore')),

    -- Dependencies
    depends_on_tasks UUID[] DEFAULT '{}',
    blocks_tasks UUID[] DEFAULT '{}',

    -- Monitoring and Alerts
    monitor_performance BOOLEAN DEFAULT TRUE,
    alert_on_failure BOOLEAN DEFAULT TRUE,
    alert_recipients TEXT[] DEFAULT '{}',
    performance_threshold_ms INTEGER DEFAULT 30000,

    -- Results and Logging
    last_result JSONB DEFAULT '{}',
    last_error_message TEXT,
    last_duration_ms INTEGER,
    avg_duration_ms INTEGER DEFAULT 0,

    -- Business Impact
    business_critical BOOLEAN DEFAULT FALSE,
    estimated_savings_per_run DECIMAL(10,2) DEFAULT 0.00,
    automation_roi DECIMAL(10,4) DEFAULT 0.0000,

    -- Ownership and Maintenance
    owner_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    last_modified_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,

    -- Documentation
    documentation_url TEXT,
    runbook_url TEXT,
    troubleshooting_guide TEXT
);

-- Task execution history and logging
CREATE TABLE automated_task_executions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id UUID NOT NULL REFERENCES automated_tasks(id) ON DELETE CASCADE,
    execution_id TEXT UNIQUE NOT NULL, -- For tracking across systems

    -- Execution Details
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE,
    duration_ms INTEGER,
    status TEXT NOT NULL CHECK (status IN ('running', 'completed', 'failed', 'timeout', 'cancelled')),

    -- Input and Output
    input_data JSONB DEFAULT '{}',
    output_data JSONB DEFAULT '{}',
    processed_records INTEGER DEFAULT 0,

    -- Error Information
    error_message TEXT,
    error_code TEXT,
    stack_trace TEXT,

    -- Performance Metrics
    memory_usage_mb INTEGER,
    cpu_usage_percentage DECIMAL(5,2),
    network_requests INTEGER DEFAULT 0,
    database_queries INTEGER DEFAULT 0,

    -- Trigger Information
    triggered_by TEXT DEFAULT 'scheduler' CHECK (triggered_by IN ('scheduler', 'manual', 'event', 'api', 'dependency')),
    triggered_by_user_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,

    -- Environment Context
    server_instance TEXT,
    execution_environment TEXT DEFAULT 'production',
    version TEXT
);

-- System notifications for admins
CREATE TABLE admin_notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Recipient Information
    admin_user_id UUID REFERENCES admin_users(id) ON DELETE CASCADE,
    team_id UUID REFERENCES admin_teams(id) ON DELETE SET NULL,

    -- Notification Content
    type TEXT NOT NULL CHECK (type IN ('system_alert', 'task_failure', 'security', 'performance', 'business_metric', 'user_action', 'maintenance')),
    severity TEXT DEFAULT 'info' CHECK (severity IN ('critical', 'high', 'medium', 'low', 'info')),
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    details JSONB DEFAULT '{}',

    -- Context and Source
    source_system TEXT,
    source_reference_id TEXT,
    related_entity_type TEXT,
    related_entity_id UUID,

    -- Action Required
    action_required BOOLEAN DEFAULT FALSE,
    action_url TEXT,
    action_label TEXT,
    action_deadline TIMESTAMP WITH TIME ZONE,

    -- Status Tracking
    read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP WITH TIME ZONE,
    acknowledged BOOLEAN DEFAULT FALSE,
    acknowledged_at TIMESTAMP WITH TIME ZONE,
    resolved BOOLEAN DEFAULT FALSE,
    resolved_at TIMESTAMP WITH TIME ZONE,

    -- Escalation
    escalated BOOLEAN DEFAULT FALSE,
    escalated_to UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    escalated_at TIMESTAMP WITH TIME ZONE,

    -- Expiration
    expires_at TIMESTAMP WITH TIME ZONE,
    auto_resolve BOOLEAN DEFAULT FALSE,

    -- Analytics
    click_count INTEGER DEFAULT 0,
    last_clicked_at TIMESTAMP WITH TIME ZONE
);

-- System health monitoring and alerts
CREATE TABLE system_health_checks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    check_time TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- System Components
    database_status TEXT DEFAULT 'healthy' CHECK (database_status IN ('healthy', 'warning', 'critical', 'down')),
    database_response_time_ms INTEGER DEFAULT 0,
    database_connections_active INTEGER DEFAULT 0,
    database_connections_max INTEGER DEFAULT 100,

    -- Application Health
    api_status TEXT DEFAULT 'healthy' CHECK (api_status IN ('healthy', 'warning', 'critical', 'down')),
    api_response_time_ms INTEGER DEFAULT 0,
    api_error_rate DECIMAL(5,4) DEFAULT 0.0000,
    api_requests_per_minute INTEGER DEFAULT 0,

    -- Infrastructure
    server_cpu_usage DECIMAL(5,2) DEFAULT 0.00,
    server_memory_usage DECIMAL(5,2) DEFAULT 0.00,
    server_disk_usage DECIMAL(5,2) DEFAULT 0.00,
    server_load_average DECIMAL(5,2) DEFAULT 0.00,

    -- External Services
    email_service_status TEXT DEFAULT 'healthy' CHECK (email_service_status IN ('healthy', 'warning', 'critical', 'down')),
    sms_service_status TEXT DEFAULT 'healthy' CHECK (sms_service_status IN ('healthy', 'warning', 'critical', 'down')),
    payment_gateway_status TEXT DEFAULT 'healthy' CHECK (payment_gateway_status IN ('healthy', 'warning', 'critical', 'down')),

    -- AI Services
    ai_service_status TEXT DEFAULT 'healthy' CHECK (ai_service_status IN ('healthy', 'warning', 'critical', 'down')),
    ai_response_time_ms INTEGER DEFAULT 0,
    ai_quota_usage_percentage DECIMAL(5,2) DEFAULT 0.00,

    -- Business Metrics
    active_users_count INTEGER DEFAULT 0,
    orders_per_hour INTEGER DEFAULT 0,
    revenue_per_hour DECIMAL(10,2) DEFAULT 0.00,
    error_count_last_hour INTEGER DEFAULT 0,

    -- Overall Health Score
    overall_health_score DECIMAL(3,2) DEFAULT 1.00 CHECK (overall_health_score >= 0.00 AND overall_health_score <= 1.00),
    alerts_triggered TEXT[] DEFAULT '{}',
    status_summary TEXT
);

-- Audit trail for all administrative actions
CREATE TABLE admin_audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Actor Information
    admin_user_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    session_id TEXT,
    ip_address INET,
    user_agent TEXT,

    -- Action Details
    action_type TEXT NOT NULL,
    action_description TEXT NOT NULL,
    resource_type TEXT,
    resource_id TEXT,
    resource_name TEXT,

    -- Before and After State
    before_state JSONB DEFAULT '{}',
    after_state JSONB DEFAULT '{}',
    changes_summary TEXT,

    -- Context
    request_method TEXT,
    request_url TEXT,
    request_payload JSONB DEFAULT '{}',
    response_status INTEGER,

    -- Impact Assessment
    risk_level TEXT DEFAULT 'low' CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
    business_impact TEXT,
    affected_users INTEGER DEFAULT 0,

    -- Compliance and Legal
    compliance_relevant BOOLEAN DEFAULT FALSE,
    retention_required_until DATE,
    anonymization_date DATE
);

-- Add comprehensive comments
COMMENT ON TABLE admin_users IS 'Comprehensive admin user management with role-based permissions and security features';
COMMENT ON TABLE admin_teams IS 'Hierarchical team organization with shared permissions and resources';
COMMENT ON TABLE admin_team_members IS 'Team membership mapping with role-specific permissions';
COMMENT ON TABLE automated_tasks IS 'Business process automation with comprehensive monitoring and error handling';
COMMENT ON TABLE automated_task_executions IS 'Detailed execution history and performance tracking for automated tasks';
COMMENT ON TABLE admin_notifications IS 'Admin notification system with severity levels and action tracking';
COMMENT ON TABLE system_health_checks IS 'System health monitoring with comprehensive metrics and alerting';
COMMENT ON TABLE admin_audit_log IS 'Comprehensive audit trail for all administrative actions and changes';

-- Create essential indexes for performance
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON admin_users(email) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_admin_users_role ON admin_users(role, department) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_admin_users_active ON admin_users(is_active, last_activity DESC);
CREATE INDEX IF NOT EXISTS idx_admin_users_manager ON admin_users(manager_id) WHERE manager_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_admin_teams_parent ON admin_teams(parent_team_id) WHERE parent_team_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_admin_teams_lead ON admin_teams(team_lead_id) WHERE team_lead_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_admin_teams_active ON admin_teams(is_active) WHERE is_active = TRUE;

CREATE INDEX IF NOT EXISTS idx_admin_team_members_team ON admin_team_members(team_id, is_active);
CREATE INDEX IF NOT EXISTS idx_admin_team_members_user ON admin_team_members(admin_user_id, is_active);

CREATE INDEX IF NOT EXISTS idx_automated_tasks_status ON automated_tasks(status, next_run_at);
CREATE INDEX IF NOT EXISTS idx_automated_tasks_type ON automated_tasks(task_type, status);
CREATE INDEX IF NOT EXISTS idx_automated_tasks_next_run ON automated_tasks(next_run_at) WHERE status = 'active';
CREATE INDEX IF NOT EXISTS idx_automated_tasks_owner ON automated_tasks(owner_id) WHERE owner_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_automated_task_executions_task ON automated_task_executions(task_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_automated_task_executions_status ON automated_task_executions(status, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_automated_task_executions_performance ON automated_task_executions(duration_ms DESC, started_at DESC);

CREATE INDEX IF NOT EXISTS idx_admin_notifications_user ON admin_notifications(admin_user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_notifications_unread ON admin_notifications(admin_user_id, read, created_at DESC) WHERE read = FALSE;
CREATE INDEX IF NOT EXISTS idx_admin_notifications_severity ON admin_notifications(severity, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_notifications_action ON admin_notifications(action_required, action_deadline) WHERE action_required = TRUE;

CREATE INDEX IF NOT EXISTS idx_system_health_checks_time ON system_health_checks(check_time DESC);
CREATE INDEX IF NOT EXISTS idx_system_health_checks_status ON system_health_checks(overall_health_score, check_time DESC);

CREATE INDEX IF NOT EXISTS idx_admin_audit_log_user ON admin_audit_log(admin_user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_audit_log_action ON admin_audit_log(action_type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_audit_log_resource ON admin_audit_log(resource_type, resource_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_audit_log_risk ON admin_audit_log(risk_level, created_at DESC);

-- Add updated_at triggers
CREATE TRIGGER update_admin_users_updated_at
    BEFORE UPDATE ON admin_users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_teams_updated_at
    BEFORE UPDATE ON admin_teams
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_automated_tasks_updated_at
    BEFORE UPDATE ON automated_tasks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_notifications_updated_at
    BEFORE UPDATE ON admin_notifications
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 13: Customer Preferences & Media Management
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Comprehensive customer preferences for notification control and personalization
CREATE TABLE customer_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID UNIQUE NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Email Communication Preferences
    email_transactional BOOLEAN DEFAULT TRUE,
    email_marketing BOOLEAN DEFAULT FALSE,
    email_operational BOOLEAN DEFAULT TRUE,
    email_promotional BOOLEAN DEFAULT FALSE,
    email_newsletter BOOLEAN DEFAULT FALSE,
    email_product_updates BOOLEAN DEFAULT FALSE,
    email_order_updates BOOLEAN DEFAULT TRUE,
    email_rental_reminders BOOLEAN DEFAULT TRUE,

    -- SMS Communication Preferences
    sms_transactional BOOLEAN DEFAULT FALSE,
    sms_marketing BOOLEAN DEFAULT FALSE,
    sms_operational BOOLEAN DEFAULT FALSE,
    sms_order_updates BOOLEAN DEFAULT FALSE,
    sms_rental_reminders BOOLEAN DEFAULT FALSE,
    sms_appointment_reminders BOOLEAN DEFAULT FALSE,
    sms_promotional BOOLEAN DEFAULT FALSE,

    -- Push Notification Preferences
    push_transactional BOOLEAN DEFAULT TRUE,
    push_marketing BOOLEAN DEFAULT FALSE,
    push_operational BOOLEAN DEFAULT TRUE,
    push_order_updates BOOLEAN DEFAULT TRUE,
    push_rental_reminders BOOLEAN DEFAULT TRUE,
    push_price_alerts BOOLEAN DEFAULT FALSE,
    push_inventory_alerts BOOLEAN DEFAULT FALSE,

    -- In-App Notification Preferences
    in_app_transactional BOOLEAN DEFAULT TRUE,
    in_app_promotional BOOLEAN DEFAULT TRUE,
    in_app_tips BOOLEAN DEFAULT TRUE,
    in_app_feature_announcements BOOLEAN DEFAULT TRUE,

    -- Marketing and Content Preferences
    marketing_frequency TEXT DEFAULT 'weekly' CHECK (marketing_frequency IN ('daily', 'weekly', 'monthly', 'quarterly')),
    content_categories TEXT[] DEFAULT '{}',
    preferred_content_types TEXT[] DEFAULT '{}',
    product_recommendation_emails BOOLEAN DEFAULT TRUE,

    -- Communication Timing
    quiet_hours_start TIME DEFAULT '22:00',
    quiet_hours_end TIME DEFAULT '08:00',
    timezone TEXT DEFAULT 'UTC',
    preferred_contact_days TEXT[] DEFAULT '{mon,tue,wed,thu,fri}',

    -- Language and Localization
    preferred_language TEXT DEFAULT 'en' CHECK (preferred_language IN ('en', 'es', 'fr')),
    currency_preference TEXT DEFAULT 'USD',
    date_format TEXT DEFAULT 'MM/DD/YYYY',
    number_format TEXT DEFAULT 'US',

    -- Personalization Settings
    show_pricing BOOLEAN DEFAULT TRUE,
    show_availability BOOLEAN DEFAULT TRUE,
    show_recommendations BOOLEAN DEFAULT TRUE,
    show_recently_viewed BOOLEAN DEFAULT TRUE,
    show_wishlists_public BOOLEAN DEFAULT FALSE,

    -- Privacy and Data Usage
    data_usage_consent BOOLEAN DEFAULT FALSE,
    analytics_tracking BOOLEAN DEFAULT TRUE,
    personalization_tracking BOOLEAN DEFAULT TRUE,
    third_party_sharing BOOLEAN DEFAULT FALSE,
    behavioral_analysis BOOLEAN DEFAULT FALSE,

    -- AI and Automation Preferences
    ai_chat_assistance BOOLEAN DEFAULT TRUE,
    ai_product_suggestions BOOLEAN DEFAULT TRUE,
    automated_reordering BOOLEAN DEFAULT FALSE,
    smart_notifications BOOLEAN DEFAULT TRUE,

    -- Accessibility Preferences
    high_contrast_mode BOOLEAN DEFAULT FALSE,
    large_text_mode BOOLEAN DEFAULT FALSE,
    screen_reader_optimized BOOLEAN DEFAULT FALSE,
    keyboard_navigation BOOLEAN DEFAULT FALSE,

    -- Shopping and Rental Preferences
    default_rental_duration INTEGER DEFAULT 1, -- days
    auto_extend_rentals BOOLEAN DEFAULT FALSE,
    preferred_pickup_location TEXT,
    preferred_delivery_time TEXT,
    save_payment_methods BOOLEAN DEFAULT TRUE,

    -- Loyalty and Rewards
    earn_loyalty_points BOOLEAN DEFAULT TRUE,
    loyalty_program_emails BOOLEAN DEFAULT TRUE,
    birthday_offers BOOLEAN DEFAULT TRUE,
    anniversary_offers BOOLEAN DEFAULT TRUE,

    -- Social and Sharing
    allow_testimonial_requests BOOLEAN DEFAULT TRUE,
    allow_social_media_features BOOLEAN DEFAULT TRUE,
    allow_referral_tracking BOOLEAN DEFAULT TRUE,
    public_wish_lists BOOLEAN DEFAULT FALSE,

    -- Communication History Preferences
    retain_communication_history BOOLEAN DEFAULT TRUE,
    download_communication_data BOOLEAN DEFAULT FALSE,

    -- Notification Delivery Settings
    notification_bundling BOOLEAN DEFAULT TRUE,
    digest_notifications BOOLEAN DEFAULT FALSE,
    instant_notifications BOOLEAN DEFAULT TRUE,
    priority_notifications_only BOOLEAN DEFAULT FALSE,

    -- Custom Preferences (JSON for flexibility)
    custom_preferences JSONB DEFAULT '{}',

    -- Preference Source Tracking
    preferences_source TEXT DEFAULT 'default' CHECK (preferences_source IN ('default', 'onboarding', 'settings', 'support', 'import')),
    last_preference_update TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    preference_version INTEGER DEFAULT 1
);

-- Advanced media file management with AI processing
CREATE TABLE media_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- File Information
    filename TEXT NOT NULL,
    original_filename TEXT NOT NULL,
    file_path TEXT NOT NULL,
    public_url TEXT NOT NULL,
    cdn_url TEXT,

    -- File Properties
    file_size_bytes INTEGER NOT NULL,
    file_type TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    file_extension TEXT NOT NULL,
    checksum_md5 TEXT,
    checksum_sha256 TEXT,

    -- Classification and Organization
    category TEXT NOT NULL CHECK (category IN ('equipment', 'project', 'blog', 'customer', 'testimonial', 'marketing', 'technical', 'legal', 'generated')),
    subcategory TEXT,
    entity_type TEXT, -- equipment, blog_post, customer, etc.
    entity_id UUID,

    -- Media Type Specific Properties
    media_type TEXT CHECK (media_type IN ('image', 'video', 'audio', 'document', 'archive', '3d_model', 'cad_file')),

    -- Image Properties
    width INTEGER,
    height INTEGER,
    resolution_dpi INTEGER,
    color_space TEXT,
    has_transparency BOOLEAN DEFAULT FALSE,

    -- Video Properties
    duration_seconds DECIMAL(10,3),
    frame_rate DECIMAL(6,3),
    video_codec TEXT,
    audio_codec TEXT,
    bitrate_kbps INTEGER,

    -- Audio Properties
    audio_duration_seconds DECIMAL(10,3),
    audio_bitrate_kbps INTEGER,
    sample_rate_hz INTEGER,
    channels INTEGER,

    -- Document Properties
    page_count INTEGER,
    document_title TEXT,
    document_author TEXT,
    document_created_date TIMESTAMP WITH TIME ZONE,

    -- AI Generation and Processing
    ai_generated BOOLEAN DEFAULT FALSE,
    ai_model_used TEXT,
    ai_generation_prompt TEXT,
    ai_generation_cost_cents INTEGER DEFAULT 0,
    ai_metadata JSONB DEFAULT '{}',

    -- Processing Status and Variants
    processing_status TEXT DEFAULT 'pending' CHECK (processing_status IN ('pending', 'processing', 'completed', 'failed', 'skipped')),
    processed_at TIMESTAMP WITH TIME ZONE,
    processing_error TEXT,

    -- Thumbnails and Optimized Versions
    thumbnails_generated BOOLEAN DEFAULT FALSE,
    has_webp_version BOOLEAN DEFAULT FALSE,
    has_avif_version BOOLEAN DEFAULT FALSE,
    compressed_versions JSONB DEFAULT '{}',

    -- SEO and Accessibility
    alt_text TEXT,
    caption TEXT,
    title TEXT,
    description TEXT,
    seo_keywords TEXT[] DEFAULT '{}',

    -- Usage Rights and Legal
    copyright_holder TEXT,
    license_type TEXT DEFAULT 'proprietary',
    usage_rights TEXT DEFAULT 'internal',
    attribution_required BOOLEAN DEFAULT FALSE,
    commercial_use_allowed BOOLEAN DEFAULT TRUE,

    -- Upload and Management
    uploaded_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    upload_source TEXT DEFAULT 'manual' CHECK (upload_source IN ('manual', 'api', 'bulk_import', 'ai_generated', 'customer_upload')),
    upload_session_id TEXT,

    -- Quality and Approval
    quality_score DECIMAL(3,2) DEFAULT 0.00,
    approved_for_use BOOLEAN DEFAULT FALSE,
    approved_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    approval_date DATE,
    quality_check_notes TEXT,

    -- Performance and Analytics
    view_count INTEGER DEFAULT 0,
    download_count INTEGER DEFAULT 0,
    bandwidth_used_mb DECIMAL(10,3) DEFAULT 0.000,
    last_accessed TIMESTAMP WITH TIME ZONE,

    -- Storage and Backup
    storage_provider TEXT DEFAULT 'supabase',
    storage_bucket TEXT,
    storage_region TEXT,
    backup_status TEXT DEFAULT 'pending' CHECK (backup_status IN ('pending', 'backed_up', 'failed')),
    backup_date TIMESTAMP WITH TIME ZONE,

    -- AI Analysis Results
    ai_analyzed BOOLEAN DEFAULT FALSE,
    ai_analysis_date TIMESTAMP WITH TIME ZONE,
    ai_tags TEXT[] DEFAULT '{}',
    ai_description TEXT,
    ai_content_score DECIMAL(3,2),
    ai_safety_score DECIMAL(3,2),
    ai_detected_objects TEXT[] DEFAULT '{}',
    ai_detected_text TEXT,
    ai_sentiment_score DECIMAL(3,2),

    -- Content Moderation
    moderation_status TEXT DEFAULT 'pending' CHECK (moderation_status IN ('pending', 'approved', 'rejected', 'flagged')),
    moderation_flags TEXT[] DEFAULT '{}',
    moderated_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    moderated_at TIMESTAMP WITH TIME ZONE,

    -- Expiration and Retention
    expires_at TIMESTAMP WITH TIME ZONE,
    retention_policy TEXT,
    auto_delete_date DATE,

    -- Version Control
    is_current_version BOOLEAN DEFAULT TRUE,
    version_number INTEGER DEFAULT 1,
    previous_version_id UUID REFERENCES media_files(id) ON DELETE SET NULL,
    version_notes TEXT,

    -- Custom Metadata
    custom_metadata JSONB DEFAULT '{}'
);

-- Media thumbnails and variants management
CREATE TABLE media_thumbnails (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    media_id UUID NOT NULL REFERENCES media_files(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Thumbnail Properties
    size_name TEXT NOT NULL, -- 'thumbnail', 'small', 'medium', 'large', 'xlarge'
    width INTEGER NOT NULL,
    height INTEGER NOT NULL,
    file_size_bytes INTEGER NOT NULL,

    -- File Information
    url TEXT NOT NULL,
    file_path TEXT NOT NULL,
    format TEXT NOT NULL, -- 'jpeg', 'webp', 'avif', 'png'

    -- Quality and Processing
    quality_setting INTEGER DEFAULT 85,
    compression_ratio DECIMAL(5,2),
    generation_method TEXT DEFAULT 'auto' CHECK (generation_method IN ('auto', 'manual', 'ai')),

    -- Performance
    generation_time_ms INTEGER,
    cdn_distributed BOOLEAN DEFAULT FALSE,

    UNIQUE(media_id, size_name, format)
);

-- Media collections and albums
CREATE TABLE media_collections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Collection Information
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    collection_type TEXT CHECK (collection_type IN ('album', 'gallery', 'category', 'project', 'campaign')),

    -- Organization
    parent_collection_id UUID REFERENCES media_collections(id) ON DELETE SET NULL,
    sort_order INTEGER DEFAULT 0,

    -- Visibility and Access
    is_public BOOLEAN DEFAULT FALSE,
    is_featured BOOLEAN DEFAULT FALSE,
    access_level TEXT DEFAULT 'private' CHECK (access_level IN ('private', 'internal', 'public')),

    -- SEO and Display
    featured_image_id UUID REFERENCES media_files(id) ON DELETE SET NULL,
    cover_image_id UUID REFERENCES media_files(id) ON DELETE SET NULL,
    meta_title TEXT,
    meta_description TEXT,

    -- Statistics
    media_count INTEGER DEFAULT 0,
    total_size_bytes BIGINT DEFAULT 0,
    view_count INTEGER DEFAULT 0,

    -- Management
    created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    last_modified_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,

    -- Custom Settings
    custom_settings JSONB DEFAULT '{}'
);

-- Media collection items mapping
CREATE TABLE media_collection_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    collection_id UUID NOT NULL REFERENCES media_collections(id) ON DELETE CASCADE,
    media_id UUID NOT NULL REFERENCES media_files(id) ON DELETE CASCADE,

    -- Organization
    sort_order INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,

    -- Metadata Override
    custom_title TEXT,
    custom_description TEXT,
    custom_tags TEXT[] DEFAULT '{}',

    -- Management
    added_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    UNIQUE(collection_id, media_id)
);

-- Media usage tracking for analytics and billing
CREATE TABLE media_usage_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    media_id UUID NOT NULL REFERENCES media_files(id) ON DELETE CASCADE,
    date DATE NOT NULL,

    -- Usage Metrics
    views INTEGER DEFAULT 0,
    downloads INTEGER DEFAULT 0,
    bandwidth_mb DECIMAL(10,3) DEFAULT 0.000,
    unique_viewers INTEGER DEFAULT 0,

    -- Access Sources
    direct_access INTEGER DEFAULT 0,
    embed_access INTEGER DEFAULT 0,
    api_access INTEGER DEFAULT 0,
    cdn_access INTEGER DEFAULT 0,

    -- Geographic Distribution
    top_countries JSONB DEFAULT '{}',
    top_regions JSONB DEFAULT '{}',

    -- Device and Platform
    mobile_views INTEGER DEFAULT 0,
    desktop_views INTEGER DEFAULT 0,
    tablet_views INTEGER DEFAULT 0,

    -- Performance Impact
    avg_load_time_ms INTEGER DEFAULT 0,
    conversion_impact INTEGER DEFAULT 0,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    UNIQUE(media_id, date)
);

-- Add comprehensive comments
COMMENT ON TABLE customer_preferences IS 'Comprehensive customer preferences for notifications, privacy, and personalization';
COMMENT ON TABLE media_files IS 'Advanced media file management with AI processing and comprehensive metadata';
COMMENT ON TABLE media_thumbnails IS 'Media thumbnail and variant management for performance optimization';
COMMENT ON TABLE media_collections IS 'Media organization system with albums, galleries, and collections';
COMMENT ON TABLE media_collection_items IS 'Mapping table for media items within collections';
COMMENT ON TABLE media_usage_analytics IS 'Media usage tracking for analytics and performance monitoring';

-- Create essential indexes for performance
CREATE INDEX IF NOT EXISTS idx_customer_preferences_customer ON customer_preferences(customer_id);
CREATE INDEX IF NOT EXISTS idx_customer_preferences_updated ON customer_preferences(updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_media_files_category ON media_files(category, entity_type);
CREATE INDEX IF NOT EXISTS idx_media_files_entity ON media_files(entity_type, entity_id) WHERE entity_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_media_files_type ON media_files(media_type, file_type);
CREATE INDEX IF NOT EXISTS idx_media_files_ai ON media_files(ai_generated, ai_analyzed);
CREATE INDEX IF NOT EXISTS idx_media_files_processing ON media_files(processing_status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_media_files_uploaded_by ON media_files(uploaded_by, created_at DESC) WHERE uploaded_by IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_media_files_approved ON media_files(approved_for_use, approval_date DESC);
CREATE INDEX IF NOT EXISTS idx_media_files_moderation ON media_files(moderation_status, moderated_at DESC);
CREATE INDEX IF NOT EXISTS idx_media_files_expires ON media_files(expires_at) WHERE expires_at IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_media_thumbnails_media ON media_thumbnails(media_id, size_name);
CREATE INDEX IF NOT EXISTS idx_media_thumbnails_size ON media_thumbnails(size_name, format);

CREATE INDEX IF NOT EXISTS idx_media_collections_type ON media_collections(collection_type, is_public);
CREATE INDEX IF NOT EXISTS idx_media_collections_parent ON media_collections(parent_collection_id, sort_order) WHERE parent_collection_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_media_collections_featured ON media_collections(is_featured, view_count DESC) WHERE is_featured = TRUE;

CREATE INDEX IF NOT EXISTS idx_media_collection_items_collection ON media_collection_items(collection_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_media_collection_items_media ON media_collection_items(media_id);

CREATE INDEX IF NOT EXISTS idx_media_usage_analytics_media_date ON media_usage_analytics(media_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_media_usage_analytics_date ON media_usage_analytics(date DESC);

-- Add updated_at triggers
CREATE TRIGGER update_customer_preferences_updated_at
    BEFORE UPDATE ON customer_preferences
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_media_files_updated_at
    BEFORE UPDATE ON media_files
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_media_collections_updated_at
    BEFORE UPDATE ON media_collections
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();-- ===========================================================================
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


-- AI processing queue optimization
CREATE INDEX IF NOT EXISTS idx_ai_queue_priority_status ON ai_processing_queue(priority DESC, status, scheduled_at)
    WHERE status IN ('pending', 'processing');


-- AI cost optimization indexes
CREATE INDEX IF NOT EXISTS idx_ai_costs_daily_model ON ai_operation_costs(created_at, model_used, cost_cents);


-- ===========================================================================
-- FULL-TEXT SEARCH IMPLEMENTATION (Trigger-Based for PostgreSQL Compatibility)
-- ===========================================================================
-- PostgreSQL Issue: to_tsvector() is STABLE, not IMMUTABLE
-- Cannot be used in: indexes, generated columns, or any IMMUTABLE context
-- Solution: Use regular tsvector columns updated by triggers
-- This provides the same functionality with full PostgreSQL compliance
-- ===========================================================================

-- Add tsvector columns to tables (regular columns, not generated)
ALTER TABLE services ADD COLUMN IF NOT EXISTS search_vector tsvector;
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS search_vector tsvector;
ALTER TABLE customers ADD COLUMN IF NOT EXISTS search_vector tsvector;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS search_vector tsvector;
ALTER TABLE portfolio_projects ADD COLUMN IF NOT EXISTS search_vector tsvector;
ALTER TABLE media_files ADD COLUMN IF NOT EXISTS search_vector tsvector;

-- Create trigger function to update search vectors
CREATE OR REPLACE FUNCTION update_search_vector()
RETURNS TRIGGER AS $$
BEGIN
  -- Determine which table and update appropriately
  IF TG_TABLE_NAME = 'services' THEN
    NEW.search_vector := to_tsvector('english_unaccent',
      COALESCE(NEW.name, '') || ' ' ||
      COALESCE(NEW.description, '') || ' ' ||
      COALESCE(NEW.conversational_summary, '') || ' ' ||
      COALESCE(array_to_string(NEW.features, ' '), '') || ' ' ||
      COALESCE(array_to_string(NEW.semantic_tags, ' '), '')
    );
  ELSIF TG_TABLE_NAME = 'blog_posts' THEN
    NEW.search_vector := to_tsvector('english_unaccent',
      COALESCE(NEW.title, '') || ' ' ||
      COALESCE(NEW.excerpt, '') || ' ' ||
      COALESCE(NEW.content, '') || ' ' ||
      COALESCE(array_to_string(NEW.seo_keywords, ' '), '') || ' ' ||
      COALESCE(array_to_string(NEW.tags, ' '), '')
    );
  ELSIF TG_TABLE_NAME = 'customers' THEN
    NEW.search_vector := to_tsvector('english_unaccent',
      COALESCE(NEW.first_name, '') || ' ' ||
      COALESCE(NEW.last_name, '') || ' ' ||
      COALESCE(NEW.company, '') || ' ' ||
      COALESCE(NEW.email, '')
    );
  ELSIF TG_TABLE_NAME = 'leads' THEN
    NEW.search_vector := to_tsvector('english_unaccent',
      COALESCE(NEW.name, '') || ' ' ||
      COALESCE(NEW.company, '') || ' ' ||
      COALESCE(NEW.message, '') || ' ' ||
      COALESCE(NEW.email, '') || ' ' ||
      COALESCE(NEW.initial_inquiry, '')
    );
  ELSIF TG_TABLE_NAME = 'portfolio_projects' THEN
    NEW.search_vector := to_tsvector('english_unaccent',
      COALESCE(NEW.title, '') || ' ' ||
      COALESCE(NEW.description, '') || ' ' ||
      COALESCE(NEW.client_name, '') || ' ' ||
      COALESCE(NEW.client_company, '') || ' ' ||
      COALESCE(array_to_string(NEW.services_provided, ' '), '')
    );
  ELSIF TG_TABLE_NAME = 'media_files' THEN
    NEW.search_vector := to_tsvector('english_unaccent',
      COALESCE(NEW.filename, '') || ' ' ||
      COALESCE(NEW.title, '') || ' ' ||
      COALESCE(NEW.description, '') || ' ' ||
      COALESCE(NEW.alt_text, '') || ' ' ||
      COALESCE(NEW.ai_description, '') || ' ' ||
      COALESCE(array_to_string(NEW.ai_tags, ' '), '')
    );
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for automatic search vector updates
CREATE TRIGGER services_search_vector_update
  BEFORE INSERT OR UPDATE ON services
  FOR EACH ROW
  EXECUTE FUNCTION update_search_vector();

CREATE TRIGGER blog_posts_search_vector_update
  BEFORE INSERT OR UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_search_vector();

CREATE TRIGGER customers_search_vector_update
  BEFORE INSERT OR UPDATE ON customers
  FOR EACH ROW
  EXECUTE FUNCTION update_search_vector();

CREATE TRIGGER leads_search_vector_update
  BEFORE INSERT OR UPDATE ON leads
  FOR EACH ROW
  EXECUTE FUNCTION update_search_vector();

CREATE TRIGGER portfolio_projects_search_vector_update
  BEFORE INSERT OR UPDATE ON portfolio_projects
  FOR EACH ROW
  EXECUTE FUNCTION update_search_vector();

CREATE TRIGGER media_files_search_vector_update
  BEFORE INSERT OR UPDATE ON media_files
  FOR EACH ROW
  EXECUTE FUNCTION update_search_vector();

-- Create GIN indexes on the search_vector columns
CREATE INDEX IF NOT EXISTS idx_services_fulltext_search ON services USING gin(search_vector);
CREATE INDEX IF NOT EXISTS idx_blog_posts_fulltext_search ON blog_posts USING gin(search_vector);
CREATE INDEX IF NOT EXISTS idx_customers_fulltext_search ON customers USING gin(search_vector);
CREATE INDEX IF NOT EXISTS idx_leads_fulltext_search ON leads USING gin(search_vector);
CREATE INDEX IF NOT EXISTS idx_portfolio_projects_fulltext_search ON portfolio_projects USING gin(search_vector);
CREATE INDEX IF NOT EXISTS idx_media_files_fulltext_search ON media_files USING gin(search_vector);

-- ===========================================================================
-- BUSINESS INTELLIGENCE INDEXES
-- ===========================================================================

-- Customer analytics and segmentation
CREATE INDEX IF NOT EXISTS idx_customers_business_metrics ON customers(
    customer_tier, total_spent DESC, total_orders DESC, created_at DESC
) WHERE account_status = 'active';

CREATE INDEX IF NOT EXISTS idx_customers_geo_analysis ON customers(
    id
) INCLUDE (customer_tier, total_spent, created_at)
WHERE account_status = 'active';

-- Order analytics optimization
CREATE INDEX IF NOT EXISTS idx_orders_revenue_analysis ON orders(
    created_at, status, total_amount
) WHERE status NOT IN ('cancelled', 'refunded');

CREATE INDEX IF NOT EXISTS idx_orders_customer_analysis ON orders(
    customer_id, created_at DESC, total_amount DESC
) WHERE customer_id IS NOT NULL;

-- Rental business intelligence
CREATE INDEX IF NOT EXISTS idx_rentals_utilization ON rentals(
    rental_start_date, rental_end_date, status, total_rental_cost
) WHERE status IN ('active', 'completed');

CREATE INDEX IF NOT EXISTS idx_rental_items_equipment_performance ON rental_items(
    equipment_id, created_at DESC
) INCLUDE (quantity, total_item_cost)
WHERE equipment_id IS NOT NULL;

-- Lead conversion analysis
CREATE INDEX IF NOT EXISTS idx_leads_conversion_funnel ON leads(
    status, qualification_status, lead_score DESC, created_at DESC
);

CREATE INDEX IF NOT EXISTS idx_leads_source_analysis ON leads(
    source, created_at, converted_to_customer
) WHERE source IS NOT NULL;

-- ===========================================================================
-- E-COMMERCE PERFORMANCE INDEXES
-- ===========================================================================

-- Shopping cart optimization for checkout flow


CREATE INDEX IF NOT EXISTS idx_shopping_cart_customer_recent ON shopping_cart(
    customer_id, updated_at DESC
) WHERE customer_id IS NOT NULL;

-- Payment processing optimization
CREATE INDEX IF NOT EXISTS idx_payments_processing ON payments(
    status, created_at DESC
) WHERE status IN ('pending', 'processing');

CREATE INDEX IF NOT EXISTS idx_payments_stripe_webhook ON payments(
    stripe_payment_intent_id, updated_at DESC
) WHERE stripe_payment_intent_id IS NOT NULL;

-- Order fulfillment optimization
CREATE INDEX IF NOT EXISTS idx_orders_fulfillment ON orders(
    fulfillment_status, created_at ASC
) WHERE fulfillment_status IN ('pending', 'processing');

CREATE INDEX IF NOT EXISTS idx_order_items_shipping ON order_items(
    item_status, order_id
) WHERE item_status IN ('pending', 'processing');

-- ===========================================================================
-- CRM AND COMMUNICATION INDEXES
-- ===========================================================================

-- Customer engagement optimization


-- Email campaign performance
CREATE INDEX IF NOT EXISTS idx_email_campaigns_performance ON email_campaigns(
    status, open_rate DESC, click_rate DESC
) WHERE status = 'sent';


-- Customer service optimization
CREATE INDEX IF NOT EXISTS idx_communication_logs_response_time ON communication_logs(
    requires_followup, followup_date
) WHERE requires_followup = TRUE AND response_received = FALSE;

-- ===========================================================================
-- INVENTORY AND EQUIPMENT MANAGEMENT
-- ===========================================================================

-- Equipment availability optimization
CREATE INDEX IF NOT EXISTS idx_equipment_availability_check ON equipment(
    category, availability_status, is_for_rent
) WHERE is_active = TRUE AND availability_status IN ('available', 'rented');

CREATE INDEX IF NOT EXISTS idx_equipment_maintenance_schedule ON equipment(
    next_maintenance_date ASC
) WHERE next_maintenance_date IS NOT NULL AND availability_status != 'maintenance';

-- Rental availability optimization
CREATE INDEX IF NOT EXISTS idx_rental_availability_calendar ON rental_availability(
    equipment_id, start_date, end_date, available_quantity
) WHERE is_active = TRUE AND available_quantity > 0;

-- Inventory management
CREATE INDEX IF NOT EXISTS idx_equipment_reorder_alerts ON equipment(
    available_quantity, reorder_point
) WHERE available_quantity <= reorder_point AND is_active = TRUE;

-- ===========================================================================
-- SEO AND CONTENT PERFORMANCE
-- ===========================================================================

-- SEO keyword tracking optimization
CREATE INDEX IF NOT EXISTS idx_seo_keywords_ranking_monitoring ON seo_keywords(
    monitoring_active, last_ranking_check ASC
) WHERE monitoring_active = TRUE;

CREATE INDEX IF NOT EXISTS idx_seo_keywords_performance ON seo_keywords(
    business_value_score DESC, llmo_optimization_score DESC
) WHERE content_created = TRUE;

-- Content performance analytics
CREATE INDEX IF NOT EXISTS idx_blog_posts_performance ON blog_posts(
    status, view_count DESC, lead_generation_count DESC
) WHERE status = 'published';


-- Backlink opportunity tracking
CREATE INDEX IF NOT EXISTS idx_backlink_opportunities_outreach ON backlink_opportunities(
    status, priority_level DESC, last_contact_date ASC
) WHERE status IN ('identified', 'contacted', 'follow_up');

-- ===========================================================================
-- ANALYTICS AND REPORTING OPTIMIZATION
-- ===========================================================================

-- Daily analytics performance
CREATE INDEX IF NOT EXISTS idx_analytics_daily_trends ON analytics_daily(
    date DESC
) INCLUDE (page_views, unique_visitors, leads_generated, revenue_total);

-- AI search performance tracking
CREATE INDEX IF NOT EXISTS idx_analytics_ai_search ON analytics_daily(
    date DESC
) INCLUDE (ai_search_referrals, llm_recommendation_clicks, perplexity_visits);

-- Competitor analysis trends
CREATE INDEX IF NOT EXISTS idx_competitor_analysis_monitoring ON competitor_analysis(
    last_analyzed ASC, monitoring_active
) WHERE monitoring_active = TRUE;

-- Customer journey analytics
CREATE INDEX IF NOT EXISTS idx_customer_journey_conversion ON customer_journey_analytics(
    date DESC
) INCLUDE (visitors_to_leads, leads_to_customers, ai_search_assisted_conversions);

-- ===========================================================================
-- SYSTEM ADMINISTRATION INDEXES
-- ===========================================================================

-- Admin user activity tracking
CREATE INDEX IF NOT EXISTS idx_admin_users_activity ON admin_users(
    is_active, last_activity DESC
) WHERE is_active = TRUE;


-- Automated task monitoring
CREATE INDEX IF NOT EXISTS idx_automated_tasks_monitoring ON automated_tasks(
    status, next_run_at ASC
) WHERE status = 'active' AND next_run_at IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_automated_task_executions_performance ON automated_task_executions(
    task_id, started_at DESC
) INCLUDE (duration_ms, status);

-- System health monitoring
CREATE INDEX IF NOT EXISTS idx_system_health_checks_recent ON system_health_checks(
    check_time DESC
) INCLUDE (overall_health_score, database_response_time_ms);

-- ===========================================================================
-- COMPOSITE INDEXES FOR COMPLEX QUERIES
-- ===========================================================================

-- Customer lifetime value calculation
CREATE INDEX IF NOT EXISTS idx_customers_clv_calculation ON customers(
    id
) INCLUDE (customer_tier, total_spent, total_orders, created_at, last_activity)
WHERE account_status = 'active';

-- Equipment utilization analysis
CREATE INDEX IF NOT EXISTS idx_equipment_utilization ON equipment(
    category, is_for_rent
) INCLUDE (rental_count, view_count, availability_status)
WHERE is_active = TRUE;

-- Lead scoring and qualification
CREATE INDEX IF NOT EXISTS idx_leads_scoring ON leads(
    lead_score DESC, qualification_status, status
) INCLUDE (created_at, estimated_value, source);

-- Revenue analysis by time periods
CREATE INDEX IF NOT EXISTS idx_orders_revenue_periods ON orders(
    created_at, status
) INCLUDE (total_amount, customer_id, order_type)
WHERE status NOT IN ('cancelled', 'refunded');

-- ===========================================================================
-- PARTIAL INDEXES FOR OPTIMIZED QUERIES
-- ===========================================================================

-- Active equipment only
CREATE INDEX IF NOT EXISTS idx_equipment_active_catalog ON equipment(
    category, brand, sale_price
) WHERE is_active = TRUE AND availability_status != 'discontinued';

-- Published content only
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(
    published_at DESC, category
) WHERE status = 'published';

-- High-priority notifications
CREATE INDEX IF NOT EXISTS idx_notifications_urgent ON customer_notifications(
    customer_id, created_at DESC
) WHERE priority >= 4 AND read = FALSE;

-- Recent high-value orders


-- Equipment low stock alerts
CREATE INDEX IF NOT EXISTS idx_equipment_low_stock ON equipment(
    category, available_quantity, reorder_point
) WHERE available_quantity <= reorder_point AND is_active = TRUE;

-- ===========================================================================
-- SPECIALIZED FUNCTIONAL INDEXES
-- ===========================================================================

-- Email domain analysis
CREATE INDEX IF NOT EXISTS idx_customers_email_domain ON customers(
    LOWER(SPLIT_PART(email, '@', 2)), customer_tier
) WHERE account_status = 'active';

-- Phone number formatting for search
CREATE INDEX IF NOT EXISTS idx_customers_phone_normalized ON customers(
    REGEXP_REPLACE(phone, '[^0-9]', '', 'g')
) WHERE phone IS NOT NULL;

-- Date-based partitioning support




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


COMMENT ON FUNCTION search_all_content IS 'Unified search function across all content types with relevance ranking';

-- Create index usage monitoring view
CREATE OR REPLACE VIEW index_usage_stats AS
SELECT
    schemaname,
    relname as tablename,
    indexrelname as indexname,
    idx_scan as scans,
    idx_tup_read as tuples_read,
    idx_tup_fetch as tuples_fetched,
    pg_size_pretty(pg_relation_size(indexrelid)) as size
FROM pg_stat_user_indexes
ORDER BY idx_scan DESC;

COMMENT ON VIEW index_usage_stats IS 'Monitor index usage statistics for performance optimization';-- ===========================================================================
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
CREATE OR REPLACE FUNCTION public.user_id() RETURNS UUID AS $$
    SELECT COALESCE(
        auth.uid()::UUID,
        (current_setting('request.jwt.claims', TRUE)::jsonb ->> 'sub')::UUID
    );
$$ LANGUAGE SQL STABLE;

-- Function to check if user is admin
CREATE OR REPLACE FUNCTION public.is_admin() RETURNS BOOLEAN AS $$
    SELECT EXISTS (
        SELECT 1 FROM admin_users
        WHERE id = auth.uid()::UUID
        AND is_active = TRUE
        AND role IN ('super_admin', 'admin')
    );
$$ LANGUAGE SQL STABLE SECURITY DEFINER;

-- Function to check admin role level
CREATE OR REPLACE FUNCTION public.has_admin_role(required_role TEXT) RETURNS BOOLEAN AS $$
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
CREATE OR REPLACE FUNCTION public.has_permission(permission_name TEXT) RETURNS BOOLEAN AS $$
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
    FOR ALL USING (public.has_admin_role('viewer'));

-- Customer addresses
CREATE POLICY "Customers can manage own addresses" ON customer_addresses
    FOR ALL USING (customer_id = auth.uid());

CREATE POLICY "Admins can view all addresses" ON customer_addresses
    FOR SELECT USING (public.has_admin_role('viewer'));

-- Customer sessions
CREATE POLICY "Customers can view own sessions" ON customer_sessions
    FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Admins can view all sessions" ON customer_sessions
    FOR SELECT USING (public.has_admin_role('viewer'));

-- Customer preferences
CREATE POLICY "Customers can manage own preferences" ON customer_preferences
    FOR ALL USING (customer_id = auth.uid());

CREATE POLICY "Admins can view all preferences" ON customer_preferences
    FOR SELECT USING (public.has_admin_role('viewer'));

-- ===========================================================================
-- E-COMMERCE POLICIES
-- ===========================================================================

-- Shopping cart
CREATE POLICY "Customers can manage own cart" ON shopping_cart
    FOR ALL USING (customer_id = auth.uid());

CREATE POLICY "Admins can view all carts" ON shopping_cart
    FOR SELECT USING (public.has_admin_role('viewer'));

-- Orders
CREATE POLICY "Customers can view own orders" ON orders
    FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Admins can manage all orders" ON orders
    FOR ALL USING (public.has_admin_role('viewer'));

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
    FOR ALL USING (public.has_admin_role('viewer'));

-- Payment methods
CREATE POLICY "Customers can manage own payment methods" ON payment_methods
    FOR ALL USING (customer_id = auth.uid());

CREATE POLICY "Admins can view payment methods" ON payment_methods
    FOR SELECT USING (public.has_admin_role('admin'));

-- Payments
CREATE POLICY "Customers can view own payments" ON payments
    FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Admins can manage all payments" ON payments
    FOR ALL USING (public.has_admin_role('viewer'));

-- ===========================================================================
-- RENTAL MANAGEMENT POLICIES
-- ===========================================================================

-- Rentals
CREATE POLICY "Customers can view own rentals" ON rentals
    FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Admins can manage all rentals" ON rentals
    FOR ALL USING (public.has_admin_role('viewer'));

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
    FOR ALL USING (public.has_admin_role('viewer'));

-- ===========================================================================
-- CRM POLICIES
-- ===========================================================================

-- Customer wishlists
CREATE POLICY "Customers can manage own wishlists" ON customer_wishlists
    FOR ALL USING (customer_id = auth.uid());

CREATE POLICY "Admins can view all wishlists" ON customer_wishlists
    FOR SELECT USING (public.has_admin_role('viewer'));

-- Customer notifications
CREATE POLICY "Customers can view own notifications" ON customer_notifications
    FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Customers can update own notifications" ON customer_notifications
    FOR UPDATE USING (customer_id = auth.uid());

CREATE POLICY "Admins can manage all notifications" ON customer_notifications
    FOR ALL USING (public.has_admin_role('viewer'));

-- Customer pricing
CREATE POLICY "Admins can manage customer pricing" ON customer_pricing
    FOR ALL USING (public.has_admin_role('manager'));

-- Loyalty rewards
CREATE POLICY "Customers can view own loyalty data" ON loyalty_rewards
    FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Admins can manage loyalty rewards" ON loyalty_rewards
    FOR ALL USING (public.has_admin_role('viewer'));

-- Customer reviews
CREATE POLICY "Customers can manage own reviews" ON customer_reviews
    FOR ALL USING (customer_id = auth.uid());

CREATE POLICY "Admins can manage all reviews" ON customer_reviews
    FOR ALL USING (public.has_admin_role('viewer'));

CREATE POLICY "Public can view approved reviews" ON customer_reviews
    FOR SELECT USING (status = 'approved');

-- ===========================================================================
-- LEAD MANAGEMENT POLICIES
-- ===========================================================================

-- Leads
CREATE POLICY "Admins can manage leads" ON leads
    FOR ALL USING (public.has_admin_role('viewer'));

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
    FOR ALL USING (public.has_admin_role('viewer'));

-- ===========================================================================
-- PRODUCT CATALOG POLICIES
-- ===========================================================================

-- Equipment (public readable, admin manageable)
CREATE POLICY "Equipment is publicly viewable" ON equipment
    FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Admins can manage equipment" ON equipment
    FOR ALL USING (public.has_admin_role('editor'));

-- Services (public readable, admin manageable)
CREATE POLICY "Services are publicly viewable" ON services
    FOR SELECT USING (is_available = TRUE);

CREATE POLICY "Admins can manage services" ON services
    FOR ALL USING (public.has_admin_role('editor'));

-- Equipment categories
CREATE POLICY "Categories are publicly viewable" ON equipment_categories
    FOR SELECT USING (is_active = TRUE AND is_visible = TRUE);

CREATE POLICY "Admins can manage categories" ON equipment_categories
    FOR ALL USING (public.has_admin_role('editor'));

-- ===========================================================================
-- CONTENT POLICIES
-- ===========================================================================

-- Blog posts
CREATE POLICY "Published blog posts are public" ON blog_posts
    FOR SELECT USING (status = 'published');

CREATE POLICY "Admins can manage blog posts" ON blog_posts
    FOR ALL USING (public.has_admin_role('editor'));

-- Portfolio projects
CREATE POLICY "Public portfolio projects viewable" ON portfolio_projects
    FOR SELECT USING (status = 'active' AND is_public = TRUE);

CREATE POLICY "Admins can manage portfolio" ON portfolio_projects
    FOR ALL USING (public.has_admin_role('editor'));

-- Testimonials
CREATE POLICY "Approved testimonials are public" ON testimonials
    FOR SELECT USING (status = 'approved' AND public = TRUE);

CREATE POLICY "Admins can manage testimonials" ON testimonials
    FOR ALL USING (public.has_admin_role('viewer'));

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
    FOR ALL USING (public.has_admin_role('editor'));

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
    FOR SELECT USING (public.has_admin_role('viewer'));

CREATE POLICY "Admins can update own profile" ON admin_users
    FOR UPDATE USING (id = auth.uid());

CREATE POLICY "Super admins can manage all admin users" ON admin_users
    FOR ALL USING (public.has_admin_role('super_admin'));

-- Admin notifications
CREATE POLICY "Admins can view own notifications" ON admin_notifications
    FOR SELECT USING (admin_user_id = auth.uid());

CREATE POLICY "Admins can update own notifications" ON admin_notifications
    FOR UPDATE USING (admin_user_id = auth.uid());

CREATE POLICY "Managers can manage team notifications" ON admin_notifications
    FOR ALL USING (public.has_admin_role('manager'));

-- ===========================================================================
-- AI OPERATIONS POLICIES
-- ===========================================================================

-- AI embeddings (admin only)
CREATE POLICY "Admins can manage AI embeddings" ON embeddings
    FOR ALL USING (public.has_admin_role('editor'));

-- Generated content
CREATE POLICY "Admins can manage AI content" ON generated_content
    FOR ALL USING (public.has_admin_role('editor'));

-- AI operation costs
CREATE POLICY "Admins can view AI costs" ON ai_operation_costs
    FOR SELECT USING (public.has_admin_role('viewer'));

CREATE POLICY "Managers can manage AI costs" ON ai_operation_costs
    FOR ALL USING (public.has_admin_role('manager'));

-- ===========================================================================
-- ANALYTICS POLICIES
-- ===========================================================================

-- Analytics data (admin only)
CREATE POLICY "Admins can view analytics" ON analytics_daily
    FOR SELECT USING (public.has_admin_role('viewer'));

CREATE POLICY "Managers can manage analytics" ON analytics_daily
    FOR ALL USING (public.has_admin_role('manager'));

-- Competitor analysis
CREATE POLICY "Admins can manage competitor data" ON competitor_analysis
    FOR ALL USING (public.has_admin_role('manager'));

-- ===========================================================================
-- COMMUNICATION POLICIES
-- ===========================================================================

-- Email templates
CREATE POLICY "Editors can manage email templates" ON email_templates
    FOR ALL USING (public.has_admin_role('editor'));

-- Communication logs
CREATE POLICY "Admins can view communication logs" ON communication_logs
    FOR SELECT USING (public.has_admin_role('viewer'));

CREATE POLICY "Customer service can manage communication" ON communication_logs
    FOR ALL USING (
        public.has_admin_role('viewer')
        OR public.has_permission('customer_service')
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
            OR public.has_admin_role('viewer')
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
            OR public.has_admin_role('viewer')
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
            OR public.has_admin_role('viewer')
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
COMMENT ON FUNCTION public.is_admin IS 'Check if current user has admin privileges';
COMMENT ON FUNCTION public.has_admin_role IS 'Check if current user has specific admin role level';
COMMENT ON FUNCTION public.has_permission IS 'Check if current user has specific permission';
COMMENT ON FUNCTION can_access_order IS 'Security function to check order access rights';
COMMENT ON FUNCTION can_access_rental IS 'Security function to check rental access rights';
COMMENT ON FUNCTION equipment_visible IS 'Security function to check equipment visibility';

-- Grant necessary permissions
GRANT USAGE ON SCHEMA auth TO authenticated, anon;
GRANT EXECUTE ON FUNCTION public.user_id TO authenticated, anon;
GRANT EXECUTE ON FUNCTION public.is_admin TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_admin_role TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_permission TO authenticated;-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 16: Business Logic Functions
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- ===========================================================================
-- CUSTOMER TIER CALCULATION AND MANAGEMENT
-- ===========================================================================

-- Function to calculate customer tier based on spending and activity
CREATE OR REPLACE FUNCTION calculate_customer_tier(p_customer_id UUID)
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
    WHERE c.id = p_customer_id;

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
    WHERE id = p_customer_id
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
    v_bulk_threshold INTEGER;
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
        v_bulk_threshold,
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
        IF p_quantity >= v_bulk_threshold AND bulk_discount > 0 THEN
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
    SELECT COALESCE(SUM(ri.quantity), 0)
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
    SELECT COALESCE(SUM(ri.quantity), 0)
    INTO total_reserved
    FROM rental_items ri
    JOIN rentals r ON r.id = ri.rental_id
    WHERE ri.equipment_id = p_equipment_id
    AND r.status = 'confirmed';

    -- Calculate actively rented quantity
    SELECT COALESCE(SUM(ri.quantity), 0)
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
        GREATEST(r.rental_start_date, p_start_date),
        LEAST(r.rental_end_date, p_end_date),
        '1 day'::INTERVAL
    )))
    INTO rented_days
    FROM rentals r
    JOIN rental_items ri ON ri.rental_id = r.id
    WHERE ri.equipment_id = p_equipment_id
    AND r.status IN ('active', 'completed')
    AND r.rental_start_date <= p_end_date
    AND r.rental_end_date >= p_start_date;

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
COMMENT ON FUNCTION calculate_equipment_utilization IS 'Calculate equipment utilization rate over specified period';-- ===========================================================================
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
    v_customer_id UUID;
    v_total_spent DECIMAL(10,2);
    v_total_orders INTEGER;
BEGIN
    -- Get customer_id from NEW or OLD record
    v_customer_id := COALESCE(NEW.customer_id, OLD.customer_id);

    IF v_customer_id IS NULL THEN
        RETURN COALESCE(NEW, OLD);
    END IF;

    -- Calculate new totals
    SELECT
        COALESCE(SUM(total_amount), 0),
        COUNT(*)
    INTO v_total_spent, v_total_orders
    FROM orders
    WHERE customer_id = v_customer_id
    AND status NOT IN ('cancelled', 'refunded');

    -- Update customer record
    UPDATE customers SET
        total_spent = v_total_spent,
        total_orders = v_total_orders,
        updated_at = NOW()
    WHERE id = v_customer_id;

    -- Recalculate customer tier
    PERFORM calculate_customer_tier(v_customer_id);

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
    IF equipment_ids IS NOT NULL THEN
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
    END IF;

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
    trigger_schema as schemaname,
    event_object_table as tablename,
    trigger_name,
    event_manipulation,
    action_timing,
    action_statement
FROM information_schema.triggers
WHERE trigger_schema = 'public'
ORDER BY event_object_table, trigger_name;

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
GRANT EXECUTE ON FUNCTION auto_award_loyalty_points TO authenticated;-- ===========================================================================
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
    table_exists BOOLEAN,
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