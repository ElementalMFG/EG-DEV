/**
 * AI Operations Recent Activity API
 * GET: Retrieve recent AI operations
 *
 * Query Parameters:
 * - limit: number (default: 50, max: 100)
 * - offset: number (default: 0)
 * - type: operation_type filter (optional)
 * - status: status filter (optional)
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'

const QuerySchema = z.object({
  limit: z.coerce.number().min(1).max(100).optional().default(50),
  offset: z.coerce.number().min(0).optional().default(0),
  type: z.string().optional(),
  status: z.enum(['pending', 'processing', 'completed', 'failed', 'requires_approval']).optional()
})

export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Check authentication
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Parse query parameters
    const { searchParams } = new URL(request.url)
    const queryParams = {
      limit: searchParams.get('limit') || '50',
      offset: searchParams.get('offset') || '0',
      type: searchParams.get('type') || undefined,
      status: searchParams.get('status') || undefined
    }

    const validated = QuerySchema.parse(queryParams)

    // Build query
    // @ts-ignore - ai_operations table exists but migration not yet run
    let query = supabase
      .from('ai_operations')
      .select('*')
      .order('created_at', { ascending: false })
      .range(validated.offset, validated.offset + validated.limit - 1)

    // Apply filters
    if (validated.type) {
      query = query.eq('operation_type', validated.type)
    }

    if (validated.status) {
      query = query.eq('status', validated.status)
    }

    const { data: operations, error: queryError } = await query

    if (queryError) {
      console.error('Recent operations query error:', queryError)
      return NextResponse.json(
        { success: false, error: 'Failed to fetch recent operations' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      operations: operations || [],
      pagination: {
        limit: validated.limit,
        offset: validated.offset,
        count: operations?.length || 0
      }
    })
  } catch (error) {
    console.error('Recent operations API error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid query parameters',
          details: error.errors
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      },
      { status: 500 }
    )
  }
}
