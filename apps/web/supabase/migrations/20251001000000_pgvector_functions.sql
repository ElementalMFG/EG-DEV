-- ===========================================================================
-- pgvector Functions for RAG Semantic Search
-- Story 10.x: AI-Powered RAG System with Genkit
-- ===========================================================================

-- Enable pgvector extension (if not already enabled)
CREATE EXTENSION IF NOT EXISTS vector;

-- Update embeddings table to include proper fields for RAG system
ALTER TABLE embeddings
  ADD COLUMN IF NOT EXISTS collection TEXT,
  ADD COLUMN IF NOT EXISTS external_id TEXT,
  ADD COLUMN IF NOT EXISTS model TEXT DEFAULT 'text-embedding-004',
  ADD COLUMN IF NOT EXISTS dimensions INTEGER;

-- Create index on collection for faster filtering
CREATE INDEX IF NOT EXISTS idx_embeddings_collection ON embeddings(collection);
CREATE INDEX IF NOT EXISTS idx_embeddings_external_id ON embeddings(external_id);

-- Create vector similarity search index for cosine distance
-- Note: pgvector has a 2000-dimension limit for indexed searches
-- We skip the index here since we're using 3072 dimensions
-- Sequential scans will be used, which is acceptable for smaller datasets
-- For production scale, consider using dimensionality reduction or external vector DB
-- CREATE INDEX IF NOT EXISTS idx_embeddings_vector
--   ON embeddings
--   USING hnsw (embedding vector_cosine_ops)
--   WITH (m = 16, ef_construction = 64);

-- ===========================================================================
-- Embedding Similarity Search Function
-- ===========================================================================

CREATE OR REPLACE FUNCTION match_embeddings(
  query_embedding TEXT,
  match_collection TEXT,
  match_threshold FLOAT DEFAULT 0.7,
  match_count INT DEFAULT 10
)
RETURNS TABLE (
  id UUID,
  content TEXT,
  metadata JSONB,
  similarity FLOAT
)
LANGUAGE plpgsql
AS $$
DECLARE
  query_vector vector(3072);
BEGIN
  -- Parse the query embedding from JSON string to vector
  query_vector := query_embedding::vector(3072);

  RETURN QUERY
  SELECT
    embeddings.id,
    embeddings.content_text AS content,
    embeddings.metadata,
    1 - (embeddings.embedding <=> query_vector) AS similarity
  FROM embeddings
  WHERE embeddings.collection = match_collection
    AND embeddings.embedding IS NOT NULL
    AND 1 - (embeddings.embedding <=> query_vector) > match_threshold
  ORDER BY embeddings.embedding <=> query_vector
  LIMIT match_count;
END;
$$;

-- ===========================================================================
-- Batch Embedding Insert Function
-- ===========================================================================

CREATE OR REPLACE FUNCTION insert_embedding(
  p_content_id UUID,
  p_content_type TEXT,
  p_content_text TEXT,
  p_embedding vector(3072),
  p_collection TEXT,
  p_external_id TEXT DEFAULT NULL,
  p_metadata JSONB DEFAULT '{}'::jsonb,
  p_model TEXT DEFAULT 'text-embedding-004'
)
RETURNS UUID
LANGUAGE plpgsql
AS $$
DECLARE
  v_id UUID;
BEGIN
  INSERT INTO embeddings (
    content_id,
    content_type,
    content_text,
    embedding,
    collection,
    external_id,
    metadata,
    model,
    dimensions,
    created_at,
    updated_at
  ) VALUES (
    p_content_id,
    p_content_type,
    p_content_text,
    p_embedding,
    p_collection,
    p_external_id,
    p_metadata,
    p_model,
    array_length(p_embedding::float[], 1),
    NOW(),
    NOW()
  )
  RETURNING id INTO v_id;

  RETURN v_id;
END;
$$;

-- ===========================================================================
-- Delete Embeddings by Collection
-- ===========================================================================

CREATE OR REPLACE FUNCTION delete_embeddings_by_collection(
  p_collection TEXT
)
RETURNS INTEGER
LANGUAGE plpgsql
AS $$
DECLARE
  v_count INTEGER;
BEGIN
  DELETE FROM embeddings
  WHERE collection = p_collection;

  GET DIAGNOSTICS v_count = ROW_COUNT;
  RETURN v_count;
END;
$$;

-- ===========================================================================
-- Delete Embeddings by External ID
-- ===========================================================================

CREATE OR REPLACE FUNCTION delete_embeddings_by_external_id(
  p_external_id TEXT
)
RETURNS INTEGER
LANGUAGE plpgsql
AS $$
DECLARE
  v_count INTEGER;
BEGIN
  DELETE FROM embeddings
  WHERE external_id = p_external_id;

  GET DIAGNOSTICS v_count = ROW_COUNT;
  RETURN v_count;
END;
$$;

-- ===========================================================================
-- Get Collection Statistics
-- ===========================================================================

CREATE OR REPLACE FUNCTION get_collection_stats(
  p_collection TEXT
)
RETURNS TABLE (
  collection TEXT,
  total_embeddings BIGINT,
  avg_dimensions FLOAT,
  models_used TEXT[]
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    p_collection AS collection,
    COUNT(*)::BIGINT AS total_embeddings,
    AVG(dimensions)::FLOAT AS avg_dimensions,
    ARRAY_AGG(DISTINCT model) AS models_used
  FROM embeddings
  WHERE embeddings.collection = p_collection;
END;
$$;

-- ===========================================================================
-- Hybrid Search (Keyword + Semantic)
-- ===========================================================================

CREATE OR REPLACE FUNCTION hybrid_search(
  query_text TEXT,
  query_embedding TEXT,
  match_collection TEXT,
  match_threshold FLOAT DEFAULT 0.7,
  match_count INT DEFAULT 10,
  keyword_weight FLOAT DEFAULT 0.3,
  semantic_weight FLOAT DEFAULT 0.7
)
RETURNS TABLE (
  id UUID,
  content TEXT,
  metadata JSONB,
  similarity FLOAT,
  keyword_score FLOAT,
  combined_score FLOAT
)
LANGUAGE plpgsql
AS $$
DECLARE
  query_vector vector(3072);
BEGIN
  query_vector := query_embedding::vector(3072);

  RETURN QUERY
  SELECT
    embeddings.id,
    embeddings.content_text AS content,
    embeddings.metadata,
    1 - (embeddings.embedding <=> query_vector) AS similarity,
    ts_rank(to_tsvector('english', embeddings.content_text), plainto_tsquery('english', query_text)) AS keyword_score,
    (
      (semantic_weight * (1 - (embeddings.embedding <=> query_vector))) +
      (keyword_weight * ts_rank(to_tsvector('english', embeddings.content_text), plainto_tsquery('english', query_text)))
    ) AS combined_score
  FROM embeddings
  WHERE embeddings.collection = match_collection
    AND embeddings.embedding IS NOT NULL
    AND (
      1 - (embeddings.embedding <=> query_vector) > match_threshold
      OR to_tsvector('english', embeddings.content_text) @@ plainto_tsquery('english', query_text)
    )
  ORDER BY combined_score DESC
  LIMIT match_count;
END;
$$;

-- ===========================================================================
-- Grant permissions
-- ===========================================================================

GRANT EXECUTE ON FUNCTION match_embeddings TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION insert_embedding TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION delete_embeddings_by_collection TO service_role;
GRANT EXECUTE ON FUNCTION delete_embeddings_by_external_id TO service_role;
GRANT EXECUTE ON FUNCTION get_collection_stats TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION hybrid_search TO authenticated, service_role;
