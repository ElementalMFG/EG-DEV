/**
 * Customer Intelligence Flow
 * PHASE6.15: AI-powered customer behavior analysis and personalization
 *
 * Features:
 * - Customer segmentation
 * - Lifetime value prediction
 * - Churn risk analysis
 * - Personalized recommendations
 * - Next-best-action suggestions
 * - Engagement scoring
 */

import { defineFlow } from '@genkit-ai/flow'
import { ai } from '../core/genkit-mcp-integration'
import { evaluateConfidenceTier, logConfidenceDecision } from '../core/confidence-system'
import { z } from 'zod'

const CustomerIntelligenceInput = z.object({
  customerId: z.string(),
  analysisType: z.enum(['individual', 'segment', 'cohort', 'comprehensive']),
  customerData: z.object({
    tier: z.enum(['basic', 'pro', 'premium']),
    registeredDate: z.date(),
    totalOrders: z.number(),
    totalSpent: z.number(),
    lastOrderDate: z.date().optional(),
    averageOrderValue: z.number(),
    preferredCategories: z.array(z.string()),
    orderFrequency: z.number(), // orders per month
    emailEngagement: z.number(), // 0-1
    supportTickets: z.number()
  }),
  recentActivity: z.array(z.object({
    type: z.enum(['order', 'quote_request', 'email_click', 'website_visit', 'support_ticket']),
    date: z.date(),
    metadata: z.record(z.string(), z.any()).optional()
  })).optional(),
  includeRecommendations: z.boolean().default(true)
})

const CustomerIntelligenceOutput = z.object({
  workflowId: z.string(),
  customerId: z.string(),
  generatedAt: z.date(),
  profile: z.object({
    segment: z.enum(['high_value', 'growing', 'at_risk', 'dormant', 'new']),
    lifetimeValue: z.number(),
    predictedLifetimeValue: z.number(),
    engagementScore: z.number(), // 0-100
    healthScore: z.number(), // 0-100
    churnRisk: z.enum(['low', 'medium', 'high', 'critical']),
    churnProbability: z.number() // 0-1
  }),
  insights: z.object({
    strengths: z.array(z.string()),
    concerns: z.array(z.string()),
    opportunities: z.array(z.string()),
    behaviorPatterns: z.array(z.object({
      pattern: z.string(),
      frequency: z.string(),
      impact: z.enum(['positive', 'neutral', 'negative'])
    }))
  }),
  predictions: z.object({
    nextPurchaseDate: z.date().optional(),
    nextPurchaseCategory: z.string().optional(),
    nextPurchaseValue: z.number().optional(),
    upgradePotential: z.object({
      toTier: z.enum(['pro', 'premium']),
      probability: z.number(),
      expectedIncrease: z.number()
    }).optional()
  }),
  recommendations: z.array(z.object({
    type: z.enum(['marketing', 'sales', 'retention', 'upsell', 'engagement']),
    priority: z.enum(['critical', 'high', 'medium', 'low']),
    action: z.string(),
    reasoning: z.string(),
    expectedImpact: z.string(),
    channels: z.array(z.enum(['email', 'sms', 'phone', 'in_app']))
  })),
  nextBestActions: z.array(z.object({
    action: z.string(),
    timing: z.string(),
    message: z.string(),
    expectedOutcome: z.string()
  })),
  personalization: z.object({
    recommendedProducts: z.array(z.string()),
    contentTopics: z.array(z.string()),
    communicationFrequency: z.enum(['daily', 'weekly', 'biweekly', 'monthly']),
    preferredChannels: z.array(z.enum(['email', 'sms', 'phone']))
  }),
  confidenceTier: z.number(),
  reasoning: z.string()
})

export type CustomerIntelligenceInputType = z.infer<typeof CustomerIntelligenceInput>
export type CustomerIntelligenceOutputType = z.infer<typeof CustomerIntelligenceOutput>

export const customerIntelligenceFlow = defineFlow(
  {
    name: 'customer-intelligence',
    inputSchema: CustomerIntelligenceInput,
    outputSchema: CustomerIntelligenceOutput,
  },
  async (input) => {
    const workflowId = `customer-intel-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    try {
      // Step 1: Customer profiling and segmentation
      const profilePrompt = `Analyze customer profile for AV equipment rental business.

Customer ID: ${input.customerId}
Tier: ${input.customerData.tier}
Registered: ${input.customerData.registeredDate.toISOString().split('T')[0]}
Total Orders: ${input.customerData.totalOrders}
Total Spent: $${input.customerData.totalSpent}
Last Order: ${input.customerData.lastOrderDate?.toISOString().split('T')[0] || 'Never'}
Average Order Value: $${input.customerData.averageOrderValue}
Order Frequency: ${input.customerData.orderFrequency} per month
Preferred Categories: ${input.customerData.preferredCategories.join(', ')}
Email Engagement: ${(input.customerData.emailEngagement * 100).toFixed(0)}%
Support Tickets: ${input.customerData.supportTickets}

Analyze and classify:
1. Segment: high_value, growing, at_risk, dormant, new
2. Current lifetime value (LTV)
3. Predicted lifetime value (next 2 years)
4. Engagement score (0-100)
5. Health score (0-100)
6. Churn risk: low/medium/high/critical
7. Churn probability (0-1)

Consider:
- Recency, frequency, monetary value (RFM)
- Engagement trends
- Order patterns

Return as JSON:
{
  "segment": "high_value",
  "lifetimeValue": ${input.customerData.totalSpent},
  "predictedLifetimeValue": 0,
  "engagementScore": 0,
  "healthScore": 0,
  "churnRisk": "low",
  "churnProbability": 0.1
}`

      const profileResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: profilePrompt,
        config: { temperature: 0.5, maxOutputTokens: 1500 }
      })

      const profile = JSON.parse(profileResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 2: Behavioral insights analysis
      const insightsPrompt = `Generate behavioral insights for this customer.

Profile: ${JSON.stringify(profile)}
Customer Data: ${JSON.stringify(input.customerData)}
${input.recentActivity ? `Recent Activity: ${input.recentActivity.length} events` : ''}

Identify:
1. Strengths (3-5): Positive behaviors to reinforce
2. Concerns (2-4): Negative patterns or risks
3. Opportunities (3-5): Growth or expansion potential
4. Behavior Patterns: Recurring behaviors with frequency and impact

Return as JSON:
{
  "strengths": ["Strength 1", "Strength 2", ...],
  "concerns": ["Concern 1", "Concern 2", ...],
  "opportunities": ["Opportunity 1", "Opportunity 2", ...],
  "behaviorPatterns": [
    {
      "pattern": "Orders primarily during wedding season",
      "frequency": "Seasonal (May-Oct)",
      "impact": "positive"
    }
  ]
}`

      const insightsResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: insightsPrompt,
        config: { temperature: 0.7, maxOutputTokens: 2000 }
      })

      const insights = JSON.parse(insightsResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 3: Predictive analytics
      const predictionsPrompt = `Make predictive forecasts for this customer.

Customer Profile: ${JSON.stringify(profile)}
Order Frequency: ${input.customerData.orderFrequency} per month
Preferred Categories: ${input.customerData.preferredCategories.join(', ')}
Current Tier: ${input.customerData.tier}
Average Order Value: $${input.customerData.averageOrderValue}

Predict:
1. Next purchase date (if likely in next 90 days)
2. Next purchase category (most likely)
3. Next purchase value (estimated)
4. Upgrade potential (if tier upgrade is likely)

Return as JSON:
{
  "nextPurchaseDate": "2025-03-15" or null,
  "nextPurchaseCategory": "lighting" or null,
  "nextPurchaseValue": 2500 or null,
  "upgradePotential": {
    "toTier": "premium",
    "probability": 0.65,
    "expectedIncrease": 15000
  } or null
}`

      const predictionsResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: predictionsPrompt,
        config: { temperature: 0.6, maxOutputTokens: 1000 }
      })

      const predictions = JSON.parse(predictionsResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Convert date string to Date object if present
      if (predictions.nextPurchaseDate) {
        predictions.nextPurchaseDate = new Date(predictions.nextPurchaseDate)
      }

      // Step 4: Generate actionable recommendations
      const recommendationsPrompt = `Generate strategic recommendations for customer engagement.

Customer: ${input.customerId}
Segment: ${profile.segment}
Churn Risk: ${profile.churnRisk}
Insights: ${JSON.stringify(insights)}
Predictions: ${JSON.stringify(predictions)}

Create 5-8 prioritized recommendations across:
- Marketing: Content, campaigns, offers
- Sales: Upsell, cross-sell opportunities
- Retention: Prevent churn, increase loyalty
- Engagement: Communication, touchpoints

Return as JSON array:
[
  {
    "type": "retention",
    "priority": "critical",
    "action": "Send personalized win-back offer",
    "reasoning": "60 days since last order, high churn risk",
    "expectedImpact": "30% probability of re-engagement",
    "channels": ["email", "sms"]
  }
]`

      const recommendationsResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: recommendationsPrompt,
        config: { temperature: 0.7, maxOutputTokens: 2500 }
      })

      const recommendations = JSON.parse(recommendationsResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 5: Next-best-action suggestions
      const nextBestActionsPrompt = `Suggest immediate next-best-actions for this customer.

Current Situation:
- Segment: ${profile.segment}
- Health Score: ${profile.healthScore}
- Churn Risk: ${profile.churnRisk}
- Last Order: ${input.customerData.lastOrderDate?.toISOString().split('T')[0] || 'Never'}

Generate 3-5 time-sensitive actions with:
- Specific action to take
- Optimal timing
- Message/offer to send
- Expected outcome

Return as JSON array:
[
  {
    "action": "Send equipment recommendation email",
    "timing": "Within 24 hours",
    "message": "Hi [Name], based on your recent lighting rentals, check out our new LED moving heads...",
    "expectedOutcome": "15% open rate, 3% click-through"
  }
]`

      const nextBestActionsResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: nextBestActionsPrompt,
        config: { temperature: 0.7, maxOutputTokens: 1500 }
      })

      const nextBestActions = JSON.parse(nextBestActionsResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 6: Personalization preferences
      const personalizationPrompt = `Create personalization profile for customer communications.

Customer Data:
- Preferred Categories: ${input.customerData.preferredCategories.join(', ')}
- Email Engagement: ${(input.customerData.emailEngagement * 100).toFixed(0)}%
- Order Frequency: ${input.customerData.orderFrequency} per month

Determine:
1. Recommended products/equipment (5-8 specific items)
2. Content topics they'd find valuable (5-6 topics)
3. Optimal communication frequency
4. Preferred channels (ranked)

Return as JSON:
{
  "recommendedProducts": ["Product 1", "Product 2", ...],
  "contentTopics": ["Topic 1", "Topic 2", ...],
  "communicationFrequency": "weekly",
  "preferredChannels": ["email", "sms"]
}`

      const personalizationResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: personalizationPrompt,
        config: { temperature: 0.6, maxOutputTokens: 1500 }
      })

      const personalization = JSON.parse(personalizationResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 7: Confidence evaluation (always Tier 1 - informational only)
      const confidenceDecision = evaluateConfidenceTier(
        'content-generation',
        1, // Low value, informational
        {}
      )

      logConfidenceDecision('customer-intelligence', confidenceDecision, {
        customerId: input.customerId,
        segment: profile.segment,
        churnRisk: profile.churnRisk,
        analysisType: input.analysisType
      })

      const output: CustomerIntelligenceOutputType = {
        workflowId,
        customerId: input.customerId,
        generatedAt: new Date(),
        profile,
        insights,
        predictions,
        recommendations,
        nextBestActions,
        personalization,
        confidenceTier: confidenceDecision.tier,
        reasoning: confidenceDecision.reasoning
      }

      return output

    } catch (error) {
      console.error('Customer intelligence flow error:', error)
      throw error
    }
  }
)
