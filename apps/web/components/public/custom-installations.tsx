'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Home,
  Building2,
  Church,
  School,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Clock
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface Installation {
  id: string
  name: string
  category: 'permanent' | 'temporary' | 'hybrid'
  venue: string
  description: string
  image: string
  scope: string[]
  equipment: string[]
  duration: string
  investment: string
  features: string[]
  benefits: string[]
  icon: any
  color: string
}

const INSTALLATIONS: Installation[] = [
  {
    id: '1',
    name: 'House of Worship Sound System',
    category: 'permanent',
    venue: 'Churches & Places of Worship',
    description: 'Complete audio system installation with line arrays, wireless microphones, and broadcast integration',
    image: '/api/placeholder/800/600',
    scope: [
      'Professional line array speakers',
      '32-channel digital mixing console',
      '8-channel wireless microphone system',
      'Broadcast audio integration',
      'Recording capabilities',
      'Assisted listening system'
    ],
    equipment: ['L-Acoustics X8', 'Yamaha CL5', 'Shure Axient Digital', 'Dante Network'],
    duration: '2-3 weeks',
    investment: '$75,000 - $150,000',
    features: [
      'Professional system design',
      'Acoustic analysis',
      'CAD drawings',
      'Installation & programming',
      'Staff training',
      '5-year warranty'
    ],
    benefits: [
      'Crystal clear speech intelligibility',
      'Professional broadcast quality',
      'Reliable wireless systems',
      'Future-proof technology'
    ],
    icon: Church,
    color: 'neon-purple'
  },
  {
    id: '2',
    name: 'Corporate AV Integration',
    category: 'permanent',
    venue: 'Conference Rooms & Boardrooms',
    description: 'Integrated audiovisual systems for corporate meeting spaces with video conferencing and presentation tech',
    image: '/api/placeholder/800/600',
    scope: [
      'Video conferencing system',
      'Wireless presentation',
      'Distributed audio',
      'Digital signage',
      'Control systems',
      'Cable management'
    ],
    equipment: ['Zoom Rooms', 'Crestron Control', 'QSC Q-SYS', 'Samsung Displays'],
    duration: '1-2 weeks',
    investment: '$25,000 - $75,000',
    features: [
      'One-touch operation',
      'Wireless connectivity',
      'Auto camera tracking',
      'Room scheduling',
      'Remote support',
      '3-year warranty'
    ],
    benefits: [
      'Seamless video conferences',
      'Easy to use interface',
      'Professional appearance',
      'Increased productivity'
    ],
    icon: Building2,
    color: 'neon-cyan'
  },
  {
    id: '3',
    name: 'School Auditorium System',
    category: 'permanent',
    venue: 'Educational Facilities',
    description: 'Complete theatrical lighting, audio, and rigging for school performances and assemblies',
    image: '/api/placeholder/800/600',
    scope: [
      'Theatrical lighting system',
      'Audio reinforcement',
      'Stage rigging',
      'Control systems',
      'Backstage communication',
      'Safety systems'
    ],
    equipment: ['ETC ColorSource', 'QSC KW Series', 'ETC Ion Console', 'Clear-Com'],
    duration: '4-6 weeks',
    investment: '$100,000 - $250,000',
    features: [
      'Educational training included',
      'Flexible configuration',
      'Safety certified',
      'Maintenance program',
      'Summer installation',
      '5-year warranty'
    ],
    benefits: [
      'Professional quality productions',
      'Safe student operation',
      'Multi-use flexibility',
      'Educational value'
    ],
    icon: School,
    color: 'neon-green'
  },
  {
    id: '4',
    name: 'Residential Home Theater',
    category: 'permanent',
    venue: 'Private Residences',
    description: 'Custom home theater with surround sound, video projection, and smart home integration',
    image: '/api/placeholder/800/600',
    scope: [
      '4K laser projector',
      'Dolby Atmos audio',
      'Acoustic treatment',
      'Motorized screen',
      'Smart home integration',
      'Custom seating'
    ],
    equipment: ['Sony 4K Projector', 'JBL Synthesis', 'Control4', 'Screen Innovations'],
    duration: '2-4 weeks',
    investment: '$50,000 - $200,000',
    features: [
      'Custom design',
      'Acoustic optimization',
      'Hidden technology',
      'Smart control',
      'Professional calibration',
      '2-year warranty'
    ],
    benefits: [
      'Cinema-quality experience',
      'Seamless integration',
      'Impressive entertaining',
      'Increased home value'
    ],
    icon: Home,
    color: 'neon-orange'
  }
]

const CATEGORY_CONFIG = {
  permanent: { label: 'Permanent Installation', color: 'neon-green' },
  temporary: { label: 'Temporary Setup', color: 'neon-cyan' },
  hybrid: { label: 'Hybrid System', color: 'neon-purple' }
}

export function CustomInstallations() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Custom Installations
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Professional AV system design and installation for permanent venues and facilities
        </p>
      </div>

      {/* Installation Cards */}
      <div className="grid gap-8 lg:grid-cols-2">
        {INSTALLATIONS.map((installation, index) => {
          const Icon = installation.icon
          const categoryConfig = CATEGORY_CONFIG[installation.category]

          return (
            <motion.div
              key={installation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-2 border-gray-800 hover:border-gray-700 transition-all duration-300 overflow-hidden">
                {/* Image Header */}
                <div className="relative h-64 bg-gray-900">
                  <Image
                    src={installation.image}
                    alt={installation.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                  {/* Icon & Category */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <div className={cn('p-2 rounded-lg', `bg-${installation.color}/20 backdrop-blur`)}>
                      <Icon className={cn('h-6 w-6', `text-${installation.color}`)} />
                    </div>
                    <Badge variant="outline" className={cn('bg-black/50 backdrop-blur', `text-${categoryConfig.color} border-${categoryConfig.color}/30`)}>
                      {categoryConfig.label}
                    </Badge>
                  </div>

                  {/* Title */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-1">{installation.name}</h3>
                    <p className="text-sm text-gray-300">{installation.venue}</p>
                  </div>
                </div>

                <CardContent className="p-6 space-y-4">
                  <p className="text-muted-foreground">{installation.description}</p>

                  {/* Investment & Duration */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-gray-900 border border-gray-800">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="h-4 w-4 text-neon-cyan" />
                        <span className="text-xs text-muted-foreground">Timeline</span>
                      </div>
                      <div className="text-sm font-medium text-white">{installation.duration}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-gray-900 border border-gray-800">
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="h-4 w-4 text-neon-green" />
                        <span className="text-xs text-muted-foreground">Investment</span>
                      </div>
                      <div className="text-sm font-medium text-white">{installation.investment}</div>
                    </div>
                  </div>

                  {/* Scope of Work */}
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                      <span className={cn('w-2 h-2 rounded-full', `bg-${installation.color}`)} />
                      Scope of Work:
                    </h4>
                    <ul className="grid grid-cols-2 gap-2">
                      {installation.scope.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs">
                          <CheckCircle className="h-3 w-3 text-neon-green flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Features */}
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">Includes:</h4>
                    <div className="flex flex-wrap gap-2">
                      {installation.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">Key Benefits:</h4>
                    <ul className="space-y-1">
                      {installation.benefits.slice(0, 3).map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs">
                          <CheckCircle className={cn('h-3 w-3 flex-shrink-0 mt-0.5', `text-${installation.color}`)} />
                          <span className="text-muted-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <Button className={cn('w-full', `bg-${installation.color} hover:bg-${installation.color}/90 text-black`)}>
                    Request Consultation
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Process Section */}
      <Card className="border-2 border-neon-purple/20 bg-gradient-to-br from-neon-purple/5 to-transparent">
        <CardContent className="p-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Our Installation Process</h3>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              {
                step: '1',
                title: 'Consultation',
                description: 'Free on-site consultation and needs assessment',
                color: 'neon-cyan'
              },
              {
                step: '2',
                title: 'Design',
                description: 'Custom system design with CAD drawings and equipment selection',
                color: 'neon-green'
              },
              {
                step: '3',
                title: 'Installation',
                description: 'Professional installation with certified technicians',
                color: 'neon-purple'
              },
              {
                step: '4',
                title: 'Training',
                description: 'Comprehensive staff training and ongoing support',
                color: 'neon-orange'
              }
            ].map((process, idx) => (
              <div key={idx} className="text-center space-y-3">
                <div className={cn('w-12 h-12 rounded-full mx-auto flex items-center justify-center text-2xl font-bold', `bg-${process.color}/10 text-${process.color}`)}>
                  {process.step}
                </div>
                <h4 className="font-semibold text-white">{process.title}</h4>
                <p className="text-sm text-muted-foreground">{process.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* CTA */}
      <Card className="border-2 border-neon-green/30 bg-gradient-to-br from-neon-green/10 to-transparent">
        <CardContent className="p-8 text-center space-y-4">
          <h3 className="text-2xl font-bold text-white">Ready to Transform Your Space?</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Schedule a free consultation with our installation experts to discuss your project requirements,
            timeline, and budget. We'll create a custom solution tailored to your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="bg-neon-green hover:bg-neon-green/90 text-black">
              Schedule Consultation
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline">
              View Portfolio
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
