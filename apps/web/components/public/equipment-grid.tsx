'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ShoppingCart, Eye, CheckCircle, Clock, Star, Loader2, Calendar, Box } from 'lucide-react'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { EquipmentFilterState } from './equipment-filters'
import { withErrorBoundary } from '@/components/shared/with-error-boundary'
import { RentalBookingModal } from '@/components/rental/rental-booking-modal'
import { ProductCard } from '@/components/ui/product-card'

interface Equipment {
  id: string
  name: string
  brand: string | null
  category: string // The text column in the DB
  category_info: { id: string; name: string; slug: string } | null // The joined object
  subcategory: string | null
  description: string | null
  rental_price_daily: number | null
  rental_price_weekly: number | null
  daily_rate: number // fallback
  sale_price: number | null
  primary_image_url: string | null
  availability_status: 'available' | 'rented' | 'maintenance' | 'retired'
  available_quantity: number
  featured: boolean | null
  rating: number | null
  review_count: number | null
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

  const fetchEquipment = async () => {
    try {
      const response = await fetch('/api/equipment?limit=200') // Higher limit for client-side filtering
      if (!response.ok) throw new Error('Failed to fetch')
      const responseData = await response.json()
      const data = responseData.data || { equipment: [] }
      setEquipment(data.equipment || [])
    } catch (err) {
      console.error('Equipment fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEquipment()
  }, [])

  // Map DB slugs to ProductCard category types
  const mapCategory = (item: Equipment): any => {
    const slug = item.category || item.category_info?.slug || 'audio'
    if (slug.includes('audio')) return 'audio'
    if (slug.includes('lighting')) return 'lighting'
    if (slug.includes('video')) return 'video'
    if (slug.includes('stage')) return 'stage'
    if (slug.includes('dj')) return 'dj'
    if (slug.includes('rigging')) return 'rigging'
    if (slug.includes('power')) return 'power'
    if (slug.includes('effects')) return 'effects'
    return 'audio' // default
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <Loader2 className="h-12 w-12 animate-spin text-neon-cyan" />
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
        (item.brand && item.brand.toLowerCase().includes(query)) ||
        (item.description && item.description.toLowerCase().includes(query))
      if (!matchesSearch) return false
    }

    // Category filter - Match against the 'category' text column or joined slug
    if (filters?.categories && filters.categories.length > 0) {
      const categoryMatch = filters.categories.some(cat => 
        (item.category && item.category.toLowerCase().includes(cat.toLowerCase().replace('-systems', ''))) || 
        (item.category_info?.slug && item.category_info.slug.toLowerCase().includes(cat.toLowerCase()))
      )
      if (!categoryMatch) return false
    }

    // Subcategory filter
    if (filters?.subcategories && filters.subcategories.length > 0) {
      if (!item.subcategory || !filters.subcategories.includes(item.subcategory)) return false
    }

    // Brand filter
    if (filters?.brands && filters.brands.length > 0) {
      if (!item.brand || !filters.brands.includes(item.brand)) return false
    }

    // Price range filter
    if (filters?.priceRange) {
      const [min, max] = filters.priceRange
      const itemPrice = item.rental_price_daily || item.daily_rate || 0
      if (itemPrice < min || itemPrice > max) return false
    }

    // Availability filter
    if (filters?.availability && filters.availability !== 'all') {
      const isAvailable = item.availability_status === 'available' && item.available_quantity > 0
      if (filters.availability === 'available' && !isAvailable) return false
      if (filters.availability === 'reserved' && isAvailable) return false
    }

    return true
  })

  if (filteredEquipment.length === 0) {
    return (
      <Card className="border-2 border-gray-800 p-24 text-center bg-card/30 backdrop-blur-md">
        <div className="text-muted-foreground">
          <Box className="h-16 w-16 mx-auto mb-6 opacity-20 text-neon-cyan" />
          <p className="text-2xl font-bold mb-2 text-white">No Equipment Found</p>
          <p className="text-lg">Try adjusting your filters or searching for something else.</p>
          <Button 
            variant="outline" 
            className="mt-8 border-neon-green/50 text-neon-green hover:bg-neon-green/10"
            onClick={() => window.location.reload()}
          >
            Reset All Filters
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <div className={cn('space-y-6', className)}>
      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground bg-black/40 px-4 py-2 rounded-full border border-gray-800 shadow-neon-cyan/10">
          Showing <span className="text-neon-green font-bold text-lg">{filteredEquipment.length}</span> professional items
        </p>
      </div>

      {/* Equipment Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredEquipment.map((item) => (
          <ProductCard
            key={item.id}
            title={item.name}
            brand={item.brand || undefined}
            subcategory={item.subcategory || undefined}
            description={item.description || `Professional ${item.subcategory || 'equipment'}`}
            price={`$${item.rental_price_daily || item.daily_rate}/day`}
            category={mapCategory(item)}
            image={item.primary_image_url || '/api/placeholder/400/300'}
            inStock={item.available_quantity > 0}
            featured={item.featured || false}
            onAddToCart={() => console.log(`Adding ${item.name} to cart`)}
            onViewDetails={() => {
              setSelectedEquipment(item)
              setRentalModalOpen(true)
            }}
          />
        ))}
      </div>

      {/* Rental Booking Modal */}
      {selectedEquipment && (
        <RentalBookingModal
          equipment={{
            id: selectedEquipment.id,
            name: selectedEquipment.name,
            category: selectedEquipment.subcategory || (typeof selectedEquipment.category_info === 'object' ? selectedEquipment.category_info?.name : selectedEquipment.category) || 'Equipment',
            dailyRate: selectedEquipment.rental_price_daily || selectedEquipment.daily_rate,
            weeklyRate: selectedEquipment.rental_price_weekly || ((selectedEquipment.rental_price_daily || selectedEquipment.daily_rate) * 6),
            quantityAvailable: selectedEquipment.available_quantity,
          }}
          open={rentalModalOpen}
          onOpenChange={setRentalModalOpen}
          onBookingComplete={(reservationId) => {
            console.log('Booking complete:', reservationId)
            setRentalModalOpen(false)
            fetchEquipment()
          }}
        />
      )}
    </div>
  )
}

export const EquipmentGrid = withErrorBoundary(EquipmentGridComponent, 'Equipment Grid')
