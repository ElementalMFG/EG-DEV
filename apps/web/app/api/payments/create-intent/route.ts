/**
 * Create Payment Intent API
 * PHASE7: Stripe payment intent creation
 */

import { NextRequest, NextResponse } from 'next/server'
import { createPaymentIntent, formatAmountForStripe } from '@/lib/integrations/stripe-client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      amount, // in dollars
      currency = 'usd',
      orderId,
      customerId,
      customerEmail,
      description,
    } = body

    // Validate required fields
    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount' },
        { status: 400 }
      )
    }

    // Convert amount to cents
    const amountInCents = formatAmountForStripe(amount, currency)

    // Create payment intent
    const paymentIntent = await createPaymentIntent({
      amount: amountInCents,
      currency,
      customerId,
      description: description || `Order ${orderId}`,
      metadata: {
        orderId: orderId || '',
        customerEmail: customerEmail || '',
      },
    })

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    })
  } catch (error) {
    console.error('Payment intent creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create payment intent' },
      { status: 500 }
    )
  }
}
