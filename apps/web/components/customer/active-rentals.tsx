'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Package,
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  AlertCircle,
  CheckCircle,
  Loader2
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'

interface RentalItem {
  id: string
  rental_number: string
  equipment_name: string
  equipment_id?: string
  quantity: number
  status: 'confirmed' | 'prepared' | 'picked_up' | 'active' | 'overdue'
  rental_start_date: string
  rental_end_date: string
  delivery_method: 'pickup' | 'delivery'
  delivery_address?: string
  total_cost: number
  deposit_amount: number
  days_remaining: number
}

const STATUS_CONFIG = {
  confirmed: { label: 'Confirmed', color: 'text-neon-cyan', bgColor: 'bg-neon-cyan/10', borderColor: 'border-neon-cyan/30' },
  prepared: { label: 'Prepared', color: 'text-neon-purple', bgColor: 'bg-neon-purple/10', borderColor: 'border-neon-purple/30' },
  picked_up: { label: 'Picked Up', color: 'text-neon-green', bgColor: 'bg-neon-green/10', borderColor: 'border-neon-green/30' },
  active: { label: 'Active', color: 'text-neon-green', bgColor: 'bg-neon-green/10', borderColor: 'border-neon-green/30' },
  overdue: { label: 'Overdue', color: 'text-neon-orange', bgColor: 'bg-neon-orange/10', borderColor: 'border-neon-orange/30' }
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function getDaysRemainingColor(days: number): string {
  if (days <= 2) return 'text-neon-orange'
  if (days <= 5) return 'text-yellow-400'
  return 'text-neon-green'
}

export function ActiveRentals() {
  const [rentals, setRentals] = useState<RentalItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchRentals()
  }, [])

  const fetchRentals = async () => {
    try {
      const response = await fetch('/api/rentals/customer?status=active')
      if (!response.ok) {
        if (response.status === 401) {
          // User not logged in
          setRentals([])
          return
        }
        throw new Error('Failed to fetch rentals')
      }
      const data = await response.json()
      setRentals(data.rentals || [])
    } catch (err) {
      console.error('Rentals fetch error:', err)
      setError('Failed to load rentals')
      setRentals([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Card className="border-2 border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-neon-green" />
            Active Rentals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center items-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (rentals.length === 0) {
    return (
      <Card className="border-2 border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-neon-green" />
            Active Rentals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-gray-600 mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">No active rentals</p>
            <Button variant="outline" className="border-neon-cyan/30 hover:border-neon-cyan/60">
              Browse Equipment
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Package className="h-6 w-6 text-neon-green" />
          Active Rentals
        </h2>
        <Badge className="bg-neon-green text-black">
          {rentals.length} Active
        </Badge>
      </div>

      <div className="grid gap-4">
        {rentals.map((rental) => {
          const statusConfig = STATUS_CONFIG[rental.status]
          const daysColor = getDaysRemainingColor(rental.days_remaining)

          return (
            <Card
              key={rental.id}
              className={cn(
                'border-2 transition-all duration-300',
                statusConfig.borderColor,
                'hover:shadow-lg hover:shadow-neon-green/20'
              )}
            >
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-white">
                          {rental.rental_number}
                        </h3>
                        <Badge
                          variant="outline"
                          className={cn(
                            statusConfig.color,
                            statusConfig.borderColor
                          )}
                        >
                          {statusConfig.label}
                        </Badge>
                      </div>
                      <div className={cn('text-sm font-semibold', daysColor)}>
                        {rental.days_remaining === 0 ? (
                          <span className="flex items-center gap-1">
                            <AlertCircle className="h-4 w-4" />
                            Due today
                          </span>
                        ) : rental.days_remaining === 1 ? (
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            Due tomorrow
                          </span>
                        ) : rental.days_remaining < 0 ? (
                          <span className="flex items-center gap-1 text-neon-orange">
                            <AlertCircle className="h-4 w-4" />
                            Overdue by {Math.abs(rental.days_remaining)} days
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {rental.days_remaining} days remaining
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Equipment */}
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground font-medium">Equipment:</div>
                    <div className="flex items-start gap-2 text-sm text-white">
                      <CheckCircle className="h-4 w-4 text-neon-green mt-0.5 flex-shrink-0" />
                      <span>{rental.equipment_name} ({rental.quantity})</span>
                    </div>
                  </div>

                  {/* Rental Period */}
                  <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-gray-800">
                    <div className="space-y-1">
                      <div className="text-xs text-muted-foreground">Start Date</div>
                      <div className="flex items-center gap-2 text-sm text-white">
                        <Calendar className="h-4 w-4 text-neon-cyan" />
                        {formatDate(rental.rental_start_date)}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-muted-foreground">End Date</div>
                      <div className="flex items-center gap-2 text-sm text-white">
                        <Calendar className="h-4 w-4 text-neon-orange" />
                        {formatDate(rental.rental_end_date)}
                      </div>
                    </div>
                  </div>

                  {/* Delivery Info */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-neon-purple" />
                      <span className="text-white font-medium">
                        {rental.delivery_method === 'delivery' ? 'Delivery' : 'Pickup'}
                      </span>
                    </div>
                    {rental.delivery_address && (
                      <div className="text-sm text-muted-foreground pl-6">
                        {rental.delivery_address}
                      </div>
                    )}
                  </div>

                  {/* Pricing */}
                  <div className="grid grid-cols-2 gap-4 py-4 border-t border-gray-800">
                    <div className="space-y-1">
                      <div className="text-xs text-muted-foreground">Total Cost</div>
                      <div className="text-lg font-bold text-neon-cyan">
                        ${rental.total_cost.toFixed(2)}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-muted-foreground">Deposit Paid</div>
                      <div className="text-lg font-bold text-neon-green">
                        ${rental.deposit_amount.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-neon-cyan/30 hover:border-neon-cyan/60"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-neon-purple/30 hover:border-neon-purple/60"
                    >
                      Extend Rental
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-neon-orange/30 hover:border-neon-orange/60"
                    >
                      Request Support
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* View All Button */}
      <Card className="border-2 border-gray-800 hover:border-neon-green/30 transition-all duration-300">
        <CardContent className="p-4">
          <Button variant="ghost" className="w-full justify-between group">
            <span>View All Rentals</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
