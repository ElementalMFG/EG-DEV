# Phase 7: External Integrations - Story Summary

## Overview
Phase 7 implements external service integrations for payments, social media, email/SMS, and shipping. Total: 6 stories.

## Prerequisites
- All Genkit flows operational
- Admin Control Center page ready
- API keys/credentials secured in environment variables

## Story List

### PHASE7.1: Stripe Payment Integration
**Priority**: P0 - Revenue critical

**Description**:
Complete Stripe integration for payments and subscriptions.

**Components**:

**Payment Processing**:
- Stripe Elements for card input (checkout)
- Payment Intents API for one-time payments
- Payment Methods API for saved cards
- Webhooks for payment confirmation
- Refunds and disputes handling

**Customer Portal Integration**:
- Save payment methods (tokenized)
- View payment history
- Manage billing info

**Admin Integration**:
- View payments dashboard
- Process refunds
- Handle disputes
- Revenue reporting

**Subscription Management** (future):
- Recurring rentals
- Premium customer tiers
- Membership programs

**Files to Modify**:
- `lib/stripe/client.ts` - Stripe client setup
- `lib/stripe/payments.ts` - Payment functions
- `app/api/stripe/webhook/route.ts` - Webhook handler
- `app/(public)/checkout/page.tsx` - Stripe Elements integration

**Environment Variables**:
```
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

**Database Tables**:
- `payments` - Payment records
- `customer_payment_methods` - Saved cards
- `stripe_events` - Webhook event log

**Acceptance Criteria**:
- Payments process successfully
- Saved cards work
- Webhooks handled correctly
- Refunds functional
- Test mode working
- Production keys configured (when ready)
- PCI compliant (no card storage)

---

### PHASE7.2: Social Media API Integration
**Priority**: P1 - Marketing automation

**Description**:
Integrate with Instagram, Facebook, LinkedIn APIs for posting and syncing.

**Social Platforms**:

**Instagram Business API**:
- Publish posts and stories
- Fetch recent posts (auto-sync)
- Get engagement metrics
- Comment management

**Facebook Pages API**:
- Publish posts
- Fetch page posts
- Get insights (reach, engagement)
- Comment management

**LinkedIn Pages API**:
- Publish professional content
- Fetch company posts
- Get analytics

**Twitter/X API** (optional):
- Post tweets
- Fetch mentions
- Get analytics

**Features**:
- Unified posting interface (admin marketing page)
- Auto-sync FROM social (every 30 min)
- Store posts in database
- Track engagement metrics
- Asset library integration (auto-import images)

**Files to Create**:
- `lib/social/instagram.ts` - Instagram client
- `lib/social/facebook.ts` - Facebook client
- `lib/social/linkedin.ts` - LinkedIn client
- `lib/social/social-sync.ts` - Sync orchestrator
- `app/api/social/sync/route.ts` - Sync cron endpoint

**Environment Variables**:
```
INSTAGRAM_ACCESS_TOKEN=...
FACEBOOK_PAGE_TOKEN=...
LINKEDIN_ACCESS_TOKEN=...
```

**Database Tables**:
- `social_media_posts` - All posts
- `social_media_accounts` - Connected accounts
- `social_media_performance` - Analytics

**Cron Jobs** (Vercel Cron or similar):
- Sync social posts: Every 30 minutes
- Fetch analytics: Daily

**Acceptance Criteria**:
- Can post to all platforms
- Auto-sync retrieves recent posts
- Engagement metrics tracked
- Images imported to asset library
- OAuth refresh works
- Rate limits respected

---

### PHASE7.3: Email Service Integration (SendGrid/Resend)
**Priority**: P0 - Communication critical

**Description**:
Transactional and marketing email service.

**Email Types**:

**Transactional Emails**:
- Order confirmation
- Rental confirmation
- Quote sent
- Password reset
- Account verification
- Shipping notifications
- Rental reminders

**Marketing Emails**:
- Newsletter
- Promotions
- Re-engagement campaigns
- Abandoned cart recovery

**Email Templates**:
- Create HTML email templates
- Dynamic content (customer name, order details)
- Responsive design
- Brand styling

**Service Choice**: SendGrid or Resend
- SendGrid: More features, higher cost
- Resend: Simple, developer-friendly, lower cost

**Files to Create**:
- `lib/email/client.ts` - Email service client
- `lib/email/templates.ts` - Template functions
- `lib/email/send.ts` - Send functions
- `emails/` directory - React Email templates

**Environment Variables**:
```
EMAIL_SERVICE=sendgrid # or resend
SENDGRID_API_KEY=...
RESEND_API_KEY=...
EMAIL_FROM=noreply@egsoundlighting.com
```

**Database Tables**:
- `email_log` - Sent emails tracking
- `email_templates` - Template management

**Acceptance Criteria**:
- Transactional emails send correctly
- Templates render properly
- Dynamic content works
- Delivery tracking (opened, clicked)
- Bounces and complaints handled
- Unsubscribe functionality
- Marketing emails segmented

---

### PHASE7.4: SMS Service Integration (Twilio)
**Priority**: P1 - Customer communication

**Description**:
SMS notifications for urgent updates.

**SMS Use Cases**:
- Rental pickup reminders (24h before)
- Delivery on the way notifications
- Late return alerts
- Payment confirmations
- Quote expiration reminders
- Two-factor authentication codes

**Features**:
- Send SMS via Twilio API
- Customer opt-in/opt-out management
- SMS templates
- Delivery status tracking
- Cost monitoring (SMS credits)

**Files to Create**:
- `lib/sms/twilio.ts` - Twilio client
- `lib/sms/send.ts` - Send functions
- `lib/sms/templates.ts` - SMS templates

**Environment Variables**:
```
TWILIO_ACCOUNT_SID=...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+1234567890
```

**Database Tables**:
- `sms_log` - Sent SMS tracking
- `customer_preferences` - SMS opt-in status

**Compliance**:
- TCPA compliance (opt-in required)
- Unsubscribe keyword handling (STOP, UNSUBSCRIBE)
- Rate limiting (avoid spam)

**Acceptance Criteria**:
- SMS sends successfully
- Templates clear and concise
- Opt-in/opt-out works
- Delivery status tracked
- Costs monitored
- Compliance requirements met

---

### PHASE7.5: Shipping Integration (Shippo)
**Priority**: P1 - Order fulfillment

**Description**:
Automated shipping label generation and tracking.

**Features**:
- Create shipping labels (USPS, UPS, FedEx)
- Real-time rate quotes
- Address validation
- Tracking numbers
- Shipment tracking
- Delivery confirmation

**Order Fulfillment Flow**:
1. Order placed → Calculate shipping cost
2. Order processed → Generate label
3. Package shipped → Upload tracking to order
4. Package delivered → Confirm delivery

**Files to Create**:
- `lib/shipping/shippo.ts` - Shippo client
- `lib/shipping/rates.ts` - Rate calculation
- `lib/shipping/labels.ts` - Label generation
- `lib/shipping/tracking.ts` - Tracking updates

**Environment Variables**:
```
SHIPPO_API_KEY=...
SHIPPO_WEBHOOK_SECRET=...
```

**Database Tables**:
- `shipments` - Shipment records
- `shipping_rates` - Calculated rates
- `tracking_events` - Tracking updates

**Webhooks**:
- Tracking updates → Update shipment status
- Delivery confirmation → Notify customer

**Acceptance Criteria**:
- Shipping rates accurate
- Labels generate correctly
- Tracking updates work
- Multiple carriers supported
- Address validation prevents errors
- International shipping (optional)

---

### PHASE7.6: Google Calendar Integration
**Priority**: P2 - Operations scheduling

**Description**:
Sync rentals and deliveries to Google Calendar.

**Features**:
- Create calendar events for:
  - Rental pickups
  - Rental returns
  - Deliveries
  - Maintenance appointments
- Two-way sync (optional)
- Multiple calendars (equipment, deliveries, maintenance)
- Team member calendar sharing

**Use Cases**:
- Admin sees all rentals in calendar view
- Drivers see delivery schedule
- Technicians see maintenance schedule
- Avoid double-booking

**Files to Create**:
- `lib/calendar/google-calendar.ts` - Google Calendar API
- `lib/calendar/sync.ts` - Sync functions

**Environment Variables**:
```
GOOGLE_CALENDAR_API_KEY=...
GOOGLE_CALENDAR_ID=...
```

**Database Tables**:
- `calendar_events` - Event sync tracking

**Acceptance Criteria**:
- Events sync to Google Calendar
- Rentals appear with equipment details
- Deliveries show addresses and times
- Calendar updates when rentals change
- Team members can view shared calendars

---

## Integration Dashboard

### Admin Control Center → Integrations Tab

**Display**:
- Integration status cards for each service
- Connection health indicators (✅/❌)
- Last sync times
- API usage stats
- Quick actions (Reconnect, Configure, Test)

**Integration Cards**:
```
┌─────────────────────────────────────────┐
│ 💳 Stripe Payments              ✅      │
│ Last transaction: 2 min ago              │
│ Today: 12 transactions | $3,245          │
│ [View Dashboard] [Configure]             │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ 📷 Instagram Business           ✅      │
│ Last sync: 15 min ago                    │
│ New posts: 2 | Engagement: +23%          │
│ [Sync Now] [Reconnect] [Settings]       │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ ✉️  SendGrid Email              ✅      │
│ Last email: 5 min ago                    │
│ Today: 47 sent | 45 delivered | 2 queued│
│ [View Logs] [Test Email] [Configure]    │
└─────────────────────────────────────────┘
```

---

## Environment Variables Management

### Secure Storage
- Use Vercel Environment Variables (production)
- `.env.local` for development (gitignored)
- Never commit API keys to git

### Required Variables Checklist
```bash
# Supabase (already configured)
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...

# Stripe
STRIPE_PUBLIC_KEY=...
STRIPE_SECRET_KEY=...
STRIPE_WEBHOOK_SECRET=...

# Social Media
INSTAGRAM_ACCESS_TOKEN=...
FACEBOOK_PAGE_TOKEN=...
LINKEDIN_ACCESS_TOKEN=...

# Email
EMAIL_SERVICE=sendgrid
SENDGRID_API_KEY=...
EMAIL_FROM=noreply@egsoundlighting.com

# SMS
TWILIO_ACCOUNT_SID=...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=...

# Shipping
SHIPPO_API_KEY=...
SHIPPO_WEBHOOK_SECRET=...

# Calendar (optional)
GOOGLE_CALENDAR_API_KEY=...
GOOGLE_CALENDAR_ID=...

# Genkit (already configured)
GOOGLE_GENAI_API_KEY=...
```

---

## Testing

### Integration Testing
Each integration needs:
- Unit tests (API client functions)
- Integration tests (API calls to services)
- Webhook tests (handle incoming webhooks)
- Error handling tests (API failures)

### Test Modes
- Stripe: Test mode keys
- Social: Developer/sandbox apps
- Email: Test inboxes (Mailtrap, etc.)
- SMS: Test phone numbers
- Shipping: Test/sandbox environment

---

## Success Criteria
- All 6 integrations operational
- Payments processing smoothly
- Social auto-sync working
- Emails delivering reliably
- SMS sending correctly
- Shipping labels generating
- Calendar sync functional
- Admin dashboard shows status
- Error handling robust
- No exposed API keys

**Note**: Integration quality is critical. These are external dependencies that can fail. Robust error handling and fallbacks are essential.
