-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 9: Content & SEO Management
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Blog posts with comprehensive AI search optimization and LLMO
CREATE TABLE blog_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
CREATE INDEX idx_blog_posts_status ON blog_posts(status, published_at DESC);
CREATE INDEX idx_blog_posts_author ON blog_posts(author_id, published_at DESC) WHERE author_id IS NOT NULL;
CREATE INDEX idx_blog_posts_category ON blog_posts(category, published_at DESC) WHERE category IS NOT NULL;
CREATE INDEX idx_blog_posts_llmo ON blog_posts(llmo_optimized, llm_recommendation_score DESC) WHERE llmo_optimized = TRUE;
CREATE INDEX idx_blog_posts_performance ON blog_posts(view_count DESC, lead_generation_count DESC) WHERE status = 'published';
CREATE INDEX idx_blog_posts_seo ON blog_posts(google_ranking, perplexity_ranking) WHERE status = 'published';

CREATE INDEX idx_seo_keywords_keyword ON seo_keywords(keyword);
CREATE INDEX idx_seo_keywords_ranking ON seo_keywords(current_ranking, target_ranking);
CREATE INDEX idx_seo_keywords_llmo ON seo_keywords(llmo_optimization_score DESC, llm_recommendation_score DESC);
CREATE INDEX idx_seo_keywords_ai_rankings ON seo_keywords(perplexity_ranking, searchgpt_ranking, claude_search_ranking);
CREATE INDEX idx_seo_keywords_monitoring ON seo_keywords(monitoring_active, last_ranking_check) WHERE monitoring_active = TRUE;
CREATE INDEX idx_seo_keywords_business_value ON seo_keywords(business_value_score DESC, opportunity_score DESC);

CREATE INDEX idx_backlink_opportunities_domain ON backlink_opportunities(domain);
CREATE INDEX idx_backlink_opportunities_status ON backlink_opportunities(status, priority_level DESC);
CREATE INDEX idx_backlink_opportunities_authority ON backlink_opportunities(domain_authority DESC, page_authority DESC);
CREATE INDEX idx_backlink_opportunities_type ON backlink_opportunities(opportunity_type, status);
CREATE INDEX idx_backlink_opportunities_contact ON backlink_opportunities(first_contact_date, last_contact_date) WHERE status IN ('contacted', 'follow_up');

CREATE INDEX idx_content_analytics_date ON content_analytics(date DESC, content_type);
CREATE INDEX idx_content_analytics_content ON content_analytics(content_type, content_id, date DESC);
CREATE INDEX idx_content_analytics_performance ON content_analytics(page_views DESC, leads_generated DESC, date DESC);

CREATE INDEX idx_seo_audits_date ON seo_audits(audit_date DESC, audit_type);
CREATE INDEX idx_seo_audits_score ON seo_audits(overall_score DESC, audit_date DESC);
CREATE INDEX idx_seo_audits_next ON seo_audits(next_audit_date) WHERE next_audit_date IS NOT NULL;

-- Add updated_at triggers
CREATE TRIGGER update_blog_posts_updated_at
    BEFORE UPDATE ON blog_posts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_seo_keywords_updated_at
    BEFORE UPDATE ON seo_keywords
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_backlink_opportunities_updated_at
    BEFORE UPDATE ON backlink_opportunities
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();