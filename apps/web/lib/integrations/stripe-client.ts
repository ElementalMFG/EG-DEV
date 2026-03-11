/**
 * Stripe Payment Integration
 * PHASE7.1: Payment processing for orders and rentals
 *
 * Features:
 * - Payment Intent creation
 * - Checkout session management
 * - Webhook event handling
 * - Refund processing
 * - Customer management
 */

import Stripe from 'stripe'

// Initialize Stripe client
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-09-30.clover',
  typescript: true,
})

/**
 * Create Payment Intent for checkout
 */
export async function createPaymentIntent(params: {
  amount: number // in cents
  currency?: string
  customerId?: string
  metadata?: Record<string, string>
  description?: string
}): Promise<Stripe.PaymentIntent> {
  const {
    amount,
    currency = 'usd',
    customerId,
    metadata = {},
    description
  } = params

  const paymentIntentParams: Stripe.PaymentIntentCreateParams = {
    amount,
    currency,
    automatic_payment_methods: {
      enabled: true,
    },
    metadata,
  }

  if (customerId) {
    paymentIntentParams.customer = customerId
  }

  if (description) {
    paymentIntentParams.description = description
  }

  return await stripe.paymentIntents.create(paymentIntentParams)
}

/**
 * Create Checkout Session for redirect-based flow
 */
export async function createCheckoutSession(params: {
  lineItems: Array<{
    price_data: {
      currency: string
      product_data: {
        name: string
        description?: string
        images?: string[]
      }
      unit_amount: number
    }
    quantity: number
  }>
  mode: 'payment' | 'subscription'
  successUrl: string
  cancelUrl: string
  customerId?: string
  customerEmail?: string
  metadata?: Record<string, string>
}): Promise<Stripe.Checkout.Session> {
  const sessionParams: Stripe.Checkout.SessionCreateParams = {
    line_items: params.lineItems,
    mode: params.mode,
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    metadata: params.metadata || {},
  }

  if (params.customerId) {
    sessionParams.customer = params.customerId
  } else if (params.customerEmail) {
    sessionParams.customer_email = params.customerEmail
  }

  return await stripe.checkout.sessions.create(sessionParams)
}

/**
 * Retrieve Payment Intent
 */
export async function getPaymentIntent(
  paymentIntentId: string
): Promise<Stripe.PaymentIntent> {
  return await stripe.paymentIntents.retrieve(paymentIntentId)
}

/**
 * Update Payment Intent
 */
export async function updatePaymentIntent(
  paymentIntentId: string,
  params: Stripe.PaymentIntentUpdateParams
): Promise<Stripe.PaymentIntent> {
  return await stripe.paymentIntents.update(paymentIntentId, params)
}

/**
 * Cancel Payment Intent
 */
export async function cancelPaymentIntent(
  paymentIntentId: string
): Promise<Stripe.PaymentIntent> {
  return await stripe.paymentIntents.cancel(paymentIntentId)
}

/**
 * Create or retrieve Stripe customer
 */
export async function createOrGetCustomer(params: {
  email: string
  name?: string
  phone?: string
  metadata?: Record<string, string>
  customerId?: string
}): Promise<Stripe.Customer> {
  // If customerId provided, retrieve existing
  if (params.customerId) {
    return await stripe.customers.retrieve(params.customerId) as Stripe.Customer
  }

  // Search for existing customer by email
  const existingCustomers = await stripe.customers.list({
    email: params.email,
    limit: 1,
  })

  if (existingCustomers.data.length > 0) {
    return existingCustomers.data[0]
  }

  // Create new customer
  return await stripe.customers.create({
    email: params.email,
    name: params.name,
    phone: params.phone,
    metadata: params.metadata || {},
  })
}

/**
 * Create Refund
 */
export async function createRefund(params: {
  paymentIntentId: string
  amount?: number // in cents, if partial refund
  reason?: 'duplicate' | 'fraudulent' | 'requested_by_customer'
  metadata?: Record<string, string>
}): Promise<Stripe.Refund> {
  const refundParams: Stripe.RefundCreateParams = {
    payment_intent: params.paymentIntentId,
    metadata: params.metadata || {},
  }

  if (params.amount) {
    refundParams.amount = params.amount
  }

  if (params.reason) {
    refundParams.reason = params.reason
  }

  return await stripe.refunds.create(refundParams)
}

/**
 * List customer payment methods
 */
export async function listCustomerPaymentMethods(
  customerId: string,
  type: 'card' | 'us_bank_account' = 'card'
): Promise<Stripe.PaymentMethod[]> {
  const paymentMethods = await stripe.paymentMethods.list({
    customer: customerId,
    type,
  })

  return paymentMethods.data
}

/**
 * Attach payment method to customer
 */
export async function attachPaymentMethod(
  paymentMethodId: string,
  customerId: string
): Promise<Stripe.PaymentMethod> {
  return await stripe.paymentMethods.attach(paymentMethodId, {
    customer: customerId,
  })
}

/**
 * Detach payment method from customer
 */
export async function detachPaymentMethod(
  paymentMethodId: string
): Promise<Stripe.PaymentMethod> {
  return await stripe.paymentMethods.detach(paymentMethodId)
}

/**
 * Create invoice for rental/subscription
 */
export async function createInvoice(params: {
  customerId: string
  items: Array<{
    description: string
    amount: number // in cents
    quantity?: number
  }>
  dueDate?: number // Unix timestamp
  metadata?: Record<string, string>
}): Promise<Stripe.Invoice> {
  // Create invoice items
  for (const item of params.items) {
    await stripe.invoiceItems.create({
      customer: params.customerId,
      amount: item.amount,
      currency: 'usd',
      description: item.description,
      quantity: item.quantity || 1,
    })
  }

  // Create invoice
  const invoiceParams: Stripe.InvoiceCreateParams = {
    customer: params.customerId,
    auto_advance: true,
    collection_method: 'send_invoice',
    days_until_due: params.dueDate ? undefined : 14,
    metadata: params.metadata || {},
  }

  if (params.dueDate) {
    invoiceParams.due_date = params.dueDate
  }

  const invoice = await stripe.invoices.create(invoiceParams)

  // Finalize invoice to make it payable
  return await stripe.invoices.finalizeInvoice(invoice.id)
}

/**
 * Verify webhook signature
 */
export function constructWebhookEvent(
  payload: string | Buffer,
  signature: string,
  secret: string
): Stripe.Event {
  return stripe.webhooks.constructEvent(payload, signature, secret)
}

/**
 * Calculate application fee for marketplace model (if needed)
 */
export function calculateApplicationFee(
  amount: number,
  feePercentage: number = 2.9 // Default Stripe fee
): number {
  return Math.round(amount * (feePercentage / 100))
}

/**
 * Format amount for Stripe (convert dollars to cents)
 */
export function formatAmountForStripe(amount: number, currency: string = 'usd'): number {
  // Stripe expects amounts in cents for USD
  const currencyMultiplier = currency.toLowerCase() === 'usd' ? 100 : 1
  return Math.round(amount * currencyMultiplier)
}

/**
 * Format amount from Stripe (convert cents to dollars)
 */
export function formatAmountFromStripe(amount: number, currency: string = 'usd'): number {
  const currencyDivisor = currency.toLowerCase() === 'usd' ? 100 : 1
  return amount / currencyDivisor
}
