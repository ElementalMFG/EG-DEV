/**
 * Lead Qualification Flow
 * PHASE6.1: AI-powered lead scoring and qualification
 *
 * Features:
 * - Intelligent lead scoring (0-100)
 * - Qualification based on BANT criteria
 * - Auto-assignment to sales team
 * - Follow-up sequence recommendation
 * - Conversion probability prediction
 */

import { defineFlow } from '@genkit-ai/flow'
import { ai } from '../core/genkit-mcp-integration'
import { evaluateConfidenceTier, logConfidenceDecision } from '../core/confidence-system'
import { z } from 'zod'

const LeadQualificationInput = z.object({
  leadId: z.string(),
  source: z.enum(['website_form', 'phone_call', 'email', 'referral', 'social_media', 'trade_show', 'other']),
  contactInfo: z.object({
    name: z.string(),
    email: z.string(),
    phone: z.string().optional(),
    company: z.string().optional(),
    jobTitle: z.string().optional()
  }),
  inquiry: z.object({
    eventType: z.enum(['corporate', 'wedding', 'concert', 'conference', 'festival', 'private_party', 'other']),
    eventDate: z.date().optional(),
    attendees: z.number().optional(),
    budget: z.number().optional(),
    equipmentNeeds: z.array(z.string()),
    message: z.string(),
    urgency: z.enum(['immediate', 'within_week', 'within_month', 'planning', 'flexible']).default('flexible')
  }),
  behaviorData: z.object({
    websiteVisits: z.number().default(1),
    pagesViewed: z.array(z.string()).optional(),
    previousInquiries: z.number().default(0)
  }).optional()
})

const LeadQualificationOutput = z.object({
  workflowId: z.string(),
  leadId: z.string(),
  qualificationDate: z.date(),
  score: z.number(),
  grade: z.enum(['A', 'B', 'C', 'D', 'F']),
  status: z.enum(['qualified', 'nurture', 'disqualified']),
  classification: z.object({
    temperature: z.enum(['hot', 'warm', 'cold']),
    priority: z.enum(['critical', 'high', 'medium', 'low']),
    segment: z.enum(['enterprise', 'mid_market', 'small_business', 'individual'])
  }),
  bant: z.object({
    budget: z.object({
      score: z.number(),
      assessment: z.string(),
      estimated: z.number().optional()
    }),
    authority: z.object({
      score: z.number(),
      assessment: z.string(),
      decisionMaker: z.boolean()
    }),
    need: z.object({
      score: z.number(),
      assessment: z.string(),
      urgency: z.enum(['immediate', 'within_week', 'within_month', 'planning', 'flexible'])
    }),
    timeline: z.object({
      score: z.number(),
      assessment: z.string(),
      estimatedCloseDate: z.date().optional()
    })
  }),
  predictions: z.object({
    conversionProbability: z.number(),
    estimatedDealValue: z.number(),
    timeToConversion: z.number()
  }),
  recommendations: z.object({
    assignedTo: z.string(),
    followUpSequence: z.array(z.object({
      step: z.number(),
      timing: z.string(),
      channel: z.enum(['email', 'phone', 'sms']),
      message: z.string(),
      objective: z.string()
    })),
    nextBestAction: z.string(),
    suggestedOffer: z.string().optional()
  }),
  confidenceTier: z.number(),
  reasoning: z.string()
})

export type LeadQualificationInputType = z.infer<typeof LeadQualificationInput>
export type LeadQualificationOutputType = z.infer<typeof LeadQualificationOutput>

export const leadQualificationFlow = defineFlow(
  {
    name: 'lead-qualification',
    inputSchema: LeadQualificationInput,
    outputSchema: LeadQualificationOutput,
  },
  async (input) => {
    const workflowId = `lead-qual-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    try {
      // BANT Analysis
      const bantPrompt = `Analyze lead qualification using BANT for AV equipment rental.

Contact: ${input.contactInfo.name} (${input.contactInfo.email}), Company: ${input.contactInfo.company || 'N/A'}, Title: ${input.contactInfo.jobTitle || 'N/A'}
Event: ${input.inquiry.eventType}, Date: ${input.inquiry.eventDate?.toISOString().split('T')[0] || 'Not specified'}, Attendees: ${input.inquiry.attendees || 'Unknown'}
Budget: ${input.inquiry.budget ? `$${input.inquiry.budget}` : 'Not specified'}, Equipment: ${input.inquiry.equipmentNeeds.join(', ')}
Message: "${input.inquiry.message}", Urgency: ${input.inquiry.urgency}

Return JSON: {"budget": {"score": 0, "assessment": "", "estimated": 0}, "authority": {"score": 0, "assessment": "", "decisionMaker": false}, "need": {"score": 0, "assessment": "", "urgency": "flexible"}, "timeline": {"score": 0, "assessment": "", "estimatedCloseDate": null}}`

      const bantResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: bantPrompt,
        config: { temperature: 0.5, maxOutputTokens: 1500 }
      })

      const bant = JSON.parse(bantResponse.text.replace(/```json\n?|\n?```/g, ''))
      if (bant.timeline.estimatedCloseDate) bant.timeline.estimatedCloseDate = new Date(bant.timeline.estimatedCloseDate)

      const leadScore = Math.round((bant.budget.score * 0.25) + (bant.authority.score * 0.25) + (bant.need.score * 0.30) + (bant.timeline.score * 0.20))
      const behaviorBonus = input.behaviorData ? Math.min(input.behaviorData.websiteVisits * 2, 10) + (input.behaviorData.previousInquiries > 0 ? 5 : 0) : 0
      const finalScore = Math.min(leadScore + behaviorBonus, 100)

      const grade: 'A' | 'B' | 'C' | 'D' | 'F' = finalScore >= 80 ? 'A' : finalScore >= 65 ? 'B' : finalScore >= 50 ? 'C' : finalScore >= 35 ? 'D' : 'F'
      const status: 'qualified' | 'nurture' | 'disqualified' = finalScore >= 65 ? 'qualified' : finalScore >= 40 ? 'nurture' : 'disqualified'
      const temperature: 'hot' | 'warm' | 'cold' = finalScore >= 75 && input.inquiry.urgency === 'immediate' ? 'hot' : finalScore >= 60 ? 'warm' : 'cold'
      const priority: 'critical' | 'high' | 'medium' | 'low' = temperature === 'hot' ? 'critical' : temperature === 'warm' && finalScore >= 70 ? 'high' : finalScore >= 50 ? 'medium' : 'low'
      const segment: 'enterprise' | 'mid_market' | 'small_business' | 'individual' = input.contactInfo.company && input.inquiry.attendees && input.inquiry.attendees > 500 ? 'enterprise' : input.contactInfo.company && input.inquiry.attendees && input.inquiry.attendees > 100 ? 'mid_market' : input.contactInfo.company ? 'small_business' : 'individual'

      const predictions = {
        conversionProbability: finalScore / 100 * 0.85,
        estimatedDealValue: input.inquiry.budget || (input.inquiry.attendees ? input.inquiry.attendees * 15 : 3000),
        timeToConversion: temperature === 'hot' ? 7 : temperature === 'warm' ? 14 : 30
      }

      const recommendations = {
        assignedTo: segment === 'enterprise' || predictions.estimatedDealValue > 10000 ? 'Senior Sales Rep' : predictions.estimatedDealValue > 3000 ? 'Mid-Level Sales Rep' : 'Junior Sales Rep',
        followUpSequence: [
          {
            step: 1,
            timing: temperature === 'hot' ? 'Within 1 hour' : 'Within 24 hours',
            channel: 'phone' as const,
            message: `Hi ${input.contactInfo.name}, thanks for reaching out about ${input.inquiry.eventType} equipment.`,
            objective: 'Qualify further and schedule consultation'
          },
          {
            step: 2,
            timing: temperature === 'hot' ? 'Within 24 hours' : 'Within 3 days',
            channel: 'email' as const,
            message: 'Follow up email with detailed quote',
            objective: 'Provide formal proposal'
          }
        ],
        nextBestAction: temperature === 'hot' ? 'Call immediately to discuss event requirements' : 'Send personalized email with equipment recommendations',
        suggestedOffer: temperature === 'hot' && input.inquiry.urgency === 'immediate' ? '10% discount for booking this week' : undefined
      }

      const confidenceDecision = evaluateConfidenceTier('content-generation', 1, {})
      logConfidenceDecision('lead-qualification', confidenceDecision, { leadId: input.leadId, score: finalScore })

      return {
        workflowId,
        leadId: input.leadId,
        qualificationDate: new Date(),
        score: finalScore,
        grade,
        status,
        classification: { temperature, priority, segment },
        bant,
        predictions,
        recommendations,
        confidenceTier: confidenceDecision.tier,
        reasoning: confidenceDecision.reasoning
      }
    } catch (error) {
      console.error('Lead qualification flow error:', error)
      throw error
    }
  }
)
