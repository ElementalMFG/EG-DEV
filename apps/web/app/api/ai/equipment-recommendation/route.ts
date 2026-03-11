/**
 * Equipment Recommendation AI API
 * POST /api/ai/equipment-recommendation - Get AI-powered equipment recommendations
 * GET /api/ai/equipment-recommendation - Get recommendation history
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'

const EquipmentRecommendationRequest = z.object({
  customerId: z.string().optional(),
  eventType: z.enum(['corporate', 'wedding', 'concert', 'conference', 'festival', 'private_party', 'other']),
  venueSize: z.enum(['small', 'medium', 'large', 'outdoor']),
  attendees: z.number(),
  budget: z.number().optional(),
  requirements: z.array(z.string()),
  specialNeeds: z.string().optional(),
  eventDate: z.string(),
  duration: z.number(), // hours
})

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Check authentication (can be customer or admin)
    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Parse and validate request body
    const body = await request.json()
    const validatedData = EquipmentRecommendationRequest.parse(body)

    // Import and run equipment recommendation flow
    const { equipmentRecommendationFlow } = await import('@/lib/ai/flows/equipment-recommendation-flow')

    const result = await (equipmentRecommendationFlow as any)({
      customerId: validatedData.customerId || session.user.id,
      eventType: validatedData.eventType,
      venueSize: validatedData.venueSize,
      attendees: validatedData.attendees,
      budget: validatedData.budget,
      requirements: validatedData.requirements,
      specialNeeds: validatedData.specialNeeds,
      eventDate: new Date(validatedData.eventDate),
      duration: validatedData.duration,
    })

    // Store recommendation result in database
    const { error: insertError } = await (supabase
      .from('ai_operations')
      .insert({
        operation_type: 'equipment_recommendation',
        status: 'completed',
        input_data: validatedData,
        output_data: result,
        confidence_score: result.confidenceScore,
        model_used: 'gemini-2.0-flash-exp',
        tokens_used: 2000,
        execution_time_ms: 3000,
        metadata: {
          workflowId: result.workflowId,
          totalCost: result.estimatedCost.total,
          itemCount: result.recommendations.length,
          requiresApproval: result.requiresHumanApproval,
        },
      }) as any)

    if (insertError) {
      console.error('Failed to store recommendation result:', insertError)
    }

    // If requires approval, create approval request
    if (result.requiresHumanApproval) {
      const { error: approvalError } = await (supabase
        .from('ai_approvals')
        .insert({
          operation_type: 'equipment_recommendation',
          operation_id: result.workflowId,
          status: 'pending',
          request_data: validatedData,
          recommendation_data: result,
          confidence_score: result.confidenceScore,
          risk_level: result.estimatedCost.total > 5000 ? 'high' : 'medium',
          approval_reason: result.reasoning,
          requested_by: session.user.id,
        }) as any)

      if (approvalError) {
        console.error('Failed to create approval request:', approvalError)
      }
    }

    // Create audit log if admin
    const { data: adminUser } = await (supabase
      .from('admin_users')
      .select('id')
      .eq('id', session.user.id)
      .single() as any)

    if (adminUser) {
      await (supabase.from('admin_audit_log').insert({
        admin_user_id: session.user.id,
        action_type: 'equipment_recommendation',
        action_description: `AI recommended ${result.recommendations.length} equipment items for ${validatedData.eventType} event`,
        resource_type: 'recommendation',
        resource_name: `${validatedData.eventType} - ${validatedData.attendees} attendees`,
        business_impact: 'revenue',
        risk_level: result.estimatedCost.total > 5000 ? 'high' : 'low',
        metadata: {
          workflowId: result.workflowId,
          totalCost: result.estimatedCost.total,
          itemCount: result.recommendations.length,
        },
      }) as any)
    }

    return NextResponse.json({
      success: true,
      recommendation: result,
      message: result.requiresHumanApproval
        ? 'Recommendation generated and awaiting approval'
        : 'Recommendation generated successfully',
    })

  } catch (error: any) {
    console.error('Equipment recommendation error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid input data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to generate recommendation', details: error.message },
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

    // Get query parameters
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '50')
    const customerId = searchParams.get('customerId')

    // Check if admin
    const { data: adminUser } = await (supabase
      .from('admin_users')
      .select('id')
      .eq('id', session.user.id)
      .single() as any)

    // Fetch recommendation history
    let query = (supabase
      .from('ai_operations')
      .select('*')
      .eq('operation_type', 'equipment_recommendation')
      .order('created_at', { ascending: false })
      .limit(limit) as any)

    // If not admin, only show own recommendations
    if (!adminUser && customerId) {
      query = query.contains('input_data', { customerId })
    }

    const { data: recommendations, error: fetchError } = await query

    if (fetchError) {
      throw new Error(`Failed to fetch recommendations: ${fetchError.message}`)
    }

    // Calculate summary statistics
    const summary = {
      total: recommendations.length,
      averageCost: recommendations.length > 0
        ? recommendations.reduce((sum: number, r: any) => sum + ((r.metadata as any)?.totalCost || 0), 0) / recommendations.length
        : 0,
      averageItems: recommendations.length > 0
        ? recommendations.reduce((sum: number, r: any) => sum + ((r.metadata as any)?.itemCount || 0), 0) / recommendations.length
        : 0,
      requiresApproval: recommendations.filter((r: any) => (r.metadata as any)?.requiresApproval).length,
      byEventType: recommendations.reduce((acc: any, r: any) => {
        const eventType = (r.input_data as any)?.eventType || 'unknown'
        acc[eventType] = (acc[eventType] || 0) + 1
        return acc
      }, {}),
    }

    return NextResponse.json({
      success: true,
      recommendations: recommendations.map((r: any) => ({
        id: r.id,
        createdAt: r.created_at,
        workflowId: (r.metadata as any)?.workflowId,
        eventType: (r.input_data as any)?.eventType,
        attendees: (r.input_data as any)?.attendees,
        totalCost: (r.metadata as any)?.totalCost,
        itemCount: (r.metadata as any)?.itemCount,
        confidenceScore: r.confidence_score,
        requiresApproval: (r.metadata as any)?.requiresApproval,
      })),
      summary,
    })

  } catch (error: any) {
    console.error('Failed to fetch recommendation history:', error)
    return NextResponse.json(
      { error: 'Failed to fetch recommendation history', details: error.message },
      { status: 500 }
    )
  }
}
