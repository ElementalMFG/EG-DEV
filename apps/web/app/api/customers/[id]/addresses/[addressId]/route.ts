/**
 * Individual Address API
 * PATCH /api/customers/[id]/addresses/[addressId] - Update address
 * DELETE /api/customers/[id]/addresses/[addressId] - Delete address
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling } from '@/lib/api/middleware'

/**
 * PATCH /api/customers/[id]/addresses/[addressId]
 * Update an existing address
 */
export const PATCH = withErrorHandling(async (
  request: NextRequest,
  { params }: { params: { id: string; addressId: string } }
) => {
  const { id: customerId, addressId } = params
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

  // Verify address belongs to customer
  const { data: existingAddress } = await supabase
    .from('customer_addresses')
    .select('*')
    .eq('id', addressId)
    .eq('customer_id', customerId)
    .single<any>()

  if (!existingAddress) {
    return apiResponse({ error: 'Address not found' }, 404)
  }

  // Validate address type if provided
  if (type) {
    const validTypes = ['billing', 'shipping', 'both']
    if (!validTypes.includes(type)) {
      return apiResponse({ error: 'Invalid address type' }, 400)
    }
  }

  // If setting as default, unset other defaults
  if (isDefault) {
    await (supabase
      .from('customer_addresses') as any)
      .update({ is_default: false })
      .eq('customer_id', customerId)
      .neq('id', addressId)
  }

  // Prepare update object
  const updates: any = {
    updated_at: new Date().toISOString(),
  }

  if (type !== undefined) updates.address_type = type
  if (label !== undefined) updates.label = label
  if (street !== undefined) updates.street_address = street
  if (street2 !== undefined) updates.street_address_2 = street2
  if (city !== undefined) updates.city = city
  if (state !== undefined) updates.state = state
  if (zipCode !== undefined) updates.zip_code = zipCode
  if (country !== undefined) updates.country = country
  if (isDefault !== undefined) updates.is_default = isDefault

  // Update address
  const { data: updatedAddress, error } = await (supabase
    .from('customer_addresses') as any)
    .update(updates)
    .eq('id', addressId)
    .eq('customer_id', customerId)
    .select()
    .single()

  if (error) {
    console.error('Error updating address:', error)
    return apiResponse({ error: 'Failed to update address' }, 500)
  }

  // Format response
  const formattedAddress = {
    id: updatedAddress.id,
    type: updatedAddress.address_type,
    isDefault: updatedAddress.is_default,
    label: updatedAddress.label,
    street: updatedAddress.street_address,
    street2: updatedAddress.street_address_2,
    city: updatedAddress.city,
    state: updatedAddress.state,
    zipCode: updatedAddress.zip_code,
    country: updatedAddress.country,
    createdAt: updatedAddress.created_at,
    updatedAt: updatedAddress.updated_at,
  }

  return apiResponse({ address: formattedAddress })
})

/**
 * DELETE /api/customers/[id]/addresses/[addressId]
 * Delete an address
 */
export const DELETE = withErrorHandling(async (
  request: NextRequest,
  { params }: { params: { id: string; addressId: string } }
) => {
  const { id: customerId, addressId } = params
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

  // Verify address belongs to customer
  const { data: existingAddress } = await supabase
    .from('customer_addresses')
    .select('*')
    .eq('id', addressId)
    .eq('customer_id', customerId)
    .single<any>()

  if (!existingAddress) {
    return apiResponse({ error: 'Address not found' }, 404)
  }

  // Don't allow deletion of default address if it's the only address
  if (existingAddress.is_default) {
    const { data: allAddresses } = await supabase
      .from('customer_addresses')
      .select('id')
      .eq('customer_id', customerId)

    if (allAddresses && allAddresses.length === 1) {
      return apiResponse({
        error: 'Cannot delete the only address. Add another address first.'
      }, 400)
    }
  }

  // Delete address
  const { error } = await supabase
    .from('customer_addresses')
    .delete()
    .eq('id', addressId)
    .eq('customer_id', customerId)

  if (error) {
    console.error('Error deleting address:', error)
    return apiResponse({ error: 'Failed to delete address' }, 500)
  }

  // If deleted address was default, set another as default
  if (existingAddress.is_default) {
    const { data: remainingAddresses } = await supabase
      .from('customer_addresses')
      .select('id')
      .eq('customer_id', customerId)
      .order('created_at', { ascending: false })
      .limit(1)

    if (remainingAddresses && remainingAddresses.length > 0) {
      const firstAddress = remainingAddresses[0] as any
      await (supabase
        .from('customer_addresses') as any)
        .update({ is_default: true })
        .eq('id', firstAddress.id)
    }
  }

  return apiResponse({ success: true })
})
