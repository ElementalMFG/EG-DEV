'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Search, MessageSquare, TrendingUp, Eye, Users, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

export function MarketingIntelligence() {
  return (
    <div className="space-y-6">
      {/* Marketing Overview Metrics */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-2 border-neon-purple/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Website Traffic
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-purple">12,847</div>
            <div className="flex items-center gap-2 mt-2">
              <Badge className="bg-neon-green/20 text-neon-green border-neon-green/30">
                <TrendingUp className="h-3 w-3 mr-1" />
                +23%
              </Badge>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-cyan/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Social Engagement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-cyan">8,542</div>
            <div className="flex items-center gap-2 mt-2">
              <Badge className="bg-neon-green/20 text-neon-green border-neon-green/30">
                <TrendingUp className="h-3 w-3 mr-1" />
                +18%
              </Badge>
              <span className="text-xs text-muted-foreground">total interactions</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-green/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Content Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-green">92/100</div>
            <div className="flex items-center gap-2 mt-2">
              <Badge className="bg-neon-green/20 text-neon-green border-neon-green/30">
                +5 points
              </Badge>
              <span className="text-xs text-muted-foreground">avg quality score</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* SEO Performance */}
      <Card className="border-2 border-neon-green/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-neon-green" />
            SEO Performance
          </CardTitle>
          <CardDescription>
            Keyword rankings and organic traffic metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            {/* Keywords Summary */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-muted-foreground">Top Keywords</h4>
              {[
                { keyword: 'audio equipment rental', position: 5, change: -3, searches: 2400 },
                { keyword: 'lighting equipment hire', position: 3, change: -1, searches: 1800 },
                { keyword: 'event production services', position: 12, change: +3, searches: 3200 },
                { keyword: 'DJ equipment rental', position: 7, change: 0, searches: 1600 },
              ].map((kw, index) => {
                const improved = kw.change < 0

                return (
                  <div
                    key={kw.keyword}
                    className="flex items-center justify-between p-3 rounded-lg border border-gray-800 bg-gray-900"
                  >
                    <div className="flex-1">
                      <div className="text-sm font-medium text-white mb-1">
                        {kw.keyword}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {kw.searches.toLocaleString()} searches/mo
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="bg-neon-green/10 text-neon-green border-neon-green/30">
                        #{kw.position}
                      </Badge>
                      {kw.change !== 0 && (
                        <span className={cn(
                          'text-xs font-medium',
                          improved ? 'text-neon-green' : 'text-red-500'
                        )}>
                          {improved ? <TrendingUp className="h-3 w-3 inline mr-1" /> : ''}
                          {Math.abs(kw.change)}
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Traffic Sources */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-muted-foreground">Traffic Sources</h4>
              {[
                { source: 'Organic Search', visitors: 5240, percentage: 65 },
                { source: 'Direct', visitors: 1890, percentage: 24 },
                { source: 'Social', visitors: 890, percentage: 11 },
              ].map((source, index) => (
                <div key={source.source} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{source.source}</span>
                    <span className="font-bold text-neon-green">
                      {source.visitors.toLocaleString()} ({source.percentage}%)
                    </span>
                  </div>
                  <div className="relative h-2 bg-gray-900 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${source.percentage}%` }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      className="h-full bg-gradient-to-r from-neon-green to-neon-cyan rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* LLMO Metrics */}
      <Card className="border-2 border-neon-purple/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-neon-purple" />
            LLMO (AI Search) Analytics
          </CardTitle>
          <CardDescription>
            Visibility across AI-powered search platforms
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { platform: 'ChatGPT', mentions: 47, sentiment: 'positive', trend: +12 },
              { platform: 'Perplexity', mentions: 32, sentiment: 'positive', trend: +8 },
              { platform: 'Claude', mentions: 28, sentiment: 'neutral', trend: -3 },
              { platform: 'Gemini', mentions: 19, sentiment: 'positive', trend: +15 },
              { platform: 'SearchGPT', mentions: 14, sentiment: 'positive', trend: +22 },
            ].map((platform) => {
              const isGrowing = platform.trend > 0

              return (
                <div
                  key={platform.platform}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-800 bg-gray-900"
                >
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-4 w-4 text-neon-purple" />
                    <div>
                      <div className="text-sm font-medium text-white">
                        {platform.platform}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {platform.mentions} mentions this month
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="outline"
                      className={cn(
                        'text-xs',
                        platform.sentiment === 'positive' ? 'bg-neon-green/10 text-neon-green border-neon-green/30' :
                        'bg-gray-500/10 text-gray-400 border-gray-500/30'
                      )}
                    >
                      {platform.sentiment}
                    </Badge>
                    <span className={cn(
                      'text-xs font-medium flex items-center gap-1',
                      isGrowing ? 'text-neon-green' : 'text-red-500'
                    )}>
                      <TrendingUp className="h-3 w-3" />
                      {Math.abs(platform.trend)}%
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Social Media Analytics */}
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { platform: 'Instagram', followers: 4247, growth: 18, engagement: 8.3, posts: 47 },
          { platform: 'Facebook', followers: 3892, growth: 12, engagement: 6.7, posts: 38 },
          { platform: 'Twitter', followers: 2156, growth: 24, engagement: 4.2, posts: 52 },
        ].map((social) => (
          <Card key={social.platform} className="border-2 border-neon-cyan/20">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-neon-cyan" />
                  {social.platform}
                </span>
                <Badge className="bg-neon-green/20 text-neon-green border-neon-green/30">
                  +{social.growth}%
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Followers</span>
                  <span className="text-lg font-bold text-neon-cyan">
                    {social.followers.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Engagement</span>
                  <span className="text-sm font-medium text-neon-green">
                    {social.engagement}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Posts (30d)</span>
                  <span className="text-sm font-medium">{social.posts}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Content Performance */}
      <Card className="border-2 border-neon-orange/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-neon-orange" />
            Top Performing Content
          </CardTitle>
          <CardDescription>
            Best performing blog posts and pages (last 30 days)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { title: 'How to Choose the Perfect Lighting Setup', views: 1247, engagement: 8.3, leads: 12 },
              { title: 'Top 10 Audio Equipment Trends for 2025', views: 1089, engagement: 7.9, leads: 9 },
              { title: 'Event Production Checklist: Complete Guide', views: 892, engagement: 6.4, leads: 7 },
              { title: 'DJ Equipment Rental Guide', views: 743, engagement: 5.8, leads: 5 },
            ].map((content, index) => (
              <div
                key={content.title}
                className="p-3 rounded-lg border border-gray-800 bg-gray-900"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white mb-2">
                      {content.title}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {content.views} views
                      </span>
                      <span className="text-neon-green font-medium">
                        {content.engagement}% engagement
                      </span>
                      <span className="text-neon-purple font-medium">
                        {content.leads} leads
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
