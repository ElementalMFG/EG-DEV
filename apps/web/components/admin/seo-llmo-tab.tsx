'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Search, TrendingUp, TrendingDown, Sparkles, Link as LinkIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Keyword {
  id: string
  keyword: string
  position: number
  previousPosition: number
  volume: number
  difficulty: number
}

interface LLMOMetric {
  id: string
  source: string
  mentions: number
  sentiment: 'positive' | 'neutral' | 'negative'
  trend: number
}

const MOCK_KEYWORDS: Keyword[] = [
  { id: '1', keyword: 'audio equipment rental', position: 5, previousPosition: 8, volume: 2400, difficulty: 45 },
  { id: '2', keyword: 'lighting equipment hire', position: 3, previousPosition: 4, volume: 1800, difficulty: 38 },
  { id: '3', keyword: 'event production services', position: 12, previousPosition: 15, volume: 3200, difficulty: 52 },
  { id: '4', keyword: 'DJ equipment rental', position: 7, previousPosition: 7, volume: 1600, difficulty: 42 },
  { id: '5', keyword: 'stage lighting rental', position: 4, previousPosition: 6, volume: 2100, difficulty: 48 },
]

const MOCK_LLMO: LLMOMetric[] = [
  { id: '1', source: 'ChatGPT', mentions: 47, sentiment: 'positive', trend: 12 },
  { id: '2', source: 'Perplexity', mentions: 32, sentiment: 'positive', trend: 8 },
  { id: '3', source: 'Claude', mentions: 28, sentiment: 'neutral', trend: -3 },
  { id: '4', source: 'Gemini', mentions: 19, sentiment: 'positive', trend: 15 },
]

export function SEOLLMOTab() {
  const avgPosition = Math.round(MOCK_KEYWORDS.reduce((sum, k) => sum + k.position, 0) / MOCK_KEYWORDS.length)
  const totalMentions = MOCK_LLMO.reduce((sum, m) => sum + m.mentions, 0)

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* SEO Keywords */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-neon-green" />
            SEO Keyword Rankings
          </CardTitle>
          <CardDescription>
            Top 5 keywords • Avg position: #{avgPosition}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {MOCK_KEYWORDS.map((keyword) => {
              const change = keyword.previousPosition - keyword.position
              const isImproving = change > 0

              return (
                <div
                  key={keyword.id}
                  className="p-3 rounded-lg border border-gray-800 bg-gray-900"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white mb-1">
                        {keyword.keyword}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{keyword.volume.toLocaleString()} searches/mo</span>
                        <span>Difficulty: {keyword.difficulty}%</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-neon-green/10 text-neon-green border-neon-green/30">
                        #{keyword.position}
                      </Badge>
                      {change !== 0 && (
                        <div className={cn(
                          "flex items-center gap-1 text-xs font-medium",
                          isImproving ? "text-neon-green" : "text-red-500"
                        )}>
                          {isImproving ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          {Math.abs(change)}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* LLMO Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-neon-purple" />
            LLMO (AI Search) Metrics
          </CardTitle>
          <CardDescription>
            {totalMentions} total mentions across AI platforms
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {MOCK_LLMO.map((metric) => {
              const isGrowing = metric.trend > 0

              return (
                <div
                  key={metric.id}
                  className="p-3 rounded-lg border border-gray-800 bg-gray-900"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="h-4 w-4 text-neon-purple" />
                        <p className="text-sm font-medium text-white">
                          {metric.source}
                        </p>
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs",
                            metric.sentiment === 'positive' ? "bg-neon-green/10 text-neon-green border-neon-green/30" :
                            metric.sentiment === 'negative' ? "bg-red-500/10 text-red-500 border-red-500/30" :
                            "bg-gray-500/10 text-gray-400 border-gray-500/30"
                          )}
                        >
                          {metric.sentiment}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="font-medium text-neon-green">
                          {metric.mentions} mentions
                        </span>
                        <span className={cn(
                          "flex items-center gap-1",
                          isGrowing ? "text-neon-green" : "text-red-500"
                        )}>
                          {isGrowing ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          {Math.abs(metric.trend)}% vs last month
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Backlink Building Progress */}
          <div className="mt-6 p-4 rounded-lg border border-gray-800 bg-gray-900">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <LinkIcon className="h-4 w-4 text-neon-cyan" />
                <span className="text-sm font-medium text-white">Backlink Building</span>
              </div>
              <Badge variant="outline" className="bg-neon-cyan/10 text-neon-cyan border-neon-cyan/30">
                AI Active
              </Badge>
            </div>
            <div className="text-xs text-muted-foreground">
              <p>147 backlinks acquired this month</p>
              <p className="mt-1">32 high-authority domains targeted</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
