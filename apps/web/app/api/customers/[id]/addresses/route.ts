/**
 * Customer Addresses API
 * GET /api/customers/[id]/addresses - Get all addresses for customer
 * POST /api/customers/[id]/addresses - Create new address
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling } from '@/lib/api/middleware'

/**
 * GET /api/customers/[id]/addresses
 * Get all addresses for a customer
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

  // Check authorization - user must own the customer record or be admin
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

  // Get all addresses for customer
  const { data: addresses, error } = await supabase
    .from('customer_addresses')
    .select('*')
    .eq('customer_id', customerId)
    .order('is_default', { ascending: false })
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching addresses:', error)
    return apiResponse({ error: 'Failed to fetch addresses' }, 500)
  }

  // Format response
  const formattedAddresses = addresses?.map((addr: any) => ({
    id: addr.id,
    type: addr.address_type,
    isDefault: addr.is_default,
    label: addr.label,
    street: addr.street_address,
    street2: addr.street_address_2,
    city: addr.city,
    state: addr.state,
    zipCode: addr.zip_code,
    country: addr.country,
    createdAt: addr.created_at,
    updatedAt: addr.updated_at,
  })) || []

  return apiResponse({ addresses: formattedAddresses })
})

/**
 * POST /api/customers/[id]/addresses
 * Create a new address for customer
 */
export const POST = withErrorHandling(async (
  request: NextRequest,
  { params }: { params: { id: string } }
) => {
  const customerId = params.id
  const body = await request.json()
  const { type, label, street, street2, city, state, zipCode, country, isDefault } = body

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

  // Validate required fields
  if (!type || !label || !street || !city || !state || !zipCode || !country) {
    return apiResponse({ error: 'Missing required fields' }, 400)
  }

  // Validate address type
  const validTypes = ['billing', 'shipping', 'both']
  if (!validTypes.includes(type)) {
    return apiResponse({ error: 'Invalid address type' }, 400)
  }

  // If setting as default, unset other defaults
  if (isDefault) {
    await (supabase
      .from('customer_addresses') as any)
      .update({ is_default: false })
      .eq('customer_id', customerId)
  }

  // Create address
  const { data: newAddress, error } = await (supabase
    .from('customer_addresses') as any)
    .insert({
      customer_id: customerId,
      address_type: type,
      label: label,
      street_address: street,
      street_address_2: street2 || null,
      city: city,
      state: state,
      zip_code: zipCode,
      country: country,
      is_default: isDefault || false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .select()
    .single()

  if (error) {
    console.error('Error creating address:', error)
    return apiResponse({ error: 'Failed to create address' }, 500)
  }

  // Format response
  const formattedAddress = {
    id: newAddress.id,
    type: newAddress.address_type,
    isDefault: newAddress.is_default,
    label: newAddress.label,
    street: newAddress.street_address,
    street2: newAddress.street_address_2,
    city: newAddress.city,
    state: newAddress.state,
    zipCode: newAddress.zip_code,
    country: newAddress.country,
    createdAt: newAddress.created_at,
    updatedAt: newAddress.updated_at,
  }

  return apiResponse({ address: formattedAddress }, 201)
})
