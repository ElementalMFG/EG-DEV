/**
 * Projects & Portfolio Page
 * PHASE3.5: Showcase past projects, case studies, and client success stories
 * Target: Build credibility and demonstrate capabilities through proven results
 */

'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ProjectGallery } from '@/components/public/project-gallery'
import { CaseStudies } from '@/components/public/case-studies'
import { ClientSuccessStories } from '@/components/public/client-success-stories'
import {
  FolderOpen,
  FileText,
  Users,
  Award,
  TrendingUp,
  Star,
  Target,
  ArrowRight
} from 'lucide-react'

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState('gallery')

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 border-b border-neon-purple/20">
        <div className="container mx-auto">
          <div className="text-center space-y-6 mb-8">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-neon bg-clip-text text-transparent animate-glow">
              Projects & Portfolio
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our proven track record of successful events, permanent installations,
              and long-term client partnerships across diverse industries
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Completed Projects", value: "850+", icon: FolderOpen, color: "neon-purple" },
              { label: "Case Studies", value: "125+", icon: FileText, color: "neon-cyan" },
              { label: "Satisfied Clients", value: "400+", icon: Users, color: "neon-green" },
              { label: "Average Rating", value: "4.9/5", icon: Star, color: "neon-orange" }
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
              <TabsTrigger value="gallery" className="flex items-center gap-2">
                <FolderOpen className="h-4 w-4" />
                <span className="hidden sm:inline">Project Gallery</span>
                <span className="sm:hidden">Gallery</span>
              </TabsTrigger>
              <TabsTrigger value="case-studies" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">Case Studies</span>
                <span className="sm:hidden">Studies</span>
              </TabsTrigger>
              <TabsTrigger value="success-stories" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">Client Stories</span>
                <span className="sm:hidden">Clients</span>
              </TabsTrigger>
            </TabsList>

            {/* Project Gallery Tab */}
            <TabsContent value="gallery" className="mt-0">
              <ProjectGallery />
            </TabsContent>

            {/* Case Studies Tab */}
            <TabsContent value="case-studies" className="mt-0">
              <CaseStudies />
            </TabsContent>

            {/* Success Stories Tab */}
            <TabsContent value="success-stories" className="mt-0">
              <ClientSuccessStories />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Why Our Projects Succeed Section */}
      <section className="py-16 px-4 border-t border-neon-purple/20 bg-gradient-to-b from-transparent to-neon-purple/5">
        <div className="container mx-auto">
          <Card className="border-2 border-neon-cyan/30 bg-gradient-to-br from-neon-cyan/10 to-transparent">
            <div className="p-12">
              <div className="text-center space-y-6 mb-12">
                <Target className="h-16 w-16 text-neon-cyan mx-auto" />
                <h2 className="text-4xl font-bold text-white">
                  Why Our Projects Succeed
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Our proven methodology ensures consistent, exceptional results across every project type and scale
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-3 mb-12">
                {[
                  {
                    title: 'Strategic Planning',
                    description: 'Comprehensive project planning with detailed technical specifications and contingency systems',
                    items: [
                      'Site surveys and acoustic analysis',
                      'Custom system design and CAD drawings',
                      'Risk assessment and backup plans',
                      'Timeline and milestone management'
                    ],
                    color: 'neon-green'
                  },
                  {
                    title: 'Expert Execution',
                    description: 'Professional teams with decades of combined experience in event production and installations',
                    items: [
                      'Certified technicians and engineers',
                      'Industry-standard best practices',
                      'Quality control at every stage',
                      'Real-time problem solving'
                    ],
                    color: 'neon-cyan'
                  },
                  {
                    title: 'Continuous Partnership',
                    description: 'Long-term relationships built on trust, communication, and consistent delivery',
                    items: [
                      'Dedicated account management',
                      'Proactive maintenance and support',
                      'Regular performance reviews',
                      'Growth-oriented consultation'
                    ],
                    color: 'neon-purple'
                  }
                ].map((methodology, idx) => (
                  <Card key={idx} className="border-2 border-gray-800 bg-gray-900">
                    <div className="p-6 space-y-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-${methodology.color}/10`}>
                        <div className={`text-2xl font-bold text-${methodology.color}`}>{idx + 1}</div>
                      </div>
                      <h3 className={`text-lg font-bold text-${methodology.color}`}>{methodology.title}</h3>
                      <p className="text-sm text-muted-foreground">{methodology.description}</p>
                      <ul className="space-y-2">
                        {methodology.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <Award className={`h-4 w-4 text-${methodology.color} flex-shrink-0 mt-0.5`} />
                            <span className="text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="text-center space-y-6">
                <h3 className="text-2xl font-bold text-white">
                  Results That Speak for Themselves
                </h3>
                <div className="grid gap-6 md:grid-cols-4 pt-4">
                  {[
                    { label: 'Client Satisfaction', value: '98%', color: 'neon-green' },
                    { label: 'Projects On Time', value: '99.2%', color: 'neon-cyan' },
                    { label: 'Repeat Clients', value: '85%', color: 'neon-purple' },
                    { label: 'Referral Rate', value: '65%', color: 'neon-orange' }
                  ].map((result, idx) => (
                    <div key={idx} className="text-center space-y-2">
                      <div className={`text-4xl font-bold text-${result.color}`}>{result.value}</div>
                      <div className="text-sm text-muted-foreground">{result.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Industry Recognition */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <Card className="border-2 border-neon-orange/20 bg-gradient-to-br from-neon-orange/5 to-transparent">
            <div className="p-8">
              <div className="text-center space-y-4 mb-8">
                <Award className="h-12 w-12 text-neon-orange mx-auto" />
                <h3 className="text-2xl font-bold text-white">Industry Recognition & Achievements</h3>
              </div>
              <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
                {[
                  'L-Acoustics Certified',
                  'Yamaha Commercial Partner',
                  'ETC Dealer Network',
                  '15+ Years Excellence',
                  'ETCP Certified Riggers',
                  '$5M Insurance Coverage'
                ].map((achievement, idx) => (
                  <Badge key={idx} variant="outline" className="justify-center py-3 text-neon-orange border-neon-orange/30">
                    <Award className="h-3 w-3 mr-2" />
                    {achievement}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <Card className="border-2 border-neon-purple/30 bg-gradient-to-br from-neon-purple/10 to-transparent">
            <div className="p-12 text-center space-y-6">
              <TrendingUp className="h-16 w-16 text-neon-purple mx-auto" />
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Let's Create Your Success Story
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Whether you're planning a single event or need a long-term production partner,
                we bring the same commitment to excellence that's made our clients successful
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="bg-neon-purple hover:bg-neon-purple/90 text-black text-lg px-8">
                  Start Your Project
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Schedule Consultation
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-gray-800">
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">🎯</div>
                  <h3 className="text-lg font-bold text-neon-green">Proven Results</h3>
                  <p className="text-sm text-muted-foreground">
                    850+ successful projects across all event types
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">🤝</div>
                  <h3 className="text-lg font-bold text-neon-cyan">Long-term Partnerships</h3>
                  <p className="text-sm text-muted-foreground">
                    85% of clients return for multiple projects
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">⭐</div>
                  <h3 className="text-lg font-bold text-neon-orange">Client Satisfaction</h3>
                  <p className="text-sm text-muted-foreground">
                    4.9/5 average rating with 98% satisfaction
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
