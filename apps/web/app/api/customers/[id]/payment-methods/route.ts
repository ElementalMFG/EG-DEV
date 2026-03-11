/**
 * Customer Payment Methods API
 * Manage saved Stripe payment methods for customers
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling } from '@/lib/api/middleware'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-09-30.clover',
})

/**
 * GET /api/customers/[id]/payment-methods
 * Get all saved payment methods for a customer
 */
export const GET = withErrorHandling(async (request: NextRequest, { params }: { params: { id: string } }) => {
  const customerId = params.id
  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    return apiResponse({ error: 'Unauthorized' }, 401)
  }

  // Verify customer owns this record or is admin
  const { data: customer } = await supabase
    .from('customers')
    .select('id, user_id, stripe_customer_id')
    .eq('id', customerId)
    .single<any>()

  if (!customer) {
    return apiResponse({ error: 'Customer not found' }, 404)
  }

  if (customer.user_id !== session.user.id) {
    // Check if user is admin
    const { data: profile } = await supabase
      .from('customers')
      .select('is_admin')
      .eq('user_id', session.user.id)
      .single<any>()

    if (!profile?.is_admin) {
      return apiResponse({ error: 'Forbidden' }, 403)
    }
  }

  // Get payment methods from Stripe
  if (!customer.stripe_customer_id) {
    return apiResponse({ paymentMethods: [] })
  }

  try {
    const paymentMethods = await stripe.paymentMethods.list({
      customer: customer.stripe_customer_id,
      type: 'card',
    })

    const methods = paymentMethods.data.map((pm) => ({
      id: pm.id,
      type: pm.type,
      card: {
        brand: pm.card?.brand,
        last4: pm.card?.last4,
        expMonth: pm.card?.exp_month,
        expYear: pm.card?.exp_year,
      },
      isDefault: pm.id === customer.default_payment_method_id,
      createdAt: new Date(pm.created * 1000).toISOString(),
    }))

    return apiResponse({ paymentMethods: methods })
  } catch (error: any) {
    console.error('Stripe error:', error)
    return apiResponse({ error: 'Failed to fetch payment methods' }, 500)
  }
})

/**
 * POST /api/customers/[id]/payment-methods
 * Add a new payment method
 */
export const POST = withErrorHandling(async (request: NextRequest, { params }: { params: { id: string } }) => {
  const customerId = params.id
  const body = await request.json()
  const { paymentMethodId, setAsDefault } = body

  if (!paymentMethodId) {
    return apiResponse({ error: 'Payment method ID required' }, 400)
  }

  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    return apiResponse({ error: 'Unauthorized' }, 401)
  }

  // Verify customer owns this record
  const { data: customer } = await supabase
    .from('customers')
    .select('id, user_id, stripe_customer_id')
    .eq('id', customerId)
    .single<any>()

  if (!customer || customer.user_id !== session.user.id) {
    return apiResponse({ error: 'Forbidden' }, 403)
  }

  try {
    // Create Stripe customer if doesn't exist
    let stripeCustomerId = customer.stripe_customer_id

    if (!stripeCustomerId) {
      const stripeCustomer = await stripe.customers.create({
        email: session.user.email,
        metadata: { customer_id: customerId },
      })
      stripeCustomerId = stripeCustomer.id

      // Update customer record
      const { error: updateError } = await supabase
        .from('customers')
        // @ts-expect-error - Supabase type generation issue
        .update({ stripe_customer_id: stripeCustomerId })
        .eq('id', customerId)

      if (updateError) {
        console.error('Error updating customer:', updateError)
      }
    }

    // Attach payment method to customer
    await stripe.paymentMethods.attach(paymentMethodId, {
      customer: stripeCustomerId,
    })

    // Set as default if requested
    if (setAsDefault) {
      await stripe.customers.update(stripeCustomerId, {
        invoice_settings: {
          default_payment_method: paymentMethodId,
        },
      })

      const { error: setDefaultError } = await supabase
        .from('customers')
        // @ts-expect-error - Supabase type generation issue
        .update({ default_payment_method_id: paymentMethodId })
        .eq('id', customerId)

      if (setDefaultError) {
        console.error('Error setting default payment method:', setDefaultError)
      }
    }

    // Get the updated payment method details
    const paymentMethod = await stripe.paymentMethods.retrieve(paymentMethodId)

    return apiResponse({
      success: true,
      paymentMethod: {
        id: paymentMethod.id,
        type: paymentMethod.type,
        card: {
          brand: paymentMethod.card?.brand,
          last4: paymentMethod.card?.last4,
          expMonth: paymentMethod.card?.exp_month,
          expYear: paymentMethod.card?.exp_year,
        },
        isDefault: setAsDefault,
      },
    })
  } catch (error: any) {
    console.error('Stripe error:', error)
    return apiResponse({ error: error.message || 'Failed to add payment method' }, 500)
  }
})

/**
 * DELETE /api/customers/[id]/payment-methods
 * Delete a payment method
 */
export const DELETE = withErrorHandling(async (request: NextRequest, { params }: { params: { id: string } }) => {
  const customerId = params.id
  const { searchParams } = new URL(request.url)
  const paymentMethodId = searchParams.get('paymentMethodId')

  if (!paymentMethodId) {
    return apiResponse({ error: 'Payment method ID required' }, 400)
  }

  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    return apiResponse({ error: 'Unauthorized' }, 401)
  }

  // Verify customer owns this record
  const { data: customer } = await supabase
    .from('customers')
    .select('id, user_id, stripe_customer_id, default_payment_method_id')
    .eq('id', customerId)
    .single<any>()

  if (!customer || customer.user_id !== session.user.id) {
    return apiResponse({ error: 'Forbidden' }, 403)
  }

  try {
    // Detach payment method from Stripe
    await stripe.paymentMethods.detach(paymentMethodId)

    // If this was the default, clear it
    if (customer.default_payment_method_id === paymentMethodId) {
      const { error: clearDefaultError } = await supabase
        .from('customers')
        // @ts-expect-error - Supabase type generation issue
        .update({ default_payment_method_id: null })
        .eq('id', customerId)

      if (clearDefaultError) {
        console.error('Error clearing default payment method:', clearDefaultError)
      }
    }

    return apiResponse({ success: true })
  } catch (error: any) {
    console.error('Stripe error:', error)
    return apiResponse({ error: 'Failed to delete payment method' }, 500)
  }
})

/**
 * PATCH /api/customers/[id]/payment-methods
 * Update payment method (e.g., set as default)
 */
export const PATCH = withErrorHandling(async (request: NextRequest, { params }: { params: { id: string } }) => {
  const customerId = params.id
  const body = await request.json()
  const { paymentMethodId, setAsDefault } = body

  if (!paymentMethodId) {
    return apiResponse({ error: 'Payment method ID required' }, 400)
  }

  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    return apiResponse({ error: 'Unauthorized' }, 401)
  }

  // Verify customer owns this record
  const { data: customer } = await supabase
    .from('customers')
    .select('id, user_id, stripe_customer_id')
    .eq('id', customerId)
    .single<any>()

  if (!customer || customer.user_id !== session.user.id) {
    return apiResponse({ error: 'Forbidden' }, 403)
  }

  if (!customer.stripe_customer_id) {
    return apiResponse({ error: 'No Stripe customer found' }, 404)
  }

  try {
    if (setAsDefault) {
      // Set as default in Stripe
      await stripe.customers.update(customer.stripe_customer_id, {
        invoice_settings: {
          default_payment_method: paymentMethodId,
        },
      })

      // Update in database
      const { error: setDefaultError } = await supabase
        .from('customers')
        // @ts-expect-error - Supabase type generation issue
        .update({ default_payment_method_id: paymentMethodId })
        .eq('id', customerId)

      if (setDefaultError) {
        console.error('Error setting default payment method:', setDefaultError)
      }
    }

    return apiResponse({ success: true })
  } catch (error: any) {
    console.error('Stripe error:', error)
    return apiResponse({ error: 'Failed to update payment method' }, 500)
  }
})
