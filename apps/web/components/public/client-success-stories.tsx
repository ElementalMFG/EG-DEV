'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Star,
  Quote,
  TrendingUp,
  Heart,
  Building2,
  Users,
  ArrowRight,
  CheckCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface SuccessStory {
  id: string
  clientName: string
  clientTitle: string
  clientCompany: string
  clientIndustry: string
  clientPhoto: string
  projectType: string
  story: string
  quote: string
  rating: number
  projectsCompleted: number
  relationshipYears: number
  keyBenefits: string[]
  beforeAfter: {
    before: string
    after: string
  }
  metrics: {
    label: string
    value: string
  }[]
  color: string
  featured: boolean
}

const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: '1',
    clientName: 'Jennifer Martinez',
    clientTitle: 'Event Director',
    clientCompany: 'TechVision Global',
    clientIndustry: 'Technology',
    clientPhoto: '/api/placeholder/200/200',
    projectType: 'Annual Conference',
    story: 'For five years, we struggled with inconsistent AV vendors who couldn\'t handle the complexity of our annual tech conference. Each year brought new technical issues and stress. When we found EG Sound and Lighting, everything changed. Their team took time to understand our specific needs, designed a comprehensive solution, and executed flawlessly. Now we don\'t worry about the technical side anymore - we focus on content knowing the production will be perfect.',
    quote: 'EG Sound and Lighting transformed our conference from a technical nightmare into a seamless, professional production. Five years later, they\'re an essential partner.',
    rating: 5,
    projectsCompleted: 12,
    relationshipYears: 5,
    keyBenefits: [
      'Zero technical failures in 5 years',
      'Consistent professional quality',
      'Proactive problem solving',
      'Cost savings through efficiency',
      'Trusted partnership approach'
    ],
    beforeAfter: {
      before: 'Annual technical issues, inconsistent quality, high stress',
      after: 'Flawless execution, professional standard, complete confidence'
    },
    metrics: [
      { label: 'Projects Together', value: '12' },
      { label: 'Years Partnership', value: '5' },
      { label: 'Attendee Satisfaction', value: '98%' },
      { label: 'Technical Uptime', value: '100%' }
    ],
    color: 'neon-cyan',
    featured: true
  },
  {
    id: '2',
    clientName: 'Michael Chen',
    clientTitle: 'Festival Producer',
    clientCompany: 'SummerBeats Productions',
    clientIndustry: 'Entertainment',
    clientPhoto: '/api/placeholder/200/200',
    projectType: 'Music Festival',
    story: 'We wanted our regional festival to compete with the big names, but lacked the production budget and expertise. EG Sound and Lighting showed us how to get touring-quality production within our budget. They educated us on what really matters, designed an efficient system, and delivered results that exceeded our expectations. Artists now specifically request our festival because of the production quality. That\'s led to better bookings, higher ticket sales, and sustainable growth.',
    quote: 'They didn\'t just provide equipment - they became our production partners and helped us build a festival that artists love.',
    rating: 5,
    projectsCompleted: 6,
    relationshipYears: 3,
    keyBenefits: [
      'Touring-quality production on regional budget',
      'Improved artist satisfaction and bookings',
      '40% increase in ticket sales',
      'Sustainable year-over-year growth',
      'Education and knowledge transfer'
    ],
    beforeAfter: {
      before: 'Adequate but unremarkable production, limited artist interest',
      after: 'Professional touring-grade quality, artists requesting our festival'
    },
    metrics: [
      { label: 'Festivals Produced', value: '6' },
      { label: 'Artist Satisfaction', value: '100%' },
      { label: 'Ticket Sales Growth', value: '+40%' },
      { label: 'Return Bookings', value: '95%' }
    ],
    color: 'neon-purple',
    featured: true
  },
  {
    id: '3',
    clientName: 'Sarah Thompson',
    clientTitle: 'Bride',
    clientCompany: 'Private Client',
    clientIndustry: 'Wedding',
    clientPhoto: '/api/placeholder/200/200',
    projectType: 'Garden Wedding',
    story: 'Planning our dream garden wedding, we were worried about technology ruining the natural beauty we loved about the venue. Every vendor we talked to wanted to fill the space with obvious equipment. EG Sound and Lighting understood our vision immediately. They designed a system where technology enhanced rather than detracted - guests heard our vows perfectly, the lighting was magical, but nothing felt technical or intrusive. Eight of our guests have booked them for their own events.',
    quote: 'They made our wedding dreams come true while staying completely invisible. The lighting was absolutely magical.',
    rating: 5,
    projectsCompleted: 1,
    relationshipYears: 1,
    keyBenefits: [
      'Technology that enhanced, not distracted',
      'Perfect ceremony audio throughout garden',
      'Magical lighting matching our vision',
      'Professional yet unobtrusive service',
      'Stress-free experience'
    ],
    beforeAfter: {
      before: 'Worried technology would ruin natural aesthetic',
      after: 'Perfect audio and magical lighting that enhanced the setting'
    },
    metrics: [
      { label: 'Guest Satisfaction', value: '100%' },
      { label: 'Ceremony Audio', value: 'Perfect' },
      { label: 'Guest Compliments', value: '45+' },
      { label: 'Referrals Generated', value: '8' }
    ],
    color: 'neon-pink',
    featured: true
  },
  {
    id: '4',
    clientName: 'David Park',
    clientTitle: 'VP Marketing',
    clientCompany: 'Innovation Labs',
    clientIndustry: 'Technology',
    clientPhoto: '/api/placeholder/200/200',
    projectType: 'Product Launch',
    story: 'Our Series B funding depended significantly on a successful product launch event. We needed Apple-level production quality but had never done anything like this before. EG Sound and Lighting guided us through every decision, showed us what would work and what wouldn\'t, and executed a flawless show. The production quality impressed investors and media - we were covered by 24 major outlets and secured our funding within two weeks.',
    quote: 'The production quality directly contributed to our successful funding round. Best investment we made in the entire launch.',
    rating: 5,
    projectsCompleted: 3,
    relationshipYears: 2,
    keyBenefits: [
      'Guided through first major event',
      'Apple-level production quality',
      'Flawless execution under pressure',
      'Contributed to successful funding',
      'Ongoing partnership for growth'
    ],
    beforeAfter: {
      before: 'No experience with high-stakes production events',
      after: 'Secured Series B funding with impressive launch event'
    },
    metrics: [
      { label: 'Media Outlets', value: '24' },
      { label: 'Social Reach', value: '2.3M' },
      { label: 'Perfect Cues', value: '127/127' },
      { label: 'Funding Secured', value: '2 weeks' }
    ],
    color: 'neon-orange',
    featured: false
  },
  {
    id: '5',
    clientName: 'Pastor James Williams',
    clientTitle: 'Senior Pastor',
    clientCompany: 'Community Church',
    clientIndustry: 'Religious',
    clientPhoto: '/api/placeholder/200/200',
    projectType: 'Permanent Installation',
    story: 'Our 30-year-old sound system was failing, and we needed to broadcast services online but didn\'t know where to start. EG Sound and Lighting designed a complete system that works beautifully for both in-person worship and online streaming. They trained our volunteer team, provided documentation, and continue to support us. Our in-person attendance has grown, and our online services reach people around the world.',
    quote: 'They designed a system that our volunteers can operate confidently, expanding our ministry locally and globally.',
    rating: 5,
    projectsCompleted: 1,
    relationshipYears: 2,
    keyBenefits: [
      'Modern system replacing 30-year-old equipment',
      'Volunteer-friendly operation',
      'Professional broadcast quality',
      'Ongoing support and training',
      'Ministry growth locally and online'
    ],
    beforeAfter: {
      before: 'Failing equipment, no broadcast capability, limited reach',
      after: 'Modern system, professional broadcasts, global ministry'
    },
    metrics: [
      { label: 'System Age', value: '30yr→New' },
      { label: 'Online Viewers', value: '800+' },
      { label: 'Volunteer Confidence', value: '95%' },
      { label: 'In-Person Growth', value: '+25%' }
    ],
    color: 'neon-green',
    featured: false
  },
  {
    id: '6',
    clientName: 'Rebecca Anderson',
    clientTitle: 'Theater Director',
    clientCompany: 'State University',
    clientIndustry: 'Education',
    clientPhoto: '/api/placeholder/200/200',
    projectType: 'Theater Production',
    story: 'As an educational theater, we needed professional results on a student budget. EG Sound and Lighting not only provided professional equipment and design, but treated it as a learning opportunity for our students. They explained every decision, trained our student crews, and gave them a professional theater experience. Our students learned valuable skills while we produced our best show in years.',
    quote: 'They provided professional support while ensuring our students learned and grew. That educational approach is invaluable.',
    rating: 5,
    projectsCompleted: 4,
    relationshipYears: 2,
    keyBenefits: [
      'Professional results on educational budget',
      'Student training and education',
      'Real-world production experience',
      'Patient, educational approach',
      'Continued partnership and support'
    ],
    beforeAfter: {
      before: 'Limited equipment, minimal professional support',
      after: 'Professional quality with valuable educational experience'
    },
    metrics: [
      { label: 'Productions', value: '4' },
      { label: 'Students Trained', value: '35+' },
      { label: 'Show Quality', value: 'Best Ever' },
      { label: 'Department Rating', value: '5/5' }
    ],
    color: 'neon-blue',
    featured: false
  }
]

export function ClientSuccessStories() {
  const featuredStories = SUCCESS_STORIES.filter(s => s.featured)
  const regularStories = SUCCESS_STORIES.filter(s => !s.featured)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Client Success Stories
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Real stories from clients who have grown their events and organizations with our partnership
        </p>
      </div>

      {/* Featured Stories */}
      {featuredStories.length > 0 && (
        <div>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Heart className="h-6 w-6 text-neon-pink fill-neon-pink" />
            Featured Success Stories
          </h3>
          <div className="space-y-8">
            {featuredStories.map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
              >
                <Card className={cn('border-2 overflow-hidden', `border-${story.color}/30 bg-${story.color}/5`)}>
                  <div className="grid lg:grid-cols-3">
                    {/* Client Info Section */}
                    <div className={cn('p-8 flex flex-col items-center text-center space-y-4', `bg-${story.color}/10`)}>
                      <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white/20">
                        <Image
                          src={story.clientPhoto}
                          alt={story.clientName}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white">{story.clientName}</h4>
                        <p className="text-sm text-muted-foreground">{story.clientTitle}</p>
                        <p className="text-sm font-medium text-white mt-1">{story.clientCompany}</p>
                        <Badge variant="outline" className="mt-2">
                          {story.clientIndustry}
                        </Badge>
                      </div>

                      {/* Rating */}
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              'h-5 w-5',
                              i < story.rating ? `fill-${story.color} text-${story.color}` : 'text-gray-600'
                            )}
                          />
                        ))}
                      </div>

                      {/* Metrics */}
                      <div className="w-full space-y-3 pt-4 border-t border-white/10">
                        {story.metrics.map((metric, idx) => (
                          <div key={idx} className="text-center">
                            <div className={cn('text-2xl font-bold', `text-${story.color}`)}>{metric.value}</div>
                            <div className="text-xs text-muted-foreground">{metric.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Content Section */}
                    <CardContent className="lg:col-span-2 p-8 space-y-6">
                      {/* Project Type */}
                      <div className="flex items-center justify-between">
                        <Badge className={`bg-${story.color} text-black`}>
                          {story.projectType}
                        </Badge>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Building2 className="h-4 w-4" />
                            {story.projectsCompleted} Projects
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {story.relationshipYears} Years
                          </span>
                        </div>
                      </div>

                      {/* Quote */}
                      <div className={cn('relative p-6 rounded-lg', `bg-${story.color}/10 border-l-4 border-${story.color}`)}>
                        <Quote className={cn('absolute top-4 right-4 h-8 w-8 opacity-20', `text-${story.color}`)} />
                        <p className="text-lg italic text-white relative z-10">"{story.quote}"</p>
                      </div>

                      {/* Story */}
                      <div>
                        <h4 className="text-lg font-bold text-white mb-3">Their Journey</h4>
                        <p className="text-muted-foreground leading-relaxed">{story.story}</p>
                      </div>

                      {/* Before & After */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-lg border border-red-900/30 bg-red-900/5">
                          <h5 className="text-sm font-semibold text-red-400 mb-2">Before</h5>
                          <p className="text-sm text-muted-foreground">{story.beforeAfter.before}</p>
                        </div>
                        <div className={cn('p-4 rounded-lg', `border border-${story.color}/30 bg-${story.color}/5`)}>
                          <h5 className={cn('text-sm font-semibold mb-2', `text-${story.color}`)}>After</h5>
                          <p className="text-sm text-muted-foreground">{story.beforeAfter.after}</p>
                        </div>
                      </div>

                      {/* Key Benefits */}
                      <div>
                        <h4 className="text-sm font-bold text-white mb-3">Key Benefits Achieved</h4>
                        <ul className="grid md:grid-cols-2 gap-2">
                          {story.keyBenefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm">
                              <CheckCircle className={cn('h-4 w-4 flex-shrink-0 mt-0.5', `text-${story.color}`)} />
                              <span className="text-muted-foreground">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* CTA */}
                      <Button className={cn('w-full', `bg-${story.color} hover:bg-${story.color}/90 text-black`)}>
                        Read Full Story
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Regular Stories */}
      {regularStories.length > 0 && (
        <div>
          <h3 className="text-2xl font-bold text-white mb-6">More Success Stories</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {regularStories.map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (featuredStories.length + index) * 0.1 }}
              >
                <Card className="border-2 border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                  <CardContent className="p-6 space-y-4">
                    {/* Client Photo & Info */}
                    <div className="flex items-start gap-4">
                      <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white/10 flex-shrink-0">
                        <Image
                          src={story.clientPhoto}
                          alt={story.clientName}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-white truncate">{story.clientName}</h4>
                        <p className="text-sm text-muted-foreground truncate">{story.clientTitle}</p>
                        <p className="text-xs text-muted-foreground truncate">{story.clientCompany}</p>
                        <div className="flex mt-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={cn(
                                'h-3 w-3',
                                i < story.rating ? `fill-${story.color} text-${story.color}` : 'text-gray-600'
                              )}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Quote */}
                    <div className={cn('p-3 rounded-lg text-sm italic', `bg-${story.color}/10 border-l-2 border-${story.color}`)}>
                      "{story.quote}"
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-2">
                      {story.metrics.slice(0, 4).map((metric, idx) => (
                        <div key={idx} className="p-2 rounded bg-gray-900 border border-gray-800 text-center">
                          <div className={cn('text-lg font-bold', `text-${story.color}`)}>{metric.value}</div>
                          <div className="text-xs text-muted-foreground">{metric.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Key Benefits */}
                    <div>
                      <h5 className="text-xs font-semibold text-white mb-2">Top Benefits:</h5>
                      <ul className="space-y-1">
                        {story.keyBenefits.slice(0, 3).map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-1 text-xs">
                            <CheckCircle className={cn('h-3 w-3 flex-shrink-0 mt-0.5', `text-${story.color}`)} />
                            <span className="text-muted-foreground">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA */}
                    <Button variant="outline" size="sm" className="w-full">
                      Read Full Story
                      <ArrowRight className="h-3 w-3 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Stats Summary */}
      <Card className="border-2 border-neon-green/20 bg-gradient-to-br from-neon-green/5 to-transparent">
        <CardContent className="p-8">
          <div className="text-center space-y-6">
            <TrendingUp className="h-12 w-12 text-neon-green mx-auto" />
            <h3 className="text-2xl font-bold text-white">Proven Track Record of Success</h3>
            <div className="grid gap-6 md:grid-cols-4">
              {[
                { label: 'Client Satisfaction', value: '98%', color: 'neon-green' },
                { label: 'Long-term Partnerships', value: '85%', color: 'neon-cyan' },
                { label: 'Average Relationship', value: '3.5 years', color: 'neon-purple' },
                { label: 'Client Referrals', value: '65%', color: 'neon-orange' }
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className={cn('text-4xl font-bold mb-2', `text-${stat.color}`)}>{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CTA */}
      <Card className="border-2 border-neon-cyan/30 bg-gradient-to-br from-neon-cyan/10 to-transparent">
        <CardContent className="p-12 text-center space-y-6">
          <h3 className="text-3xl font-bold text-white">Start Your Success Story</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join hundreds of satisfied clients who have transformed their events and grown their organizations with our partnership
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="bg-neon-cyan hover:bg-neon-cyan/90 text-black text-lg px-8">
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
