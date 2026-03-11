-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 3: E-Commerce & Transactions
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Shopping cart with support for both purchases and rentals
CREATE TABLE shopping_cart (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
CREATE INDEX idx_shopping_cart_customer ON shopping_cart(customer_id);
CREATE INDEX idx_shopping_cart_session ON shopping_cart(session_id) WHERE session_id IS NOT NULL;
CREATE INDEX idx_shopping_cart_updated ON shopping_cart(updated_at DESC);

CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_number ON orders(order_number);
CREATE INDEX idx_orders_status ON orders(status, payment_status, fulfillment_status);
CREATE INDEX idx_orders_created ON orders(created_at DESC);
CREATE INDEX idx_orders_type ON orders(order_type);

CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_equipment ON order_items(equipment_id) WHERE equipment_id IS NOT NULL;
CREATE INDEX idx_order_items_service ON order_items(service_id) WHERE service_id IS NOT NULL;
CREATE INDEX idx_order_items_status ON order_items(item_status);
CREATE INDEX idx_order_items_type ON order_items(item_type);

CREATE INDEX idx_payment_methods_customer ON payment_methods(customer_id);
CREATE INDEX idx_payment_methods_default ON payment_methods(customer_id, is_default) WHERE is_default = TRUE;
CREATE INDEX idx_payment_methods_stripe ON payment_methods(stripe_payment_method_id);

CREATE INDEX idx_payments_customer ON payments(customer_id);
CREATE INDEX idx_payments_order ON payments(order_id);
CREATE INDEX idx_payments_status ON payments(status, payment_type);
CREATE INDEX idx_payments_stripe_intent ON payments(stripe_payment_intent_id) WHERE stripe_payment_intent_id IS NOT NULL;
CREATE INDEX idx_payments_processed ON payments(processed_at DESC) WHERE processed_at IS NOT NULL;

CREATE INDEX idx_payment_attempts_payment ON payment_attempts(payment_id, attempt_number);
CREATE INDEX idx_payment_attempts_status ON payment_attempts(status, created_at DESC);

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
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();