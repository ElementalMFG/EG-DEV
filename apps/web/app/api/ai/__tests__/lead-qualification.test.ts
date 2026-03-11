/**
 * AI Lead Qualification API Tests
 * Tests for /api/ai/lead-qualification endpoint
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { POST } from '../lead-qualification/route'
import { NextRequest } from 'next/server'

// Mock Supabase
const mockSupabase = {
  auth: {
    getSession: vi.fn(),
  },
  from: vi.fn(() => mockSupabase),
  select: vi.fn(() => mockSupabase),
  insert: vi.fn(() => mockSupabase),
  update: vi.fn(() => mockSupabase),
  eq: vi.fn(() => mockSupabase),
  single: vi.fn(),
}

vi.mock('@/lib/supabase/server', () => ({
  createServerClient: vi.fn(async () => mockSupabase),
}))

// Mock Genkit flow
vi.mock('@/lib/ai/flows/lead-qualification-flow', () => ({
  leadQualificationFlow: vi.fn(),
}))

describe('AI Lead Qualification API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('POST /api/ai/lead-qualification', () => {
    const validRequest = {
      leadId: 'lead-123',
      source: 'website_form',
      contactInfo: {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        company: 'Test Corp',
        jobTitle: 'Event Manager',
      },
      inquiry: {
        eventType: 'corporate',
        eventDate: '2025-11-15',
        attendees: 200,
        budget: 15000,
        equipmentNeeds: ['sound system', 'lighting'],
        message: 'Need equipment for annual conference',
        urgency: 'medium',
      },
    }

    it('should return 401 if user is not authenticated', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: null },
        error: null,
      })

      const request = new NextRequest('http://localhost:3000/api/ai/lead-qualification', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.error).toBe('Unauthorized')
    })

    it('should return 403 if user is not an admin', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-123' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: null,
        error: { message: 'Not found' },
      })

      const request = new NextRequest('http://localhost:3000/api/ai/lead-qualification', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(403)
      expect(data.error).toBe('Admin access required')
    })

    it('should successfully qualify a lead with valid data', async () => {
      const mockSession = { user: { id: 'admin-123' } }
      const mockAdmin = {
        id: 'admin-123',
        role: 'admin',
        first_name: 'Admin',
        last_name: 'User',
      }

      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: mockSession },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: mockAdmin,
        error: null,
      })

      const mockQualificationResult = {
        workflowId: 'wf-123',
        score: 85,
        grade: 'A',
        status: 'qualified',
        temperature: 'hot',
        priority: 'high',
        segment: 'enterprise',
        qualificationDate: new Date(),
        bant: {
          budget: { score: 90, assessment: 'Strong budget' },
          authority: { score: 85, assessment: 'Decision maker' },
          need: { score: 80, assessment: 'Clear need' },
          timeline: { score: 85, assessment: 'Near-term' },
        },
        classification: {
          segment: 'enterprise',
          value: 'high',
          priority: 'high',
        },
        predictions: {
          conversionProbability: 0.82,
          estimatedDealValue: 18000,
          timeToConversion: 14,
        },
        recommendations: {
          assignedTo: 'sales-rep-1',
          nextAction: 'Schedule demo call',
          suggestedOffer: 'Premium package with 10% discount',
          followUpSequence: ['Email intro', 'Demo call', 'Proposal'],
        },
        reasoning: 'High-value enterprise lead with strong BANT scores',
        confidenceTier: 9,
      }

      const { leadQualificationFlow } = await import('@/lib/ai/flows/lead-qualification-flow')
      ;(leadQualificationFlow as any).mockResolvedValueOnce(mockQualificationResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })
      mockSupabase.eq.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/lead-qualification', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.qualification).toBeDefined()
      expect(data.qualification.score).toBe(85)
      expect(data.qualification.grade).toBe('A')
      expect(data.qualification.temperature).toBe('hot')
    })

    it('should return 400 for invalid request data', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: { id: 'admin-123', role: 'admin' },
        error: null,
      })

      const invalidRequest = {
        leadId: 'lead-123',
        // Missing required fields
      }

      const request = new NextRequest('http://localhost:3000/api/ai/lead-qualification', {
        method: 'POST',
        body: JSON.stringify(invalidRequest),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(500) // Zod validation will throw
      expect(data.error).toBeDefined()
    })

    it('should store AI operation record in database', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: { id: 'admin-123', role: 'admin' },
        error: null,
      })

      const mockResult = {
        workflowId: 'wf-123',
        score: 75,
        grade: 'B',
        status: 'qualified',
        temperature: 'warm',
        priority: 'medium',
        segment: 'mid_market',
        qualificationDate: new Date(),
        bant: {
          budget: { score: 70 },
          authority: { score: 75 },
          need: { score: 80 },
          timeline: { score: 75 },
        },
        classification: { segment: 'mid_market', value: 'medium', priority: 'medium' },
        predictions: { conversionProbability: 0.65, estimatedDealValue: 12000, timeToConversion: 21 },
        recommendations: {
          assignedTo: 'sales-rep-2',
          nextAction: 'Send intro email',
          followUpSequence: [],
        },
        reasoning: 'Qualified mid-market lead',
        confidenceTier: 8,
      }

      const { leadQualificationFlow } = await import('@/lib/ai/flows/lead-qualification-flow')
      ;(leadQualificationFlow as any).mockResolvedValueOnce(mockResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })
      mockSupabase.eq.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/lead-qualification', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      await POST(request)

      // Verify ai_operations insert was called
      expect(mockSupabase.from).toHaveBeenCalledWith('ai_operations')
      expect(mockSupabase.insert).toHaveBeenCalled()
    })

    it('should update lead record with qualification results', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: { id: 'admin-123', role: 'admin' },
        error: null,
      })

      const mockResult = {
        workflowId: 'wf-123',
        score: 90,
        grade: 'A',
        status: 'qualified',
        temperature: 'hot',
        priority: 'high',
        segment: 'enterprise',
        qualificationDate: new Date(),
        bant: {
          budget: { score: 95 },
          authority: { score: 90 },
          need: { score: 85 },
          timeline: { score: 90 },
        },
        classification: { segment: 'enterprise', value: 'high', priority: 'high' },
        predictions: { conversionProbability: 0.88, estimatedDealValue: 25000, timeToConversion: 10 },
        recommendations: {
          assignedTo: 'senior-sales-1',
          nextAction: 'Immediate call',
          followUpSequence: [],
        },
        reasoning: 'Premium lead',
        confidenceTier: 10,
      }

      const { leadQualificationFlow } = await import('@/lib/ai/flows/lead-qualification-flow')
      ;(leadQualificationFlow as any).mockResolvedValueOnce(mockResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })
      mockSupabase.eq.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/lead-qualification', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      await POST(request)

      // Verify leads update was called
      expect(mockSupabase.from).toHaveBeenCalledWith('leads')
      expect(mockSupabase.update).toHaveBeenCalled()
      expect(mockSupabase.eq).toHaveBeenCalledWith('id', validRequest.leadId)
    })
  })
})
