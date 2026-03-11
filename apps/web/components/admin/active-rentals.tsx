'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Truck, Package, Clock, Phone, MapPin, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'
import { withErrorBoundary } from '@/components/shared/with-error-boundary'

interface Rental {
  id: string
  customer: string
  equipment: string
  type: 'pickup' | 'delivery' | 'return'
  time: string
  status: 'scheduled' | 'in_transit' | 'overdue'
  location?: string
  contact?: string
}

const MOCK_RENTALS_HIDDEN: Rental[] = [
  {
    id: '1',
    customer: 'Corporate Events Inc',
    equipment: 'PA System + Lighting Package',
    type: 'pickup',
    time: 'Today, 2:00 PM',
    status: 'scheduled',
    location: '123 Event Plaza',
    contact: '(555) 123-4567'
  },
  {
    id: '2',
    customer: 'Mike Chen',
    equipment: 'DJ Equipment Package',
    type: 'return',
    time: 'Tomorrow, 11:00 AM',
    status: 'scheduled',
    contact: '(555) 234-5678'
  },
  {
    id: '3',
    customer: 'Sarah Johnson',
    equipment: 'Yamaha QL5 Digital Mixer',
    type: 'delivery',
    time: 'Today, 5:00 PM',
    status: 'in_transit',
    location: '456 Conference Center',
    contact: '(555) 345-6789'
  },
  {
    id: '4',
    customer: 'Emily Rodriguez',
    equipment: 'LED Wash Lights (x8)',
    type: 'return',
    time: 'Yesterday, 3:00 PM',
    status: 'overdue',
    contact: '(555) 456-7890'
  },
]

const TYPE_CONFIG = {
  pickup: { label: 'Pickup', icon: Truck, color: 'text-neon-green' },
  delivery: { label: 'Delivery', icon: Truck, color: 'text-neon-cyan' },
  return: { label: 'Return', icon: Package, color: 'text-neon-orange' },
} as const

const STATUS_CONFIG = {
  scheduled: { label: 'Scheduled', color: 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/30' },
  in_transit: { label: 'In Transit', color: 'bg-neon-green/20 text-neon-green border-neon-green/30' },
  overdue: { label: 'Overdue', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
} as const

function ActiveRentalsComponent() {
  const [rentals, setRentals] = useState<Rental[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRentals()
  }, [])

  const fetchRentals = async () => {
    try {
      const response = await fetch('/api/rentals/admin')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setRentals(data.rentals || [])
    } catch (err) {
      console.error('Admin rentals fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-neon-purple" />
            Active Rentals (Next 48h)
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

  const next48h = rentals.filter(r => r.status !== 'overdue')
  const overdueCount = rentals.filter(r => r.status === 'overdue').length

  if (rentals.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-neon-purple" />
            Active Rentals (Next 48h)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-gray-600 mx-auto mb-4" />
            <p className="text-muted-foreground">No active rentals in the next 48 hours</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-neon-purple" />
              Active Rentals (Next 48h)
            </CardTitle>
            <CardDescription>
              {next48h.length} upcoming pickups/deliveries{overdueCount > 0 && ` • ${overdueCount} overdue`}
            </CardDescription>
          </div>
          <Button size="sm" variant="outline">
            View Calendar
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {rentals.map((rental) => {
            const typeConfig = TYPE_CONFIG[rental.type]
            const statusConfig = STATUS_CONFIG[rental.status]
            const TypeIcon = typeConfig.icon

            return (
              <div
                key={rental.id}
                className={cn(
                  "p-4 rounded-lg border transition-colors",
                  rental.status === 'overdue'
                    ? "bg-red-900/10 border-red-500/30"
                    : "bg-gray-900 border-gray-800 hover:border-gray-700"
                )}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <TypeIcon className={cn("h-4 w-4", typeConfig.color)} />
                      <h4 className="text-sm font-semibold text-white">
                        {rental.customer}
                      </h4>
                      <Badge variant="outline" className={cn("text-xs", statusConfig.color)}>
                        {statusConfig.label}
                      </Badge>
                    </div>

                    <p className="text-sm text-muted-foreground mb-2">
                      {rental.equipment}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {rental.time}
                      </span>
                      {rental.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {rental.location}
                        </span>
                      )}
                      {rental.contact && (
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {rental.contact}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  {rental.status === 'overdue' && (
                    <Button size="sm" className="bg-neon-green hover:bg-neon-green/90 text-black">
                      Send Reminder
                    </Button>
                  )}
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                  {rental.type !== 'return' && (
                    <Button size="sm" variant="ghost">
                      Call Customer
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

export const ActiveRentals = withErrorBoundary(ActiveRentalsComponent, 'Active Rentals')
