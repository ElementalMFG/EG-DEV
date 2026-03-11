"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import {
  Palette,
  Zap,
  Star,
  Lightbulb,
  Sparkles,
  Eye,
  Copy,
  Download,
  Code,
  Brush,
  Monitor,
  Smartphone,
  Tablet
} from "lucide-react"

const NEON_COLORS = {
  "neon-green": {
    hex: "#00ff88",
    rgb: "0, 255, 136",
    hsl: "150, 100%, 50%",
    name: "Neon Green",
    description: "Primary brand color for EG Sound & Lighting",
    usage: "Primary buttons, active states, success indicators"
  },
  "neon-blue": {
    hex: "#06b6d4",
    rgb: "6, 182, 212",
    hsl: "188, 94%, 43%",
    name: "Cyan Blue",
    description: "Secondary accent for audio equipment",
    usage: "Audio controls, secondary buttons, information"
  },
  "neon-purple": {
    hex: "#8b5cf6",
    rgb: "139, 92, 246",
    hsl: "256, 87%, 66%",
    name: "Electric Purple",
    description: "Lighting and effects accent",
    usage: "Lighting controls, special effects, premium features"
  },
  "neon-orange": {
    hex: "#ff8500",
    rgb: "255, 133, 0",
    hsl: "31, 100%, 50%",
    name: "Orange Burst",
    description: "Warning and attention color",
    usage: "Warnings, hot states, temperature indicators"
  },
  "neon-pink": {
    hex: "#ff0080",
    rgb: "255, 0, 128",
    hsl: "330, 100%, 50%",
    name: "Hot Pink",
    description: "Special events and party mode",
    usage: "Party modes, special events, entertainment features"
  },
  "neon-yellow": {
    hex: "#ffff00",
    rgb: "255, 255, 0",
    hsl: "60, 100%, 50%",
    name: "Electric Yellow",
    description: "High visibility and alerts",
    usage: "Solo buttons, high priority alerts, spotlights"
  }
}

const GLOW_EFFECTS = {
  subtle: {
    name: "Subtle Glow",
    shadow: "0 0 10px rgba(0, 255, 136, 0.3)",
    description: "Gentle glow for passive elements"
  },
  medium: {
    name: "Medium Glow",
    shadow: "0 0 20px rgba(0, 255, 136, 0.5)",
    description: "Standard glow for interactive elements"
  },
  intense: {
    name: "Intense Glow",
    shadow: "0 0 30px rgba(0, 255, 136, 0.8)",
    description: "Strong glow for active/focused states"
  },
  pulsing: {
    name: "Pulsing Glow",
    shadow: "0 0 25px rgba(0, 255, 136, 0.6)",
    description: "Animated pulsing effect"
  }
}

const GRADIENT_PATTERNS = {
  "neon-to-dark": {
    name: "Neon to Dark",
    gradient: "linear-gradient(135deg, #00ff88 0%, #000000 100%)",
    description: "Primary brand gradient"
  },
  "audio-spectrum": {
    name: "Audio Spectrum",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)",
    description: "Audio equipment gradient"
  },
  "lighting-warm": {
    name: "Lighting Warm",
    gradient: "linear-gradient(135deg, #ff8500 0%, #ffff00 100%)",
    description: "Warm lighting gradient"
  },
  "party-mode": {
    name: "Party Mode",
    gradient: "linear-gradient(45deg, #ff0080, #8b5cf6, #06b6d4, #00ff88)",
    description: "Multi-color party gradient"
  },
  "mesh-dark": {
    name: "Mesh Background",
    gradient: "radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(0, 255, 136, 0.1) 0%, transparent 50%)",
    description: "Subtle mesh background"
  }
}

const TEXT_EFFECTS = {
  basic: {
    name: "Basic Neon",
    style: { color: "#00ff88", textShadow: "0 0 5px #00ff88" }
  },
  glow: {
    name: "Glowing Text",
    style: { color: "#00ff88", textShadow: "0 0 10px #00ff88, 0 0 20px #00ff88" }
  },
  flicker: {
    name: "Flicker Effect",
    style: { color: "#00ff88", textShadow: "0 0 5px #00ff88" },
    animation: "flicker 2s infinite alternate"
  },
  pulse: {
    name: "Pulse Effect",
    style: { color: "#00ff88", textShadow: "0 0 8px #00ff88" },
    animation: "pulse-neon 2s infinite"
  }
}

function ColorSwatch({ colorKey, color }: { colorKey: string, color: typeof NEON_COLORS["neon-green"] }) {
  const [copied, setCopied] = React.useState("")

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopied(`${colorKey}-${type}`)
    setTimeout(() => setCopied(""), 2000)
  }

  return (
    <Card className="bg-black/95 border-gray-700/50 hover:border-neon-green/40 transition-colors">
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Color Display */}
          <div
            className="h-20 rounded-lg border-2 border-white/20 relative overflow-hidden"
            style={{ backgroundColor: color.hex }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-black font-bold text-sm mix-blend-difference">
                {color.name}
              </span>
            </div>
          </div>

          {/* Color Info */}
          <div>
            <h3 className="font-semibold text-white mb-1">{color.name}</h3>
            <p className="text-xs text-gray-400 mb-2">{color.description}</p>
            <Badge variant="outline" className="text-xs">
              {color.usage}
            </Badge>
          </div>

          {/* Color Values */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">HEX</span>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2 text-xs font-mono"
                onClick={() => copyToClipboard(color.hex, "hex")}
              >
                {color.hex}
                <Copy className="w-3 h-3 ml-1" />
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">RGB</span>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2 text-xs font-mono"
                onClick={() => copyToClipboard(`rgb(${color.rgb})`, "rgb")}
              >
                {color.rgb}
                <Copy className="w-3 h-3 ml-1" />
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">HSL</span>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2 text-xs font-mono"
                onClick={() => copyToClipboard(`hsl(${color.hsl})`, "hsl")}
              >
                {color.hsl}
                <Copy className="w-3 h-3 ml-1" />
              </Button>
            </div>
          </div>

          {copied.startsWith(colorKey) && (
            <div className="text-xs text-neon-green text-center">
              Copied to clipboard!
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function GlowEffect({ effect, name }: { effect: typeof GLOW_EFFECTS.subtle, name: string }) {
  return (
    <Card className="bg-black/95 border-gray-700/50">
      <CardContent className="p-4 text-center">
        <div
          className="w-16 h-16 bg-neon-green rounded-lg mx-auto mb-3 flex items-center justify-center"
          style={{ boxShadow: effect.shadow }}
        >
          <Lightbulb className="w-8 h-8 text-black" />
        </div>
        <h3 className="font-semibold text-white text-sm">{effect.name}</h3>
        <p className="text-xs text-gray-400 mt-1">{effect.description}</p>
        <Button
          variant="ghost"
          size="sm"
          className="mt-2 text-xs"
          onClick={() => navigator.clipboard.writeText(effect.shadow)}
        >
          Copy Shadow
          <Copy className="w-3 h-3 ml-1" />
        </Button>
      </CardContent>
    </Card>
  )
}

function GradientSwatch({ gradient, name }: { gradient: typeof GRADIENT_PATTERNS["neon-to-dark"], name: string }) {
  return (
    <Card className="bg-black/95 border-gray-700/50">
      <CardContent className="p-4">
        <div
          className="h-16 rounded-lg border-2 border-white/20 mb-3"
          style={{ background: gradient.gradient }}
        />
        <h3 className="font-semibold text-white text-sm">{gradient.name}</h3>
        <p className="text-xs text-gray-400 mt-1 mb-2">{gradient.description}</p>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs w-full"
          onClick={() => navigator.clipboard.writeText(gradient.gradient)}
        >
          Copy Gradient
          <Copy className="w-3 h-3 ml-1" />
        </Button>
      </CardContent>
    </Card>
  )
}

function TextEffect({ effect, name }: { effect: { name: string; style: React.CSSProperties; animation?: string }, name: string }) {
  return (
    <Card className="bg-black/95 border-gray-700/50">
      <CardContent className="p-4 text-center">
        <div className="h-16 flex items-center justify-center mb-3">
          <span
            className="text-xl font-bold"
            style={{
              ...effect.style,
              ...(effect.animation && { animation: effect.animation })
            }}
          >
            NEON TEXT
          </span>
        </div>
        <h3 className="font-semibold text-white text-sm">{effect.name}</h3>
        <Button
          variant="ghost"
          size="sm"
          className="mt-2 text-xs"
          onClick={() => navigator.clipboard.writeText(JSON.stringify(effect.style))}
        >
          Copy Style
          <Copy className="w-3 h-3 ml-1" />
        </Button>
      </CardContent>
    </Card>
  )
}

function ComponentShowcase() {
  return (
    <div className="space-y-6">
      {/* Buttons */}
      <div>
        <h3 className="text-lg font-semibold text-neon-green mb-3">Button Variants</h3>
        <div className="flex flex-wrap gap-3">
          <Button className="bg-neon-green text-black hover:bg-neon-green/80 shadow-neon-green">
            Primary
          </Button>
          <Button variant="outline" className="border-neon-green/40 text-neon-green hover:bg-neon-green/10">
            Secondary
          </Button>
          <Button className="bg-neon-blue text-black hover:bg-neon-blue/80 shadow-neon-blue">
            Audio Control
          </Button>
          <Button className="bg-neon-purple text-white hover:bg-neon-purple/80 shadow-neon-purple">
            Lighting
          </Button>
          <Button className="bg-neon-orange text-black hover:bg-neon-orange/80 shadow-neon-orange">
            Warning
          </Button>
        </div>
      </div>

      {/* Cards */}
      <div>
        <h3 className="text-lg font-semibold text-neon-green mb-3">Card Variations</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-black/95 border-neon-green/20 shadow-neon-green/20">
            <CardHeader>
              <CardTitle className="text-neon-green">Primary Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">Main content card with neon green accent</p>
            </CardContent>
          </Card>

          <Card className="bg-black/95 border-neon-blue/20 shadow-neon-blue/20">
            <CardHeader>
              <CardTitle className="text-neon-blue">Audio Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">Audio equipment card with blue accent</p>
            </CardContent>
          </Card>

          <Card className="bg-black/95 border-neon-purple/20 shadow-neon-purple/20">
            <CardHeader>
              <CardTitle className="text-neon-purple">Lighting Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">Lighting control card with purple accent</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Badges */}
      <div>
        <h3 className="text-lg font-semibold text-neon-green mb-3">Badge System</h3>
        <div className="flex flex-wrap gap-2">
          <Badge className="bg-neon-green/20 text-neon-green border-neon-green/40">ONLINE</Badge>
          <Badge className="bg-neon-blue/20 text-neon-blue border-neon-blue/40">AUDIO</Badge>
          <Badge className="bg-neon-purple/20 text-neon-purple border-neon-purple/40">LIGHTING</Badge>
          <Badge className="bg-neon-orange/20 text-neon-orange border-neon-orange/40">WARNING</Badge>
          <Badge className="bg-neon-yellow/20 text-neon-yellow border-neon-yellow/40">SOLO</Badge>
          <Badge className="bg-red-500/20 text-red-400 border-red-500/40">MUTED</Badge>
        </div>
      </div>
    </div>
  )
}

export function NeonStylingGuide() {
  const [selectedColor, setSelectedColor] = React.useState("neon-green")

  return (
    <div className="w-full bg-gradient-to-br from-black via-gray-900 to-black p-6 rounded-xl border border-neon-green/20">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-neon-green mb-2 flex items-center gap-3">
          <Palette className="w-6 h-6" />
          EG SOUND & LIGHTING STYLE GUIDE
          <Badge className="bg-neon-green/20 text-neon-green border-neon-green/40">
            DESIGN SYSTEM
          </Badge>
        </h2>
        <p className="text-neon-green/60">Comprehensive neon design system and styling guidelines</p>
      </div>

      <Tabs defaultValue="colors" className="w-full">
        <TabsList className="grid w-full grid-cols-6 bg-black/60 border border-neon-green/20">
          <TabsTrigger value="colors">Colors</TabsTrigger>
          <TabsTrigger value="effects">Effects</TabsTrigger>
          <TabsTrigger value="gradients">Gradients</TabsTrigger>
          <TabsTrigger value="typography">Typography</TabsTrigger>
          <TabsTrigger value="components">Components</TabsTrigger>
          <TabsTrigger value="usage">Usage</TabsTrigger>
        </TabsList>

        <TabsContent value="colors" className="mt-6">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-neon-green mb-3">Brand Color Palette</h3>
              <p className="text-gray-400 mb-4">
                Official color palette for EG Sound & Lighting brand identity and UI components
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(NEON_COLORS).map(([key, color]) => (
                <ColorSwatch key={key} colorKey={key} color={color} />
              ))}
            </div>

            <div className="mt-8 p-4 bg-black/40 rounded-lg border border-neon-green/20">
              <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                <Code className="w-4 h-4" />
                CSS Custom Properties
              </h4>
              <pre className="text-sm text-gray-300 font-mono bg-black/60 p-3 rounded overflow-x-auto">
{`:root {
  --neon-green: #00ff88;
  --neon-blue: #06b6d4;
  --neon-purple: #8b5cf6;
  --neon-orange: #ff8500;
  --neon-pink: #ff0080;
  --neon-yellow: #ffff00;
}`}
              </pre>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="effects" className="mt-6">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-neon-green mb-3">Glow Effects</h3>
              <p className="text-gray-400 mb-4">
                Predefined glow effects for different interaction states and emphasis levels
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(GLOW_EFFECTS).map(([key, effect]) => (
                <GlowEffect key={key} effect={effect} name={key} />
              ))}
            </div>

            <div className="mt-8 p-4 bg-black/40 rounded-lg border border-neon-green/20">
              <h4 className="font-semibold text-white mb-2">CSS Glow Classes</h4>
              <pre className="text-sm text-gray-300 font-mono bg-black/60 p-3 rounded overflow-x-auto">
{`.glow-subtle { box-shadow: 0 0 10px rgba(0, 255, 136, 0.3); }
.glow-medium { box-shadow: 0 0 20px rgba(0, 255, 136, 0.5); }
.glow-intense { box-shadow: 0 0 30px rgba(0, 255, 136, 0.8); }
.glow-pulsing {
  box-shadow: 0 0 25px rgba(0, 255, 136, 0.6);
  animation: glow-pulse 2s ease-in-out infinite;
}`}
              </pre>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="gradients" className="mt-6">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-neon-green mb-3">Gradient Collection</h3>
              <p className="text-gray-400 mb-4">
                Curated gradients for backgrounds, buttons, and visual elements
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(GRADIENT_PATTERNS).map(([key, gradient]) => (
                <GradientSwatch key={key} gradient={gradient} name={key} />
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="typography" className="mt-6">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-neon-green mb-3">Text Effects</h3>
              <p className="text-gray-400 mb-4">
                Neon text effects for headings, buttons, and emphasis elements
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(TEXT_EFFECTS).map(([key, effect]) => (
                <TextEffect key={key} effect={effect} name={key} />
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <h4 className="font-semibold text-white">Typography Scale</h4>
              <div className="space-y-3 bg-black/40 p-4 rounded-lg border border-neon-green/20">
                <div className="text-4xl font-bold text-neon-green" style={{ textShadow: "0 0 10px #00ff88" }}>
                  Heading 1 - 36px
                </div>
                <div className="text-3xl font-bold text-neon-green" style={{ textShadow: "0 0 8px #00ff88" }}>
                  Heading 2 - 30px
                </div>
                <div className="text-2xl font-bold text-neon-green" style={{ textShadow: "0 0 6px #00ff88" }}>
                  Heading 3 - 24px
                </div>
                <div className="text-xl font-semibold text-neon-green" style={{ textShadow: "0 0 4px #00ff88" }}>
                  Heading 4 - 20px
                </div>
                <div className="text-lg font-medium text-neon-green">
                  Heading 5 - 18px
                </div>
                <div className="text-base text-white">
                  Body text - 16px
                </div>
                <div className="text-sm text-gray-300">
                  Small text - 14px
                </div>
                <div className="text-xs text-gray-400 font-mono">
                  Caption - 12px
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="components" className="mt-6">
          <ComponentShowcase />
        </TabsContent>

        <TabsContent value="usage" className="mt-6">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-neon-green mb-3">Usage Guidelines</h3>
              <p className="text-gray-400 mb-4">
                Best practices for implementing the neon design system
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-black/95 border-neon-green/20">
                <CardHeader>
                  <CardTitle className="text-neon-green flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    Accessibility
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm text-white">
                    <h4 className="font-semibold mb-2">Contrast Requirements</h4>
                    <ul className="space-y-1 text-gray-300">
                      <li>• Neon colors on dark backgrounds meet WCAG AA standards</li>
                      <li>• Use white text for body content on dark surfaces</li>
                      <li>• Avoid neon colors for large text blocks</li>
                      <li>• Provide non-color indicators for status</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/95 border-neon-blue/20">
                <CardHeader>
                  <CardTitle className="text-neon-blue flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm text-white">
                    <h4 className="font-semibold mb-2">Optimization Tips</h4>
                    <ul className="space-y-1 text-gray-300">
                      <li>• Use CSS transforms for animations</li>
                      <li>• Limit glow effects to important elements</li>
                      <li>• Prefer CSS over JS for simple animations</li>
                      <li>• Use will-change for animated elements</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/95 border-neon-purple/20">
                <CardHeader>
                  <CardTitle className="text-neon-purple flex items-center gap-2">
                    <Monitor className="w-5 h-5" />
                    Responsive Design
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm text-white">
                    <h4 className="font-semibold mb-2">Device Considerations</h4>
                    <ul className="space-y-1 text-gray-300">
                      <li>• Reduce glow intensity on mobile</li>
                      <li>• Scale text effects appropriately</li>
                      <li>• Test on various screen types</li>
                      <li>• Consider battery impact of effects</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/95 border-neon-orange/20">
                <CardHeader>
                  <CardTitle className="text-neon-orange flex items-center gap-2">
                    <Brush className="w-5 h-5" />
                    Brand Guidelines
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm text-white">
                    <h4 className="font-semibold mb-2">Brand Consistency</h4>
                    <ul className="space-y-1 text-gray-300">
                      <li>• Neon green is primary brand color</li>
                      <li>• Use color meanings consistently</li>
                      <li>• Maintain dark theme aesthetic</li>
                      <li>• Professional vs. party mode contexts</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8 p-4 bg-black/40 rounded-lg border border-neon-green/20">
              <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download Resources
              </h4>
              <div className="flex gap-2 mt-3">
                <Button variant="outline" className="border-neon-green/40 text-neon-green">
                  CSS Variables
                </Button>
                <Button variant="outline" className="border-neon-blue/40 text-neon-blue">
                  Figma Kit
                </Button>
                <Button variant="outline" className="border-neon-purple/40 text-neon-purple">
                  Icon Set
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}