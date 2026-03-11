'use client'

/**
 * Content Generation Dialog
 *
 * AI-powered blog post generation with SEO optimization
 * Implements autonomous content creation from Crytical-Agentic-dev-info.md
 *
 * Features:
 * - Topic generation or custom input
 * - Target audience selection
 * - Content type options (how-to, case study, etc.)
 * - SEO score preview with recommendations
 * - LLMO (Large Language Model Optimization) for AI search
 * - Auto-publish for high-confidence content
 * - Approval workflow for lower-confidence content
 */

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Progress } from '@/components/ui/progress'
import {
  Sparkles,
  FileText,
  Search,
  Eye,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Zap,
  BookOpen,
  Tag,
  Hash,
  Globe,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'

interface ContentGenerationResult {
  workflowId: string
  status: 'draft' | 'published' | 'awaiting_approval'
  post: {
    title: string
    slug: string
    content: string
    excerpt: string
    metaTitle: string
    metaDescription: string
    keywords: string[]
    category: string
    tags: string[]
    readingTime: number
    seoScore: number
    llmoOptimized: boolean
  }
  confidenceTier: number
  requiresApproval: boolean
  publishedAt?: Date
  reasoning: string
}

interface Props {
  onContentGenerated?: (result: ContentGenerationResult) => void
  trigger?: React.ReactNode
}

export function ContentGenerationDialog({ onContentGenerated, trigger }: Props) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ContentGenerationResult | null>(null)
  const [viewContent, setViewContent] = useState(false)

  const [formData, setFormData] = useState({
    topic: '',
    keywords: '',
    targetAudience: 'general',
    contentType: 'how_to',
    autoPublish: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/ai/content-generation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: formData.topic || undefined,
          keywords: formData.keywords ? formData.keywords.split(',').map(k => k.trim()).filter(Boolean) : undefined,
          targetAudience: formData.targetAudience,
          contentType: formData.contentType,
          autoPublish: formData.autoPublish,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate content')
      }

      const data = await response.json()
      setResult(data.content)

      const statusMessage = data.content.status === 'published'
        ? 'Published successfully'
        : data.content.requiresApproval
        ? 'Awaiting approval'
        : 'Draft created'

      toast.success('Content generated', {
        description: `${statusMessage} - SEO Score: ${data.content.post.seoScore}/100`,
      })

      if (onContentGenerated) {
        onContentGenerated(data.content)
      }

    } catch (error) {
      console.error('Content generation error:', error)
      toast.error('Failed to generate content', {
        description: 'Please try again or contact support',
      })
    } finally {
      setLoading(false)
    }
  }

  const getSeoScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500'
    if (score >= 60) return 'text-yellow-500'
    return 'text-red-500'
  }

  const getSeoScoreBadge = (score: number) => {
    if (score >= 80) return { variant: 'default' as const, label: 'Excellent' }
    if (score >= 60) return { variant: 'secondary' as const, label: 'Good' }
    return { variant: 'destructive' as const, label: 'Needs Work' }
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any, icon: any, color: string }> = {
      published: { variant: 'default', icon: CheckCircle2, color: 'text-green-500' },
      awaiting_approval: { variant: 'secondary', icon: AlertCircle, color: 'text-yellow-500' },
      draft: { variant: 'outline', icon: FileText, color: 'text-blue-500' },
    }

    const config = variants[status] || variants.draft
    const Icon = config.icon

    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className={`h-3 w-3 ${config.color}`} />
        {status.replace(/_/g, ' ')}
      </Badge>
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button>
            <Sparkles className="mr-2 h-4 w-4" />
            Generate Content
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Content Generation
          </DialogTitle>
          <DialogDescription>
            Generate SEO-optimized blog posts with AI
          </DialogDescription>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Topic & Keywords */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="topic">
                    Topic (optional)
                    <span className="text-xs text-muted-foreground ml-2">
                      Leave blank for AI to generate
                    </span>
                  </Label>
                  <Input
                    id="topic"
                    placeholder="e.g., Best practices for corporate event lighting"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="keywords">
                    Keywords (optional, comma-separated)
                  </Label>
                  <Input
                    id="keywords"
                    placeholder="e.g., event lighting, corporate events, LED technology"
                    value={formData.keywords}
                    onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                  />
                </div>
              </div>

              <Separator />

              {/* Audience & Type */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="targetAudience">Target Audience</Label>
                  <Select
                    value={formData.targetAudience}
                    onValueChange={(value) => setFormData({ ...formData, targetAudience: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Audience</SelectItem>
                      <SelectItem value="contractors">AV Contractors</SelectItem>
                      <SelectItem value="event_planners">Event Planners</SelectItem>
                      <SelectItem value="venues">Venue Managers</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contentType">Content Type</Label>
                  <Select
                    value={formData.contentType}
                    onValueChange={(value) => setFormData({ ...formData, contentType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="how_to">How-To Guide</SelectItem>
                      <SelectItem value="case_study">Case Study</SelectItem>
                      <SelectItem value="industry_news">Industry News</SelectItem>
                      <SelectItem value="thought_leadership">Thought Leadership</SelectItem>
                      <SelectItem value="product_description">Product Description</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Auto-publish */}
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                  <Label htmlFor="autoPublish">Auto-publish</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically publish if confidence score is high
                  </p>
                </div>
                <Switch
                  id="autoPublish"
                  checked={formData.autoPublish}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, autoPublish: checked })
                  }
                />
              </div>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <>
                      <Sparkles className="mr-2 h-4 w-4 animate-pulse" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Zap className="mr-2 h-4 w-4" />
                      Generate Content
                    </>
                  )}
                </Button>
              </DialogFooter>
            </motion.form>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Status & SEO Score */}
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {getStatusBadge(result.status)}
                    {result.requiresApproval && (
                      <p className="text-xs text-muted-foreground mt-2">
                        Requires admin approval before publishing
                      </p>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Search className="h-4 w-4" />
                      SEO Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3">
                      <div className={`text-3xl font-bold ${getSeoScoreColor(result.post.seoScore)}`}>
                        {result.post.seoScore}
                      </div>
                      <div>
                        <Badge {...getSeoScoreBadge(result.post.seoScore)}>
                          {getSeoScoreBadge(result.post.seoScore).label}
                        </Badge>
                        {result.post.llmoOptimized && (
                          <p className="text-xs text-muted-foreground mt-1">
                            <Globe className="h-3 w-3 inline mr-1" />
                            LLMO Optimized
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Post Details */}
              <Card>
                <CardHeader>
                  <CardTitle>{result.post.title}</CardTitle>
                  <CardDescription className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {result.post.readingTime} min read
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-3 w-3" />
                      {result.post.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      Confidence: {result.confidenceTier}/10
                    </span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Excerpt */}
                  <div>
                    <Label className="text-xs text-muted-foreground">Excerpt</Label>
                    <p className="text-sm mt-1">{result.post.excerpt}</p>
                  </div>

                  {/* SEO Meta */}
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">SEO Meta Data</Label>
                    <div className="rounded-lg border p-3 space-y-2 bg-muted/50">
                      <div>
                        <span className="text-xs font-medium">Meta Title:</span>
                        <p className="text-sm">{result.post.metaTitle}</p>
                      </div>
                      <div>
                        <span className="text-xs font-medium">Meta Description:</span>
                        <p className="text-sm">{result.post.metaDescription}</p>
                      </div>
                      <div>
                        <span className="text-xs font-medium">URL Slug:</span>
                        <p className="text-sm text-muted-foreground">/{result.post.slug}</p>
                      </div>
                    </div>
                  </div>

                  {/* Keywords & Tags */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-xs text-muted-foreground flex items-center gap-1">
                        <Hash className="h-3 w-3" />
                        Keywords ({result.post.keywords.length})
                      </Label>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {result.post.keywords.slice(0, 8).map((keyword, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {keyword}
                          </Badge>
                        ))}
                        {result.post.keywords.length > 8 && (
                          <Badge variant="outline" className="text-xs">
                            +{result.post.keywords.length - 8} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label className="text-xs text-muted-foreground flex items-center gap-1">
                        <Tag className="h-3 w-3" />
                        Tags ({result.post.tags.length})
                      </Label>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {result.post.tags.map((tag, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* View Content Button */}
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setViewContent(!viewContent)}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    {viewContent ? 'Hide' : 'View'} Full Content
                  </Button>

                  {/* Content Preview */}
                  <AnimatePresence>
                    {viewContent && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <ScrollArea className="h-[400px] rounded-lg border p-4">
                          <div
                            className="prose prose-sm dark:prose-invert max-w-none"
                            dangerouslySetInnerHTML={{ __html: result.post.content }}
                          />
                        </ScrollArea>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>

              {/* AI Reasoning */}
              {result.reasoning && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Sparkles className="h-4 w-4" />
                      AI Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{result.reasoning}</p>
                  </CardContent>
                </Card>
              )}

              <DialogFooter>
                <Button variant="outline" onClick={() => {
                  setResult(null)
                  setViewContent(false)
                }}>
                  Generate Another
                </Button>
                <Button onClick={() => setOpen(false)}>Close</Button>
              </DialogFooter>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}

export default ContentGenerationDialog
