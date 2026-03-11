'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle, Ruler, Weight, Users, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface StageSystem {
  id: string
  name: string
  category: 'portable' | 'modular' | 'custom' | 'mobile'
  description: string
  dimensions: string
  capacity: string
  setupTime: string
  image: string
  features: string[]
  applications: string[]
  pricePerDay: number
  popular: boolean
  specifications: {
    material: string
    deckHeight: string
    loadCapacity: string
    weatherRating: string
  }
}

const STAGE_SYSTEMS: StageSystem[] = [
  {
    id: '1',
    name: 'Modular Stage Platform System',
    category: 'modular',
    description: 'Professional aluminum stage platform system with adjustable legs, perfect for indoor and outdoor events',
    dimensions: '8ft x 4ft platforms',
    capacity: 'Up to 150 lbs/sq ft',
    setupTime: '2-4 hours',
    image: '/api/placeholder/600/400',
    features: [
      'Adjustable height legs (18"-48")',
      'Non-slip deck surface',
      'Interlocking design',
      'Aluminum construction',
      'Indoor/outdoor rated',
      'Quick assembly system'
    ],
    applications: ['Concerts', 'Corporate Events', 'Festivals', 'School Events'],
    pricePerDay: 75,
    popular: true,
    specifications: {
      material: 'Aluminum with plywood deck',
      deckHeight: '18" to 48" adjustable',
      loadCapacity: '150 lbs per square foot',
      weatherRating: 'All-weather with proper setup'
    }
  },
  {
    id: '2',
    name: 'Mobile Stage Trailer',
    category: 'mobile',
    description: 'Self-contained mobile stage that unfolds from a trailer, ideal for outdoor festivals and touring events',
    dimensions: '24ft x 16ft stage area',
    capacity: 'Up to 5,000 lbs',
    setupTime: '1-2 hours',
    image: '/api/placeholder/600/400',
    features: [
      'Self-contained unit',
      'Hydraulic deployment',
      'Built-in roof structure',
      'Integrated power distribution',
      'Weather protection',
      'Minimal crew required'
    ],
    applications: ['Festivals', 'Outdoor Concerts', 'Community Events', 'Touring Shows'],
    pricePerDay: 850,
    popular: true,
    specifications: {
      material: 'Steel frame with aluminum deck',
      deckHeight: '4 feet',
      loadCapacity: '5,000 lbs total',
      weatherRating: 'Rain and wind protected'
    }
  },
  {
    id: '3',
    name: 'Portable Folding Stage',
    category: 'portable',
    description: 'Compact folding stage system perfect for small venues, presentations, and school events',
    dimensions: '4ft x 8ft sections',
    capacity: 'Up to 100 lbs/sq ft',
    setupTime: '30 minutes',
    image: '/api/placeholder/600/400',
    features: [
      'Compact fold-flat design',
      'Lightweight aluminum frame',
      'Multiple height options',
      'No tools required',
      'Carpeted deck surface',
      'Quick setup'
    ],
    applications: ['Presentations', 'School Events', 'Small Concerts', 'Awards Ceremonies'],
    pricePerDay: 40,
    popular: false,
    specifications: {
      material: 'Aluminum with carpeted deck',
      deckHeight: '16", 24", or 32"',
      loadCapacity: '100 lbs per square foot',
      weatherRating: 'Indoor use recommended'
    }
  },
  {
    id: '4',
    name: 'Custom Tiered Seating Risers',
    category: 'custom',
    description: 'Tiered platform system for choirs, bands, and audience seating with multiple height levels',
    dimensions: 'Custom configurations',
    capacity: 'Up to 150 lbs/sq ft',
    setupTime: '3-5 hours',
    image: '/api/placeholder/600/400',
    features: [
      'Multiple tier heights',
      'Guardrails included',
      'Modular design',
      'Carpeted surfaces',
      'ADA compliant options',
      'Professional finish'
    ],
    applications: ['Choir Concerts', 'Band Performances', 'Audience Seating', 'Graduation Ceremonies'],
    pricePerDay: 120,
    popular: false,
    specifications: {
      material: 'Steel frame with plywood deck',
      deckHeight: '8", 16", 24", 32" tiers',
      loadCapacity: '150 lbs per square foot',
      weatherRating: 'Indoor use only'
    }
  },
  {
    id: '5',
    name: 'Fashion Runway System',
    category: 'custom',
    description: 'Elegant runway platform system with professional finish for fashion shows and formal events',
    dimensions: '4ft wide x custom length',
    capacity: 'Up to 100 lbs/sq ft',
    setupTime: '2-3 hours',
    image: '/api/placeholder/600/400',
    features: [
      'Sleek black finish',
      'Extended runway design',
      'Professional appearance',
      'Integrated lighting options',
      'Guardrails available',
      'Camera platform compatible'
    ],
    applications: ['Fashion Shows', 'Product Launches', 'Awards Shows', 'Formal Events'],
    pricePerDay: 95,
    popular: false,
    specifications: {
      material: 'Aluminum with black laminate deck',
      deckHeight: '18" to 36"',
      loadCapacity: '100 lbs per square foot',
      weatherRating: 'Indoor use only'
    }
  },
  {
    id: '6',
    name: 'Stage Extension & Thrust',
    category: 'modular',
    description: 'Extended platform sections that create thrust stages or expand existing stage areas',
    dimensions: '8ft x 4ft sections',
    capacity: 'Up to 150 lbs/sq ft',
    setupTime: '1-2 hours',
    image: '/api/placeholder/600/400',
    features: [
      'Extends into audience',
      'Matches modular staging',
      'Integrated stairs available',
      'Safety rails included',
      'Professional finish',
      'Multiple configurations'
    ],
    applications: ['Concerts', 'Theater', 'Corporate Events', 'Engagement Events'],
    pricePerDay: 60,
    popular: true,
    specifications: {
      material: 'Aluminum with plywood deck',
      deckHeight: 'Matches main stage',
      loadCapacity: '150 lbs per square foot',
      weatherRating: 'Indoor/outdoor'
    }
  }
]

const CATEGORY_CONFIG = {
  portable: { label: 'Portable', color: 'neon-cyan', icon: '📦' },
  modular: { label: 'Modular', color: 'neon-green', icon: '🧩' },
  custom: { label: 'Custom', color: 'neon-purple', icon: '⚙️' },
  mobile: { label: 'Mobile', color: 'neon-orange', icon: '🚚' }
}

export function StageStructures() {
  const popularSystems = STAGE_SYSTEMS.filter(s => s.popular)
  const otherSystems = STAGE_SYSTEMS.filter(s => !s.popular)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Stage Platform Systems
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Professional staging solutions from portable platforms to mobile stage trailers
        </p>
      </div>

      {/* Popular Systems */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <span className="text-neon-orange">★</span> Most Popular Staging
        </h3>
        <div className="grid gap-6 lg:grid-cols-2">
          {popularSystems.map((system, index) => {
            const categoryConfig = CATEGORY_CONFIG[system.category]
            return (
              <motion.div
                key={system.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-2 border-neon-green/30 bg-neon-green/5 hover:border-neon-green/60 transition-all duration-300 overflow-hidden group">
                  {/* Image */}
                  <div className="relative h-64 bg-gray-900">
                    <Image
                      src={system.image}
                      alt={system.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <Badge className="bg-neon-green text-black">Popular</Badge>
                      <Badge variant="outline" className={cn('bg-black/50 backdrop-blur', `text-${categoryConfig.color} border-${categoryConfig.color}/30`)}>
                        {categoryConfig.icon} {categoryConfig.label}
                      </Badge>
                    </div>

                    {/* Price */}
                    <div className="absolute bottom-4 right-4">
                      <div className="bg-black/80 backdrop-blur px-4 py-2 rounded-lg">
                        <div className="text-sm text-muted-foreground">Starting at</div>
                        <div className="text-2xl font-bold text-neon-green">${system.pricePerDay}/day</div>
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{system.name}</h3>
                      <p className="text-muted-foreground">{system.description}</p>
                    </div>

                    {/* Quick Specs */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="text-center p-3 rounded-lg bg-gray-900 border border-gray-800">
                        <Ruler className="h-4 w-4 text-neon-cyan mx-auto mb-1" />
                        <div className="text-xs text-muted-foreground mb-1">Size</div>
                        <div className="text-xs font-medium text-white">{system.dimensions}</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-gray-900 border border-gray-800">
                        <Weight className="h-4 w-4 text-neon-purple mx-auto mb-1" />
                        <div className="text-xs text-muted-foreground mb-1">Capacity</div>
                        <div className="text-xs font-medium text-white">{system.capacity}</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-gray-900 border border-gray-800">
                        <Users className="h-4 w-4 text-neon-orange mx-auto mb-1" />
                        <div className="text-xs text-muted-foreground mb-1">Setup</div>
                        <div className="text-xs font-medium text-white">{system.setupTime}</div>
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-2">Key Features:</h4>
                      <ul className="grid grid-cols-2 gap-2">
                        {system.features.slice(0, 6).map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs">
                            <CheckCircle className="h-3 w-3 text-neon-green flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Applications */}
                    <div>
                      <h4 className="text-xs font-semibold text-muted-foreground mb-2">Best For:</h4>
                      <div className="flex flex-wrap gap-2">
                        {system.applications.map((app, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {app}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full bg-neon-green hover:bg-neon-green/90 text-black">
                      Request Quote
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Other Systems */}
      {otherSystems.length > 0 && (
        <div>
          <h3 className="text-2xl font-bold text-white mb-6">Additional Staging Options</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {otherSystems.map((system, index) => {
              const categoryConfig = CATEGORY_CONFIG[system.category]
              return (
                <motion.div
                  key={system.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (popularSystems.length + index) * 0.1 }}
                >
                  <Card className="border-2 border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                    <div className="relative h-40 bg-gray-900">
                      <Image
                        src={system.image}
                        alt={system.name}
                        fill
                        className="object-cover"
                      />
                      <Badge
                        variant="outline"
                        className={cn('absolute top-3 left-3 bg-black/50 backdrop-blur', `text-${categoryConfig.color} border-${categoryConfig.color}/30`)}
                      >
                        {categoryConfig.icon} {categoryConfig.label}
                      </Badge>
                    </div>

                    <CardContent className="p-4 space-y-3">
                      <h4 className="font-bold text-white text-sm line-clamp-2">{system.name}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">{system.description}</p>

                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">{system.dimensions}</span>
                        <span className="font-bold text-neon-green">${system.pricePerDay}/day</span>
                      </div>

                      <Button variant="outline" size="sm" className="w-full">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
