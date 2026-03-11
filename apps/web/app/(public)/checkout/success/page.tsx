'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

import { CheckCircle, ArrowRight, Package, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

function CheckoutSuccessContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [orderData, setOrderData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const paymentIntent = searchParams.get('payment_intent')

    if (!paymentIntent) {
      // No payment intent - might be coming from our own redirect
      const storedOrder = sessionStorage.getItem('lastOrder')
      if (storedOrder) {
        setOrderData(JSON.parse(storedOrder))
        setLoading(false)
      } else {
        router.push('/')
      }
      return
    }

    // Payment intent exists - this is a Stripe redirect
    setLoading(false)
  }, [searchParams, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-mesh-dark flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-cyan mx-auto mb-4"></div>
          <p className="text-muted-foreground">Confirming your order...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-mesh-dark flex items-center justify-center py-12">
        <Card className="max-w-md w-full border-red-500/50">
          <CardContent className="pt-6 text-center">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-xl font-bold mb-2">Order Error</h2>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Button onClick={() => router.push('/checkout')}>
              Return to Checkout
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-mesh-dark py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <Card className="border-neon-green/50 shadow-lg shadow-neon-green/20">
          <CardHeader className="text-center border-b border-gray-800">
            <div className="w-20 h-20 bg-neon-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-12 h-12 text-neon-green" />
            </div>
            <CardTitle className="text-3xl font-bold">Order Confirmed!</CardTitle>
            <p className="text-muted-foreground mt-2">
              Thank you for your order. We've received your payment and will begin processing shortly.
            </p>
          </CardHeader>

          <CardContent className="py-8 space-y-8">
            {/* Order Number */}
            {orderData && (
              <div className="text-center p-6 bg-gray-900/50 rounded-lg border border-gray-800">
                <p className="text-sm text-muted-foreground mb-1">Order Number</p>
                <p className="text-2xl font-bold text-neon-cyan">
                  #{orderData.orderNumber || 'Processing...'}
                </p>
              </div>
            )}

            {/* What's Next */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">What's Next?</h3>

              <div className="space-y-3">
                <div className="flex gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-800">
                  <div className="w-10 h-10 bg-neon-cyan/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-neon-cyan" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Check Your Email</h4>
                    <p className="text-sm text-muted-foreground">
                      We've sent an order confirmation to your email with all the details.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-800">
                  <div className="w-10 h-10 bg-neon-orange/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Package className="w-5 h-5 text-neon-orange" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">We'll Process Your Order</h4>
                    <p className="text-sm text-muted-foreground">
                      Our team will prepare your items and you'll receive tracking information soon.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-800">
                  <div className="w-10 h-10 bg-neon-green/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-neon-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Track Your Order</h4>
                    <p className="text-sm text-muted-foreground">
                      You can track your order status anytime from your customer portal.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Link href="/customer/orders" className="flex-1">
                <Button className="w-full bg-neon-cyan text-black hover:bg-neon-cyan/90">
                  View My Orders
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/equipment" className="flex-1">
                <Button variant="outline" className="w-full">
                  Continue Shopping
                </Button>
              </Link>
            </div>

            {/* Support */}
            <div className="text-center pt-6 border-t border-gray-800">
              <p className="text-sm text-muted-foreground mb-2">
                Need help with your order?
              </p>
              <Link href="/contact" className="text-sm text-neon-cyan hover:underline">
                Contact Support
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Thank You Message */}
        <div className="mt-8 text-center">
          <p className="text-muted-foreground">
            Thank you for choosing EG Sound & Lighting!
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            We look forward to powering your next event.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-mesh-dark flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-cyan mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    }>
      <CheckoutSuccessContent />
    </Suspense>
  )
}
