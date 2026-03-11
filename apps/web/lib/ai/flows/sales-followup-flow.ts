/**
 * Sales Follow-Up Flow
 * PHASE6.9: Automated follow-up for quotes and leads
 *
 * Features:
 * - Quote expiration monitoring
 * - Reminder email scheduling
 * - Cold lead re-engagement
 * - Incentive offers
 * - Call scheduling for high-value leads
 * - Nurture sequence transition
 */

import { defineFlow } from '@genkit-ai/flow'
import { ai } from '../core/genkit-mcp-integration'
import { evaluateConfidenceTier, logConfidenceDecision } from '../core/confidence-system'
import { z } from 'zod'

const SalesFollowUpInput = z.object({
  entityType: z.enum(['quote', 'lead']),
  entityId: z.string().uuid(),
  customerInfo: z.object({
    id: z.string().uuid().optional(),
    name: z.string(),
    email: z.string().email(),
    phone: z.string().optional(),
    company: z.string().optional()
  }),
  entityData: z.object({
    value: z.number(),
    createdDate: z.date(),
    status: z.string(),
    lastContactDate: z.date().optional(),
    contactCount: z.number().default(0),
    temperature: z.enum(['hot', 'warm', 'cold']).optional()
  }),
  followUpTrigger: z.enum([
    'quote_sent',
    'quote_expiring_soon',
    'quote_expired',
    'no_response_3days',
    'no_response_7days',
    'cold_lead_reengagement'
  ])
})

const SalesFollowUpOutput = z.object({
  workflowId: z.string(),
  followUpActions: z.array(z.object({
    action: z.enum(['send_email', 'send_sms', 'schedule_call', 'create_task', 'move_to_nurture']),
    channel: z.enum(['email', 'sms', 'phone', 'internal']),
    timing: z.string(),
    priority: z.enum(['immediate', 'high', 'medium', 'low']),
    content: z.string(),
    metadata: z.record(z.any()).optional()
  })),
  incentiveOffered: z.object({
    type: z.enum(['discount', 'upgrade', 'free_delivery', 'extended_trial', 'none']),
    value: z.number().optional(),
    description: z.string().optional(),
    expiresIn: z.string().optional()
  }),
  nextFollowUpDate: z.date(),
  moveToNurture: z.boolean(),
  confidenceTier: z.number(),
  reasoning: z.string()
})

export type SalesFollowUpInputType = z.infer<typeof SalesFollowUpInput>
export type SalesFollowUpOutputType = z.infer<typeof SalesFollowUpOutput>

export const salesFollowUpFlow = defineFlow(
  {
    name: 'sales-followup',
    inputSchema: SalesFollowUpInput,
    outputSchema: SalesFollowUpOutput,
  },
  async (input) => {
    const workflowId = `followup-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    try {
      // Calculate days since creation and last contact
      const now = new Date()
      const daysSinceCreated = Math.floor((now.getTime() - input.entityData.createdDate.getTime()) / (1000 * 60 * 60 * 24))
      const daysSinceLastContact = input.entityData.lastContactDate
        ? Math.floor((now.getTime() - input.entityData.lastContactDate.getTime()) / (1000 * 60 * 60 * 24))
        : daysSinceCreated

      // Use AI to generate personalized follow-up strategy
      const strategyPrompt = `You are a sales follow-up expert for EG Sound and Lighting (audio/visual equipment rental).

Entity Type: ${input.entityType}
Customer: ${input.customerInfo.name} (${input.customerInfo.company || 'Individual'})
Value: $${input.entityData.value}
Status: ${input.entityData.status}
Days Since Created: ${daysSinceCreated}
Days Since Last Contact: ${daysSinceLastContact}
Contact Count: ${input.entityData.contactCount}
Temperature: ${input.entityData.temperature || 'Unknown'}
Trigger: ${input.followUpTrigger}

Create a personalized follow-up strategy.

Return JSON:
{
  "strategy": "Overall approach",
  "tone": "Email tone",
  "emailSubject": "Subject line",
  "emailBody": "Email body (200-300 words)",
  "callToAction": "Clear next step",
  "incentive": {
    "shouldOffer": true,
    "type": "discount",
    "value": 10,
    "description": "10% discount"
  },
  "urgency": "high",
  "followUpTiming": "3 days"
}`

      const strategyResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: strategyPrompt,
        config: { temperature: 0.7, maxOutputTokens: 1500 }
      })

      const strategy = JSON.parse(strategyResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Build follow-up actions
      const followUpActions = []

      switch (input.followUpTrigger) {
        case 'quote_sent':
          followUpActions.push({
            action: 'send_email' as const,
            channel: 'email' as const,
            timing: 'immediate',
            priority: 'high' as const,
            content: `Subject: ${strategy.emailSubject}\n\n${strategy.emailBody}`,
            metadata: { templateType: 'quote_confirmation' }
          })
          break

        case 'no_response_3days':
          followUpActions.push({
            action: 'send_email' as const,
            channel: 'email' as const,
            timing: 'immediate',
            priority: 'medium' as const,
            content: `Subject: Questions about your quote?\n\nHi ${input.customerInfo.name},\n\nI wanted to check in and see if you had any questions about the quote we sent.\n\n${strategy.callToAction}`,
            metadata: { templateType: 'check_in' }
          })
          break

        case 'no_response_7days':
        case 'quote_expiring_soon':
          const incentiveText = strategy.incentive.shouldOffer
            ? `\n\nSpecial offer: ${strategy.incentive.description}.`
            : ''

          followUpActions.push({
            action: 'send_email' as const,
            channel: 'email' as const,
            timing: 'immediate',
            priority: 'high' as const,
            content: `Subject: ${strategy.emailSubject}\n\n${strategy.emailBody}${incentiveText}`,
            metadata: { templateType: 'reminder_with_urgency', incentiveOffered: strategy.incentive.shouldOffer }
          })

          if (input.entityData.value > 10000) {
            followUpActions.push({
              action: 'schedule_call' as const,
              channel: 'phone' as const,
              timing: 'within 24 hours',
              priority: 'high' as const,
              content: `Call ${input.customerInfo.name} to discuss ${input.entityType} valued at $${input.entityData.value}`,
              metadata: { callType: 'high_value_followup' }
            })
          }
          break
      }

      const moveToNurture = daysSinceCreated > 14
      const followUpDays = strategy.followUpTiming.includes('week') ? 7 : 3
      const nextFollowUpDate = new Date()
      nextFollowUpDate.setDate(nextFollowUpDate.getDate() + followUpDays)

      const confidenceDecision = evaluateConfidenceTier(
        'sales-discount',
        strategy.incentive.value || 0,
        { customerTier: 'basic', previousSuccessRate: 0.85 }
      )

      logConfidenceDecision('sales-followup', confidenceDecision, {
        entityType: input.entityType,
        entityId: input.entityId,
        value: input.entityData.value
      })

      const incentiveOffered = {
        type: (strategy.incentive.type || 'none') as 'discount' | 'upgrade' | 'free_delivery' | 'extended_trial' | 'none',
        value: strategy.incentive.value,
        description: strategy.incentive.description,
        expiresIn: strategy.incentive.type !== 'none' ? '7 days' : undefined
      }

      return {
        workflowId,
        followUpActions,
        incentiveOffered,
        nextFollowUpDate,
        moveToNurture,
        confidenceTier: confidenceDecision.tier,
        reasoning: `Follow-up strategy: ${strategy.strategy}. ${confidenceDecision.reasoning}`
      }

    } catch (error) {
      console.error('Sales follow-up flow error:', error)
      throw error
    }
  }
)
