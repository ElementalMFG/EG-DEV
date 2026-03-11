'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Music,
  Briefcase,
  Heart,
  Mic2,
  GraduationCap,
  Users,
  Star,
  CheckCircle,
  ArrowRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface EventType {
  id: string
  name: string
  icon: any
  color: string
  description: string
  typicalSize: string
  startingPrice: string
  features: string[]
  popularEquipment: string[]
  projectCount: number
  avgRating: number
  caseStudyUrl?: string
}

const EVENT_TYPES: EventType[] = [
  {
    id: 'weddings',
    name: 'Weddings & Receptions',
    icon: Heart,
    color: 'neon-pink',
    description: 'Create unforgettable wedding experiences with premium audio, elegant lighting, and professional DJ services',
    typicalSize: '50-300 guests',
    startingPrice: '$850',
    features: [
      'Ceremony & reception audio',
      'Wireless microphones for vows & speeches',
      'LED uplighting & ambient lighting',
      'Professional DJ equipment',
      'Backup equipment included',
      'Experienced technician on-site'
    ],
    popularEquipment: ['QSC K12.2 Speakers', 'LED Uplighting', 'Pioneer CDJ Setup', 'Wireless Mics'],
    projectCount: 127,
    avgRating: 4.9,
    caseStudyUrl: '/projects/wedding-driskill-hotel'
  },
  {
    id: 'corporate',
    name: 'Corporate Events',
    icon: Briefcase,
    color: 'neon-cyan',
    description: 'Professional AV solutions for conferences, presentations, trade shows, and corporate gatherings',
    typicalSize: '50-2500 attendees',
    startingPrice: '$1,200',
    features: [
      'Professional PA systems',
      'Projectors & LED screens',
      'Confidence monitors',
      'Lapel & presentation microphones',
      'Live streaming capabilities',
      'Technical operator included'
    ],
    popularEquipment: ['Yamaha QL5 Mixer', 'QSC KW Series', 'Projectors', 'Video Switchers'],
    projectCount: 234,
    avgRating: 4.8,
    caseStudyUrl: '/projects/corporate-conference'
  },
  {
    id: 'concerts',
    name: 'Concerts & Festivals',
    icon: Music,
    color: 'neon-purple',
    description: 'Large-scale audio, lighting, and video production for concerts, festivals, and live performances',
    typicalSize: '500-15000+ attendees',
    startingPrice: '$5,000',
    features: [
      'Line array speaker systems',
      'Professional stage lighting',
      'LED video walls',
      'Multi-stage capabilities',
      'Broadcast-quality audio',
      'Full production crew'
    ],
    popularEquipment: ['L-Acoustics K2', 'Martin MAC Quantum', 'LED Video Walls', 'Digital Consoles'],
    projectCount: 89,
    avgRating: 5.0,
    caseStudyUrl: '/projects/austin-music-festival'
  },
  {
    id: 'galas',
    name: 'Galas & Fundraisers',
    icon: Star,
    color: 'neon-green',
    description: 'Elegant audio-visual production for charity events, auctions, and upscale gatherings',
    typicalSize: '100-1000 guests',
    startingPrice: '$1,800',
    features: [
      'Premium audio quality',
      'Intelligent lighting design',
      'Video presentation systems',
      'Auction display integration',
      'Live performance support',
      'White-glove service'
    ],
    popularEquipment: ['Premium PA System', 'Intelligent Lighting', 'Video Production', 'Auction Software'],
    projectCount: 156,
    avgRating: 4.8,
    caseStudyUrl: '/projects/charity-gala'
  },
  {
    id: 'ceremonies',
    name: 'Ceremonies & Graduations',
    icon: GraduationCap,
    color: 'neon-blue',
    description: 'Reliable AV solutions for graduations, award ceremonies, and formal institutional events',
    typicalSize: '200-10000 attendees',
    startingPrice: '$2,500',
    features: [
      'Large-scale PA systems',
      'LED screens for remote viewing',
      'Multiple microphone systems',
      'Live streaming capabilities',
      'Recording services available',
      'Experienced crew'
    ],
    popularEquipment: ['Line Array System', 'LED Screens', 'Broadcast Equipment', 'Wireless Mic Systems'],
    projectCount: 67,
    avgRating: 4.9,
  },
  {
    id: 'private',
    name: 'Private Parties & Events',
    icon: Users,
    color: 'neon-orange',
    description: 'Flexible audio and lighting packages for birthdays, anniversaries, and private celebrations',
    typicalSize: '20-200 guests',
    startingPrice: '$400',
    features: [
      'DJ-quality audio systems',
      'Party lighting effects',
      'Bluetooth connectivity',
      'Easy setup & operation',
      'Affordable pricing',
      'Setup assistance available'
    ],
    popularEquipment: ['Powered Speakers', 'LED Par Lights', 'DJ Controller', 'Wireless Mics'],
    projectCount: 312,
    avgRating: 4.7,
  },
]

export function EventTypes() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Event Types We Serve
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Specialized production packages designed for every type of event, from intimate gatherings to large-scale festivals
        </p>
      </div>

      {/* Event Type Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {EVENT_TYPES.map((eventType, index) => {
          const Icon = eventType.icon

          return (
            <motion.div
              key={eventType.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={cn(
                'group border-2 transition-all duration-300 hover:scale-105 h-full',
                `border-${eventType.color}/20 hover:border-${eventType.color}/60`
              )}>
                <CardHeader>
                  <div className={cn('p-4 rounded-lg w-fit mb-4', `bg-${eventType.color}/10`)}>
                    <Icon className={cn('h-8 w-8', `text-${eventType.color}`)} />
                  </div>

                  <div className="flex items-start justify-between gap-2 mb-2">
                    <CardTitle className="text-xl">{eventType.name}</CardTitle>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-neon-orange text-neon-orange" />
                      <span className="text-sm font-medium">{eventType.avgRating}</span>
                    </div>
                  </div>

                  <CardDescription>{eventType.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center p-3 rounded-lg bg-gray-900 border border-gray-800">
                      <div className="text-xs text-muted-foreground mb-1">Typical Size</div>
                      <div className="text-sm font-semibold text-white">{eventType.typicalSize}</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-gray-900 border border-gray-800">
                      <div className="text-xs text-muted-foreground mb-1">Starting At</div>
                      <div className={cn('text-sm font-semibold', `text-${eventType.color}`)}>
                        {eventType.startingPrice}
                      </div>
                    </div>
                  </div>

                  {/* Projects Count */}
                  <Badge variant="outline" className="w-full justify-center">
                    {eventType.projectCount} successful events completed
                  </Badge>

                  {/* Features */}
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">What's Included:</h4>
                    <ul className="space-y-1.5">
                      {eventType.features.slice(0, 4).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs">
                          <CheckCircle className="h-3 w-3 text-neon-green flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                      {eventType.features.length > 4 && (
                        <li className="text-xs text-muted-foreground ml-5">
                          +{eventType.features.length - 4} more features
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Popular Equipment */}
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground mb-2">Popular Equipment:</h4>
                    <div className="flex flex-wrap gap-1">
                      {eventType.popularEquipment.slice(0, 3).map((equipment, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {equipment}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-2 flex gap-2">
                    <Button
                      className={cn('flex-1', `bg-${eventType.color} hover:bg-${eventType.color}/90 text-black`)}
                    >
                      Get Quote
                    </Button>
                    {eventType.caseStudyUrl && (
                      <Button variant="outline" size="icon">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Custom Events CTA */}
      <Card className="border-2 border-neon-purple/20 bg-gradient-to-br from-neon-purple/5 to-transparent">
        <CardContent className="p-8 text-center space-y-4">
          <Mic2 className="h-12 w-12 text-neon-purple mx-auto" />
          <h3 className="text-2xl font-bold text-white">Don't See Your Event Type?</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We handle all types of events and can create custom production packages tailored to your specific needs.
            From small intimate gatherings to large-scale productions, we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="bg-neon-purple hover:bg-neon-purple/90 text-black">
              Discuss Your Event
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline">
              View All Projects
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
