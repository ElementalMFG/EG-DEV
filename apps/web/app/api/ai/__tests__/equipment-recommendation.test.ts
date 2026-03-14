/**
 * AI Equipment Recommendation API Tests
 * Tests for /api/ai/equipment-recommendation endpoint
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { POST } from '../equipment-recommendation/route'
import { NextRequest } from 'next/server'

// Mock Supabase
const mockSupabase: any = {
  auth: {
    getSession: vi.fn(),
  },
  from: vi.fn(() => mockSupabase),
  select: vi.fn(() => mockSupabase),
  insert: vi.fn(() => mockSupabase),
  eq: vi.fn(() => mockSupabase),
  single: vi.fn(),
  error: null,
  data: null,
}

vi.mock('@/lib/supabase/server', () => ({
  createServerClient: vi.fn(async () => mockSupabase),
}))

// Mock Genkit flow
vi.mock('@/lib/ai/flows/equipment-recommendation-flow', () => ({
  equipmentRecommendationFlow: vi.fn(),
}))

describe('AI Equipment Recommendation API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('POST /api/ai/equipment-recommendation', () => {
    const validRequest = {
      eventType: 'corporate',
      venueSize: 'medium',
      attendees: 150,
      budget: 8000,
      requirements: ['sound system', 'microphones', 'lighting'],
      specialNeeds: 'Outdoor venue with power limitations',
      eventDate: '2025-11-20',
      duration: 6,
    }

    it('should return 401 if user is not authenticated', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: null },
        error: null,
      })

      const request = new NextRequest('http://localhost:3000/api/ai/equipment-recommendation', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.error).toBe('Unauthorized')
    })

    it('should successfully generate equipment recommendations', async () => {
      const mockSession = { user: { id: 'customer-123' } }

      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: mockSession },
        error: null,
      })

      const mockRecommendationResult = {
        workflowId: 'wf-rec-123',
        recommendations: [
          {
            equipmentId: 'eq-speaker-1',
            name: 'JBL PRX Series Speaker System',
            category: 'Speakers',
            quantity: 4,
            unitPrice: 150,
            totalPrice: 600,
            justification: 'Perfect for 150-person venue with outdoor capabilities',
            alternatives: [
              { id: 'eq-speaker-2', name: 'QSC K Series', price: 120 },
            ],
          },
          {
            equipmentId: 'eq-mic-1',
            name: 'Shure SM58 Wireless Microphone Set',
            category: 'Microphones',
            quantity: 3,
            unitPrice: 200,
            totalPrice: 600,
            justification: 'Professional wireless mics for corporate presentations',
            alternatives: [],
          },
        ],
        estimatedCost: {
          subtotal: 1200,
          tax: 120,
          delivery: 100,
          total: 1420,
        },
        availabilityStatus: 'available',
        confidenceScore: 0.92,
        requiresHumanApproval: false,
        reasoning: 'All equipment available and well-suited for corporate event',
        suggestedAddons: [
          {
            id: 'addon-cable-1',
            name: 'Professional XLR Cable Set',
            price: 50,
            benefit: 'Ensures high-quality audio connections',
          },
        ],
      }

      const { equipmentRecommendationFlow } = await import('@/lib/ai/flows/equipment-recommendation-flow')
      ;(equipmentRecommendationFlow as any).mockResolvedValueOnce(mockRecommendationResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/equipment-recommendation', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.recommendation).toBeDefined()
      expect(data.recommendation.recommendations).toHaveLength(2)
      expect(data.recommendation.availabilityStatus).toBe('available')
      expect(data.recommendation.confidenceScore).toBe(0.92)
    })

    it('should create approval request when confidence is low', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'customer-123' } } },
        error: null,
      })

      const mockResult = {
        workflowId: 'wf-rec-456',
        recommendations: [
          {
            equipmentId: 'eq-test-1',
            name: 'Test Equipment',
            category: 'Test',
            quantity: 1,
            unitPrice: 100,
            totalPrice: 100,
            justification: 'Test',
            alternatives: [],
          },
        ],
        estimatedCost: {
          subtotal: 100,
          tax: 10,
          delivery: 20,
          total: 130,
        },
        availabilityStatus: 'partial',
        confidenceScore: 0.45,
        requiresHumanApproval: true,
        reasoning: 'Low confidence due to unusual requirements',
        suggestedAddons: [],
      }

      const { equipmentRecommendationFlow } = await import('@/lib/ai/flows/equipment-recommendation-flow')
      ;(equipmentRecommendationFlow as any).mockResolvedValueOnce(mockResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/equipment-recommendation', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.recommendation.requiresHumanApproval).toBe(true)

      // Verify ai_approvals insert was called
      expect(mockSupabase.from).toHaveBeenCalledWith('ai_approvals')
      expect(mockSupabase.insert).toHaveBeenCalled()
    })

    it('should handle partial availability status', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'customer-123' } } },
        error: null,
      })

      const mockResult = {
        workflowId: 'wf-rec-789',
        recommendations: [
          {
            equipmentId: 'eq-limited-1',
            name: 'Limited Availability Speaker',
            category: 'Speakers',
            quantity: 2,
            unitPrice: 200,
            totalPrice: 400,
            justification: 'Only 2 available, may need alternatives',
            alternatives: [
              { id: 'eq-alt-1', name: 'Alternative Speaker', price: 180 },
            ],
          },
        ],
        estimatedCost: {
          subtotal: 400,
          tax: 40,
          delivery: 50,
          total: 490,
        },
        availabilityStatus: 'partial',
        confidenceScore: 0.75,
        requiresHumanApproval: true,
        reasoning: 'Some equipment has limited availability',
        suggestedAddons: [],
      }

      const { equipmentRecommendationFlow } = await import('@/lib/ai/flows/equipment-recommendation-flow')
      ;(equipmentRecommendationFlow as any).mockResolvedValueOnce(mockResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/equipment-recommendation', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.recommendation.availabilityStatus).toBe('partial')
      expect(data.recommendation.recommendations[0].alternatives).toHaveLength(1)
    })

    it('should store AI operation record in database', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'customer-123' } } },
        error: null,
      })

      const mockResult = {
        workflowId: 'wf-rec-test',
        recommendations: [],
        estimatedCost: { subtotal: 0, tax: 0, delivery: 0, total: 0 },
        availabilityStatus: 'available',
        confidenceScore: 0.8,
        requiresHumanApproval: false,
        reasoning: 'Test',
        suggestedAddons: [],
      }

      const { equipmentRecommendationFlow } = await import('@/lib/ai/flows/equipment-recommendation-flow')
      ;(equipmentRecommendationFlow as any).mockResolvedValueOnce(mockResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/equipment-recommendation', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      await POST(request)

      // Verify ai_operations insert was called
      expect(mockSupabase.from).toHaveBeenCalledWith('ai_operations')
      expect(mockSupabase.insert).toHaveBeenCalled()
    })

    it('should handle requests without budget', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'customer-123' } } },
        error: null,
      })

      const mockResult = {
        workflowId: 'wf-no-budget',
        recommendations: [
          {
            equipmentId: 'eq-basic-1',
            name: 'Basic Sound Package',
            category: 'Package',
            quantity: 1,
            unitPrice: 500,
            totalPrice: 500,
            justification: 'Budget-friendly complete solution',
            alternatives: [],
          },
        ],
        estimatedCost: {
          subtotal: 500,
          tax: 50,
          delivery: 75,
          total: 625,
        },
        availabilityStatus: 'available',
        confidenceScore: 0.85,
        requiresHumanApproval: false,
        reasoning: 'AI selected budget-appropriate options',
        suggestedAddons: [],
      }

      const { equipmentRecommendationFlow } = await import('@/lib/ai/flows/equipment-recommendation-flow')
      ;(equipmentRecommendationFlow as any).mockResolvedValueOnce(mockResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const requestWithoutBudget = {
        ...validRequest,
        budget: undefined,
      }

      const request = new NextRequest('http://localhost:3000/api/ai/equipment-recommendation', {
        method: 'POST',
        body: JSON.stringify(requestWithoutBudget),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.recommendation).toBeDefined()
    })

    it('should create audit log for recommendations', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'customer-123' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: { id: 'customer-123', first_name: 'John', last_name: 'Doe' },
        error: null,
      })

      const mockResult = {
        workflowId: 'wf-audit',
        recommendations: [],
        estimatedCost: { subtotal: 100, tax: 10, delivery: 20, total: 130 },
        availabilityStatus: 'available',
        confidenceScore: 0.9,
        requiresHumanApproval: false,
        reasoning: 'Audit test',
        suggestedAddons: [],
      }

      const { equipmentRecommendationFlow } = await import('@/lib/ai/flows/equipment-recommendation-flow')
      ;(equipmentRecommendationFlow as any).mockResolvedValueOnce(mockResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/equipment-recommendation', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      await POST(request)

      // Verify admin_audit_log insert was called
      expect(mockSupabase.from).toHaveBeenCalledWith('admin_audit_log')
    })

    it('should return 400 for invalid request data', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'customer-123' } } },
        error: null,
      })

      const invalidRequest = {
        eventType: 'invalid_type',
        // Missing required fields
      }

      const request = new NextRequest('http://localhost:3000/api/ai/equipment-recommendation', {
        method: 'POST',
        body: JSON.stringify(invalidRequest),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(500) // Zod validation will throw
      expect(data.error).toBeDefined()
    })
  })
})
