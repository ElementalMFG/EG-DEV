/**
 * Payment Intent API Tests
 * PHASE8: Integration tests for payment creation endpoint
 */

import { NextRequest } from 'next/server'
import { POST } from '../create-intent/route'

// Mock Stripe client
jest.mock('@/lib/integrations/stripe-client', () => ({
  createPaymentIntent: jest.fn().mockResolvedValue({
    id: 'pi_test_123',
    client_secret: 'pi_test_123_secret_456',
    amount: 10000,
    currency: 'usd',
  }),
  formatAmountForStripe: jest.fn((amount) => amount * 100),
}))

describe('Payment Intent API', () => {
  describe('POST /api/payments/create-intent', () => {
    it('should create payment intent successfully', async () => {
      const request = new NextRequest('http://localhost:3000/api/payments/create-intent', {
        method: 'POST',
        body: JSON.stringify({
          amount: 100,
          currency: 'usd',
          orderId: 'ORD-123',
          customerEmail: 'test@example.com',
        }),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data).toHaveProperty('clientSecret')
      expect(data).toHaveProperty('paymentIntentId')
      expect(data.paymentIntentId).toBe('pi_test_123')
    })

    it('should return error for invalid amount', async () => {
      const request = new NextRequest('http://localhost:3000/api/payments/create-intent', {
        method: 'POST',
        body: JSON.stringify({
          amount: 0,
          currency: 'usd',
        }),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data).toHaveProperty('error')
      expect(data.error).toContain('Invalid amount')
    })

    it('should return error for negative amount', async () => {
      const request = new NextRequest('http://localhost:3000/api/payments/create-intent', {
        method: 'POST',
        body: JSON.stringify({
          amount: -50,
          currency: 'usd',
        }),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toContain('Invalid amount')
    })

    it('should handle missing amount', async () => {
      const request = new NextRequest('http://localhost:3000/api/payments/create-intent', {
        method: 'POST',
        body: JSON.stringify({
          currency: 'usd',
        }),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toContain('Invalid amount')
    })

    it('should use default currency', async () => {
      const { createPaymentIntent } = require('@/lib/integrations/stripe-client')

      const request = new NextRequest('http://localhost:3000/api/payments/create-intent', {
        method: 'POST',
        body: JSON.stringify({
          amount: 100,
          orderId: 'ORD-123',
        }),
      })

      await POST(request)

      expect(createPaymentIntent).toHaveBeenCalledWith(
        expect.objectContaining({
          currency: 'usd',
        })
      )
    })

    it('should include metadata in payment intent', async () => {
      const { createPaymentIntent } = require('@/lib/integrations/stripe-client')

      const request = new NextRequest('http://localhost:3000/api/payments/create-intent', {
        method: 'POST',
        body: JSON.stringify({
          amount: 100,
          orderId: 'ORD-123',
          customerEmail: 'test@example.com',
        }),
      })

      await POST(request)

      expect(createPaymentIntent).toHaveBeenCalledWith(
        expect.objectContaining({
          metadata: {
            orderId: 'ORD-123',
            customerEmail: 'test@example.com',
          },
        })
      )
    })
  })
})
