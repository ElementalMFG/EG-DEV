-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 13: Customer Preferences & Media Management
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Comprehensive customer preferences for notification control and personalization
CREATE TABLE customer_preferences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
CREATE INDEX idx_customer_preferences_customer ON customer_preferences(customer_id);
CREATE INDEX idx_customer_preferences_updated ON customer_preferences(updated_at DESC);

CREATE INDEX idx_media_files_category ON media_files(category, entity_type);
CREATE INDEX idx_media_files_entity ON media_files(entity_type, entity_id) WHERE entity_id IS NOT NULL;
CREATE INDEX idx_media_files_type ON media_files(media_type, file_type);
CREATE INDEX idx_media_files_ai ON media_files(ai_generated, ai_analyzed);
CREATE INDEX idx_media_files_processing ON media_files(processing_status, created_at DESC);
CREATE INDEX idx_media_files_uploaded_by ON media_files(uploaded_by, created_at DESC) WHERE uploaded_by IS NOT NULL;
CREATE INDEX idx_media_files_approved ON media_files(approved_for_use, approval_date DESC);
CREATE INDEX idx_media_files_moderation ON media_files(moderation_status, moderated_at DESC);
CREATE INDEX idx_media_files_expires ON media_files(expires_at) WHERE expires_at IS NOT NULL;

CREATE INDEX idx_media_thumbnails_media ON media_thumbnails(media_id, size_name);
CREATE INDEX idx_media_thumbnails_size ON media_thumbnails(size_name, format);

CREATE INDEX idx_media_collections_type ON media_collections(collection_type, is_public);
CREATE INDEX idx_media_collections_parent ON media_collections(parent_collection_id, sort_order) WHERE parent_collection_id IS NOT NULL;
CREATE INDEX idx_media_collections_featured ON media_collections(is_featured, view_count DESC) WHERE is_featured = TRUE;

CREATE INDEX idx_media_collection_items_collection ON media_collection_items(collection_id, sort_order);
CREATE INDEX idx_media_collection_items_media ON media_collection_items(media_id);

CREATE INDEX idx_media_usage_analytics_media_date ON media_usage_analytics(media_id, date DESC);
CREATE INDEX idx_media_usage_analytics_date ON media_usage_analytics(date DESC);

-- Add updated_at triggers
CREATE TRIGGER update_customer_preferences_updated_at
    BEFORE UPDATE ON customer_preferences
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_media_files_updated_at
    BEFORE UPDATE ON media_files
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_media_collections_updated_at
    BEFORE UPDATE ON media_collections
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();