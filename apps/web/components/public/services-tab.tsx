'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Sparkles,
  Wrench,
  Truck,
  Users,
  Calendar,
  CheckCircle,
  ArrowRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Service {
  id: string
  name: string
  category: 'installation' | 'technical' | 'production' | 'consultation'
  description: string
  features: string[]
  pricing: string
  popular: boolean
  icon: any
  color: string
}

const SERVICES: Service[] = [
  {
    id: '1',
    name: 'Custom Audio/Visual Installation',
    category: 'installation',
    description: 'Professional installation services for permanent audio, lighting, and video systems',
    features: [
      'Site assessment and design',
      'Professional installation and calibration',
      'System integration and testing',
      'Staff training and documentation',
      '1-year warranty and support',
    ],
    pricing: 'From $2,500',
    popular: true,
    icon: Wrench,
    color: 'neon-green',
  },
  {
    id: '2',
    name: 'Event Production Services',
    category: 'production',
    description: 'Complete event production including equipment, setup, operation, and technical support',
    features: [
      'Professional equipment package',
      'Delivery, setup, and teardown',
      'On-site technical support',
      'Professional audio/lighting engineer',
      'Backup equipment included',
    ],
    pricing: 'From $1,500/event',
    popular: true,
    icon: Sparkles,
    color: 'neon-purple',
  },
  {
    id: '3',
    name: 'Technical Staffing',
    category: 'technical',
    description: 'Experienced audio, lighting, and video technicians for your events',
    features: [
      'Certified technicians and engineers',
      'System operation and mixing',
      'Troubleshooting and support',
      'Flexible hourly or day rates',
      'Industry-standard expertise',
    ],
    pricing: '$75-150/hour',
    popular: false,
    icon: Users,
    color: 'neon-cyan',
  },
  {
    id: '4',
    name: 'Equipment Delivery & Setup',
    category: 'technical',
    description: 'Professional delivery, setup, and pickup services for rental equipment',
    features: [
      'Scheduled delivery and pickup',
      'Professional setup and testing',
      'Equipment walkthrough',
      'Same-day service available',
      'Insurance coverage included',
    ],
    pricing: 'From $150',
    popular: false,
    icon: Truck,
    color: 'neon-orange',
  },
  {
    id: '5',
    name: 'System Design Consultation',
    category: 'consultation',
    description: 'Expert consultation for audio/visual system design and equipment selection',
    features: [
      '1-on-1 consultation with expert',
      'Custom system design',
      'Equipment recommendations',
      'Budget optimization',
      'Detailed proposal and quote',
    ],
    pricing: '$200/session',
    popular: false,
    icon: Calendar,
    color: 'neon-blue',
  },
  {
    id: '6',
    name: 'Training & Workshops',
    category: 'consultation',
    description: 'Professional training on audio, lighting, and video equipment operation',
    features: [
      'Hands-on equipment training',
      'Best practices and techniques',
      'Troubleshooting skills',
      'Custom curriculum available',
      'Certificate of completion',
    ],
    pricing: '$500/day',
    popular: false,
    icon: CheckCircle,
    color: 'neon-green',
  },
]

const CATEGORY_CONFIG = {
  installation: { label: 'Installation', color: 'neon-green' },
  technical: { label: 'Technical Support', color: 'neon-cyan' },
  production: { label: 'Event Production', color: 'neon-purple' },
  consultation: { label: 'Consultation', color: 'neon-orange' },
}

export function ServicesTab() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Professional Services
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Expert services to complement your equipment rentals and installations
        </p>
      </div>

      {/* Popular Services */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-neon-purple" />
          <h3 className="text-xl font-semibold text-white">Most Popular</h3>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.filter(s => s.popular).map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.id}
                className="border-2 border-neon-purple/30 bg-neon-purple/5 hover:border-neon-purple/60 transition-all duration-300 hover:scale-105"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className={cn('p-3 rounded-lg', `bg-${service.color}/10`)}>
                      <Icon className={cn('h-6 w-6', `text-${service.color}`)} />
                    </div>
                    <Badge className="bg-neon-purple text-black">Popular</Badge>
                  </div>
                  <CardTitle className="text-xl">{service.name}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-neon-green flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                    <div>
                      <div className="text-xs text-muted-foreground">Starting at</div>
                      <div className="text-2xl font-bold text-neon-green">{service.pricing}</div>
                    </div>
                    <Button className="bg-neon-green hover:bg-neon-green/90 text-black">
                      Get Quote
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* All Services by Category */}
      {Object.entries(CATEGORY_CONFIG).map(([categoryKey, categoryConfig]) => {
        const categoryServices = SERVICES.filter(s => s.category === categoryKey && !s.popular)

        if (categoryServices.length === 0) return null

        return (
          <div key={categoryKey}>
            <div className="flex items-center gap-2 mb-4">
              <div className={cn('w-3 h-3 rounded-full', `bg-${categoryConfig.color}`)} />
              <h3 className="text-xl font-semibold text-white">{categoryConfig.label}</h3>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {categoryServices.map((service) => {
                const Icon = service.icon
                return (
                  <Card
                    key={service.id}
                    className="border-2 border-gray-800 hover:border-gray-700 transition-all duration-300 hover:scale-105"
                  >
                    <CardHeader>
                      <div className={cn('p-3 rounded-lg mb-3 w-fit', `bg-${service.color}/10`)}>
                        <Icon className={cn('h-6 w-6', `text-${service.color}`)} />
                      </div>
                      <CardTitle className="text-lg">{service.name}</CardTitle>
                      <CardDescription className="text-sm">{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <ul className="space-y-2">
                        {service.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs">
                            <CheckCircle className="h-3 w-3 text-neon-green flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                        {service.features.length > 3 && (
                          <li className="text-xs text-muted-foreground ml-5">
                            +{service.features.length - 3} more features
                          </li>
                        )}
                      </ul>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                        <div className="text-lg font-bold text-neon-green">{service.pricing}</div>
                        <Button size="sm" variant="outline">
                          Learn More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )
      })}

      {/* CTA */}
      <Card className="border-2 border-neon-green/20 bg-gradient-to-br from-neon-green/5 to-transparent">
        <CardContent className="p-8 text-center space-y-4">
          <h3 className="text-2xl font-bold text-white">Need a Custom Service Package?</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We offer tailored service packages combining equipment rentals, installation, and technical support for your specific needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="bg-neon-green hover:bg-neon-green/90 text-black">
              Contact Our Team
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline">
              Schedule Consultation
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
