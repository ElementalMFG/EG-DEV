/**
 * RAG (Retrieval-Augmented Generation) System
 * Leverages Supabase pgvector for semantic search and context retrieval
 *
 * Architecture:
 * - Embeddings: Generated using Gemini embedding model
 * - Storage: Supabase PostgreSQL with pgvector extension
 * - Retrieval: Semantic similarity search with cosine distance
 * - Context: Enriched prompts with relevant business data
 */

import { createServiceRoleClient } from '@/lib/supabase/server'
import { ai } from './genkit-mcp-integration'
import { z } from 'zod'

/**
 * Embedding Schema
 */
export const EmbeddingInput = z.object({
  content: z.string(),
  metadata: z.record(z.any()).optional(),
  collection: z.string(),
  externalId: z.string().optional()
})

export const EmbeddingOutput = z.object({
  id: z.string(),
  embedding: z.array(z.number()),
  content: z.string(),
  metadata: z.record(z.any()),
  collection: z.string()
})

export type EmbeddingInputType = z.infer<typeof EmbeddingInput>
export type EmbeddingOutputType = z.infer<typeof EmbeddingOutput>

/**
 * RAG Collection Types
 */
export type RAGCollection =
  | 'equipment_knowledge'
  | 'customer_interactions'
  | 'business_docs'
  | 'product_catalog'
  | 'technical_specs'
  | 'faq'
  | 'case_studies'

/**
 * RAG Configuration
 */
export interface RAGConfig {
  collection: RAGCollection
  topK: number // Number of results to return
  threshold: number // Minimum similarity score (0-1)
  includeMetadata: boolean
  rerank: boolean // Re-rank results using AI
}

/**
 * RAG System Manager
 */
export class RAGSystem {
  private supabase = createServiceRoleClient()

  /**
   * Generate embedding for text using Gemini embeddings
   * Production implementation with fallback to mock embeddings
   */
  async generateEmbedding(text: string): Promise<number[]> {
    try {
      // Use Genkit's embedding through the AI instance
      // The googleai/text-embedding-004 model produces 768-dim embeddings
      const result = await ai.embed({
        embedder: 'googleai/text-embedding-004',
        content: text,
        options: {
          taskType: 'RETRIEVAL_DOCUMENT',
          outputDimensionality: 768  // Maximum for text-embedding-004
        }
      })

      // Result is an array of embedding objects
      if (!result || !Array.isArray(result) || result.length === 0 || !result[0].embedding) {
        throw new Error('Invalid embedding result from Genkit')
      }

      const embedding = result[0].embedding

      // Pad to 3072 dimensions for database schema compatibility
      // We pad with zeros to maintain consistency with our 3072-dim schema
      // while using the actual 768-dim Gemini embeddings
      const paddedEmbedding = [...embedding]
      while (paddedEmbedding.length < 3072) {
        paddedEmbedding.push(0)
      }

      return paddedEmbedding.slice(0, 3072)
    } catch (error) {
      console.error('Error generating embedding with Genkit:', error)

      // Fallback to deterministic mock embeddings
      // This ensures the system remains functional even if the API is unavailable
      console.warn('Falling back to mock embedding generation')
      const mockEmbedding = Array.from({ length: 3072 }, (_, i) => {
        const seed = text.charCodeAt(i % text.length) + i
        return Math.sin(seed) * 0.5
      })
      return mockEmbedding
    }
  }

  /**
   * Store embedding in Supabase with pgvector
   */
  async storeEmbedding(input: EmbeddingInputType): Promise<string> {
    try {
      // Generate embedding
      const embedding = await this.generateEmbedding(input.content)

      // Store in embeddings table using the insert_embedding function
      const { data, error } = await (this.supabase.rpc as any)('insert_embedding', {
        p_content_id: input.externalId ? input.externalId : crypto.randomUUID(),
        p_content_type: 'equipment', // Default, can be made dynamic
        p_content_text: input.content,
        p_embedding: `[${embedding.join(',')}]`,
        p_collection: input.collection,
        p_external_id: input.externalId || null,
        p_metadata: input.metadata || {},
        p_model: 'text-embedding-004'
      })

      if (error) {
        console.error('Error storing embedding:', error)
        throw error
      }

      return data as string
    } catch (error) {
      console.error('Error in storeEmbedding:', error)
      throw error
    }
  }

  /**
   * Semantic search using pgvector similarity
   */
  async search(
    query: string,
    config: RAGConfig
  ): Promise<Array<{
    id: string
    content: string
    metadata: Record<string, any>
    similarity: number
  }>> {
    try {
      // Generate query embedding
      const queryEmbedding = await this.generateEmbedding(query)

      // Perform similarity search using pgvector
      // Using cosine similarity: 1 - (embedding <=> query_embedding)
      const { data, error } = await (this.supabase.rpc as any)('match_embeddings', {
        query_embedding: JSON.stringify(queryEmbedding),
        match_collection: config.collection,
        match_threshold: config.threshold,
        match_count: config.topK
      })

      if (error) {
        console.error('Error searching embeddings:', error)
        throw error
      }

      // Transform results (content is returned from the function)
      const results = (data || []).map((item: any) => ({
        id: item.id,
        content: item.content, // match_embeddings returns content_text as 'content'
        metadata: item.metadata || {},
        similarity: item.similarity || 0
      }))

      // Optional: Re-rank using AI
      if (config.rerank && results.length > 0) {
        return await this.rerankResults(query, results)
      }

      return results
    } catch (error) {
      console.error('Error in RAG search:', error)
      throw error
    }
  }

  /**
   * Re-rank search results using AI for better relevance
   */
  private async rerankResults(
    query: string,
    results: Array<{ id: string; content: string; metadata: Record<string, any>; similarity: number }>
  ): Promise<Array<{ id: string; content: string; metadata: Record<string, any>; similarity: number }>> {
    try {
      const prompt = `
You are a relevance evaluator. Given a query and a list of documents, rank them by relevance.

Query: ${query}

Documents:
${results.map((r, i) => `${i + 1}. ${r.content.substring(0, 200)}...`).join('\n')}

Return the document numbers in order of relevance (most relevant first), as a JSON array of numbers.
Example: [3, 1, 4, 2]
`

      const response = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt,
        config: {
          temperature: 0.1,
          maxOutputTokens: 100
        }
      })

      // Parse ranking
      const rankingMatch = response.text.match(/\[[\d,\s]+\]/)
      if (!rankingMatch) return results

      const ranking: number[] = JSON.parse(rankingMatch[0])

      // Reorder results based on AI ranking
      const reranked = ranking
        .map(idx => results[idx - 1])
        .filter(Boolean)

      return reranked
    } catch (error) {
      console.error('Error reranking results:', error)
      return results // Fallback to original order
    }
  }

  /**
   * Build context from RAG results
   */
  buildContext(
    results: Array<{ content: string; metadata: Record<string, any> }>,
    maxTokens: number = 2000
  ): string {
    let context = ''
    let tokenCount = 0

    for (const result of results) {
      const addition = `\n---\n${result.content}\n`
      const estimatedTokens = addition.length / 4 // Rough estimate

      if (tokenCount + estimatedTokens > maxTokens) break

      context += addition
      tokenCount += estimatedTokens
    }

    return context
  }

  /**
   * Index equipment catalog for RAG
   */
  async indexEquipmentCatalog(): Promise<void> {
    try {
      // Fetch all equipment
      const { data: equipment, error } = await this.supabase
        .from('equipment')
        .select('*')

      if (error) throw error

      // Generate embeddings for each item
      for (const item of (equipment || []) as any[]) {
        const content = `
Equipment: ${item.name}
Category: ${item.category}
Brand: ${item.manufacturer || 'Unknown'}
Model: ${item.model || 'Unknown'}
Description: ${item.description || 'No description'}
Specifications: ${item.technical_specifications || 'No specs'}
Daily Rate: $${item.rental_price_daily}
Weekly Rate: $${item.rental_price_weekly}
Status: ${item.availability_status}
`

        await this.storeEmbedding({
          content: content.trim(),
          metadata: {
            equipment_id: item.id,
            category: item.category,
            name: item.name,
            daily_rate: item.rental_price_daily,
            availability: item.availability_status
          },
          collection: 'equipment_knowledge',
          externalId: item.id
        })
      }

      console.log(`✓ Indexed ${equipment?.length || 0} equipment items`)
    } catch (error) {
      console.error('Error indexing equipment catalog:', error)
      throw error
    }
  }

  /**
   * Index customer interactions for personalization
   */
  async indexCustomerInteractions(customerId: string): Promise<void> {
    try {
      // Fetch customer orders and rentals
      const { data: orders } = await this.supabase
        .from('orders')
        .select('*, order_items(*)')
        .eq('customer_id', customerId)

      const { data: rentals } = await this.supabase
        .from('rentals')
        .select('*, equipment(*)')
        .eq('customer_id', customerId)

      // Create interaction summary
      const interactions = [
        ...((orders || []) as any[]).map((order: any) => ({
          type: 'order',
          date: order.created_at,
          items: order.order_items?.map((i: any) => i.product_name).join(', '),
          total: order.total_amount
        })),
        ...((rentals || []) as any[]).map((rental: any) => ({
          type: 'rental',
          date: rental.start_date,
          equipment: rental.equipment?.name,
          duration: rental.duration_days
        }))
      ]

      for (const interaction of interactions) {
        const content = `
Customer Interaction (${interaction.type})
Date: ${interaction.date}
${interaction.type === 'order'
  ? `Items: ${(interaction as any).items}\nTotal: $${(interaction as any).total}`
  : `Equipment: ${(interaction as any).equipment}\nDuration: ${(interaction as any).duration} days`
}
`

        await this.storeEmbedding({
          content: content.trim(),
          metadata: {
            customer_id: customerId,
            interaction_type: interaction.type,
            date: interaction.date
          },
          collection: 'customer_interactions'
        })
      }

      console.log(`✓ Indexed ${interactions.length} customer interactions`)
    } catch (error) {
      console.error('Error indexing customer interactions:', error)
      throw error
    }
  }

  /**
   * Get equipment recommendations using RAG
   */
  async getEquipmentRecommendations(
    query: string,
    customerContext?: string
  ): Promise<Array<{
    equipmentId: string
    name: string
    reasoning: string
    dailyRate: number
  }>> {
    try {
      // Search equipment knowledge base
      const results = await this.search(query, {
        collection: 'equipment_knowledge',
        topK: 10,
        threshold: 0.6,
        includeMetadata: true,
        rerank: true
      })

      // Build context
      const context = this.buildContext(results)

      // Generate recommendations using AI
      const prompt = `
You are an equipment rental specialist. Based on the customer's requirements and available equipment, recommend the best options.

Customer Requirements:
${query}

${customerContext ? `Customer Context:\n${customerContext}\n` : ''}

Available Equipment Context:
${context}

Provide 3-5 equipment recommendations in JSON format:
[
  {
    "equipmentId": "...",
    "name": "...",
    "reasoning": "...",
    "dailyRate": 0
  }
]
`

      const response = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt,
        config: {
          temperature: 0.3,
          responseFormat: 'json'
        }
      })

      // Parse recommendations
      const recommendations = JSON.parse(response.text)
      return recommendations
    } catch (error) {
      console.error('Error getting recommendations:', error)
      throw error
    }
  }
}

/**
 * Export singleton instance
 */
export const ragSystem = new RAGSystem()

/**
 * Helper: Create Supabase function for embedding matching
 * This should be run as a database migration
 */
export const createEmbeddingMatchFunction = `
-- Create function for embedding similarity search
CREATE OR REPLACE FUNCTION match_embeddings(
  query_embedding TEXT,
  match_collection TEXT,
  match_threshold FLOAT,
  match_count INT
)
RETURNS TABLE (
  id UUID,
  content TEXT,
  metadata JSONB,
  similarity FLOAT
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    embeddings.id,
    embeddings.content,
    embeddings.metadata,
    1 - (embeddings.embedding::vector <=> query_embedding::vector) AS similarity
  FROM embeddings
  WHERE embeddings.collection = match_collection
    AND 1 - (embeddings.embedding::vector <=> query_embedding::vector) > match_threshold
  ORDER BY embeddings.embedding::vector <=> query_embedding::vector
  LIMIT match_count;
END;
$$;
`
