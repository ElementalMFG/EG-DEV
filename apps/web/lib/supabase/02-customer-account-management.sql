-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 2: Customer Account Management
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Core customer accounts with comprehensive user management
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
CREATE INDEX idx_customers_type_status ON customers(customer_type, account_status);
CREATE INDEX idx_customers_tier ON customers(customer_tier);
CREATE INDEX idx_customers_created_at ON customers(created_at DESC);
CREATE INDEX idx_customers_last_activity ON customers(last_activity DESC);
CREATE INDEX idx_customers_total_spent ON customers(total_spent DESC);

CREATE INDEX idx_customer_addresses_customer_id ON customer_addresses(customer_id);
CREATE INDEX idx_customer_addresses_type ON customer_addresses(address_type);
CREATE INDEX idx_customer_addresses_default ON customer_addresses(customer_id, is_default) WHERE is_default = TRUE;
CREATE INDEX idx_customer_addresses_location ON customer_addresses(latitude, longitude) WHERE latitude IS NOT NULL AND longitude IS NOT NULL;

CREATE INDEX idx_customer_sessions_customer_id ON customer_sessions(customer_id);
CREATE INDEX idx_customer_sessions_token ON customer_sessions(session_token);
CREATE INDEX idx_customer_sessions_active ON customer_sessions(customer_id, is_active) WHERE is_active = TRUE;
CREATE INDEX idx_customer_sessions_expires ON customer_sessions(expires_at);

CREATE INDEX idx_auth_attempts_email ON customer_auth_attempts(email, created_at DESC);
CREATE INDEX idx_auth_attempts_ip ON customer_auth_attempts(ip_address, created_at DESC);
CREATE INDEX idx_auth_attempts_customer ON customer_auth_attempts(customer_id, created_at DESC);

CREATE INDEX idx_activity_log_customer ON customer_activity_log(customer_id, created_at DESC);
CREATE INDEX idx_activity_log_type ON customer_activity_log(activity_type, created_at DESC);
CREATE INDEX idx_activity_log_entity ON customer_activity_log(entity_type, entity_id);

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
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();