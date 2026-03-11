'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle, Maximize2, Shield, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface TrussSystem {
  id: string
  name: string
  type: 'box' | 'triangular' | 'ladder' | 'curved'
  description: string
  dimensions: string
  loadCapacity: string
  material: string
  image: string
  features: string[]
  applications: string[]
  pricePerSection: number
  popular: boolean
  safetyRating: string
}

const TRUSS_SYSTEMS: TrussSystem[] = [
  {
    id: '1',
    name: 'Box Truss System - 12" x 12"',
    type: 'box',
    description: 'Heavy-duty aluminum box truss ideal for large-scale productions, lighting grids, and video wall support',
    dimensions: '12" x 12" x 10ft sections',
    loadCapacity: 'Up to 2,000 lbs per 10ft span',
    material: 'Aluminum 6082-T6',
    image: '/api/placeholder/600/400',
    features: [
      'Heavy load capacity',
      'Superior strength-to-weight ratio',
      'Quick-connect couplers',
      'Integrated rigging points',
      'Weather resistant',
      'Safety certified'
    ],
    applications: ['Concert Tours', 'Large Festivals', 'Video Walls', 'Lighting Grids'],
    pricePerSection: 85,
    popular: true,
    safetyRating: 'TÜV Certified'
  },
  {
    id: '2',
    name: 'Triangular Truss - 12"',
    type: 'triangular',
    description: 'Versatile triangular truss perfect for overhead lighting, speaker arrays, and architectural installations',
    dimensions: '12" x 10ft sections',
    loadCapacity: 'Up to 1,200 lbs per 10ft span',
    material: 'Aluminum 6082-T6',
    image: '/api/placeholder/600/400',
    features: [
      'Lightweight design',
      'Easy transportation',
      'Fast setup',
      'Multiple connection points',
      'Durable construction',
      'Industry standard'
    ],
    applications: ['Overhead Lighting', 'Speaker Hangs', 'Architectural Features', 'Corporate Events'],
    pricePerSection: 65,
    popular: true,
    safetyRating: 'TÜV Certified'
  },
  {
    id: '3',
    name: 'Ladder Truss - 12"',
    type: 'ladder',
    description: 'Economical ladder truss solution for DJ setups, small stages, and portable lighting rigs',
    dimensions: '12" x 8ft sections',
    loadCapacity: 'Up to 600 lbs per 8ft span',
    material: 'Aluminum 6061-T6',
    image: '/api/placeholder/600/400',
    features: [
      'Cost-effective',
      'Lightweight',
      'Perfect for mobile DJs',
      'Quick assembly',
      'Compact storage',
      'Reliable performance'
    ],
    applications: ['DJ Setups', 'Mobile Events', 'Small Venues', 'Portable Rigs'],
    pricePerSection: 35,
    popular: false,
    safetyRating: 'Industry Standard'
  },
  {
    id: '4',
    name: 'Curved Truss System',
    type: 'curved',
    description: 'Pre-curved truss sections for creating circles, arches, and architectural features',
    dimensions: 'Various radii available',
    loadCapacity: 'Up to 800 lbs per section',
    material: 'Aluminum 6082-T6',
    image: '/api/placeholder/600/400',
    features: [
      'Pre-curved sections',
      'Multiple radius options',
      'Architectural appeal',
      'Full circle capable',
      'Integrated mounting points',
      'Professional finish'
    ],
    applications: ['Architectural Features', 'Stage Designs', 'Circular Displays', 'Special Effects'],
    pricePerSection: 120,
    popular: false,
    safetyRating: 'TÜV Certified'
  },
  {
    id: '5',
    name: 'Goal Post Truss Kit',
    type: 'box',
    description: 'Complete goal post setup with base plates, uprights, and crossbar for portable lighting rigs',
    dimensions: '10ft W x 12ft H crossbar',
    loadCapacity: 'Up to 600 lbs total',
    material: 'Aluminum with steel base',
    image: '/api/placeholder/600/400',
    features: [
      'Complete kit',
      'Freestanding design',
      'Adjustable height',
      'Quick setup',
      'Stabilizer outriggers',
      'Transport included'
    ],
    applications: ['DJ Booths', 'Small Stages', 'Photo Shoots', 'Mobile Events'],
    pricePerSection: 250,
    popular: true,
    safetyRating: 'Safety Certified'
  },
  {
    id: '6',
    name: 'Ground Support System',
    type: 'box',
    description: 'Heavy-duty ground support truss system with adjustable towers and crossbeams',
    dimensions: 'Up to 20ft span',
    loadCapacity: 'Up to 1,500 lbs',
    material: 'Aluminum 6082-T6',
    image: '/api/placeholder/600/400',
    features: [
      'Freestanding design',
      'Adjustable height towers',
      'Wind-rated',
      'Outrigger stabilizers',
      'Professional appearance',
      'No rigging required'
    ],
    applications: ['Outdoor Events', 'Festivals', 'Corporate Events', 'Exhibitions'],
    pricePerSection: 450,
    popular: true,
    safetyRating: 'TÜV & BGV-C1 Certified'
  }
]

const TYPE_CONFIG = {
  box: { label: 'Box Truss', color: 'neon-green', icon: '▢' },
  triangular: { label: 'Triangular', color: 'neon-cyan', icon: '△' },
  ladder: { label: 'Ladder', color: 'neon-orange', icon: '≡' },
  curved: { label: 'Curved', color: 'neon-purple', icon: '⌒' }
}

export function TrussSystems() {
  const popularSystems = TRUSS_SYSTEMS.filter(s => s.popular)
  const otherSystems = TRUSS_SYSTEMS.filter(s => !s.popular)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Truss Systems & Rigging
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Professional aluminum truss systems for lighting, audio, and video support with safety certifications
        </p>
      </div>

      {/* Safety Notice */}
      <Card className="border-2 border-neon-orange/30 bg-neon-orange/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Shield className="h-8 w-8 text-neon-orange flex-shrink-0" />
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Safety First</h3>
              <p className="text-sm text-muted-foreground">
                All truss systems are TÜV or safety certified and must be installed by certified professionals.
                Load calculations and safety inspections are included with every rental. We provide comprehensive
                rigging services and ensure all installations meet or exceed industry safety standards.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Popular Systems */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <span className="text-neon-orange">★</span> Most Popular Truss Systems
        </h3>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {popularSystems.map((system, index) => {
            const typeConfig = TYPE_CONFIG[system.type]
            return (
              <motion.div
                key={system.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-2 border-neon-green/30 bg-neon-green/5 hover:border-neon-green/60 transition-all duration-300 h-full">
                  <div className="relative h-48 bg-gray-900">
                    <Image
                      src={system.image}
                      alt={system.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    <div className="absolute top-3 left-3 flex gap-2">
                      <Badge className="bg-neon-green text-black">Popular</Badge>
                      <Badge variant="outline" className={cn('bg-black/50 backdrop-blur', `text-${typeConfig.color} border-${typeConfig.color}/30`)}>
                        {typeConfig.icon} {typeConfig.label}
                      </Badge>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="text-sm font-medium text-white">{system.name}</div>
                    </div>
                  </div>

                  <CardContent className="p-4 space-y-3">
                    <p className="text-sm text-muted-foreground line-clamp-2">{system.description}</p>

                    {/* Specs */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded bg-gray-900 border border-gray-800">
                        <div className="text-muted-foreground mb-1">Dimensions</div>
                        <div className="text-white font-medium">{system.dimensions}</div>
                      </div>
                      <div className="p-2 rounded bg-gray-900 border border-gray-800">
                        <div className="text-muted-foreground mb-1">Capacity</div>
                        <div className="text-white font-medium">{system.loadCapacity}</div>
                      </div>
                    </div>

                    {/* Safety Badge */}
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-neon-green" />
                      <span className="text-xs text-neon-green font-medium">{system.safetyRating}</span>
                    </div>

                    {/* Features */}
                    <div>
                      <ul className="space-y-1">
                        {system.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs">
                            <CheckCircle className="h-3 w-3 text-neon-green flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Applications */}
                    <div>
                      <div className="text-xs font-semibold text-muted-foreground mb-2">Best For:</div>
                      <div className="flex flex-wrap gap-1">
                        {system.applications.slice(0, 2).map((app, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {app}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex items-center justify-between pt-2 border-t border-gray-800">
                      <div>
                        <div className="text-xs text-muted-foreground">From</div>
                        <div className="text-lg font-bold text-neon-green">${system.pricePerSection}</div>
                      </div>
                      <Button size="sm" variant="outline">
                        Details
                      </Button>
                    </div>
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
          <h3 className="text-2xl font-bold text-white mb-6">Additional Truss Options</h3>
          <div className="grid gap-6 md:grid-cols-3">
            {otherSystems.map((system, index) => {
              const typeConfig = TYPE_CONFIG[system.type]
              return (
                <motion.div
                  key={system.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (popularSystems.length + index) * 0.1 }}
                >
                  <Card className="border-2 border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <Badge variant="outline" className={cn(`text-${typeConfig.color} border-${typeConfig.color}/30`)}>
                          {typeConfig.icon} {typeConfig.label}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          <Shield className="h-3 w-3 mr-1" />
                          {system.safetyRating}
                        </Badge>
                      </div>

                      <h4 className="font-bold text-white text-sm">{system.name}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">{system.description}</p>

                      <div className="text-xs">
                        <div className="text-muted-foreground mb-1">Load Capacity</div>
                        <div className="text-white font-medium">{system.loadCapacity}</div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-gray-800">
                        <span className="text-lg font-bold text-neon-green">${system.pricePerSection}</span>
                        <Button size="sm" variant="outline">View</Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}

      {/* Services Included */}
      <Card className="border-2 border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/5 to-transparent">
        <CardContent className="p-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Rigging Services Included</h3>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { icon: Shield, title: 'Safety Inspections', description: 'Pre and post-event safety checks', color: 'neon-green' },
              { icon: Zap, title: 'Load Calculations', description: 'Professional engineering calculations', color: 'neon-cyan' },
              { icon: Maximize2, title: 'Professional Install', description: 'Certified rigging technicians', color: 'neon-purple' },
              { icon: CheckCircle, title: 'Insurance', description: 'Full liability coverage included', color: 'neon-orange' }
            ].map((service, idx) => {
              const Icon = service.icon
              return (
                <div key={idx} className="text-center space-y-3">
                  <div className={cn('p-3 rounded-lg w-fit mx-auto', `bg-${service.color}/10`)}>
                    <Icon className={cn('h-6 w-6', `text-${service.color}`)} />
                  </div>
                  <h4 className="font-semibold text-white">{service.title}</h4>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
