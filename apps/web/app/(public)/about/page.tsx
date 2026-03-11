/**
 * About Us Page
 * PHASE3.6: Showcase company story, team, values, and mission
 * Target: Build trust and demonstrate culture, expertise, and commitment
 */

'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CompanyStory } from '@/components/public/company-story'
import { TeamMembers } from '@/components/public/team-members'
import { ValuesMission } from '@/components/public/values-mission'
import {
  Building2,
  Users,
  Heart,
  Award,
  Star,
  TrendingUp,
  Target,
  ArrowRight,
  Mail
} from 'lucide-react'

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState('story')

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 border-b border-neon-green/20">
        <div className="container mx-auto">
          <div className="text-center space-y-6 mb-8">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-neon bg-clip-text text-transparent animate-glow">
              About EG Sound and Lighting
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              15 years of bringing professional-grade production to events of all sizes,
              built on a foundation of expertise, integrity, and genuine client partnership
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Years in Business", value: "15", icon: Building2, color: "neon-cyan" },
              { label: "Team Members", value: "25+", icon: Users, color: "neon-green" },
              { label: "Satisfied Clients", value: "400+", icon: Heart, color: "neon-pink" },
              { label: "Projects Completed", value: "850+", icon: Award, color: "neon-orange" }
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
            <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid mb-8">
              <TabsTrigger value="story" className="flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                <span className="hidden sm:inline">Our Story</span>
                <span className="sm:hidden">Story</span>
              </TabsTrigger>
              <TabsTrigger value="team" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">Our Team</span>
                <span className="sm:hidden">Team</span>
              </TabsTrigger>
              <TabsTrigger value="values" className="flex items-center gap-2">
                <Heart className="h-4 w-4" />
                <span className="hidden sm:inline">Values & Mission</span>
                <span className="sm:hidden">Values</span>
              </TabsTrigger>
            </TabsList>

            {/* Company Story Tab */}
            <TabsContent value="story" className="mt-0">
              <CompanyStory />
            </TabsContent>

            {/* Team Tab */}
            <TabsContent value="team" className="mt-0">
              <TeamMembers />
            </TabsContent>

            {/* Values & Mission Tab */}
            <TabsContent value="values" className="mt-0">
              <ValuesMission />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 border-t border-neon-green/20 bg-gradient-to-b from-transparent to-neon-green/5">
        <div className="container mx-auto">
          <Card className="border-2 border-neon-purple/30 bg-gradient-to-br from-neon-purple/10 to-transparent">
            <div className="p-12">
              <div className="text-center space-y-6 mb-12">
                <Star className="h-16 w-16 text-neon-purple mx-auto" />
                <h2 className="text-4xl font-bold text-white">
                  Why Clients Choose Us
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  What sets us apart in a competitive industry
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
                {[
                  {
                    title: 'Touring-Quality Standards',
                    description: 'We bring the same professional approach to your event that national tours demand',
                    icon: Award,
                    color: 'neon-green',
                    stats: '15+ years professional experience'
                  },
                  {
                    title: 'True Partnership',
                    description: 'We\'re invested in your success with long-term relationships, not one-off transactions',
                    icon: Heart,
                    color: 'neon-pink',
                    stats: '85% repeat client rate'
                  },
                  {
                    title: 'Proven Reliability',
                    description: 'Redundant systems, experienced crew, and meticulous planning ensure success',
                    icon: Target,
                    color: 'neon-cyan',
                    stats: '99.2% on-time delivery'
                  },
                  {
                    title: 'Expert Team',
                    description: '25+ certified professionals with 200+ years combined experience',
                    icon: Users,
                    color: 'neon-orange',
                    stats: '75+ industry certifications'
                  },
                  {
                    title: 'Premier Equipment',
                    description: 'Same gear used by touring professionals and major venues worldwide',
                    icon: Award,
                    color: 'neon-purple',
                    stats: '$2M+ equipment inventory'
                  },
                  {
                    title: 'Outstanding Results',
                    description: 'Measurable satisfaction and performance that proves our commitment',
                    icon: TrendingUp,
                    color: 'neon-green',
                    stats: '98% client satisfaction'
                  }
                ].map((reason, idx) => {
                  const Icon = reason.icon

                  return (
                    <Card key={idx} className="border-2 border-gray-800 bg-gray-900">
                      <div className="p-6 space-y-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-${reason.color}/10`}>
                          <Icon className={`h-6 w-6 text-${reason.color}`} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white mb-2">{reason.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">{reason.description}</p>
                          <Badge variant="outline" className={`text-xs text-${reason.color} border-${reason.color}/30`}>
                            {reason.stats}
                          </Badge>
                        </div>
                      </div>
                    </Card>
                  )
                })}
              </div>

              <div className="text-center">
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  These aren't just marketing claims—they're measurable outcomes that demonstrate
                  our commitment to excellence on every project
                </p>
                <Button size="lg" className="bg-neon-purple hover:bg-neon-purple/90 text-black">
                  See Our Work
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Client Testimonial Highlight */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <Card className="border-2 border-neon-orange/30 bg-gradient-to-br from-neon-orange/10 to-transparent">
            <div className="p-12 text-center space-y-6">
              <div className="flex justify-center mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-8 w-8 fill-neon-orange text-neon-orange" />
                ))}
              </div>
              <blockquote className="text-2xl md:text-3xl font-medium text-white italic max-w-3xl mx-auto">
                "EG Sound and Lighting doesn't just provide equipment—they become partners invested
                in your success. Five years later, I can't imagine working with anyone else."
              </blockquote>
              <div className="text-muted-foreground">
                <p className="font-semibold text-white">Jennifer Martinez</p>
                <p>Event Director, TechVision Global</p>
                <Badge variant="outline" className="mt-2 text-neon-orange border-neon-orange/30">
                  12 Projects • 5 Year Partnership
                </Badge>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <Card className="border-2 border-neon-green/30 bg-gradient-to-br from-neon-green/10 to-transparent">
            <div className="p-12 text-center space-y-6">
              <Heart className="h-16 w-16 text-neon-green mx-auto" />
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Let's Start a Conversation
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Whether you're planning a single event or looking for a long-term production partner,
                we'd love to learn about your needs and see if we're the right fit
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="bg-neon-green hover:bg-neon-green/90 text-black text-lg px-8">
                  <Mail className="h-5 w-5 mr-2" />
                  Contact Us
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  View Our Portfolio
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-gray-800">
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">📞</div>
                  <h3 className="text-lg font-bold text-neon-green">Free Consultation</h3>
                  <p className="text-sm text-muted-foreground">
                    No-pressure discussion about your specific needs
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">💰</div>
                  <h3 className="text-lg font-bold text-neon-cyan">Transparent Pricing</h3>
                  <p className="text-sm text-muted-foreground">
                    Clear quotes with detailed scope of work
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">🤝</div>
                  <h3 className="text-lg font-bold text-neon-purple">Honest Guidance</h3>
                  <p className="text-sm text-muted-foreground">
                    We'll tell you if we're not the right fit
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
