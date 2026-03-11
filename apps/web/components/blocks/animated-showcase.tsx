"use client"

import * as React from "react"
import { motion, AnimatePresence, useAnimation, useInView } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import {
  Sparkles,
  Zap,
  Play,
  Pause,
  Volume2,
  Lightbulb,
  Radio,
  Waves,
  RotateCw,
  MousePointer,
  Eye,
  Activity,
  TrendingUp,
  Star,
  Music,
  Palette,
  Settings
} from "lucide-react"

// Animation variants for different effects
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -60 }
}

const slideInLeft = {
  initial: { opacity: 0, x: -100 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 100 }
}

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 }
}

const glowPulse = {
  initial: {
    boxShadow: "0 0 0 rgba(0, 255, 136, 0)"
  },
  animate: {
    boxShadow: [
      "0 0 0 rgba(0, 255, 136, 0)",
      "0 0 20px rgba(0, 255, 136, 0.4)",
      "0 0 40px rgba(0, 255, 136, 0.6)",
      "0 0 20px rgba(0, 255, 136, 0.4)",
      "0 0 0 rgba(0, 255, 136, 0)"
    ]
  },
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut"
  }
}

const neonText = {
  initial: {
    textShadow: "0 0 0 rgba(0, 255, 136, 0)",
    color: "#ffffff"
  },
  hover: {
    textShadow: "0 0 10px rgba(0, 255, 136, 0.8)",
    color: "#00ff88",
    transition: { duration: 0.3 }
  }
}

const floatingAnimation = {
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

const rotateAnimation = {
  animate: {
    rotate: 360,
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "linear"
    }
  }
}

// Interactive animated button component
function AnimatedButton({
  children,
  variant = "default",
  size = "default",
  glowColor = "neon-green",
  onClick,
  ...props
}: any) {
  const [isPressed, setIsPressed] = React.useState(false)

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onTapStart={() => setIsPressed(true)}
      onTapCancel={() => setIsPressed(false)}
      onTap={() => setIsPressed(false)}
    >
      <Button
        variant={variant}
        size={size}
        onClick={onClick}
        className={cn(
          "relative overflow-hidden transition-all duration-300",
          `hover:shadow-${glowColor} hover:border-${glowColor}/60`,
          isPressed && "animate-pulse"
        )}
        {...props}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.6 }}
        />
        <span className="relative z-10">{children}</span>
      </Button>
    </motion.div>
  )
}

// Animated progress bar with pulsing effect
function AnimatedProgress({ value, color = "neon-green", label }: { value: number, color?: string, label?: string }) {
  const [displayValue, setDisplayValue] = React.useState(0)

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayValue(value)
    }, 100)
    return () => clearTimeout(timer)
  }, [value])

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex justify-between">
          <span className="text-sm text-white">{label}</span>
          <span className={cn("text-sm font-mono", `text-${color}`)}>{value}%</span>
        </div>
      )}
      <div className="relative">
        <Progress value={displayValue} className="h-3" />
        <motion.div
          className={cn("absolute top-0 left-0 h-full rounded-full", `bg-${color}`)}
          initial={{ width: "0%" }}
          animate={{ width: `${displayValue}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        <motion.div
          className={cn("absolute top-0 left-0 h-full w-8 rounded-full opacity-60", `bg-${color}`)}
          animate={{
            x: [`0%`, `${displayValue * 4}px`, `0%`],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </div>
  )
}

// Animated card with hover effects
function AnimatedCard({
  children,
  className,
  glowColor = "neon-green",
  delay = 0,
  ...props
}: any) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{
        y: -10,
        transition: { duration: 0.3 }
      }}
    >
      <Card
        className={cn(
          "relative overflow-hidden bg-black/95 border transition-all duration-300",
          `border-${glowColor}/20 hover:border-${glowColor}/60 hover:shadow-${glowColor}/20`,
          className
        )}
        {...props}
      >
        <motion.div
          className={cn("absolute inset-0 opacity-0", `bg-gradient-to-br from-${glowColor}/5 to-transparent`)}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="relative z-10">
          {children}
        </div>
      </Card>
    </motion.div>
  )
}

// Interactive spectrum visualizer
function SpectrumVisualizer({ isActive }: { isActive: boolean }) {
  const bars = 32
  const [heights, setHeights] = React.useState(Array(bars).fill(0))

  React.useEffect(() => {
    if (!isActive) {
      setHeights(Array(bars).fill(0))
      return
    }

    const interval = setInterval(() => {
      setHeights(prev => prev.map(() => Math.random() * 100))
    }, 100)

    return () => clearInterval(interval)
  }, [isActive])

  return (
    <div className="flex items-end justify-center gap-1 h-32 bg-black/40 rounded-lg p-4">
      {heights.map((height, index) => (
        <motion.div
          key={index}
          className="bg-gradient-to-t from-neon-green via-neon-blue to-neon-purple rounded-sm"
          style={{ width: '6px' }}
          animate={{ height: `${height}%` }}
          transition={{ duration: 0.1 }}
        />
      ))}
    </div>
  )
}

// Animated lighting fixture
function AnimatedFixture({ isActive, color = "#00ff88" }: { isActive: boolean, color?: string }) {
  return (
    <motion.div
      className="relative w-16 h-16 mx-auto"
      animate={isActive ? rotateAnimation.animate : {}}
    >
      <div className="absolute inset-0 rounded-full bg-gray-800 border-2 border-gray-600">
        <motion.div
          className="absolute inset-2 rounded-full"
          style={{ backgroundColor: color }}
          animate={isActive ? {
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.2, 0.8]
          } : { opacity: 0.1 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute inset-0 rounded-full border-2"
          style={{ borderColor: color }}
          animate={isActive ? glowPulse.animate : {}}
          transition={glowPulse.transition}
        />
      </div>
    </motion.div>
  )
}

// Interactive mixer channel
function AnimatedMixerChannel({ channelName, isActive }: { channelName: string, isActive: boolean }) {
  const [volume, setVolume] = React.useState([75])
  const [isMuted, setIsMuted] = React.useState(false)

  return (
    <AnimatedCard glowColor={isActive ? "neon-green" : "gray"} className="p-4">
      <div className="space-y-4">
        <div className="text-center">
          <motion.h3
            className="font-semibold text-white"
            variants={neonText}
            whileHover={isActive ? "hover" : "initial"}
          >
            {channelName}
          </motion.h3>
          <Badge variant={isActive ? "default" : "secondary"} className="mt-1">
            {isActive ? "ACTIVE" : "STANDBY"}
          </Badge>
        </div>

        <div className="flex justify-center">
          <Slider
            value={volume}
            onValueChange={setVolume}
            orientation="vertical"
            className="h-20 w-4"
            disabled={isMuted}
          />
        </div>

        <div className="text-center">
          <span className="text-xs font-mono text-neon-green">{volume[0]}dB</span>
        </div>

        <div className="flex justify-center">
          <AnimatedButton
            size="sm"
            variant={isMuted ? "default" : "outline"}
            onClick={() => setIsMuted(!isMuted)}
            glowColor={isMuted ? "red" : "neon-green"}
          >
            {isMuted ? "MUTED" : <Volume2 className="w-4 h-4" />}
          </AnimatedButton>
        </div>

        {/* Level meters */}
        <div className="space-y-1">
          <AnimatedProgress
            value={isActive && !isMuted ? Math.random() * 100 : 0}
            color="neon-green"
          />
          <AnimatedProgress
            value={isActive && !isMuted ? Math.random() * 100 : 0}
            color="neon-green"
          />
        </div>
      </div>
    </AnimatedCard>
  )
}

export function AnimatedShowcase() {
  const [isSystemActive, setIsSystemActive] = React.useState(false)
  const [lightingScene, setLightingScene] = React.useState("off")
  const [audioChannels, setAudioChannels] = React.useState({
    mic1: false,
    music: true,
    drums: false,
    bass: false
  })

  const lightingColors = {
    off: "#333333",
    warm: "#ff8500",
    cool: "#06b6d4",
    party: "#8b5cf6",
    concert: "#00ff88"
  }

  return (
    <div className="w-full bg-gradient-to-br from-black via-gray-900 to-black p-6 rounded-xl border border-neon-green/20">
      <div className="mb-6">
        <motion.h2
          className="text-2xl font-bold text-neon-green mb-2 flex items-center gap-3"
          variants={neonText}
          whileHover="hover"
        >
          <motion.div variants={floatingAnimation} animate="animate">
            <Sparkles className="w-6 h-6" />
          </motion.div>
          ANIMATED COMPONENT SHOWCASE
          <Badge className="bg-neon-green/20 text-neon-green border-neon-green/40">
            INTERACTIVE
          </Badge>
        </motion.h2>
        <p className="text-neon-green/60">Advanced animations and interactive elements for professional AV systems</p>
      </div>

      <Tabs defaultValue="controls" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-black/60 border border-neon-green/20">
          <TabsTrigger value="controls">Interactive Controls</TabsTrigger>
          <TabsTrigger value="visualizers">Visualizers</TabsTrigger>
          <TabsTrigger value="lighting">Lighting Effects</TabsTrigger>
          <TabsTrigger value="animations">Animations</TabsTrigger>
        </TabsList>

        <TabsContent value="controls" className="mt-6">
          <div className="space-y-6">
            {/* System Power Control */}
            <AnimatedCard glowColor="neon-green">
              <CardHeader>
                <CardTitle className="text-neon-green flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: isSystemActive ? 360 : 0 }}
                    transition={{ duration: 1 }}
                  >
                    <Zap className="w-5 h-5" />
                  </motion.div>
                  System Control
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-white">Master Power</h3>
                    <p className="text-sm text-gray-400">
                      {isSystemActive ? "All systems operational" : "System offline"}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <motion.div
                      className={cn(
                        "w-4 h-4 rounded-full",
                        isSystemActive ? "bg-neon-green" : "bg-red-500"
                      )}
                      animate={isSystemActive ? {
                        boxShadow: [
                          "0 0 0 rgba(0, 255, 136, 0)",
                          "0 0 20px rgba(0, 255, 136, 0.8)",
                          "0 0 0 rgba(0, 255, 136, 0)"
                        ]
                      } : {}}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                    <Switch
                      checked={isSystemActive}
                      onCheckedChange={setIsSystemActive}
                      className="data-[state=checked]:bg-neon-green"
                    />
                  </div>
                </div>
              </CardContent>
            </AnimatedCard>

            {/* Audio Mixer */}
            <AnimatedCard glowColor="neon-blue">
              <CardHeader>
                <CardTitle className="text-neon-blue flex items-center gap-2">
                  <Music className="w-5 h-5" />
                  Audio Mixer Channels
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <AnimatedMixerChannel
                    channelName="MIC 1"
                    isActive={isSystemActive && audioChannels.mic1}
                  />
                  <AnimatedMixerChannel
                    channelName="MUSIC"
                    isActive={isSystemActive && audioChannels.music}
                  />
                  <AnimatedMixerChannel
                    channelName="DRUMS"
                    isActive={isSystemActive && audioChannels.drums}
                  />
                  <AnimatedMixerChannel
                    channelName="BASS"
                    isActive={isSystemActive && audioChannels.bass}
                  />
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {Object.entries(audioChannels).map(([channel, active]) => (
                    <AnimatedButton
                      key={channel}
                      size="sm"
                      variant={active ? "default" : "outline"}
                      onClick={() => setAudioChannels(prev => ({ ...prev, [channel]: !prev[channel as keyof typeof prev] }))}
                      glowColor={active ? "neon-blue" : "gray"}
                      disabled={!isSystemActive}
                    >
                      {channel.toUpperCase()}
                    </AnimatedButton>
                  ))}
                </div>
              </CardContent>
            </AnimatedCard>
          </div>
        </TabsContent>

        <TabsContent value="visualizers" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatedCard glowColor="neon-green">
              <CardHeader>
                <CardTitle className="text-neon-green flex items-center gap-2">
                  <Radio className="w-5 h-5" />
                  Audio Spectrum
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SpectrumVisualizer isActive={isSystemActive && Object.values(audioChannels).some(Boolean)} />
              </CardContent>
            </AnimatedCard>

            <AnimatedCard glowColor="neon-purple">
              <CardHeader>
                <CardTitle className="text-neon-purple flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  System Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <AnimatedProgress
                  value={isSystemActive ? 73 : 0}
                  color="neon-green"
                  label="CPU Usage"
                />
                <AnimatedProgress
                  value={isSystemActive ? 58 : 0}
                  color="neon-blue"
                  label="Memory Usage"
                />
                <AnimatedProgress
                  value={isSystemActive ? 89 : 0}
                  color="neon-purple"
                  label="Network Load"
                />
                <AnimatedProgress
                  value={isSystemActive ? 45 : 0}
                  color="neon-orange"
                  label="Temperature"
                />
              </CardContent>
            </AnimatedCard>
          </div>
        </TabsContent>

        <TabsContent value="lighting" className="mt-6">
          <div className="space-y-6">
            <AnimatedCard glowColor="neon-yellow">
              <CardHeader>
                <CardTitle className="text-neon-yellow flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  Lighting Scene Control
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                  {Object.entries(lightingColors).map(([scene, color]) => (
                    <AnimatedButton
                      key={scene}
                      variant={lightingScene === scene ? "default" : "outline"}
                      onClick={() => setLightingScene(scene)}
                      glowColor={scene === "off" ? "gray" : "neon-yellow"}
                      disabled={!isSystemActive && scene !== "off"}
                      className="h-auto p-3 flex flex-col gap-2"
                    >
                      <div
                        className="w-6 h-6 rounded-full border-2 border-white/20"
                        style={{ backgroundColor: color }}
                      />
                      <span className="text-xs capitalize">{scene}</span>
                    </AnimatedButton>
                  ))}
                </div>

                <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                  {Array.from({ length: 6 }, (_, i) => (
                    <div key={i} className="text-center space-y-2">
                      <AnimatedFixture
                        isActive={isSystemActive && lightingScene !== "off"}
                        color={lightingColors[lightingScene as keyof typeof lightingColors]}
                      />
                      <p className="text-xs text-gray-400">Fixture {i + 1}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </AnimatedCard>
          </div>
        </TabsContent>

        <TabsContent value="animations" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Floating Animation */}
            <AnimatedCard glowColor="neon-green" delay={0}>
              <CardHeader>
                <CardTitle className="text-neon-green">Floating Effect</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <motion.div
                  variants={floatingAnimation}
                  animate="animate"
                  className="inline-block"
                >
                  <Eye className="w-12 h-12 text-neon-green" />
                </motion.div>
                <p className="text-sm text-gray-400 mt-2">Gentle floating motion</p>
              </CardContent>
            </AnimatedCard>

            {/* Rotation Animation */}
            <AnimatedCard glowColor="neon-blue" delay={0.1}>
              <CardHeader>
                <CardTitle className="text-neon-blue">Rotation Effect</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <motion.div
                  variants={rotateAnimation}
                  animate="animate"
                  className="inline-block"
                >
                  <RotateCw className="w-12 h-12 text-neon-blue" />
                </motion.div>
                <p className="text-sm text-gray-400 mt-2">Continuous rotation</p>
              </CardContent>
            </AnimatedCard>

            {/* Scale Pulse Animation */}
            <AnimatedCard glowColor="neon-purple" delay={0.2}>
              <CardHeader>
                <CardTitle className="text-neon-purple">Pulse Effect</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.7, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="inline-block"
                >
                  <Star className="w-12 h-12 text-neon-purple" />
                </motion.div>
                <p className="text-sm text-gray-400 mt-2">Pulsing scale animation</p>
              </CardContent>
            </AnimatedCard>

            {/* Glow Effect */}
            <AnimatedCard glowColor="neon-orange" delay={0.3}>
              <CardHeader>
                <CardTitle className="text-neon-orange">Glow Effect</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <motion.div
                  animate={glowPulse.animate}
                  transition={glowPulse.transition}
                  className="inline-block p-4 rounded-full bg-black/40"
                >
                  <Lightbulb className="w-12 h-12 text-neon-orange" />
                </motion.div>
                <p className="text-sm text-gray-400 mt-2">Glowing border effect</p>
              </CardContent>
            </AnimatedCard>

            {/* Wave Animation */}
            <AnimatedCard glowColor="neon-pink" delay={0.4}>
              <CardHeader>
                <CardTitle className="text-neon-pink">Wave Effect</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    y: [0, -5, 5, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="inline-block"
                >
                  <Waves className="w-12 h-12 text-neon-pink" />
                </motion.div>
                <p className="text-sm text-gray-400 mt-2">Wave-like motion</p>
              </CardContent>
            </AnimatedCard>

            {/* Interactive Hover */}
            <AnimatedCard glowColor="neon-yellow" delay={0.5}>
              <CardHeader>
                <CardTitle className="text-neon-yellow">Hover Interaction</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <motion.div
                  whileHover={{
                    scale: 1.2,
                    rotate: 180,
                    color: "#ffff00"
                  }}
                  transition={{ duration: 0.3 }}
                  className="inline-block cursor-pointer"
                >
                  <MousePointer className="w-12 h-12 text-neon-yellow" />
                </motion.div>
                <p className="text-sm text-gray-400 mt-2">Hover to interact</p>
              </CardContent>
            </AnimatedCard>
          </div>
        </TabsContent>
      </Tabs>

      {/* Control Panel */}
      <div className="mt-6 flex justify-center">
        <div className="flex gap-4 bg-black/60 p-4 rounded-lg border border-neon-green/20">
          <AnimatedButton
            glowColor="neon-green"
            onClick={() => setIsSystemActive(!isSystemActive)}
          >
            <Zap className="w-4 h-4 mr-2" />
            {isSystemActive ? "SHUTDOWN" : "POWER ON"}
          </AnimatedButton>
          <AnimatedButton
            variant="outline"
            glowColor="neon-blue"
          >
            <Settings className="w-4 h-4 mr-2" />
            SETTINGS
          </AnimatedButton>
          <AnimatedButton
            variant="outline"
            glowColor="neon-purple"
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            ANALYTICS
          </AnimatedButton>
        </div>
      </div>
    </div>
  )
}