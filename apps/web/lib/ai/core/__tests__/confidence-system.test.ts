/**
 * Confidence System Tests
 * PHASE8: Unit tests for AI confidence tier system
 */

import {
  evaluateConfidenceTier,
  shouldProceedAutonomously,
  getTierDescription,
  evaluateBatchConfidence,
  DEFAULT_THRESHOLDS,
  type ConfidenceTier,
} from '../confidence-system'

describe('Confidence System', () => {
  describe('evaluateConfidenceTier', () => {
    describe('quote-generation thresholds', () => {
      it('should assign Tier 1 for values <= $5k', () => {
        const decision = evaluateConfidenceTier('quote-generation', 5000)

        expect(decision.tier).toBe(1)
        expect(decision.autoExecute).toBe(true)
        expect(decision.requiresApproval).toBe(false)
        expect(decision.notifyAdmin).toBe(false)
      })

      it('should assign Tier 2 for values $5k-$15k', () => {
        const decision = evaluateConfidenceTier('quote-generation', 10000)

        expect(decision.tier).toBe(2)
        expect(decision.autoExecute).toBe(true)
        expect(decision.requiresApproval).toBe(false)
        expect(decision.notifyAdmin).toBe(true)
      })

      it('should assign Tier 3 for values $15k-$50k', () => {
        const decision = evaluateConfidenceTier('quote-generation', 30000)

        expect(decision.tier).toBe(3)
        expect(decision.autoExecute).toBe(false)
        expect(decision.requiresApproval).toBe(true)
        expect(decision.notifyAdmin).toBe(true)
      })

      it('should assign Tier 4 for values > $50k', () => {
        const decision = evaluateConfidenceTier('quote-generation', 60000)

        expect(decision.tier).toBe(4)
        expect(decision.autoExecute).toBe(false)
        expect(decision.requiresApproval).toBe(true)
        expect(decision.notifyAdmin).toBe(true)
      })
    })

    describe('order-fulfillment thresholds', () => {
      it('should assign Tier 1 for values <= $2k', () => {
        const decision = evaluateConfidenceTier('order-fulfillment', 2000)

        expect(decision.tier).toBe(1)
      })

      it('should assign Tier 2 for values $2k-$10k', () => {
        const decision = evaluateConfidenceTier('order-fulfillment', 5000)

        expect(decision.tier).toBe(2)
      })

      it('should assign Tier 3 for values $10k-$25k', () => {
        const decision = evaluateConfidenceTier('order-fulfillment', 15000)

        expect(decision.tier).toBe(3)
      })
    })

    describe('inventory-purchase thresholds', () => {
      it('should assign Tier 1 for values <= $500', () => {
        const decision = evaluateConfidenceTier('inventory-purchase', 500)

        expect(decision.tier).toBe(1)
      })

      it('should assign Tier 2 for values $500-$5k', () => {
        const decision = evaluateConfidenceTier('inventory-purchase', 3000)

        expect(decision.tier).toBe(2)
      })

      it('should assign Tier 3 for values $5k-$20k', () => {
        const decision = evaluateConfidenceTier('inventory-purchase', 10000)

        expect(decision.tier).toBe(3)
      })
    })

    describe('content-publishing thresholds', () => {
      it('should assign Tier 1 for safe content', () => {
        const decision = evaluateConfidenceTier('content-publishing', 1)

        expect(decision.tier).toBe(1)
      })

      it('should assign Tier 2 for review-recommended content', () => {
        const decision = evaluateConfidenceTier('content-publishing', 2)

        expect(decision.tier).toBe(2)
      })

      it('should assign Tier 3 for must-review content', () => {
        const decision = evaluateConfidenceTier('content-publishing', 3)

        expect(decision.tier).toBe(3)
      })
    })

    describe('risk factor adjustments', () => {
      it('should elevate tier for basic customer with high value', () => {
        const decision = evaluateConfidenceTier('quote-generation', 4500, {
          customerTier: 'basic',
        })

        // 4500 is >80% of tier1Max (5000), so should elevate to Tier 2
        expect(decision.tier).toBe(2)
        expect(decision.riskFactors).toContain('Basic customer tier with high value')
      })

      it('should not elevate for premium customer', () => {
        const decision = evaluateConfidenceTier('quote-generation', 4500, {
          customerTier: 'premium',
        })

        // Premium customers don't get elevated
        expect(decision.tier).toBe(1)
      })

      it('should elevate tier for low success rate', () => {
        const decision = evaluateConfidenceTier('quote-generation', 3000, {
          previousSuccessRate: 0.75, // Below 80%
        })

        // Should be Tier 1 normally, elevated to Tier 2
        expect(decision.tier).toBe(2)
        expect(decision.riskFactors).toContain('Historical success rate below 80%')
      })

      it('should not elevate for high success rate', () => {
        const decision = evaluateConfidenceTier('quote-generation', 3000, {
          previousSuccessRate: 0.95,
        })

        expect(decision.tier).toBe(1)
      })
    })

    describe('confidence score calculation', () => {
      it('should return high confidence for low values', () => {
        const decision = evaluateConfidenceTier('quote-generation', 1000)

        expect(decision.confidence).toBeGreaterThan(0.9)
      })

      it('should return low confidence for high values', () => {
        const decision = evaluateConfidenceTier('quote-generation', 100000)

        expect(decision.confidence).toBeLessThan(0.5)
      })
    })

    describe('reasoning generation', () => {
      it('should include value and threshold in reasoning', () => {
        const decision = evaluateConfidenceTier('quote-generation', 3000)

        expect(decision.reasoning).toContain('3000')
        expect(decision.reasoning).toContain('5000')
        expect(decision.reasoning).toContain('Tier 1')
      })

      it('should explain tier elevation', () => {
        const decision = evaluateConfidenceTier('quote-generation', 4500, {
          customerTier: 'basic',
        })

        expect(decision.reasoning).toContain('Elevated to Tier 2')
        expect(decision.reasoning).toContain('basic customer tier')
      })
    })
  })

  describe('shouldProceedAutonomously', () => {
    it('should return true for Tier 1', () => {
      const decision = evaluateConfidenceTier('quote-generation', 1000)

      expect(shouldProceedAutonomously(decision)).toBe(true)
    })

    it('should return true for Tier 2', () => {
      const decision = evaluateConfidenceTier('quote-generation', 10000)

      expect(shouldProceedAutonomously(decision)).toBe(true)
    })

    it('should return false for Tier 3', () => {
      const decision = evaluateConfidenceTier('quote-generation', 30000)

      expect(shouldProceedAutonomously(decision)).toBe(false)
    })

    it('should return false for Tier 4', () => {
      const decision = evaluateConfidenceTier('quote-generation', 60000)

      expect(shouldProceedAutonomously(decision)).toBe(false)
    })
  })

  describe('getTierDescription', () => {
    it('should return correct description for Tier 1', () => {
      const description = getTierDescription(1)

      expect(description).toContain('Fully Autonomous')
      expect(description).toContain('95%')
    })

    it('should return correct description for Tier 2', () => {
      const description = getTierDescription(2)

      expect(description).toContain('Auto-Execute + Notify')
      expect(description).toContain('3%')
    })

    it('should return correct description for Tier 3', () => {
      const description = getTierDescription(3)

      expect(description).toContain('Review & Approve')
      expect(description).toContain('1.5%')
    })

    it('should return correct description for Tier 4', () => {
      const description = getTierDescription(4)

      expect(description).toContain('Human-Led')
      expect(description).toContain('0.5%')
    })
  })

  describe('evaluateBatchConfidence', () => {
    it('should use highest tier from items', () => {
      const items = [
        { value: 1000 }, // Tier 1
        { value: 10000 }, // Tier 2
        { value: 2000 }, // Tier 1
      ]

      const result = evaluateBatchConfidence('quote-generation', items)

      expect(result.overallTier).toBe(2) // Highest tier
      expect(result.totalValue).toBe(13000)
      expect(result.itemDecisions).toHaveLength(3)
    })

    it('should evaluate total value as well', () => {
      const items = [
        { value: 3000 }, // Tier 1
        { value: 3000 }, // Tier 1
        { value: 3000 }, // Tier 1
      ]

      const result = evaluateBatchConfidence('quote-generation', items)

      // Total is 9000, which is Tier 2
      expect(result.totalValue).toBe(9000)
      expect(result.overallTier).toBeGreaterThanOrEqual(2)
    })

    it('should include reasoning', () => {
      const items = [
        { value: 1000 },
        { value: 2000 },
      ]

      const result = evaluateBatchConfidence('quote-generation', items)

      expect(result.batchReasoning).toContain('Batch of 2 items')
      expect(result.batchReasoning).toContain('3000')
    })
  })

  describe('DEFAULT_THRESHOLDS', () => {
    it('should have all required operation types', () => {
      expect(DEFAULT_THRESHOLDS).toHaveProperty('content-generation')
      expect(DEFAULT_THRESHOLDS).toHaveProperty('quote-generation')
      expect(DEFAULT_THRESHOLDS).toHaveProperty('order-fulfillment')
      expect(DEFAULT_THRESHOLDS).toHaveProperty('inventory-purchase')
      expect(DEFAULT_THRESHOLDS).toHaveProperty('sales-discount')
      expect(DEFAULT_THRESHOLDS).toHaveProperty('content-publishing')
    })

    it('should have increasing thresholds', () => {
      Object.values(DEFAULT_THRESHOLDS).forEach(threshold => {
        expect(threshold.tier1Max).toBeLessThan(threshold.tier2Max)
        expect(threshold.tier2Max).toBeLessThan(threshold.tier3Max)
      })
    })
  })
})
