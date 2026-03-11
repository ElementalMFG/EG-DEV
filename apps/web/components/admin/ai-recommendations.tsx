'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Lightbulb, TrendingUp, Target, Zap, CheckCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface Recommendation {
  id: string
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  effort: 'low' | 'medium' | 'high'
  category: 'revenue' | 'marketing' | 'operations' | 'customer'
  aiConfidence: number
  estimatedValue?: string
}

const MOCK_RECOMMENDATIONS: Recommendation[] = [
  {
    id: '1',
    title: 'Upsell PA System to Top 5 Customers',
    description: 'AI detected 5 customers who frequently rent basic audio. Recommend PA System upgrade.',
    impact: 'high',
    effort: 'low',
    category: 'revenue',
    aiConfidence: 94,
    estimatedValue: '+$4,200/month'
  },
  {
    id: '2',
    title: 'Create Blog: "Event Lighting Trends 2025"',
    description: 'Keyword gap analysis shows opportunity for #3 ranking with 2,400 monthly searches.',
    impact: 'high',
    effort: 'low',
    category: 'marketing',
    aiConfidence: 88,
    estimatedValue: '+340 visitors/month'
  },
  {
    id: '3',
    title: 'Optimize Pricing for LED Wash Lights',
    description: 'Competitor analysis shows you can increase pricing by 12% and remain competitive.',
    impact: 'medium',
    effort: 'low',
    category: 'revenue',
    aiConfidence: 91,
    estimatedValue: '+$1,850/month'
  },
  {
    id: '4',
    title: 'Send Re-engagement Campaign to Dormant Customers',
    description: '23 customers haven\'t rented in 6+ months. AI-personalized email campaign ready.',
    impact: 'medium',
    effort: 'low',
    category: 'customer',
    aiConfidence: 86,
    estimatedValue: '~8 bookings expected'
  },
]

const IMPACT_CONFIG = {
  high: { label: 'High Impact', color: 'bg-neon-green/20 text-neon-green border-neon-green/30' },
  medium: { label: 'Medium Impact', color: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30' },
  low: { label: 'Low Impact', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
} as const

const CATEGORY_COLORS = {
  revenue: 'text-neon-green',
  marketing: 'text-neon-purple',
  operations: 'text-neon-cyan',
  customer: 'text-neon-orange',
} as const

export function AIRecommendations() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>(MOCK_RECOMMENDATIONS)

  const handleAction = (id: string, action: 'generate' | 'approve' | 'ignore') => {
    console.log(`Action: ${action} for recommendation ${id}`)
    // TODO: Implement actual action logic
    if (action === 'ignore') {
      setRecommendations(recommendations.filter(r => r.id !== id))
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-500" />
              AI Recommendations
            </CardTitle>
            <CardDescription>
              High-priority opportunities identified by AI • Act with one click
            </CardDescription>
          </div>
          <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/30">
            {recommendations.length} Opportunities
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {recommendations.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Target className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-lg font-medium">All opportunities actioned!</p>
            <p className="text-sm">AI is monitoring for new opportunities</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recommendations.map((rec) => {
              const impactConfig = IMPACT_CONFIG[rec.impact]
              const categoryColor = CATEGORY_COLORS[rec.category]

              return (
                <div
                  key={rec.id}
                  className="p-4 rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-700 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-sm font-semibold text-white">
                          {rec.title}
                        </h4>
                        <Badge variant="outline" className={cn("text-xs", impactConfig.color)}>
                          {impactConfig.label}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {rec.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs">
                        <span className={cn("font-medium", categoryColor)}>
                          {rec.category.charAt(0).toUpperCase() + rec.category.slice(1)}
                        </span>
                        <span className="text-muted-foreground">
                          {rec.aiConfidence}% AI Confidence
                        </span>
                        {rec.estimatedValue && (
                          <span className="flex items-center gap-1 text-neon-green font-medium">
                            <TrendingUp className="h-3 w-3" />
                            {rec.estimatedValue}
                          </span>
                        )}
                        <span className="text-muted-foreground">
                          Effort: {rec.effort}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleAction(rec.id, 'generate')}
                      className="bg-neon-green hover:bg-neon-green/90 text-black"
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      Generate Now
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleAction(rec.id, 'approve')}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleAction(rec.id, 'ignore')}
                      className="text-muted-foreground hover:text-red-500"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Ignore
                    </Button>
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
