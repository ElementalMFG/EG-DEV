/**
 * Process Notification Queue API
 * PHASE7: Cron job endpoint for processing notification queue
 */

import { NextRequest, NextResponse } from 'next/server'
import { processNotificationQueue, getQueueStats } from '@/lib/integrations/notification-queue'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    // Verify cron secret (for security)
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET || 'development-secret'

    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Process the queue
    const result = await processNotificationQueue()

    // Get updated stats
    const stats = getQueueStats()

    return NextResponse.json({
      success: true,
      processed: result.processed,
      sent: result.sent,
      failed: result.failed,
      queueStats: stats,
    })
  } catch (error) {
    console.error('Queue processing error:', error)
    return NextResponse.json(
      { error: 'Failed to process queue' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    // Get queue statistics
    const stats = getQueueStats()

    return NextResponse.json({
      success: true,
      stats,
    })
  } catch (error) {
    console.error('Failed to get queue stats:', error)
    return NextResponse.json(
      { error: 'Failed to get queue stats' },
      { status: 500 }
    )
  }
}
