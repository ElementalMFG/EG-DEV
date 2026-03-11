/**
 * AI Operations Metrics API
 * GET: Retrieve aggregated metrics for AI operations
 *
 * Query Parameters:
 * - range: '24h' | '7d' | '30d' (default: '24h')
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'

const QuerySchema = z.object({
  range: z.enum(['24h', '7d', '30d']).optional().default('24h')
})

interface DashboardMetrics {
  totalOperations: {
    '24h': number
    '7d': number
    '30d': number
  }
  operationsByType: Record<string, number>
  confidenceTierDistribution: {
    tier1: number
    tier2: number
    tier3: number
    tier4: number
  }
  successRate: {
    '24h': number
    '7d': number
    '30d': number
  }
  avgResponseTime: {
    '24h': number
    '7d': number
    '30d': number
  }
  costSavings: {
    totalHoursSaved: number
    estimatedDollarValue: number
  }
  topFlows: {
    flowName: string
    count: number
    avgConfidence: number
    successRate: number
  }[]
}

function calculateTimestamp(range: '24h' | '7d' | '30d'): string {
  const now = new Date()
  const hours = range === '24h' ? 24 : range === '7d' ? 168 : 720
  const timestamp = new Date(now.getTime() - hours * 60 * 60 * 1000)
  return timestamp.toISOString()
}

function formatOperationType(type: string): string {
  return type
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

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
    const validated = QuerySchema.parse({
      range: searchParams.get('range') || '24h'
    })

    // Calculate timestamps for different ranges
    const timestamp24h = calculateTimestamp('24h')
    const timestamp7d = calculateTimestamp('7d')
    const timestamp30d = calculateTimestamp('30d')

    // Fetch operations for all time ranges
    // @ts-ignore - ai_operations table exists but migration not yet run
    const { data: operations24h } = await supabase
      .from('ai_operations')
      .select('*')
      .gte('created_at', timestamp24h)

    // @ts-ignore - ai_operations table exists but migration not yet run
    const { data: operations7d } = await supabase
      .from('ai_operations')
      .select('*')
      .gte('created_at', timestamp7d)

    // @ts-ignore - ai_operations table exists but migration not yet run
    const { data: operations30d } = await supabase
      .from('ai_operations')
      .select('*')
      .gte('created_at', timestamp30d)

    // Calculate metrics
    const metrics: DashboardMetrics = {
      totalOperations: {
        '24h': operations24h?.length || 0,
        '7d': operations7d?.length || 0,
        '30d': operations30d?.length || 0
      },
      operationsByType: {},
      confidenceTierDistribution: {
        tier1: 0,
        tier2: 0,
        tier3: 0,
        tier4: 0
      },
      successRate: {
        '24h': 0,
        '7d': 0,
        '30d': 0
      },
      avgResponseTime: {
        '24h': 0,
        '7d': 0,
        '30d': 0
      },
      costSavings: {
        totalHoursSaved: 0,
        estimatedDollarValue: 0
      },
      topFlows: []
    }

    // Get operations for the requested range
    const rangeOperations = validated.range === '24h' ? operations24h :
                           validated.range === '7d' ? operations7d :
                           operations30d

    if (rangeOperations && rangeOperations.length > 0) {
      // Operations by type
      const typeCount: Record<string, number> = {}
      rangeOperations.forEach((op: any) => {
        typeCount[op.operation_type] = (typeCount[op.operation_type] || 0) + 1
      })
      metrics.operationsByType = typeCount

      // Confidence tier distribution
      rangeOperations.forEach((op: any) => {
        const tier = op.confidence_tier
        if (tier === 1) metrics.confidenceTierDistribution.tier1++
        else if (tier === 2) metrics.confidenceTierDistribution.tier2++
        else if (tier === 3) metrics.confidenceTierDistribution.tier3++
        else if (tier === 4) metrics.confidenceTierDistribution.tier4++
      })

      // Calculate success rates
      const calculateSuccessRate = (ops: any[] | null) => {
        if (!ops || ops.length === 0) return 0
        const completed = ops.filter(op => op.status === 'completed').length
        return (completed / ops.length) * 100
      }

      metrics.successRate = {
        '24h': calculateSuccessRate(operations24h || []),
        '7d': calculateSuccessRate(operations7d || []),
        '30d': calculateSuccessRate(operations30d || [])
      }

      // Calculate average response times
      const calculateAvgResponseTime = (ops: any[] | null) => {
        if (!ops || ops.length === 0) return 0
        const total = ops.reduce((sum, op) => sum + (op.response_time_ms || 0), 0)
        return Math.round(total / ops.length)
      }

      metrics.avgResponseTime = {
        '24h': calculateAvgResponseTime(operations24h || []),
        '7d': calculateAvgResponseTime(operations7d || []),
        '30d': calculateAvgResponseTime(operations30d || [])
      }

      // Calculate cost savings (assuming 30 minutes saved per operation, $50/hour labor cost)
      const totalOps = operations30d?.length || 0
      const hoursSaved = totalOps * 0.5 // 30 minutes = 0.5 hours
      metrics.costSavings = {
        totalHoursSaved: Math.round(hoursSaved),
        estimatedDollarValue: Math.round(hoursSaved * 50)
      }

      // Top performing flows
      const flowStats: Record<string, {
        count: number
        completed: number
        totalConfidence: number
      }> = {}

      rangeOperations.forEach((op: any) => {
        if (!flowStats[op.operation_type]) {
          flowStats[op.operation_type] = {
            count: 0,
            completed: 0,
            totalConfidence: 0
          }
        }
        flowStats[op.operation_type].count++
        if (op.status === 'completed') {
          flowStats[op.operation_type].completed++
        }
        // Estimate confidence based on tier (Tier 1 = 0.95, Tier 2 = 0.85, Tier 3 = 0.75, Tier 4 = 0.65)
        const confidence = op.confidence_tier === 1 ? 0.95 :
                          op.confidence_tier === 2 ? 0.85 :
                          op.confidence_tier === 3 ? 0.75 : 0.65
        flowStats[op.operation_type].totalConfidence += confidence
      })

      metrics.topFlows = Object.entries(flowStats)
        .map(([type, stats]) => ({
          flowName: formatOperationType(type),
          count: stats.count,
          avgConfidence: stats.count > 0 ? stats.totalConfidence / stats.count : 0,
          successRate: stats.count > 0 ? (stats.completed / stats.count) * 100 : 0
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5)
    }

    return NextResponse.json({
      success: true,
      metrics,
      range: validated.range,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('AI operations metrics API error:', error)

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
