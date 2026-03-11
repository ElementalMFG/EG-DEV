/**
 * Customer Notification Preferences API
 * GET /api/customers/[id]/preferences - Get customer notification preferences
 * PUT /api/customers/[id]/preferences - Update notification preferences
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling } from '@/lib/api/middleware'

/**
 * GET /api/customers/[id]/preferences
 * Get notification preferences for a customer
 */
export const GET = withErrorHandling(async (
  request: NextRequest,
  { params }: { params: { id: string } }
) => {
  const customerId = params.id
  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    return apiResponse({ error: 'Unauthorized' }, 401)
  }

  // Check authorization
  const { data: customer } = await supabase
    .from('customers')
    .select('id, user_id')
    .eq('id', customerId)
    .single<any>()

  const isAdmin = session.user.user_metadata?.role === 'admin'
  const isOwner = customer && customer.user_id === session.user.id

  if (!isAdmin && !isOwner) {
    return apiResponse({ error: 'Unauthorized' }, 403)
  }

  // Get preferences from database
  const { data: preferencesData, error } = await supabase
    .from('customer_preferences')
    .select('*')
    .eq('customer_id', customerId)
    .single<any>()

  if (error && error.code !== 'PGRST116') { // PGRST116 = not found
    console.error('Error fetching preferences:', error)
    return apiResponse({ error: 'Failed to fetch preferences' }, 500)
  }

  // Format response with defaults if not found
  const preferences = preferencesData ? {
    email: {
      orderUpdates: preferencesData.email_order_updates ?? true,
      rentalReminders: preferencesData.email_rental_reminders ?? true,
      quoteResponses: preferencesData.email_quote_responses ?? true,
      promotions: preferencesData.email_promotions ?? true,
      newsletters: preferencesData.email_newsletters ?? false,
      frequency: preferencesData.email_frequency ?? 'immediate',
    },
    sms: {
      urgentAlerts: preferencesData.sms_urgent_alerts ?? true,
      rentalReminders: preferencesData.sms_rental_reminders ?? true,
      orderUpdates: preferencesData.sms_order_updates ?? false,
    },
    push: {
      orderUpdates: preferencesData.push_order_updates ?? false,
      messages: preferencesData.push_messages ?? false,
      promotions: preferencesData.push_promotions ?? false,
    },
  } : {
    // Default preferences
    email: {
      orderUpdates: true,
      rentalReminders: true,
      quoteResponses: true,
      promotions: true,
      newsletters: false,
      frequency: 'immediate',
    },
    sms: {
      urgentAlerts: true,
      rentalReminders: true,
      orderUpdates: false,
    },
    push: {
      orderUpdates: false,
      messages: false,
      promotions: false,
    },
  }

  return apiResponse({ preferences })
})

/**
 * PUT /api/customers/[id]/preferences
 * Update notification preferences
 */
export const PUT = withErrorHandling(async (
  request: NextRequest,
  { params }: { params: { id: string } }
) => {
  const customerId = params.id
  const body = await request.json()
  const { preferences } = body

  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    return apiResponse({ error: 'Unauthorized' }, 401)
  }

  // Check authorization
  const { data: customer } = await supabase
    .from('customers')
    .select('id, user_id')
    .eq('id', customerId)
    .single<any>()

  const isAdmin = session.user.user_metadata?.role === 'admin'
  const isOwner = customer && customer.user_id === session.user.id

  if (!isAdmin && !isOwner) {
    return apiResponse({ error: 'Unauthorized' }, 403)
  }

  if (!preferences) {
    return apiResponse({ error: 'Preferences object required' }, 400)
  }

  // Prepare data for database
  const dbData = {
    customer_id: customerId,
    email_order_updates: preferences.email?.orderUpdates ?? true,
    email_rental_reminders: preferences.email?.rentalReminders ?? true,
    email_quote_responses: preferences.email?.quoteResponses ?? true,
    email_promotions: preferences.email?.promotions ?? true,
    email_newsletters: preferences.email?.newsletters ?? false,
    email_frequency: preferences.email?.frequency ?? 'immediate',
    sms_urgent_alerts: preferences.sms?.urgentAlerts ?? true,
    sms_rental_reminders: preferences.sms?.rentalReminders ?? true,
    sms_order_updates: preferences.sms?.orderUpdates ?? false,
    push_order_updates: preferences.push?.orderUpdates ?? false,
    push_messages: preferences.push?.messages ?? false,
    push_promotions: preferences.push?.promotions ?? false,
    updated_at: new Date().toISOString(),
  }

  // Upsert preferences (insert or update)
  const { data, error } = await (supabase
    .from('customer_preferences') as any)
    .upsert(dbData, {
      onConflict: 'customer_id'
    })
    .select()
    .single()

  if (error) {
    console.error('Error saving preferences:', error)
    return apiResponse({ error: 'Failed to save preferences' }, 500)
  }

  return apiResponse({
    success: true,
    message: 'Preferences updated successfully',
    preferences: {
      email: {
        orderUpdates: data.email_order_updates,
        rentalReminders: data.email_rental_reminders,
        quoteResponses: data.email_quote_responses,
        promotions: data.email_promotions,
        newsletters: data.email_newsletters,
        frequency: data.email_frequency,
      },
      sms: {
        urgentAlerts: data.sms_urgent_alerts,
        rentalReminders: data.sms_rental_reminders,
        orderUpdates: data.sms_order_updates,
      },
      push: {
        orderUpdates: data.push_order_updates,
        messages: data.push_messages,
        promotions: data.push_promotions,
      },
    }
  })
})
