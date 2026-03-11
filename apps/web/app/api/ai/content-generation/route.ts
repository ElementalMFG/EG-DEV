/**
 * Content Generation AI API
 * POST /api/ai/content-generation - Generate blog post using AI
 * GET /api/ai/content-generation - Get generation history
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'

const ContentGenerationRequest = z.object({
  topic: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  targetAudience: z.enum(['contractors', 'event_planners', 'venues', 'general']).default('general'),
  contentType: z.enum(['product_description', 'industry_news', 'how_to', 'case_study', 'thought_leadership']),
  autoPublish: z.boolean().default(false),
})

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Check authentication
    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify admin access
    const { data: adminUser, error: adminError } = await (supabase
      .from('admin_users')
      .select('id, role, first_name, last_name')
      .eq('id', session.user.id)
      .single() as any)

    if (adminError || !adminUser) {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
    }

    // Parse and validate request body
    const body = await request.json()
    const validatedData = ContentGenerationRequest.parse(body)

    // Import and run blog post generation flow
    const { blogPostGenerationFlow } = await import('@/lib/ai/flows/blog-post-generation-flow')

    const result = await (blogPostGenerationFlow as any)(validatedData)

    // Store generation result in database
    const { error: insertError } = await (supabase
      .from('ai_operations')
      .insert({
        operation_type: 'content_generation',
        status: result.status === 'published' ? 'completed' : 'pending_approval',
        input_data: validatedData,
        output_data: result,
        confidence_score: result.confidenceTier / 10,
        model_used: 'gemini-2.0-flash-exp',
        tokens_used: 3000,
        execution_time_ms: 5000,
        metadata: {
          workflowId: result.workflowId,
          requiresApproval: result.requiresApproval,
          seoScore: result.post.seoScore,
          contentType: validatedData.contentType,
        },
      }) as any)

    if (insertError) {
      console.error('Failed to store generation result:', insertError)
    }

    // If auto-publish and doesn't require approval, create blog post
    if (validatedData.autoPublish && !result.requiresApproval) {
      const { error: blogInsertError } = await (supabase
        .from('generated_content')
        .insert({
          content_type: 'blog_post',
          title: result.post.title,
          slug: result.post.slug,
          content: result.post.content,
          status: 'published',
          seo_meta_title: result.post.metaTitle,
          seo_meta_description: result.post.metaDescription,
          seo_keywords: result.post.keywords,
          generated_by: 'gemini-2.0-flash-exp',
          confidence_score: result.confidenceTier / 10,
          published_at: new Date().toISOString(),
          metadata: {
            workflowId: result.workflowId,
            category: result.post.category,
            tags: result.post.tags,
            readingTime: result.post.readingTime,
            seoScore: result.post.seoScore,
            targetAudience: validatedData.targetAudience,
          },
        }) as any)

      if (blogInsertError) {
        console.error('Failed to publish blog post:', blogInsertError)
      }
    } else if (result.requiresApproval) {
      // Create approval request
      const { error: approvalError } = await (supabase
        .from('generated_content')
        .insert({
          content_type: 'blog_post',
          title: result.post.title,
          slug: result.post.slug,
          content: result.post.content,
          status: 'pending_approval',
          seo_meta_title: result.post.metaTitle,
          seo_meta_description: result.post.metaDescription,
          seo_keywords: result.post.keywords,
          generated_by: 'gemini-2.0-flash-exp',
          confidence_score: result.confidenceTier / 10,
          metadata: {
            workflowId: result.workflowId,
            category: result.post.category,
            tags: result.post.tags,
            readingTime: result.post.readingTime,
            seoScore: result.post.seoScore,
            targetAudience: validatedData.targetAudience,
            reasoning: result.reasoning,
          },
        }) as any)

      if (approvalError) {
        console.error('Failed to create approval request:', approvalError)
      }
    }

    // Create audit log
    await (supabase.from('admin_audit_log').insert({
      admin_user_id: session.user.id,
      action_type: 'content_generation',
      action_description: `AI generated blog post: "${result.post.title}" (${result.status})`,
      resource_type: 'blog_post',
      resource_name: result.post.title,
      business_impact: 'marketing',
      risk_level: result.requiresApproval ? 'medium' : 'low',
      metadata: {
        workflowId: result.workflowId,
        seoScore: result.post.seoScore,
        readingTime: result.post.readingTime,
        requiresApproval: result.requiresApproval,
      },
    }) as any)

    return NextResponse.json({
      success: true,
      content: result,
      message: result.requiresApproval
        ? 'Blog post generated and awaiting approval'
        : validatedData.autoPublish
        ? 'Blog post generated and published'
        : 'Blog post generated successfully',
    })

  } catch (error: any) {
    console.error('Content generation error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid input data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to generate content', details: error.message },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Check authentication
    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify admin access
    const { data: adminUser, error: adminError } = await (supabase
      .from('admin_users')
      .select('id')
      .eq('id', session.user.id)
      .single() as any)

    if (adminError || !adminUser) {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
    }

    // Get query parameters
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '50')
    const status = searchParams.get('status') // published, draft, awaiting_approval

    // Fetch content generation history
    let query = (supabase
      .from('generated_content')
      .select('*')
      .eq('content_type', 'blog_post')
      .order('created_at', { ascending: false })
      .limit(limit) as any)

    if (status) {
      query = query.eq('status', status)
    }

    const { data: content, error: fetchError } = await query

    if (fetchError) {
      throw new Error(`Failed to fetch content: ${fetchError.message}`)
    }

    // Calculate summary statistics
    const summary = {
      total: content.length,
      published: content.filter((c: any) => c.status === 'published').length,
      pending: content.filter((c: any) => c.status === 'pending_approval').length,
      draft: content.filter((c: any) => c.status === 'draft').length,
      averageSeoScore: content.length > 0
        ? content.reduce((sum: number, c: any) => sum + ((c.metadata as any)?.seoScore || 0), 0) / content.length
        : 0,
      averageReadingTime: content.length > 0
        ? content.reduce((sum: number, c: any) => sum + ((c.metadata as any)?.readingTime || 0), 0) / content.length
        : 0,
    }

    return NextResponse.json({
      success: true,
      content: content.map((c: any) => ({
        id: c.id,
        title: c.title,
        slug: c.slug,
        excerpt: c.content.substring(0, 200) + '...',
        status: c.status,
        seoScore: (c.metadata as any)?.seoScore,
        readingTime: (c.metadata as any)?.readingTime,
        confidenceScore: c.confidence_score,
        createdAt: c.created_at,
        publishedAt: c.published_at,
        workflowId: (c.metadata as any)?.workflowId,
      })),
      summary,
    })

  } catch (error: any) {
    console.error('Failed to fetch content history:', error)
    return NextResponse.json(
      { error: 'Failed to fetch content history', details: error.message },
      { status: 500 }
    )
  }
}
