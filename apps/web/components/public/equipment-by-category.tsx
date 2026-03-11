'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface CategoryBrands {
  category: string
  icon: string
  color: string
  description: string
  brands: {
    name: string
    specialties: string[]
    equipmentCount: number
  }[]
}

const CATEGORY_BRANDS: CategoryBrands[] = [
  {
    category: 'Professional Audio',
    icon: '🎵',
    color: 'neon-purple',
    description: 'Industry-leading audio equipment from the world\'s most respected manufacturers',
    brands: [
      { name: 'L-Acoustics', specialties: ['Line arrays', 'Point source', 'Subwoofers'], equipmentCount: 45 },
      { name: 'Yamaha', specialties: ['Digital consoles', 'Analog mixers', 'Processing'], equipmentCount: 38 },
      { name: 'QSC', specialties: ['Powered speakers', 'Amplifiers', 'Q-SYS'], equipmentCount: 52 },
      { name: 'Shure', specialties: ['Wireless mics', 'Wired mics', 'IEMs'], equipmentCount: 67 },
      { name: 'Sennheiser', specialties: ['Wireless systems', 'Microphones', 'Monitoring'], equipmentCount: 34 },
      { name: 'Allen & Heath', specialties: ['Digital mixers', 'Analog consoles', 'DJ mixers'], equipmentCount: 18 }
    ]
  },
  {
    category: 'Intelligent Lighting',
    icon: '💡',
    color: 'neon-orange',
    description: 'Moving heads, LED fixtures, and control systems from top lighting manufacturers',
    brands: [
      { name: 'Martin by Harman', specialties: ['Moving heads', 'LED wash', 'Effects'], equipmentCount: 42 },
      { name: 'Chauvet Professional', specialties: ['LED fixtures', 'Moving lights', 'Atmospherics'], equipmentCount: 58 },
      { name: 'Robe Lighting', specialties: ['Moving heads', 'LED strobes', 'Follow spots'], equipmentCount: 36 },
      { name: 'ETC', specialties: ['Consoles', 'LED fixtures', 'Dimmers'], equipmentCount: 29 },
      { name: 'GrandMA', specialties: ['Lighting consoles', 'Control systems'], equipmentCount: 8 },
      { name: 'ADJ', specialties: ['LED pars', 'Effect lights', 'Controllers'], equipmentCount: 45 }
    ]
  },
  {
    category: 'Video & Projection',
    icon: '📽️',
    color: 'neon-cyan',
    description: 'LED walls, projectors, cameras, and video production equipment',
    brands: [
      { name: 'Blackmagic Design', specialties: ['Cameras', 'Switchers', 'Recorders'], equipmentCount: 24 },
      { name: 'Barco', specialties: ['Projectors', 'LED processing', 'Switching'], equipmentCount: 12 },
      { name: 'Epson', specialties: ['Projectors', 'Large venue', 'Installation'], equipmentCount: 18 },
      { name: 'ROE Visual', specialties: ['LED panels', 'Video walls', 'Processors'], equipmentCount: 8 },
      { name: 'Samsung', specialties: ['LED displays', 'Monitors', 'Digital signage'], equipmentCount: 15 }
    ]
  },
  {
    category: 'Stage & Structures',
    icon: '🎭',
    color: 'neon-green',
    description: 'Staging platforms, truss systems, and rigging from trusted manufacturers',
    brands: [
      { name: 'Staging Concepts', specialties: ['Stage platforms', 'Portable stages', 'Risers'], equipmentCount: 125 },
      { name: 'Global Truss', specialties: ['Aluminum truss', 'Ground support', 'Hoists'], equipmentCount: 89 },
      { name: 'Tomcat Truss', specialties: ['Box truss', 'Ladder truss', 'Corners'], equipmentCount: 67 },
      { name: 'CM Lodestar', specialties: ['Chain hoists', 'Motors', 'Controllers'], equipmentCount: 34 }
    ]
  },
  {
    category: 'DJ Equipment',
    icon: '🎧',
    color: 'neon-pink',
    description: 'Professional DJ gear for mobile entertainers and club installations',
    brands: [
      { name: 'Pioneer DJ', specialties: ['CDJs', 'DJ mixers', 'Controllers'], equipmentCount: 42 },
      { name: 'Technics', specialties: ['Turntables', 'DJ equipment'], equipmentCount: 12 },
      { name: 'Native Instruments', specialties: ['Controllers', 'Software', 'Effects'], equipmentCount: 8 },
      { name: 'Rane', specialties: ['DJ mixers', 'Controllers', 'Interfaces'], equipmentCount: 15 }
    ]
  },
  {
    category: 'Control Systems',
    icon: '🎛️',
    color: 'neon-blue',
    description: 'Lighting control, audio networking, and automation systems',
    brands: [
      { name: 'GrandMA', specialties: ['Lighting control', 'Console', 'Software'], equipmentCount: 8 },
      { name: 'Avolites', specialties: ['Lighting consoles', 'Media servers'], equipmentCount: 6 },
      { name: 'Dante', specialties: ['Audio networking', 'Distribution'], equipmentCount: 45 },
      { name: 'Crestron', specialties: ['Control systems', 'Automation', 'Integration'], equipmentCount: 12 }
    ]
  }
]

export function EquipmentByCategory() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Equipment by Category
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Browse our extensive inventory organized by equipment category and manufacturer
        </p>
      </div>

      {/* Category Cards */}
      <div className="space-y-6">
        {CATEGORY_BRANDS.map((category, index) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={cn('border-2 transition-all duration-300', `border-${category.color}/20 hover:border-${category.color}/60`)}>
              <CardContent className="p-6">
                {/* Category Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-4xl">{category.icon}</span>
                      <h3 className={cn('text-2xl font-bold', `text-${category.color}`)}>{category.category}</h3>
                    </div>
                    <p className="text-muted-foreground">{category.description}</p>
                  </div>
                  <Badge variant="outline" className={cn(`text-${category.color} border-${category.color}/30`)}>
                    {category.brands.length} Brands
                  </Badge>
                </div>

                {/* Brands Grid */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {category.brands.map((brand) => (
                    <div
                      key={brand.name}
                      className="p-4 rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-700 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-semibold text-white">{brand.name}</h4>
                        <Badge variant="secondary" className="text-xs">
                          {brand.equipmentCount} items
                        </Badge>
                      </div>

                      <ul className="space-y-1 mb-3">
                        {brand.specialties.map((specialty, idx) => (
                          <li key={idx} className="text-xs text-muted-foreground">
                            • {specialty}
                          </li>
                        ))}
                      </ul>

                      <Button variant="outline" size="sm" className="w-full">
                        View Equipment
                      </Button>
                    </div>
                  ))}
                </div>

                {/* View All Button */}
                <div className="mt-6 text-center">
                  <Button variant="outline" className={cn('group', `hover:bg-${category.color} hover:text-black`)}>
                    Browse All {category.category}
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Stats Summary */}
      <Card className="border-2 border-neon-green/20 bg-gradient-to-br from-neon-green/5 to-transparent">
        <CardContent className="p-8">
          <div className="grid gap-6 md:grid-cols-4 text-center">
            <div>
              <div className="text-4xl font-bold text-neon-green mb-2">30+</div>
              <div className="text-sm text-muted-foreground">Partner Brands</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-neon-cyan mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Equipment Items</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-neon-purple mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Quality Assured</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-neon-orange mb-2">15+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
