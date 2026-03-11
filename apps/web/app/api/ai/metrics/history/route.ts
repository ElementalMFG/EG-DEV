/**
 * AI Metrics History API
 * GET /api/ai/metrics/history - Get historical metrics for charting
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
    const days = parseInt(searchParams.get('days') || '7')

    // Calculate date range
    const endDate = new Date()
    const startDate = new Date(endDate.getTime() - (days * 24 * 60 * 60 * 1000))

    // Fetch operations within date range
    const { data: operations, error: opsError } = await (supabase
      .from('ai_operations')
      .select('*')
      .gte('created_at', startDate.toISOString())
      .lte('created_at', endDate.toISOString())
      .order('created_at', { ascending: true }) as any)

    if (opsError) {
      throw new Error(`Failed to fetch operations: ${opsError.message}`)
    }

    // Group operations by hour for detailed view or by day for longer periods
    const groupBy = days <= 1 ? 'hour' : 'day'
    const metricsTimeSeries = groupOperationsByTime(operations || [], groupBy)

    // Calculate operation type breakdown
    const operationTypeBreakdown = calculateOperationTypeBreakdown(operations || [])

    // Calculate status distribution
    const statusDistribution = calculateStatusDistribution(operations || [])

    // Calculate cost over time
    const costTimeSeries = calculateCostTimeSeries(operations || [], groupBy)

    return NextResponse.json({
      success: true,
      data: {
        timeRange: {
          start: startDate.toISOString(),
          end: endDate.toISOString(),
          days,
          groupBy
        },
        metricsTimeSeries,
        operationTypeBreakdown,
        statusDistribution,
        costTimeSeries
      }
    })

  } catch (error: any) {
    console.error('Metrics history error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch metrics history', details: error.message },
      { status: 500 }
    )
  }
}

interface AIOperation {
  id: string
  operation_type: string
  status: string
  confidence_score: number
  execution_time_ms: number
  tokens_used: number
  created_at: string
}

function groupOperationsByTime(operations: AIOperation[], groupBy: 'hour' | 'day') {
  const grouped = new Map<string, {
    timestamp: string
    total: number
    completed: number
    failed: number
    pending: number
    avgExecutionTime: number
    avgConfidence: number
    totalTokens: number
  }>()

  operations.forEach(op => {
    const date = new Date(op.created_at)
    let key: string

    if (groupBy === 'hour') {
      key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:00`
    } else {
      key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    }

    if (!grouped.has(key)) {
      grouped.set(key, {
        timestamp: key,
        total: 0,
        completed: 0,
        failed: 0,
        pending: 0,
        avgExecutionTime: 0,
        avgConfidence: 0,
        totalTokens: 0
      })
    }

    const bucket = grouped.get(key)!
    bucket.total++

    if (op.status === 'completed') bucket.completed++
    else if (op.status === 'failed') bucket.failed++
    else if (op.status === 'pending') bucket.pending++

    bucket.avgExecutionTime += op.execution_time_ms || 0
    bucket.avgConfidence += op.confidence_score || 0
    bucket.totalTokens += op.tokens_used || 0
  })

  // Calculate averages
  grouped.forEach(bucket => {
    if (bucket.total > 0) {
      bucket.avgExecutionTime = bucket.avgExecutionTime / bucket.total
      bucket.avgConfidence = bucket.avgConfidence / bucket.total
    }
  })

  return Array.from(grouped.values())
}

function calculateOperationTypeBreakdown(operations: AIOperation[]) {
  const breakdown = new Map<string, number>()

  operations.forEach(op => {
    const count = breakdown.get(op.operation_type) || 0
    breakdown.set(op.operation_type, count + 1)
  })

  return Array.from(breakdown.entries()).map(([name, value]) => ({
    name: formatOperationType(name),
    value
  }))
}

function calculateStatusDistribution(operations: AIOperation[]) {
  const distribution = {
    completed: 0,
    failed: 0,
    pending: 0,
    running: 0
  }

  operations.forEach(op => {
    if (op.status === 'completed') distribution.completed++
    else if (op.status === 'failed') distribution.failed++
    else if (op.status === 'pending') distribution.pending++
    else if (op.status === 'running') distribution.running++
  })

  return [
    { name: 'Completed', value: distribution.completed },
    { name: 'Failed', value: distribution.failed },
    { name: 'Pending', value: distribution.pending },
    { name: 'Running', value: distribution.running }
  ].filter(item => item.value > 0)
}

function calculateCostTimeSeries(operations: AIOperation[], groupBy: 'hour' | 'day') {
  const grouped = new Map<string, { timestamp: string; cost: number }>()

  operations.forEach(op => {
    const date = new Date(op.created_at)
    let key: string

    if (groupBy === 'hour') {
      key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:00`
    } else {
      key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    }

    if (!grouped.has(key)) {
      grouped.set(key, { timestamp: key, cost: 0 })
    }

    const bucket = grouped.get(key)!
    // Gemini 2.0 Flash pricing: $0.000002 per token
    bucket.cost += (op.tokens_used || 0) * 0.000002
  })

  return Array.from(grouped.values())
}

function formatOperationType(type: string): string {
  return type
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
