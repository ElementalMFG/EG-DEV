/**
 * Lead Qualification AI API
 * POST /api/ai/lead-qualification - Qualify a lead using AI
 * GET /api/ai/lead-qualification - Get qualification history
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'

// Import lead qualification flow
const LeadQualificationRequest = z.object({
  leadId: z.string(),
  source: z.enum(['website_form', 'phone_call', 'email', 'referral', 'social_media', 'trade_show', 'other']),
  contactInfo: z.object({
    name: z.string(),
    email: z.string().email(),
    phone: z.string().optional(),
    company: z.string().optional(),
    jobTitle: z.string().optional(),
  }),
  inquiry: z.object({
    eventType: z.enum(['corporate', 'wedding', 'concert', 'conference', 'festival', 'private_party', 'other']),
    eventDate: z.string().optional(),
    attendees: z.number().optional(),
    budget: z.number().optional(),
    equipmentNeeds: z.array(z.string()),
    message: z.string(),
    urgency: z.enum(['immediate', 'within_week', 'within_month', 'planning', 'flexible']).default('flexible'),
  }),
  behaviorData: z.object({
    websiteVisits: z.number().default(1),
    pagesViewed: z.array(z.string()).optional(),
    previousInquiries: z.number().default(0),
  }).optional(),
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
      .select('id, role')
      .eq('id', session.user.id)
      .single() as any)

    if (adminError || !adminUser) {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
    }

    // Parse and validate request body
    const body = await request.json()
    const validatedData = LeadQualificationRequest.parse(body)

    // Import and run lead qualification flow
    const { leadQualificationFlow } = await import('@/lib/ai/flows/lead-qualification-flow')

    const result = await (leadQualificationFlow as any)({
      ...validatedData,
      inquiry: {
        ...validatedData.inquiry,
        eventDate: validatedData.inquiry.eventDate ? new Date(validatedData.inquiry.eventDate) : undefined,
      },
    })

    // Store qualification result in database
    const { error: insertError } = await (supabase
      .from('ai_operations')
      .insert({
        operation_type: 'lead_qualification',
        status: 'completed',
        input_data: validatedData,
        output_data: result,
        confidence_score: result.score / 100,
        model_used: 'gemini-2.0-flash-exp',
        tokens_used: 1500,
        execution_time_ms: 2000,
        metadata: {
          workflowId: result.workflowId,
          grade: result.grade,
          status: result.status,
          temperature: result.classification.temperature,
        },
      }) as any)

    if (insertError) {
      console.error('Failed to store qualification result:', insertError)
    }

    // Update lead record
    const { error: leadUpdateError } = await (supabase
      .from('leads')
      .update({
        status: result.status === 'qualified' ? 'qualified' : result.status === 'nurture' ? 'nurturing' : 'disqualified',
        score: result.score,
        qualification_date: result.qualificationDate.toISOString(),
        assigned_to: result.recommendations.assignedTo,
        metadata: {
          bant: result.bant,
          classification: result.classification,
          predictions: result.predictions,
        },
      })
      .eq('id', validatedData.leadId) as any)

    if (leadUpdateError) {
      console.error('Failed to update lead:', leadUpdateError)
    }

    // Create audit log
    await (supabase.from('admin_audit_log').insert({
      admin_user_id: session.user.id,
      action_type: 'lead_qualification',
      action_description: `AI qualified lead ${validatedData.contactInfo.name} with score ${result.score} (Grade ${result.grade})`,
      resource_type: 'lead',
      resource_id: validatedData.leadId,
      resource_name: validatedData.contactInfo.name,
      business_impact: 'revenue',
      risk_level: result.classification.priority === 'critical' ? 'high' : 'low',
      metadata: {
        score: result.score,
        grade: result.grade,
        status: result.status,
      },
    }) as any)

    return NextResponse.json({
      success: true,
      qualification: result,
      message: `Lead qualified successfully with score ${result.score} (Grade ${result.grade})`,
    })

  } catch (error: any) {
    console.error('Lead qualification error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid input data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to qualify lead', details: error.message },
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
    const status = searchParams.get('status') // qualified, nurture, disqualified

    // Fetch qualification history
    let query = (supabase
      .from('ai_operations')
      .select('*')
      .eq('operation_type', 'lead_qualification')
      .order('created_at', { ascending: false })
      .limit(limit) as any)

    if (status) {
      query = query.contains('metadata', { status })
    }

    const { data: qualifications, error: fetchError } = await query

    if (fetchError) {
      throw new Error(`Failed to fetch qualifications: ${fetchError.message}`)
    }

    // Calculate summary statistics
    const summary = {
      total: qualifications.length,
      qualified: qualifications.filter((q: any) => q.metadata?.status === 'qualified').length,
      nurture: qualifications.filter((q: any) => q.metadata?.status === 'nurture').length,
      disqualified: qualifications.filter((q: any) => q.metadata?.status === 'disqualified').length,
      averageScore: qualifications.length > 0
        ? qualifications.reduce((sum: number, q: any) => sum + ((q.output_data as any)?.score || 0), 0) / qualifications.length
        : 0,
      gradeDistribution: {
        A: qualifications.filter((q: any) => q.metadata?.grade === 'A').length,
        B: qualifications.filter((q: any) => q.metadata?.grade === 'B').length,
        C: qualifications.filter((q: any) => q.metadata?.grade === 'C').length,
        D: qualifications.filter((q: any) => q.metadata?.grade === 'D').length,
        F: qualifications.filter((q: any) => q.metadata?.grade === 'F').length,
      },
    }

    return NextResponse.json({
      success: true,
      qualifications: qualifications.map((q: any) => ({
        id: q.id,
        createdAt: q.created_at,
        leadId: (q.input_data as any)?.leadId,
        contactName: (q.input_data as any)?.contactInfo?.name,
        score: (q.output_data as any)?.score,
        grade: q.metadata?.grade,
        status: q.metadata?.status,
        temperature: q.metadata?.temperature,
        workflowId: q.metadata?.workflowId,
      })),
      summary,
    })

  } catch (error: any) {
    console.error('Failed to fetch qualification history:', error)
    return NextResponse.json(
      { error: 'Failed to fetch qualification history', details: error.message },
      { status: 500 }
    )
  }
}
