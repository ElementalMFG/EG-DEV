/**
 * Equipment & Services Unified Page
 * PHASE3.1: Complete equipment catalog + services + packages in unified interface
 * Target: One-stop shop for all rental and service needs
 */

'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { ServicesTab } from '@/components/public/services-tab'
import { PackagesTab } from '@/components/public/packages-tab'
import {
  Package,
  Wrench,
  Star,
  Users,
  ShieldCheck
} from 'lucide-react'

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState('services')

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 border-b border-neon-green/20">
        <div className="container mx-auto">
          <div className="text-center space-y-6 mb-8">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-neon bg-clip-text text-transparent animate-glow">
              Services & Packages
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional event production, technical support, and turnkey packages for any scale.
              Expert technicians and comprehensive support.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Expert Techs", value: "20+", icon: Users, color: "neon-green" },
              { label: "Service Options", value: "12", icon: Wrench, color: "neon-cyan" },
              { label: "Package Deals", value: "15+", icon: Package, color: "neon-purple" },
              { label: "Certified Pros", value: "100%", icon: ShieldCheck, color: "neon-orange" }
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
            <div className="flex items-center justify-center mb-8">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="services" className="flex items-center justify-center gap-2">
                  <Wrench className="h-4 w-4" />
                  <span>Services</span>
                </TabsTrigger>
                <TabsTrigger value="packages" className="flex items-center justify-center gap-2">
                  <Package className="h-4 w-4" />
                  <span>Turnkey Packages</span>
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Services Tab */}
            <TabsContent value="services" className="mt-0">
              <ServicesTab />
            </TabsContent>

            {/* Packages Tab */}
            <TabsContent value="packages" className="mt-0">
              <PackagesTab />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 px-4 border-t border-neon-green/20 bg-gradient-to-b from-transparent to-neon-green/5">
        <div className="container mx-auto">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center space-y-3">
              <div className="text-4xl mb-2">✓</div>
              <h3 className="text-xl font-bold text-neon-green">Guaranteed Excellence</h3>
              <p className="text-sm text-muted-foreground">
                All services are backed by our professional guarantee.
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="text-4xl mb-2">⚡</div>
              <h3 className="text-xl font-bold text-neon-cyan">Rapid Deployment</h3>
              <p className="text-sm text-muted-foreground">
                Our packages are designed for fast setup and strike.
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="text-4xl mb-2">🛡️</div>
              <h3 className="text-xl font-bold text-neon-purple">Fully Insured</h3>
              <p className="text-sm text-muted-foreground">
                Comprehensive insurance coverage for all production elements.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
