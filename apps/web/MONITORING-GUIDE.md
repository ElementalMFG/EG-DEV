# Monitoring & Observability Guide

**Project**: EG Sound and Lighting
**Last Updated**: January 2025

---

## 📊 Overview

This guide covers monitoring, logging, alerting, and observability for the production platform.

---

## 1. Vercel Analytics (Built-in)

### Setup

**Automatic** - Enabled by default for all Vercel deployments.

### What It Monitors

- **Web Vitals**:
  - Largest Contentful Paint (LCP) - Loading performance
  - First Input Delay (FID) - Interactivity
  - Cumulative Layout Shift (CLS) - Visual stability
  - First Contentful Paint (FCP)
  - Time to First Byte (TTFB)

- **Page Views**: Traffic and user sessions
- **Top Pages**: Most visited routes
- **Top Referrers**: Where traffic comes from
- **Devices**: Mobile vs Desktop breakdown
- **Countries**: Geographic distribution

### Access

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click **Analytics** tab

### Key Metrics to Watch

- **LCP < 2.5s**: Good loading performance
- **FID < 100ms**: Responsive interactivity
- **CLS < 0.1**: Minimal layout shifts
- **P75 Response Time**: 75th percentile API response

---

## 2. Supabase Monitoring (Database)

### Setup

**Automatic** - Available in Supabase Dashboard.

### What It Monitors

- **Database Size**: Storage usage and growth
- **API Requests**: Query volume and patterns
- **Database Connections**: Active connection pool
- **Query Performance**: Slow queries and optimization opportunities
- **Realtime Connections**: WebSocket connections
- **Storage Usage**: File uploads and bandwidth

### Access

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select project: `camfzsdrrslkvsgcmyxm`
3. Navigate to **Reports**

### Key Metrics to Watch

- **Database Size**: < 80% of plan limit
- **API Requests**: Stay within plan limits
- **Slow Queries**: > 1000ms should be investigated
- **Connection Pool**: < 80% utilization
- **Error Rate**: < 1% of total requests

### Slow Query Detection

```sql
-- Run in SQL Editor to find slow queries
SELECT
  mean_exec_time,
  calls,
  total_exec_time,
  query
FROM pg_stat_statements
WHERE mean_exec_time > 1000  -- queries slower than 1 second
ORDER BY mean_exec_time DESC
LIMIT 10;
```

### Database Health Check

```sql
-- Check table sizes
SELECT
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC
LIMIT 10;

-- Check index usage
SELECT
  schemaname,
  tablename,
  indexname,
  idx_scan,
  pg_size_pretty(pg_relation_size(indexrelid)) AS size
FROM pg_stat_user_indexes
WHERE idx_scan = 0  -- unused indexes
ORDER BY pg_relation_size(indexrelid) DESC;
```

---

## 3. Error Tracking (Sentry - Optional)

### Setup

```bash
cd apps/web

# Install Sentry
npm install @sentry/nextjs

# Initialize
npx @sentry/wizard@latest -i nextjs
```

### Configuration

Add to `.env.local`:
```bash
NEXT_PUBLIC_SENTRY_DSN=https://...@sentry.io/...
SENTRY_ORG=your-org
SENTRY_PROJECT=eg-sound-lighting
SENTRY_AUTH_TOKEN=your-auth-token
```

### What It Monitors

- **JavaScript Errors**: Frontend exceptions
- **API Errors**: Backend exceptions
- **Performance**: Slow transactions
- **Breadcrumbs**: User actions leading to errors
- **Releases**: Track errors by deployment
- **User Context**: Who experienced errors

### Key Features

- **Real-time Alerts**: Email/Slack on critical errors
- **Stack Traces**: Full error context
- **Source Maps**: Readable production errors
- **Error Grouping**: Similar errors grouped together
- **Trend Analysis**: Error rate over time

### Alert Configuration

1. Go to Sentry Dashboard
2. **Alerts** → **Create Alert Rule**
3. Configure conditions:
   ```
   IF error count > 10 in 5 minutes
   THEN send email to team@example.com
   ```

---

## 4. Uptime Monitoring

### Option A: UptimeRobot (Free)

**Setup**:
1. Go to [UptimeRobot](https://uptimerobot.com)
2. Create account (free plan)
3. Add monitors:
   - **HTTP(s)**: `https://yourdomain.com` (every 5 min)
   - **Keyword**: Check for specific text on page
   - **Ping**: Server availability

**Alerts**:
- Email notifications
- Slack/Discord webhooks
- SMS (paid plans)

### Option B: Better Uptime

**Setup**:
1. Go to [Better Uptime](https://betteruptime.com)
2. Create account
3. Add HTTP monitor
4. Configure status page (public uptime display)

**Features**:
- Incident management
- Status page
- Call rotations
- Heartbeat monitoring

### Custom Health Check Endpoint

Create: `app/api/health/route.ts`

```typescript
import { NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    // Check database connection
    const supabase = await createServerClient()
    const { error } = await supabase.from('equipment').select('count').limit(1)

    if (error) {
      return NextResponse.json(
        { status: 'unhealthy', error: 'database_error' },
        { status: 503 }
      )
    }

    return NextResponse.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      services: {
        database: 'ok',
        api: 'ok'
      }
    })
  } catch (error) {
    return NextResponse.json(
      { status: 'unhealthy', error: 'internal_error' },
      { status: 503 }
    )
  }
}
```

**Monitor this endpoint**: `https://yourdomain.com/api/health`

---

## 5. Log Management

### Vercel Logs

**Access**:
1. Vercel Dashboard → Deployments
2. Select deployment
3. **Functions** tab → View logs

**Log Levels**:
- `console.log()` - Info
- `console.warn()` - Warning
- `console.error()` - Error

**Retention**: 1-7 days depending on plan

### Structured Logging

Create: `lib/logger.ts`

```typescript
export const logger = {
  info: (message: string, meta?: any) => {
    console.log(JSON.stringify({
      level: 'info',
      message,
      timestamp: new Date().toISOString(),
      ...meta
    }))
  },

  error: (message: string, error?: Error, meta?: any) => {
    console.error(JSON.stringify({
      level: 'error',
      message,
      error: error?.message,
      stack: error?.stack,
      timestamp: new Date().toISOString(),
      ...meta
    }))
  },

  warn: (message: string, meta?: any) => {
    console.warn(JSON.stringify({
      level: 'warn',
      message,
      timestamp: new Date().toISOString(),
      ...meta
    }))
  }
}
```

**Usage**:
```typescript
import { logger } from '@/lib/logger'

logger.info('Order created', { orderId: order.id, total: order.total })
logger.error('Payment failed', error, { orderId: order.id })
```

### External Log Service (Optional)

**LogTail, Papertrail, or Logtail**:
- Longer retention (30+ days)
- Advanced search and filtering
- Alerts on log patterns
- Log aggregation

---

## 6. Performance Monitoring

### Lighthouse CI

Create: `.github/workflows/lighthouse.yml`

```yaml
name: Lighthouse CI

on:
  pull_request:
  push:
    branches: [main]

jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install dependencies
        run: npm ci

      - name: Build application
        run: npm run build

      - name: Run Lighthouse CI
        run: |
          npm install -g @lhci/cli
          lhci autorun
        env:
          LHCI_GITHUB_APP_TOKEN: ${{ secrets.LHCI_GITHUB_APP_TOKEN }}
```

### Web Vitals Tracking

Add to `app/layout.tsx`:

```typescript
'use client'

import { useReportWebVitals } from 'next/web-vitals'

export function WebVitals() {
  useReportWebVitals((metric) => {
    // Send to analytics
    console.log(metric)

    // Or send to custom endpoint
    fetch('/api/analytics/vitals', {
      method: 'POST',
      body: JSON.stringify(metric)
    })
  })

  return null
}
```

---

## 7. Business Metrics Dashboard

### Key Metrics to Track

#### Revenue Metrics
- **Total Revenue** (daily, weekly, monthly)
- **Average Order Value (AOV)**
- **Revenue by Category** (equipment type)
- **Revenue by Customer Tier** (retail, pro, enterprise, vip)

#### Customer Metrics
- **New Customers** (daily, weekly)
- **Active Customers** (last 30 days)
- **Customer Retention Rate**
- **Customer Lifetime Value (LTV)**
- **Churn Rate**

#### Operational Metrics
- **Equipment Utilization Rate**
- **Rental Duration Average**
- **Return On-Time Rate**
- **Inventory Turnover**

#### Order Metrics
- **Orders Placed** (daily count)
- **Order Fulfillment Time**
- **Payment Success Rate**
- **Cart Abandonment Rate**

### Custom Analytics Query

Create: `lib/analytics/business-metrics.ts`

```typescript
import { createServerClient } from '@/lib/supabase/server'

export async function getDailyRevenue(date: Date) {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from('orders')
    .select('total_amount')
    .eq('status', 'completed')
    .gte('created_at', date.toISOString())
    .lt('created_at', new Date(date.getTime() + 86400000).toISOString())

  if (error) throw error

  return data.reduce((sum, order) => sum + order.total_amount, 0)
}

export async function getEquipmentUtilization() {
  const supabase = await createServerClient()

  const { data, error } = await supabase.rpc('get_equipment_utilization')

  if (error) throw error
  return data
}
```

---

## 8. Alerting Strategy

### Critical Alerts (Immediate Action)

**Trigger immediately via**:
- SMS
- Phone call
- PagerDuty

**Conditions**:
- Site down (> 5 minutes)
- Payment processing failures (> 10% rate)
- Database connection failures
- Critical errors (500) > 100/hour

### High Priority Alerts (Within 1 hour)

**Trigger via**:
- Email
- Slack

**Conditions**:
- API response time > 5s (P95)
- Error rate > 5%
- Database queries slow (> 3s)
- Cron jobs failing

### Medium Priority Alerts (Within 24 hours)

**Trigger via**:
- Email digest

**Conditions**:
- Disk usage > 80%
- Database size > 80% of plan
- Unusual traffic patterns
- Failed background jobs

### Alert Channels Configuration

**Slack Webhook**:
```bash
# Add to .env
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...
```

Create: `lib/alerts/slack.ts`

```typescript
export async function sendSlackAlert(message: string, severity: 'critical' | 'warning' | 'info') {
  const color = {
    critical: '#FF0000',
    warning: '#FFA500',
    info: '#0000FF'
  }[severity]

  await fetch(process.env.SLACK_WEBHOOK_URL!, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      attachments: [{
        color,
        title: `[${severity.toUpperCase()}] EG Sound and Lighting`,
        text: message,
        footer: 'Platform Monitoring',
        ts: Math.floor(Date.now() / 1000)
      }]
    })
  })
}
```

---

## 9. Monitoring Dashboard

### Quick Reference Dashboard

Create a simple status page: `app/admin/monitoring/page.tsx`

```typescript
export default async function MonitoringPage() {
  const [
    databaseHealth,
    apiHealth,
    orderCount,
    errorRate
  ] = await Promise.all([
    checkDatabaseHealth(),
    checkAPIHealth(),
    getTodayOrderCount(),
    getErrorRate()
  ])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">System Monitoring</h1>

      <div className="grid grid-cols-4 gap-4">
        <MetricCard
          title="Database"
          value={databaseHealth ? 'Healthy' : 'Unhealthy'}
          status={databaseHealth ? 'success' : 'error'}
        />

        <MetricCard
          title="API"
          value={apiHealth ? 'Healthy' : 'Unhealthy'}
          status={apiHealth ? 'success' : 'error'}
        />

        <MetricCard
          title="Orders Today"
          value={orderCount}
          status="info"
        />

        <MetricCard
          title="Error Rate"
          value={`${errorRate}%`}
          status={errorRate < 1 ? 'success' : 'warning'}
        />
      </div>
    </div>
  )
}
```

---

## 10. Regular Maintenance Checklist

### Daily
- [ ] Check error logs in Vercel
- [ ] Review failed payment attempts
- [ ] Check cron job execution logs
- [ ] Monitor API response times

### Weekly
- [ ] Review Supabase database size
- [ ] Check slow query report
- [ ] Review customer support tickets
- [ ] Analyze traffic patterns
- [ ] Check for unused indexes

### Monthly
- [ ] Review all alert configurations
- [ ] Analyze cost trends (Supabase, Vercel, APIs)
- [ ] Security audit (dependencies, access logs)
- [ ] Performance optimization review
- [ ] Backup verification test
- [ ] Review and update documentation

### Quarterly
- [ ] Disaster recovery drill
- [ ] Penetration testing
- [ ] Load testing
- [ ] Dependency updates
- [ ] Architecture review

---

## 📊 Monitoring Costs

### Free Tier (Sufficient for Start)
- **Vercel Analytics**: Included
- **Supabase Monitoring**: Included
- **UptimeRobot**: Free (5 monitors)
- **GitHub Actions**: 2000 minutes/month free

### Paid Options (Scale-Up)
- **Sentry**: $26/month (Developer plan)
- **Better Uptime**: $20/month
- **LogTail**: $20/month
- **Datadog**: $15/host/month

**Total Monthly (All Paid)**: ~$80/month

---

## 🚨 Incident Response

### When Something Goes Wrong

1. **Assess Severity**
   - Critical: Site down, data loss, security breach
   - High: Degraded performance, partial outage
   - Medium: Non-critical feature broken
   - Low: Minor bug, cosmetic issue

2. **Immediate Actions**
   - Check status of all services
   - Review recent deployments
   - Check error logs
   - Notify team if critical

3. **Rollback if Needed**
   ```bash
   # Vercel rollback
   vercel rollback

   # Or promote previous deployment in dashboard
   ```

4. **Post-Incident**
   - Document what happened
   - Root cause analysis
   - Implement preventive measures
   - Update runbooks

---

**Status**: ✅ Monitoring guide complete

**Next**: Set up monitoring services during deployment
