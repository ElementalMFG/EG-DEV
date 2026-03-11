/**
 * Inventory Optimization Flow
 * PHASE6.10: AI-powered inventory management and purchase recommendations
 *
 * Features:
 * - Demand forecasting
 * - Equipment utilization analysis
 * - Purchase recommendations
 * - Maintenance scheduling
 * - Stock level optimization
 * - Seasonal planning
 */

import { defineFlow } from '@genkit-ai/flow'
import { ai } from '../core/genkit-mcp-integration'
import { evaluateConfidenceTier, logConfidenceDecision, shouldProceedAutonomously, createApprovalRequest } from '../core/confidence-system'
import { z } from 'zod'

const InventoryOptimizationInput = z.object({
  analysisType: z.enum(['demand_forecast', 'purchase_recommendations', 'maintenance_schedule', 'comprehensive']),
  timeHorizon: z.enum(['1_month', '3_months', '6_months', '1_year']).default('3_months'),
  currentInventory: z.array(z.object({
    equipmentId: z.string(),
    equipmentName: z.string(),
    category: z.string(),
    quantity: z.number(),
    utilizationRate: z.number(), // 0-1
    condition: z.enum(['new', 'excellent', 'good', 'fair', 'needs_maintenance']),
    purchaseDate: z.date(),
    lastMaintenanceDate: z.date().optional()
  })),
  upcomingEvents: z.array(z.object({
    eventDate: z.date(),
    eventType: z.string(),
    estimatedAttendees: z.number()
  })).optional(),
  budget: z.number().optional(),
  autoPurchase: z.boolean().default(false)
})

const InventoryOptimizationOutput = z.object({
  workflowId: z.string(),
  generatedAt: z.date(),
  analysisType: z.string(),
  timeHorizon: z.string(),
  demandForecast: z.object({
    nextMonth: z.record(z.string(), z.number()), // category -> demand score
    nextQuarter: z.record(z.string(), z.number()),
    peakPeriods: z.array(z.object({
      startDate: z.date(),
      endDate: z.date(),
      reason: z.string(),
      expectedDemandIncrease: z.number()
    })),
    trending: z.array(z.object({
      category: z.string(),
      trend: z.enum(['increasing', 'decreasing', 'stable']),
      changePercentage: z.number()
    }))
  }),
  utilizationAnalysis: z.object({
    overutilized: z.array(z.object({
      equipmentName: z.string(),
      utilizationRate: z.number(),
      recommendedAdditionalUnits: z.number(),
      estimatedRevenueLoss: z.number()
    })),
    underutilized: z.array(z.object({
      equipmentName: z.string(),
      utilizationRate: z.number(),
      recommendation: z.enum(['sell', 'bundle', 'market_more', 'keep']),
      reasoning: z.string()
    })),
    optimal: z.array(z.string())
  }),
  purchaseRecommendations: z.array(z.object({
    priority: z.enum(['critical', 'high', 'medium', 'low']),
    equipmentType: z.string(),
    category: z.string(),
    quantity: z.number(),
    estimatedCost: z.number(),
    reasoning: z.string(),
    expectedROI: z.number(),
    paybackPeriod: z.number(), // months
    status: z.enum(['approved', 'pending_approval', 'recommended'])
  })),
  maintenanceSchedule: z.array(z.object({
    equipmentId: z.string(),
    equipmentName: z.string(),
    scheduledDate: z.date(),
    maintenanceType: z.enum(['routine', 'repair', 'inspection', 'calibration']),
    priority: z.enum(['urgent', 'high', 'normal', 'low']),
    estimatedCost: z.number(),
    estimatedDowntime: z.number() // hours
  })),
  stockLevelRecommendations: z.array(z.object({
    equipmentType: z.string(),
    currentStock: z.number(),
    recommendedStock: z.number(),
    reasoning: z.string()
  })),
  confidenceTier: z.number(),
  requiresApproval: z.boolean(),
  totalInvestmentRequired: z.number(),
  expectedAnnualReturn: z.number(),
  reasoning: z.string()
})

export type InventoryOptimizationInputType = z.infer<typeof InventoryOptimizationInput>
export type InventoryOptimizationOutputType = z.infer<typeof InventoryOptimizationOutput>

export const inventoryOptimizationFlow = defineFlow(
  {
    name: 'inventory-optimization',
    inputSchema: InventoryOptimizationInput,
    outputSchema: InventoryOptimizationOutput,
  },
  async (input) => {
    const workflowId = `inventory-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    try {
      // Step 1: Demand forecasting
      const forecastPrompt = `Analyze demand forecast for AV equipment rental business.

Time Horizon: ${input.timeHorizon}
Current Inventory (${input.currentInventory.length} items):
${input.currentInventory.slice(0, 10).map(item =>
  `- ${item.equipmentName} (${item.category}): ${item.quantity} units, ${(item.utilizationRate * 100).toFixed(0)}% utilization`
).join('\n')}

${input.upcomingEvents ? `Upcoming Events: ${input.upcomingEvents.length} scheduled` : ''}

Generate demand forecast:
1. Next month demand by category (score 0-100)
2. Next quarter demand by category
3. Peak periods (dates, reasons, expected increase %)
4. Trending categories (increasing/decreasing/stable with % change)

Consider:
- Wedding season (May-October): High demand for lighting, audio
- Corporate events (Jan-Mar, Sep-Nov): AV, video equipment
- Festival season (Jun-Sep): Large-scale audio, staging
- Holiday events (Nov-Dec): Lighting, decorations

Return as JSON:
{
  "nextMonth": {
    "audio": 75,
    "lighting": 85,
    "video": 60,
    "staging": 50
  },
  "nextQuarter": {
    "audio": 80,
    "lighting": 90,
    "video": 70,
    "staging": 65
  },
  "peakPeriods": [
    {
      "startDate": "2025-05-01",
      "endDate": "2025-10-31",
      "reason": "Wedding season",
      "expectedDemandIncrease": 40
    }
  ],
  "trending": [
    {
      "category": "lighting",
      "trend": "increasing",
      "changePercentage": 25
    }
  ]
}`

      const forecastResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: forecastPrompt,
        config: { temperature: 0.6, maxOutputTokens: 2000 }
      })

      const forecast = JSON.parse(forecastResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Convert date strings to Date objects
      forecast.peakPeriods = forecast.peakPeriods.map((period: any) => ({
        ...period,
        startDate: new Date(period.startDate),
        endDate: new Date(period.endDate)
      }))

      // Step 2: Utilization analysis
      const utilizationPrompt = `Analyze equipment utilization for AV rental inventory.

Equipment List:
${input.currentInventory.map(item =>
  `- ${item.equipmentName}: ${(item.utilizationRate * 100).toFixed(0)}% utilization, ${item.quantity} units, ${item.condition}`
).join('\n')}

Identify:
1. Overutilized equipment (>80%): recommend additional units, estimate revenue loss
2. Underutilized equipment (<40%): recommend action (sell/bundle/market/keep)
3. Optimal equipment (40-80%): list names only

Return as JSON:
{
  "overutilized": [
    {
      "equipmentName": "...",
      "utilizationRate": 0.92,
      "recommendedAdditionalUnits": 3,
      "estimatedRevenueLoss": 5000
    }
  ],
  "underutilized": [
    {
      "equipmentName": "...",
      "utilizationRate": 0.25,
      "recommendation": "sell|bundle|market_more|keep",
      "reasoning": "Explanation"
    }
  ],
  "optimal": ["Equipment 1", "Equipment 2"]
}`

      const utilizationResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: utilizationPrompt,
        config: { temperature: 0.5, maxOutputTokens: 2500 }
      })

      const utilization = JSON.parse(utilizationResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 3: Purchase recommendations
      const purchasePrompt = `Generate equipment purchase recommendations for AV rental business.

Demand Forecast: ${JSON.stringify(forecast.nextQuarter)}
Overutilized Equipment: ${utilization.overutilized.length} items
Budget: ${input.budget ? `$${input.budget}` : 'Not specified'}
Time Horizon: ${input.timeHorizon}

Generate 5-10 prioritized purchase recommendations:
- Include equipment type, category, quantity
- Estimated cost, expected ROI, payback period (months)
- Priority: critical/high/medium/low
- Reasoning based on demand and utilization

Return as JSON array:
[
  {
    "priority": "critical",
    "equipmentType": "LED Moving Head Lights",
    "category": "lighting",
    "quantity": 8,
    "estimatedCost": 12000,
    "reasoning": "High demand, overutilized, wedding season approaching",
    "expectedROI": 2.5,
    "paybackPeriod": 8
  }
]`

      const purchaseResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: purchasePrompt,
        config: { temperature: 0.7, maxOutputTokens: 3000 }
      })

      const purchases = JSON.parse(purchaseResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 4: Evaluate each purchase recommendation
      const purchaseRecommendations = purchases.map((purchase: any) => {
        const confidenceDecision = evaluateConfidenceTier(
          'inventory-purchase',
          purchase.estimatedCost,
          {}
        )

        return {
          ...purchase,
          status: shouldProceedAutonomously(confidenceDecision) && input.autoPurchase
            ? 'approved'
            : confidenceDecision.requiresApproval
            ? 'pending_approval'
            : 'recommended'
        }
      })

      // Step 5: Maintenance scheduling
      const maintenancePrompt = `Generate preventive maintenance schedule for AV equipment.

Equipment requiring attention:
${input.currentInventory
  .filter(item => item.condition === 'needs_maintenance' || item.condition === 'fair')
  .map(item => `- ${item.equipmentName}: ${item.condition}, last maintenance: ${item.lastMaintenanceDate?.toISOString().split('T')[0] || 'Never'}`)
  .join('\n')}

Generate maintenance schedule for next ${input.timeHorizon}:
- Include routine maintenance for all equipment
- Prioritize items needing repair
- Estimate cost and downtime

Return as JSON array:
[
  {
    "equipmentId": "...",
    "equipmentName": "...",
    "scheduledDate": "2025-02-15",
    "maintenanceType": "routine|repair|inspection|calibration",
    "priority": "urgent|high|normal|low",
    "estimatedCost": 500,
    "estimatedDowntime": 24
  }
]`

      const maintenanceResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: maintenancePrompt,
        config: { temperature: 0.5, maxOutputTokens: 2500 }
      })

      const maintenance = JSON.parse(maintenanceResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Convert scheduled dates to Date objects
      const maintenanceSchedule = maintenance.map((m: any) => ({
        ...m,
        scheduledDate: new Date(m.scheduledDate)
      }))

      // Step 6: Stock level recommendations
      const stockPrompt = `Recommend optimal stock levels based on demand forecast and utilization.

Current Inventory:
${input.currentInventory.slice(0, 15).map(item =>
  `- ${item.equipmentName} (${item.category}): ${item.quantity} units, ${(item.utilizationRate * 100).toFixed(0)}% utilization`
).join('\n')}

Demand Forecast: ${JSON.stringify(forecast.nextQuarter)}

For each major equipment type, recommend optimal stock level with reasoning.

Return as JSON array:
[
  {
    "equipmentType": "...",
    "currentStock": 10,
    "recommendedStock": 15,
    "reasoning": "Explanation based on demand and utilization"
  }
]`

      const stockResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: stockPrompt,
        config: { temperature: 0.6, maxOutputTokens: 2000 }
      })

      const stockLevelRecommendations = JSON.parse(stockResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 7: Calculate totals
      const totalInvestmentRequired = purchaseRecommendations.reduce((sum: number, p: any) => sum + p.estimatedCost, 0)
      const expectedAnnualReturn = purchaseRecommendations.reduce((sum: number, p: any) =>
        sum + (p.estimatedCost * p.expectedROI), 0
      )

      // Step 8: Overall confidence evaluation
      const confidenceDecision = evaluateConfidenceTier(
        'inventory-purchase',
        totalInvestmentRequired,
        {}
      )

      logConfidenceDecision('inventory-optimization', confidenceDecision, {
        analysisType: input.analysisType,
        timeHorizon: input.timeHorizon,
        totalInvestmentRequired,
        purchaseCount: purchaseRecommendations.length
      })

      const output: InventoryOptimizationOutputType = {
        workflowId,
        generatedAt: new Date(),
        analysisType: input.analysisType,
        timeHorizon: input.timeHorizon,
        demandForecast: forecast,
        utilizationAnalysis: utilization,
        purchaseRecommendations,
        maintenanceSchedule,
        stockLevelRecommendations,
        confidenceTier: confidenceDecision.tier,
        requiresApproval: confidenceDecision.requiresApproval,
        totalInvestmentRequired,
        expectedAnnualReturn,
        reasoning: confidenceDecision.reasoning
      }

      return output

    } catch (error) {
      console.error('Inventory optimization flow error:', error)
      throw error
    }
  }
)
