'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Star, ExternalLink, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface Brand {
  id: string
  name: string
  category: 'audio' | 'lighting' | 'video' | 'stage' | 'control'
  logo: string
  tagline: string
  description: string
  tier: 'premier' | 'authorized' | 'certified'
  productLines: string[]
  features: string[]
  website: string
  featured: boolean
  established: string
  origin: string
}

const BRANDS: Brand[] = [
  {
    id: '1',
    name: 'L-Acoustics',
    category: 'audio',
    logo: '/api/placeholder/200/100',
    tagline: 'The reference in professional sound',
    description: 'World-leading manufacturer of professional audio systems for touring, fixed installation, and rental markets',
    tier: 'premier',
    productLines: ['K Series', 'X Series', 'KIVA II', 'Syva', 'LA Network Manager'],
    features: [
      'Line array systems',
      'Point source speakers',
      'Subwoofers',
      'Amplified controllers',
      'System design tools'
    ],
    website: 'l-acoustics.com',
    featured: true,
    established: '1984',
    origin: 'France'
  },
  {
    id: '2',
    name: 'Yamaha',
    category: 'audio',
    logo: '/api/placeholder/200/100',
    tagline: 'Excellence in audio innovation',
    description: 'Renowned for digital mixing consoles, networked audio, and professional sound reinforcement equipment',
    tier: 'premier',
    productLines: ['QL Series', 'CL Series', 'Rivage PM', 'TF Series', 'MG Series'],
    features: [
      'Digital mixing consoles',
      'Analog consoles',
      'Powered speakers',
      'Network audio',
      'Processing equipment'
    ],
    website: 'yamaha.com',
    featured: true,
    established: '1887',
    origin: 'Japan'
  },
  {
    id: '3',
    name: 'Shure',
    category: 'audio',
    logo: '/api/placeholder/200/100',
    tagline: 'Sound that inspires',
    description: 'Industry leader in wireless microphone systems, wired microphones, and audio electronics',
    tier: 'premier',
    productLines: ['Axient Digital', 'ULX-D', 'QLX-D', 'SM Series', 'KSM Series'],
    features: [
      'Wireless microphone systems',
      'Wired microphones',
      'In-ear monitors',
      'RF coordination',
      'Audio networking'
    ],
    website: 'shure.com',
    featured: true,
    established: '1925',
    origin: 'USA'
  },
  {
    id: '4',
    name: 'Martin by Harman',
    category: 'lighting',
    logo: '/api/placeholder/200/100',
    tagline: 'Lighting innovation since 1987',
    description: 'Premier manufacturer of intelligent lighting fixtures and control systems for entertainment industry',
    tier: 'premier',
    productLines: ['MAC Quantum', 'MAC Aura', 'MAC Viper', 'P3', 'M-PC'],
    features: [
      'Moving head fixtures',
      'LED wash lights',
      'Effect lights',
      'Control software',
      'Atmospheric effects'
    ],
    website: 'martin.com',
    featured: true,
    established: '1987',
    origin: 'Denmark'
  },
  {
    id: '5',
    name: 'Chauvet Professional',
    category: 'lighting',
    logo: '/api/placeholder/200/100',
    tagline: 'Professional lighting solutions',
    description: 'Comprehensive range of LED lighting fixtures, moving heads, and atmospheric effects',
    tier: 'authorized',
    productLines: ['Rogue Series', 'Maverick Series', 'Colorado Series', 'Ovation Series'],
    features: [
      'LED moving heads',
      'LED wash fixtures',
      'LED Fresnels',
      'Atmospherics',
      'Video panels'
    ],
    website: 'chauvetprofessional.com',
    featured: false,
    established: '1989',
    origin: 'USA'
  },
  {
    id: '6',
    name: 'QSC',
    category: 'audio',
    logo: '/api/placeholder/200/100',
    tagline: 'Powerfully simple, simply powerful',
    description: 'Leading manufacturer of power amplifiers, powered loudspeakers, and digital processing',
    tier: 'premier',
    productLines: ['K Series', 'KW Series', 'E Series', 'Q-SYS', 'TouchMix'],
    features: [
      'Powered loudspeakers',
      'Power amplifiers',
      'Networked audio',
      'Digital mixing',
      'Processing systems'
    ],
    website: 'qsc.com',
    featured: true,
    established: '1968',
    origin: 'USA'
  },
  {
    id: '7',
    name: 'Robe Lighting',
    category: 'lighting',
    logo: '/api/placeholder/200/100',
    tagline: 'Czech precision lighting',
    description: 'European manufacturer of moving lights and LED fixtures for entertainment and architectural lighting',
    tier: 'authorized',
    productLines: ['ESPRITE', 'MegaPointe', 'Spiider', 'T Series', 'ColorStrobes'],
    features: [
      'Moving head fixtures',
      'LED wash lights',
      'LED strobes',
      'Follow spots',
      'Architectural fixtures'
    ],
    website: 'robe.cz',
    featured: false,
    established: '1994',
    origin: 'Czech Republic'
  },
  {
    id: '8',
    name: 'ETC (Electronic Theatre Controls)',
    category: 'lighting',
    logo: '/api/placeholder/200/100',
    tagline: 'Solutions for entertainment and architectural lighting',
    description: 'Leading manufacturer of lighting control consoles, dimmers, and theatrical fixtures',
    tier: 'premier',
    productLines: ['Eos Family', 'ColorSource', 'Ion', 'Element', 'Sensor Dimmers'],
    features: [
      'Lighting consoles',
      'LED fixtures',
      'Dimming systems',
      'Architectural controls',
      'Rigging systems'
    ],
    website: 'etcconnect.com',
    featured: true,
    established: '1975',
    origin: 'USA'
  },
  {
    id: '9',
    name: 'Pioneer DJ',
    category: 'audio',
    logo: '/api/placeholder/200/100',
    tagline: 'Industry standard DJ equipment',
    description: 'World leader in professional DJ equipment including media players, mixers, and controllers',
    tier: 'authorized',
    productLines: ['CDJ Series', 'DJM Series', 'XDJ Series', 'DDJ Series', 'TORAIZ'],
    features: [
      'DJ media players',
      'DJ mixers',
      'DJ controllers',
      'Production equipment',
      'Software integration'
    ],
    website: 'pioneerdj.com',
    featured: false,
    established: '1994',
    origin: 'Japan'
  }
]

const TIER_CONFIG = {
  premier: { label: 'Premier Partner', color: 'neon-green', icon: '★★★' },
  authorized: { label: 'Authorized Dealer', color: 'neon-cyan', icon: '★★' },
  certified: { label: 'Certified Partner', color: 'neon-purple', icon: '★' }
}

const CATEGORY_CONFIG = {
  audio: { label: 'Audio', color: 'neon-purple', icon: '🎵' },
  lighting: { label: 'Lighting', color: 'neon-orange', icon: '💡' },
  video: { label: 'Video', color: 'neon-cyan', icon: '📽️' },
  stage: { label: 'Stage', color: 'neon-green', icon: '🎭' },
  control: { label: 'Control', color: 'neon-blue', icon: '🎛️' }
}

export function BrandPartners() {
  const featuredBrands = BRANDS.filter(b => b.featured)
  const otherBrands = BRANDS.filter(b => !b.featured)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Partner Brands
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          We exclusively carry industry-leading brands known for quality, reliability, and innovation
        </p>
      </div>

      {/* Featured Brands */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Star className="h-6 w-6 text-neon-orange fill-neon-orange" />
          Premier Partners
        </h3>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredBrands.map((brand, index) => {
            const tierConfig = TIER_CONFIG[brand.tier]
            const categoryConfig = CATEGORY_CONFIG[brand.category]

            return (
              <motion.div
                key={brand.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-2 border-neon-green/30 bg-neon-green/5 hover:border-neon-green/60 transition-all duration-300 h-full group">
                  <CardContent className="p-6 space-y-4">
                    {/* Logo */}
                    <div className="relative h-24 bg-white rounded-lg flex items-center justify-center">
                      <Image
                        src={brand.logo}
                        alt={brand.name}
                        width={160}
                        height={80}
                        className="object-contain"
                      />
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2">
                      <Badge className={cn(`bg-${tierConfig.color}/20 text-${tierConfig.color} border-${tierConfig.color}/30`)}>
                        {tierConfig.icon} {tierConfig.label}
                      </Badge>
                      <Badge variant="outline" className={cn(`text-${categoryConfig.color} border-${categoryConfig.color}/30`)}>
                        {categoryConfig.icon} {categoryConfig.label}
                      </Badge>
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{brand.name}</h3>
                      <p className="text-sm text-neon-green italic mb-2">{brand.tagline}</p>
                      <p className="text-sm text-muted-foreground line-clamp-2">{brand.description}</p>
                    </div>

                    {/* Info */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded bg-gray-900 border border-gray-800">
                        <div className="text-muted-foreground mb-1">Since</div>
                        <div className="text-white font-medium">{brand.established}</div>
                      </div>
                      <div className="p-2 rounded bg-gray-900 border border-gray-800">
                        <div className="text-muted-foreground mb-1">Origin</div>
                        <div className="text-white font-medium">{brand.origin}</div>
                      </div>
                    </div>

                    {/* Product Lines */}
                    <div>
                      <h4 className="text-xs font-semibold text-white mb-2">Popular Product Lines:</h4>
                      <div className="flex flex-wrap gap-1">
                        {brand.productLines.slice(0, 3).map((line, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {line}
                          </Badge>
                        ))}
                        {brand.productLines.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{brand.productLines.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="text-xs font-semibold text-white mb-2">Equipment Categories:</h4>
                      <ul className="space-y-1">
                        {brand.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs">
                            <CheckCircle className="h-3 w-3 text-neon-green flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA */}
                    <Button variant="outline" className="w-full group-hover:bg-neon-green group-hover:text-black transition-colors">
                      View Equipment
                      <ExternalLink className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Other Brands */}
      {otherBrands.length > 0 && (
        <div>
          <h3 className="text-2xl font-bold text-white mb-6">Authorized Partners</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherBrands.map((brand, index) => {
              const tierConfig = TIER_CONFIG[brand.tier]
              const categoryConfig = CATEGORY_CONFIG[brand.category]

              return (
                <motion.div
                  key={brand.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (featuredBrands.length + index) * 0.1 }}
                >
                  <Card className="border-2 border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                    <CardContent className="p-4 space-y-3">
                      {/* Logo */}
                      <div className="relative h-20 bg-white rounded-lg flex items-center justify-center">
                        <Image
                          src={brand.logo}
                          alt={brand.name}
                          width={140}
                          height={70}
                          className="object-contain"
                        />
                      </div>

                      {/* Badges */}
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className={cn('text-xs', `text-${tierConfig.color} border-${tierConfig.color}/30`)}>
                          {tierConfig.label}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {categoryConfig.icon} {categoryConfig.label}
                        </Badge>
                      </div>

                      {/* Content */}
                      <div>
                        <h4 className="text-lg font-bold text-white mb-1">{brand.name}</h4>
                        <p className="text-xs text-muted-foreground line-clamp-2">{brand.description}</p>
                      </div>

                      {/* Product Lines */}
                      <div className="flex flex-wrap gap-1">
                        {brand.productLines.slice(0, 2).map((line, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {line}
                          </Badge>
                        ))}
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

      {/* Partnership Benefits */}
      <Card className="border-2 border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/5 to-transparent">
        <CardContent className="p-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Why We Partner with the Best</h3>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { title: 'Quality Assurance', description: 'Industry-leading reliability and performance', color: 'neon-green' },
              { title: 'Latest Technology', description: 'Access to newest products and innovations', color: 'neon-cyan' },
              { title: 'Expert Support', description: 'Direct manufacturer technical support', color: 'neon-purple' },
              { title: 'Warranty Coverage', description: 'Full manufacturer warranties included', color: 'neon-orange' }
            ].map((benefit, idx) => (
              <div key={idx} className="text-center space-y-2">
                <CheckCircle className={cn('h-8 w-8 mx-auto', `text-${benefit.color}`)} />
                <h4 className="font-semibold text-white">{benefit.title}</h4>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
