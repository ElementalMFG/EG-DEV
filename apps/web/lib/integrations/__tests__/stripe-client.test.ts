/**
 * Stripe Client Tests
 * PHASE8: Unit tests for Stripe integration
 */

import {
  formatAmountForStripe,
  formatAmountFromStripe,
  calculateApplicationFee,
} from '../stripe-client'

// Note: We only test utility functions, not actual Stripe API calls
// Integration tests would use Stripe test mode or mocks

describe('Stripe Client Utilities', () => {
  describe('formatAmountForStripe', () => {
    it('should convert dollars to cents for USD', () => {
      expect(formatAmountForStripe(100, 'usd')).toBe(10000)
      expect(formatAmountForStripe(50.50, 'usd')).toBe(5050)
      expect(formatAmountForStripe(0.99, 'usd')).toBe(99)
    })

    it('should handle zero amount', () => {
      expect(formatAmountForStripe(0, 'usd')).toBe(0)
    })

    it('should round to nearest cent', () => {
      expect(formatAmountForStripe(10.555, 'usd')).toBe(1056)
      expect(formatAmountForStripe(10.554, 'usd')).toBe(1055)
    })

    it('should handle large amounts', () => {
      expect(formatAmountForStripe(10000, 'usd')).toBe(1000000)
    })
  })

  describe('formatAmountFromStripe', () => {
    it('should convert cents to dollars for USD', () => {
      expect(formatAmountFromStripe(10000, 'usd')).toBe(100)
      expect(formatAmountFromStripe(5050, 'usd')).toBe(50.5)
      expect(formatAmountFromStripe(99, 'usd')).toBe(0.99)
    })

    it('should handle zero amount', () => {
      expect(formatAmountFromStripe(0, 'usd')).toBe(0)
    })

    it('should handle large amounts', () => {
      expect(formatAmountFromStripe(1000000, 'usd')).toBe(10000)
    })
  })

  describe('calculateApplicationFee', () => {
    it('should calculate 2.9% fee by default', () => {
      expect(calculateApplicationFee(10000)).toBe(290)
      expect(calculateApplicationFee(5000)).toBe(145)
    })

    it('should calculate custom percentage', () => {
      expect(calculateApplicationFee(10000, 5)).toBe(500)
      expect(calculateApplicationFee(10000, 10)).toBe(1000)
    })

    it('should handle zero amount', () => {
      expect(calculateApplicationFee(0)).toBe(0)
    })

    it('should round to nearest cent', () => {
      expect(calculateApplicationFee(1000, 2.95)).toBe(30) // 29.5 rounded
    })
  })

  describe('amount conversion round-trip', () => {
    it('should preserve amount through conversion', () => {
      const original = 99.99
      const cents = formatAmountForStripe(original, 'usd')
      const back = formatAmountFromStripe(cents, 'usd')

      expect(back).toBe(original)
    })

    it('should handle multiple conversions', () => {
      const amounts = [10, 50.50, 100, 999.99, 0.01]

      amounts.forEach(amount => {
        const cents = formatAmountForStripe(amount, 'usd')
        const back = formatAmountFromStripe(cents, 'usd')
        expect(back).toBeCloseTo(amount, 2)
      })
    })
  })
})
