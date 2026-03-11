'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Sparkles,
  TrendingUp,
  Users,
  Award,
  Target,
  Heart,
  Zap,
  Calendar
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface Milestone {
  year: string
  title: string
  description: string
  icon: any
  color: string
}

const COMPANY_MILESTONES: Milestone[] = [
  {
    year: '2009',
    title: 'Founded',
    description: 'Started with a van, a dream, and commitment to professional service',
    icon: Sparkles,
    color: 'neon-cyan'
  },
  {
    year: '2012',
    title: 'First Major Festival',
    description: 'Produced main stage for 5,000-person music festival',
    icon: Award,
    color: 'neon-purple'
  },
  {
    year: '2015',
    title: 'Permanent Installations',
    description: 'Expanded into corporate and house of worship installations',
    icon: Target,
    color: 'neon-green'
  },
  {
    year: '2018',
    title: 'Premier Partnership Status',
    description: 'Achieved L-Acoustics certified rental network status',
    icon: Award,
    color: 'neon-orange'
  },
  {
    year: '2021',
    title: 'Hybrid Event Expertise',
    description: 'Led industry shift to hybrid and virtual events during pandemic',
    icon: Zap,
    color: 'neon-cyan'
  },
  {
    year: '2024',
    title: '15 Years of Excellence',
    description: '850+ successful projects and 400+ satisfied clients',
    icon: Heart,
    color: 'neon-pink'
  }
]

export function CompanyStory() {
  return (
    <div className="space-y-12">
      {/* Hero Story Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="border-2 border-neon-cyan/30 bg-gradient-to-br from-neon-cyan/10 to-transparent overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Image Section */}
            <div className="relative h-96 lg:h-auto">
              <Image
                src="/api/placeholder/800/600"
                alt="EG Sound and Lighting Team"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent lg:bg-gradient-to-r" />
              <div className="absolute bottom-6 left-6 right-6">
                <Badge className="bg-neon-cyan text-black mb-3">
                  <Calendar className="h-3 w-3 mr-1" />
                  Established 2009
                </Badge>
                <h3 className="text-3xl font-bold text-white">
                  15 Years of Professional Excellence
                </h3>
              </div>
            </div>

            {/* Content Section */}
            <CardContent className="p-8 lg:p-12 space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Our Story</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    EG Sound and Lighting began in 2009 with a simple belief: every event deserves
                    professional-grade production, not just those with massive budgets. What started
                    as one van, a small equipment inventory, and a commitment to excellent service
                    has grown into a trusted partner for hundreds of clients across the region.
                  </p>
                  <p>
                    Over 15 years, we've stayed true to that founding principle while expanding our
                    capabilities. We've grown from small events to major festivals, from basic audio
                    to comprehensive permanent installations, from local gigs to regional touring support.
                    But what hasn't changed is our dedication to treating every project—whether it's a
                    wedding for 100 or a conference for 5,000—with the same professional approach and
                    attention to detail.
                  </p>
                  <p>
                    Today, we're proud to be premier partners with the world's leading manufacturers,
                    to have earned the trust of clients who return year after year, and to have built
                    a team of professionals who genuinely love what they do. Our success is measured
                    not just in the number of projects we've completed, but in the relationships we've
                    built and the difference we've made in our clients' events.
                  </p>
                </div>
              </div>

              {/* Key Stats */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-800">
                {[
                  { value: '850+', label: 'Projects' },
                  { value: '400+', label: 'Clients' },
                  { value: '15', label: 'Years' }
                ].map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-3xl font-bold text-neon-cyan mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </div>
        </Card>
      </motion.div>

      {/* Timeline */}
      <div>
        <div className="text-center space-y-4 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Our Journey</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Key milestones that have shaped who we are today
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COMPANY_MILESTONES.map((milestone, index) => {
            const Icon = milestone.icon

            return (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={cn('border-2 h-full', `border-${milestone.color}/30 hover:border-${milestone.color}/60 transition-all duration-300`)}>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className={cn('w-12 h-12 rounded-full flex items-center justify-center', `bg-${milestone.color}/10`)}>
                        <Icon className={cn('h-6 w-6', `text-${milestone.color}`)} />
                      </div>
                      <Badge variant="outline" className={cn(`text-${milestone.color} border-${milestone.color}/30`)}>
                        {milestone.year}
                      </Badge>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{milestone.title}</h3>
                      <p className="text-sm text-muted-foreground">{milestone.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* What Sets Us Apart */}
      <Card className="border-2 border-neon-green/30 bg-gradient-to-br from-neon-green/10 to-transparent">
        <CardContent className="p-8 lg:p-12">
          <div className="text-center space-y-4 mb-12">
            <TrendingUp className="h-12 w-12 text-neon-green mx-auto" />
            <h2 className="text-3xl md:text-4xl font-bold text-white">What Sets Us Apart</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Professional Equipment',
                description: 'We invest in the same gear used by touring professionals and major venues worldwide',
                icon: Award,
                color: 'neon-green',
                points: [
                  'Premier manufacturer partnerships',
                  'Regular equipment updates',
                  'Professional-grade standards',
                  'Comprehensive backup systems'
                ]
              },
              {
                title: 'Expert Team',
                description: 'Our crew brings decades of combined experience from touring, theater, and corporate events',
                icon: Users,
                color: 'neon-cyan',
                points: [
                  'Certified technicians',
                  'Continuous training',
                  'Problem-solving expertise',
                  'Professional demeanor'
                ]
              },
              {
                title: 'Client-Focused Service',
                description: 'We take time to understand your specific needs and design solutions that work for you',
                icon: Heart,
                color: 'neon-purple',
                points: [
                  'Consultative approach',
                  'Clear communication',
                  'Transparent pricing',
                  'Long-term relationships'
                ]
              }
            ].map((differentiator, idx) => {
              const Icon = differentiator.icon

              return (
                <div key={idx} className="space-y-4">
                  <div className={cn('w-16 h-16 rounded-full flex items-center justify-center', `bg-${differentiator.color}/10`)}>
                    <Icon className={cn('h-8 w-8', `text-${differentiator.color}`)} />
                  </div>
                  <div>
                    <h3 className={cn('text-xl font-bold mb-2', `text-${differentiator.color}`)}>{differentiator.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{differentiator.description}</p>
                    <ul className="space-y-2">
                      {differentiator.points.map((point, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <Zap className={cn('h-4 w-4 flex-shrink-0 mt-0.5', `text-${differentiator.color}`)} />
                          <span className="text-muted-foreground">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Industry Recognition */}
      <Card className="border-2 border-neon-orange/30 bg-gradient-to-br from-neon-orange/10 to-transparent">
        <CardContent className="p-8">
          <div className="text-center space-y-4 mb-8">
            <Award className="h-12 w-12 text-neon-orange mx-auto" />
            <h3 className="text-2xl font-bold text-white">Industry Recognition & Certifications</h3>
            <p className="text-muted-foreground">
              Our partnerships and certifications demonstrate our commitment to excellence
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              'L-Acoustics Certified Rental Network',
              'Yamaha Commercial Audio Partner',
              'Shure Authorized Dealer',
              'ETC Dealer Network Member',
              'ETCP Certified Riggers',
              '$5M Liability Insurance',
              'QSC Authorized Partner',
              'Better Business Bureau A+ Rating',
              '15+ Years Industry Experience'
            ].map((cert, idx) => (
              <div key={idx} className="flex items-center gap-3 p-4 rounded-lg border border-gray-800 bg-gray-900">
                <Award className="h-5 w-5 text-neon-orange flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{cert}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Community Involvement */}
      <Card className="border-2 border-neon-purple/30 bg-gradient-to-br from-neon-purple/10 to-transparent">
        <CardContent className="p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div>
                <Heart className="h-12 w-12 text-neon-purple mb-4" />
                <h3 className="text-2xl font-bold text-white mb-4">Community Involvement</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  We believe in giving back to the community that has supported us. Each year, we donate
                  equipment and technical services to local schools, nonprofit organizations, and community events.
                  Supporting arts education, local theater programs, and community celebrations isn't just good
                  business—it's the right thing to do.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '35+', label: 'Schools Supported' },
                  { value: '50+', label: 'Nonprofit Events' },
                  { value: '$75k+', label: 'Services Donated' },
                  { value: '10+', label: 'Years Giving' }
                ].map((stat, idx) => (
                  <div key={idx} className="text-center p-4 rounded-lg border border-neon-purple/30 bg-neon-purple/5">
                    <div className="text-2xl font-bold text-neon-purple mb-1">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-80 rounded-lg overflow-hidden">
              <Image
                src="/api/placeholder/600/400"
                alt="Community involvement"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
