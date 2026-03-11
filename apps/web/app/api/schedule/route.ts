/**
 * Schedule API
 * Get upcoming events and bookings
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling, requireAdmin } from '@/lib/api/middleware'

/**
 * GET /api/schedule
 * Get upcoming events and bookings for admin dashboard
 */
export const GET = withErrorHandling(async (request: NextRequest) => {
  await requireAdmin(request)

  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get('limit') || '10')

  const supabase = await createServerClient()

  // Get upcoming events for next 7 days
  const now = new Date()
  const next7days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

  const { data: events, error } = await supabase
    .from('events')
    .select(`
      id,
      event_name,
      event_date,
      event_type,
      status,
      location,
      customer:customers(id, full_name, phone),
      project:projects(id, project_name)
    `)
    .gte('event_date', now.toISOString())
    .lte('event_date', next7days.toISOString())
    .order('event_date', { ascending: true })
    .limit(limit)

  if (error) {
    console.error('Schedule fetch error:', error)
    return apiResponse({ events: [] })
  }

  // Transform to schedule format
  const schedule = (events as any[])?.map((event) => {
    const eventDate = new Date(event.event_date)
    const isToday = eventDate.toDateString() === now.toDateString()
    const isTomorrow = eventDate.toDateString() === new Date(now.getTime() + 24 * 60 * 60 * 1000).toDateString()

    let date
    if (isToday) date = 'Today'
    else if (isTomorrow) date = 'Tomorrow'
    else date = eventDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

    const time = eventDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })

    return {
      id: event.id,
      title: event.event_name,
      client: event.customer?.full_name || 'Unknown Client',
      time: `${date}, ${time}`,
      type: event.event_type || 'event',
      status: event.status,
      location: event.location,
      contact: event.customer?.phone,
    }
  }) || []

  return apiResponse({ events: schedule })
})
