'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Image, Video, FileText, Upload, Search, Folder, CheckCircle, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Asset {
  id: string
  name: string
  type: 'image' | 'video' | 'document'
  size: string
  uploadedAt: string
  usedIn: number
}

const MOCK_ASSETS: Asset[] = [
  { id: '1', name: 'event-setup-photo-1.jpg', type: 'image', size: '2.4 MB', uploadedAt: '2 days ago', usedIn: 3 },
  { id: '2', name: 'equipment-showcase-video.mp4', type: 'video', size: '45.2 MB', uploadedAt: '1 week ago', usedIn: 1 },
  { id: '3', name: 'wedding-lighting-setup.jpg', type: 'image', size: '3.1 MB', uploadedAt: '3 days ago', usedIn: 2 },
  { id: '4', name: 'product-catalog-2024.pdf', type: 'document', size: '8.7 MB', uploadedAt: '1 month ago', usedIn: 5 },
  { id: '5', name: 'behind-the-scenes.mp4', type: 'video', size: '62.8 MB', uploadedAt: '2 weeks ago', usedIn: 4 },
  { id: '6', name: 'audio-system-promo.jpg', type: 'image', size: '1.9 MB', uploadedAt: '5 days ago', usedIn: 2 },
]

const TYPE_CONFIG = {
  image: { icon: Image, label: 'Image', color: 'neon-cyan' },
  video: { icon: Video, label: 'Video', color: 'neon-purple' },
  document: { icon: FileText, label: 'Document', color: 'neon-orange' },
}

export function AssetLibrary() {
  const totalSize = 124.1 // GB
  const storageLimit = 500 // GB
  const usagePercentage = (totalSize / storageLimit) * 100

  const imageCount = MOCK_ASSETS.filter(a => a.type === 'image').length
  const videoCount = MOCK_ASSETS.filter(a => a.type === 'video').length
  const documentCount = MOCK_ASSETS.filter(a => a.type === 'document').length

  return (
    <div className="space-y-6">
      {/* Storage Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-2 border-neon-green/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Storage Used
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neon-green">
              {totalSize} GB
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              of {storageLimit} GB ({Math.round(usagePercentage)}%)
            </div>
            <div className="mt-2 h-2 bg-gray-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-neon-green rounded-full"
                style={{ width: `${usagePercentage}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-cyan/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Image className="h-4 w-4" />
              Images
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neon-cyan">{imageCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Photos and graphics
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-purple/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Video className="h-4 w-4" />
              Videos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neon-purple">{videoCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Video files
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-orange/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neon-orange">{documentCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              PDFs and files
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Social Auto-Sync Status */}
      <Card className="border-2 border-neon-cyan/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Folder className="h-5 w-5 text-neon-cyan" />
                Social Media Auto-Sync
              </CardTitle>
              <CardDescription>
                Automatic synchronization with social media platforms
              </CardDescription>
            </div>
            <Badge variant="outline" className="bg-neon-green/10 text-neon-green border-neon-green/30">
              <CheckCircle className="h-3 w-3 mr-1" />
              All Synced
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { platform: 'Instagram', lastSync: '2 hours ago', newAssets: 5, status: 'synced' },
              { platform: 'Facebook', lastSync: '3 hours ago', newAssets: 3, status: 'synced' },
              { platform: 'Google Drive', lastSync: '1 hour ago', newAssets: 8, status: 'syncing' },
            ].map((sync) => (
              <div
                key={sync.platform}
                className="p-4 rounded-lg border border-gray-800 bg-gray-900"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-white">
                    {sync.platform}
                  </span>
                  {sync.status === 'synced' ? (
                    <CheckCircle className="h-4 w-4 text-neon-green" />
                  ) : (
                    <Clock className="h-4 w-4 text-neon-cyan animate-pulse" />
                  )}
                </div>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <div>Last sync: {sync.lastSync}</div>
                  <div className="text-neon-cyan font-medium">
                    {sync.newAssets} new assets
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Asset Grid */}
      <Card className="border-2 border-neon-green/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Assets</CardTitle>
              <CardDescription>
                {MOCK_ASSETS.length} assets • Recently uploaded files
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search assets..."
                  className="pl-9 w-[200px]"
                />
              </div>
              <Button size="sm" className="bg-neon-green hover:bg-neon-green/90 text-black">
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {MOCK_ASSETS.map((asset) => {
              const typeConfig = TYPE_CONFIG[asset.type]
              const Icon = typeConfig.icon

              return (
                <div
                  key={asset.id}
                  className="p-4 rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-700 transition-colors"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className={cn(
                      'p-2 rounded-lg',
                      `bg-${typeConfig.color}/10`
                    )}>
                      <Icon className={cn('h-5 w-5', `text-${typeConfig.color}`)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white truncate mb-1">
                        {asset.name}
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className={cn('text-xs', `bg-${typeConfig.color}/10 text-${typeConfig.color} border-${typeConfig.color}/30`)}
                        >
                          {typeConfig.label}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {asset.size}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{asset.uploadedAt}</span>
                    <span className="text-neon-green font-medium">
                      Used in {asset.usedIn} posts
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-6 text-center">
            <Button variant="outline">
              Browse All Assets ({MOCK_ASSETS.length * 8} total)
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
