'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Mic,
  Lightbulb,
  Video,
  Music,
  Zap,
  Users,
  Clock,
  Shield,
  Wrench,
  Truck,
  HeadphonesIcon,
  MonitorPlay
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface Capability {
  id: string
  name: string
  icon: any
  color: string
  description: string
  services: string[]
  equipmentHighlights: string[]
}

const CAPABILITIES: Capability[] = [
  {
    id: 'audio',
    name: 'Professional Audio',
    icon: Mic,
    color: 'neon-purple',
    description: 'Premium sound reinforcement from intimate venues to stadium-scale productions',
    services: [
      'Line array & point source systems',
      'Digital & analog mixing consoles',
      'Wireless microphone systems',
      'In-ear monitoring & stage monitors',
      'RF coordination & management',
      'System tuning & optimization'
    ],
    equipmentHighlights: [
      'L-Acoustics K2 & X8 line arrays',
      'Yamaha & Allen & Heath consoles',
      'Shure & Sennheiser wireless systems',
      'QSC & EV powered speakers'
    ]
  },
  {
    id: 'lighting',
    name: 'Lighting Design',
    icon: Lightbulb,
    color: 'neon-orange',
    description: 'Creative lighting solutions from elegant uplighting to dynamic concert productions',
    services: [
      'Intelligent moving head fixtures',
      'LED wash & beam lights',
      'Architectural uplighting',
      'DMX programming & control',
      'Lighting design consultation',
      'Truss & rigging systems'
    ],
    equipmentHighlights: [
      'Martin MAC & Robe moving heads',
      'Chauvet & ADJ LED fixtures',
      'GrandMA & Avolites consoles',
      'Global Truss systems'
    ]
  },
  {
    id: 'video',
    name: 'Video Production',
    icon: Video,
    color: 'neon-cyan',
    description: 'Complete video solutions including LED walls, projection, and live streaming',
    services: [
      'LED video wall systems',
      'High-lumen projection',
      'Multi-camera production',
      'Live streaming & recording',
      'Video switching & playback',
      'Confidence monitoring'
    ],
    equipmentHighlights: [
      'LED video walls (3.9mm-5.95mm)',
      'Epson & Barco projectors',
      'Blackmagic video switchers',
      'Professional broadcast cameras'
    ]
  },
  {
    id: 'staging',
    name: 'Stage & Structures',
    icon: MonitorPlay,
    color: 'neon-green',
    description: 'Modular staging platforms, trussing, and structural support for any event size',
    services: [
      'Modular stage platforms',
      'Portable staging systems',
      'Aluminum truss structures',
      'Rigging & hoisting',
      'Stage skirting & stairs',
      'Custom configurations'
    ],
    equipmentHighlights: [
      'Staging Concepts platforms',
      'Global & Tomcat truss',
      'CM Lodestar chain hoists',
      'Safety-certified rigging'
    ]
  },
  {
    id: 'technical',
    name: 'Technical Services',
    icon: Wrench,
    color: 'neon-blue',
    description: 'Expert technical staff for operation, engineering, and on-site support',
    services: [
      'Audio engineers & mixers',
      'Lighting designers & operators',
      'Video directors & technicians',
      'Stage managers',
      'Rigging specialists',
      'Technical directors'
    ],
    equipmentHighlights: [
      'Certified professionals',
      'Years of experience',
      'Industry expertise',
      '24/7 technical support'
    ]
  },
  {
    id: 'logistics',
    name: 'Logistics & Support',
    icon: Truck,
    color: 'neon-pink',
    description: 'Complete delivery, setup, and teardown services with backup equipment',
    services: [
      'Equipment delivery & pickup',
      'Professional setup & testing',
      'Load-in & load-out crew',
      'Backup equipment included',
      'Same-day service available',
      'Insurance coverage'
    ],
    equipmentHighlights: [
      'Fleet of delivery vehicles',
      'Experienced crew',
      'Timely service',
      'Full equipment backup'
    ]
  },
]

const STATS = [
  { label: 'Equipment Items', value: '500+', icon: Music, color: 'neon-green' },
  { label: 'Technical Staff', value: '25+', icon: Users, color: 'neon-cyan' },
  { label: 'Response Time', value: '<2 hrs', icon: Clock, color: 'neon-purple' },
  { label: 'Years Experience', value: '15+', icon: Shield, color: 'neon-orange' },
]

export function ProductionCapabilities() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Production Capabilities
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Comprehensive audio, lighting, video, and staging solutions backed by experienced professionals and top-tier equipment
        </p>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={cn('border-2 text-center', `border-${stat.color}/20 bg-${stat.color}/5`)}>
                <CardContent className="p-6">
                  <Icon className={cn('h-8 w-8 mx-auto mb-3', `text-${stat.color}`)} />
                  <div className={cn('text-3xl font-bold mb-1', `text-${stat.color}`)}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Capabilities Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CAPABILITIES.map((capability, index) => {
          const Icon = capability.icon

          return (
            <motion.div
              key={capability.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-2 border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className={cn('p-3 rounded-lg', `bg-${capability.color}/10`)}>
                      <Icon className={cn('h-6 w-6', `text-${capability.color}`)} />
                    </div>
                    <Badge variant="outline" className={cn(`text-${capability.color} border-${capability.color}/30`)}>
                      {capability.services.length} services
                    </Badge>
                  </div>

                  <CardTitle className="text-xl mb-2">{capability.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{capability.description}</p>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Services */}
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">Services:</h4>
                    <ul className="space-y-1">
                      {capability.services.map((service, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs">
                          <Zap className={cn('h-3 w-3 flex-shrink-0 mt-0.5', `text-${capability.color}`)} />
                          <span className="text-muted-foreground">{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Equipment Highlights */}
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground mb-2">Equipment Highlights:</h4>
                    <div className="flex flex-wrap gap-1">
                      {capability.equipmentHighlights.map((equipment, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {equipment}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Why Choose Us Section */}
      <Card className="border-2 border-neon-green/20 bg-gradient-to-br from-neon-green/5 to-transparent">
        <CardContent className="p-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Why Choose EG Sound & Lighting?</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Shield,
                title: 'Fully Insured',
                description: 'Comprehensive coverage on all equipment and operations',
                color: 'neon-green'
              },
              {
                icon: Users,
                title: 'Expert Team',
                description: 'Certified professionals with years of industry experience',
                color: 'neon-cyan'
              },
              {
                icon: HeadphonesIcon,
                title: '24/7 Support',
                description: 'Technical support available anytime, day or night',
                color: 'neon-purple'
              },
              {
                icon: Zap,
                title: 'Latest Equipment',
                description: 'State-of-the-art gear regularly updated and maintained',
                color: 'neon-orange'
              },
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="text-center space-y-3">
                  <div className={cn('p-3 rounded-lg w-fit mx-auto', `bg-${feature.color}/10`)}>
                    <Icon className={cn('h-6 w-6', `text-${feature.color}`)} />
                  </div>
                  <h4 className="font-semibold text-white">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
