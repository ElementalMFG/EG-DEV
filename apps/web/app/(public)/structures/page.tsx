/**
 * Structures & Installations Page
 * PHASE3.3: Showcase stage structures, truss systems, and custom installations
 * Target: Demonstrate structural capabilities and installation expertise
 */

'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { StageStructures } from '@/components/public/stage-structures'
import { TrussSystems } from '@/components/public/truss-systems'
import { CustomInstallations } from '@/components/public/custom-installations'
import {
  Box,
  Network,
  Building2,
  Shield,
  TrendingUp,
  Users,
  ArrowRight
} from 'lucide-react'

export default function StructuresPage() {
  const [activeTab, setActiveTab] = useState('stages')

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 border-b border-neon-green/20">
        <div className="container mx-auto">
          <div className="text-center space-y-6 mb-8">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-neon bg-clip-text text-transparent animate-glow">
              Structures & Installations
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional stage platforms, truss systems, rigging, and custom AV installations
              with safety certifications and expert installation services
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Safety Certified", value: "100%", icon: Shield, color: "neon-green" },
              { label: "Installations", value: "200+", icon: Building2, color: "neon-cyan" },
              { label: "Years Experience", value: "15+", icon: TrendingUp, color: "neon-purple" },
              { label: "Certified Crew", value: "25+", icon: Users, color: "neon-orange" }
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
              <TabsTrigger value="stages" className="flex items-center gap-2">
                <Box className="h-4 w-4" />
                <span className="hidden sm:inline">Stage Systems</span>
              </TabsTrigger>
              <TabsTrigger value="truss" className="flex items-center gap-2">
                <Network className="h-4 w-4" />
                <span className="hidden sm:inline">Truss & Rigging</span>
              </TabsTrigger>
              <TabsTrigger value="installations" className="flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                <span className="hidden sm:inline">Custom Installations</span>
              </TabsTrigger>
            </TabsList>

            {/* Stage Systems Tab */}
            <TabsContent value="stages" className="mt-0">
              <StageStructures />
            </TabsContent>

            {/* Truss & Rigging Tab */}
            <TabsContent value="truss" className="mt-0">
              <TrussSystems />
            </TabsContent>

            {/* Custom Installations Tab */}
            <TabsContent value="installations" className="mt-0">
              <CustomInstallations />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Safety & Certification Section */}
      <section className="py-16 px-4 border-t border-neon-green/20 bg-gradient-to-b from-transparent to-neon-green/5">
        <div className="container mx-auto">
          <Card className="border-2 border-neon-orange/30 bg-gradient-to-br from-neon-orange/10 to-transparent">
            <div className="p-12">
              <div className="text-center space-y-6 mb-12">
                <Shield className="h-16 w-16 text-neon-orange mx-auto" />
                <h2 className="text-4xl font-bold text-white">
                  Safety & Certification
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  All structural installations meet or exceed industry safety standards
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-3 mb-12">
                {[
                  {
                    title: 'TÜV Certified Equipment',
                    description: 'All truss and rigging equipment is TÜV or safety certified',
                    items: ['Load rated components', 'Regular safety inspections', 'Certified test reports']
                  },
                  {
                    title: 'Professional Installation',
                    description: 'Certified technicians with extensive training and experience',
                    items: ['ETCP certified riggers', 'Professional engineers', 'Comprehensive insurance']
                  },
                  {
                    title: 'Safety Documentation',
                    description: 'Complete documentation for every installation',
                    items: ['Load calculations', 'Safety inspections', 'As-built drawings']
                  }
                ].map((cert, idx) => (
                  <Card key={idx} className="border-2 border-gray-800 bg-gray-900">
                    <div className="p-6 space-y-4">
                      <h3 className="text-lg font-bold text-neon-green">{cert.title}</h3>
                      <p className="text-sm text-muted-foreground">{cert.description}</p>
                      <ul className="space-y-2">
                        {cert.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <Shield className="h-4 w-4 text-neon-green flex-shrink-0 mt-0.5" />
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
                  Questions About Safety or Specifications?
                </h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Our structural engineers and certified riggers are available to discuss your project requirements,
                  safety protocols, and provide detailed load calculations
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button size="lg" className="bg-neon-orange hover:bg-neon-orange/90 text-black">
                    Speak with an Engineer
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                  <Button size="lg" variant="outline">
                    Download Spec Sheets
                  </Button>
                </div>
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
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Plan Your Next Project
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                From portable staging to permanent installations, we have the expertise and equipment
                to bring your vision to life safely and professionally
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="bg-neon-green hover:bg-neon-green/90 text-black text-lg px-8">
                  Get Project Quote
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  View Past Projects
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-gray-800">
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">✓</div>
                  <h3 className="text-lg font-bold text-neon-green">Fully Insured</h3>
                  <p className="text-sm text-muted-foreground">
                    $5M liability coverage on all installations
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">🛡️</div>
                  <h3 className="text-lg font-bold text-neon-cyan">Safety Certified</h3>
                  <p className="text-sm text-muted-foreground">
                    TÜV certified equipment and ETCP riggers
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">⚙️</div>
                  <h3 className="text-lg font-bold text-neon-purple">Expert Team</h3>
                  <p className="text-sm text-muted-foreground">
                    15+ years structural installation experience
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
