#!/usr/bin/env tsx
/**
 * Schema Application Script
 * Applies the complete database schema to Supabase
 */

import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'fs'
import { join } from 'path'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('❌ Missing environment variables')
  console.error('Required: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

async function applySchema() {
  console.log('🚀 EG Sound and Lighting - Schema Application')
  console.log('=' .repeat(60))

  // Read the complete schema
  const schemaPath = '/tmp/complete-schema.sql'
  console.log(`📖 Reading schema from: ${schemaPath}`)

  let schema: string
  try {
    schema = readFileSync(schemaPath, 'utf-8')
    console.log(`✅ Schema loaded: ${schema.length.toLocaleString()} characters`)
    console.log(`   ${schema.split('\\n').length.toLocaleString()} lines`)
  } catch (error) {
    console.error('❌ Failed to read schema file:', error)
    process.exit(1)
  }

  console.log('\\n📝 Schema Statistics:')
  const tableCount = (schema.match(/CREATE TABLE/g) || []).length
  const indexCount = (schema.match(/CREATE INDEX/g) || []).length
  const policyCount = (schema.match(/CREATE POLICY/g) || []).length
  console.log(`   Tables: ${tableCount}`)
  console.log(`   Indexes: ${indexCount}`)
  console.log(`   RLS Policies: ${policyCount}`)

  console.log('\\n🔧 Applying schema to Supabase...')
  console.log('   This may take a few minutes...')

  try {
    // Split schema into individual statements for better error handling
    const statements = schema
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'))

    console.log(`\\n   Executing ${statements.length} SQL statements...`)

    let successCount = 0
    let errorCount = 0

    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i] + ';'

      // Skip comments
      if (statement.trim().startsWith('--') || statement.trim().startsWith('/*')) {
        continue
      }

      try {
        const { error } = await supabase.rpc('exec_sql', { sql: statement })

        if (error) {
          // Some errors are expected (like "already exists")
          if (error.message.includes('already exists')) {
            console.log(`   ⚠️  Skipped: ${statement.substring(0, 50)}... (already exists)`)
          } else {
            console.error(`   ❌ Error on statement ${i + 1}:`, error.message)
            console.error(`      SQL: ${statement.substring(0, 100)}...`)
            errorCount++
          }
        } else {
          successCount++
          if (successCount % 10 === 0) {
            console.log(`   ✅ Progress: ${successCount}/${statements.length} statements`)
          }
        }
      } catch (err) {
        console.error(`   ❌ Exception on statement ${i + 1}:`, err)
        errorCount++
      }
    }

    console.log('\\n📊 Application Results:')
    console.log(`   ✅ Successful: ${successCount}`)
    console.log(`   ❌ Errors: ${errorCount}`)
    console.log(`   📝 Total: ${statements.length}`)

    if (errorCount > 0) {
      console.log('\\n⚠️  Some statements failed. This may be normal if objects already exist.')
      console.log('   Review errors above to ensure they are expected.')
    }

    console.log('\\n✅ Schema application complete!')

  } catch (error) {
    console.error('\\n❌ Fatal error applying schema:', error)
    process.exit(1)
  }
}

applySchema().catch(console.error)
