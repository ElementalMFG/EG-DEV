/**
 * AI Operations API
 * GET /api/ai/operations - Get AI operation history and metrics
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: adminUser, error: adminError } = await (supabase
      .from('admin_users')
      .select('id, role')
      .eq('id', session.user.id)
      .single() as any)

    if (adminError || !adminUser) {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '20')

    const { data: operations, error: fetchError } = await (supabase
      .from('ai_operations')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit) as any)

    if (fetchError) {
      throw new Error(`Failed to fetch operations: ${fetchError.message}`)
    }

    const now = new Date()
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000)

    const metrics = {
      total_operations: operations.length,
      operations_last_hour: operations.filter((op: any) => 
        new Date(op.created_at) > oneHourAgo
      ).length,
      success_rate: operations.length > 0
        ? operations.filter((op: any) => op.status === 'completed').length / operations.length
        : 0,
      average_execution_time: operations.length > 0
        ? operations.reduce((sum: number, op: any) => sum + (op.execution_time_ms || 0), 0) / operations.length
        : 0,
      total_tokens_used: operations.reduce((sum: number, op: any) => sum + (op.tokens_used || 0), 0),
      estimated_cost: operations.reduce((sum: number, op: any) => {
        const tokens = op.tokens_used || 0
        return sum + (tokens * 0.000002)
      }, 0),
    }

    return NextResponse.json({
      success: true,
      operations,
      metrics,
    })

  } catch (error: any) {
    console.error('Failed to fetch AI operations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch AI operations', details: error.message },
      { status: 500 }
    )
  }
}
