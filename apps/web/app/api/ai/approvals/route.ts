/**
 * AI Approvals API
 * GET /api/ai/approvals - Get pending approvals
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
    const status = searchParams.get('status') || 'pending'
    const limit = parseInt(searchParams.get('limit') || '50')

    let query = (supabase
      .from('ai_approvals')
      .select('*')
      .eq('status', status)
      .order('created_at', { ascending: false })
      .limit(limit) as any)

    const { data: approvals, error: fetchError } = await query

    if (fetchError) {
      throw new Error(`Failed to fetch approvals: ${fetchError.message}`)
    }

    return NextResponse.json({
      success: true,
      approvals,
    })

  } catch (error: any) {
    console.error('Failed to fetch approvals:', error)
    return NextResponse.json(
      { error: 'Failed to fetch approvals', details: error.message },
      { status: 500 }
    )
  }
}
