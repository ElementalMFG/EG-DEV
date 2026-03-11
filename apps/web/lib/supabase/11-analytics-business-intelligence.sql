-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 11: Analytics & Business Intelligence
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Comprehensive daily analytics with AI search tracking
CREATE TABLE analytics_daily (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
CREATE INDEX idx_analytics_daily_date ON analytics_daily(date DESC);
CREATE INDEX idx_analytics_daily_traffic ON analytics_daily(page_views DESC, unique_visitors DESC);
CREATE INDEX idx_analytics_daily_conversions ON analytics_daily(leads_generated DESC, revenue_total DESC);
CREATE INDEX idx_analytics_daily_ai_search ON analytics_daily(ai_search_referrals DESC, llm_recommendation_clicks DESC);

CREATE INDEX idx_competitor_analysis_domain ON competitor_analysis(domain);
CREATE INDEX idx_competitor_analysis_position ON competitor_analysis(market_position, estimated_market_share DESC);
CREATE INDEX idx_competitor_analysis_llmo ON competitor_analysis(llmo_score_comparison DESC, ai_assistant_visibility_score DESC);
CREATE INDEX idx_competitor_analysis_threat ON competitor_analysis(threat_level, last_analyzed DESC);
CREATE INDEX idx_competitor_analysis_next_analysis ON competitor_analysis(next_analysis_date) WHERE next_analysis_date IS NOT NULL;

CREATE INDEX idx_business_metrics_timestamp ON business_metrics_realtime(timestamp DESC);

CREATE INDEX idx_seo_performance_date ON seo_performance_daily(date DESC);
CREATE INDEX idx_seo_performance_rankings ON seo_performance_daily(keywords_top_3 DESC, featured_snippets_won DESC);
CREATE INDEX idx_seo_performance_ai ON seo_performance_daily(ai_search_mentions DESC, llm_recommendations DESC);

CREATE INDEX idx_customer_journey_date ON customer_journey_analytics(date DESC);
CREATE INDEX idx_customer_journey_conversions ON customer_journey_analytics(visitors_to_leads DESC, leads_to_customers DESC);

-- Add updated_at triggers
CREATE TRIGGER update_analytics_daily_updated_at
    BEFORE UPDATE ON analytics_daily
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_competitor_analysis_updated_at
    BEFORE UPDATE ON competitor_analysis
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();