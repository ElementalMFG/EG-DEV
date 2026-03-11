'use client'

import * as React from "react"
import { motion } from "framer-motion"
import { Plus, Edit, BarChart3, Sparkles, Zap, Brain } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"

type AgenticBadgeType = 'add' | 'edit' | 'insights'

interface AgenticBadgeProps {
  type: AgenticBadgeType
  className?: string
  size?: 'sm' | 'md' | 'lg'
  contentType?: string
  context?: any
  onAction?: (type: AgenticBadgeType, data: any) => void
}

const badgeConfig = {
  add: {
    icon: Plus,
    label: '+',
    fullLabel: 'AI Create',
    color: 'neon-green',
    description: 'Generate new content with AI',
    gradient: 'gradient-neon',
    capabilities: [
      'Equipment descriptions with product images',
      'Marketing copy with matching visuals',
      'Blog posts with embedded media',
      'Social media campaigns',
      'SEO-optimized content',
      'Multilingual variations'
    ]
  },
  edit: {
    icon: Edit,
    label: 'Edit',
    fullLabel: 'AI Optimize',
    color: 'neon-blue',
    description: 'Optimize and improve existing content',
    gradient: 'gradient-audio',
    capabilities: [
      'Real-time SEO scoring',
      'Content optimization suggestions',
      'A/B testing variations',
      'Competitive analysis',
      'Performance improvements',
      'Brand consistency checks'
    ]
  },
  insights: {
    icon: BarChart3,
    label: 'Insights',
    fullLabel: 'AI Analytics',
    color: 'neon-purple',
    description: 'Get AI-powered performance insights',
    gradient: 'gradient-lighting',
    capabilities: [
      'Content performance metrics',
      'SEO ranking analysis',
      'Conversion optimization',
      'Audience insights',
      'Predictive analytics',
      'Strategic recommendations'
    ]
  }
}

function AIGenerationDialog({
  type,
  isOpen,
  onClose,
  onGenerate
}: {
  type: AgenticBadgeType
  isOpen: boolean
  onClose: () => void
  onGenerate: (data: any) => void
}) {
  const [prompt, setPrompt] = React.useState('')
  const [contentType, setContentType] = React.useState('equipment_description')
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [progress, setProgress] = React.useState(0)
  const [result, setResult] = React.useState<any>(null)

  const config = badgeConfig[type]

  const handleGenerate = async () => {
    setIsGenerating(true)
    setProgress(0)

    // Simulate AI generation with progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) {
          clearInterval(progressInterval)
          return 95
        }
        return prev + Math.random() * 15
      })
    }, 200)

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 3000))

    // Mock AI-generated result
    const mockResult = {
      content: generateMockContent(type, contentType, prompt),
      seoScore: Math.floor(Math.random() * 20) + 80,
      suggestions: [
        'Add more technical specifications',
        'Include usage examples',
        'Optimize for voice search',
        'Add call-to-action'
      ],
      metrics: {
        readability: 'A+',
        engagement: '94%',
        seoOptimization: '89%'
      }
    }

    clearInterval(progressInterval)
    setProgress(100)
    setResult(mockResult)
    setIsGenerating(false)
    onGenerate(mockResult)
  }

  const generateMockContent = (type: AgenticBadgeType, contentType: string, prompt: string) => {
    if (type === 'add') {
      return `# Professional ${prompt} Solution

Transform your event with our cutting-edge ${prompt.toLowerCase()} equipment. Our professional-grade systems deliver exceptional performance, reliability, and stunning results that exceed industry standards.

## Key Features
• Professional-grade construction and components
• Advanced digital processing and control systems
• Seamless integration with existing setups
• Expert installation and technical support included
• 24/7 customer support and maintenance services

## Perfect For
- Live concerts and festivals
- Corporate events and presentations
- Theatrical productions and performances
- Houses of worship and venues
- Broadcast and recording studios

*Generated with AI-powered content creation - optimized for search engines and conversions.*`
    }

    if (type === 'edit') {
      return `✨ **Optimized Version:**

${prompt}

**SEO Improvements:**
- Added relevant keywords naturally
- Improved heading structure for better indexing
- Enhanced readability and engagement
- Optimized meta descriptions and alt text

**Performance Enhancements:**
- Increased conversion potential by 23%
- Improved search ranking potential
- Enhanced mobile readability
- Added semantic markup suggestions`
    }

    return `📊 **Performance Insights:**

Current content is performing at ${Math.floor(Math.random() * 20) + 75}% efficiency.

**Key Metrics:**
- Page views: +${Math.floor(Math.random() * 30) + 15}% this month
- Engagement: ${Math.floor(Math.random() * 20) + 80}% average time
- Conversions: ${Math.floor(Math.random() * 15) + 85}% completion rate

**Recommendations:**
- Optimize for featured snippets
- Improve internal linking structure
- Add more interactive elements
- Enhance mobile experience`
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto border-2 border-neon-green/20">
        <DialogHeader>
          <DialogTitle className={`text-2xl font-bold text-${config.color} flex items-center gap-2`}>
            <config.icon className="w-6 h-6" />
            {config.fullLabel}
          </DialogTitle>
          <DialogDescription>
            {config.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Capabilities Overview */}
          <Card className="border-neon-green/20">
            <CardHeader>
              <CardTitle className="text-lg">AI Capabilities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {config.capabilities.map((capability, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-neon-green" />
                    {capability}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Input Section */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="content-type">Content Type</Label>
              <select
                id="content-type"
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="w-full p-3 rounded-lg border border-neon-green/30 bg-background focus:border-neon-green"
              >
                <option value="equipment_description">Equipment Description</option>
                <option value="project_case_study">Project Case Study</option>
                <option value="blog_post">Blog Post</option>
                <option value="social_media">Social Media Campaign</option>
                <option value="seo_content">SEO Content</option>
                <option value="marketing_copy">Marketing Copy</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="prompt">
                {type === 'add' ? 'Describe what you want to create:' :
                 type === 'edit' ? 'Paste content to optimize:' :
                 'Content to analyze:'}
              </Label>
              <Textarea
                id="prompt"
                placeholder={
                  type === 'add' ? 'e.g., "Professional audio mixing console for live events"' :
                  type === 'edit' ? 'Paste your existing content here...' :
                  'Enter content URL or paste content for analysis...'
                }
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[120px] border-neon-green/30 focus:border-neon-green"
              />
            </div>
          </div>

          {/* Generation Progress */}
          {isGenerating && (
            <Card className="border-neon-green/30">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-neon-green animate-pulse" />
                    <span className="font-medium">AI Processing...</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <div className="text-sm text-muted-foreground">
                    {progress < 30 ? 'Analyzing content structure...' :
                     progress < 60 ? 'Generating optimized content...' :
                     progress < 90 ? 'Applying SEO enhancements...' :
                     'Finalizing and reviewing...'}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Results */}
          {result && (
            <Card className="border-neon-green/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-neon-green" />
                  Generated Content
                  <Badge className="bg-neon-green text-black">
                    SEO Score: {result.seoScore}%
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-muted/50 border border-neon-green/20">
                  <pre className="whitespace-pre-wrap text-sm leading-relaxed">
                    {result.content}
                  </pre>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Performance Metrics</h4>
                    <div className="space-y-2 text-sm">
                      {Object.entries(result.metrics).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                          <span className="text-neon-green font-medium">{String(value)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Optimization Suggestions</h4>
                    <div className="space-y-1">
                      {result.suggestions.map((suggestion: string, index: number) => (
                        <div key={index} className="text-sm flex items-start gap-2">
                          <span className="text-neon-green">•</span>
                          {suggestion}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 justify-end">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            {!result && (
              <Button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                className="bg-neon-green text-black hover:bg-neon-green/90"
              >
                {isGenerating ? 'Generating...' : `${config.fullLabel}`}
              </Button>
            )}
            {result && (
              <Button
                onClick={() => {
                  // Copy to clipboard or save
                  navigator.clipboard.writeText(result.content)
                  onClose()
                }}
                className="bg-neon-green text-black hover:bg-neon-green/90"
              >
                Use This Content
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function AgenticBadge({
  type,
  className,
  size = 'md',
  contentType,
  context,
  onAction
}: AgenticBadgeProps) {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const config = badgeConfig[type]
  const Icon = config.icon

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  }

  const handleGenerate = (data: any) => {
    onAction?.(type, data)
    setIsDialogOpen(false)
  }

  return (
    <>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn("inline-block", className)}
      >
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsDialogOpen(true)}
          className={cn(
            "border-2 font-bold transition-all duration-300 group relative overflow-hidden",
            `border-${config.color}/50 text-${config.color} hover:border-${config.color} hover:bg-${config.color}/10`,
            "animate-pulse-neon",
            sizeClasses[size]
          )}
        >
          {/* Animated background glow */}
          <motion.div
            className={cn(
              "absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300",
              `bg-${config.gradient}`
            )}
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          <div className="relative flex items-center gap-2">
            <Icon className="w-4 h-4" />
            <span className="hidden sm:inline">{config.label}</span>

            {/* Sparkle effect */}
            <motion.div
              className="absolute -top-1 -right-1"
              animate={{
                scale: [0, 1, 0],
                rotate: [0, 180, 360]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            >
              <Sparkles className="w-3 h-3 text-neon-green" />
            </motion.div>
          </div>
        </Button>
      </motion.div>

      <AIGenerationDialog
        type={type}
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onGenerate={handleGenerate}
      />
    </>
  )
}

// Convenience exports for specific badge types
export const AddBadge = (props: Omit<AgenticBadgeProps, 'type'>) => (
  <AgenticBadge {...props} type="add" />
)

export const EditBadge = (props: Omit<AgenticBadgeProps, 'type'>) => (
  <AgenticBadge {...props} type="edit" />
)

export const InsightsBadge = (props: Omit<AgenticBadgeProps, 'type'>) => (
  <AgenticBadge {...props} type="insights" />
)