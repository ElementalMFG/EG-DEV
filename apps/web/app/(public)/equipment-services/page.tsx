/**
 * Equipment & Services Unified Page
 * PHASE3.1: Complete equipment catalog + services + packages in unified interface
 * Target: One-stop shop for all rental and service needs
 */

'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { EquipmentFilters, type EquipmentFilterState } from '@/components/public/equipment-filters'
import { EquipmentGrid } from '@/components/public/equipment-grid'
import { ServicesTab } from '@/components/public/services-tab'
import { PackagesTab } from '@/components/public/packages-tab'
import {
  Package,
  Wrench,
  Box,
  ShoppingCart,
  TrendingUp
} from 'lucide-react'

export default function EquipmentServicesPage() {
  const [activeTab, setActiveTab] = useState('equipment')
  const [filters, setFilters] = useState<EquipmentFilterState>({
    searchQuery: '',
    categories: [],
    priceRange: [0, 1000],
    availability: 'all',
    brands: [],
  })

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 border-b border-neon-green/20">
        <div className="container mx-auto">
          <div className="text-center space-y-6 mb-8">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-neon bg-clip-text text-transparent animate-glow">
              Equipment & Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional audio, lighting, and video equipment rentals with expert services.
              Real-time availability, competitive pricing, and comprehensive support.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Equipment Items", value: "500+", icon: Box, color: "neon-green" },
              { label: "Service Options", value: "12", icon: Wrench, color: "neon-cyan" },
              { label: "Package Deals", value: "15+", icon: Package, color: "neon-purple" },
              { label: "Customer Rating", value: "4.9/5", icon: TrendingUp, color: "neon-orange" }
            ].map((stat) => {
              const Icon = stat.icon
              return (
                <Card
                  key={stat.label}
                  className={`text-center p-6 border-2 border-${stat.color}/20 bg-${stat.color}/5 hover:border-${stat.color}/60 transition-all duration-300`}
                >
                  <Icon className={`h-8 w-8 text-${stat.color} mx-auto mb-2`} />
                  <div className={`text-3xl font-bold text-${stat.color} mb-1`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Main Content with Tabs */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex items-center justify-between mb-8">
              <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
                <TabsTrigger value="equipment" className="flex items-center gap-2">
                  <Box className="h-4 w-4" />
                  <span className="hidden sm:inline">Equipment</span>
                </TabsTrigger>
                <TabsTrigger value="services" className="flex items-center gap-2">
                  <Wrench className="h-4 w-4" />
                  <span className="hidden sm:inline">Services</span>
                </TabsTrigger>
                <TabsTrigger value="packages" className="flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  <span className="hidden sm:inline">Packages</span>
                </TabsTrigger>
              </TabsList>

              {/* Cart Badge (placeholder) */}
              <div className="hidden md:flex items-center gap-4">
                <Badge variant="outline" className="text-sm">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Cart (0)
                </Badge>
              </div>
            </div>

            {/* Equipment Tab */}
            <TabsContent value="equipment" className="mt-0">
              <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
                {/* Filters Sidebar */}
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <EquipmentFilters
                    onFilterChange={setFilters}
                  />
                </div>

                {/* Equipment Grid */}
                <div>
                  <EquipmentGrid filters={filters} />
                </div>
              </div>
            </TabsContent>

            {/* Services Tab */}
            <TabsContent value="services" className="mt-0">
              <ServicesTab />
            </TabsContent>

            {/* Packages Tab */}
            <TabsContent value="packages" className="mt-0">
              <PackagesTab />
            </TabsContent>
          </Tabs>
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
