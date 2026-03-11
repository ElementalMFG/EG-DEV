/**
 * AI Lead Qualification API
 * POST /api/ai/lead-qualify - Intelligent lead scoring and qualification
 *
 * Following Crytical-Agentic-dev-info.md specifications:
 * - Uses leadQualificationFlow from Genkit
 * - BANT criteria analysis
 * - Auto-assignment to sales pipeline
 * - Follow-up sequence activation
 */

import { NextRequest, NextResponse } from 'next/server'
import { leadQualificationFlow, type LeadQualificationInputType } from '@/lib/ai/flows/lead-qualification-flow'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'

const LeadQualifyRequestSchema = z.object({
  source: z.enum(['website_form', 'phone_call', 'email', 'referral', 'social_media', 'trade_show', 'other']),
  contactInfo: z.object({
    name: z.string(),
    email: z.string().email(),
    phone: z.string().optional(),
    company: z.string().optional(),
    jobTitle: z.string().optional()
  }),
  inquiry: z.object({
    eventType: z.enum(['corporate', 'wedding', 'concert', 'conference', 'festival', 'private_party', 'other']),
    eventDate: z.string().optional().transform(str => str ? new Date(str) : undefined),
    attendees: z.number().optional(),
    budget: z.number().optional(),
    equipmentNeeds: z.array(z.string()),
    message: z.string(),
    urgency: z.enum(['immediate', 'within_week', 'within_month', 'planning', 'flexible']).default('flexible')
  }),
  behaviorData: z.object({
    websiteVisits: z.number().default(1),
    pagesViewed: z.array(z.string()).optional(),
    previousInquiries: z.number().default(0)
  }).optional()
})

export async function POST(request: NextRequest) {
  const startTime = Date.now()

  try {
    const supabase = await createServerClient()

    // Parse and validate request
    const body = await request.json()
    const validated = LeadQualifyRequestSchema.parse(body)

    // Create lead in database first
    const { data: lead, error: leadError } = await (supabase
      .from('leads')
      .insert({
        name: validated.contactInfo.name,
        email: validated.contactInfo.email,
        phone: validated.contactInfo.phone,
        company: validated.contactInfo.company,
        message: validated.inquiry.message,
        status: 'new',
        source: validated.source,
        service_type: validated.inquiry.eventType,
        inquiry_type: 'equipment_rental',
        created_at: new Date().toISOString()
      })
      .select('id')
      .single() as any)

    if (leadError || !lead) {
      throw new Error('Failed to create lead record')
    }

    // Execute AI lead qualification flow
    const flowInput: LeadQualificationInputType = {
      leadId: lead.id,
      source: validated.source,
      contactInfo: validated.contactInfo,
      inquiry: {
        ...validated.inquiry,
        eventDate: validated.inquiry.eventDate
      },
      behaviorData: validated.behaviorData
    }

    const qualificationResult = await leadQualificationFlow(flowInput)

    // Update lead with qualification data
    const { error: updateError } = await (supabase
      .from('leads')
      .update({
        lead_score: qualificationResult.score,
        status: qualificationResult.status === 'qualified' ? 'qualified' :
                qualificationResult.status === 'nurture' ? 'nurture' : 'disqualified',
        estimated_value: qualificationResult.predictions.estimatedDealValue,
        priority: qualificationResult.classification.priority,
        qualification_notes: {
          grade: qualificationResult.grade,
          temperature: qualificationResult.classification.temperature,
          segment: qualificationResult.classification.segment,
          bant: qualificationResult.bant,
          predictions: qualificationResult.predictions,
          reasoning: qualificationResult.reasoning,
          qualifiedAt: new Date().toISOString()
        },
        next_follow_up: qualificationResult.recommendations.followUpSequence[0]?.timing || null
      })
      .eq('id', lead.id) as any)

    if (updateError) {
      console.error('Failed to update lead with qualification:', updateError)
    }

    // Assign to sales rep based on recommendations
    if (qualificationResult.status === 'qualified') {
      // Determine sales rep ID based on assignment recommendation
      const salesRepRole = qualificationResult.recommendations.assignedTo.toLowerCase().includes('senior')
        ? 'senior_sales'
        : qualificationResult.recommendations.assignedTo.toLowerCase().includes('mid')
        ? 'mid_sales'
        : 'junior_sales'

      // Get an available sales rep with this role
      const { data: salesRep } = await (supabase
        .from('admin_users')
        .select('id')
        .eq('role', salesRepRole)
        .limit(1)
        .single() as any)

      if (salesRep) {
        await (supabase
          .from('leads')
          .update({ assigned_to: salesRep.id })
          .eq('id', lead.id) as any)
      }
    }

    // Create email sequence for follow-ups
    if (qualificationResult.recommendations.followUpSequence.length > 0) {
      const emailSequences = qualificationResult.recommendations.followUpSequence.map(step => ({
        lead_id: lead.id,
        sequence_name: `${qualificationResult.classification.temperature}_lead_sequence`,
        email_subject: `Follow-up ${step.step}: ${step.objective}`,
        email_content: step.message,
        send_delay_hours: step.timing.includes('hour') ? 1 :
                         step.timing.includes('24 hours') ? 24 :
                         step.timing.includes('3 days') ? 72 : 168,
        status: 'pending'
      }))

      await (supabase
        .from('email_sequences')
        .insert(emailSequences) as any)
    }

    // Create notifications for high-priority leads
    if (qualificationResult.classification.priority === 'critical' ||
        qualificationResult.classification.priority === 'high') {

      await (supabase
        .from('notifications')
        .insert({
          type: 'high_priority_lead',
          title: `${qualificationResult.classification.temperature.toUpperCase()} Lead: ${validated.contactInfo.name}`,
          message: `Lead score: ${qualificationResult.score}/100. ${qualificationResult.reasoning}`,
          action_url: `/admin/leads/${lead.id}`,
          read: false,
          created_at: new Date().toISOString()
        }) as any)
    }

    // Log AI operation
    await (supabase
      .from('ai_operations')
      .insert({
        operation_type: 'lead-qualification',
        input_data: flowInput,
        output_data: qualificationResult,
        confidence_tier: qualificationResult.confidenceTier,
        status: 'completed',
        execution_time_ms: Date.now() - startTime,
        model_used: 'gemini-2.0-flash-exp'
      }) as any)

    const responseTime = Date.now() - startTime

    return NextResponse.json({
      success: true,
      leadId: lead.id,
      qualification: {
        score: qualificationResult.score,
        grade: qualificationResult.grade,
        status: qualificationResult.status,
        classification: qualificationResult.classification,
        predictions: qualificationResult.predictions,
        recommendations: qualificationResult.recommendations
      },
      metadata: {
        responseTime,
        confidenceTier: qualificationResult.confidenceTier,
        reasoning: qualificationResult.reasoning
      }
    })

  } catch (error: any) {
    console.error('AI Lead Qualification Error:', error)

    return NextResponse.json({
      success: false,
      error: 'Failed to qualify lead',
      details: error.message
    }, { status: 500 })
  }
}
