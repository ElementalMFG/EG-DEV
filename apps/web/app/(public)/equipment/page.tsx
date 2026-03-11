'use client'

import { ProductCard } from '@/components/ui/product-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, Filter, Loader2 } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Equipment {
  id: string
  name: string
  description: string | null
  category: { id: string; name: string; slug: string } | null
  daily_rate: number
  status: string
  quantity_available: number
  featured: boolean
  image_url?: string
}

interface ApiResponse {
  equipment: Equipment[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export default function EquipmentCatalogPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [availability, setAvailability] = useState('all')
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [totalCount, setTotalCount] = useState(0)

  const fetchEquipment = async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams({
        limit: '50',
        page: '1',
      })

      if (searchQuery) params.append('search', searchQuery)
      if (category !== 'all') params.append('category', category)
      if (availability === 'available') params.append('available', 'true')

      const response = await fetch(`/api/equipment?${params.toString()}`)
      if (!response.ok) {
        throw new Error('Failed to fetch equipment')
      }

      const data: ApiResponse = await response.json()
      setEquipment(data.equipment || [])
      setTotalCount(data.pagination?.total || 0)
    } catch (err) {
      console.error('Equipment fetch error:', err)
      setError('Failed to load equipment. Please try again.')
      setEquipment([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEquipment()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, category, availability])

  return (
    <div className="min-h-screen bg-mesh-dark">

      {/* Header Section */}
      <section className="pt-24 pb-12 px-4">
        <div className="container mx-auto">
          <div className="text-center space-y-6 mb-12">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-neon bg-clip-text text-transparent animate-glow">
              Equipment Catalog
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Browse our comprehensive collection of professional audio, lighting, and stage equipment.
              Real-time availability, competitive pricing, and expert support.
            </p>
          </div>

          {/* Quick Stats - Real Data */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { label: "Total Equipment", value: loading ? "..." : totalCount.toString(), color: "neon-green" },
              { label: "Categories", value: "12", color: "neon-blue" },
              { label: "Available Today", value: loading ? "..." : equipment.filter(e => e.status === 'available').length.toString(), color: "neon-purple" },
              { label: "In Stock", value: loading ? "..." : equipment.filter(e => e.quantity_available > 0).length.toString(), color: "neon-orange" }
            ].map((stat, index) => (
              <div
                key={stat.label}
                className={`text-center p-6 rounded-xl border-2 border-${stat.color}/20 bg-card/50 backdrop-blur-sm hover:border-${stat.color}/60 transition-all duration-300`}
              >
                <div className={`text-3xl font-bold text-${stat.color} mb-2`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search equipment..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-900 border-gray-800 focus:border-neon-cyan"
              />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full md:w-[200px] bg-gray-900 border-gray-800">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="audio">Audio</SelectItem>
                <SelectItem value="lighting">Lighting</SelectItem>
                <SelectItem value="stage">Stage</SelectItem>
                <SelectItem value="dj">DJ Equipment</SelectItem>
                <SelectItem value="video">Video</SelectItem>
              </SelectContent>
            </Select>
            <Select value={availability} onValueChange={setAvailability}>
              <SelectTrigger className="w-full md:w-[200px] bg-gray-900 border-gray-800">
                <SelectValue placeholder="Availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Items</SelectItem>
                <SelectItem value="available">Available Now</SelectItem>
                <SelectItem value="upcoming">Coming Soon</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Equipment Grid - Real Data */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-audio bg-clip-text text-transparent">
              {availability === 'available' ? 'Available' : 'All'} Equipment
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {searchQuery ? `Search results for "${searchQuery}"` : 'Our professional audio, lighting, and stage equipment'}
            </p>
          </div>

          {loading && (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-neon-cyan" />
            </div>
          )}

          {error && (
            <div className="text-center py-20">
              <p className="text-red-500 text-lg mb-4">{error}</p>
              <Button onClick={fetchEquipment} className="bg-neon-green text-black hover:bg-neon-green/80">
                Try Again
              </Button>
            </div>
          )}

          {!loading && !error && equipment.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                No equipment found. {searchQuery && 'Try adjusting your search.'}
              </p>
            </div>
          )}

          {!loading && !error && equipment.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {equipment.map((item) => (
                <ProductCard
                  key={item.id}
                  title={item.name}
                  description={item.description || 'Professional equipment available for rent or purchase'}
                  price={`$${item.daily_rate}/day`}
                  category={(item.category?.slug || 'equipment') as any}
                  image={item.image_url || '/api/placeholder/300/200'}
                  inStock={item.quantity_available > 0}
                  featured={item.featured}
                  onAddToCart={() => console.log(`Adding ${item.name} to cart`)}
                  onViewDetails={() => console.log(`Viewing details for ${item.name}`)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Equipment Categories */}
      <section className="py-24 px-4 border-t border-neon-green/20">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-lighting bg-clip-text text-transparent">
              Equipment Categories
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our comprehensive range of professional equipment categories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Audio Systems",
                description: "Professional mixing consoles, speakers, microphones, and audio processing equipment",
                count: "150+ items",
                icon: "🎵",
                color: "neon-purple",
                gradient: "gradient-audio"
              },
              {
                name: "Lighting Equipment",
                description: "LED fixtures, moving heads, control systems, and special effects lighting",
                count: "200+ items",
                icon: "💡",
                color: "neon-orange",
                gradient: "gradient-lighting"
              },
              {
                name: "Stage Equipment",
                description: "Staging platforms, truss systems, rigging, and structural components",
                count: "75+ items",
                icon: "🎭",
                color: "neon-blue",
                gradient: "gradient-neon"
              },
              {
                name: "DJ Equipment",
                description: "Turntables, CDJs, DJ mixers, and performance controllers",
                count: "100+ items",
                icon: "🎧",
                color: "neon-green",
                gradient: "gradient-neon"
              },
              {
                name: "Video & Projection",
                description: "Projectors, LED walls, video processors, and display systems",
                count: "60+ items",
                icon: "📽️",
                color: "neon-blue",
                gradient: "gradient-audio"
              },
              {
                name: "Power & Cables",
                description: "Power distribution, cables, adapters, and connectivity solutions",
                count: "300+ items",
                icon: "⚡",
                color: "neon-yellow",
                gradient: "gradient-lighting"
              }
            ].map((category, index) => (
              <div
                key={category.name}
                className={`group p-8 rounded-xl border-2 border-${category.color}/20 bg-${category.gradient} bg-opacity-10 hover:border-${category.color}/60 transition-all duration-300 hover:scale-105 hover:shadow-${category.color} cursor-pointer`}
              >
                <div className="text-5xl mb-4">{category.icon}</div>
                <h3 className={`text-2xl font-bold mb-3 group-hover:text-${category.color} transition-colors`}>
                  {category.name}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {category.description}
                </p>
                <div className={`text-sm font-semibold text-${category.color}`}>
                  {category.count}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-4 border-t border-neon-green/20">
        <div className="container mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold">
            Need Expert Guidance?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our equipment specialists are here to help you find the perfect solution for your event or project
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-gradient-neon text-black font-bold rounded-lg hover:scale-105 transition-transform animate-pulse-neon"
            >
              Get Expert Consultation
            </a>
            <a
              href="/quote"
              className="inline-flex items-center px-8 py-4 border-2 border-neon-green text-neon-green font-bold rounded-lg hover:bg-neon-green hover:text-black transition-colors"
            >
              Request Quote
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}