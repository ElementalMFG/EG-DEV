'use client'

import * as React from "react"
import dynamic from "next/dynamic"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { ChevronDown, Play, Volume2, Zap } from "lucide-react"
import { useAuth } from "@/lib/auth/auth-provider"
import Link from "next/link"

// Dynamically import 3D scene with SSR disabled to avoid React reconciler errors
const Hero3DScene = dynamic(() => import("./Hero3DScene").then(mod => mod.Hero3DScene), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="animate-pulse text-neon-green text-sm font-bold opacity-50">Loading 3D...</div>
    </div>
  )
})

interface HeroBlockProps {
  className?: string
  variant?: 'default' | 'audio' | 'lighting' | 'stage'
  showVideo?: boolean
  show3D?: boolean
}

const variantConfig = {
  default: {
    gradient: 'gradient-neon',
    accent: 'neon-green',
    icon: Zap,
    title: 'Professional A/V Solutions',
    subtitle: 'Cutting-edge audio, lighting, and stage equipment'
  },
  audio: {
    gradient: 'gradient-audio',
    accent: 'neon-purple',
    icon: Volume2,
    title: 'Premium Audio Equipment',
    subtitle: 'Crystal-clear sound for any venue'
  },
  lighting: {
    gradient: 'gradient-lighting',
    accent: 'neon-orange',
    icon: Zap,
    title: 'Professional Lighting Systems',
    subtitle: 'Illuminate your events with stunning visuals'
  },
  stage: {
    gradient: 'gradient-neon',
    accent: 'neon-blue',
    icon: Play,
    title: 'Complete Stage Solutions',
    subtitle: 'Everything you need for the perfect performance'
  }
}

// Three.js scene has been moved to Hero3DScene.tsx to prevent React reconciler errors
// The scene is now lazy-loaded only after React is fully initialized client-side

export function HeroBlock({
  className,
  variant = 'default',
  showVideo = false,
  show3D = true
}: HeroBlockProps) {
  const [isLoaded, setIsLoaded] = React.useState(false)
  const { user, customer } = useAuth()
  const config = variantConfig[variant]
  const IconComponent = config.icon

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className={cn(
      "relative min-h-screen flex items-center justify-center overflow-hidden",
      "bg-mesh-dark",
      className
    )}>
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className={cn(
              "absolute w-1 h-1 rounded-full",
              `bg-${config.accent}`
            )}
            animate={{
              y: [-20, -100],
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeOut"
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* 3D Scene Background - Temporarily disabled to prevent React reconciler errors */}
      {false && show3D && (
        <div className="absolute inset-0 opacity-30">
          <Hero3DScene variant={variant} />
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 50 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-8"
        >
          {/* Header Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <Badge
              variant="outline"
              className={cn(
                "px-6 py-2 text-sm font-semibold border-2 animate-pulse-neon",
                `border-${config.accent} text-${config.accent}`
              )}
            >
              <IconComponent className="w-4 h-4 mr-2" />
              Professional Grade Equipment
            </Badge>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className={cn(
              "text-6xl md:text-8xl lg:text-9xl font-black leading-none",
              `bg-${config.gradient} bg-clip-text text-transparent`,
              "animate-glow"
            )}
          >
            EG SOUND
            <br />
            <span className="text-white">& LIGHTING</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium"
          >
            {config.subtitle}
          </motion.p>

          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {['Professional Grade', '24/7 Support', 'Nationwide Delivery', 'Expert Installation'].map((feature, index) => (
              <Card key={feature} className={cn(
                "px-4 py-2 border-2 bg-card/50 backdrop-blur-sm",
                `border-${config.accent}/30 hover:border-${config.accent}/60`,
                "hover:shadow-professional transition-all duration-300"
              )}>
                <span className="text-sm font-medium">{feature}</span>
              </Card>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            {user && customer ? (
              // Logged in users see dashboard and equipment links
              <>
                <Button
                  size="lg"
                  variant={variant === 'audio' ? 'audio' : variant === 'lighting' ? 'lighting' : 'neon'}
                  className="px-8 py-4 text-lg font-bold animate-pulse-neon hover:scale-105 transition-transform"
                  asChild
                >
                  <Link href="/customer/dashboard">Go to Dashboard</Link>
                </Button>
                <Button
                  size="lg"
                  variant="neon-outline"
                  className="px-8 py-4 text-lg font-bold hover:scale-105 transition-transform"
                  asChild
                >
                  <Link href="/equipment">Browse Equipment</Link>
                </Button>
              </>
            ) : (
              // Non-logged in users see signup and explore links
              <>
                <Button
                  size="lg"
                  variant={variant === 'audio' ? 'audio' : variant === 'lighting' ? 'lighting' : 'neon'}
                  className="px-8 py-4 text-lg font-bold animate-pulse-neon hover:scale-105 transition-transform"
                  asChild
                >
                  <Link href="/signup">Get Started</Link>
                </Button>
                <Button
                  size="lg"
                  variant="neon-outline"
                  className="px-8 py-4 text-lg font-bold hover:scale-105 transition-transform"
                  asChild
                >
                  <Link href="/equipment">Explore Equipment</Link>
                </Button>
              </>
            )}
            {showVideo && (
              <Button
                size="lg"
                variant="ghost"
                className={cn(
                  "px-8 py-4 text-lg font-bold hover:scale-105 transition-transform",
                  `hover:text-${config.accent}`
                )}
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            )}
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {[
              { number: '10K+', label: 'Events Powered' },
              { number: '500+', label: 'Happy Clients' },
              { number: '24/7', label: 'Support Available' },
              { number: '99.9%', label: 'Uptime Guarantee' }
            ].map((stat, index) => (
              <Card key={stat.label} className={cn(
                "p-6 text-center bg-card/30 backdrop-blur-sm border-2",
                `border-${config.accent}/20 hover:border-${config.accent}/50`,
                "hover:shadow-elevated transition-all duration-300 group"
              )}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className={cn(
                    "text-3xl font-black mb-2 group-hover:animate-glow",
                    `text-${config.accent}`
                  )}>
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              </Card>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className={cn(
              "p-2 rounded-full border-2 cursor-pointer",
              `border-${config.accent}/50 hover:border-${config.accent}`,
              "transition-colors duration-300"
            )}
          >
            <ChevronDown className={cn("w-6 h-6", `text-${config.accent}`)} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}