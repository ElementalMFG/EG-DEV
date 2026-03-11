'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileText, Eye, Edit, Trash2, Sparkles, TrendingUp, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'
import { withErrorBoundary } from '@/components/shared/with-error-boundary'

interface ContentItem {
  id: string
  type: 'blog_post' | 'product_description'
  title: string
  status: string
  ai_generated: boolean
  ai_score?: number | null
  publish_date?: string | null
  views?: number
  engagement?: number | null
}

const MOCK_CONTENT_HIDDEN: ContentItem[] = [
  {
    id: '1',
    type: 'blog_post',
    title: 'Top 10 Audio Equipment Trends for 2025',
    status: 'draft',
    ai_generated: true,
    ai_score: 94,
    publish_date: 'Scheduled: Tomorrow 9am'
  },
  {
    id: '2',
    type: 'blog_post',
    title: 'How to Choose the Perfect Lighting Setup',
    status: 'published',
    ai_generated: true,
    ai_score: 91,
    publish_date: '3 days ago',
    views: 1247,
    engagement: 8.3
  },
  {
    id: '3',
    type: 'product_description',
    title: 'Yamaha QL5 Digital Mixer - Product Description',
    status: 'published',
    ai_generated: true,
    ai_score: 88,
    views: 542
  },
  {
    id: '4',
    type: 'blog_post',
    title: 'Event Production Checklist: Complete Guide',
    status: 'draft',
    ai_generated: false,
  },
]

const STATUS_CONFIG = {
  published: { label: 'Published', color: 'bg-neon-green/20 text-neon-green border-neon-green/30' },
  draft: { label: 'Draft', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
  scheduled: { label: 'Scheduled', color: 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/30' },
} as const

function ContentManagementComponent() {
  const [content, setContent] = useState<ContentItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    try {
      const response = await fetch('/api/blog?limit=10')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setContent(data.content || [])
    } catch (err) {
      console.error('Content fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-neon-purple" />
            Content Library
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center items-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (content.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-neon-purple" />
            Content Library
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-600 mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">No content yet</p>
            <Button className="bg-neon-green hover:bg-neon-green/90 text-black">
              <Sparkles className="h-4 w-4 mr-2" />
              Generate Content
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-neon-purple" />
              Content Library
            </CardTitle>
            <CardDescription>
              {content.length} total items • {content.filter(c => c.ai_generated).length} AI-generated
            </CardDescription>
          </div>
          <Button size="sm" className="bg-neon-green hover:bg-neon-green/90 text-black">
            <Sparkles className="h-4 w-4 mr-2" />
            Generate Content
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {content.map((item) => {
            const statusConfig = STATUS_CONFIG[item.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG.draft

            return (
              <div
                key={item.id}
                className="p-4 rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <FileText className="h-4 w-4 text-neon-purple" />
                      <h4 className="text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      {item.ai_generated && (
                        <Badge variant="outline" className="text-xs bg-neon-purple/10 text-neon-purple border-neon-purple/30">
                          <Sparkles className="h-3 w-3 mr-1" />
                          AI
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-xs mb-2">
                      <Badge variant="outline" className={cn("text-xs", statusConfig.color)}>
                        {statusConfig.label}
                      </Badge>
                      <span className="text-muted-foreground capitalize">
                        {item.type.replace('_', ' ')}
                      </span>
                      {item.ai_score && (
                        <span className={cn(
                          "font-medium",
                          item.ai_score >= 90 ? "text-neon-green" : "text-yellow-500"
                        )}>
                          {item.ai_score}% quality score
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      {item.publish_date && (
                        <span>{new Date(item.publish_date).toLocaleDateString()}</span>
                      )}
                      {item.views !== undefined && (
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {item.views} views
                        </span>
                      )}
                      {item.engagement && (
                        <span className="flex items-center gap-1 text-neon-green">
                          <TrendingUp className="h-3 w-3" />
                          {item.engagement}% engagement
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  {item.status === 'draft' && (
                    <Button size="sm" className="bg-neon-green hover:bg-neon-green/90 text-black">
                      Review & Publish
                    </Button>
                  )}
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </Button>
                  <Button size="sm" variant="ghost">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-400">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

export const ContentManagement = withErrorBoundary(ContentManagementComponent, 'Content Management')
