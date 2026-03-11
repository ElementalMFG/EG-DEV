-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 4: Equipment Rental Management
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Rental contracts with comprehensive lifecycle management
CREATE TABLE rentals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Customer and Order Information
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    order_id UUID REFERENCES orders(id) ON DELETE SET NULL,

    -- Rental Identification
    rental_number TEXT UNIQUE NOT NULL,
    rental_type TEXT DEFAULT 'standard' CHECK (rental_type IN ('standard', 'long_term', 'try_before_buy', 'subscription')),

    -- Rental Status Lifecycle
    status TEXT DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'prepared', 'picked_up', 'active', 'returned', 'overdue', 'cancelled', 'completed')),

    -- Rental Period
    rental_start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    rental_end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    actual_pickup_date TIMESTAMP WITH TIME ZONE,
    actual_return_date TIMESTAMP WITH TIME ZONE,
    extension_end_date TIMESTAMP WITH TIME ZONE,

    -- Financial Information
    subtotal DECIMAL(10,2) NOT NULL,
    tax_amount DECIMAL(10,2) DEFAULT 0.00,
    deposit_amount DECIMAL(10,2) DEFAULT 0.00,
    total_rental_cost DECIMAL(10,2) NOT NULL,
    late_fees DECIMAL(10,2) DEFAULT 0.00,
    damage_fees DECIMAL(10,2) DEFAULT 0.00,
    cleaning_fees DECIMAL(10,2) DEFAULT 0.00,
    extension_fees DECIMAL(10,2) DEFAULT 0.00,

    -- Deposit Management
    deposit_paid BOOLEAN DEFAULT FALSE,
    deposit_payment_id UUID REFERENCES payments(id),
    deposit_returned BOOLEAN DEFAULT FALSE,
    deposit_return_amount DECIMAL(10,2) DEFAULT 0.00,
    deposit_return_date TIMESTAMP WITH TIME ZONE,
    deposit_return_reason TEXT,

    -- Address Information
    pickup_address JSONB,
    return_address JSONB,
    delivery_method TEXT CHECK (delivery_method IN ('pickup', 'delivery', 'customer_pickup')),

    -- Delivery and Logistics
    delivery_fee DECIMAL(10,2) DEFAULT 0.00,
    pickup_fee DECIMAL(10,2) DEFAULT 0.00,
    delivery_window_start TIMESTAMP WITH TIME ZONE,
    delivery_window_end TIMESTAMP WITH TIME ZONE,
    pickup_window_start TIMESTAMP WITH TIME ZONE,
    pickup_window_end TIMESTAMP WITH TIME ZONE,

    -- Communication and Instructions
    special_instructions TEXT,
    setup_instructions TEXT,
    customer_notes TEXT,
    internal_notes TEXT,

    -- Staff Assignment
    assigned_tech_id UUID, -- Will reference admin_users(id)
    delivery_driver_id UUID, -- Will reference admin_users(id)

    -- Contract and Legal
    contract_signed BOOLEAN DEFAULT FALSE,
    contract_signed_date TIMESTAMP WITH TIME ZONE,
    contract_url TEXT,
    liability_waiver_signed BOOLEAN DEFAULT FALSE,

    -- Risk Assessment
    risk_level TEXT DEFAULT 'low' CHECK (risk_level IN ('low', 'medium', 'high')),
    security_deposit_required BOOLEAN DEFAULT TRUE,
    additional_insurance_required BOOLEAN DEFAULT FALSE,

    -- Quality Assurance
    pre_rental_inspection BOOLEAN DEFAULT FALSE,
    post_rental_inspection BOOLEAN DEFAULT FALSE,
    cleaning_required BOOLEAN DEFAULT FALSE,
    maintenance_required BOOLEAN DEFAULT FALSE,

    -- Analytics and Tracking
    booking_source TEXT DEFAULT 'website' CHECK (booking_source IN ('website', 'phone', 'email', 'walk_in', 'referral')),
    referral_source TEXT,

    -- Extension Management
    extension_count INTEGER DEFAULT 0,
    max_extensions INTEGER DEFAULT 3,
    auto_extension_enabled BOOLEAN DEFAULT FALSE,

    -- Cancellation
    cancelled_by TEXT CHECK (cancelled_by IN ('customer', 'admin', 'system')),
    cancellation_reason TEXT,
    cancellation_fee DECIMAL(10,2) DEFAULT 0.00,
    cancelled_at TIMESTAMP WITH TIME ZONE
);

-- Detailed rental item tracking with condition management
CREATE TABLE rental_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Rental and Equipment Association
    rental_id UUID NOT NULL REFERENCES rentals(id) ON DELETE CASCADE,
    equipment_id UUID, -- Will reference equipment(id) after creation

    -- Item Information
    item_name TEXT NOT NULL, -- Snapshot at time of rental
    item_model TEXT,
    item_sku TEXT,
    serial_number TEXT,

    -- Quantity Management
    quantity_requested INTEGER NOT NULL CHECK (quantity_requested > 0),
    quantity_allocated INTEGER DEFAULT 0,
    quantity_delivered INTEGER DEFAULT 0,
    quantity_returned INTEGER DEFAULT 0,
    quantity_missing INTEGER DEFAULT 0,
    quantity_damaged INTEGER DEFAULT 0,

    -- Pricing
    daily_rate DECIMAL(10,2) NOT NULL,
    weekly_rate DECIMAL(10,2),
    monthly_rate DECIMAL(10,2),
    total_item_cost DECIMAL(10,2) NOT NULL,

    -- Condition Tracking
    condition_out TEXT DEFAULT 'excellent' CHECK (condition_out IN ('excellent', 'good', 'fair', 'poor', 'needs_repair')),
    condition_in TEXT CHECK (condition_in IN ('excellent', 'good', 'fair', 'poor', 'damaged', 'missing')),
    condition_out_notes TEXT,
    condition_in_notes TEXT,

    -- Damage Assessment
    damage_reported BOOLEAN DEFAULT FALSE,
    damage_assessment JSONB DEFAULT '{}',
    damage_photos TEXT[] DEFAULT '{}',
    damage_repair_cost DECIMAL(10,2) DEFAULT 0.00,

    -- Replacement and Insurance
    replacement_cost DECIMAL(10,2),
    insured_value DECIMAL(10,2),
    insurance_claim_filed BOOLEAN DEFAULT FALSE,
    insurance_claim_number TEXT,

    -- Asset Tracking
    asset_tag TEXT,
    barcode TEXT,
    rfid_tag TEXT,

    -- Inspection Records
    pre_rental_inspection_by UUID, -- Will reference admin_users(id)
    pre_rental_inspection_date TIMESTAMP WITH TIME ZONE,
    pre_rental_inspection_notes TEXT,

    post_rental_inspection_by UUID, -- Will reference admin_users(id)
    post_rental_inspection_date TIMESTAMP WITH TIME ZONE,
    post_rental_inspection_notes TEXT,

    -- Maintenance and Cleaning
    cleaning_required BOOLEAN DEFAULT FALSE,
    maintenance_required BOOLEAN DEFAULT FALSE,
    cleaning_completed_date TIMESTAMP WITH TIME ZONE,
    maintenance_completed_date TIMESTAMP WITH TIME ZONE,

    -- Accessories and Components
    accessories_included JSONB DEFAULT '{}',
    accessories_returned JSONB DEFAULT '{}',
    missing_accessories TEXT[],

    -- Usage Tracking
    usage_hours DECIMAL(8,2) DEFAULT 0.00,
    usage_meter_out INTEGER,
    usage_meter_in INTEGER,

    -- Quality Control
    item_status TEXT DEFAULT 'ready' CHECK (item_status IN ('ready', 'out', 'returned', 'damaged', 'cleaning', 'maintenance', 'retired')),
    next_maintenance_date DATE,
    last_calibration_date DATE
);

-- Rental availability and scheduling
CREATE TABLE rental_availability (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    equipment_id UUID NOT NULL, -- Will reference equipment(id)

    -- Availability Period
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,

    -- Quantity Available
    total_quantity INTEGER NOT NULL DEFAULT 1,
    available_quantity INTEGER NOT NULL DEFAULT 1,
    reserved_quantity INTEGER DEFAULT 0,
    maintenance_quantity INTEGER DEFAULT 0,

    -- Pricing Override
    special_rate DECIMAL(10,2),
    rate_reason TEXT,

    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    notes TEXT,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    CONSTRAINT valid_date_range CHECK (end_date >= start_date),
    CONSTRAINT valid_quantities CHECK (
        available_quantity + reserved_quantity + maintenance_quantity <= total_quantity
    )
);

-- Rental extensions and modifications
CREATE TABLE rental_extensions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    rental_id UUID NOT NULL REFERENCES rentals(id) ON DELETE CASCADE,

    -- Extension Details
    original_end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    new_end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    extension_days INTEGER NOT NULL,

    -- Financial Impact
    extension_cost DECIMAL(10,2) NOT NULL,
    payment_required DECIMAL(10,2) NOT NULL,
    payment_id UUID REFERENCES payments(id),

    -- Authorization
    requested_by UUID REFERENCES customers(id),
    approved_by UUID, -- Will reference admin_users(id)
    approved_at TIMESTAMP WITH TIME ZONE,

    -- Status
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'auto_approved')),
    rejection_reason TEXT,

    -- Tracking
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    CONSTRAINT valid_extension CHECK (new_end_date > original_end_date)
);

-- Late return tracking and fee management
CREATE TABLE rental_late_returns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    rental_id UUID NOT NULL REFERENCES rentals(id) ON DELETE CASCADE,

    -- Late Return Details
    due_date TIMESTAMP WITH TIME ZONE NOT NULL,
    actual_return_date TIMESTAMP WITH TIME ZONE,
    days_late INTEGER NOT NULL,

    -- Fee Calculation
    daily_late_fee DECIMAL(10,2) NOT NULL,
    total_late_fee DECIMAL(10,2) NOT NULL,
    grace_period_days INTEGER DEFAULT 0,

    -- Payment and Resolution
    late_fee_waived BOOLEAN DEFAULT FALSE,
    waiver_reason TEXT,
    waived_by UUID, -- Will reference admin_users(id)
    waived_at TIMESTAMP WITH TIME ZONE,

    payment_id UUID REFERENCES payments(id),

    -- Communication
    notice_sent BOOLEAN DEFAULT FALSE,
    notice_sent_date TIMESTAMP WITH TIME ZONE,
    customer_contacted BOOLEAN DEFAULT FALSE,
    contact_method TEXT,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Equipment maintenance scheduling triggered by rentals
CREATE TABLE rental_maintenance_schedules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    equipment_id UUID NOT NULL, -- Will reference equipment(id)

    -- Schedule Information
    maintenance_type TEXT NOT NULL CHECK (maintenance_type IN ('preventive', 'corrective', 'calibration', 'safety_inspection')),
    frequency_days INTEGER NOT NULL,
    last_maintenance_date DATE,
    next_maintenance_date DATE NOT NULL,

    -- Trigger Rules
    usage_hours_trigger INTEGER DEFAULT 0,
    rental_count_trigger INTEGER DEFAULT 0,

    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    maintenance_window_hours INTEGER DEFAULT 24,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add comprehensive comments
COMMENT ON TABLE rentals IS 'Comprehensive rental lifecycle management with deposits and extensions';
COMMENT ON TABLE rental_items IS 'Detailed item-level tracking with condition and damage assessment';
COMMENT ON TABLE rental_availability IS 'Equipment availability scheduling and quantity management';
COMMENT ON TABLE rental_extensions IS 'Rental extension requests and approvals with financial tracking';
COMMENT ON TABLE rental_late_returns IS 'Late return tracking with automated fee calculation';
COMMENT ON TABLE rental_maintenance_schedules IS 'Preventive maintenance scheduling based on rental usage';

-- Create essential indexes for performance
CREATE INDEX idx_rentals_customer ON rentals(customer_id);
CREATE INDEX idx_rentals_order ON rentals(order_id);
CREATE INDEX idx_rentals_number ON rentals(rental_number);
CREATE INDEX idx_rentals_status ON rentals(status);
CREATE INDEX idx_rentals_dates ON rentals(rental_start_date, rental_end_date);
CREATE INDEX idx_rentals_pickup_date ON rentals(actual_pickup_date) WHERE actual_pickup_date IS NOT NULL;
CREATE INDEX idx_rentals_return_date ON rentals(actual_return_date) WHERE actual_return_date IS NOT NULL;
CREATE INDEX idx_rentals_overdue ON rentals(rental_end_date, status) WHERE status IN ('active', 'picked_up');

CREATE INDEX idx_rental_items_rental ON rental_items(rental_id);
CREATE INDEX idx_rental_items_equipment ON rental_items(equipment_id) WHERE equipment_id IS NOT NULL;
CREATE INDEX idx_rental_items_serial ON rental_items(serial_number) WHERE serial_number IS NOT NULL;
CREATE INDEX idx_rental_items_status ON rental_items(item_status);
CREATE INDEX idx_rental_items_condition ON rental_items(condition_in) WHERE condition_in IS NOT NULL;

CREATE INDEX idx_rental_availability_equipment ON rental_availability(equipment_id);
CREATE INDEX idx_rental_availability_dates ON rental_availability(start_date, end_date);
CREATE INDEX idx_rental_availability_active ON rental_availability(equipment_id, is_active) WHERE is_active = TRUE;

CREATE INDEX idx_rental_extensions_rental ON rental_extensions(rental_id);
CREATE INDEX idx_rental_extensions_status ON rental_extensions(status, created_at DESC);

CREATE INDEX idx_rental_late_returns_rental ON rental_late_returns(rental_id);
CREATE INDEX idx_rental_late_returns_due_date ON rental_late_returns(due_date);

CREATE INDEX idx_rental_maintenance_equipment ON rental_maintenance_schedules(equipment_id);
CREATE INDEX idx_rental_maintenance_next_date ON rental_maintenance_schedules(next_maintenance_date) WHERE is_active = TRUE;

-- Add updated_at triggers
CREATE TRIGGER update_rentals_updated_at
    BEFORE UPDATE ON rentals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_rental_items_updated_at
    BEFORE UPDATE ON rental_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_rental_availability_updated_at
    BEFORE UPDATE ON rental_availability
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_rental_maintenance_updated_at
    BEFORE UPDATE ON rental_maintenance_schedules
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();