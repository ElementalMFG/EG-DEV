/**
 * Confidence Tier System for AI Flows
 * PHASE6: 4-tier confidence system for autonomous operations
 *
 * Tiers:
 * - Tier 1 (95%): Fully autonomous, no approval needed
 * - Tier 2 (3%): Auto-execute + notify admin
 * - Tier 3 (1.5%): Review & approve before execution
 * - Tier 4 (0.5%): Human-led with AI assistance
 */

import { z } from 'zod'

export type ConfidenceTier = 1 | 2 | 3 | 4

export interface ConfidenceDecision {
  tier: ConfidenceTier
  confidence: number // 0-1
  autoExecute: boolean
  requiresApproval: boolean
  notifyAdmin: boolean
  reasoning: string
  riskFactors: string[]
  mitigations: string[]
}

export interface ConfidenceThresholds {
  tier1Max: number // Max value for auto-execution (Tier 1)
  tier2Max: number // Max value for auto + notify (Tier 2)
  tier3Max: number // Max value for review first (Tier 3)
  // Tier 4: Everything above tier3Max
}

/**
 * Default confidence thresholds by operation type
 */
export const DEFAULT_THRESHOLDS: Record<string, ConfidenceThresholds> = {
  'content-generation': {
    tier1Max: 1000, // Product descriptions, specs
    tier2Max: 5000, // Industry news, event recaps
    tier3Max: 10000, // Thought leadership
  },
  'quote-generation': {
    tier1Max: 5000, // Standard equipment
    tier2Max: 15000, // Custom packages
    tier3Max: 50000, // High-value, complex
  },
  'order-fulfillment': {
    tier1Max: 2000, // Standard orders
    tier2Max: 10000, // Large orders
    tier3Max: 25000, // Bulk/special handling
  },
  'inventory-purchase': {
    tier1Max: 500, // Consumables
    tier2Max: 5000, // Standard equipment
    tier3Max: 20000, // Major purchases
  },
  'sales-discount': {
    tier1Max: 5, // Up to 5% discount
    tier2Max: 10, // Up to 10% discount
    tier3Max: 20, // Up to 20% discount
  },
  'content-publishing': {
    tier1Max: 1, // Auto-publish safe content
    tier2Max: 2, // Review recommended
    tier3Max: 3, // Must review
  }
}

/**
 * Evaluate confidence tier based on value and operation type
 */
export function evaluateConfidenceTier(
  operationType: keyof typeof DEFAULT_THRESHOLDS,
  value: number,
  additionalFactors?: {
    customerTier?: 'basic' | 'pro' | 'premium'
    previousSuccessRate?: number
    riskFactors?: string[]
  }
): ConfidenceDecision {
  const thresholds = DEFAULT_THRESHOLDS[operationType]

  let tier: ConfidenceTier
  let reasoning: string
  const riskFactors: string[] = additionalFactors?.riskFactors || []

  // Determine base tier by value
  if (value <= thresholds.tier1Max) {
    tier = 1
    reasoning = `Value ($${value}) within Tier 1 threshold ($${thresholds.tier1Max})`
  } else if (value <= thresholds.tier2Max) {
    tier = 2
    reasoning = `Value ($${value}) within Tier 2 threshold ($${thresholds.tier2Max})`
  } else if (value <= thresholds.tier3Max) {
    tier = 3
    reasoning = `Value ($${value}) within Tier 3 threshold ($${thresholds.tier3Max})`
  } else {
    tier = 4
    reasoning = `Value ($${value}) exceeds Tier 3 threshold ($${thresholds.tier3Max})`
  }

  // Adjust tier based on additional factors
  if (additionalFactors?.customerTier === 'basic' && tier === 1 && value > thresholds.tier1Max * 0.8) {
    tier = 2
    reasoning += '. Elevated to Tier 2 for basic customer tier.'
    riskFactors.push('Basic customer tier with high value')
  }

  if (additionalFactors?.previousSuccessRate && additionalFactors.previousSuccessRate < 0.8) {
    if (tier < 3) {
      tier = Math.min(tier + 1, 3) as ConfidenceTier
      reasoning += `. Elevated due to lower success rate (${(additionalFactors.previousSuccessRate * 100).toFixed(0)}%).`
      riskFactors.push('Historical success rate below 80%')
    }
  }

  // Determine execution permissions
  const autoExecute = tier <= 2
  const requiresApproval = tier >= 3
  const notifyAdmin = tier === 2 || tier === 3

  // Calculate confidence score (0-1)
  const maxValue = thresholds.tier3Max * 2
  const normalizedValue = Math.min(value / maxValue, 1)
  const confidence = Math.max(0.1, 1 - normalizedValue)

  // Generate mitigations
  const mitigations: string[] = []
  if (tier >= 3) {
    mitigations.push('Human review required before execution')
  }
  if (tier === 2) {
    mitigations.push('Admin will be notified after auto-execution')
  }
  if (riskFactors.length > 0) {
    mitigations.push('Additional monitoring and logging enabled')
  }

  return {
    tier,
    confidence,
    autoExecute,
    requiresApproval,
    notifyAdmin,
    reasoning,
    riskFactors,
    mitigations
  }
}

/**
 * Check if operation should proceed based on confidence
 */
export function shouldProceedAutonomously(decision: ConfidenceDecision): boolean {
  return decision.autoExecute && !decision.requiresApproval
}

/**
 * Get human-readable tier description
 */
export function getTierDescription(tier: ConfidenceTier): string {
  switch (tier) {
    case 1:
      return 'Tier 1: Fully Autonomous (95% of operations)'
    case 2:
      return 'Tier 2: Auto-Execute + Notify (3% of operations)'
    case 3:
      return 'Tier 3: Review & Approve First (1.5% of operations)'
    case 4:
      return 'Tier 4: Human-Led with AI Assist (0.5% of operations)'
  }
}

/**
 * Log confidence decision for audit trail
 */
export function logConfidenceDecision(
  operationType: string,
  decision: ConfidenceDecision,
  metadata?: Record<string, any>
): void {
  const logEntry = {
    timestamp: new Date().toISOString(),
    operationType,
    tier: decision.tier,
    tierDescription: getTierDescription(decision.tier),
    confidence: decision.confidence,
    autoExecute: decision.autoExecute,
    requiresApproval: decision.requiresApproval,
    notifyAdmin: decision.notifyAdmin,
    reasoning: decision.reasoning,
    riskFactors: decision.riskFactors,
    mitigations: decision.mitigations,
    metadata
  }

  console.log('[Confidence System]', JSON.stringify(logEntry, null, 2))

  // In production, this would write to ai_operations table
  // For now, console logging for development
}

/**
 * Create approval request for Tier 3/4 operations
 */
export interface ApprovalRequest {
  id: string
  operationType: string
  tier: ConfidenceTier
  value: number
  summary: string
  details: string
  reasoning: string
  riskFactors: string[]
  mitigations: string[]
  requestedAt: Date
  expiresAt: Date
  status: 'pending' | 'approved' | 'rejected' | 'expired'
}

export function createApprovalRequest(
  operationType: string,
  decision: ConfidenceDecision,
  summary: string,
  details: string,
  value: number
): ApprovalRequest {
  return {
    id: `approval-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    operationType,
    tier: decision.tier,
    value,
    summary,
    details,
    reasoning: decision.reasoning,
    riskFactors: decision.riskFactors,
    mitigations: decision.mitigations,
    requestedAt: new Date(),
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    status: 'pending'
  }
}

/**
 * Batch confidence evaluation for multiple items
 */
export function evaluateBatchConfidence(
  operationType: keyof typeof DEFAULT_THRESHOLDS,
  items: Array<{ value: number; metadata?: any }>,
  additionalFactors?: Parameters<typeof evaluateConfidenceTier>[2]
): {
  overallTier: ConfidenceTier
  totalValue: number
  itemDecisions: ConfidenceDecision[]
  batchReasoning: string
} {
  const itemDecisions = items.map(item =>
    evaluateConfidenceTier(operationType, item.value, additionalFactors)
  )

  const totalValue = items.reduce((sum, item) => sum + item.value, 0)
  const highestTier = Math.max(...itemDecisions.map(d => d.tier)) as ConfidenceTier

  const overallDecision = evaluateConfidenceTier(operationType, totalValue, additionalFactors)
  const overallTier = Math.max(highestTier, overallDecision.tier) as ConfidenceTier

  const batchReasoning = `Batch of ${items.length} items with total value $${totalValue}. ` +
    `Highest individual tier: ${highestTier}. Overall batch tier: ${overallTier}.`

  return {
    overallTier,
    totalValue,
    itemDecisions,
    batchReasoning
  }
}
