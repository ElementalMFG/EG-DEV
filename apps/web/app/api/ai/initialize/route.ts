/**
 * AI System Initialization Route
 * Initializes Genkit MCP, registers tools, and indexes RAG data
 *
 * POST /api/ai/initialize
 */

import { NextResponse } from 'next/server'
import { registerSupabaseTools } from '@/lib/ai/tools/supabase-tools'
import { ragSystem } from '@/lib/ai/core/rag-system'
import { MCPToolRegistry, AgentRegistry } from '@/lib/ai/core/genkit-mcp-integration'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

let initialized = false

/**
 * POST /api/ai/initialize
 * Initialize AI system (should be called on server startup)
 */
export async function POST() {
  try {
    if (initialized) {
      return NextResponse.json({
        success: true,
        message: 'AI system already initialized',
        status: 'ready'
      })
    }

    console.log('🤖 Initializing AI system...')

    // Step 1: Register Supabase tools with MCP
    console.log('📦 Registering Supabase tools...')
    registerSupabaseTools()

    // Step 2: Register AI agents
    console.log('🎯 Registering AI agents...')
    AgentRegistry.register({
      name: 'equipment-recommender',
      description: 'Recommends equipment based on customer requirements',
      model: 'googleai/gemini-2.0-flash-exp',
      temperature: 0.3,
      tools: ['search_equipment', 'lookup_customer', 'check_equipment_availability'],
      systemPrompt: `
You are an expert audio/visual equipment consultant specializing in event production.
Your role is to recommend the best equipment for customers based on their requirements,
budget, and event details. Always consider:
1. Budget constraints
2. Event type and scale
3. Venue requirements
4. Customer experience level
5. Setup and delivery logistics

Be professional, thorough, and always provide alternatives when possible.
      `.trim(),
      requireHumanApproval: true,
      approvalThreshold: 5000,
      memoryEnabled: true,
      ragEnabled: true,
      ragConfig: {
        collectionName: 'equipment_knowledge',
        topK: 10,
        threshold: 0.7
      }
    })

    AgentRegistry.register({
      name: 'lead-qualifier',
      description: 'Qualifies and scores incoming leads',
      model: 'googleai/gemini-2.0-flash-exp',
      temperature: 0.2,
      tools: ['lookup_customer', 'get_business_analytics'],
      systemPrompt: `
You are a lead qualification specialist. Analyze incoming leads and assign scores based on:
1. Budget and purchasing power
2. Timeline urgency
3. Company size and industry
4. Previous customer history
5. Conversion probability

Provide detailed reasoning for your scores and suggest next best actions.
      `.trim(),
      requireHumanApproval: false,
      memoryEnabled: true,
      ragEnabled: false
    })

    // Step 3: Get all registered tools
    const tools = MCPToolRegistry.getAllTools()
    console.log(`✓ Registered ${tools.length} tools:`, tools.map(t => t.name).join(', '))

    // Step 4: Get all registered agents
    const agents = AgentRegistry.getAllAgents()
    console.log(`✓ Registered ${agents.length} agents:`, agents.map(a => a.name).join(', '))

    // Step 5: Index equipment catalog for RAG (optional, can be heavy)
    // Uncomment to enable on initialization
    // console.log('🔍 Indexing equipment catalog...')
    // await ragSystem.indexEquipmentCatalog()
    // console.log('✓ Equipment catalog indexed')

    initialized = true

    return NextResponse.json({
      success: true,
      message: 'AI system initialized successfully',
      status: 'ready',
      summary: {
        tools: tools.length,
        toolsList: tools.map(t => ({ name: t.name, category: t.category })),
        agents: agents.length,
        agentsList: agents.map(a => ({ name: a.name, description: a.description }))
      }
    })

  } catch (error) {
    console.error('❌ AI initialization error:', error)

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to initialize AI system',
        message: error instanceof Error ? error.message : 'Unknown error',
        status: 'error'
      },
      { status: 500 }
    )
  }
}

/**
 * GET /api/ai/initialize
 * Check initialization status
 */
export async function GET() {
  const tools = MCPToolRegistry.getAllTools()
  const agents = AgentRegistry.getAllAgents()

  return NextResponse.json({
    success: true,
    initialized,
    status: initialized ? 'ready' : 'not_initialized',
    tools: tools.length,
    agents: agents.length
  })
}
