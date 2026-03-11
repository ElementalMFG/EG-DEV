-- ===========================================================================
-- EG Sound and Lighting Database Schema - Part 1: Extensions & AI Operations
-- Story 1.3: Complete Database Schema Implementation
-- ===========================================================================

-- Enable required extensions for AI operations and advanced features
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "unaccent";
CREATE EXTENSION IF NOT EXISTS "vector";

-- ===========================================================================
-- AI OPERATIONS INFRASTRUCTURE
-- ===========================================================================

-- AI embeddings storage for RAG and semantic search
-- Using 3072 dimensions for Gemini embeddings
CREATE TABLE embeddings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    content_id UUID NOT NULL,
    content_type TEXT NOT NULL CHECK (content_type IN ('equipment', 'blog_post', 'service', 'customer_query', 'lead_message', 'portfolio_project')),
    content_text TEXT NOT NULL,
    embedding vector(3072), -- Gemini embedding dimensions
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Generated content tracking for all AI operations
CREATE TABLE generated_content (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    content_type TEXT NOT NULL CHECK (content_type IN ('blog_post', 'product_description', 'social_media', 'email_content', 'image', 'video', 'audio', 'seo_copy', 'marketing_copy')),
    source_prompt TEXT NOT NULL,
    generated_content JSONB NOT NULL,
    model_used TEXT DEFAULT 'gemini-2.0-flash-exp',
    generation_metadata JSONB DEFAULT '{}',
    tokens_used INTEGER DEFAULT 0,
    cost_cents INTEGER DEFAULT 0,
    quality_score DECIMAL(3,2),
    approval_status TEXT DEFAULT 'pending' CHECK (approval_status IN ('pending', 'approved', 'rejected', 'published')),
    created_by UUID, -- Will reference admin_users(id) after that table is created
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    published_at TIMESTAMP WITH TIME ZONE
);

-- AI operation cost tracking for budget control
CREATE TABLE ai_operation_costs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    operation_type TEXT NOT NULL CHECK (operation_type IN ('embedding', 'generation', 'analysis', 'search', 'classification', 'moderation')),
    model_used TEXT DEFAULT 'gemini-2.0-flash-exp',
    tokens_input INTEGER DEFAULT 0,
    tokens_output INTEGER DEFAULT 0,
    cost_cents INTEGER NOT NULL,
    success BOOLEAN DEFAULT TRUE,
    metadata JSONB DEFAULT '{}',
    related_content_id UUID,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI processing queue for background operations
CREATE TABLE ai_processing_queue (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    operation_type TEXT NOT NULL,
    content_id UUID NOT NULL,
    content_type TEXT NOT NULL,
    priority INTEGER DEFAULT 5 CHECK (priority >= 1 AND priority <= 10),
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed', 'cancelled')),
    retry_count INTEGER DEFAULT 0,
    max_retries INTEGER DEFAULT 3,
    scheduled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    error_message TEXT,
    result JSONB DEFAULT '{}'
);

-- AI model performance tracking
CREATE TABLE ai_model_performance (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    model_name TEXT NOT NULL,
    operation_type TEXT NOT NULL,
    date DATE NOT NULL,
    total_operations INTEGER DEFAULT 0,
    successful_operations INTEGER DEFAULT 0,
    total_cost_cents INTEGER DEFAULT 0,
    total_tokens_input INTEGER DEFAULT 0,
    total_tokens_output INTEGER DEFAULT 0,
    avg_response_time_ms INTEGER DEFAULT 0,
    quality_score_avg DECIMAL(3,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(model_name, operation_type, date)
);

-- Comments for AI operations tables
COMMENT ON TABLE embeddings IS 'Vector embeddings for semantic search and RAG operations using Gemini';
COMMENT ON TABLE generated_content IS 'Tracks all AI-generated content with approval workflow';
COMMENT ON TABLE ai_operation_costs IS 'Cost tracking for all AI operations to manage budget';
COMMENT ON TABLE ai_processing_queue IS 'Background processing queue for AI operations';
COMMENT ON TABLE ai_model_performance IS 'Daily performance metrics for AI models';

-- Create initial indexes for AI operations
CREATE INDEX idx_embeddings_content_type ON embeddings(content_type);
CREATE INDEX idx_embeddings_content_id ON embeddings(content_id);
CREATE INDEX idx_embeddings_created_at ON embeddings(created_at DESC);

CREATE INDEX idx_generated_content_type_status ON generated_content(content_type, approval_status);
CREATE INDEX idx_generated_content_created_at ON generated_content(created_at DESC);

CREATE INDEX idx_ai_costs_operation_type ON ai_operation_costs(operation_type);
CREATE INDEX idx_ai_costs_model ON ai_operation_costs(model_used, created_at DESC);
CREATE INDEX idx_ai_costs_date ON ai_operation_costs(created_at::date);

CREATE INDEX idx_ai_queue_status ON ai_processing_queue(status, priority);
CREATE INDEX idx_ai_queue_scheduled ON ai_processing_queue(scheduled_at);

CREATE INDEX idx_ai_performance_model_date ON ai_model_performance(model_name, date DESC);