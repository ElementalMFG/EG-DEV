# EG Sound and Lighting - Deployment Guide

**Last Updated**: January 2025
**Target**: Production Deployment on Vercel + Supabase

---

## 📋 Prerequisites

Before deploying, ensure you have:

- [x] Supabase project created (ID: `camfzsdrrslkvsgcmyxm`)
- [ ] Vercel account with team/pro plan (for cron jobs)
- [ ] Domain name (optional but recommended)
- [ ] Stripe account (test + production)
- [ ] Resend/SendGrid account
- [ ] Twilio account
- [ ] Google AI API key (Gemini)

---

## Phase 1: Database Setup (Supabase)

### Step 1: Get Database Credentials

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Navigate to your project: `camfzsdrrslkvsgcmyxm`
3. Go to **Settings** → **Database**
4. Find or reset the database password
5. Note the connection strings

**You'll need**:
- Project URL: `https://camfzsdrrslkvsgcmyxm.supabase.co`
- Anon key: From **Settings** → **API**
- Service role key: From **Settings** → **API** (keep secret!)
- Database password: From **Settings** → **Database**

### Step 2: Apply Database Migrations

**Option A: Using Supabase CLI (Recommended)**

```bash
cd apps/web

# Install Supabase CLI globally
npm install -g supabase

# Link to your project
supabase link --project-ref camfzsdrrslkvsgcmyxm

# Push migrations
supabase db push

# Verify
supabase db diff
```

**Option B: Using psql directly**

```bash
cd apps/web

# Set password as environment variable
export PGPASSWORD='your-database-password'

# Apply migrations in order
psql -h aws-0-us-west-1.pooler.supabase.com \
  -p 6543 \
  -U postgres.camfzsdrrslkvsgcmyxm \
  -d postgres \
  -f supabase/migrations/20250929000000_extensions.sql

psql ... -f supabase/migrations/20250930000000_initial_schema.sql
psql ... -f supabase/migrations/20251001000000_pgvector_functions.sql
psql ... -f supabase/migrations/20251002000000_business_functions.sql
```

**Option C: Using Supabase Dashboard**

1. Go to **SQL Editor** in Supabase Dashboard
2. Copy content from each migration file
3. Run in order:
   - `20250929000000_extensions.sql`
   - `20250930000000_initial_schema.sql`
   - `20251001000000_pgvector_functions.sql`
   - `20251002000000_business_functions.sql`

### Step 3: Load Seed Data

```bash
# Using CLI
supabase db seed

# OR using psql
psql ... -f supabase/seed.sql
```

### Step 4: Enable Realtime

1. Go to **Database** → **Replication** in Supabase Dashboard
2. Enable replication for these tables:
   - `equipment`
   - `orders`
   - `rentals`
   - `customer_notifications`
   - `shopping_cart`
   - `payments`

### Step 5: Configure Storage Buckets

1. Go to **Storage** in Supabase Dashboard
2. Create these buckets:
   - `equipment-images` (public)
   - `customer-uploads` (private)
   - `documents` (private)
3. Set up storage policies for each bucket

---

## Phase 2: External Service Setup

### Stripe Configuration

**Production Setup**:
1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Switch to **Production** mode (if in test mode)
3. Get API keys:
   - **Publishable key**: Dashboard → Developers → API keys
   - **Secret key**: Dashboard → Developers → API keys
4. Create webhook endpoint:
   - URL: `https://your-domain.com/api/webhooks/stripe`
   - Events to select:
     ```
     payment_intent.succeeded
     payment_intent.payment_failed
     charge.refunded
     customer.created
     customer.updated
     invoice.paid
     invoice.payment_failed
     checkout.session.completed
     ```
5. Get webhook signing secret

### Email Service (Resend)

**Production Setup**:
1. Go to [Resend Dashboard](https://resend.com)
2. Verify your domain:
   - Add DNS records (SPF, DKIM, DMARC)
   - Wait for verification (can take 24-48 hours)
3. Create API key (production)
4. Set sending domain in environment variables

**Alternative: SendGrid**
1. Go to [SendGrid Dashboard](https://app.sendgrid.com)
2. Verify domain (Settings → Sender Authentication)
3. Create API key with **Mail Send** permission
4. Set `EMAIL_PROVIDER=sendgrid` in environment

### SMS Service (Twilio)

**Production Setup**:
1. Go to [Twilio Console](https://console.twilio.com)
2. Get Account SID and Auth Token
3. Get or purchase a phone number
4. Enable SMS capabilities on the number
5. Configure messaging service (optional for better deliverability)

### Google AI (Gemini)

**Production Setup**:
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create production API key
3. Enable Gemini API access
4. Set up billing (pay-as-you-go)
5. Configure rate limits/quotas

---

## Phase 3: Vercel Deployment

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Connect Repository

**Option A: Via Vercel Dashboard**
1. Go to [Vercel Dashboard](https://vercel.com)
2. Click **Add New Project**
3. Import your Git repository
4. Select `apps/web` as root directory
5. Framework preset: **Next.js**

**Option B: Via CLI**
```bash
cd apps/web
vercel
```

### Step 3: Configure Environment Variables

**In Vercel Dashboard** (Settings → Environment Variables):

```bash
# Database
NEXT_PUBLIC_SUPABASE_URL=https://camfzsdrrslkvsgcmyxm.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Google AI
GOOGLE_AI_API_KEY=your-google-ai-key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Email
EMAIL_PROVIDER=resend
EMAIL_FROM=noreply@yourdomain.com
RESEND_API_KEY=re_...

# SMS
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+1...

# Cron
CRON_SECRET=generate-random-secret-key

# App
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NODE_ENV=production
```

**Generate CRON_SECRET**:
```bash
openssl rand -base64 32
```

### Step 4: Configure Build Settings

**In `vercel.json`** (create if doesn't exist):

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "crons": [
    {
      "path": "/api/notifications/process-queue",
      "schedule": "*/5 * * * *"
    }
  ]
}
```

### Step 5: Deploy

```bash
# Preview deployment
vercel

# Production deployment
vercel --prod
```

---

## Phase 4: Post-Deployment Configuration

### Step 1: Update Stripe Webhook URL

1. Go to Stripe Dashboard → Webhooks
2. Update endpoint URL to production: `https://yourdomain.com/api/webhooks/stripe`
3. Test webhook delivery

### Step 2: Configure Domain (Optional)

**In Vercel Dashboard**:
1. Go to **Settings** → **Domains**
2. Add your custom domain
3. Configure DNS records as instructed
4. Wait for DNS propagation (can take 24-48 hours)
5. Enable HTTPS (automatic with Vercel)

### Step 3: Test Authentication

```bash
# Test signup
curl -X POST https://yourdomain.com/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "SecurePassword123!",
    "first_name": "Test",
    "last_name": "User"
  }'

# Test login
curl -X POST https://yourdomain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "SecurePassword123!"
  }'
```

### Step 4: Create Admin Users

**Via Supabase Dashboard** (SQL Editor):

```sql
-- First, create user in Supabase Auth
-- Go to Authentication → Users → Add User

-- Then link to admin_users table
INSERT INTO admin_users (email, first_name, last_name, role, is_active, user_id)
VALUES (
  'admin@yourdomain.com',
  'Admin',
  'User',
  'super_admin',
  true,
  'auth-user-id-from-supabase'  -- Get from Auth > Users
);
```

### Step 5: Verify Cron Jobs

**Check if cron is running**:
```bash
# View cron logs in Vercel Dashboard
# Go to Deployments → Select deployment → Functions → Cron

# Or test manually
curl -X POST https://yourdomain.com/api/notifications/process-queue \
  -H "Authorization: Bearer your-cron-secret"
```

---

## Phase 5: Monitoring & Analytics

### Set Up Error Tracking (Sentry)

**1. Install Sentry**:
```bash
cd apps/web
npm install @sentry/nextjs
```

**2. Initialize**:
```bash
npx @sentry/wizard@latest -i nextjs
```

**3. Add DSN to environment**:
```bash
NEXT_PUBLIC_SENTRY_DSN=https://...@sentry.io/...
```

### Set Up Performance Monitoring

**Vercel Analytics** (included):
- Enabled automatically
- View in Vercel Dashboard → Analytics

**Google Analytics** (optional):
```bash
# Add to .env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

**Add to `app/layout.tsx`**:
```tsx
import Script from 'next/script'

{process.env.NEXT_PUBLIC_GA_ID && (
  <>
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
      strategy="afterInteractive"
    />
    <Script id="google-analytics" strategy="afterInteractive">
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
      `}
    </Script>
  </>
)}
```

---

## Phase 6: Security Checklist

### Environment Security
- [x] All API keys in environment variables (not hardcoded)
- [ ] Service role key never exposed to client
- [ ] Cron secret configured
- [ ] Webhook secrets configured
- [ ] HTTPS enabled (automatic with Vercel)

### Database Security
- [x] RLS enabled on all tables
- [x] Row-level policies implemented
- [ ] Service role key used only server-side
- [ ] Database password rotated
- [ ] Connection pooling enabled

### API Security
- [ ] Rate limiting configured (Vercel Pro)
- [ ] Input validation on all endpoints
- [ ] CORS configured properly
- [ ] CSRF protection enabled
- [ ] SQL injection protection (using Supabase)

### Content Security
```typescript
// Add to next.config.js
const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline' *.googletagmanager.com;
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: blob: *.supabase.co;
  font-src 'self';
  connect-src 'self' *.supabase.co *.stripe.com *.twilio.com;
`

module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: ContentSecurityPolicy.replace(/\s{2,}/g, ' ').trim()
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          }
        ]
      }
    ]
  }
}
```

---

## Phase 7: Testing Checklist

### Functional Testing

#### Authentication
- [ ] User signup creates customer record
- [ ] Email verification works
- [ ] Login returns correct JWT
- [ ] Session persists
- [ ] Password reset sends email
- [ ] Admin login works
- [ ] Customer login works

#### E-commerce
- [ ] Add items to cart
- [ ] Update cart quantities
- [ ] Apply tier-based discounts
- [ ] Checkout creates order
- [ ] Stripe payment processes
- [ ] Order confirmation email sent
- [ ] Order appears in customer portal

#### Rentals
- [ ] Check equipment availability
- [ ] Create rental booking
- [ ] Rental cost calculated correctly
- [ ] Availability calendar updates
- [ ] Rental reminder emails sent
- [ ] Return process works

#### Admin Functions
- [ ] View all orders
- [ ] Update order status
- [ ] View all customers
- [ ] Generate reports
- [ ] AI flows execute
- [ ] HITL approval system works

#### Real-time Features
- [ ] Inventory updates reflect immediately
- [ ] Order status changes notify customer
- [ ] Notifications appear in real-time
- [ ] Cart syncs across tabs

### Performance Testing
- [ ] Page load < 3 seconds
- [ ] API response < 500ms average
- [ ] Images optimized and lazy-loaded
- [ ] Build size < 1MB for client bundle
- [ ] Lighthouse score > 90

### Load Testing
```bash
# Install artillery
npm install -g artillery

# Create load test
artillery quick --count 100 --num 10 https://yourdomain.com
```

---

## Phase 8: Maintenance & Monitoring

### Daily Checks
- [ ] Check error rate in Sentry
- [ ] Review failed payments
- [ ] Monitor API usage (Gemini, Twilio, etc.)
- [ ] Check notification queue status

### Weekly Checks
- [ ] Review database performance
- [ ] Check storage usage
- [ ] Review AI operation costs
- [ ] Analyze customer feedback
- [ ] Check for security updates

### Monthly Checks
- [ ] Database backup verification
- [ ] Cost optimization review
- [ ] Feature usage analytics
- [ ] A/B test results
- [ ] Infrastructure scaling needs

### Backup Strategy

**Database Backups** (Supabase):
- Automatic daily backups (included)
- Enable Point-in-Time Recovery (PITR) for Pro plan
- Manual backup before major changes

**Code Backups**:
- Git repository (primary)
- Tagged releases for each deployment
- Vercel deployment history

---

## Phase 9: Rollback Plan

### If Deployment Fails

**Option 1: Revert in Vercel**
1. Go to Deployments
2. Find last working deployment
3. Click **Promote to Production**

**Option 2: Revert via CLI**
```bash
vercel rollback
```

### If Database Migration Fails

**Restore from backup**:
```bash
# Via Supabase CLI
supabase db restore backup-id

# Or via dashboard
# Go to Database → Backups → Restore
```

---

## Phase 10: Scaling Considerations

### Database Scaling (Supabase)
- **Starter**: Up to 500MB, 2GB bandwidth
- **Pro**: Up to 8GB, 50GB bandwidth, daily backups
- **Team**: Up to 100GB, 200GB bandwidth, PITR
- **Enterprise**: Unlimited, dedicated support

**When to upgrade**:
- Database > 80% of limit
- Queries getting slower
- Need PITR
- More concurrent connections needed

### Application Scaling (Vercel)
- **Hobby**: 100GB bandwidth, 6000 build minutes
- **Pro**: 1TB bandwidth, unlimited builds
- **Enterprise**: Custom limits

**Auto-scaling**: Enabled by default on Vercel

### Cost Estimates

**Monthly costs at scale**:
```
Supabase Pro:         $25/month
Vercel Pro:           $20/user/month
Stripe (1000 orders): ~$300 + 2.9% of revenue
Resend (10k emails):  $20/month
Twilio (1000 SMS):    ~$8/month
Google AI (10k calls): ~$20/month

Total base:           ~$393/month + transaction fees
```

---

## 🎉 Deployment Complete!

Your application should now be live at: **https://yourdomain.com**

### Next Steps
1. Share credentials with team
2. Set up monitoring dashboards
3. Configure CI/CD pipeline
4. Plan feature releases
5. Collect user feedback

---

## 📞 Support Resources

- **Vercel**: [docs.vercel.com](https://docs.vercel.com)
- **Supabase**: [supabase.com/docs](https://supabase.com/docs)
- **Next.js**: [nextjs.org/docs](https://nextjs.org/docs)
- **Stripe**: [stripe.com/docs](https://stripe.com/docs)

---

**Status**: Ready for Production Deployment ✅

**Last Updated**: January 2025
