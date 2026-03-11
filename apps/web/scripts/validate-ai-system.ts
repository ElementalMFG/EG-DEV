#!/usr/bin/env tsx
/**
 * AI System Validation Script
 * Validates all Genkit/RAG/HITL components end-to-end
 *
 * Usage: npx tsx scripts/validate-ai-system.ts
 */

import { createServiceRoleClient } from '../lib/supabase/server'
import { ragSystem } from '../lib/ai/core/rag-system'
import { MCPToolRegistry, AgentRegistry, WorkflowStateManager } from '../lib/ai/core/genkit-mcp-integration'
import { registerSupabaseTools } from '../lib/ai/tools/supabase-tools'

// ANSI colors for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
}

const log = {
  success: (msg: string) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  error: (msg: string) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
  info: (msg: string) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
  warn: (msg: string) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
  section: (msg: string) => console.log(`\n${colors.cyan}━━━${colors.reset} ${msg} ${colors.cyan}━━━${colors.reset}`),
}

interface ValidationResult {
  component: string
  status: 'pass' | 'fail' | 'warn'
  message: string
  details?: any
}

const results: ValidationResult[] = []

function addResult(result: ValidationResult) {
  results.push(result)
  switch (result.status) {
    case 'pass':
      log.success(`${result.component}: ${result.message}`)
      break
    case 'fail':
      log.error(`${result.component}: ${result.message}`)
      break
    case 'warn':
      log.warn(`${result.component}: ${result.message}`)
      break
  }
  if (result.details) {
    console.log(`  ${colors.magenta}Details:${colors.reset}`, result.details)
  }
}

async function validateDatabaseConnection() {
  log.section('Database Connection')
  try {
    const supabase = createServiceRoleClient()
    const { count, error } = await supabase
      .from('embeddings')
      .select('*', { count: 'exact', head: true })

    if (error) throw error

    addResult({
      component: 'Database',
      status: 'pass',
      message: `Connected successfully`,
      details: { embeddingsCount: count || 0 }
    })
  } catch (error) {
    addResult({
      component: 'Database',
      status: 'fail',
      message: `Connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`
    })
  }
}

async function validatePgvectorFunctions() {
  log.section('pgvector Functions')
  try {
    const supabase = createServiceRoleClient()

    // Test match_embeddings function
    const { data, error } = await (supabase.rpc as any)('match_embeddings', {
      query_embedding: JSON.stringify(Array(3072).fill(0.1)),
      match_collection: 'test_collection',
      match_threshold: 0.5,
      match_count: 5
    })

    if (error) throw error

    addResult({
      component: 'pgvector',
      status: 'pass',
      message: 'match_embeddings function working',
      details: { resultsReturned: (data || []).length }
    })

    // Test insert_embedding function (if we have test content ID)
    try {
      const testEmbedding = Array(3072).fill(0.1)
      const { data: insertResult, error: insertError } = await (supabase.rpc as any)('insert_embedding', {
        p_content_id: crypto.randomUUID(),
        p_content_type: 'equipment',
        p_content_text: 'Test embedding validation',
        p_embedding: `[${testEmbedding.join(',')}]`,
        p_collection: 'test_validation',
        p_external_id: 'test_' + Date.now(),
        p_metadata: { test: true },
        p_model: 'test-model'
      })

      if (insertError) throw insertError

      addResult({
        component: 'pgvector',
        status: 'pass',
        message: 'insert_embedding function working',
        details: { insertedId: insertResult }
      })
    } catch (err) {
      addResult({
        component: 'pgvector',
        status: 'warn',
        message: `insert_embedding test failed: ${err instanceof Error ? err.message : 'Unknown error'}`
      })
    }
  } catch (error) {
    addResult({
      component: 'pgvector',
      status: 'fail',
      message: `Functions not available: ${error instanceof Error ? error.message : 'Unknown error'}`
    })
  }
}

async function validateRAGSystem() {
  log.section('RAG System')
  try {
    // Test embedding generation
    const embedding = await ragSystem.generateEmbedding('Test equipment search query')

    if (!embedding || embedding.length !== 3072) {
      throw new Error(`Invalid embedding dimensions: ${embedding?.length || 0}`)
    }

    addResult({
      component: 'RAG',
      status: 'pass',
      message: 'Embedding generation working',
      details: { dimensions: embedding.length }
    })

    // Test semantic search (will use mock embeddings)
    try {
      const results = await ragSystem.search('test audio equipment', {
        collection: 'equipment_knowledge',
        topK: 5,
        threshold: 0.5,
        includeMetadata: true,
        rerank: false
      })

      addResult({
        component: 'RAG',
        status: 'pass',
        message: 'Semantic search working',
        details: { resultsCount: results.length }
      })
    } catch (searchErr) {
      addResult({
        component: 'RAG',
        status: 'warn',
        message: `Search test failed: ${searchErr instanceof Error ? searchErr.message : 'Unknown error'}`
      })
    }
  } catch (error) {
    addResult({
      component: 'RAG',
      status: 'fail',
      message: `RAG system error: ${error instanceof Error ? error.message : 'Unknown error'}`
    })
  }
}

async function validateMCPToolRegistry() {
  log.section('MCP Tool Registry')
  try {
    // Register tools
    registerSupabaseTools()

    const tools = MCPToolRegistry.getAllTools()

    if (tools.length === 0) {
      throw new Error('No tools registered')
    }

    addResult({
      component: 'MCP Tools',
      status: 'pass',
      message: `${tools.length} tools registered`,
      details: { tools: tools.map(t => `${t.name} (${t.category})`) }
    })

    // Test tool execution (search_equipment)
    try {
      const result = await MCPToolRegistry.executeTool('search_equipment', {
        query: 'speaker',
        limit: 3
      })

      addResult({
        component: 'MCP Tools',
        status: 'pass',
        message: 'Tool execution working',
        details: { toolTested: 'search_equipment', resultsReturned: result.equipment?.length || 0 }
      })
    } catch (execErr) {
      addResult({
        component: 'MCP Tools',
        status: 'warn',
        message: `Tool execution test failed: ${execErr instanceof Error ? execErr.message : 'Unknown error'}`
      })
    }
  } catch (error) {
    addResult({
      component: 'MCP Tools',
      status: 'fail',
      message: `Tool registry error: ${error instanceof Error ? error.message : 'Unknown error'}`
    })
  }
}

async function validateAgentRegistry() {
  log.section('Agent Registry')
  try {
    // Register test agent
    AgentRegistry.register({
      name: 'test-agent',
      description: 'Test agent for validation',
      model: 'googleai/gemini-2.0-flash-exp',
      temperature: 0.3,
      tools: ['search_equipment'],
      systemPrompt: 'Test system prompt',
      requireHumanApproval: false,
      memoryEnabled: true,
      ragEnabled: false
    })

    const agents = AgentRegistry.getAllAgents()

    if (agents.length === 0) {
      throw new Error('No agents registered')
    }

    addResult({
      component: 'Agent Registry',
      status: 'pass',
      message: `${agents.length} agents registered`,
      details: { agents: agents.map(a => `${a.name}: ${a.description}`) }
    })
  } catch (error) {
    addResult({
      component: 'Agent Registry',
      status: 'fail',
      message: `Agent registry error: ${error instanceof Error ? error.message : 'Unknown error'}`
    })
  }
}

async function validateWorkflowManager() {
  log.section('Workflow State Manager')
  try {
    // Create test workflow
    const workflow = WorkflowStateManager.create('test-agent', [
      'step_1',
      'step_2',
      'step_3'
    ])

    if (!workflow.id) {
      throw new Error('Failed to create workflow')
    }

    addResult({
      component: 'Workflow Manager',
      status: 'pass',
      message: 'Workflow creation working',
      details: { workflowId: workflow.id, steps: workflow.steps.length }
    })

    // Test approval workflow
    const approvalWorkflow = WorkflowStateManager.requestApproval(
      workflow.id,
      'Test approval request',
      'Low impact test',
      'Approve for testing'
    )

    if (approvalWorkflow?.status !== 'awaiting_approval') {
      throw new Error('Approval request failed')
    }

    addResult({
      component: 'Workflow Manager',
      status: 'pass',
      message: 'HITL approval workflow working',
      details: { status: approvalWorkflow.status, requiresApproval: approvalWorkflow.requiresApproval }
    })

    // Test approval
    const approved = WorkflowStateManager.approve(workflow.id)
    if (approved?.status !== 'approved') {
      throw new Error('Approval failed')
    }

    addResult({
      component: 'Workflow Manager',
      status: 'pass',
      message: 'Workflow approval working',
      details: { finalStatus: approved.status }
    })
  } catch (error) {
    addResult({
      component: 'Workflow Manager',
      status: 'fail',
      message: `Workflow manager error: ${error instanceof Error ? error.message : 'Unknown error'}`
    })
  }
}

async function printSummary() {
  log.section('Validation Summary')

  const passed = results.filter(r => r.status === 'pass').length
  const failed = results.filter(r => r.status === 'fail').length
  const warnings = results.filter(r => r.status === 'warn').length

  console.log(`\n${colors.green}Passed:${colors.reset} ${passed}`)
  console.log(`${colors.red}Failed:${colors.reset} ${failed}`)
  console.log(`${colors.yellow}Warnings:${colors.reset} ${warnings}`)

  if (failed > 0) {
    console.log(`\n${colors.red}❌ Validation FAILED${colors.reset}`)
    console.log('\nFailed components:')
    results
      .filter(r => r.status === 'fail')
      .forEach(r => console.log(`  • ${r.component}: ${r.message}`))
    process.exit(1)
  } else if (warnings > 0) {
    console.log(`\n${colors.yellow}⚠ Validation PASSED with warnings${colors.reset}`)
    console.log('\nWarnings:')
    results
      .filter(r => r.status === 'warn')
      .forEach(r => console.log(`  • ${r.component}: ${r.message}`))
  } else {
    console.log(`\n${colors.green}✓ All validations PASSED${colors.reset}`)
  }
}

async function main() {
  console.log(`\n${colors.cyan}════════════════════════════════════════════════════════${colors.reset}`)
  console.log(`${colors.cyan}  EG Sound and Lighting - AI System Validation${colors.reset}`)
  console.log(`${colors.cyan}  Genkit/RAG/HITL/MCP Comprehensive Testing${colors.reset}`)
  console.log(`${colors.cyan}════════════════════════════════════════════════════════${colors.reset}\n`)

  await validateDatabaseConnection()
  await validatePgvectorFunctions()
  await validateRAGSystem()
  await validateMCPToolRegistry()
  await validateAgentRegistry()
  await validateWorkflowManager()

  await printSummary()
}

main().catch(error => {
  log.error(`Fatal error: ${error instanceof Error ? error.message : 'Unknown error'}`)
  console.error(error)
  process.exit(1)
})
