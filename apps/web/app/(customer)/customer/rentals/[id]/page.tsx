/**
 * Rental Details & Confirmation Page
 * Shows detailed information about a specific rental with confirmation options
 */

'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Loader2,
  CheckCircle,
  Clock,
  MapPin,
  Package,
  Calendar,
  DollarSign,
  Truck,
  FileText,
  Download,
  AlertCircle,
  XCircle
} from 'lucide-react'
import { format } from 'date-fns'
import { RentalStatusTimeline } from '@/components/rental/rental-status-timeline'
import { ReturnEquipmentDialog } from '@/components/rental/return-equipment-dialog'

interface RentalDetails {
  id: string
  rental_number: string
  equipment_id: string
  equipment_name: string
  category: string
  quantity: number
  rental_start_date: string
  rental_end_date: string
  daily_rate: number
  weekly_rate: number | null
  subtotal: number
  discount: number
  total: number
  status: string
  delivery_method: string
  delivery_address: string | null
  notes: string | null
  created_at: string
  customer_name: string
  customer_email: string
}

const STATUS_CONFIG = {
  pending: {
    label: 'Pending Confirmation',
    color: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    icon: Clock,
    description: 'Awaiting confirmation from our team'
  },
  confirmed: {
    label: 'Confirmed',
    color: 'bg-green-500/10 text-green-500 border-green-500/20',
    icon: CheckCircle,
    description: 'Your rental has been confirmed'
  },
  prepared: {
    label: 'Being Prepared',
    color: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    icon: Package,
    description: 'Equipment is being prepared for pickup/delivery'
  },
  picked_up: {
    label: 'Active - In Your Possession',
    color: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    icon: CheckCircle,
    description: 'Equipment has been picked up'
  },
  active: {
    label: 'Active Rental',
    color: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    icon: CheckCircle,
    description: 'Rental is currently active'
  },
  returned: {
    label: 'Returned',
    color: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
    icon: CheckCircle,
    description: 'Equipment has been returned and inspected'
  },
  completed: {
    label: 'Completed',
    color: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
    icon: CheckCircle,
    description: 'Rental completed successfully'
  },
  cancelled: {
    label: 'Cancelled',
    color: 'bg-red-500/10 text-red-500 border-red-500/20',
    icon: XCircle,
    description: 'This rental has been cancelled'
  }
}

export default function RentalDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const [rental, setRental] = useState<RentalDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [rentalId, setRentalId] = useState<string | null>(null)

  useEffect(() => {
    params.then(p => {
      setRentalId(p.id)
    })
  }, [params])

  const fetchRentalDetails = useCallback(async () => {
    if (!rentalId) return

    try {
      const response = await fetch(`/api/rentals/${rentalId}`)

      if (!response.ok) {
        throw new Error('Failed to fetch rental details')
      }

      const data = await response.json()
      setRental(data.rental)
    } catch (err: any) {
      setError(err.message || 'Failed to load rental details')
    } finally {
      setLoading(false)
    }
  }, [rentalId])

  useEffect(() => {
    if (rentalId) {
      fetchRentalDetails()
    }
  }, [rentalId, fetchRentalDetails])

  const calculateRentalDays = (startDate: string, endDate: string) => {
    const start = new Date(startDate)
    const end = new Date(endDate)
    const diffTime = Math.abs(end.getTime() - start.getTime())
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
  }

  const getStatusConfig = (status: string) => {
    return STATUS_CONFIG[status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG.pending
  }

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
        </div>
      </div>
    )
  }

  if (error || !rental) {
    return (
      <div className="container mx-auto py-8 px-4">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {error || 'Rental not found'}
          </AlertDescription>
        </Alert>
        <Button
          onClick={() => router.push('/customer/rentals')}
          className="mt-4"
        >
          Back to Rentals
        </Button>
      </div>
    )
  }

  const statusConfig = getStatusConfig(rental.status)
  const StatusIcon = statusConfig.icon
  const rentalDays = calculateRentalDays(rental.rental_start_date, rental.rental_end_date)

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => router.push('/customer/rentals')}
          className="mb-4"
        >
          ← Back to Rentals
        </Button>

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-neon bg-clip-text text-transparent">
              Rental Confirmation
            </h1>
            <p className="text-muted-foreground mt-1">
              Booking #{rental.rental_number}
            </p>
          </div>

          <Badge className={`${statusConfig.color} border`}>
            <StatusIcon className="h-3 w-3 mr-1" />
            {statusConfig.label}
          </Badge>
        </div>
      </div>

      {/* Status Alert */}
      {rental.status === 'confirmed' && (
        <Alert className="mb-6 border-green-500/30 bg-green-500/10">
          <CheckCircle className="h-4 w-4 text-green-500" />
          <AlertDescription className="text-green-500">
            Your rental has been confirmed! We'll notify you when your equipment is ready for {rental.delivery_method}.
          </AlertDescription>
        </Alert>
      )}

      {/* Status Timeline */}
      <div className="mb-6">
        <RentalStatusTimeline
          currentStatus={rental.status}
          createdAt={rental.created_at}
          rentalStartDate={rental.rental_start_date}
          rentalEndDate={rental.rental_end_date}
        />
      </div>

      {/* Equipment Details */}
      <Card className="mb-6 border-gray-800 bg-gray-950">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-neon-cyan" />
            Equipment Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Equipment</p>
              <p className="font-semibold">{rental.equipment_name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Category</p>
              <p className="font-semibold capitalize">{rental.category}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Quantity</p>
              <p className="font-semibold">{rental.quantity}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Daily Rate</p>
              <p className="font-semibold">${rental.daily_rate.toFixed(2)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rental Period */}
      <Card className="mb-6 border-gray-800 bg-gray-950">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-neon-cyan" />
            Rental Period
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Start Date</p>
              <p className="font-semibold">
                {format(new Date(rental.rental_start_date), 'MMM dd, yyyy')}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">End Date</p>
              <p className="font-semibold">
                {format(new Date(rental.rental_end_date), 'MMM dd, yyyy')}
              </p>
            </div>
          </div>
          <div className="pt-2">
            <p className="text-sm text-muted-foreground">Total Duration</p>
            <p className="font-semibold text-neon-cyan">{rentalDays} days</p>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Information */}
      <Card className="mb-6 border-gray-800 bg-gray-950">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5 text-neon-cyan" />
            Delivery Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Method</p>
            <p className="font-semibold capitalize">{rental.delivery_method}</p>
          </div>
          {rental.delivery_address && (
            <div>
              <p className="text-sm text-muted-foreground">Address</p>
              <p className="font-semibold">{rental.delivery_address}</p>
            </div>
          )}
          {rental.notes && (
            <div>
              <p className="text-sm text-muted-foreground">Special Instructions</p>
              <p className="font-semibold">{rental.notes}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pricing Summary */}
      <Card className="mb-6 border-gray-800 bg-gray-950">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-neon-cyan" />
            Pricing Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>${rental.subtotal.toFixed(2)}</span>
          </div>
          {rental.discount > 0 && (
            <div className="flex justify-between text-green-500">
              <span>Discount</span>
              <span>-${rental.discount.toFixed(2)}</span>
            </div>
          )}
          <Separator />
          <div className="flex justify-between text-xl font-bold">
            <span>Total</span>
            <span className="text-neon-cyan">${rental.total.toFixed(2)}</span>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        {/* Show return button for active rentals */}
        {(rental.status === 'active' || rental.status === 'picked_up') && (
          <div className="flex-1">
            <ReturnEquipmentDialog
              rentalId={rental.id}
              equipmentName={rental.equipment_name}
              onReturnInitiated={fetchRentalDetails}
            />
          </div>
        )}

        <Button
          variant="outline"
          className="flex-1 border-gray-700"
          onClick={() => window.print()}
        >
          <Download className="h-4 w-4 mr-2" />
          Download Receipt
        </Button>
        <Button
          className="flex-1 bg-neon-cyan text-black hover:bg-neon-cyan/90"
          onClick={() => router.push('/customer/support')}
        >
          <FileText className="h-4 w-4 mr-2" />
          Contact Support
        </Button>
      </div>

      {/* Additional Information */}
      <Card className="mt-6 border-gray-800 bg-gray-950">
        <CardHeader>
          <CardTitle className="text-sm">Important Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>• You will receive email and SMS notifications about your rental status</p>
          <p>• Please arrive 15 minutes early for equipment pickup</p>
          <p>• Late returns may incur additional charges</p>
          <p>• Equipment must be returned in the same condition as received</p>
          <p>• Contact us immediately if you need to modify or cancel this rental</p>
        </CardContent>
      </Card>
    </div>
  )
}
