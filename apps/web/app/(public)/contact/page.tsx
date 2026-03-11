/**
 * Contact Page
 * PHASE3.7: Contact form with AI routing, contact info, and FAQ
 * Target: Capture leads with intelligent routing and excellent UX
 */

'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ContactForm } from '@/components/public/contact-form'
import { ContactInfo } from '@/components/public/contact-info'
import { ContactFAQ } from '@/components/public/contact-faq'
import {
  MessageCircle,
  Sparkles,
  CheckCircle,
  Clock,
  Award
} from 'lucide-react'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 border-b border-neon-cyan/20">
        <div className="container mx-auto">
          <div className="text-center space-y-6 mb-8">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-neon bg-clip-text text-transparent animate-glow">
              Let's Talk About Your Event
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Whether you're planning a wedding, corporate event, or permanent installation,
              we're here to help bring your vision to life
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Avg Response Time", value: "< 4hrs", icon: Clock, color: "neon-cyan" },
              { label: "Client Satisfaction", value: "98%", icon: Award, color: "neon-green" },
              { label: "Same-Day Response", value: "98%", icon: CheckCircle, color: "neon-purple" },
              { label: "Free Consultations", value: "Always", icon: Sparkles, color: "neon-orange" }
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

      {/* Main Content */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Form (Takes 2 columns on large screens) */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

            {/* Right Column - Contact Info */}
            <div>
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 border-t border-neon-cyan/20 bg-gradient-to-b from-transparent to-neon-cyan/5">
        <div className="container mx-auto">
          <ContactFAQ />
        </div>
      </section>

      {/* Why Contact Us Section */}
      <section className="py-16 px-4 border-t border-neon-green/20">
        <div className="container mx-auto">
          <Card className="border-2 border-neon-green/30 bg-gradient-to-br from-neon-green/10 to-transparent">
            <div className="p-12">
              <div className="text-center space-y-6 mb-12">
                <MessageCircle className="h-16 w-16 text-neon-green mx-auto" />
                <h2 className="text-4xl font-bold text-white">
                  What Happens Next?
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Here's what you can expect after reaching out
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-4 mb-12">
                {[
                  {
                    step: '1',
                    title: 'Smart Routing',
                    description: 'Our AI system analyzes your inquiry and routes it to the most qualified team member for your specific needs',
                    icon: Sparkles,
                    color: 'neon-cyan'
                  },
                  {
                    step: '2',
                    title: 'Quick Response',
                    description: 'You\'ll hear from us within 4 hours on average, usually much sooner during business hours',
                    icon: Clock,
                    color: 'neon-green'
                  },
                  {
                    step: '3',
                    title: 'Personal Consultation',
                    description: 'We\'ll discuss your vision, requirements, and budget to understand exactly what you need',
                    icon: MessageCircle,
                    color: 'neon-purple'
                  },
                  {
                    step: '4',
                    title: 'Detailed Proposal',
                    description: 'Receive a comprehensive quote with equipment lists, pricing, and timeline for your specific event',
                    icon: CheckCircle,
                    color: 'neon-orange'
                  }
                ].map((process, idx) => {
                  const Icon = process.icon

                  return (
                    <div key={idx} className="text-center space-y-4">
                      <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center bg-${process.color}/10 border-2 border-${process.color}/30`}>
                        <span className={`text-2xl font-bold text-${process.color}`}>{process.step}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white">{process.title}</h3>
                      <p className="text-sm text-muted-foreground">{process.description}</p>
                    </div>
                  )
                })}
              </div>

              <div className="text-center space-y-4">
                <h3 className="text-2xl font-bold text-white">No Pressure, Just Professional Guidance</h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  We believe in honest, consultative service. If we're not the right fit for your needs,
                  we'll tell you upfront. Our goal is to help you make the best decision for your event,
                  whether that's working with us or someone else.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <Card className="border-2 border-neon-purple/30 bg-gradient-to-br from-neon-purple/10 to-transparent">
            <div className="p-8">
              <div className="text-center space-y-6">
                <Badge className="bg-neon-purple text-black text-sm px-6 py-2">
                  Trusted by 400+ Clients Since 2009
                </Badge>
                <div className="grid gap-6 md:grid-cols-4">
                  {[
                    { label: 'Years in Business', value: '15+', color: 'neon-green' },
                    { label: 'Projects Completed', value: '850+', color: 'neon-cyan' },
                    { label: 'Client Satisfaction', value: '98%', color: 'neon-purple' },
                    { label: 'Repeat Client Rate', value: '85%', color: 'neon-orange' }
                  ].map((stat, idx) => (
                    <div key={idx} className="text-center">
                      <div className={`text-4xl font-bold mb-2 text-${stat.color}`}>{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
