#!/usr/bin/env tsx
/**
 * Test pgvector Functions Deployment
 * Quick validation script for database functions
 */

import { createServiceRoleClient } from '../lib/supabase/server'

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
}

async function main() {
  console.log(`${colors.cyan}Testing pgvector Functions...${colors.reset}\n`)

  const supabase = createServiceRoleClient()

  // Test 1: match_embeddings function
  try {
    const testEmbedding = Array(3072).fill(0.1)
    const { data, error } = await (supabase.rpc as any)('match_embeddings', {
      query_embedding: JSON.stringify(testEmbedding),
      match_collection: 'test_collection',
      match_threshold: 0.5,
      match_count: 5
    })

    if (error) {
      console.log(`${colors.red}✗ match_embeddings FAILED${colors.reset}`)
      console.log(`  Error:`, error.message)
    } else {
      console.log(`${colors.green}✓ match_embeddings function exists${colors.reset}`)
      console.log(`  Results returned: ${(data || []).length}`)
    }
  } catch (err) {
    console.log(`${colors.red}✗ match_embeddings ERROR${colors.reset}`)
    console.log(`  ${err instanceof Error ? err.message : 'Unknown error'}`)
  }

  // Test 2: insert_embedding function
  try {
    const testEmbedding = Array(3072).fill(0.2)
    const { data, error } = await (supabase.rpc as any)('insert_embedding', {
      p_content_id: crypto.randomUUID(),
      p_content_type: 'equipment',
      p_content_text: 'Test pgvector deployment validation',
      p_embedding: `[${testEmbedding.join(',')}]`,
      p_collection: 'test_validation',
      p_external_id: 'test_' + Date.now(),
      p_metadata: { test: true, timestamp: Date.now() },
      p_model: 'test-model-3072'
    })

    if (error) {
      console.log(`${colors.red}✗ insert_embedding FAILED${colors.reset}`)
      console.log(`  Error:`, error.message)
    } else {
      console.log(`${colors.green}✓ insert_embedding function exists${colors.reset}`)
      console.log(`  Inserted ID: ${data}`)
    }
  } catch (err) {
    console.log(`${colors.red}✗ insert_embedding ERROR${colors.reset}`)
    console.log(`  ${err instanceof Error ? err.message : 'Unknown error'}`)
  }

  // Test 3: Check embeddings table structure
  try {
    const { count, error } = await supabase
      .from('embeddings')
      .select('*', { count: 'exact', head: true })

    if (error) {
      console.log(`${colors.red}✗ embeddings table access FAILED${colors.reset}`)
      console.log(`  Error:`, error.message)
    } else {
      console.log(`${colors.green}✓ embeddings table accessible${colors.reset}`)
      console.log(`  Total embeddings: ${count || 0}`)
    }
  } catch (err) {
    console.log(`${colors.red}✗ embeddings table ERROR${colors.reset}`)
    console.log(`  ${err instanceof Error ? err.message : 'Unknown error'}`)
  }

  console.log(`\n${colors.cyan}pgvector validation complete${colors.reset}`)
}

main().catch(console.error)
