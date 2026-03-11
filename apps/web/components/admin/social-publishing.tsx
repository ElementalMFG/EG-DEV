'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MessageSquare, Calendar, Eye, Edit, Trash2, Sparkles, Instagram, Facebook, Twitter } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SocialPost {
  id: string
  platform: 'instagram' | 'facebook' | 'twitter'
  content: string
  status: 'scheduled' | 'published' | 'draft'
  aiGenerated: boolean
  scheduledFor?: string
  publishedAt?: string
  engagement?: {
    likes: number
    comments: number
    shares: number
  }
}

const MOCK_POSTS: SocialPost[] = [
  {
    id: '1',
    platform: 'instagram',
    content: 'Check out our new LED lighting collection! Perfect for any event. 🎭✨',
    status: 'scheduled',
    aiGenerated: true,
    scheduledFor: 'Tomorrow, 10:00 AM'
  },
  {
    id: '2',
    platform: 'facebook',
    content: 'Behind the scenes: Setting up for the Tech Conference 2025 🎪',
    status: 'published',
    aiGenerated: false,
    publishedAt: '2 hours ago',
    engagement: {
      likes: 127,
      comments: 8,
      shares: 12
    }
  },
  {
    id: '3',
    platform: 'twitter',
    content: '🎵 Premium audio equipment now available for rent! DM us for quotes.',
    status: 'scheduled',
    aiGenerated: true,
    scheduledFor: 'Today, 3:00 PM'
  },
  {
    id: '4',
    platform: 'instagram',
    content: 'Wedding season is here! 💍 Get your lighting and sound sorted now.',
    status: 'published',
    aiGenerated: true,
    publishedAt: '1 day ago',
    engagement: {
      likes: 342,
      comments: 24,
      shares: 18
    }
  },
]

const PLATFORM_CONFIG = {
  instagram: { icon: Instagram, label: 'Instagram', color: 'text-pink-500' },
  facebook: { icon: Facebook, label: 'Facebook', color: 'text-blue-500' },
  twitter: { icon: Twitter, label: 'Twitter', color: 'text-cyan-400' },
} as const

const STATUS_CONFIG = {
  published: { label: 'Published', color: 'bg-neon-green/20 text-neon-green border-neon-green/30' },
  draft: { label: 'Draft', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
  scheduled: { label: 'Scheduled', color: 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/30' },
} as const

export function SocialPublishing() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-neon-cyan" />
              Social Media
            </CardTitle>
            <CardDescription>
              {MOCK_POSTS.length} posts • {MOCK_POSTS.filter(p => p.status === 'scheduled').length} scheduled
            </CardDescription>
          </div>
          <Button size="sm" className="bg-neon-green hover:bg-neon-green/90 text-black">
            <Sparkles className="h-4 w-4 mr-2" />
            Create Post
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {MOCK_POSTS.map((post) => {
            const platformConfig = PLATFORM_CONFIG[post.platform]
            const statusConfig = STATUS_CONFIG[post.status]
            const PlatformIcon = platformConfig.icon

            return (
              <div
                key={post.id}
                className="p-4 rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <PlatformIcon className={cn("h-4 w-4", platformConfig.color)} />
                      <span className="text-xs font-medium text-muted-foreground">
                        {platformConfig.label}
                      </span>
                      <Badge variant="outline" className={cn("text-xs", statusConfig.color)}>
                        {statusConfig.label}
                      </Badge>
                      {post.aiGenerated && (
                        <Badge variant="outline" className="text-xs bg-neon-purple/10 text-neon-purple border-neon-purple/30">
                          <Sparkles className="h-3 w-3 mr-1" />
                          AI
                        </Badge>
                      )}
                    </div>

                    <p className="text-sm text-white mb-3 line-clamp-2">
                      {post.content}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      {post.scheduledFor && (
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {post.scheduledFor}
                        </span>
                      )}
                      {post.publishedAt && (
                        <span>{post.publishedAt}</span>
                      )}
                      {post.engagement && (
                        <div className="flex items-center gap-3">
                          <span className="text-neon-green">{post.engagement.likes} likes</span>
                          <span>{post.engagement.comments} comments</span>
                          <span>{post.engagement.shares} shares</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </Button>
                  <Button size="sm" variant="ghost">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  {post.status === 'scheduled' && (
                    <Button size="sm" variant="ghost" className="text-neon-orange">
                      Reschedule
                    </Button>
                  )}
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
