'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Bot, CheckCircle, AlertCircle, Clock, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

// 16 AI Agents as defined in AUTONOMOUS-ADMIN-UNIFIED.md
const AI_AGENTS = [
  { id: 1, name: 'Lead Qualifier', status: 'active', lastAction: '2 min ago', tasksToday: 12 },
  { id: 2, name: 'Quote Generator', status: 'active', lastAction: '5 min ago', tasksToday: 8 },
  { id: 3, name: 'Blog Writer', status: 'active', lastAction: '1 hour ago', tasksToday: 3 },
  { id: 4, name: 'Social Publisher', status: 'active', lastAction: '15 min ago', tasksToday: 6 },
  { id: 5, name: 'Email Responder', status: 'active', lastAction: '3 min ago', tasksToday: 24 },
  { id: 6, name: 'SEO Optimizer', status: 'active', lastAction: '30 min ago', tasksToday: 5 },
  { id: 7, name: 'Inventory Optimizer', status: 'active', lastAction: '10 min ago', tasksToday: 7 },
  { id: 8, name: 'Pricing Adjuster', status: 'idle', lastAction: '2 hours ago', tasksToday: 2 },
  { id: 9, name: 'Customer Segmenter', status: 'active', lastAction: '45 min ago', tasksToday: 4 },
  { id: 10, name: 'Content Scheduler', status: 'active', lastAction: '20 min ago', tasksToday: 9 },
  { id: 11, name: 'Competitor Analyst', status: 'idle', lastAction: '3 hours ago', tasksToday: 1 },
  { id: 12, name: 'Review Responder', status: 'active', lastAction: '8 min ago', tasksToday: 5 },
  { id: 13, name: 'Equipment Recommender', status: 'active', lastAction: '12 min ago', tasksToday: 11 },
  { id: 14, name: 'Rental Reminder', status: 'active', lastAction: '6 min ago', tasksToday: 15 },
  { id: 15, name: 'Backlink Builder', status: 'idle', lastAction: '4 hours ago', tasksToday: 1 },
  { id: 16, name: 'Performance Monitor', status: 'active', lastAction: '1 min ago', tasksToday: 18 },
] as const

type AgentStatus = 'active' | 'idle' | 'error'

export function AIAgentStatus() {
  const activeCount = AI_AGENTS.filter(a => a.status === 'active').length
  const totalTasks = AI_AGENTS.reduce((sum, a) => sum + a.tasksToday, 0)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-neon-green" />
              AI Agent Status
            </CardTitle>
            <CardDescription>
              {activeCount} of {AI_AGENTS.length} agents active • {totalTasks} tasks completed today
            </CardDescription>
          </div>
          <Badge variant="outline" className="bg-neon-green/10 text-neon-green border-neon-green/30">
            <Zap className="h-3 w-3 mr-1" />
            All Systems Operational
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {AI_AGENTS.map((agent) => (
            <div
              key={agent.id}
              className={cn(
                "p-3 rounded-lg border transition-all duration-200",
                agent.status === 'active'
                  ? "bg-neon-green/5 border-neon-green/30 hover:border-neon-green/50"
                  : agent.status === 'idle'
                  ? "bg-gray-800 border-gray-700 hover:border-gray-600"
                  : "bg-red-900/10 border-red-500/30 hover:border-red-500/50"
              )}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <p className="text-sm font-medium text-white truncate">
                    {agent.name}
                  </p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <Clock className="h-3 w-3" />
                    {agent.lastAction}
                  </p>
                </div>
                {agent.status === 'active' ? (
                  <CheckCircle className="h-4 w-4 text-neon-green flex-shrink-0" />
                ) : agent.status === 'idle' ? (
                  <Clock className="h-4 w-4 text-gray-400 flex-shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {agent.tasksToday} tasks
                </span>
                <Badge
                  variant={agent.status === 'active' ? 'default' : 'secondary'}
                  className={cn(
                    "text-xs",
                    agent.status === 'active' && "bg-neon-green/20 text-neon-green border-neon-green/30"
                  )}
                >
                  {agent.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
