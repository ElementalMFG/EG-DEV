/**
 * EG Sound and Lighting - Business-Specific AI Tools
 * Tools for lead scoring, product recommendations, and business intelligence
 */

import { z } from 'zod'
import { ai } from '../genkit.config'
import {
  LeadScoringInput,
  LeadScoringOutput,
  ProductRecommendationInput,
  ProductRecommendationOutput
} from '../genkit.config'

/**
 * Lead Scoring Tool - AI-powered lead qualification
 * Analyzes leads based on EG Sound and Lighting business criteria
 */
export const leadScoringTool = ai.defineTool(
  {
    name: 'score-lead',
    description: 'Calculate comprehensive lead score based on EG Sound and Lighting business criteria including budget, timeline, industry, and message content',
    inputSchema: LeadScoringInput,
    outputSchema: LeadScoringOutput,
  },
  async (input) => {
    let score = 0
    const recommendations: string[] = []
    const nextActions: string[] = []

    // Budget scoring (35 points max)
    if (input.budget) {
      if (input.budget >= 100000) {
        score += 35
        recommendations.push('High-value enterprise opportunity - assign senior sales rep immediately')
        nextActions.push('Schedule executive-level consultation within 24 hours')
      } else if (input.budget >= 50000) {
        score += 25
        recommendations.push('Significant opportunity - prioritize immediate follow-up')
        nextActions.push('Schedule consultation within 48 hours')
      } else if (input.budget >= 25000) {
        score += 20
        recommendations.push('Good opportunity - follow up within 48 hours')
        nextActions.push('Send detailed service information and schedule call')
      } else if (input.budget >= 10000) {
        score += 15
        recommendations.push('Standard opportunity - follow up within 72 hours')
        nextActions.push('Send equipment catalog and pricing guide')
      } else {
        score += 5
        recommendations.push('Lower budget - nurture with educational content')
        nextActions.push('Add to nurturing email sequence')
      }
    }

    // Timeline scoring (25 points max)
    const timelineScores = {
      immediate: 25,
      within_month: 20,
      within_quarter: 15,
      future: 5
    }
    if (input.timeline) {
      score += timelineScores[input.timeline]

      if (input.timeline === 'immediate') {
        recommendations.push('URGENT: Immediate timeline - contact today')
        nextActions.push('Call within 2 hours during business hours')
      }
    }

    // Industry scoring (15 points max)
    const industryScores: Record<string, number> = {
      'corporate events': 15,
      'entertainment': 12,
      'wedding': 10,
      'church': 8,
      'school': 6,
      'nonprofit': 5
    }

    const industry = input.industry?.toLowerCase() || ''
    for (const [key, value] of Object.entries(industryScores)) {
      if (industry.includes(key)) {
        score += value
        break
      }
    }

    // Previous customer bonus (15 points max)
    if (input.previousCustomer) {
      score += 15
      recommendations.push('Previous customer - offer loyalty discount and VIP service')
      nextActions.push('Check previous order history and customize proposal')
    }

    // Message content analysis (10 points max)
    const messageAnalysis = analyzeMessage(input.message)
    score += messageAnalysis.score
    recommendations.push(...messageAnalysis.recommendations)
    nextActions.push(...messageAnalysis.nextActions)

    // Determine tier based on final score
    let tier: 'enterprise' | 'vip' | 'contractor' | 'retail'
    let priorityLevel: 'low' | 'medium' | 'high' | 'urgent'

    if (score >= 80) {
      tier = 'enterprise'
      priorityLevel = 'urgent'
    } else if (score >= 60) {
      tier = 'vip'
      priorityLevel = 'high'
    } else if (score >= 40) {
      tier = 'contractor'
      priorityLevel = 'medium'
    } else {
      tier = 'retail'
      priorityLevel = 'low'
    }

    // Calculate estimated value based on score and inputs
    const baseValue = input.budget || estimateValueFromMessage(input.message)
    const estimatedValue = Math.max(baseValue * (score / 100), 500)

    // Calculate conversion probability
    const conversionProbability = Math.min(score / 100 * 0.8, 0.95)

    // Generate reasoning
    const reasoning = generateScoreReasoning(score, input, tier)

    return {
      score: Math.round(score),
      tier,
      confidence: Math.min(score / 100, 0.95),
      recommendations,
      estimatedValue,
      conversionProbability,
      reasoning,
      nextActions,
      priorityLevel
    }
  }
)

/**
 * Product Recommendation Tool - AI-powered equipment suggestions
 */
export const productRecommendationTool = ai.defineTool(
  {
    name: 'recommend-products',
    description: 'Generate intelligent product recommendations based on customer requirements and event details',
    inputSchema: ProductRecommendationInput,
    outputSchema: ProductRecommendationOutput,
  },
  async (input) => {
    // This would typically query your equipment database
    // For now, we'll simulate intelligent recommendations

    const { customerProfile, requirements } = input
    const recommendations = []
    let totalCost = 0

    // Analyze requirements for audio equipment
    if (requirements.toLowerCase().includes('sound') ||
        requirements.toLowerCase().includes('audio') ||
        requirements.toLowerCase().includes('music')) {

      const audioRec = {
        productId: 'yamaha-ql5',
        productName: 'Yamaha QL5 Digital Mixer',
        category: 'audio' as const,
        confidence: 0.9,
        reasoning: 'Professional digital mixer suitable for events requiring high-quality sound',
        estimatedCost: 4999,
        alternatives: ['yamaha-ql1', 'midas-m32']
      }
      recommendations.push(audioRec)
      totalCost += audioRec.estimatedCost
    }

    // Analyze requirements for lighting
    if (requirements.toLowerCase().includes('light') ||
        requirements.toLowerCase().includes('led') ||
        requirements.toLowerCase().includes('stage lighting')) {

      const lightingRec = {
        productId: 'chauvet-rogue-r2x',
        productName: 'Chauvet Professional Rogue R2X Wash',
        category: 'lighting' as const,
        confidence: 0.85,
        reasoning: 'Powerful LED wash lights with CMY color mixing for dynamic lighting effects',
        estimatedCost: 1299,
        alternatives: ['martin-mac-aura-xl', 'elation-paladin']
      }
      recommendations.push(lightingRec)
      totalCost += lightingRec.estimatedCost
    }

    // Calculate package discount for multiple categories
    const packageDiscount = recommendations.length > 1 ? totalCost * 0.1 : undefined

    return {
      recommendations,
      totalEstimatedCost: totalCost,
      packageDiscount,
      deliveryRecommendations: generateDeliveryRecommendations(customerProfile),
      setupRequirements: generateSetupRequirements(recommendations)
    }
  }
)

/**
 * Quote Generation Tool - Intelligent pricing and proposal creation
 */
export const quoteGenerationTool = ai.defineTool(
  {
    name: 'generate-quote',
    description: 'Generate comprehensive quotes for equipment rental or purchase with dynamic pricing',
    inputSchema: z.object({
      items: z.array(z.object({
        id: z.string(),
        quantity: z.number(),
        duration: z.number(),
        type: z.enum(['rental', 'sale', 'service'])
      })),
      customerTier: z.enum(['enterprise', 'vip', 'contractor', 'retail']),
      includeDelivery: z.boolean().default(false),
      includeSetup: z.boolean().default(false),
      eventDate: z.string().optional(),
      eventLocation: z.string().optional()
    }),
    outputSchema: z.object({
      subtotal: z.number(),
      discount: z.number(),
      deliveryCost: z.number(),
      setupCost: z.number(),
      total: z.number(),
      validUntil: z.string(),
      terms: z.array(z.string()),
      recommendations: z.array(z.string())
    }),
  },
  async (input) => {
    // This would query your pricing database
    // For demo purposes, we'll simulate quote generation

    const tierDiscounts = {
      enterprise: 0.15,
      vip: 0.10,
      contractor: 0.08,
      retail: 0.00
    }

    const discount = tierDiscounts[input.customerTier]
    const subtotal = calculateSubtotal(input.items)
    const deliveryCost = input.includeDelivery ? calculateDeliveryCost(input.eventLocation) : 0
    const setupCost = input.includeSetup ? calculateSetupCost(input.items) : 0

    const discountAmount = subtotal * discount
    const total = subtotal - discountAmount + deliveryCost + setupCost

    return {
      subtotal,
      discount: discountAmount,
      deliveryCost,
      setupCost,
      total,
      validUntil: getQuoteExpiration(),
      terms: generateQuoteTerms(input.customerTier),
      recommendations: generateQuoteRecommendations(input.items)
    }
  }
)

// Helper functions
function analyzeMessage(message: string) {
  const urgentKeywords = ['urgent', 'asap', 'immediate', 'emergency', 'tomorrow']
  const qualityKeywords = ['professional', 'high-end', 'premium', 'top-quality']
  const budgetKeywords = ['budget', 'affordable', 'cheap', 'cost-effective']

  let score = 0
  const recommendations: string[] = []
  const nextActions: string[] = []

  if (urgentKeywords.some(keyword => message.toLowerCase().includes(keyword))) {
    score += 10
    recommendations.push('Customer indicated urgency - prioritize immediate response')
    nextActions.push('Call customer directly within 2 hours')
  }

  if (qualityKeywords.some(keyword => message.toLowerCase().includes(keyword))) {
    score += 8
    recommendations.push('Customer values quality - present premium options')
    nextActions.push('Include premium equipment options in proposal')
  }

  if (budgetKeywords.some(keyword => message.toLowerCase().includes(keyword))) {
    score += 3
    recommendations.push('Price-sensitive customer - emphasize value proposition')
    nextActions.push('Prepare multiple pricing tiers')
  }

  return { score, recommendations, nextActions }
}

function estimateValueFromMessage(message: string): number {
  // Simple heuristic based on message content
  if (message.toLowerCase().includes('wedding')) return 5000
  if (message.toLowerCase().includes('corporate')) return 15000
  if (message.toLowerCase().includes('concert')) return 25000
  if (message.toLowerCase().includes('festival')) return 50000
  return 2500 // default estimate
}

function generateScoreReasoning(score: number, input: any, tier: string): string {
  const factors = []

  if (input.budget) factors.push(`Budget: $${input.budget.toLocaleString()}`)
  if (input.timeline) factors.push(`Timeline: ${input.timeline}`)
  if (input.previousCustomer) factors.push('Previous customer')

  return `Lead scored ${score}/100 based on: ${factors.join(', ')}. Classified as ${tier} tier customer.`
}

function generateDeliveryRecommendations(profile: any): string {
  if (profile.venue?.toLowerCase().includes('outdoor')) {
    return 'Recommend early delivery for outdoor setup and weather considerations'
  }
  return 'Standard delivery 2-4 hours before event start time'
}

function generateSetupRequirements(recommendations: any[]): string {
  const hasAudio = recommendations.some(r => r.category === 'audio')
  const hasLighting = recommendations.some(r => r.category === 'lighting')

  if (hasAudio && hasLighting) {
    return 'Requires technical crew for audio and lighting setup (4-6 hours setup time)'
  } else if (hasAudio) {
    return 'Requires audio engineer for setup (2-3 hours setup time)'
  } else if (hasLighting) {
    return 'Requires lighting technician for setup (2-4 hours setup time)'
  }
  return 'Standard equipment setup (1-2 hours)'
}

function calculateSubtotal(items: any[]): number {
  // Simplified calculation - in real implementation, query database
  return items.reduce((total, item) => total + (item.quantity * 1000), 0)
}

function calculateDeliveryCost(location?: string): number {
  // Simplified - in real implementation, use distance/complexity
  return location ? 150 : 0
}

function calculateSetupCost(items: any[]): number {
  // Simplified - in real implementation, calculate based on complexity
  return items.length * 100
}

function getQuoteExpiration(): string {
  const date = new Date()
  date.setDate(date.getDate() + 30)
  return date.toISOString().split('T')[0]
}

function generateQuoteTerms(tier: string): string[] {
  const baseTerms = [
    '50% deposit required to secure booking',
    'Final payment due 24 hours before event',
    'Cancellation policy: 72 hours notice required'
  ]

  if (tier === 'enterprise' || tier === 'vip') {
    baseTerms.push('Net 30 payment terms available')
  }

  return baseTerms
}

function generateQuoteRecommendations(items: any[]): string[] {
  return [
    'Consider backup equipment for critical events',
    'Setup crew available for additional fee',
    'Insurance coverage recommended for outdoor events'
  ]
}