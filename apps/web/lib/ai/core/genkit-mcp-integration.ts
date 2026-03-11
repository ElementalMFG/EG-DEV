/**
 * Genkit MCP (Model Control Plane) Integration
 * Central configuration for all AI agent operations, tool access, and workflow management
 *
 * Architecture:
 * - MCP Server: genkit mcp (running in project root)
 * - Capabilities: Flow management, tool documentation, AI workflow integration
 * - Integration: Vercel Serverless Functions + Next.js API Routes
 */

import { genkit } from 'genkit'
import { googleAI } from '@genkit-ai/google-genai'
import { defineFlow } from '@genkit-ai/flow'
import { z } from 'zod'

/**
 * Enhanced Genkit configuration with MCP integration
 * Using Gemini 2.5 Flash for all multimodal operations
 */
export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: process.env.GOOGLE_AI_API_KEY,
    })
  ],
  model: 'googleai/gemini-2.0-flash-exp'
})

/**
 * MCP Tool Registry
 * Central registry for all tools available to agents
 */
export interface MCPTool {
  name: string
  description: string
  inputSchema: z.ZodSchema
  outputSchema: z.ZodSchema
  handler: (input: any) => Promise<any>
  category: 'database' | 'external_api' | 'business_logic' | 'ui' | 'analysis'
  requiredPermissions?: string[]
  rateLimit?: {
    requests: number
    window: number // milliseconds
  }
}

export class MCPToolRegistry {
  private static tools = new Map<string, MCPTool>()
  private static rateLimiters = new Map<string, { count: number; resetAt: number }>()

  /**
   * Register a tool with the MCP registry
   */
  static register(tool: MCPTool): void {
    if (this.tools.has(tool.name)) {
      console.warn(`Tool ${tool.name} already registered, overwriting`)
    }
    this.tools.set(tool.name, tool)
    console.log(`✓ MCP Tool registered: ${tool.name} (${tool.category})`)
  }

  /**
   * Get a tool by name
   */
  static getTool(name: string): MCPTool | undefined {
    return this.tools.get(name)
  }

  /**
   * Get all tools in a category
   */
  static getToolsByCategory(category: MCPTool['category']): MCPTool[] {
    return Array.from(this.tools.values()).filter(tool => tool.category === category)
  }

  /**
   * Check rate limit for a tool
   */
  static checkRateLimit(toolName: string): boolean {
    const tool = this.tools.get(toolName)
    if (!tool?.rateLimit) return true

    const now = Date.now()
    const limiter = this.rateLimiters.get(toolName)

    if (!limiter || limiter.resetAt < now) {
      this.rateLimiters.set(toolName, {
        count: 1,
        resetAt: now + tool.rateLimit.window
      })
      return true
    }

    if (limiter.count >= tool.rateLimit.requests) {
      return false
    }

    limiter.count++
    return true
  }

  /**
   * Execute a tool with rate limiting and error handling
   */
  static async executeTool(toolName: string, input: any): Promise<any> {
    const tool = this.getTool(toolName)
    if (!tool) {
      throw new Error(`Tool ${toolName} not found in MCP registry`)
    }

    // Check rate limit
    if (!this.checkRateLimit(toolName)) {
      throw new Error(`Rate limit exceeded for tool ${toolName}`)
    }

    // Validate input
    const validatedInput = tool.inputSchema.parse(input)

    // Execute with error handling
    try {
      const result = await tool.handler(validatedInput)
      const validatedOutput = tool.outputSchema.parse(result)
      return validatedOutput
    } catch (error) {
      console.error(`Error executing tool ${toolName}:`, error)
      throw error
    }
  }

  /**
   * Get all available tools (for agent context)
   */
  static getAllTools(): Array<{ name: string; description: string; category: string }> {
    return Array.from(this.tools.values()).map(tool => ({
      name: tool.name,
      description: tool.description,
      category: tool.category
    }))
  }
}

/**
 * Agent Configuration Schema
 */
export const AgentConfig = z.object({
  name: z.string(),
  description: z.string(),
  model: z.string().default('googleai/gemini-2.0-flash-exp'),
  temperature: z.number().min(0).max(1).default(0.7),
  maxTokens: z.number().optional(),
  tools: z.array(z.string()), // Tool names from MCP registry
  systemPrompt: z.string(),
  requireHumanApproval: z.boolean().default(false),
  approvalThreshold: z.number().min(0).max(1).optional(),
  memoryEnabled: z.boolean().default(true),
  ragEnabled: z.boolean().default(false),
  ragConfig: z.object({
    collectionName: z.string(),
    topK: z.number().default(5),
    threshold: z.number().default(0.7)
  }).optional()
})

export type AgentConfigType = z.infer<typeof AgentConfig>

/**
 * Agent Registry for MCP management
 */
export class AgentRegistry {
  private static agents = new Map<string, AgentConfigType>()

  static register(config: AgentConfigType): void {
    this.agents.set(config.name, config)
    console.log(`✓ Agent registered: ${config.name}`)
  }

  static getAgent(name: string): AgentConfigType | undefined {
    return this.agents.get(name)
  }

  static getAllAgents(): AgentConfigType[] {
    return Array.from(this.agents.values())
  }
}

/**
 * Workflow State Management for HITL
 */
export interface WorkflowState {
  id: string
  agentName: string
  status: 'running' | 'awaiting_approval' | 'approved' | 'rejected' | 'completed' | 'failed'
  currentStep: string
  steps: Array<{
    name: string
    status: 'pending' | 'running' | 'completed' | 'failed'
    result?: any
    error?: string
    timestamp: Date
  }>
  requiresApproval: boolean
  approvalData?: {
    requestedAt: Date
    summary: string
    impact: string
    recommendedAction: string
  }
  metadata: Record<string, any>
  createdAt: Date
  updatedAt: Date
}

export class WorkflowStateManager {
  private static states = new Map<string, WorkflowState>()

  static create(agentName: string, steps: string[]): WorkflowState {
    const state: WorkflowState = {
      id: `wf_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      agentName,
      status: 'running',
      currentStep: steps[0] || '',
      steps: steps.map(name => ({
        name,
        status: 'pending',
        timestamp: new Date()
      })),
      requiresApproval: false,
      metadata: {},
      createdAt: new Date(),
      updatedAt: new Date()
    }

    this.states.set(state.id, state)
    return state
  }

  static get(id: string): WorkflowState | undefined {
    return this.states.get(id)
  }

  static update(id: string, updates: Partial<WorkflowState>): WorkflowState | undefined {
    const state = this.states.get(id)
    if (!state) return undefined

    Object.assign(state, updates, { updatedAt: new Date() })
    return state
  }

  static requestApproval(
    id: string,
    summary: string,
    impact: string,
    recommendedAction: string
  ): WorkflowState | undefined {
    const state = this.states.get(id)
    if (!state) return undefined

    state.status = 'awaiting_approval'
    state.requiresApproval = true
    state.approvalData = {
      requestedAt: new Date(),
      summary,
      impact,
      recommendedAction
    }
    state.updatedAt = new Date()

    return state
  }

  static approve(id: string): WorkflowState | undefined {
    const state = this.states.get(id)
    if (!state || !state.requiresApproval) return undefined

    state.status = 'approved'
    state.requiresApproval = false
    state.updatedAt = new Date()

    return state
  }

  static reject(id: string, reason?: string): WorkflowState | undefined {
    const state = this.states.get(id)
    if (!state || !state.requiresApproval) return undefined

    state.status = 'rejected'
    state.requiresApproval = false
    state.metadata.rejectionReason = reason
    state.updatedAt = new Date()

    return state
  }
}

/**
 * MCP Monitoring and Metrics
 */
export class MCPMetrics {
  private static metrics = {
    toolExecutions: new Map<string, number>(),
    toolErrors: new Map<string, number>(),
    agentExecutions: new Map<string, number>(),
    workflowsCompleted: 0,
    workflowsFailed: 0,
    averageResponseTime: 0
  }

  static recordToolExecution(toolName: string, success: boolean): void {
    const executions = this.metrics.toolExecutions.get(toolName) || 0
    this.metrics.toolExecutions.set(toolName, executions + 1)

    if (!success) {
      const errors = this.metrics.toolErrors.get(toolName) || 0
      this.metrics.toolErrors.set(toolName, errors + 1)
    }
  }

  static recordAgentExecution(agentName: string): void {
    const executions = this.metrics.agentExecutions.get(agentName) || 0
    this.metrics.agentExecutions.set(agentName, executions + 1)
  }

  static recordWorkflowCompletion(success: boolean): void {
    if (success) {
      this.metrics.workflowsCompleted++
    } else {
      this.metrics.workflowsFailed++
    }
  }

  static getMetrics() {
    return {
      ...this.metrics,
      toolExecutions: Object.fromEntries(this.metrics.toolExecutions),
      toolErrors: Object.fromEntries(this.metrics.toolErrors),
      agentExecutions: Object.fromEntries(this.metrics.agentExecutions)
    }
  }
}

/**
 * Export configured AI instance
 */
export { ai as genkit }
