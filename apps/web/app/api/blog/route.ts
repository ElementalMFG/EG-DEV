/**
 * Blog/Content API
 * Get generated content for management
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling, requireAdmin } from '@/lib/api/middleware'

/**
 * GET /api/blog
 * Get blog posts and generated content
 */
export const GET = withErrorHandling(async (request: NextRequest) => {
  await requireAdmin(request)

  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get('limit') || '10')

  const supabase = await createServerClient()

  const { data: content, error } = await supabase
    .from('generated_content')
    .select(`
      id,
      content_type,
      title,
      content,
      ai_model,
      quality_score,
      approval_status,
      seo_score,
      created_at,
      published_at
    `)
    .in('content_type', ['blog_post', 'product_description', 'social_post'])
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('Content fetch error:', error)
    return apiResponse({ content: [] })
  }

  // Transform to content format
  const posts = (content as any[])?.map((post) => {
    const createdDate = new Date(post.created_at)
    const diffMs = new Date().getTime() - createdDate.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

    let date
    if (diffDays === 0) date = 'Today'
    else if (diffDays === 1) date = 'Yesterday'
    else if (diffDays < 7) date = `${diffDays} days ago`
    else date = createdDate.toLocaleDateString()

    return {
      id: post.id,
      title: post.title,
      type: post.content_type,
      status: post.approval_status || 'pending',
      quality: post.quality_score || 0,
      seoScore: post.seo_score || 0,
      model: post.ai_model || 'gemini-2.0-flash',
      date,
      published: post.published_at ? new Date(post.published_at).toLocaleDateString() : null,
    }
  }) || []

  return apiResponse({ content: posts })
})
