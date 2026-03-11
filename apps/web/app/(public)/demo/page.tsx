'use client'

import { motion } from "framer-motion"
import { ProductCard } from "@/components/ui/product-card"
import { EGNavigation } from "@/components/ui/eg-navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SupabaseTest } from "@/components/debug/SupabaseTest"

const sampleProducts = [
  {
    id: 1,
    title: "Yamaha QL5 Digital Mixer",
    description: "32-channel digital mixing console with premium sound quality and advanced features for professional live sound applications.",
    price: "$4,999",
    category: "audio" as const,
    inStock: true,
    featured: true,
    image: "/api/placeholder/300/200"
  },
  {
    id: 2,
    title: "Chauvet Professional Rogue R2X Wash",
    description: "Powerful LED wash light with CMY color mixing and individual pixel control for stunning visual effects.",
    price: "$1,299",
    category: "lighting" as const,
    inStock: true,
    featured: false,
    image: "/api/placeholder/300/200"
  },
  {
    id: 3,
    title: "Pioneer CDJ-3000 Professional DJ Player",
    description: "Industry-standard DJ media player with high-resolution audio and advanced performance features.",
    price: "$2,199",
    category: "dj" as const,
    inStock: false,
    featured: false,
    image: "/api/placeholder/300/200"
  },
  {
    id: 4,
    title: "Staging Concepts Portable Stage System",
    description: "Modular aluminum stage platform system with adjustable legs and non-slip surface.",
    price: "$899",
    category: "stage" as const,
    inStock: true,
    featured: false,
    image: "/api/placeholder/300/200"
  }
]

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-mesh-dark">
      <EGNavigation />

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-neon bg-clip-text text-transparent animate-glow">
              MCP-Enhanced Components
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Showcasing high-quality UI components built with shadcn/ui MCP server integration,
              featuring neon aesthetics and professional animations.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button variant="neon" size="lg" className="animate-pulse-neon">
                Explore Components
              </Button>
              <Button variant="neon-outline" size="lg">
                View Documentation
              </Button>
              <Button variant="audio" size="lg">
                Audio Category
              </Button>
              <Button variant="lighting" size="lg">
                Lighting Category
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Component Showcase */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="space-y-12"
          >
            {/* Product Cards Section */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-center">
                Product Cards with <span className="text-neon-green">Neon Styling</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {sampleProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <ProductCard
                      title={product.title}
                      description={product.description}
                      price={product.price}
                      category={product.category}
                      image={product.image}
                      inStock={product.inStock}
                      featured={product.featured}
                      onAddToCart={() => console.log(`Adding ${product.title} to cart`)}
                      onViewDetails={() => console.log(`Viewing details for ${product.title}`)}
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Integration Status */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-center">
                MCP Server <span className="text-neon-blue">Integration Status</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="border-neon-green/30 hover:border-neon-green/60">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="w-3 h-3 bg-neon-green rounded-full animate-pulse"></span>
                      shadcn/ui MCP
                    </CardTitle>
                    <CardDescription>Component generation and styling</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      ✅ Successfully integrated with enhanced neon styling and animations
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-neon-blue/30 hover:border-neon-blue/60">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="w-3 h-3 bg-neon-blue rounded-full animate-pulse"></span>
                      Supabase MCP
                    </CardTitle>
                    <CardDescription>Database and authentication</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      🔄 Ready for database schema validation and queries
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-neon-purple/30 hover:border-neon-purple/60">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="w-3 h-3 bg-neon-purple rounded-full animate-pulse"></span>
                      Genkit MCP
                    </CardTitle>
                    <CardDescription>AI operations and workflows</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      🔄 Ready for AI-powered features and automation
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Supabase Integration Test */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-center">
                Live <span className="text-neon-orange">Supabase Integration</span>
              </h2>
              <div className="max-w-2xl mx-auto">
                <SupabaseTest />
              </div>
            </div>

            {/* Animation Showcase */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-center">
                Enhanced <span className="text-neon-yellow">Animations</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div
                  className="p-6 rounded-lg bg-gradient-neon text-black text-center font-semibold"
                  animate={{
                    scale: [1, 1.05, 1],
                    boxShadow: [
                      "0 0 20px rgba(0, 255, 136, 0.3)",
                      "0 0 40px rgba(0, 255, 136, 0.8)",
                      "0 0 20px rgba(0, 255, 136, 0.3)"
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  Pulsing Glow Effect
                </motion.div>

                <motion.div
                  className="p-6 rounded-lg bg-gradient-audio text-white text-center font-semibold"
                  animate={{
                    rotateY: [0, 180, 360]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  3D Rotation
                </motion.div>

                <motion.div
                  className="p-6 rounded-lg bg-gradient-lighting text-black text-center font-semibold"
                  animate={{
                    y: [0, -10, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  Floating Animation
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}