'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  CheckCircle,
  TrendingUp,
  Target,
  Lightbulb,
  ArrowRight,
  Star,
  Award,
  BarChart3
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface CaseStudy {
  id: string
  title: string
  subtitle: string
  clientName: string
  clientIndustry: string
  projectType: string
  image: string
  challenge: string
  challenges: string[]
  solution: string
  solutions: string[]
  results: {
    metric: string
    value: string
    description: string
  }[]
  equipment: string[]
  services: string[]
  testimonial: string
  clientRating: number
  projectSize: string
  budgetRange: string
  featured: boolean
  color: string
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: '1',
    title: 'Transforming Annual Conference into Hybrid Success',
    subtitle: 'Multi-day conference with 2,000 in-person and 10,000 virtual attendees',
    clientName: 'TechVision Global',
    clientIndustry: 'Technology',
    projectType: 'Conference',
    image: '/api/placeholder/1200/800',
    challenge: 'Client needed to pivot their traditional in-person conference to a hybrid format, maintaining engagement for both audiences while managing complex technical requirements across 15 concurrent sessions',
    challenges: [
      'Seamless integration of in-person and virtual experiences',
      'Zero-latency audio distribution across 15 breakout rooms',
      'Professional broadcast quality for 10,000+ remote attendees',
      'Interactive Q&A and polling for both audiences',
      'Backup systems with automatic failover'
    ],
    solution: 'We designed and implemented a comprehensive hybrid event infrastructure using Dante audio networking, redundant streaming systems, and custom lighting control integrated with presentation software',
    solutions: [
      'Dante audio network spanning all 15 rooms with centralized monitoring',
      'Dual streaming setup with automatic failover and CDN distribution',
      'Professional broadcast control room with multi-camera switching',
      'Custom lighting scenes synchronized with presentation content',
      'Real-time engagement platform integration for both audiences'
    ],
    results: [
      {
        metric: 'Attendee Satisfaction',
        value: '98%',
        description: 'Combined satisfaction score from in-person and virtual attendees'
      },
      {
        metric: 'Technical Uptime',
        value: '100%',
        description: 'Zero technical failures across three days and 15 rooms'
      },
      {
        metric: 'Virtual Engagement',
        value: '85%',
        description: 'Average watch time for remote attendees exceeded expectations'
      },
      {
        metric: 'ROI Increase',
        value: '3.2x',
        description: 'Revenue per attendee compared to previous in-person only events'
      }
    ],
    equipment: ['L-Acoustics K2', 'Yamaha Rivage PM10', 'Blackmagic ATEM', 'Martin MAC Quantum'],
    services: ['Audio Engineering', 'Video Production', 'Live Streaming', 'Lighting Design', 'Technical Direction'],
    testimonial: 'EG Sound and Lighting transformed our conference vision into reality. The seamless integration of in-person and virtual experiences exceeded all our expectations.',
    clientRating: 5,
    projectSize: 'Enterprise',
    budgetRange: '$100,000 - $250,000',
    featured: true,
    color: 'neon-cyan'
  },
  {
    id: '2',
    title: 'Elevating Festival Production to Touring Standards',
    subtitle: 'Two-day music festival with 12 artists and 7,500 attendees',
    clientName: 'SummerBeats Productions',
    clientIndustry: 'Entertainment',
    projectType: 'Festival',
    image: '/api/placeholder/1200/800',
    challenge: 'Regional festival sought to compete with major festivals by delivering touring-grade production quality while managing quick changeovers between diverse artists and unpredictable outdoor conditions',
    challenges: [
      'Touring-quality sound for outdoor amphitheater',
      'Sub-5-minute changeovers between 12 diverse artists',
      'Weather-resistant setup with contingency plans',
      'Professional lighting design meeting artist riders',
      'Efficient load-in/out within venue time constraints'
    ],
    solution: 'Deployed touring-grade L-Acoustics K1/K2 system with dual console setup, comprehensive weather protection, and streamlined changeover procedures that exceeded artist expectations',
    solutions: [
      'Optimized PA hang providing consistent coverage throughout venue',
      'Dual mixing console configuration for seamless artist transitions',
      'Weather-resistant LED wall with emergency cover systems',
      'Pre-programmed lighting scenes for each artist with live override',
      'Dedicated backline crew for rapid changeovers'
    ],
    results: [
      {
        metric: 'Artist Satisfaction',
        value: '100%',
        description: 'All 12 artists rated production as "excellent" or better'
      },
      {
        metric: 'Average Changeover Time',
        value: '4.2 min',
        description: 'Beat 5-minute target with zero delays to schedule'
      },
      {
        metric: 'SPL Coverage',
        value: '±2dB',
        description: 'Consistent sound pressure level throughout entire venue'
      },
      {
        metric: 'Return Booking',
        value: '2025',
        description: 'Booked for next year before festival ended'
      }
    ],
    equipment: ['L-Acoustics K1/K2', 'Yamaha CL5', 'Martin MAC Viper', 'ROE Visual LED'],
    services: ['Main Stage Audio', 'Festival Lighting', 'LED Video Wall', 'Backline', 'Technical Management'],
    testimonial: 'This is the first year our festival had touring-quality production. Artists were blown away, and we sold out next year during the event!',
    clientRating: 5,
    projectSize: 'Large',
    budgetRange: '$150,000 - $300,000',
    featured: true,
    color: 'neon-purple'
  },
  {
    id: '3',
    title: 'Creating Memorable Wedding Magic',
    subtitle: 'Elegant outdoor garden wedding for 180 guests',
    clientName: 'Sarah & Michael Thompson',
    clientIndustry: 'Private',
    projectType: 'Wedding',
    image: '/api/placeholder/1200/800',
    challenge: 'Couple wanted elegant, unobtrusive technology that would enhance their garden wedding without detracting from the natural beauty, while ensuring perfect audio for ceremony and energetic reception',
    challenges: [
      'Weather-resistant setup for outdoor ceremony',
      'Hidden technology maintaining aesthetic requirements',
      'Ceremony audio audible throughout scattered garden seating',
      'Custom lighting enhancing rather than overwhelming natural setting',
      'Seamless transitions between ceremony, cocktails, and reception'
    ],
    solution: 'Implemented battery-powered wireless ceremony audio, custom-matched uplighting integrated with natural landscape, and hidden cable management that preserved the venue\'s elegant aesthetic',
    solutions: [
      'Wireless ceremony audio with battery backup for complete mobility',
      'Color-matched uplighting blending with garden and wedding theme',
      'Strategic speaker placement for natural sound distribution',
      'Hidden cable runs and equipment placement',
      'Programmable lighting scenes for each event phase'
    ],
    results: [
      {
        metric: 'Client Rating',
        value: '5/5',
        description: 'Perfect score with glowing testimonial'
      },
      {
        metric: 'Guest Compliments',
        value: '45+',
        description: 'Guests specifically praised audio and lighting quality'
      },
      {
        metric: 'Ceremony Audio',
        value: '100%',
        description: 'Every guest heard vows clearly despite outdoor acoustics'
      },
      {
        metric: 'Referrals Generated',
        value: '8',
        description: 'Wedding guests booked for their own events'
      }
    ],
    equipment: ['QSC K12.2', 'Shure Wireless', 'Chauvet Uplighting', 'Pioneer DJ'],
    services: ['Ceremony Audio', 'Reception Sound', 'Custom Lighting', 'DJ Services'],
    testimonial: 'They made our dream wedding come to life. The lighting was absolutely magical, and every guest heard our vows perfectly!',
    clientRating: 5,
    projectSize: 'Medium',
    budgetRange: '$10,000 - $25,000',
    featured: true,
    color: 'neon-pink'
  },
  {
    id: '4',
    title: 'Product Launch That Stopped the Show',
    subtitle: 'VIP product launch gala for 500 guests',
    clientName: 'Innovation Labs',
    clientIndustry: 'Technology',
    projectType: 'Corporate Event',
    image: '/api/placeholder/1200/800',
    challenge: 'Technology company needed their flagship product launch to create "wow moment" for investors and media while maintaining precise brand color specifications and flawless technical execution',
    challenges: [
      'Exact brand color matching across all lighting',
      'Complex show timing with zero margin for error',
      'Integration of live demos with theatrical presentation',
      'High production value meeting Apple-level expectations',
      'Backup systems for mission-critical product reveals'
    ],
    solution: 'Created theatrical show experience with pre-programmed lighting cues, multi-camera video production, and redundant systems ensuring flawless execution of carefully choreographed product reveal',
    solutions: [
      'Custom color-calibrated lighting matching exact brand Pantone values',
      'Fully programmed show timeline with backup trigger systems',
      'Multi-camera switching with branded graphics integration',
      'Wireless presentation system with instant failover',
      'Dedicated show caller coordinating all technical elements'
    ],
    results: [
      {
        metric: 'Media Coverage',
        value: '24 outlets',
        description: 'Major publications covered the launch event'
      },
      {
        metric: 'Social Engagement',
        value: '2.3M',
        description: 'Combined reach across social media platforms'
      },
      {
        metric: 'Technical Execution',
        value: '100%',
        description: 'Perfect execution of 127 programmed cues'
      },
      {
        metric: 'Investor Response',
        value: 'Series B',
        description: 'Secured funding round within two weeks of launch'
      }
    ],
    equipment: ['d&b audiotechnik', 'ETC ColorSource', 'Barco Projectors', 'Disguise Media Server'],
    services: ['Audio Engineering', 'Theatrical Lighting', 'Video Production', 'Content Management', 'Show Calling'],
    testimonial: 'The production quality exceeded our expectations and helped us secure our Series B funding. Worth every penny.',
    clientRating: 5,
    projectSize: 'Large',
    budgetRange: '$75,000 - $150,000',
    featured: false,
    color: 'neon-orange'
  }
]

export function CaseStudies() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Case Studies
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Detailed analysis of how we solved complex technical challenges and exceeded client expectations
        </p>
      </div>

      {/* Case Study Cards */}
      <div className="space-y-12">
        {CASE_STUDIES.map((study, index) => (
          <motion.div
            key={study.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
          >
            <Card className={cn('border-2 overflow-hidden', study.featured ? `border-${study.color}/30 bg-${study.color}/5` : 'border-gray-800')}>
              <div className="grid lg:grid-cols-2">
                {/* Image Section */}
                <div className="relative h-96 lg:h-auto">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent lg:bg-gradient-to-r" />

                  {/* Featured Badge */}
                  {study.featured && (
                    <div className="absolute top-4 left-4">
                      <Badge className={`bg-${study.color} text-black`}>
                        <Award className="h-3 w-3 mr-1" />
                        Featured Case Study
                      </Badge>
                    </div>
                  )}

                  {/* Image Stats */}
                  <div className="absolute bottom-6 left-6 right-6 space-y-2">
                    <h3 className="text-2xl font-bold text-white">{study.title}</h3>
                    <p className="text-gray-300">{study.subtitle}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      <Badge variant="outline" className="bg-black/50 backdrop-blur">
                        {study.projectType}
                      </Badge>
                      <Badge variant="outline" className="bg-black/50 backdrop-blur">
                        {study.projectSize}
                      </Badge>
                      <Badge variant="outline" className="bg-black/50 backdrop-blur">
                        {study.budgetRange}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <CardContent className="p-8 space-y-6">
                  {/* Client Info */}
                  <div className="flex items-center justify-between pb-4 border-b border-gray-800">
                    <div>
                      <div className="text-sm text-muted-foreground">Client</div>
                      <div className="font-semibold text-white">{study.clientName}</div>
                      <div className="text-sm text-muted-foreground">{study.clientIndustry}</div>
                    </div>
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            'h-5 w-5',
                            i < study.clientRating ? `fill-${study.color} text-${study.color}` : 'text-gray-600'
                          )}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Challenge */}
                  <div>
                    <h4 className="flex items-center gap-2 text-lg font-bold text-white mb-3">
                      <Target className={cn('h-5 w-5', `text-${study.color}`)} />
                      The Challenge
                    </h4>
                    <p className="text-muted-foreground mb-3">{study.challenge}</p>
                    <ul className="space-y-2">
                      {study.challenges.map((challenge, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solution */}
                  <div>
                    <h4 className="flex items-center gap-2 text-lg font-bold text-white mb-3">
                      <Lightbulb className={cn('h-5 w-5', `text-${study.color}`)} />
                      Our Solution
                    </h4>
                    <p className="text-muted-foreground mb-3">{study.solution}</p>
                    <ul className="space-y-2">
                      {study.solutions.map((solution, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <CheckCircle className={cn('h-4 w-4 flex-shrink-0 mt-0.5', `text-${study.color}`)} />
                          <span className="text-muted-foreground">{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Results */}
                  <div>
                    <h4 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
                      <TrendingUp className={cn('h-5 w-5', `text-${study.color}`)} />
                      Results & Impact
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      {study.results.map((result, idx) => (
                        <div key={idx} className="p-4 rounded-lg border border-gray-800 bg-gray-900">
                          <BarChart3 className={cn('h-4 w-4 mb-2', `text-${study.color}`)} />
                          <div className={cn('text-2xl font-bold mb-1', `text-${study.color}`)}>
                            {result.value}
                          </div>
                          <div className="text-xs font-medium text-white mb-1">{result.metric}</div>
                          <div className="text-xs text-muted-foreground">{result.description}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Equipment & Services */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h5 className="text-sm font-semibold text-white mb-2">Equipment Used:</h5>
                      <div className="flex flex-wrap gap-1">
                        {study.equipment.map((item, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="text-sm font-semibold text-white mb-2">Services:</h5>
                      <div className="flex flex-wrap gap-1">
                        {study.services.map((service, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Testimonial */}
                  <div className={cn('p-4 rounded-lg border-l-4', `border-${study.color} bg-${study.color}/5`)}>
                    <p className="text-sm italic text-muted-foreground mb-2">"{study.testimonial}"</p>
                    <p className="text-xs font-medium text-white">— {study.clientName}</p>
                  </div>

                  {/* CTA */}
                  <Button className={cn('w-full', `bg-${study.color} hover:bg-${study.color}/90 text-black`)}>
                    Download Full Case Study
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* CTA Section */}
      <Card className="border-2 border-neon-green/30 bg-gradient-to-br from-neon-green/10 to-transparent">
        <CardContent className="p-12 text-center space-y-6">
          <Award className="h-16 w-16 text-neon-green mx-auto" />
          <h3 className="text-3xl font-bold text-white">
            Ready to Create Your Success Story?
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Let's discuss how we can solve your unique technical challenges and exceed your expectations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="bg-neon-green hover:bg-neon-green/90 text-black text-lg px-8">
              Schedule Consultation
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              View All Projects
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
