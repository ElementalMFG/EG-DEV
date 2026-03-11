'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Music,
  Lightbulb,
  Mic,
  Video,
  Check,
  ArrowRight,
  Star,
  TrendingUp
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Package {
  id: string
  name: string
  category: 'wedding' | 'corporate' | 'dj' | 'festival' | 'custom'
  description: string
  equipment: string[]
  services: string[]
  pricePerDay: number
  originalPrice?: number
  savings?: number
  popular: boolean
  bestValue: boolean
  icon: any
  color: string
  attendees: string
}

const PACKAGES: Package[] = [
  {
    id: '1',
    name: 'Wedding Essentials',
    category: 'wedding',
    description: 'Complete audio and lighting package for weddings up to 200 guests',
    equipment: [
      '2x QSC K12.2 powered speakers',
      '1x QSC KW181 powered subwoofer',
      'Wireless microphone system (2 mics)',
      '4x LED uplighting fixtures',
      'All necessary cables and stands',
    ],
    services: [
      'Delivery and setup',
      'On-site technical support (4 hours)',
      'Same-day teardown and pickup',
    ],
    pricePerDay: 850,
    originalPrice: 1200,
    savings: 350,
    popular: true,
    bestValue: false,
    icon: Music,
    color: 'neon-purple',
    attendees: 'Up to 200 guests',
  },
  {
    id: '2',
    name: 'Corporate Event Pro',
    category: 'corporate',
    description: 'Professional AV package for presentations, conferences, and corporate events',
    equipment: [
      'Professional PA system (2 speakers + sub)',
      'Wireless presentation microphone',
      'Lapel microphone system',
      'Projector (5000 lumens) + screen',
      'Confidence monitor',
      'Professional audio mixer',
    ],
    services: [
      'Delivery, setup, and testing',
      'Technical operator (full event)',
      'Backup equipment included',
    ],
    pricePerDay: 1200,
    originalPrice: 1650,
    savings: 450,
    popular: true,
    bestValue: true,
    icon: Mic,
    color: 'neon-green',
    attendees: '50-300 attendees',
  },
  {
    id: '3',
    name: 'DJ Performance Package',
    category: 'dj',
    description: 'Complete DJ setup with pro audio and lighting for clubs and events',
    equipment: [
      '2x Pioneer CDJ-3000',
      'DJM-900NXS2 mixer',
      'Professional monitor speakers',
      '2x L-Acoustics X8 main speakers',
      '2x KW181 subwoofers',
      '4x moving head lights',
      '8x LED par lights',
      'DMX lighting controller',
    ],
    services: [
      'Professional delivery and setup',
      'System tuning and calibration',
      'Technical support on call',
    ],
    pricePerDay: 1500,
    originalPrice: 2100,
    savings: 600,
    popular: false,
    bestValue: true,
    icon: Music,
    color: 'neon-cyan',
    attendees: '200-500 guests',
  },
  {
    id: '4',
    name: 'Festival Sound System',
    category: 'festival',
    description: 'Large-scale audio system for outdoor festivals and concerts',
    equipment: [
      'L-Acoustics K2 line array (12 boxes)',
      'L-Acoustics KS28 subwoofers (8 boxes)',
      'Digital mixing console (48 channels)',
      'Complete stage monitoring system',
      'Wireless microphone package (8 channels)',
      'Professional rigging and truss',
    ],
    services: [
      'Professional crew for setup/teardown',
      'System engineer (full event)',
      'On-site technical support',
      'Backup equipment and parts',
    ],
    pricePerDay: 8500,
    originalPrice: 12000,
    savings: 3500,
    popular: false,
    bestValue: false,
    icon: TrendingUp,
    color: 'neon-orange',
    attendees: '1000+ attendees',
  },
  {
    id: '5',
    name: 'Small Venue Starter',
    category: 'custom',
    description: 'Budget-friendly package for small indoor events and gatherings',
    equipment: [
      '2x powered speakers (1000W each)',
      'Basic audio mixer (8 channels)',
      'Wireless microphone',
      '4x LED par lights',
      'All cables and stands',
    ],
    services: [
      'Delivery and pickup',
      'Setup instructions provided',
    ],
    pricePerDay: 400,
    originalPrice: 550,
    savings: 150,
    popular: false,
    bestValue: false,
    icon: Lightbulb,
    color: 'neon-blue',
    attendees: 'Up to 100 guests',
  },
  {
    id: '6',
    name: 'Live Stream Production',
    category: 'corporate',
    description: 'Complete video production and streaming package for hybrid events',
    equipment: [
      '3x professional cameras with tripods',
      'Video switcher and streaming encoder',
      'Professional audio interface',
      'Wireless lavalier microphones (4x)',
      'LED lighting kit',
      'Teleprompter system',
    ],
    services: [
      'Professional setup and calibration',
      'Video director/technical operator',
      'Stream management and monitoring',
    ],
    pricePerDay: 2200,
    originalPrice: 3000,
    savings: 800,
    popular: true,
    bestValue: false,
    icon: Video,
    color: 'neon-purple',
    attendees: 'Unlimited online',
  },
]

export function PackagesTab() {
  const popularPackages = PACKAGES.filter(p => p.popular)
  const otherPackages = PACKAGES.filter(p => !p.popular)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Equipment Packages
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Pre-configured equipment packages designed for specific event types. Save up to 40% compared to individual rentals.
        </p>
      </div>

      {/* Popular Packages */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Star className="h-5 w-5 text-neon-orange fill-neon-orange" />
          <h3 className="text-xl font-semibold text-white">Most Popular Packages</h3>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {popularPackages.map((pkg) => {
            const Icon = pkg.icon
            const savingsPercent = pkg.originalPrice ? Math.round((pkg.savings! / pkg.originalPrice) * 100) : 0

            return (
              <Card
                key={pkg.id}
                className={cn(
                  'border-2 transition-all duration-300 hover:scale-105 relative overflow-hidden',
                  pkg.bestValue
                    ? 'border-neon-green bg-neon-green/5'
                    : 'border-neon-purple/30 bg-neon-purple/5'
                )}
              >
                {/* Best Value Badge */}
                {pkg.bestValue && (
                  <div className="absolute top-0 right-0">
                    <Badge className="rounded-none rounded-bl-lg bg-neon-green text-black px-4 py-1">
                      <Star className="h-3 w-3 mr-1 fill-current" />
                      Best Value
                    </Badge>
                  </div>
                )}

                <CardHeader className="space-y-4">
                  <div className={cn('p-3 rounded-lg w-fit', `bg-${pkg.color}/10`)}>
                    <Icon className={cn('h-8 w-8', `text-${pkg.color}`)} />
                  </div>
                  <div>
                    <CardTitle className="text-2xl mb-2">{pkg.name}</CardTitle>
                    <CardDescription>{pkg.description}</CardDescription>
                  </div>
                  <Badge variant="outline" className="w-fit">
                    {pkg.attendees}
                  </Badge>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Pricing */}
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-neon-green">
                        ${pkg.pricePerDay.toLocaleString()}
                      </span>
                      <span className="text-sm text-muted-foreground">/day</span>
                    </div>
                    {pkg.originalPrice && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground line-through">
                          ${pkg.originalPrice.toLocaleString()}
                        </span>
                        <Badge className="bg-neon-orange/20 text-neon-orange border-neon-orange/30">
                          Save {savingsPercent}%
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Equipment */}
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">Equipment Included:</h4>
                    <ul className="space-y-1.5">
                      {pkg.equipment.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs">
                          <Check className="h-3 w-3 text-neon-green flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Services */}
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">Services Included:</h4>
                    <ul className="space-y-1.5">
                      {pkg.services.map((service, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs">
                          <Check className="h-3 w-3 text-neon-cyan flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <Button className="w-full bg-neon-green hover:bg-neon-green/90 text-black mt-4">
                    Get Quote
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Other Packages */}
      {otherPackages.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold text-white mb-6">More Packages</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherPackages.map((pkg) => {
              const Icon = pkg.icon
              const savingsPercent = pkg.originalPrice ? Math.round((pkg.savings! / pkg.originalPrice) * 100) : 0

              return (
                <Card
                  key={pkg.id}
                  className="border-2 border-gray-800 hover:border-gray-700 transition-all duration-300 hover:scale-105"
                >
                  <CardHeader>
                    <div className={cn('p-3 rounded-lg w-fit mb-3', `bg-${pkg.color}/10`)}>
                      <Icon className={cn('h-6 w-6', `text-${pkg.color}`)} />
                    </div>
                    <CardTitle className="text-lg">{pkg.name}</CardTitle>
                    <CardDescription className="text-sm">{pkg.description}</CardDescription>
                    <Badge variant="outline" className="w-fit mt-2">
                      {pkg.attendees}
                    </Badge>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-neon-green">
                        ${pkg.pricePerDay.toLocaleString()}
                      </span>
                      <span className="text-xs text-muted-foreground">/day</span>
                    </div>
                    {pkg.originalPrice && (
                      <Badge className="bg-neon-orange/20 text-neon-orange border-neon-orange/30">
                        Save {savingsPercent}%
                      </Badge>
                    )}
                    <Button variant="outline" className="w-full">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {/* Custom Package CTA */}
      <Card className="border-2 border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/5 to-transparent">
        <CardContent className="p-8 text-center space-y-4">
          <h3 className="text-2xl font-bold text-white">Need a Custom Package?</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our team can create a custom equipment and service package tailored to your specific event requirements and budget
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="bg-neon-cyan hover:bg-neon-cyan/90 text-black">
              Request Custom Package
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline">
              Talk to Specialist
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
