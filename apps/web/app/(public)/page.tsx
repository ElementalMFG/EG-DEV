'use client'

import dynamic from 'next/dynamic'
import { SupabaseTest } from '@/components/debug/SupabaseTest'
import { useAuth } from '@/lib/auth/auth-provider'
import Link from 'next/link'

// ✅ CORRECT FIX: Dynamic import with ssr:false in Client Component prevents Three.js server execution
const HeroBlock = dynamic(
  () => import('@/components/blocks/hero-block').then(mod => ({ default: mod.HeroBlock })),
  {
    ssr: false,
    loading: () => (
      <div className="relative min-h-screen flex items-center justify-center bg-mesh-dark">
        <div className="animate-pulse text-neon-green text-2xl font-bold">Loading 3D Experience...</div>
      </div>
    )
  }
)

export default function HomePage() {
  const { user, customer } = useAuth()

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "EG Sound & Lighting",
            "description": "Professional audio, lighting, and stage equipment sales, rentals, and custom installations",
            "url": "https://egsoundlighting.com",
            "logo": "https://egsoundlighting.com/logo.png",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+1-555-0123",
              "contactType": "customer service"
            },
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "123 Professional Drive",
              "addressLocality": "Audio City",
              "addressRegion": "AC",
              "postalCode": "12345",
              "addressCountry": "US"
            },
            "sameAs": [
              "https://facebook.com/egsoundlighting",
              "https://instagram.com/egsoundlighting",
              "https://linkedin.com/company/egsoundlighting"
            ],
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Audio Visual Equipment",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Product",
                    "name": "Professional Audio Equipment",
                    "category": "Audio Equipment"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Product",
                    "name": "Lighting Systems",
                    "category": "Lighting Equipment"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Product",
                    "name": "Stage Equipment",
                    "category": "Stage Equipment"
                  }
                }
              ]
            }
          })
        }}
      />

      {/* Hero Section - Story 9.1 */}
      <HeroBlock
        variant="default"
        show3D={true}
        showVideo={true}
        className="relative z-10"
      />

      {/* Equipment Showcase Preview - Links to Story 4.1 */}
      <section className="py-24 px-4 relative">
        <div className="container mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-neon bg-clip-text text-transparent">
              Professional Equipment Catalog
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Browse our comprehensive catalog of audio, lighting, and stage equipment
            </p>
          </div>

          {/* Quick Equipment Categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              {
                name: "Audio",
                icon: "🎵",
                href: "/equipment?category=audio-systems",
                gradient: "gradient-audio"
              },
              {
                name: "Lighting",
                icon: "💡",
                href: "/equipment?category=lighting",
                gradient: "gradient-lighting"
              },
              {
                name: "Staging",
                icon: "🎭",
                href: "/equipment?category=staging",
                gradient: "gradient-neon"
              },
              {
                name: "Video",
                icon: "📽️",
                href: "/equipment?category=video-equipment",
                gradient: "gradient-audio"
              },
              {
                name: "Effects",
                icon: "✨",
                href: "/equipment?category=effects",
                gradient: "gradient-neon"
              },
              {
                name: "Rigging",
                icon: "🏗️",
                href: "/equipment?category=rigging",
                gradient: "gradient-lighting"
              }
            ].map((category, index) => (
              <a
                key={category.name}
                href={category.href}
                className={`group p-4 rounded-xl border-2 border-neon-green/20 bg-${category.gradient} bg-opacity-10 hover:border-neon-green/60 transition-all duration-300 hover:scale-105 hover:shadow-neon-green`}
              >
                <div className="text-3xl mb-2">{category.icon}</div>
                <h3 className="text-sm font-bold group-hover:text-neon-green transition-colors">
                  {category.name}
                </h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 px-4 border-t border-neon-green/20">
        <div className="container mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-audio bg-clip-text text-transparent">
              Professional Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Full-service audio/visual solutions for any event or installation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Equipment Rentals",
                description: "Professional gear for events, productions, and installations",
                icon: "📦",
                href: "/services#rentals"
              },
              {
                title: "Custom Installations",
                description: "Permanent audio/visual systems for venues and facilities",
                icon: "🔧",
                href: "/services#installations"
              },
              {
                title: "Event Production",
                description: "Complete technical production services for any event",
                icon: "🎬",
                href: "/services#production"
              }
            ].map((service) => (
              <a
                key={service.title}
                href={service.href}
                className="group p-8 rounded-xl border-2 border-neon-purple/20 bg-gradient-to-br from-gray-900 to-black hover:border-neon-purple/60 transition-all duration-300 hover:scale-105"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-neon-purple transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">{service.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Status */}
      <section className="py-24 px-4 border-t border-neon-green/20">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-lighting bg-clip-text text-transparent">
              Live System Status
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real-time integration with Supabase, AI systems, and professional equipment databases
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <SupabaseTest />
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 px-4 border-t border-neon-green/20">
        <div className="container mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold">
            {user && customer ? 'Welcome Back!' : 'Ready to Get Started?'}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {user && customer
              ? `Hi ${customer.first_name}, manage your equipment rentals and orders from your dashboard`
              : 'Experience the future of professional audio/visual equipment management'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            {user && customer ? (
              <>
                <Link
                  href="/customer/dashboard"
                  className="inline-flex items-center px-8 py-4 bg-gradient-neon text-black font-bold rounded-lg hover:scale-105 transition-transform animate-pulse-neon"
                >
                  Go to Dashboard
                </Link>
                <Link
                  href="/equipment"
                  className="inline-flex items-center px-8 py-4 border-2 border-neon-green text-neon-green font-bold rounded-lg hover:bg-neon-green hover:text-black transition-colors"
                >
                  Browse Equipment
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/signup"
                  className="inline-flex items-center px-8 py-4 bg-gradient-neon text-black font-bold rounded-lg hover:scale-105 transition-transform animate-pulse-neon"
                >
                  Create Account
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-8 py-4 border-2 border-neon-green text-neon-green font-bold rounded-lg hover:bg-neon-green hover:text-black transition-colors"
                >
                  Get Quote
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
