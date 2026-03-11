'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Settings, Zap, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface AutomationRule {
  id: string
  name: string
  category: 'content' | 'marketing' | 'sales' | 'operations'
  enabled: boolean
  confidenceLevel: 'low' | 'medium' | 'high' | 'auto'
  actionsPerDay: number
  successRate: number
}

const AUTOMATION_RULES: AutomationRule[] = [
  { id: '1', name: 'Lead Qualification', category: 'sales', enabled: true, confidenceLevel: 'high', actionsPerDay: 12, successRate: 94 },
  { id: '2', name: 'Blog Post Generation', category: 'content', enabled: true, confidenceLevel: 'medium', actionsPerDay: 3, successRate: 92 },
  { id: '3', name: 'Social Media Publishing', category: 'marketing', enabled: true, confidenceLevel: 'high', actionsPerDay: 6, successRate: 88 },
  { id: '4', name: 'Email Response', category: 'sales', enabled: true, confidenceLevel: 'auto', actionsPerDay: 24, successRate: 95 },
  { id: '5', name: 'Quote Generation', category: 'sales', enabled: true, confidenceLevel: 'medium', actionsPerDay: 8, successRate: 90 },
  { id: '6', name: 'SEO Optimization', category: 'marketing', enabled: true, confidenceLevel: 'high', actionsPerDay: 5, successRate: 91 },
  { id: '7', name: 'Inventory Optimization', category: 'operations', enabled: true, confidenceLevel: 'auto', actionsPerDay: 7, successRate: 89 },
  { id: '8', name: 'Pricing Adjustment', category: 'sales', enabled: false, confidenceLevel: 'medium', actionsPerDay: 2, successRate: 87 },
]

const CONFIDENCE_LABELS = {
  auto: 'Auto (AI Decides)',
  high: 'High (90%+)',
  medium: 'Medium (80%+)',
  low: 'Low (70%+)',
}

const CATEGORY_COLORS = {
  content: 'neon-purple',
  marketing: 'neon-cyan',
  sales: 'neon-green',
  operations: 'neon-orange',
}

export function AutomationRules() {
  const [rules, setRules] = useState<AutomationRule[]>(AUTOMATION_RULES)

  const toggleRule = (id: string) => {
    setRules(rules.map(rule =>
      rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
    ))
  }

  const updateConfidence = (id: string, level: 'low' | 'medium' | 'high' | 'auto') => {
    setRules(rules.map(rule =>
      rule.id === id ? { ...rule, confidenceLevel: level } : rule
    ))
  }

  const enabledCount = rules.filter(r => r.enabled).length
  const totalActions = rules.reduce((sum, r) => r.enabled ? sum + r.actionsPerDay : sum, 0)

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-2 border-neon-green/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Automations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-green">
              {enabledCount}/{rules.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {Math.round((enabledCount / rules.length) * 100)}% automation coverage
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-cyan/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Actions/Day
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-cyan">{totalActions}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Automated operations daily
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-purple/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Success Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-purple">
              {Math.round(rules.reduce((sum, r) => sum + r.successRate, 0) / rules.length)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Across all automations
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Automation Rules Table */}
      <Card className="border-2 border-neon-green/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-neon-green" />
            Automation Configuration
          </CardTitle>
          <CardDescription>
            Configure confidence levels and enable/disable AI automations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {rules.map((rule) => {
              const categoryColor = CATEGORY_COLORS[rule.category]

              return (
                <div
                  key={rule.id}
                  className={cn(
                    "p-4 rounded-lg border transition-all",
                    rule.enabled
                      ? "border-gray-800 bg-gray-900"
                      : "border-gray-800 bg-gray-950 opacity-60"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Zap className={cn("h-4 w-4", `text-${categoryColor}`)} />
                        <span className="text-sm font-semibold text-white">
                          {rule.name}
                        </span>
                        <Badge
                          variant="outline"
                          className={cn("text-xs", `bg-${categoryColor}/10 text-${categoryColor} border-${categoryColor}/30`)}
                        >
                          {rule.category}
                        </Badge>
                        {rule.enabled && (
                          <Badge variant="outline" className="text-xs bg-neon-green/10 text-neon-green border-neon-green/30">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Active
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center gap-6 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {rule.actionsPerDay} actions/day
                        </span>
                        <span className={cn(
                          "font-medium",
                          rule.successRate >= 90 ? "text-neon-green" : "text-yellow-500"
                        )}>
                          {rule.successRate}% success rate
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex flex-col gap-2">
                        <span className="text-xs text-muted-foreground">Confidence Level</span>
                        <Select
                          value={rule.confidenceLevel}
                          onValueChange={(value) => updateConfidence(rule.id, value as any)}
                          disabled={!rule.enabled}
                        >
                          <SelectTrigger className="w-[180px] h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="auto">{CONFIDENCE_LABELS.auto}</SelectItem>
                            <SelectItem value="high">{CONFIDENCE_LABELS.high}</SelectItem>
                            <SelectItem value="medium">{CONFIDENCE_LABELS.medium}</SelectItem>
                            <SelectItem value="low">{CONFIDENCE_LABELS.low}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex flex-col items-center gap-2">
                        <span className="text-xs text-muted-foreground">Enable</span>
                        <Switch
                          checked={rule.enabled}
                          onCheckedChange={() => toggleRule(rule.id)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Automation Statistics */}
      <Card className="border-2 border-neon-purple/20">
        <CardHeader>
          <CardTitle>Automation Performance (Last 30 Days)</CardTitle>
          <CardDescription>
            AI automation statistics and insights
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-muted-foreground">By Category</h4>
              {[
                { category: 'Sales', actions: 1320, success: 93, color: 'neon-green' },
                { category: 'Marketing', actions: 342, success: 89, color: 'neon-cyan' },
                { category: 'Content', actions: 147, success: 92, color: 'neon-purple' },
                { category: 'Operations', actions: 234, success: 88, color: 'neon-orange' },
              ].map((stat) => (
                <div key={stat.category} className="flex items-center justify-between p-3 rounded-lg border border-gray-800 bg-gray-900">
                  <div>
                    <div className={cn("text-sm font-medium", `text-${stat.color}`)}>
                      {stat.category}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {stat.actions} automated actions
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-neon-green">{stat.success}%</div>
                    <div className="text-xs text-muted-foreground">success</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-medium text-muted-foreground">Time Saved</h4>
              <div className="p-6 rounded-lg border border-gray-800 bg-gray-900 text-center">
                <div className="text-5xl font-bold text-neon-green mb-2">
                  247
                </div>
                <div className="text-sm text-muted-foreground mb-4">
                  Hours saved this month
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Badge variant="outline" className="bg-neon-green/10 text-neon-green border-neon-green/30">
                    Equivalent to 30.8 work days
                  </Badge>
                </div>
              </div>

              <div className="p-4 rounded-lg border border-neon-purple/30 bg-neon-purple/10">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-neon-purple flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-neon-purple mb-1">
                      AI Recommendation
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Enable "Pricing Adjustment" automation to save an additional 15 hours/month and increase revenue by 8-12%.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
