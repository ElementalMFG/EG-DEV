'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ShoppingCart, Eye, CheckCircle, Clock, Star, Loader2, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { EquipmentFilterState } from './equipment-filters'
import { withErrorBoundary } from '@/components/shared/with-error-boundary'
import { RentalBookingModal } from '@/components/rental/rental-booking-modal'

interface Equipment {
  id: string
  name: string
  brand: string | null
  category: string
  description: string | null
  daily_rate: number
  image_url: string | null
  status: 'available' | 'rented' | 'maintenance' | 'retired'
  quantity_available: number
  featured: boolean | null
  rating: number | null
  review_count: number | null
  specifications?: Record<string, string> | null
}

interface EquipmentGridProps {
  filters?: EquipmentFilterState
  className?: string
}

function EquipmentGridComponent({ filters, className }: EquipmentGridProps) {
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null)
  const [rentalModalOpen, setRentalModalOpen] = useState(false)

  useEffect(() => {
    fetchEquipment()
  }, [])

  const fetchEquipment = async () => {
    try {
      const response = await fetch('/api/equipment?limit=100')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setEquipment(data.equipment || [])
    } catch (err) {
      console.error('Equipment fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
      </div>
    )
  }

  // Filter equipment based on provided filters
  const filteredEquipment = equipment.filter((item) => {
    // Search query filter
    if (filters?.searchQuery) {
      const query = filters.searchQuery.toLowerCase()
      const matchesSearch =
        item.name.toLowerCase().includes(query) ||
        item.brand?.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query)
      if (!matchesSearch) return false
    }

    // Category filter
    if (filters?.categories && filters.categories.length > 0) {
      if (!filters.categories.includes(item.category)) return false
    }

    // Brand filter
    if (filters?.brands && filters.brands.length > 0) {
      if (!item.brand || !filters.brands.includes(item.brand)) return false
    }

    // Price range filter
    if (filters?.priceRange) {
      const [min, max] = filters.priceRange
      if (item.daily_rate < min || item.daily_rate > max) return false
    }

    // Availability filter
    if (filters?.availability && filters.availability !== 'all') {
      const isAvailable = item.status === 'available' && item.quantity_available > 0
      if (filters.availability === 'available' && !isAvailable) return false
      if (filters.availability === 'reserved' && isAvailable) return false
    }

    return true
  })

  if (filteredEquipment.length === 0) {
    return (
      <Card className="border-2 border-gray-800 p-12 text-center">
        <div className="text-muted-foreground">
          <p className="text-lg font-medium mb-2">No equipment found</p>
          <p className="text-sm">Try adjusting your filters or search criteria</p>
        </div>
      </Card>
    )
  }

  return (
    <div className={cn('space-y-6', className)}>
      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing <span className="text-neon-green font-semibold">{filteredEquipment.length}</span> equipment items
        </p>
      </div>

      {/* Equipment Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEquipment.map((equipment) => (
          <Card
            key={equipment.id}
            className={cn(
              'group border-2 transition-all duration-300 hover:scale-105 overflow-hidden',
              equipment.featured
                ? 'border-neon-green/30 bg-neon-green/5'
                : 'border-gray-800 hover:border-gray-700'
            )}
          >
            {/* Image */}
            <div className="relative h-48 bg-gray-900">
              <Image
                src={equipment.image_url || '/api/placeholder/400/300'}
                alt={equipment.name}
                fill
                className="object-cover"
              />
              {equipment.featured && (
                <Badge className="absolute top-2 right-2 bg-neon-green text-black border-neon-green">
                  <Star className="h-3 w-3 mr-1 fill-current" />
                  Featured
                </Badge>
              )}
              {equipment.status === 'available' && equipment.quantity_available > 0 ? (
                <Badge className="absolute top-2 left-2 bg-neon-green/20 text-neon-green border-neon-green/30">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Available ({equipment.quantity_available})
                </Badge>
              ) : (
                <Badge className="absolute top-2 left-2 bg-neon-orange/20 text-neon-orange border-neon-orange/30">
                  <Clock className="h-3 w-3 mr-1" />
                  {equipment.status === 'maintenance' ? 'Maintenance' : 'Reserved'}
                </Badge>
              )}
            </div>

            <CardContent className="p-4 space-y-3">
              {/* Title & Brand */}
              <div>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-base font-semibold text-white line-clamp-1 group-hover:text-neon-green transition-colors">
                    {equipment.name}
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground">{equipment.brand}</p>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground line-clamp-2">
                {equipment.description || 'Professional audio/visual equipment'}
              </p>

              {/* Rating */}
              {equipment.rating && equipment.review_count ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-neon-orange text-neon-orange" />
                    <span className="text-sm font-medium text-white">{equipment.rating}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    ({equipment.review_count} reviews)
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">No reviews yet</span>
                </div>
              )}

              {/* Price */}
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-neon-green">
                  ${equipment.daily_rate}
                </span>
                <span className="text-sm text-muted-foreground">/day</span>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-2">
                <div className="flex gap-2">
                  <Button
                    className="flex-1 bg-neon-green hover:bg-neon-green/90 text-black"
                    disabled={equipment.status !== 'available' || equipment.quantity_available === 0}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    {equipment.status === 'available' && equipment.quantity_available > 0 ? 'Buy' : 'Not Available'}
                  </Button>
                  <Button variant="outline" size="icon">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
                <Button
                  variant="outline"
                  className="w-full border-neon-cyan/30 hover:bg-neon-cyan/10 hover:border-neon-cyan/50"
                  disabled={equipment.status !== 'available' || equipment.quantity_available === 0}
                  onClick={() => {
                    setSelectedEquipment(equipment)
                    setRentalModalOpen(true)
                  }}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Rental
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Rental Booking Modal */}
      {selectedEquipment && (
        <RentalBookingModal
          equipment={{
            id: selectedEquipment.id,
            name: selectedEquipment.name,
            category: selectedEquipment.category,
            dailyRate: selectedEquipment.daily_rate,
            weeklyRate: selectedEquipment.daily_rate * 6, // 6 days rate for 7 days (1 day free)
            quantityAvailable: selectedEquipment.quantity_available,
          }}
          open={rentalModalOpen}
          onOpenChange={setRentalModalOpen}
          onBookingComplete={(reservationId) => {
            console.log('Booking complete:', reservationId)
            setRentalModalOpen(false)
            // Optionally refresh equipment list
            fetchEquipment()
          }}
        />
      )}
    </div>
  )
}

export const EquipmentGrid = withErrorBoundary(EquipmentGridComponent, 'Equipment Grid')
