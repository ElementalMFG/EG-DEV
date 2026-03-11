/**
 * Equipment Recommendation Flow with HITL
 * Intelligent equipment recommendations with human approval for high-value orders
 *
 * Features:
 * - RAG-powered context retrieval
 * - Customer history analysis
 * - Budget optimization
 * - Human-in-the-loop approval for >$5000 orders
 * - Alternative suggestions
 */

import { defineFlow } from '@genkit-ai/flow'
import { ai, WorkflowStateManager, MCPToolRegistry } from '../core/genkit-mcp-integration'
import { ragSystem } from '../core/rag-system'
import { z } from 'zod'

/**
 * Flow Input Schema
 */
const EquipmentRecommendationInput = z.object({
  customerId: z.string().uuid(),
  requirements: z.string().describe('Customer requirements in natural language'),
  budget: z.number().optional(),
  eventType: z.string().optional(),
  eventDate: z.string().optional(),
  attendeeCount: z.number().optional(),
  venue: z.string().optional(),
  specialRequirements: z.array(z.string()).optional()
})

/**
 * Flow Output Schema
 */
const EquipmentRecommendationOutput = z.object({
  workflowId: z.string(),
  status: z.enum(['completed', 'awaiting_approval', 'rejected']),
  recommendations: z.array(z.object({
    equipmentId: z.string(),
    name: z.string(),
    category: z.string(),
    quantity: z.number(),
    dailyRate: z.number(),
    totalCost: z.number(),
    reasoning: z.string(),
    alternatives: z.array(z.object({
      equipmentId: z.string(),
      name: z.string(),
      dailyRate: z.number()
    }))
  })),
  totalEstimatedCost: z.number(),
  packageDiscount: z.number().optional(),
  deliveryRecommendations: z.string(),
  setupRequirements: z.string(),
  requiresApproval: z.boolean(),
  approvalReason: z.string().optional()
})

export type EquipmentRecommendationInputType = z.infer<typeof EquipmentRecommendationInput>
export type EquipmentRecommendationOutputType = z.infer<typeof EquipmentRecommendationOutput>

/**
 * Equipment Recommendation Flow
 */
export const equipmentRecommendationFlow = defineFlow(
  {
    name: 'equipment-recommendation',
    inputSchema: EquipmentRecommendationInput,
    outputSchema: EquipmentRecommendationOutput,
  },
  async (input) => {
    // Create workflow state for HITL tracking
    const workflow = WorkflowStateManager.create('equipment-recommendation', [
      'fetch_customer_context',
      'search_equipment_rag',
      'analyze_requirements',
      'generate_recommendations',
      'check_approval_threshold',
      'package_results'
    ])

    try {
      // Step 1: Fetch customer context
      workflow.steps[0].status = 'running'
      const customerTool = MCPToolRegistry.getTool('lookup_customer')
      const customerData = customerTool
        ? await MCPToolRegistry.executeTool('lookup_customer', { customerId: input.customerId })
        : null

      workflow.steps[0].status = 'completed'
      workflow.steps[0].result = customerData

      // Step 2: Search equipment using RAG
      workflow.steps[1].status = 'running'

      const ragQuery = `
Customer Requirements: ${input.requirements}
Event Type: ${input.eventType || 'General'}
Budget: ${input.budget ? `$${input.budget}` : 'Flexible'}
Attendee Count: ${input.attendeeCount || 'Not specified'}
Venue: ${input.venue || 'Not specified'}
Special Requirements: ${input.specialRequirements?.join(', ') || 'None'}
`

      const customerContext = customerData?.found
        ? `
Customer: ${customerData.customer.name} (${customerData.customer.tier} tier)
Previous Rentals: ${customerData.customer.totalRentals}
Lifetime Value: $${customerData.customer.lifetimeValue}
        `.trim()
        : ''

      const recommendations = await ragSystem.getEquipmentRecommendations(
        ragQuery,
        customerContext
      )

      workflow.steps[1].status = 'completed'
      workflow.steps[1].result = recommendations

      // Step 3: Analyze requirements with AI
      workflow.steps[2].status = 'running'

      const analysisPrompt = `
You are an expert audio/visual equipment consultant. Analyze the following requirements and recommendations.

Requirements:
${ragQuery}

${customerContext}

RAG Recommendations:
${JSON.stringify(recommendations, null, 2)}

Provide a detailed analysis including:
1. Suitability of recommendations
2. Potential gaps or missing equipment
3. Budget considerations
4. Alternative options
5. Setup and delivery requirements

Format as JSON:
{
  "analysis": "...",
  "gaps": ["..."],
  "alternatives": [{\"equipmentId\": \"...\", \"name\": \"...\", \"dailyRate\": 0, \"reasoning\": \"...\"}],
  "setupRequirements": "...",
  "deliveryRecommendations": "..."
}
`

      const analysisResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: analysisPrompt,
        config: {
          temperature: 0.3,
          maxOutputTokens: 2000
        }
      })

      const analysis = JSON.parse(analysisResponse.text)
      workflow.steps[2].status = 'completed'
      workflow.steps[2].result = analysis

      // Step 4: Generate final recommendations
      workflow.steps[3].status = 'running'

      const finalRecommendations = recommendations.map((rec: any) => ({
        equipmentId: rec.equipmentId,
        name: rec.name,
        category: 'equipment',
        quantity: 1,
        dailyRate: rec.dailyRate,
        totalCost: rec.dailyRate * (input.eventDate ? 1 : 1), // Calculate based on duration
        reasoning: rec.reasoning,
        alternatives: analysis.alternatives.filter((alt: any) =>
          alt.name.toLowerCase().includes(rec.name.toLowerCase().split(' ')[0])
        ).slice(0, 2)
      }))

      const totalCost = finalRecommendations.reduce((sum: number, r: any) => sum + r.totalCost, 0)

      workflow.steps[3].status = 'completed'
      workflow.steps[3].result = { recommendations: finalRecommendations, totalCost }

      // Step 5: Check if human approval required
      workflow.steps[4].status = 'running'

      const requiresApproval = totalCost > 5000 || (customerData?.found && customerData.customer.tier === 'retail' && totalCost > 2000)
      let approvalStatus: 'completed' | 'awaiting_approval' = 'completed'

      if (requiresApproval) {
        // Request human approval
        WorkflowStateManager.requestApproval(
          workflow.id,
          `High-value equipment recommendation for ${customerData?.customer?.name || 'customer'}`,
          `Total estimated cost: $${totalCost.toLocaleString()}. Customer tier: ${customerData?.customer?.tier || 'unknown'}`,
          'Review recommendations and approve or suggest modifications'
        )

        approvalStatus = 'awaiting_approval'
        workflow.steps[4].status = 'completed'
        workflow.steps[4].result = { requiresApproval: true, waitingForApproval: true }
      } else {
        workflow.steps[4].status = 'completed'
        workflow.steps[4].result = { requiresApproval: false }
      }

      // Step 6: Package results
      workflow.steps[5].status = 'running'

      const output: EquipmentRecommendationOutputType = {
        workflowId: workflow.id,
        status: approvalStatus === 'awaiting_approval' ? 'awaiting_approval' : 'completed',
        recommendations: finalRecommendations,
        totalEstimatedCost: totalCost,
        packageDiscount: totalCost > 3000 ? totalCost * 0.1 : 0,
        deliveryRecommendations: analysis.deliveryRecommendations,
        setupRequirements: analysis.setupRequirements,
        requiresApproval,
        approvalReason: requiresApproval
          ? `Order value ($${totalCost}) exceeds ${customerData?.customer?.tier === 'retail' ? '$2,000' : '$5,000'} approval threshold`
          : undefined
      }

      workflow.steps[5].status = 'completed'
      workflow.steps[5].result = output

      WorkflowStateManager.update(workflow.id, {
        status: approvalStatus === 'awaiting_approval' ? 'awaiting_approval' : 'completed'
      })

      return output

    } catch (error) {
      console.error('Equipment recommendation flow error:', error)
      WorkflowStateManager.update(workflow.id, { status: 'failed' })
      throw error
    }
  }
)

/**
 * Approval Handler for HITL
 */
export async function handleEquipmentRecommendationApproval(
  workflowId: string,
  approved: boolean,
  modifications?: Partial<EquipmentRecommendationOutputType>
): Promise<EquipmentRecommendationOutputType> {
  const workflow = WorkflowStateManager.get(workflowId)

  if (!workflow) {
    throw new Error('Workflow not found')
  }

  if (!workflow.requiresApproval) {
    throw new Error('Workflow does not require approval')
  }

  if (approved) {
    WorkflowStateManager.approve(workflowId)

    // Get original result
    const lastStep = workflow.steps[workflow.steps.length - 1]
    const output = lastStep.result as EquipmentRecommendationOutputType

    // Apply modifications if any
    if (modifications) {
      Object.assign(output, modifications)
    }

    output.status = 'completed'

    return output
  } else {
    WorkflowStateManager.reject(workflowId, 'Rejected by human reviewer')

    const lastStep = workflow.steps[workflow.steps.length - 1]
    const output = lastStep.result as EquipmentRecommendationOutputType
    output.status = 'rejected'

    return output
  }
}
