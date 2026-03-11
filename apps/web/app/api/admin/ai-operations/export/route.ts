/**
 * AI Operations Export API
 * POST: Export AI operations data as CSV
 *
 * Request Body:
 * - range: '24h' | '7d' | '30d' | 'all'
 * - format: 'csv' | 'json' (default: 'csv')
 * - includeMetadata: boolean (default: false)
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'

const ExportSchema = z.object({
  range: z.enum(['24h', '7d', '30d', 'all']).optional().default('7d'),
  format: z.enum(['csv', 'json']).optional().default('csv'),
  includeMetadata: z.boolean().optional().default(false)
})

function calculateTimestamp(range: '24h' | '7d' | '30d' | 'all'): string | null {
  if (range === 'all') return null

  const now = new Date()
  const hours = range === '24h' ? 24 : range === '7d' ? 168 : 720
  const timestamp = new Date(now.getTime() - hours * 60 * 60 * 1000)
  return timestamp.toISOString()
}

function convertToCSV(operations: any[], includeMetadata: boolean): string {
  if (operations.length === 0) return ''

  // Define headers
  const headers = [
    'ID',
    'Operation Type',
    'Confidence Tier',
    'Status',
    'Response Time (ms)',
    'Created At',
    'Completed At',
    'Error Message'
  ]

  if (includeMetadata) {
    headers.push('Input Data', 'Output Data', 'Metadata')
  }

  // Build CSV
  const rows = [headers.join(',')]

  operations.forEach(op => {
    const row = [
      op.id,
      op.operation_type,
      op.confidence_tier,
      op.status,
      op.response_time_ms || '',
      op.created_at,
      op.completed_at || '',
      op.error_message ? `"${op.error_message.replace(/"/g, '""')}"` : ''
    ]

    if (includeMetadata) {
      row.push(
        op.input_data ? `"${JSON.stringify(op.input_data).replace(/"/g, '""')}"` : '',
        op.output_data ? `"${JSON.stringify(op.output_data).replace(/"/g, '""')}"` : '',
        op.metadata ? `"${JSON.stringify(op.metadata).replace(/"/g, '""')}"` : ''
      )
    }

    rows.push(row.join(','))
  })

  return rows.join('\n')
}

export async function POST(request: NextRequest) {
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

    // Parse request body
    const body = await request.json()
    const validated = ExportSchema.parse(body)

    // Build query
    // @ts-ignore - ai_operations table exists but migration not yet run
    let query = supabase
      .from('ai_operations')
      .select('*')
      .order('created_at', { ascending: false })

    // Apply time range filter
    const timestamp = calculateTimestamp(validated.range)
    if (timestamp) {
      query = query.gte('created_at', timestamp)
    }

    const { data: operations, error: queryError } = await query

    if (queryError) {
      console.error('Export operations query error:', queryError)
      return NextResponse.json(
        { success: false, error: 'Failed to fetch operations for export' },
        { status: 500 }
      )
    }

    if (!operations || operations.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No operations found for export' },
        { status: 404 }
      )
    }

    // Generate export based on format
    if (validated.format === 'csv') {
      const csv = convertToCSV(operations, validated.includeMetadata)

      return new NextResponse(csv, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="ai-operations-${validated.range}-${new Date().toISOString().split('T')[0]}.csv"`
        }
      })
    } else {
      // JSON format
      return new NextResponse(JSON.stringify(operations, null, 2), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Content-Disposition': `attachment; filename="ai-operations-${validated.range}-${new Date().toISOString().split('T')[0]}.json"`
        }
      })
    }
  } catch (error) {
    console.error('Export operations API error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid request data',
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
