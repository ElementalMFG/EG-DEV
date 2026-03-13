'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { EquipmentFilters, type EquipmentFilterState } from '@/components/public/equipment-filters'
import { EquipmentGrid } from '@/components/public/equipment-grid'
import { Box, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function EquipmentCatalogPage() {
  const searchParams = useSearchParams()
  
  // Robust category mapper for URL parameters
  const getMappedCategory = (cat: string | null): string[] => {
    if (!cat || cat === 'all') return []
    const c = cat.toLowerCase()
    if (c === 'sound' || c === 'sounds' || c === 'audio') return ['audio-systems']
    if (c === 'light' || c === 'lights') return ['lighting']
    if (c === 'stage' || c === 'stages') return ['staging']
    if (c === 'rig' || c === 'truss') return ['rigging']
    if (c === 'fx' || c === 'effect') return ['effects']
    return [c]
  }

  const initialCategory = getMappedCategory(searchParams.get('category'))

  const [filters, setFilters] = useState<EquipmentFilterState>({
    searchQuery: '',
    categories: initialCategory,
    subcategories: [],
    priceRange: [0, 5000],
    availability: 'all',
    brands: [],
  })

  // Sync filters if URL category changes
  useEffect(() => {
    const cat = searchParams.get('category')
    const mapped = getMappedCategory(cat)
    if (mapped.length > 0 && !mapped.every(c => filters.categories.includes(c))) {
      setFilters(prev => ({
        ...prev,
        categories: mapped
      }))
    }
  }, [searchParams])

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 border-b border-neon-green/20">
        <div className="container mx-auto">
          <div className="text-center space-y-6 mb-8">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-neon bg-clip-text text-transparent animate-glow">
              Equipment Catalog
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional audio, lighting, staging, and video equipment rentals.
              Real-time availability, competitive pricing, and comprehensive support.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content with Sidebar */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
            {/* Filters Sidebar */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <EquipmentFilters
                initialFilters={filters}
                onFilterChange={setFilters}
              />
            </div>

            {/* Equipment Grid */}
            <div>
              <EquipmentGrid filters={filters} />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 px-4 border-t border-neon-green/20 bg-gradient-to-b from-transparent to-neon-green/5">
        <div className="container mx-auto">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center space-y-3">
              <div className="text-4xl mb-2">✓</div>
              <h3 className="text-xl font-bold text-neon-green">Real-Time Availability</h3>
              <p className="text-sm text-muted-foreground">
                See exactly what's available for your dates. No surprises.
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="text-4xl mb-2">⚡</div>
              <h3 className="text-xl font-bold text-neon-cyan">Same-Day Delivery</h3>
              <p className="text-sm text-muted-foreground">
                Need it fast? We offer same-day delivery for local rentals.
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="text-4xl mb-2">🛡️</div>
              <h3 className="text-xl font-bold text-neon-purple">Full Insurance</h3>
              <p className="text-sm text-muted-foreground">
                All rentals include comprehensive insurance coverage.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}