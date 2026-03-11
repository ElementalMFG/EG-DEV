-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 5: CRM & Customer Relationship
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Customer wishlists with availability notifications
CREATE TABLE customer_wishlists (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
CREATE INDEX idx_customer_wishlists_customer ON customer_wishlists(customer_id);
CREATE INDEX idx_customer_wishlists_equipment ON customer_wishlists(equipment_id) WHERE equipment_id IS NOT NULL;
CREATE INDEX idx_customer_wishlists_service ON customer_wishlists(service_id) WHERE service_id IS NOT NULL;
CREATE INDEX idx_customer_wishlists_priority ON customer_wishlists(customer_id, priority, sort_order);
CREATE INDEX idx_customer_wishlists_notify ON customer_wishlists(notify_when_available) WHERE notify_when_available = TRUE;

CREATE INDEX idx_customer_notifications_customer ON customer_notifications(customer_id);
CREATE INDEX idx_customer_notifications_type ON customer_notifications(type, category);
CREATE INDEX idx_customer_notifications_unread ON customer_notifications(customer_id, read, created_at DESC) WHERE read = FALSE;
CREATE INDEX idx_customer_notifications_scheduled ON customer_notifications(scheduled_at) WHERE scheduled_at > NOW();
CREATE INDEX idx_customer_notifications_expires ON customer_notifications(expires_at) WHERE expires_at IS NOT NULL;

CREATE INDEX idx_customer_pricing_customer ON customer_pricing(customer_id);
CREATE INDEX idx_customer_pricing_equipment ON customer_pricing(equipment_id) WHERE equipment_id IS NOT NULL;
CREATE INDEX idx_customer_pricing_service ON customer_pricing(service_id) WHERE service_id IS NOT NULL;
CREATE INDEX idx_customer_pricing_category ON customer_pricing(category) WHERE category IS NOT NULL;
CREATE INDEX idx_customer_pricing_active ON customer_pricing(is_active, valid_from, valid_until) WHERE is_active = TRUE;

CREATE INDEX idx_loyalty_rewards_customer ON loyalty_rewards(customer_id);
CREATE INDEX idx_loyalty_rewards_tier ON loyalty_rewards(tier_level, points_balance DESC);
CREATE INDEX idx_loyalty_rewards_status ON loyalty_rewards(status);

CREATE INDEX idx_loyalty_transactions_customer ON loyalty_transactions(customer_id, created_at DESC);
CREATE INDEX idx_loyalty_transactions_loyalty ON loyalty_transactions(loyalty_rewards_id, created_at DESC);
CREATE INDEX idx_loyalty_transactions_type ON loyalty_transactions(transaction_type, created_at DESC);
CREATE INDEX idx_loyalty_transactions_expiry ON loyalty_transactions(expires_at) WHERE expires_at IS NOT NULL;

CREATE INDEX idx_customer_reviews_customer ON customer_reviews(customer_id);
CREATE INDEX idx_customer_reviews_equipment ON customer_reviews(equipment_id) WHERE equipment_id IS NOT NULL;
CREATE INDEX idx_customer_reviews_service ON customer_reviews(service_id) WHERE service_id IS NOT NULL;
CREATE INDEX idx_customer_reviews_rating ON customer_reviews(rating, created_at DESC);
CREATE INDEX idx_customer_reviews_status ON customer_reviews(status);
CREATE INDEX idx_customer_reviews_featured ON customer_reviews(featured, rating DESC) WHERE featured = TRUE;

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
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();