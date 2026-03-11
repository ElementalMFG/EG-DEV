/**
 * Stripe Webhook Handler
 * PHASE7.1: Process Stripe webhook events
 *
 * Events handled:
 * - payment_intent.succeeded
 * - payment_intent.payment_failed
 * - charge.refunded
 * - customer.created
 * - customer.updated
 * - invoice.paid
 * - invoice.payment_failed
 */

import { NextRequest, NextResponse } from 'next/server'
import { constructWebhookEvent } from '@/lib/integrations/stripe-client'
import Stripe from 'stripe'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json(
      { error: 'Missing stripe-signature header' },
      { status: 400 }
    )
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

  let event: Stripe.Event

  try {
    event = constructWebhookEvent(body, signature, webhookSecret)
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json(
      { error: 'Webhook signature verification failed' },
      { status: 400 }
    )
  }

  // Handle the event
  try {
    switch (event.type) {
      case 'payment_intent.succeeded':
        await handlePaymentIntentSucceeded(event.data.object as Stripe.PaymentIntent)
        break

      case 'payment_intent.payment_failed':
        await handlePaymentIntentFailed(event.data.object as Stripe.PaymentIntent)
        break

      case 'charge.refunded':
        await handleChargeRefunded(event.data.object as Stripe.Charge)
        break

      case 'customer.created':
        await handleCustomerCreated(event.data.object as Stripe.Customer)
        break

      case 'customer.updated':
        await handleCustomerUpdated(event.data.object as Stripe.Customer)
        break

      case 'invoice.paid':
        await handleInvoicePaid(event.data.object as Stripe.Invoice)
        break

      case 'invoice.payment_failed':
        await handleInvoicePaymentFailed(event.data.object as Stripe.Invoice)
        break

      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session)
        break

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true }, { status: 200 })
  } catch (error) {
    console.error('Error processing webhook event:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}

/**
 * Handle successful payment
 */
async function handlePaymentIntentSucceeded(paymentIntent: Stripe.PaymentIntent) {
  console.log('Payment succeeded:', paymentIntent.id)

  const { metadata } = paymentIntent
  const orderId = metadata?.orderId
  const customerId = metadata?.customerId

  if (!orderId) {
    console.warn('No orderId in payment intent metadata')
    return
  }

  // TODO: Update order status in database
  // await updateOrderStatus(orderId, 'paid', {
  //   paymentIntentId: paymentIntent.id,
  //   amount: paymentIntent.amount,
  //   currency: paymentIntent.currency,
  //   paymentMethod: paymentIntent.payment_method,
  // })

  // TODO: Send confirmation email
  // await sendOrderConfirmationEmail(orderId, customerId)

  console.log(`Order ${orderId} marked as paid`)
}

/**
 * Handle failed payment
 */
async function handlePaymentIntentFailed(paymentIntent: Stripe.PaymentIntent) {
  console.log('Payment failed:', paymentIntent.id)

  const { metadata } = paymentIntent
  const orderId = metadata?.orderId
  const customerId = metadata?.customerId

  if (!orderId) {
    console.warn('No orderId in payment intent metadata')
    return
  }

  // TODO: Update order status in database
  // await updateOrderStatus(orderId, 'payment_failed', {
  //   paymentIntentId: paymentIntent.id,
  //   error: paymentIntent.last_payment_error?.message,
  // })

  // TODO: Send payment failed email
  // await sendPaymentFailedEmail(orderId, customerId)

  console.log(`Order ${orderId} payment failed`)
}

/**
 * Handle refund
 */
async function handleChargeRefunded(charge: Stripe.Charge) {
  console.log('Charge refunded:', charge.id)

  const { metadata } = charge
  const orderId = metadata?.orderId

  if (!orderId) {
    console.warn('No orderId in charge metadata')
    return
  }

  // TODO: Update order status in database
  // await updateOrderStatus(orderId, 'refunded', {
  //   chargeId: charge.id,
  //   refundAmount: charge.amount_refunded,
  //   refundReason: charge.refunds?.data[0]?.reason,
  // })

  // TODO: Send refund confirmation email
  // await sendRefundConfirmationEmail(orderId)

  console.log(`Order ${orderId} refunded: $${charge.amount_refunded / 100}`)
}

/**
 * Handle customer created
 */
async function handleCustomerCreated(customer: Stripe.Customer) {
  console.log('Customer created:', customer.id)

  // TODO: Create or update customer in database
  // await upsertCustomer({
  //   stripeCustomerId: customer.id,
  //   email: customer.email,
  //   name: customer.name,
  //   phone: customer.phone,
  //   metadata: customer.metadata,
  // })
}

/**
 * Handle customer updated
 */
async function handleCustomerUpdated(customer: Stripe.Customer) {
  console.log('Customer updated:', customer.id)

  // TODO: Update customer in database
  // await upsertCustomer({
  //   stripeCustomerId: customer.id,
  //   email: customer.email,
  //   name: customer.name,
  //   phone: customer.phone,
  //   metadata: customer.metadata,
  // })
}

/**
 * Handle invoice paid
 */
async function handleInvoicePaid(invoice: Stripe.Invoice) {
  console.log('Invoice paid:', invoice.id)

  const { metadata } = invoice
  const rentalId = metadata?.rentalId
  const orderId = metadata?.orderId

  if (rentalId) {
    // TODO: Update rental payment status
    // await updateRentalPaymentStatus(rentalId, 'paid', {
    //   invoiceId: invoice.id,
    //   amount: invoice.amount_paid,
    //   paidAt: new Date(invoice.status_transitions.paid_at! * 1000),
    // })
  }

  if (orderId) {
    // TODO: Update order payment status
    // await updateOrderStatus(orderId, 'paid', {
    //   invoiceId: invoice.id,
    //   amount: invoice.amount_paid,
    // })
  }

  // TODO: Send invoice paid confirmation
  // await sendInvoicePaidEmail(invoice.customer as string, invoice.id)
}

/**
 * Handle invoice payment failed
 */
async function handleInvoicePaymentFailed(invoice: Stripe.Invoice) {
  console.log('Invoice payment failed:', invoice.id)

  const { metadata } = invoice
  const rentalId = metadata?.rentalId
  const orderId = metadata?.orderId

  if (rentalId) {
    // TODO: Update rental payment status
    // await updateRentalPaymentStatus(rentalId, 'payment_failed', {
    //   invoiceId: invoice.id,
    //   attemptCount: invoice.attempt_count,
    // })
  }

  if (orderId) {
    // TODO: Update order payment status
    // await updateOrderStatus(orderId, 'payment_failed', {
    //   invoiceId: invoice.id,
    // })
  }

  // TODO: Send payment failed notification
  // await sendInvoicePaymentFailedEmail(invoice.customer as string, invoice.id)
}

/**
 * Handle checkout session completed
 */
async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
  console.log('Checkout session completed:', session.id)

  const { metadata } = session
  const orderId = metadata?.orderId
  const customerId = metadata?.customerId

  if (!orderId) {
    console.warn('No orderId in checkout session metadata')
    return
  }

  // TODO: Update order status
  // await updateOrderStatus(orderId, 'paid', {
  //   checkoutSessionId: session.id,
  //   paymentIntentId: session.payment_intent as string,
  //   amount: session.amount_total,
  // })

  // TODO: Send confirmation email
  // await sendOrderConfirmationEmail(orderId, customerId)

  console.log(`Checkout completed for order ${orderId}`)
}
