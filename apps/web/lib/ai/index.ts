/**
 * AI System Central Export
 * Complete Genkit/MCP/RAG system initialization and exports
 *
 * This module provides the complete AI infrastructure for the EG Sound and Lighting platform
 */

// Core MCP Integration
export {
  ai,
  genkit,
  MCPToolRegistry,
  AgentRegistry,
  WorkflowStateManager,
  MCPMetrics,
  type MCPTool,
  type AgentConfigType,
  type WorkflowState
} from './core/genkit-mcp-integration'

// RAG System
export {
  ragSystem,
  type RAGCollection,
  type RAGConfig,
  type EmbeddingInputType,
  type EmbeddingOutputType
} from './core/rag-system'

// Supabase Tools
export {
  registerSupabaseTools,
  equipmentSearchTool,
  checkAvailabilityTool,
  customerLookupTool,
  createRentalTool,
  getAnalyticsTool
} from './tools/supabase-tools'

// Flows
export {
  equipmentRecommendationFlow,
  handleEquipmentRecommendationApproval,
  type EquipmentRecommendationInputType,
  type EquipmentRecommendationOutputType
} from './flows/equipment-recommendation-flow'

// Legacy exports from genkit.config.ts
export {
  LeadScoringInput,
  LeadScoringOutput,
  ContentGenerationInput,
  ContentGenerationOutput,
  ProductRecommendationInput,
  ProductRecommendationOutput,
  type LeadScoringInputType,
  type LeadScoringOutputType,
  type ContentGenerationInputType,
  type ContentGenerationOutputType,
  type ProductRecommendationInputType,
  type ProductRecommendationOutputType
} from './genkit.config'

/**
 * Initialize AI System
 * Call this on server startup to register all tools and agents
 */
export async function initializeAISystem(): Promise<void> {
  console.log('🤖 Initializing EG Sound and Lighting AI System...')

  // Register Supabase tools
  const { registerSupabaseTools } = await import('./tools/supabase-tools')
  registerSupabaseTools()

  // Register agents
  const { AgentRegistry } = await import('./core/genkit-mcp-integration')

  AgentRegistry.register({
    name: 'equipment-recommender',
    description: 'AI-powered equipment recommendations with RAG',
    model: 'googleai/gemini-2.0-flash-exp',
    temperature: 0.3,
    tools: ['search_equipment', 'lookup_customer', 'check_equipment_availability'],
    systemPrompt: 'You are an expert AV equipment consultant specializing in event production.',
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
    description: 'Automated lead scoring and qualification',
    model: 'googleai/gemini-2.0-flash-exp',
    temperature: 0.2,
    tools: ['lookup_customer', 'get_business_analytics'],
    systemPrompt: 'You are a lead qualification specialist with expertise in B2B sales.',
    requireHumanApproval: false,
    memoryEnabled: true,
    ragEnabled: false
  })

  console.log('✓ AI System initialized successfully')
  console.log('✓ MCP Tools:', (await import('./core/genkit-mcp-integration')).MCPToolRegistry.getAllTools().length)
  console.log('✓ Agents:', AgentRegistry.getAllAgents().length)
}

/**
 * Get AI System Status
 */
export function getAISystemStatus() {
  const { MCPToolRegistry, AgentRegistry, MCPMetrics } = require('./core/genkit-mcp-integration')

  return {
    tools: MCPToolRegistry.getAllTools(),
    agents: AgentRegistry.getAllAgents(),
    metrics: MCPMetrics.getMetrics()
  }
}
