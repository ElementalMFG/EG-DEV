/**
 * Pricing Utilities Tests
 * PHASE8: Unit tests for dynamic pricing system
 */

import {
  calculateRentalPrice,
  calculateSalePrice,
  isHighDemandPeriod,
  validateCoupon,
  type PricingContext,
} from '../pricing'

describe('Pricing Utilities', () => {
  describe('calculateRentalPrice', () => {
    it('should calculate daily rental price correctly', () => {
      const startDate = new Date('2025-01-15')
      const endDate = new Date('2025-01-17') // 2 days

      const result = calculateRentalPrice(100, 600, startDate, endDate)

      expect(result.days).toBe(2)
      expect(result.weeks).toBe(0)
      expect(result.subtotal).toBe(200) // 2 * 100
    })

    it('should calculate weekly rental price correctly', () => {
      const startDate = new Date('2025-01-15')
      const endDate = new Date('2025-01-29') // 14 days = 2 weeks

      const result = calculateRentalPrice(100, 600, startDate, endDate)

      expect(result.days).toBe(14)
      expect(result.weeks).toBe(2)
      expect(result.subtotal).toBe(1200) // 2 * 600
    })

    it('should apply customer tier discount', () => {
      const startDate = new Date('2025-01-15')
      const endDate = new Date('2025-01-17')

      const result = calculateRentalPrice(100, 600, startDate, endDate, 1, {
        customerTier: 'premium', // 10% discount
      })

      expect(result.discounts).toHaveLength(1)
      expect(result.discounts[0].type).toBe('customer_tier')
      expect(result.discounts[0].amount).toBe(20) // 10% of 200
      expect(result.total).toBe(180) // 200 - 20
    })

    it('should apply surge pricing during high demand', () => {
      const startDate = new Date('2025-06-15') // Wedding season
      const endDate = new Date('2025-06-17')

      const result = calculateRentalPrice(100, 600, startDate, endDate)

      expect(result.surgeMultiplier).toBe(1.2)
      expect(result.subtotal).toBe(240) // 200 * 1.2
    })

    it('should apply bulk discount for 5+ items', () => {
      const startDate = new Date('2025-01-15')
      const endDate = new Date('2025-01-17')

      const result = calculateRentalPrice(100, 600, startDate, endDate, 5)

      expect(result.discounts).toContainEqual({
        type: 'bulk',
        amount: 10, // 5% of 200
        description: 'Bulk rental discount (5%)',
      })
    })

    it('should handle mix of discounts and surges', () => {
      const startDate = new Date('2025-06-15') // High demand
      const endDate = new Date('2025-06-17')

      const result = calculateRentalPrice(100, 600, startDate, endDate, 5, {
        customerTier: 'premium',
      })

      // Base: 200, Surge: 240
      // Premium discount: 24 (10% of 240)
      // Bulk discount: 12 (5% of 240)
      // Total discounts: 36
      // Final: 240 - 36 = 204
      expect(result.surgeMultiplier).toBe(1.2)
      expect(result.discounts).toHaveLength(2)
      expect(result.total).toBe(204)
    })
  })

  describe('calculateSalePrice', () => {
    it('should calculate sale price with tax', () => {
      const result = calculateSalePrice(1000, { includesTax: true })

      expect(result.subtotal).toBe(1000)
      expect(result.tax).toBeGreaterThan(0)
      expect(result.total).toBeGreaterThan(1000)
    })

    it('should apply customer tier discount', () => {
      const result = calculateSalePrice(1000, {
        customerTier: 'pro', // 5% discount
      })

      expect(result.discounts).toHaveLength(1)
      expect(result.discounts[0].amount).toBe(50)
      expect(result.subtotal).toBe(950)
    })

    it('should apply bulk quantity discount', () => {
      const result = calculateSalePrice(1000, { quantity: 5 })

      expect(result.discounts).toContainEqual({
        type: 'bulk',
        amount: 50,
        description: 'Bulk purchase discount (5%)',
      })
    })
  })

  describe('isHighDemandPeriod', () => {
    it('should detect wedding season', () => {
      const date = new Date('2025-06-15')
      expect(isHighDemandPeriod(date)).toBe(true)
    })

    it('should detect holiday season', () => {
      const date = new Date('2025-12-20')
      expect(isHighDemandPeriod(date)).toBe(true)
    })

    it('should detect corporate event season', () => {
      const date = new Date('2025-09-15')
      expect(isHighDemandPeriod(date)).toBe(true)
    })

    it('should return false for off-season', () => {
      const date = new Date('2025-02-15')
      expect(isHighDemandPeriod(date)).toBe(false)
    })
  })

  describe('validateCoupon', () => {
    it('should validate WELCOME10 coupon', () => {
      const result = validateCoupon('WELCOME10', 500)

      expect(result.valid).toBe(true)
      expect(result.discountPercentage).toBe(10)
      expect(result.discountAmount).toBe(50)
    })

    it('should validate RENTAL50 coupon with minimum', () => {
      const result = validateCoupon('RENTAL50', 1000)

      expect(result.valid).toBe(true)
      expect(result.discountAmount).toBe(50)
    })

    it('should reject RENTAL50 below minimum', () => {
      const result = validateCoupon('RENTAL50', 400)

      expect(result.valid).toBe(false)
      expect(result.error).toContain('minimum')
    })

    it('should validate SAVE20 coupon', () => {
      const result = validateCoupon('SAVE20', 500)

      expect(result.valid).toBe(true)
      expect(result.discountPercentage).toBe(20)
    })

    it('should reject invalid coupon code', () => {
      const result = validateCoupon('INVALID', 500)

      expect(result.valid).toBe(false)
      expect(result.error).toContain('Invalid')
    })
  })
})
