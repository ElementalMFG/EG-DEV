-- Maximum PostgreSQL Extensions for Enhanced Capabilities
-- This script enables all required extensions for the EG Sound and Lighting platform

-- Core extensions for maximum database functionality
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";      -- UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";       -- Encryption and security
CREATE EXTENSION IF NOT EXISTS "pg_trgm";        -- Fuzzy text search
CREATE EXTENSION IF NOT EXISTS "unaccent";       -- International search
CREATE EXTENSION IF NOT EXISTS "btree_gin";      -- Multi-column indexing
CREATE EXTENSION IF NOT EXISTS "btree_gist";     -- Advanced indexing

-- pgvector for AI embeddings (critical for business automation)
CREATE EXTENSION IF NOT EXISTS "vector";

-- Advanced search configuration for LLMO optimization
CREATE TEXT SEARCH CONFIGURATION IF NOT EXISTS english_unaccent (COPY = english);
ALTER TEXT SEARCH CONFIGURATION english_unaccent
    ALTER MAPPING FOR word, asciiword WITH unaccent, english_stem;

-- Performance optimization functions
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Business intelligence helper functions
CREATE OR REPLACE FUNCTION calculate_customer_tier(customer_id UUID)
RETURNS TEXT AS $$
DECLARE
    total_spent DECIMAL;
    order_count INTEGER;
BEGIN
    SELECT COALESCE(SUM(total_amount), 0), COUNT(*)
    INTO total_spent, order_count
    FROM orders
    WHERE customer_id = calculate_customer_tier.customer_id
    AND status = 'completed';

    IF total_spent >= 200000 AND order_count >= 50 THEN RETURN 'enterprise';
    ELSIF total_spent >= 75000 AND order_count >= 25 THEN RETURN 'vip';
    ELSIF total_spent >= 25000 AND order_count >= 10 THEN RETURN 'dealer';
    ELSIF total_spent >= 5000 AND order_count >= 3 THEN RETURN 'contractor';
    ELSE RETURN 'retail';
    END IF;
END;
$$ LANGUAGE plpgsql;

-- Create basic admin users table for initial auth setup
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL DEFAULT 'viewer',
    permissions TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login TIMESTAMP WITH TIME ZONE
);

-- Enable RLS on admin_users
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Create trigger for updated_at
CREATE TRIGGER update_admin_users_updated_at
    BEFORE UPDATE ON admin_users
    FOR EACH ROW
    EXECUTE FUNCTION update_modified_column();