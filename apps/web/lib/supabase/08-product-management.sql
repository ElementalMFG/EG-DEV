-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 8: Product Management
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Comprehensive equipment catalog with AI optimization and LLMO
CREATE TABLE equipment (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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

-- Equipment categories with hierarchical structure
CREATE TABLE equipment_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Category Information
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,

    -- Hierarchy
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

-- Product attributes for flexible specifications
CREATE TABLE product_attributes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
CREATE INDEX idx_equipment_category ON equipment(category, is_active);
CREATE INDEX idx_equipment_availability ON equipment(availability_status, is_active);
CREATE INDEX idx_equipment_pricing ON equipment(rental_price_daily, sale_price) WHERE is_active = TRUE;
CREATE INDEX idx_equipment_featured ON equipment(is_featured, view_count DESC) WHERE is_featured = TRUE;
CREATE INDEX idx_equipment_brand ON equipment(brand, model);
CREATE INDEX idx_equipment_inventory ON equipment(available_quantity, reorder_point);
CREATE INDEX idx_equipment_maintenance ON equipment(next_maintenance_date) WHERE next_maintenance_date IS NOT NULL;
CREATE INDEX idx_equipment_slug ON equipment(slug) WHERE is_active = TRUE;

CREATE INDEX idx_services_category ON services(category, is_active);
CREATE INDEX idx_services_pricing ON services(pricing_model, base_price);
CREATE INDEX idx_services_availability ON services(is_available, requires_booking);
CREATE INDEX idx_services_featured ON services(is_featured, booking_count DESC) WHERE is_featured = TRUE;
CREATE INDEX idx_services_slug ON services(slug) WHERE is_active = TRUE;

CREATE INDEX idx_equipment_categories_parent ON equipment_categories(parent_category_id, sort_order);
CREATE INDEX idx_equipment_categories_active ON equipment_categories(is_active, is_visible, sort_order);

CREATE INDEX idx_product_attributes_category ON product_attributes(category_id, display_order);
CREATE INDEX idx_product_attributes_filterable ON product_attributes(is_filterable, category_id) WHERE is_filterable = TRUE;

CREATE INDEX idx_equipment_attribute_values_equipment ON equipment_attribute_values(equipment_id);
CREATE INDEX idx_equipment_attribute_values_attribute ON equipment_attribute_values(attribute_id);
CREATE INDEX idx_equipment_attribute_values_text ON equipment_attribute_values(attribute_id, text_value) WHERE text_value IS NOT NULL;
CREATE INDEX idx_equipment_attribute_values_number ON equipment_attribute_values(attribute_id, number_value) WHERE number_value IS NOT NULL;

CREATE INDEX idx_equipment_bundles_active ON equipment_bundles(is_active, valid_from, valid_until);
CREATE INDEX idx_equipment_bundles_featured ON equipment_bundles(is_featured, order_count DESC) WHERE is_featured = TRUE;

CREATE INDEX idx_equipment_bundle_items_bundle ON equipment_bundle_items(bundle_id, display_order);
CREATE INDEX idx_equipment_bundle_items_equipment ON equipment_bundle_items(equipment_id);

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
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();