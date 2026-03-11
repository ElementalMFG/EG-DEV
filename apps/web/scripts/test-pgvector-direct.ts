#!/usr/bin/env tsx
/**
 * Test pgvector Functions Deployment - Direct Client
 */

import { createClient } from '@supabase/supabase-js'
import * as dotenv from 'dotenv'
import * as path from 'path'

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../.env.local') })

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
}

async function main() {
  console.log(`${colors.cyan}Testing pgvector Functions...${colors.reset}\n`)

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseKey) {
    console.log(`${colors.red}✗ Environment variables not loaded${colors.reset}`)
    console.log(`  NEXT_PUBLIC_SUPABASE_URL: ${supabaseUrl ? 'SET' : 'MISSING'}`)
    console.log(`  SUPABASE_SERVICE_ROLE_KEY: ${supabaseKey ? 'SET' : 'MISSING'}`)
    process.exit(1)
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  })

  console.log(`${colors.green}✓ Supabase client created${colors.reset}\n`)

  // Test 1: match_embeddings function
  console.log('Test 1: match_embeddings function')
  try {
    const testEmbedding = Array(3072).fill(0.1)
    const { data, error } = await (supabase.rpc as any)('match_embeddings', {
      query_embedding: JSON.stringify(testEmbedding),
      match_collection: 'test_collection',
      match_threshold: 0.5,
      match_count: 5
    })

    if (error) {
      console.log(`${colors.red}  ✗ FAILED${colors.reset}`)
      console.log(`    Error:`, error.message)
      console.log(`    Code:`, error.code)
    } else {
      console.log(`${colors.green}  ✓ SUCCESS${colors.reset}`)
      console.log(`    Results returned: ${(data || []).length}`)
    }
  } catch (err) {
    console.log(`${colors.red}  ✗ ERROR${colors.reset}`)
    console.log(`    ${err instanceof Error ? err.message : 'Unknown error'}`)
  }

  // Test 2: insert_embedding function
  console.log('\nTest 2: insert_embedding function')
  try {
    const testEmbedding = Array(3072).fill(0.2)
    const testId = crypto.randomUUID()
    const { data, error } = await (supabase.rpc as any)('insert_embedding', {
      p_content_id: testId,
      p_content_type: 'equipment',
      p_content_text: 'Test pgvector deployment validation',
      p_embedding: `[${testEmbedding.join(',')}]`,
      p_collection: 'test_validation',
      p_external_id: 'test_' + Date.now(),
      p_metadata: { test: true, timestamp: Date.now() },
      p_model: 'test-model-3072'
    })

    if (error) {
      console.log(`${colors.red}  ✗ FAILED${colors.reset}`)
      console.log(`    Error:`, error.message)
      console.log(`    Code:`, error.code)
    } else {
      console.log(`${colors.green}  ✓ SUCCESS${colors.reset}`)
      console.log(`    Inserted ID: ${data}`)
    }
  } catch (err) {
    console.log(`${colors.red}  ✗ ERROR${colors.reset}`)
    console.log(`    ${err instanceof Error ? err.message : 'Unknown error'}`)
  }

  // Test 3: Check embeddings table
  console.log('\nTest 3: embeddings table access')
  try {
    const { count, error } = await supabase
      .from('embeddings')
      .select('*', { count: 'exact', head: true })

    if (error) {
      console.log(`${colors.red}  ✗ FAILED${colors.reset}`)
      console.log(`    Error:`, error.message)
    } else {
      console.log(`${colors.green}  ✓ SUCCESS${colors.reset}`)
      console.log(`    Total embeddings: ${count || 0}`)
    }
  } catch (err) {
    console.log(`${colors.red}  ✗ ERROR${colors.reset}`)
    console.log(`    ${err instanceof Error ? err.message : 'Unknown error'}`)
  }

  // Test 4: Test search on inserted data
  console.log('\nTest 4: Semantic search test')
  try {
    const queryEmbedding = Array(3072).fill(0.19)  // Similar to 0.2
    const { data, error } = await (supabase.rpc as any)('match_embeddings', {
      query_embedding: JSON.stringify(queryEmbedding),
      match_collection: 'test_validation',
      match_threshold: 0.1,
      match_count: 10
    })

    if (error) {
      console.log(`${colors.red}  ✗ FAILED${colors.reset}`)
      console.log(`    Error:`, error.message)
    } else {
      console.log(`${colors.green}  ✓ SUCCESS${colors.reset}`)
      console.log(`    Matches found: ${(data || []).length}`)
      if (data && data.length > 0) {
        console.log(`    Top result similarity: ${data[0].similarity?.toFixed(4) || 'N/A'}`)
      }
    }
  } catch (err) {
    console.log(`${colors.red}  ✗ ERROR${colors.reset}`)
    console.log(`    ${err instanceof Error ? err.message : 'Unknown error'}`)
  }

  console.log(`\n${colors.cyan}════════════════════════════════════════${colors.reset}`)
  console.log(`${colors.green}pgvector validation complete${colors.reset}`)
}

main().catch(error => {
  console.error(`${colors.red}Fatal error:${colors.reset}`, error)
  process.exit(1)
})
