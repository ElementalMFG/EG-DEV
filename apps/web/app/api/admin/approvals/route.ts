/**
 * Admin Approval Queue API
 * GET: List all approval requests with filtering
 *
 * Query Parameters:
 * - status: 'all' | 'pending' | 'approved' | 'rejected' (default: 'pending')
 * - type: 'all' | operation_type (default: 'all')
 * - limit: number (default: 50)
 * - offset: number (default: 0)
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'

const QuerySchema = z.object({
  status: z.enum(['all', 'pending', 'approved', 'rejected']).optional().default('pending'),
  type: z.string().optional().default('all'),
  limit: z.coerce.number().min(1).max(100).optional().default(50),
  offset: z.coerce.number().min(0).optional().default(0)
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
      status: searchParams.get('status') || 'pending',
      type: searchParams.get('type') || 'all',
      limit: searchParams.get('limit') || '50',
      offset: searchParams.get('offset') || '0'
    }

    const validated = QuerySchema.parse(queryParams)

    // Build query
    // @ts-ignore - approval_queue table exists but migration not yet run
    let query = supabase
      .from('approval_queue')
      .select(`
        id,
        ai_operation_id,
        operation_type,
        operation_data,
        confidence_tier,
        estimated_value,
        risk_factors,
        status,
        approved_by,
        approved_at,
        rejection_reason,
        metadata,
        created_at,
        updated_at
      `)
      .order('created_at', { ascending: false })
      .range(validated.offset, validated.offset + validated.limit - 1)

    // Apply status filter
    if (validated.status !== 'all') {
      query = query.eq('status', validated.status)
    }

    // Apply type filter
    if (validated.type !== 'all') {
      query = query.eq('operation_type', validated.type)
    }

    const { data: approvals, error: queryError } = await query

    if (queryError) {
      console.error('Approval queue query error:', queryError)
      return NextResponse.json(
        { success: false, error: 'Failed to fetch approval queue' },
        { status: 500 }
      )
    }

    // Get stats
    // @ts-ignore - approval_queue table exists but migration not yet run
    const { data: stats } = await (supabase.from('approval_queue') as any)
      .select('status, confidence_tier, estimated_value')

    const pendingCount = stats?.filter((s: any) => s.status === 'pending').length || 0
    const tier3Count = stats?.filter((s: any) => s.confidence_tier === 3).length || 0
    const tier4Count = stats?.filter((s: any) => s.confidence_tier === 4).length || 0
    const totalValue = stats
      ?.filter((s: any) => s.status === 'pending')
      .reduce((sum: number, s: any) => sum + (parseFloat(s.estimated_value || '0')), 0) || 0

    return NextResponse.json({
      success: true,
      approvals: approvals || [],
      stats: {
        pendingCount,
        tier3Count,
        tier4Count,
        totalValue
      },
      pagination: {
        limit: validated.limit,
        offset: validated.offset,
        total: approvals?.length || 0
      }
    })
  } catch (error) {
    console.error('Approval queue API error:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      },
      { status: 500 }
    )
  }
}
