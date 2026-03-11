/**
 * Leads API
 * Get lead/opportunity pipeline data
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling, requireAdmin } from '@/lib/api/middleware'

/**
 * GET /api/leads
 * Get leads for sales pipeline
 */
export const GET = withErrorHandling(async (request: NextRequest) => {
  await requireAdmin(request)

  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get('limit') || '10')

  const supabase = await createServerClient()

  const { data: leads, error } = await supabase
    .from('leads')
    .select(`
      id,
      company_name,
      contact_name,
      phone,
      email,
      source,
      status,
      qualification_score,
      estimated_value,
      probability,
      created_at,
      last_contacted_at
    `)
    .in('status', ['new', 'contacted', 'qualified', 'proposal'])
    .order('qualification_score', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('Leads fetch error:', error)
    return apiResponse({ leads: [] })
  }

  // Transform to pipeline format
  const pipeline = (leads as any[])?.map((lead) => {
    return {
      id: lead.id,
      company: lead.company_name,
      contact: lead.contact_name,
      value: lead.estimated_value || 0,
      probability: lead.probability || 0,
      stage: lead.status,
      source: lead.source,
      score: lead.qualification_score || 0,
      lastContact: lead.last_contacted_at ? new Date(lead.last_contacted_at).toLocaleDateString() : 'Never',
    }
  }) || []

  return apiResponse({ leads: pipeline })
})
