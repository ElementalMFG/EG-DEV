# Pre-Deployment Checklist

**Project**: EG Sound and Lighting
**Environment**: Production
**Date**: January 2025

---

## ✅ Quick Start Guide

Follow these steps in order to deploy to production:

### Step 1: Get Supabase Credentials (15 min)

1. **Login to Supabase Dashboard**
   - Go to: https://supabase.com/dashboard/project/camfzsdrrslkvsgcmyxm
   - Login with your credentials

2. **Get API Keys**
   - Navigate to: **Settings** → **API**
   - Copy **Project URL**: `https://camfzsdrrslkvsgcmyxm.supabase.co`
   - Copy **anon/public key** (starts with `eyJ...`)
   - Copy **service_role key** (starts with `eyJ...`)
   - ⚠️ **IMPORTANT**: Never commit service_role key to git!

3. **Get Database Password**
   - Navigate to: **Settings** → **Database**
   - Copy or reset the database password
   - Save securely (you'll need this for migrations)

4. **Update `.env.local`**
   ```bash
   cd apps/web

   # Replace these values in .env.local
   NEXT_PUBLIC_SUPABASE_URL=https://camfzsdrrslkvsgcmyxm.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-real-anon-key>
   SUPABASE_SERVICE_ROLE_KEY=<your-real-service-role-key>
   ```

### Step 2: Apply Database Migrations (15 min)

**Method A: Using Supabase CLI (Recommended)**

```bash
cd apps/web

# Link to your project
npx supabase link --project-ref camfzsdrrslkvsgcmyxm
# When prompted, enter your database password

# Push all migrations
npx supabase db push

# Verify migrations applied
npx supabase db diff
# Should show "No schema changes detected"
```

**Method B: Using SQL Editor (If CLI fails)**

1. Open: https://supabase.com/dashboard/project/camfzsdrrslkvsgcmyxm/sql
2. Run each migration file in order:
   - Copy content from `supabase/migrations/20250929000000_extensions.sql`
   - Paste into SQL Editor
   - Click "Run"
   - Repeat for:
     - `20250930000000_initial_schema.sql`
     - `20251001000000_pgvector_functions.sql`
     - `20251002000000_business_functions.sql`

**Verify Tables Created**:
```sql
-- Run in SQL Editor to verify
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;

-- Should show 45+ tables
```

### Step 3: Load Seed Data (5 min)

```bash
cd apps/web

# Method A: Using CLI
npx supabase db seed

# Method B: Using SQL Editor
# Copy content from supabase/seed.sql
# Paste into SQL Editor and run
```

**Verify Seed Data**:
```sql
-- Run in SQL Editor
SELECT 'admin_users' as table_name, COUNT(*) as count FROM admin_users
UNION ALL
SELECT 'customers', COUNT(*) FROM customers
UNION ALL
SELECT 'equipment', COUNT(*) FROM equipment
UNION ALL
SELECT 'orders', COUNT(*) FROM orders;

-- Expected:
-- admin_users: 3
-- customers: 7
-- equipment: 18
-- orders: 2
```

### Step 4: Enable Realtime (5 min)

1. Go to: **Database** → **Replication**
2. Enable replication for these tables:
   - ✅ equipment
   - ✅ orders
   - ✅ rentals
   - ✅ customer_notifications
   - ✅ shopping_cart
   - ✅ payments
3. Click **Save**

### Step 5: Test Database Connection (5 min)

```bash
cd apps/web

# Start development server
npm run dev

# In another terminal, test API
curl http://localhost:3000/api/equipment
# Should return equipment list

curl http://localhost:3000/api/customers
# Should return 401 (admin only - expected)
```

### Step 6: Configure External Services (30 min)

See detailed instructions in `DEPLOYMENT-GUIDE.md`, but quick checklist:

**Stripe** (15 min):
- [ ] Create production account
- [ ] Get publishable and secret keys
- [ ] Set up webhook: `https://yourdomain.com/api/webhooks/stripe`
- [ ] Add keys to `.env.local`

**Email/Resend** (10 min):
- [ ] Create account
- [ ] Verify domain (DNS records)
- [ ] Get API key
- [ ] Add to `.env.local`

**SMS/Twilio** (5 min):
- [ ] Create account
- [ ] Get phone number
- [ ] Get Account SID and Auth Token
- [ ] Add to `.env.local`

**Google AI** (5 min):
- [ ] Get Gemini API key
- [ ] Add to `.env.local`

### Step 7: Deploy to Vercel (20 min)

```bash
cd apps/web

# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (preview first)
vercel

# Deploy to production
vercel --prod
```

**Add Environment Variables in Vercel Dashboard**:
1. Go to: **Settings** → **Environment Variables**
2. Add all variables from `.env.local`
3. Select: **Production**, **Preview**, **Development**
4. Click **Save**

**Configure Cron Jobs**:
1. Create `vercel.json` in project root:
   ```json
   {
     "crons": [{
       "path": "/api/notifications/process-queue",
       "schedule": "*/5 * * * *"
     }]
   }
   ```
2. Redeploy: `vercel --prod`

### Step 8: Post-Deployment Verification (10 min)

1. **Test Homepage**
   - Visit: `https://your-vercel-url.vercel.app`
   - Should load without errors

2. **Test Authentication**
   ```bash
   # Test signup
   curl -X POST https://your-vercel-url.vercel.app/api/auth/signup \
     -H "Content-Type: application/json" \
     -d '{
       "email": "test@example.com",
       "password": "TestPassword123!",
       "first_name": "Test",
       "last_name": "User"
     }'
   ```

3. **Test Equipment API**
   ```bash
   curl https://your-vercel-url.vercel.app/api/equipment
   # Should return equipment list
   ```

4. **Check Logs**
   - Go to Vercel Dashboard → Deployments
   - Check for any errors

---

## 📋 Detailed Checklists

### Database Migration Checklist

- [ ] Extensions installed (pgvector, pg_trgm, uuid-ossp)
- [ ] All 45+ tables created
- [ ] Foreign keys established
- [ ] Indexes created (30+ indexes)
- [ ] RLS enabled on all tables
- [ ] RLS policies created (50+ policies)
- [ ] Business functions created (12 functions)
- [ ] Triggers created (4 triggers)
- [ ] Seed data loaded
- [ ] Realtime replication enabled

### Environment Variables Checklist

**Required (Production)**:
- [ ] `NEXT_PUBLIC_SUPABASE_URL`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] `SUPABASE_SERVICE_ROLE_KEY`
- [ ] `GOOGLE_AI_API_KEY`
- [ ] `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- [ ] `STRIPE_SECRET_KEY`
- [ ] `STRIPE_WEBHOOK_SECRET`
- [ ] `EMAIL_PROVIDER` (resend or sendgrid)
- [ ] `EMAIL_FROM`
- [ ] `RESEND_API_KEY` or `SENDGRID_API_KEY`
- [ ] `TWILIO_ACCOUNT_SID`
- [ ] `TWILIO_AUTH_TOKEN`
- [ ] `TWILIO_PHONE_NUMBER`
- [ ] `CRON_SECRET`
- [ ] `NEXT_PUBLIC_APP_URL`
- [ ] `NODE_ENV=production`

### Security Checklist

- [ ] Service role key never exposed to client
- [ ] All API keys in environment variables
- [ ] Database password secure and not committed
- [ ] Webhook secrets configured
- [ ] HTTPS enabled (automatic with Vercel)
- [ ] RLS policies tested
- [ ] CORS configured
- [ ] Rate limiting enabled (Vercel Pro)
- [ ] Content Security Policy headers
- [ ] X-Frame-Options set to DENY

### Performance Checklist

- [ ] Database indexes verified
- [ ] Images optimized
- [ ] Code splitting enabled
- [ ] Static pages generated
- [ ] API routes optimized
- [ ] Real-time connections efficient
- [ ] Bundle size < 1MB
- [ ] Lighthouse score > 90

### Monitoring Checklist

- [ ] Vercel Analytics enabled
- [ ] Error tracking configured (Sentry optional)
- [ ] Database monitoring in Supabase Dashboard
- [ ] API usage monitoring
- [ ] Cost tracking for external services
- [ ] Uptime monitoring configured

---

## 🧪 Testing Script

Create this file: `scripts/test-production.sh`

```bash
#!/bin/bash

# Production Testing Script
BASE_URL="${1:-http://localhost:3000}"

echo "🧪 Testing EG Sound and Lighting Platform"
echo "Base URL: $BASE_URL"
echo ""

# Test 1: Homepage
echo "Test 1: Homepage"
STATUS=$(curl -s -o /dev/null -w "%{http_code}" $BASE_URL)
if [ "$STATUS" -eq 200 ]; then
  echo "✅ Homepage loads successfully"
else
  echo "❌ Homepage failed with status: $STATUS"
fi
echo ""

# Test 2: Equipment API
echo "Test 2: Equipment API"
RESPONSE=$(curl -s $BASE_URL/api/equipment)
if [ ! -z "$RESPONSE" ]; then
  echo "✅ Equipment API responds"
else
  echo "❌ Equipment API failed"
fi
echo ""

# Test 3: Auth Signup
echo "Test 3: Auth Signup"
SIGNUP=$(curl -s -X POST $BASE_URL/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test-'$(date +%s)'@example.com",
    "password": "TestPassword123!",
    "first_name": "Test",
    "last_name": "User"
  }')
if [[ $SIGNUP == *"success"* ]]; then
  echo "✅ Signup works"
else
  echo "⚠️  Signup response: $SIGNUP"
fi
echo ""

# Test 4: Admin Route (should be protected)
echo "Test 4: Admin Route Protection"
STATUS=$(curl -s -o /dev/null -w "%{http_code}" $BASE_URL/api/customers)
if [ "$STATUS" -eq 401 ] || [ "$STATUS" -eq 403 ]; then
  echo "✅ Admin routes are protected"
else
  echo "❌ Admin routes not protected (status: $STATUS)"
fi
echo ""

echo "✅ Testing complete!"
```

**Run tests**:
```bash
chmod +x scripts/test-production.sh

# Test locally
./scripts/test-production.sh http://localhost:3000

# Test production
./scripts/test-production.sh https://your-domain.com
```

---

## 🚨 Common Issues & Solutions

### Issue 1: Migration Fails

**Error**: `failed to connect to postgres`

**Solution**:
1. Verify database password is correct
2. Check if project is paused (go to Supabase Dashboard)
3. Try unpause project if paused
4. Wait 30 seconds and retry

### Issue 2: RLS Policies Block Queries

**Error**: `row-level security policy for table X`

**Solution**:
1. Check if user is authenticated
2. Verify policies exist: `SELECT * FROM pg_policies WHERE tablename = 'your_table';`
3. Check if service role key is used server-side (bypasses RLS)

### Issue 3: Realtime Not Working

**Error**: `Realtime is disabled for this project`

**Solution**:
1. Go to Database → Replication
2. Enable replication for required tables
3. Refresh browser
4. Check browser console for connection errors

### Issue 4: Vercel Build Fails

**Error**: `Module not found` or `Type error`

**Solution**:
1. Run `npm run build` locally first
2. Fix any TypeScript errors
3. Verify all dependencies in `package.json`
4. Check environment variables are set in Vercel

### Issue 5: Stripe Webhooks Not Received

**Error**: Payments succeed but orders not updated

**Solution**:
1. Check webhook URL in Stripe Dashboard
2. Verify webhook secret matches environment variable
3. Check webhook logs in Stripe Dashboard
4. Test webhook locally with Stripe CLI:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```

---

## 📊 Success Criteria

Your deployment is successful when:

- [x] All migrations applied (45+ tables created)
- [x] Seed data loaded (50+ records)
- [x] Homepage loads in < 3 seconds
- [x] Authentication works (signup, login, session)
- [x] Equipment API returns data
- [x] Admin routes are protected
- [x] Customer routes are protected
- [x] Real-time updates work
- [x] Payments process successfully
- [x] Emails send correctly
- [x] SMS notifications sent
- [x] Cron jobs running (check Vercel logs)
- [x] No console errors
- [x] Lighthouse score > 90
- [x] Mobile responsive
- [x] All external services configured

---

## 🎯 Quick Reference

**Project Details**:
- **Project ID**: camfzsdrrslkvsgcmyxm
- **Project URL**: https://camfzsdrrslkvsgcmyxm.supabase.co
- **Region**: US West (AWS)

**Key Files**:
- Migrations: `supabase/migrations/*.sql`
- Seed Data: `supabase/seed.sql`
- Environment: `.env.local` (development), Vercel (production)
- API Routes: `app/api/**/*.ts`
- Deployment Guide: `DEPLOYMENT-GUIDE.md`

**Useful Commands**:
```bash
# Database
npx supabase link --project-ref camfzsdrrslkvsgcmyxm
npx supabase db push
npx supabase db diff
npx supabase db reset

# Development
npm run dev
npm run build
npm run lint
npm run type-check

# Deployment
vercel
vercel --prod
vercel env pull
```

---

**Status**: ✅ Ready for Deployment

**Next Step**: Get Supabase credentials and start Step 1

**Estimated Time**: 1-2 hours total
