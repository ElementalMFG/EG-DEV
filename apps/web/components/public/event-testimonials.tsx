'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Star, Quote } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface Testimonial {
  id: string
  clientName: string
  clientTitle: string
  clientCompany: string
  clientPhoto?: string
  projectType: string
  rating: number
  quote: string
  eventName: string
  eventDate: string
  featured: boolean
}

// Mock testimonials - in production from Supabase
const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    clientName: 'Sarah Thompson',
    clientTitle: 'Event Director',
    clientCompany: 'Austin Events Group',
    clientPhoto: '/api/placeholder/100/100',
    projectType: 'Festival',
    rating: 5,
    quote: 'EG Sound & Lighting transformed our music festival into an unforgettable experience. Their technical expertise, professionalism, and attention to detail were outstanding. The audio quality was pristine across all three stages, and the lighting design created the perfect atmosphere. We\'ll definitely work with them again!',
    eventName: 'Austin Music Festival 2024',
    eventDate: '2024-09-15',
    featured: true
  },
  {
    id: '2',
    clientName: 'Michael Chen',
    clientTitle: 'Chief Technology Officer',
    clientCompany: 'Tech Innovations Inc.',
    clientPhoto: '/api/placeholder/100/100',
    projectType: 'Corporate',
    rating: 5,
    quote: 'Absolutely flawless execution for our annual conference. The AV team handled everything from keynote presentations to breakout sessions with incredible professionalism. Live streaming worked perfectly for our remote attendees. Highly recommended!',
    eventName: 'Tech Innovations Annual Conference',
    eventDate: '2024-08-22',
    featured: true
  },
  {
    id: '3',
    clientName: 'Emily Rodriguez',
    clientTitle: 'Bride',
    clientCompany: 'Personal',
    clientPhoto: '/api/placeholder/100/100',
    projectType: 'Wedding',
    rating: 5,
    quote: 'Our wedding was absolutely perfect, and EG Sound & Lighting played a huge role in making it magical. The ceremony audio was crystal clear, the uplighting was stunning, and the DJ kept everyone dancing all night. Thank you for making our special day unforgettable!',
    eventName: 'Sarah & Michael Wedding',
    eventDate: '2024-07-14',
    featured: true
  },
  {
    id: '4',
    clientName: 'David Martinez',
    clientTitle: 'Executive Director',
    clientCompany: 'Austin Charities Foundation',
    projectType: 'Gala',
    rating: 5,
    quote: 'The production quality for our charity gala exceeded all expectations. Every technical aspect was handled with precision and care. The team was professional, responsive, and went above and beyond to ensure our event was a success.',
    eventName: 'Annual Charity Gala',
    eventDate: '2024-06-10',
    featured: false
  },
  {
    id: '5',
    clientName: 'Jennifer Williams',
    clientTitle: 'Commencement Director',
    clientCompany: 'University of Texas',
    projectType: 'Ceremony',
    rating: 5,
    quote: 'Handling graduation ceremonies for 8,000 attendees is no small feat, but EG Sound & Lighting made it look easy. The sound coverage was excellent, the LED screens were perfectly positioned, and the live stream quality was broadcast-grade.',
    eventName: 'UT Graduation Ceremony',
    eventDate: '2024-05-15',
    featured: false
  },
  {
    id: '6',
    clientName: 'Robert Taylor',
    clientTitle: 'Birthday Celebrant',
    clientCompany: 'Personal',
    projectType: 'Private Party',
    rating: 5,
    quote: 'Amazing service for my 50th birthday party! The sound system was perfect for our backyard venue, and the party lights created such a fun atmosphere. Setup was quick and professional. Great value for money!',
    eventName: '50th Birthday Celebration',
    eventDate: '2024-04-20',
    featured: false
  },
]

export function EventTestimonials() {
  const featuredTestimonials = TESTIMONIALS.filter(t => t.featured)
  const regularTestimonials = TESTIMONIALS.filter(t => !t.featured)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Client Testimonials
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Hear from our satisfied clients about their experiences with EG Sound & Lighting
        </p>
      </div>

      {/* Featured Testimonials - Large Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {featuredTestimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-2 border-neon-green/30 bg-neon-green/5 hover:border-neon-green/60 transition-all duration-300 h-full">
              <CardContent className="p-6 space-y-4">
                {/* Quote Icon */}
                <div className="flex justify-between items-start">
                  <Quote className="h-8 w-8 text-neon-green opacity-50" />
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          'h-4 w-4',
                          i < testimonial.rating
                            ? 'fill-neon-orange text-neon-orange'
                            : 'text-gray-700'
                        )}
                      />
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <p className="text-base text-white leading-relaxed italic">
                  "{testimonial.quote}"
                </p>

                {/* Client Info */}
                <div className="flex items-center gap-4 pt-4 border-t border-gray-800">
                  {testimonial.clientPhoto && (
                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={testimonial.clientPhoto}
                        alt={testimonial.clientName}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="font-semibold text-white">{testimonial.clientName}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.clientTitle}
                      {testimonial.clientCompany !== 'Personal' && `, ${testimonial.clientCompany}`}
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-neon-green/10 text-neon-green border-neon-green/30">
                    {testimonial.projectType}
                  </Badge>
                </div>

                {/* Event Details */}
                <div className="text-xs text-muted-foreground">
                  <span className="font-medium">{testimonial.eventName}</span>
                  {' • '}
                  {new Date(testimonial.eventDate).toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric'
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Regular Testimonials - Compact Cards */}
      {regularTestimonials.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {regularTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (featuredTestimonials.length + index) * 0.1 }}
            >
              <Card className="border-2 border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                <CardContent className="p-4 space-y-3">
                  {/* Rating */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            'h-3 w-3',
                            i < testimonial.rating
                              ? 'fill-neon-orange text-neon-orange'
                              : 'text-gray-700'
                          )}
                        />
                      ))}
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {testimonial.projectType}
                    </Badge>
                  </div>

                  {/* Quote */}
                  <p className="text-sm text-muted-foreground line-clamp-4 italic">
                    "{testimonial.quote}"
                  </p>

                  {/* Client Info */}
                  <div className="pt-3 border-t border-gray-800">
                    <div className="text-sm font-semibold text-white">{testimonial.clientName}</div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.clientTitle}
                      {testimonial.clientCompany !== 'Personal' && `, ${testimonial.clientCompany}`}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Stats Summary */}
      <Card className="border-2 border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/5 to-transparent">
        <CardContent className="p-8">
          <div className="grid gap-6 md:grid-cols-4 text-center">
            <div>
              <div className="text-4xl font-bold text-neon-green mb-2">4.9/5</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-neon-cyan mb-2">850+</div>
              <div className="text-sm text-muted-foreground">Events Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-neon-purple mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-neon-orange mb-2">75%</div>
              <div className="text-sm text-muted-foreground">Repeat Clients</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
