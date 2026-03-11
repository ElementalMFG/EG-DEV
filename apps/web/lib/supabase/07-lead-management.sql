-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 7: Lead Management & CRM
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Comprehensive lead management with AI qualification and LLMO optimization
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_leads_status ON leads(status, priority);
CREATE INDEX idx_leads_score ON leads(lead_score DESC, qualification_status);
CREATE INDEX idx_leads_assigned ON leads(assigned_to, status) WHERE assigned_to IS NOT NULL;
CREATE INDEX idx_leads_source ON leads(source, created_at DESC);
CREATE INDEX idx_leads_follow_up ON leads(next_follow_up) WHERE next_follow_up IS NOT NULL;
CREATE INDEX idx_leads_converted ON leads(converted_to_customer, converted_at) WHERE converted_to_customer = TRUE;
CREATE INDEX idx_leads_location ON leads(city, state, country);

CREATE INDEX idx_email_sequences_type ON email_sequences(sequence_type, is_active);
CREATE INDEX idx_email_sequences_step ON email_sequences(sequence_name, step_number);
CREATE INDEX idx_email_sequences_performance ON email_sequences(conversion_rate DESC, open_rate DESC) WHERE is_active = TRUE;

CREATE INDEX idx_lead_email_sequences_lead ON lead_email_sequences(lead_id, status);
CREATE INDEX idx_lead_email_sequences_sequence ON lead_email_sequences(sequence_id, status);
CREATE INDEX idx_lead_email_sequences_next_email ON lead_email_sequences(next_email_scheduled_at) WHERE status = 'active';

CREATE INDEX idx_appointments_lead ON appointments(lead_id) WHERE lead_id IS NOT NULL;
CREATE INDEX idx_appointments_customer ON appointments(customer_id) WHERE customer_id IS NOT NULL;
CREATE INDEX idx_appointments_scheduled ON appointments(scheduled_start, status);
CREATE INDEX idx_appointments_assigned ON appointments(assigned_to, scheduled_start) WHERE assigned_to IS NOT NULL;
CREATE INDEX idx_appointments_status ON appointments(status, appointment_type);
CREATE INDEX idx_appointments_reminders ON appointments(reminder_sent, scheduled_start) WHERE reminder_sent = FALSE;

CREATE INDEX idx_inquiry_types_category ON inquiry_types(category, is_active);
CREATE INDEX idx_inquiry_types_active ON inquiry_types(is_active, display_order) WHERE is_active = TRUE;

CREATE INDEX idx_google_integrations_user ON google_integrations(google_user_id, integration_type);
CREATE INDEX idx_google_integrations_admin ON google_integrations(admin_user_id) WHERE admin_user_id IS NOT NULL;
CREATE INDEX idx_google_integrations_status ON google_integrations(status, integration_type);
CREATE INDEX idx_google_integrations_sync ON google_integrations(sync_enabled, last_sync_at) WHERE sync_enabled = TRUE;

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
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();