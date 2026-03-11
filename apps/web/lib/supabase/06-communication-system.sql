-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 6: Communication System
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Email templates with dynamic content and A/B testing
CREATE TABLE email_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
CREATE INDEX idx_email_templates_category ON email_templates(category, active);
CREATE INDEX idx_email_templates_type ON email_templates(template_type);
CREATE INDEX idx_email_templates_ab_test ON email_templates(ab_test_name, ab_variant) WHERE is_ab_test = TRUE;
CREATE INDEX idx_email_templates_performance ON email_templates(open_rate DESC, click_rate DESC) WHERE active = TRUE;

CREATE INDEX idx_notification_queue_status ON notification_queue(status, priority, scheduled_at);
CREATE INDEX idx_notification_queue_recipient ON notification_queue(recipient_type, recipient_id);
CREATE INDEX idx_notification_queue_channel ON notification_queue(channel, status);
CREATE INDEX idx_notification_queue_retry ON notification_queue(retry_after) WHERE retry_after IS NOT NULL;
CREATE INDEX idx_notification_queue_batch ON notification_queue(batch_id) WHERE batch_id IS NOT NULL;

CREATE INDEX idx_communication_logs_customer ON communication_logs(customer_id, created_at DESC);
CREATE INDEX idx_communication_logs_channel ON communication_logs(channel, direction, created_at DESC);
CREATE INDEX idx_communication_logs_status ON communication_logs(status, read_status);
CREATE INDEX idx_communication_logs_followup ON communication_logs(requires_followup, followup_date) WHERE requires_followup = TRUE;
CREATE INDEX idx_communication_logs_assigned ON communication_logs(assigned_to, status) WHERE assigned_to IS NOT NULL;

CREATE INDEX idx_sms_logs_customer ON sms_logs(customer_id, created_at DESC);
CREATE INDEX idx_sms_logs_number ON sms_logs(to_number, created_at DESC);
CREATE INDEX idx_sms_logs_status ON sms_logs(status, created_at DESC);
CREATE INDEX idx_sms_logs_provider ON sms_logs(provider_name, provider_message_id);

CREATE INDEX idx_email_campaigns_status ON email_campaigns(status, scheduled_at);
CREATE INDEX idx_email_campaigns_type ON email_campaigns(campaign_type, created_at DESC);
CREATE INDEX idx_email_campaigns_performance ON email_campaigns(open_rate DESC, click_rate DESC) WHERE status = 'sent';

-- Add updated_at triggers
CREATE TRIGGER update_email_templates_updated_at
    BEFORE UPDATE ON email_templates
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_notification_queue_updated_at
    BEFORE UPDATE ON notification_queue
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_email_campaigns_updated_at
    BEFORE UPDATE ON email_campaigns
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();