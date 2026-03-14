/**
 * AI Content Generation API Tests
 * Tests for /api/ai/content-generation endpoint
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { POST } from '../content-generation/route'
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
vi.mock('@/lib/ai/flows/blog-post-generation-flow', () => ({
  blogPostGenerationFlow: vi.fn(),
}))

describe('AI Content Generation API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('POST /api/ai/content-generation', () => {
    const validRequest = {
      topic: 'Event Lighting Best Practices',
      keywords: ['event lighting', 'stage lighting', 'LED fixtures'],
      targetAudience: 'event_planners',
      contentType: 'how_to',
      autoPublish: false,
    }

    it('should return 401 if user is not authenticated', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: null },
        error: null,
      })

      const request = new NextRequest('http://localhost:3000/api/ai/content-generation', {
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

      const request = new NextRequest('http://localhost:3000/api/ai/content-generation', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(403)
      expect(data.error).toBe('Admin access required')
    })

    it('should successfully generate content with valid data', async () => {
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

      const mockGenerationResult = {
        workflowId: 'wf-content-123',
        post: {
          title: 'Complete Guide to Event Lighting: Best Practices for 2025',
          slug: 'complete-guide-event-lighting-best-practices-2025',
          content: '<h1>Complete Guide to Event Lighting</h1><p>Lorem ipsum...</p>',
          excerpt: 'Learn the essential best practices for event lighting...',
          metaTitle: 'Event Lighting Best Practices 2025 | EG Sound and Lighting',
          metaDescription: 'Comprehensive guide to event lighting best practices...',
          keywords: ['event lighting', 'stage lighting', 'LED fixtures', 'lighting design'],
          tags: ['lighting', 'events', 'how-to'],
          category: 'Guides',
          author: 'admin-123',
          seoScore: 92,
          readingTime: 8,
          llmoOptimized: true,
        },
        status: 'awaiting_approval',
        confidenceTier: 8,
        requiresApproval: true,
        reasoning: 'High-quality content with strong SEO optimization',
      }

      const { blogPostGenerationFlow } = await import('@/lib/ai/flows/blog-post-generation-flow')
      ;(blogPostGenerationFlow as any).mockResolvedValueOnce(mockGenerationResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/content-generation', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.content).toBeDefined()
      expect(data.content.post.title).toContain('Event Lighting')
      expect(data.content.post.seoScore).toBe(92)
      expect(data.content.status).toBe('awaiting_approval')
    })

    it('should auto-publish content when autoPublish is true and confidence is high', async () => {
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
        post: {
          title: 'Test Post',
          slug: 'test-post',
          content: '<p>Content</p>',
          excerpt: 'Excerpt',
          metaTitle: 'Title',
          metaDescription: 'Description',
          keywords: ['test'],
          tags: ['test'],
          category: 'News',
          author: 'admin-123',
          seoScore: 95,
          readingTime: 5,
          llmoOptimized: true,
        },
        status: 'published',
        confidenceTier: 9,
        requiresApproval: false,
        reasoning: 'High confidence auto-publish',
      }

      const { blogPostGenerationFlow } = await import('@/lib/ai/flows/blog-post-generation-flow')
      ;(blogPostGenerationFlow as any).mockResolvedValueOnce(mockResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/content-generation', {
        method: 'POST',
        body: JSON.stringify({ ...validRequest, autoPublish: true }),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.content.status).toBe('published')
    })

    it('should generate content without topic (AI chooses topic)', async () => {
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
        post: {
          title: 'AI-Generated: Latest Trends in Audio Equipment',
          slug: 'latest-trends-audio-equipment',
          content: '<p>AI-selected content...</p>',
          excerpt: 'Discover the latest trends...',
          metaTitle: 'Latest Audio Equipment Trends',
          metaDescription: 'Explore cutting-edge audio trends...',
          keywords: ['audio', 'equipment', 'trends'],
          tags: ['audio', 'trends'],
          category: 'Industry News',
          author: 'admin-123',
          seoScore: 88,
          readingTime: 6,
          llmoOptimized: true,
        },
        status: 'awaiting_approval',
        confidenceTier: 7,
        requiresApproval: true,
        reasoning: 'AI-selected topic based on industry trends',
      }

      const { blogPostGenerationFlow } = await import('@/lib/ai/flows/blog-post-generation-flow')
      ;(blogPostGenerationFlow as any).mockResolvedValueOnce(mockResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const requestWithoutTopic = {
        targetAudience: 'general',
        contentType: 'industry_news',
        autoPublish: false,
      }

      const request = new NextRequest('http://localhost:3000/api/ai/content-generation', {
        method: 'POST',
        body: JSON.stringify(requestWithoutTopic),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.content.post.title).toBeDefined()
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
        post: {
          title: 'Test',
          slug: 'test',
          content: '<p>Test</p>',
          excerpt: 'Test',
          metaTitle: 'Test',
          metaDescription: 'Test',
          keywords: [],
          tags: [],
          category: 'Test',
          author: 'admin-123',
          seoScore: 80,
          readingTime: 3,
          llmoOptimized: false,
        },
        status: 'draft',
        confidenceTier: 6,
        requiresApproval: true,
        reasoning: 'Test',
      }

      const { blogPostGenerationFlow } = await import('@/lib/ai/flows/blog-post-generation-flow')
      ;(blogPostGenerationFlow as any).mockResolvedValueOnce(mockResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/content-generation', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      await POST(request)

      // Verify ai_operations insert was called
      expect(mockSupabase.from).toHaveBeenCalledWith('ai_operations')
      expect(mockSupabase.insert).toHaveBeenCalled()
    })

    it('should store generated content in database', async () => {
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
        post: {
          title: 'Stored Post',
          slug: 'stored-post',
          content: '<p>Content for storage</p>',
          excerpt: 'Stored excerpt',
          metaTitle: 'Meta Title',
          metaDescription: 'Meta Description',
          keywords: ['keyword1', 'keyword2'],
          tags: ['tag1'],
          category: 'Category',
          author: 'admin-123',
          seoScore: 85,
          readingTime: 4,
          llmoOptimized: true,
        },
        status: 'published',
        confidenceTier: 9,
        requiresApproval: false,
        reasoning: 'High quality',
      }

      const { blogPostGenerationFlow } = await import('@/lib/ai/flows/blog-post-generation-flow')
      ;(blogPostGenerationFlow as any).mockResolvedValueOnce(mockResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/content-generation', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      await POST(request)

      // Verify generated_content insert was called
      expect(mockSupabase.from).toHaveBeenCalledWith('generated_content')
      expect(mockSupabase.insert).toHaveBeenCalled()
    })

    it('should create audit log for content generation', async () => {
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
        post: {
          title: 'Audit Test Post',
          slug: 'audit-test-post',
          content: '<p>Audit test</p>',
          excerpt: 'Audit',
          metaTitle: 'Audit',
          metaDescription: 'Audit',
          keywords: [],
          tags: [],
          category: 'Test',
          author: 'admin-123',
          seoScore: 90,
          readingTime: 2,
          llmoOptimized: true,
        },
        status: 'published',
        confidenceTier: 10,
        requiresApproval: false,
        reasoning: 'Audit test',
      }

      const { blogPostGenerationFlow } = await import('@/lib/ai/flows/blog-post-generation-flow')
      ;(blogPostGenerationFlow as any).mockResolvedValueOnce(mockResult)

      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/content-generation', {
        method: 'POST',
        body: JSON.stringify(validRequest),
      })

      await POST(request)

      // Verify admin_audit_log insert was called
      expect(mockSupabase.from).toHaveBeenCalledWith('admin_audit_log')
    })
  })
})
