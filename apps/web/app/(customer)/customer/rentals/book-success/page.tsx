/**
 * Rental Booking Success Page
 * Shown immediately after successful rental booking
 */

'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle, Loader2, Calendar, Package, DollarSign, ArrowRight } from 'lucide-react'

function BookingSuccessContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const rentalId = searchParams.get('rental_id')
  const [countdown, setCountdown] = useState(10)

  useEffect(() => {
    // Redirect countdown
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          if (rentalId) {
            router.push(`/customer/rentals/${rentalId}`)
          } else {
            router.push('/customer/rentals')
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [rentalId, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-mesh-dark p-4">
      <Card className="w-full max-w-2xl border-2 border-neon-green/30 bg-gray-950">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-neon-green/10 flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-neon-green" />
          </div>
          <CardTitle className="text-3xl text-neon-green">
            Booking Confirmed!
          </CardTitle>
          <p className="text-muted-foreground mt-2">
            Your rental reservation has been successfully created
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Success Message */}
          <Alert className="border-neon-green/30 bg-neon-green/10">
            <CheckCircle className="h-4 w-4 text-neon-green" />
            <AlertDescription className="text-white">
              <strong>What happens next?</strong>
              <ul className="mt-2 space-y-1 list-disc list-inside">
                <li>You'll receive a confirmation email shortly</li>
                <li>Our team will prepare your equipment</li>
                <li>We'll notify you when it's ready for pickup/delivery</li>
                <li>Check your rental details for pickup instructions</li>
              </ul>
            </AlertDescription>
          </Alert>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 border border-gray-800 rounded-lg">
              <CheckCircle className="h-6 w-6 mx-auto mb-2 text-neon-cyan" />
              <p className="text-xs text-muted-foreground">Status</p>
              <p className="font-semibold">Confirmed</p>
            </div>
            <div className="text-center p-4 border border-gray-800 rounded-lg">
              <Package className="h-6 w-6 mx-auto mb-2 text-neon-cyan" />
              <p className="text-xs text-muted-foreground">Next Step</p>
              <p className="font-semibold">Preparation</p>
            </div>
            <div className="text-center p-4 border border-gray-800 rounded-lg">
              <Calendar className="h-6 w-6 mx-auto mb-2 text-neon-cyan" />
              <p className="text-xs text-muted-foreground">Notifications</p>
              <p className="font-semibold">Enabled</p>
            </div>
          </div>

          {/* Auto-redirect notice */}
          <div className="text-center text-sm text-muted-foreground">
            Redirecting to rental details in {countdown} seconds...
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              variant="outline"
              className="flex-1 border-gray-700"
              onClick={() => router.push('/customer/rentals')}
            >
              View All Rentals
            </Button>
            {rentalId && (
              <Button
                className="flex-1 bg-neon-cyan text-black hover:bg-neon-cyan/90"
                onClick={() => router.push(`/customer/rentals/${rentalId}`)}
              >
                View Details
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>

          {/* Additional Actions */}
          <div className="pt-4 border-t border-gray-800 text-center">
            <p className="text-sm text-muted-foreground mb-3">
              Need to make changes or have questions?
            </p>
            <Button
              variant="ghost"
              onClick={() => router.push('/customer/support')}
            >
              Contact Support
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function BookingSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-mesh-dark">
        <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
      </div>
    }>
      <BookingSuccessContent />
    </Suspense>
  )
}
