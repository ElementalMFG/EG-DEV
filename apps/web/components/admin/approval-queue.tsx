'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckCircle, X, Eye, Clock, FileText, Mail, MessageSquare, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { withErrorBoundary } from '@/components/shared/with-error-boundary'

interface ApprovalItem {
  id: string
  type: 'blog_post' | 'social_post' | 'email' | 'quote'
  title: string
  description: string
  ai_confidence: number
  created_at: string
  priority: 'high' | 'medium' | 'low'
}

const MOCK_APPROVALS_HIDDEN: ApprovalItem[] = [
  {
    id: '1',
    type: 'blog_post',
    title: 'Top 10 Audio Equipment Trends for 2025',
    description: 'AI-generated blog post with SEO optimization',
    ai_confidence: 92,
    created_at: '5 min ago',
    priority: 'high'
  },
  {
    id: '2',
    type: 'social_post',
    title: 'Instagram: New Lighting Equipment Showcase',
    description: 'Post with AI-generated image and caption',
    ai_confidence: 88,
    created_at: '12 min ago',
    priority: 'medium'
  },
  {
    id: '3',
    type: 'email',
    title: 'Follow-up Email: Corporate Events Inc',
    description: 'Personalized follow-up with quote details',
    ai_confidence: 95,
    created_at: '18 min ago',
    priority: 'high'
  },
  {
    id: '4',
    type: 'quote',
    title: 'Equipment Quote: Wedding Reception Package',
    description: 'AI-optimized pricing based on demand',
    ai_confidence: 90,
    created_at: '25 min ago',
    priority: 'medium'
  },
]

const TYPE_CONFIG = {
  blog_post: { icon: FileText, label: 'Blog Post', color: 'text-neon-purple' },
  social_post: { icon: MessageSquare, label: 'Social Media', color: 'text-neon-cyan' },
  email: { icon: Mail, label: 'Email', color: 'text-neon-green' },
  quote: { icon: FileText, label: 'Quote', color: 'text-neon-orange' },
} as const

function ApprovalQueueComponent() {
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [items, setItems] = useState<ApprovalItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchApprovals()
  }, [])

  const fetchApprovals = async () => {
    try {
      const response = await fetch('/api/ai/approvals')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setItems(data.approvals || [])
    } catch (err) {
      console.error('Approvals fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const toggleSelection = (id: string) => {
    const newSelected = new Set(selected)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelected(newSelected)
  }

  const selectAll = () => {
    if (selected.size === items.length) {
      setSelected(new Set())
    } else {
      setSelected(new Set(items.map(i => i.id)))
    }
  }

  const approveSelected = () => {
    // TODO: Implement actual approval logic
    console.log('Approving items:', Array.from(selected))
    setItems(items.filter(item => !selected.has(item.id)))
    setSelected(new Set())
  }

  const rejectItem = (id: string) => {
    setItems(items.filter(item => item.id !== id))
    selected.delete(id)
    setSelected(new Set(selected))
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-neon-orange" />
            Approval Queue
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

  const avgConfidence = items.length > 0
    ? Math.round(items.reduce((sum, item) => sum + item.ai_confidence, 0) / items.length)
    : 0

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-neon-orange" />
              Approval Queue
            </CardTitle>
            <CardDescription>
              {items.length === 0
                ? 'No items pending approval • AI approval workflow in Phase 10.x'
                : `${items.length} items waiting for approval • Average AI confidence: ${avgConfidence}%`
              }
            </CardDescription>
          </div>
          {items.length > 0 && (
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={selectAll}
              >
                {selected.size === items.length ? 'Deselect All' : 'Select All'}
              </Button>
              <Button
                size="sm"
                disabled={selected.size === 0}
                onClick={approveSelected}
                className="bg-neon-green hover:bg-neon-green/90 text-black"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Approve {selected.size > 0 ? `(${selected.size})` : ''}
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <CheckCircle className="h-12 w-12 mx-auto mb-4 text-neon-green" />
            <p className="text-lg font-medium">All caught up!</p>
            <p className="text-sm">No items pending approval</p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => {
              const config = TYPE_CONFIG[item.type]
              const Icon = config.icon

              return (
                <div
                  key={item.id}
                  className={cn(
                    "flex items-start gap-4 p-4 rounded-lg border transition-all",
                    selected.has(item.id)
                      ? "bg-neon-green/5 border-neon-green/30"
                      : "bg-gray-900 border-gray-800 hover:border-gray-700"
                  )}
                >
                  <Checkbox
                    checked={selected.has(item.id)}
                    onCheckedChange={() => toggleSelection(item.id)}
                    className="mt-1"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className={cn("h-4 w-4", config.color)} />
                          <span className="text-sm font-medium text-white">
                            {item.title}
                          </span>
                          {item.priority === 'high' && (
                            <Badge variant="destructive" className="text-xs">
                              High Priority
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {item.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {item.created_at}
                          </span>
                          <span className={cn(
                            "font-medium",
                            item.ai_confidence >= 90 ? "text-neon-green" : "text-yellow-500"
                          )}>
                            {item.ai_confidence}% AI Confidence
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {config.label}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => rejectItem(item.id)}
                          className="text-red-500 hover:text-red-400"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export const ApprovalQueue = withErrorBoundary(ApprovalQueueComponent, 'Approval Queue')
