/**
 * Business Intelligence Flow
 * PHASE6.14: Autonomous business analytics and insights generation
 *
 * Features:
 * - Revenue trend analysis
 * - Equipment utilization metrics
 * - Customer behavior insights
 * - Predictive demand forecasting
 * - Actionable business recommendations
 */

import { defineFlow } from '@genkit-ai/flow'
import { ai } from '../core/genkit-mcp-integration'
import { evaluateConfidenceTier, logConfidenceDecision } from '../core/confidence-system'
import { z } from 'zod'

const BusinessIntelligenceInput = z.object({
  analysisType: z.enum(['revenue', 'equipment', 'customers', 'demand_forecast', 'comprehensive']),
  timeRange: z.object({
    startDate: z.date(),
    endDate: z.date()
  }),
  includeForecasting: z.boolean().default(true),
  includeRecommendations: z.boolean().default(true),
  compareToLastPeriod: z.boolean().default(true)
})

const BusinessIntelligenceOutput = z.object({
  workflowId: z.string(),
  generatedAt: z.date(),
  analysisType: z.string(),
  timeRange: z.object({
    startDate: z.date(),
    endDate: z.date()
  }),
  insights: z.object({
    revenue: z.object({
      total: z.number(),
      growth: z.number(),
      trends: z.array(z.string()),
      topCategories: z.array(z.object({
        category: z.string(),
        revenue: z.number(),
        percentage: z.number()
      }))
    }).optional(),
    equipment: z.object({
      utilizationRate: z.number(),
      topPerformers: z.array(z.object({
        equipmentName: z.string(),
        utilization: z.number(),
        revenue: z.number()
      })),
      underutilized: z.array(z.object({
        equipmentName: z.string(),
        utilization: z.number(),
        reason: z.string()
      }))
    }).optional(),
    customers: z.object({
      totalActive: z.number(),
      newCustomers: z.number(),
      retentionRate: z.number(),
      lifetimeValueAvg: z.number(),
      tierDistribution: z.object({
        basic: z.number(),
        pro: z.number(),
        premium: z.number()
      })
    }).optional(),
    forecast: z.object({
      nextMonth: z.object({
        revenue: z.number(),
        confidence: z.number()
      }),
      nextQuarter: z.object({
        revenue: z.number(),
        confidence: z.number()
      }),
      peakDemandDates: z.array(z.object({
        date: z.date(),
        reason: z.string()
      }))
    }).optional()
  }),
  recommendations: z.array(z.object({
    priority: z.enum(['critical', 'high', 'medium', 'low']),
    category: z.string(),
    title: z.string(),
    description: z.string(),
    expectedImpact: z.string(),
    implementationEffort: z.enum(['low', 'medium', 'high'])
  })),
  alerts: z.array(z.object({
    severity: z.enum(['warning', 'info', 'critical']),
    message: z.string(),
    actionable: z.boolean()
  })),
  confidenceTier: z.number(),
  reasoning: z.string()
})

export type BusinessIntelligenceInputType = z.infer<typeof BusinessIntelligenceInput>
export type BusinessIntelligenceOutputType = z.infer<typeof BusinessIntelligenceOutput>

export const businessIntelligenceFlow = defineFlow(
  {
    name: 'business-intelligence',
    inputSchema: BusinessIntelligenceInput,
    outputSchema: BusinessIntelligenceOutput,
  },
  async (input) => {
    const workflowId = `bi-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    try {
      // Step 1: Generate mock data analysis prompt
      // In production, this would query actual database
      const dataAnalysisPrompt = `You are a business intelligence analyst for an audio/visual equipment rental company.

Analysis Type: ${input.analysisType}
Time Range: ${input.timeRange.startDate.toISOString().split('T')[0]} to ${input.timeRange.endDate.toISOString().split('T')[0]}

Generate realistic business intelligence insights for an AV rental company.

${input.analysisType === 'revenue' || input.analysisType === 'comprehensive' ? `
**Revenue Analysis:**
- Total revenue for period
- Growth percentage vs previous period
- Revenue by category (audio, lighting, video, staging)
- Top revenue-generating equipment
- Seasonal trends
` : ''}

${input.analysisType === 'equipment' || input.analysisType === 'comprehensive' ? `
**Equipment Utilization:**
- Overall utilization rate (percentage of time rented vs available)
- Top 5 most utilized equipment items
- Top 5 underutilized equipment (with reasons)
- Maintenance scheduling recommendations
` : ''}

${input.analysisType === 'customers' || input.analysisType === 'comprehensive' ? `
**Customer Insights:**
- Total active customers
- New customers acquired
- Retention rate
- Average customer lifetime value
- Tier distribution (basic, pro, premium)
- Customer satisfaction indicators
` : ''}

${input.includeForecasting ? `
**Demand Forecasting:**
- Next month revenue forecast (with confidence %)
- Next quarter revenue forecast (with confidence %)
- Peak demand dates and reasons
- Inventory recommendations
` : ''}

Return as JSON with this structure:
{
  "insights": {
    "revenue": { /* revenue data */ },
    "equipment": { /* equipment data */ },
    "customers": { /* customer data */ },
    "forecast": { /* forecast data */ }
  },
  "keyFindings": ["Finding 1", "Finding 2", ...],
  "alerts": [
    {
      "severity": "warning|info|critical",
      "message": "Alert message",
      "actionable": true/false
    }
  ]
}`

      const analysisResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: dataAnalysisPrompt,
        config: { temperature: 0.6, maxOutputTokens: 3000 }
      })

      const analysis = JSON.parse(analysisResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 2: Generate actionable recommendations
      let recommendations = []

      if (input.includeRecommendations) {
        const recommendationsPrompt = `Based on these business intelligence findings for an AV rental company:

${JSON.stringify(analysis.keyFindings, null, 2)}

Generate 5-8 actionable business recommendations prioritized by impact.

Return as JSON array:
[
  {
    "priority": "critical|high|medium|low",
    "category": "Revenue|Equipment|Customers|Operations|Marketing",
    "title": "Brief recommendation title",
    "description": "Detailed explanation",
    "expectedImpact": "Quantify expected benefit",
    "implementationEffort": "low|medium|high"
  }
]`

        const recommendationsResponse = await ai.generate({
          model: 'googleai/gemini-2.0-flash-exp',
          prompt: recommendationsPrompt,
          config: { temperature: 0.7, maxOutputTokens: 2000 }
        })

        recommendations = JSON.parse(recommendationsResponse.text.replace(/```json\n?|\n?```/g, ''))
      }

      // Step 3: Parse forecast dates if present
      if (analysis.insights.forecast && analysis.insights.forecast.peakDemandDates) {
        analysis.insights.forecast.peakDemandDates = analysis.insights.forecast.peakDemandDates.map((peak: any) => ({
          ...peak,
          date: new Date(peak.date)
        }))
      }

      // Step 4: Evaluate confidence tier (BI is always Tier 1 - informational only)
      const confidenceDecision = evaluateConfidenceTier(
        'content-generation',
        1, // Low value, informational
        {}
      )

      logConfidenceDecision('business-intelligence', confidenceDecision, {
        analysisType: input.analysisType,
        timeRange: input.timeRange,
        recommendationsCount: recommendations.length
      })

      const output: BusinessIntelligenceOutputType = {
        workflowId,
        generatedAt: new Date(),
        analysisType: input.analysisType,
        timeRange: input.timeRange,
        insights: {
          revenue: analysis.insights.revenue,
          equipment: analysis.insights.equipment,
          customers: analysis.insights.customers,
          forecast: analysis.insights.forecast
        },
        recommendations,
        alerts: analysis.alerts || [],
        confidenceTier: confidenceDecision.tier,
        reasoning: confidenceDecision.reasoning
      }

      return output

    } catch (error) {
      console.error('Business intelligence flow error:', error)
      throw error
    }
  }
)
