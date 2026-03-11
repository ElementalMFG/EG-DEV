/**
 * Events & Portfolio Page
 * PHASE3.2: Showcase past events, event types, and production capabilities
 * Target: Build credibility and demonstrate expertise across event types
 */

'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { EventGallery } from '@/components/public/event-gallery'
import { EventTypes } from '@/components/public/event-types'
import { ProductionCapabilities } from '@/components/public/production-capabilities'
import { EventTestimonials } from '@/components/public/event-testimonials'
import {
  Images,
  Sparkles,
  Wrench,
  MessageSquare,
  TrendingUp,
  Users,
  Calendar,
  ArrowRight
} from 'lucide-react'

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState('gallery')

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 border-b border-neon-green/20">
        <div className="container mx-auto">
          <div className="text-center space-y-6 mb-8">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-neon bg-clip-text text-transparent animate-glow">
              Events & Portfolio
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our portfolio of successful events, discover our production capabilities,
              and see why clients trust us for their most important occasions
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Events Completed", value: "850+", icon: Calendar, color: "neon-green" },
              { label: "Event Types", value: "15+", icon: Sparkles, color: "neon-purple" },
              { label: "Happy Clients", value: "500+", icon: Users, color: "neon-cyan" },
              { label: "Client Rating", value: "4.9/5", icon: TrendingUp, color: "neon-orange" }
            ].map((stat) => {
              const Icon = stat.icon
              return (
                <Card
                  key={stat.label}
                  className={`text-center p-6 border-2 border-${stat.color}/20 bg-${stat.color}/5 hover:border-${stat.color}/60 transition-all duration-300`}
                >
                  <Icon className={`h-8 w-8 text-${stat.color} mx-auto mb-2`} />
                  <div className={`text-3xl font-bold text-${stat.color} mb-1`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Main Content with Tabs */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid mb-8">
              <TabsTrigger value="gallery" className="flex items-center gap-2">
                <Images className="h-4 w-4" />
                <span className="hidden sm:inline">Portfolio</span>
              </TabsTrigger>
              <TabsTrigger value="types" className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                <span className="hidden sm:inline">Event Types</span>
              </TabsTrigger>
              <TabsTrigger value="capabilities" className="flex items-center gap-2">
                <Wrench className="h-4 w-4" />
                <span className="hidden sm:inline">Capabilities</span>
              </TabsTrigger>
              <TabsTrigger value="testimonials" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                <span className="hidden sm:inline">Testimonials</span>
              </TabsTrigger>
            </TabsList>

            {/* Portfolio Gallery Tab */}
            <TabsContent value="gallery" className="mt-0">
              <EventGallery />
            </TabsContent>

            {/* Event Types Tab */}
            <TabsContent value="types" className="mt-0">
              <EventTypes />
            </TabsContent>

            {/* Capabilities Tab */}
            <TabsContent value="capabilities" className="mt-0">
              <ProductionCapabilities />
            </TabsContent>

            {/* Testimonials Tab */}
            <TabsContent value="testimonials" className="mt-0">
              <EventTestimonials />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 border-t border-neon-green/20 bg-gradient-to-b from-transparent to-neon-green/5">
        <div className="container mx-auto">
          <Card className="border-2 border-neon-green/30 bg-gradient-to-br from-neon-green/10 to-transparent">
            <div className="p-12 text-center space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Ready to Create Your Event?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Whether it's a wedding, corporate event, concert, or any special occasion,
                we have the expertise and equipment to make it unforgettable
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="bg-neon-green hover:bg-neon-green/90 text-black text-lg px-8">
                  Get Free Quote
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Schedule Consultation
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-gray-800">
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">✓</div>
                  <h3 className="text-lg font-bold text-neon-green">15+ Years Experience</h3>
                  <p className="text-sm text-muted-foreground">
                    Industry expertise you can trust
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">🛡️</div>
                  <h3 className="text-lg font-bold text-neon-cyan">Fully Insured</h3>
                  <p className="text-sm text-muted-foreground">
                    Complete coverage for peace of mind
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">⚡</div>
                  <h3 className="text-lg font-bold text-neon-purple">Premium Equipment</h3>
                  <p className="text-sm text-muted-foreground">
                    State-of-the-art gear for every event
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
