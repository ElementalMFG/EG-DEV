/**
 * AI Orchestrator Dashboard
 * PHASE2.1.1: Main admin command center for autonomous business operations
 * Target: <5 min/day admin time with 95%+ autonomous operation
 */

import { requireAdmin } from '@/lib/auth/auth-helpers'
import { AIAgentStatus } from '@/components/admin/ai-agent-status'
import { PerformanceSummary } from '@/components/admin/performance-summary'
import { ApprovalQueue } from '@/components/admin/approval-queue'
import { AIActivityFeed } from '@/components/admin/ai-activity-feed'
import { AIRecommendations } from '@/components/admin/ai-recommendations'
import { UpcomingSchedule } from '@/components/admin/upcoming-schedule'

export default async function AIOrchestrator() {
  await requireAdmin()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          AI Orchestrator
        </h1>
        <p className="text-muted-foreground">
          Autonomous business intelligence and operations command center
        </p>
      </div>

      {/* Performance Summary - Top Row */}
      <PerformanceSummary />

      {/* AI Agent Status - 16 Agents */}
      <AIAgentStatus />

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Approval Queue */}
          <ApprovalQueue />

          {/* AI Recommendations */}
          <AIRecommendations />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* AI Activity Feed */}
          <AIActivityFeed />

          {/* Upcoming Schedule */}
          <UpcomingSchedule />
        </div>
      </div>
    </div>
  )
}
