'use client'

import { useState, useEffect } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Lock, AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/stores/cart-store'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface CheckoutFormProps {
  amount: number
  customerInfo: {
    email: string
    name: string
  }
  shippingInfo: any
}

function CheckoutForm({ amount, customerInfo, shippingInfo, onSuccess }: CheckoutFormProps & { onSuccess: (paymentIntentId: string) => void }) {
  const stripe = useStripe()
  const elements = useElements()
  const [error, setError] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setProcessing(true)
    setError(null)

    const { error: submitError, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
        receipt_email: customerInfo.email,
      },
      redirect: 'if_required',
    })

    if (submitError) {
      setError(submitError.message || 'An error occurred')
      setProcessing(false)
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      // Payment successful
      onSuccess(paymentIntent.id)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-neon-cyan" />
            Secure Payment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <PaymentElement />

          {error && (
            <div className="flex items-start gap-2 p-4 bg-red-500/10 border border-red-500/50 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-500">Payment Error</p>
                <p className="text-sm text-red-500/80">{error}</p>
              </div>
            </div>
          )}

          <Button
            type="submit"
            disabled={!stripe || processing}
            className="w-full bg-neon-green text-black hover:bg-neon-green/90 gap-2"
            size="lg"
          >
            {processing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
                Processing...
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                Pay ${amount.toFixed(2)}
              </>
            )}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            Your payment is secured with 256-bit SSL encryption
          </p>
        </CardContent>
      </Card>
    </form>
  )
}

export function StripeCheckoutForm({ amount, customerInfo, shippingInfo, onSuccess }: CheckoutFormProps & { onSuccess: (paymentIntentId: string) => void }) {
  const [clientSecret, setClientSecret] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Create PaymentIntent as soon as the component loads
    fetch('/api/payments/create-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: amount,
        currency: 'usd',
        customerEmail: customerInfo.email,
        description: `Order for ${customerInfo.name}`,
      }),
    })
      .then(res => res.json())
      .then(data => {
        setClientSecret(data.clientSecret)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error creating payment intent:', error)
        setLoading(false)
      })
  }, [amount, customerInfo.email, customerInfo.name])

  const appearance = {
    theme: 'night' as const,
    variables: {
      colorPrimary: '#22d3ee', // neon-cyan
      colorBackground: '#000000',
      colorText: '#ffffff',
      colorDanger: '#ef4444',
      fontFamily: 'system-ui, sans-serif',
      borderRadius: '8px',
    },
  }

  const options = {
    clientSecret,
    appearance,
  }

  if (loading) {
    return (
      <Card className="border-gray-800">
        <CardContent className="py-12 flex flex-col items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-cyan mb-4"></div>
          <p className="text-muted-foreground">Loading secure payment...</p>
        </CardContent>
      </Card>
    )
  }

  if (!clientSecret) {
    return (
      <Card className="border-gray-800">
        <CardContent className="py-12 flex flex-col items-center justify-center">
          <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
          <p className="text-red-500">Failed to initialize payment. Please try again.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Elements options={options} stripe={stripePromise}>
      <CheckoutForm
        amount={amount}
        customerInfo={customerInfo}
        shippingInfo={shippingInfo}
        onSuccess={onSuccess}
      />
    </Elements>
  )
}
