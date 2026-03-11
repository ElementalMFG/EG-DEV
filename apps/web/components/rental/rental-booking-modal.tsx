/**
 * Rental Booking Modal Component
 * Complete rental booking flow with date selection and confirmation
 */

'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { RentalDatePicker } from './rental-date-picker'
import { Calendar, Package, Truck, MapPin, Loader2, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Equipment {
  id: string
  name: string
  category: string
  dailyRate: number
  weeklyRate?: number
  quantityAvailable: number
}

interface RentalBookingModalProps {
  equipment: Equipment
  open: boolean
  onOpenChange: (open: boolean) => void
  onBookingComplete?: (reservationId: string) => void
}

type BookingStep = 'dates' | 'details' | 'confirm' | 'success'

export function RentalBookingModal({
  equipment,
  open,
  onOpenChange,
  onBookingComplete,
}: RentalBookingModalProps) {
  const [step, setStep] = useState<BookingStep>('dates')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Booking details
  const [startDate, setStartDate] = useState<Date | null>(null)
  const [endDate, setEndDate] = useState<Date | null>(null)
  const [days, setDays] = useState(0)
  const [totalCost, setTotalCost] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('pickup')
  const [deliveryAddress, setDeliveryAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [reservationId, setReservationId] = useState<string | null>(null)

  const handleDatesSelected = (start: Date, end: Date, cost: number, numDays: number) => {
    setStartDate(start)
    setEndDate(end)
    setTotalCost(cost)
    setDays(numDays)
    setError(null)
  }

  const handleContinueToDetails = () => {
    if (!startDate || !endDate) {
      setError('Please select rental dates')
      return
    }
    setStep('details')
  }

  const handleContinueToConfirm = () => {
    if (deliveryMethod === 'delivery' && !deliveryAddress.trim()) {
      setError('Please enter a delivery address')
      return
    }
    setError(null)
    setStep('confirm')
  }

  const handleBookRental = async () => {
    if (!startDate || !endDate) return

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/rentals/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          equipmentId: equipment.id,
          quantity,
          rentalStartDate: startDate.toISOString(),
          rentalEndDate: endDate.toISOString(),
          deliveryMethod,
          deliveryAddress: deliveryMethod === 'delivery' ? deliveryAddress : null,
          notes,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to book rental')
      }

      setReservationId(data.reservation.id)
      setStep('success')

      if (onBookingComplete) {
        onBookingComplete(data.reservation.id)
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    // Reset state
    setStep('dates')
    setStartDate(null)
    setEndDate(null)
    setDays(0)
    setTotalCost(0)
    setQuantity(1)
    setDeliveryMethod('pickup')
    setDeliveryAddress('')
    setNotes('')
    setError(null)
    setReservationId(null)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-gray-950 border-2 border-gray-800">
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-neon bg-clip-text text-transparent">
            Book Rental: {equipment.name}
          </DialogTitle>
          <DialogDescription>
            {step === 'dates' && 'Select your rental dates'}
            {step === 'details' && 'Enter rental details'}
            {step === 'confirm' && 'Review and confirm your booking'}
            {step === 'success' && 'Booking confirmed!'}
          </DialogDescription>
        </DialogHeader>

        {/* Step 1: Date Selection */}
        {step === 'dates' && (
          <div className="space-y-6">
            <RentalDatePicker
              equipmentId={equipment.id}
              dailyRate={equipment.dailyRate}
              weeklyRate={equipment.weeklyRate}
              onDatesSelected={handleDatesSelected}
            />

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-sm text-red-500">
                {error}
              </div>
            )}

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button
                onClick={handleContinueToDetails}
                disabled={!startDate || !endDate}
                className="bg-neon-green hover:bg-neon-green/90 text-black"
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Details */}
        {step === 'details' && (
          <div className="space-y-6">
            {/* Quantity */}
            <div className="space-y-2">
              <Label htmlFor="quantity" className="text-white">
                Quantity
              </Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                max={equipment.quantityAvailable}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="bg-gray-900 border-gray-800"
              />
              <p className="text-xs text-muted-foreground">
                Available: {equipment.quantityAvailable} units
              </p>
            </div>

            <Separator className="bg-gray-800" />

            {/* Delivery Method */}
            <div className="space-y-3">
              <Label className="text-white">Delivery Method</Label>
              <RadioGroup value={deliveryMethod} onValueChange={(value: any) => setDeliveryMethod(value)}>
                <div className="flex items-center space-x-2 p-3 rounded-lg border border-gray-800 hover:border-neon-cyan/50 cursor-pointer">
                  <RadioGroupItem value="pickup" id="pickup" />
                  <Label htmlFor="pickup" className="flex items-center gap-2 cursor-pointer flex-1">
                    <Package className="h-4 w-4 text-neon-cyan" />
                    <div>
                      <p className="font-medium">Pickup</p>
                      <p className="text-xs text-muted-foreground">Pick up from our location</p>
                    </div>
                  </Label>
                  <Badge variant="outline" className="border-neon-green text-neon-green">
                    Free
                  </Badge>
                </div>

                <div className="flex items-center space-x-2 p-3 rounded-lg border border-gray-800 hover:border-neon-cyan/50 cursor-pointer">
                  <RadioGroupItem value="delivery" id="delivery" />
                  <Label htmlFor="delivery" className="flex items-center gap-2 cursor-pointer flex-1">
                    <Truck className="h-4 w-4 text-neon-cyan" />
                    <div>
                      <p className="font-medium">Delivery</p>
                      <p className="text-xs text-muted-foreground">We deliver to your location</p>
                    </div>
                  </Label>
                  <Badge variant="outline" className="border-yellow-500 text-yellow-500">
                    Fee applies
                  </Badge>
                </div>
              </RadioGroup>
            </div>

            {/* Delivery Address */}
            {deliveryMethod === 'delivery' && (
              <div className="space-y-2">
                <Label htmlFor="address" className="text-white flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Delivery Address
                </Label>
                <Textarea
                  id="address"
                  placeholder="Enter your delivery address..."
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="bg-gray-900 border-gray-800 min-h-[80px]"
                />
              </div>
            )}

            <Separator className="bg-gray-800" />

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-white">
                Special Requests (Optional)
              </Label>
              <Textarea
                id="notes"
                placeholder="Any special requests or notes..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="bg-gray-900 border-gray-800 min-h-[80px]"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-sm text-red-500">
                {error}
              </div>
            )}

            <div className="flex justify-between gap-3">
              <Button variant="outline" onClick={() => setStep('dates')}>
                Back
              </Button>
              <Button
                onClick={handleContinueToConfirm}
                className="bg-neon-green hover:bg-neon-green/90 text-black"
              >
                Review Booking
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 'confirm' && (
          <div className="space-y-6">
            {/* Summary */}
            <div className="space-y-4 p-6 bg-gray-900/50 border border-gray-800 rounded-lg">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg text-white">{equipment.name}</h3>
                  <p className="text-sm text-muted-foreground">{equipment.category}</p>
                </div>
                <Badge className="bg-neon-cyan/20 text-neon-cyan border-neon-cyan">
                  {quantity}x
                </Badge>
              </div>

              <Separator className="bg-gray-800" />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Rental Period:
                  </span>
                  <span className="font-medium text-white">{days} days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Start Date:</span>
                  <span className="text-white">
                    {startDate?.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">End Date:</span>
                  <span className="text-white">
                    {endDate?.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>

                <Separator className="bg-gray-800" />

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    {deliveryMethod === 'pickup' ? <Package className="h-4 w-4" /> : <Truck className="h-4 w-4" />}
                    Delivery Method:
                  </span>
                  <span className="text-white capitalize">{deliveryMethod}</span>
                </div>

                {deliveryMethod === 'delivery' && (
                  <div className="flex items-start justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Address:
                    </span>
                    <span className="text-white text-right max-w-xs">{deliveryAddress}</span>
                  </div>
                )}

                {notes && (
                  <div className="flex items-start justify-between">
                    <span className="text-sm text-muted-foreground">Notes:</span>
                    <span className="text-white text-right max-w-xs">{notes}</span>
                  </div>
                )}

                <Separator className="bg-gray-800" />

                <div className="flex items-center justify-between pt-2">
                  <span className="font-semibold text-white">Total Cost:</span>
                  <span className="text-2xl font-bold text-neon-green">
                    ${totalCost.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-sm text-red-500">
                {error}
              </div>
            )}

            <div className="flex justify-between gap-3">
              <Button variant="outline" onClick={() => setStep('details')} disabled={loading}>
                Back
              </Button>
              <Button
                onClick={handleBookRental}
                disabled={loading}
                className="bg-neon-green hover:bg-neon-green/90 text-black"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Booking...
                  </>
                ) : (
                  'Confirm Booking'
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Success */}
        {step === 'success' && (
          <div className="space-y-6 py-8">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-4 rounded-full bg-neon-green/20 border-2 border-neon-green">
                <CheckCircle2 className="h-12 w-12 text-neon-green" />
              </div>
              <h3 className="text-2xl font-bold text-white">Booking Confirmed!</h3>
              <p className="text-muted-foreground max-w-md">
                Your rental has been confirmed. You will receive an email confirmation shortly with all the details.
              </p>

              {reservationId && (
                <div className="p-4 bg-gray-900/50 border border-gray-800 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Reservation ID</p>
                  <p className="text-lg font-mono text-neon-cyan">{reservationId}</p>
                </div>
              )}
            </div>

            <Separator className="bg-gray-800" />

            <div className="space-y-3">
              <h4 className="font-medium text-white">What's Next?</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-neon-green">•</span>
                  <span>Check your email for rental confirmation and details</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neon-green">•</span>
                  <span>We'll contact you 24 hours before your rental start date</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neon-green">•</span>
                  <span>
                    {deliveryMethod === 'pickup'
                      ? 'Pick up your equipment at our location'
                      : "We'll deliver to your specified address"}
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={handleClose}>
                Close
              </Button>
              <Button
                onClick={() => (window.location.href = '/customer/rentals')}
                className="bg-neon-cyan hover:bg-neon-cyan/90 text-black"
              >
                View My Rentals
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
