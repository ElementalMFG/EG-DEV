/**
 * Brands & Manufacturers Page
 * PHASE3.4: Showcase partner brands and equipment organized by category
 * Target: Build credibility through manufacturer relationships
 */

'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BrandPartners } from '@/components/public/brand-partners'
import { EquipmentByCategory } from '@/components/public/equipment-by-category'
import {
  Star,
  Package,
  ShoppingBag,
  Award,
  ArrowRight,
  Building2
} from 'lucide-react'

export default function BrandsPage() {
  const [activeTab, setActiveTab] = useState('partners')

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 border-b border-neon-cyan/20">
        <div className="container mx-auto">
          <div className="text-center space-y-6 mb-8">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-neon bg-clip-text text-transparent animate-glow">
              Premium Brands & Equipment
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We exclusively partner with the world's leading audio, lighting, and video manufacturers
              to deliver professional-grade equipment for your events and installations
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Partner Brands", value: "30+", icon: Building2, color: "neon-cyan" },
              { label: "Equipment Items", value: "1000+", icon: Package, color: "neon-green" },
              { label: "Premier Partners", value: "12", icon: Star, color: "neon-orange" },
              { label: "Product Categories", value: "50+", icon: ShoppingBag, color: "neon-purple" }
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
            <TabsList className="grid w-full grid-cols-2 lg:w-auto lg:inline-grid mb-8">
              <TabsTrigger value="partners" className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                <span className="hidden sm:inline">Partner Brands</span>
                <span className="sm:hidden">Brands</span>
              </TabsTrigger>
              <TabsTrigger value="categories" className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                <span className="hidden sm:inline">Equipment by Category</span>
                <span className="sm:hidden">Categories</span>
              </TabsTrigger>
            </TabsList>

            {/* Partner Brands Tab */}
            <TabsContent value="partners" className="mt-0">
              <BrandPartners />
            </TabsContent>

            {/* Equipment by Category Tab */}
            <TabsContent value="categories" className="mt-0">
              <EquipmentByCategory />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Trust Indicators Section */}
      <section className="py-16 px-4 border-t border-neon-cyan/20 bg-gradient-to-b from-transparent to-neon-cyan/5">
        <div className="container mx-auto">
          <Card className="border-2 border-neon-green/30 bg-gradient-to-br from-neon-green/10 to-transparent">
            <div className="p-12">
              <div className="text-center space-y-6 mb-12">
                <Award className="h-16 w-16 text-neon-green mx-auto" />
                <h2 className="text-4xl font-bold text-white">
                  Why Equipment Quality Matters
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  We invest in the best brands because your event deserves nothing less than professional-grade performance
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-4 mb-12">
                {[
                  {
                    title: 'Reliability',
                    description: 'Industry-proven equipment with <1% failure rates',
                    color: 'neon-green'
                  },
                  {
                    title: 'Performance',
                    description: 'Professional quality that meets touring standards',
                    color: 'neon-cyan'
                  },
                  {
                    title: 'Support',
                    description: 'Direct manufacturer technical support available',
                    color: 'neon-purple'
                  },
                  {
                    title: 'Innovation',
                    description: 'Latest technology and feature updates',
                    color: 'neon-orange'
                  }
                ].map((benefit, idx) => (
                  <div key={idx} className="text-center space-y-4">
                    <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center bg-${benefit.color}/10`}>
                      <div className={`text-3xl font-bold text-${benefit.color}`}>
                        {idx + 1}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-white">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                ))}
              </div>

              <div className="text-center space-y-6">
                <h3 className="text-2xl font-bold text-white">
                  Authorized Dealer & Premier Partner Status
                </h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Our premier partnership status with leading manufacturers ensures you receive genuine equipment,
                  full warranty coverage, and access to the latest products and technology
                </p>
                <div className="flex flex-wrap gap-3 justify-center pt-4">
                  {[
                    'Authorized L-Acoustics Rental',
                    'Yamaha Commercial Audio Partner',
                    'Shure Authorized Dealer',
                    'ETC Dealer Network',
                    'QSC Authorized Partner'
                  ].map((cert, idx) => (
                    <Badge key={idx} variant="outline" className="text-neon-green border-neon-green/30 py-2 px-4">
                      <Award className="h-3 w-3 mr-2" />
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <Card className="border-2 border-neon-cyan/30 bg-gradient-to-br from-neon-cyan/10 to-transparent">
            <div className="p-12 text-center space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Ready to Experience Premium Equipment?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Browse our full equipment catalog to see every item we have available,
                or contact us to discuss which brands and models are best for your specific needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="bg-neon-cyan hover:bg-neon-cyan/90 text-black text-lg px-8">
                  View Full Equipment Catalog
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Speak with Equipment Specialist
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-gray-800">
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">✓</div>
                  <h3 className="text-lg font-bold text-neon-green">Genuine Equipment</h3>
                  <p className="text-sm text-muted-foreground">
                    100% authentic manufacturer equipment with full warranties
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">⚡</div>
                  <h3 className="text-lg font-bold text-neon-cyan">Latest Models</h3>
                  <p className="text-sm text-muted-foreground">
                    Access to newest releases and cutting-edge technology
                  </p>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl mb-2">🛡️</div>
                  <h3 className="text-lg font-bold text-neon-purple">Expert Support</h3>
                  <p className="text-sm text-muted-foreground">
                    Factory-trained technicians and manufacturer support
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
