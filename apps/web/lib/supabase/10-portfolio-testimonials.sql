-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 10: Portfolio & Testimonials
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Comprehensive portfolio project management with media and SEO
CREATE TABLE portfolio_projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    project_success_rating INTEGER CHECK (project_success_rating >= 1 AND project_success <= 10),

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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
CREATE INDEX idx_portfolio_projects_status ON portfolio_projects(status, is_public);
CREATE INDEX idx_portfolio_projects_featured ON portfolio_projects(featured, featured_order) WHERE featured = TRUE;
CREATE INDEX idx_portfolio_projects_type ON portfolio_projects(project_type, project_category);
CREATE INDEX idx_portfolio_projects_client ON portfolio_projects(client_company, client_name);
CREATE INDEX idx_portfolio_projects_date ON portfolio_projects(project_start_date DESC, event_date DESC);
CREATE INDEX idx_portfolio_projects_performance ON portfolio_projects(client_rating DESC, project_success_rating DESC);
CREATE INDEX idx_portfolio_projects_seo ON portfolio_projects(seo_optimized, view_count DESC);

CREATE INDEX idx_testimonials_status ON testimonials(status, moderated_at DESC);
CREATE INDEX idx_testimonials_featured ON testimonials(featured, overall_rating DESC) WHERE featured = TRUE;
CREATE INDEX idx_testimonials_project ON testimonials(project_id) WHERE project_id IS NOT NULL;
CREATE INDEX idx_testimonials_rating ON testimonials(overall_rating DESC, created_at DESC);
CREATE INDEX idx_testimonials_approval ON testimonials(marketing_approved, social_media_approved);
CREATE INDEX idx_testimonials_verification ON testimonials(verified, verification_date DESC) WHERE verified = TRUE;

CREATE INDEX idx_project_media_project ON project_media(project_id, media_type);
CREATE INDEX idx_project_media_type ON project_media(media_type, media_category);
CREATE INDEX idx_project_media_primary ON project_media(project_id, is_primary) WHERE is_primary = TRUE;
CREATE INDEX idx_project_media_approval ON project_media(approved_for_portfolio, approved_for_marketing);
CREATE INDEX idx_project_media_processing ON project_media(processing_status, created_at DESC);

CREATE INDEX idx_project_timeline_project ON project_timeline(project_id, planned_date);
CREATE INDEX idx_project_timeline_status ON project_timeline(status, actual_date DESC);
CREATE INDEX idx_project_timeline_type ON project_timeline(milestone_type, planned_date);

-- Add updated_at triggers
CREATE TRIGGER update_portfolio_projects_updated_at
    BEFORE UPDATE ON portfolio_projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_testimonials_updated_at
    BEFORE UPDATE ON testimonials
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();