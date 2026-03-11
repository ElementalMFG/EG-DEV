# Phase 6: Genkit AI Flows - Story Summary

## Overview
Phase 6 implements 14 autonomous Genkit flows (2 exist, 12 to create). These flows power the 95%+ autonomous operation of the platform.

## Prerequisites
- Genkit infrastructure exists (`lib/ai/genkit.config.ts`)
- MCP Tool Registry operational
- RAG system with pgvector functional
- Database schema complete
- 2 existing flows: lead qualification, equipment recommendation

## Existing Flows (Enhance)

### PHASE6.1: Enhance Lead Qualification Flow
**File**: `lib/ai/flows/lead-qualification-flow.ts`

**Current State**: Basic lead scoring exists

**Enhancements Needed**:
- Multi-factor scoring algorithm:
  - Budget (30% weight)
  - Urgency (25%)
  - Fit (20%)
  - Company size (15%)
  - Contact quality (10%)
- AI-powered follow-up scheduling
- Automatic assignment to sales pipeline
- Email sequence triggering
- Confidence-based routing (Tier 1-4)

**Inputs**:
- Lead data from contact form
- Historical conversion data (RAG)

**Outputs**:
- Lead score (0-100)
- Confidence level
- Recommended next actions
- Assigned to pipeline stage

**Acceptance Criteria**:
- Scoring algorithm accurate (validated against historical data)
- Automatic assignment works
- Email sequences trigger correctly
- Admin approval for high-value leads (Tier 3)

---

### PHASE6.2: Enhance Equipment Recommendation Flow
**File**: `lib/ai/flows/equipment-recommendation-flow.ts`

**Current State**: Basic recommendations exist

**Enhancements Needed**:
- Semantic search using pgvector embeddings
- Customer history analysis
- Event type matching
- Budget optimization
- Package bundling logic
- Cross-sell/upsell recommendations
- Alternative suggestions (if unavailable)

**Inputs**:
- Customer inquiry/requirements
- Budget range
- Event type
- Date range

**Outputs**:
- Primary equipment recommendations (ranked)
- Package bundles
- Upsell opportunities
- Total estimated cost

**Acceptance Criteria**:
- Recommendations relevant and accurate
- Respects budget constraints
- Considers availability
- Package bundles make sense
- Admin approval for custom packages >$10k (Tier 3)

---

## New Marketing Flows (5 flows)

### PHASE6.3: Create Blog Post Generation Flow
**File**: `lib/ai/flows/blog-post-generation-flow.ts`

**Description**:
Autonomous blog post creation with SEO optimization.

**Process**:
1. AI identifies trending topics (competitor analysis, keyword research)
2. Generates outline
3. Writes full post (1500-2500 words)
4. Optimizes for SEO (keywords, meta tags)
5. Optimizes for LLMO (AI search engines)
6. Creates featured image (Gemini Vision or placeholder)
7. Schedules publication

**Confidence Levels**:
- Tier 1 (Auto-publish): Product descriptions, equipment specs
- Tier 2 (Auto + notify): Industry news, event recaps
- Tier 3 (Review first): Thought leadership, controversial topics
- Tier 4 (Human-led): Executive content, major announcements

**RAG Integration**:
- Pull company voice/style from existing content
- Reference equipment specifications
- Include relevant case studies

**Database Tables**:
- `blog_posts` - Published content
- `generated_content` - AI content tracking
- `content_queue` - Publishing schedule

**Acceptance Criteria**:
- Posts are coherent and on-brand
- SEO score >80/100
- LLMO optimized
- Respects confidence levels
- Scheduled correctly

---

### PHASE6.4: Create Social Media Post Generation Flow
**File**: `lib/ai/flows/social-post-generation-flow.ts`

**Description**:
Multi-platform social content generation.

**Process**:
1. AI identifies posting opportunities:
   - New equipment arrivals
   - Recent projects (from social sync)
   - Industry trends
   - Promotional campaigns
2. Generates platform-specific posts:
   - Instagram: Image + caption + hashtags
   - Facebook: Longer text + link
   - LinkedIn: Professional tone
   - Twitter: Concise + hashtags
3. Schedules posts (optimal times per platform)
4. Tracks performance

**Content Types**:
- Equipment showcases
- Project highlights
- Tips and tutorials
- Behind-the-scenes
- Promotions and offers

**Confidence Levels**:
- Tier 1 (Auto-post): Equipment showcases, event recaps
- Tier 2 (Auto + notify): Promotions, tips
- Tier 3 (Review first): User-generated content, partnerships
- Tier 4 (Human-led): Crisis communication, major announcements

**Database Tables**:
- `social_media_posts` - Scheduled posts
- `social_media_performance` - Analytics

**Acceptance Criteria**:
- Posts appropriate for each platform
- Hashtags relevant
- Images included (from asset library or generated)
- Optimal scheduling
- Respects confidence levels

---

### PHASE6.5: Create SEO Optimization Flow
**File**: `lib/ai/flows/seo-optimization-flow.ts`

**Description**:
Continuous SEO monitoring and optimization.

**Process**:
1. Monitor keyword rankings daily
2. Identify declining keywords
3. Analyze top-ranking competitor content
4. Generate optimization recommendations:
   - Content updates
   - New keywords to target
   - Internal linking opportunities
   - Meta tag improvements
5. Auto-implement Tier 1 changes
6. Queue Tier 2-3 for review

**Optimizations**:
- On-page SEO (meta tags, headings, content)
- Technical SEO (speed, mobile, schema)
- Content optimization (keyword density, readability)
- LLMO optimization (AI search engines)

**Confidence Levels**:
- Tier 1 (Auto): Meta tag updates, alt text fixes
- Tier 2 (Auto + notify): Minor content tweaks
- Tier 3 (Review first): Major content rewrites
- Tier 4 (Human-led): Site structure changes

**Database Tables**:
- `seo_keywords` - Keyword tracking
- `seo_recommendations` - Optimization queue

**Acceptance Criteria**:
- Rankings monitored daily
- Recommendations actionable
- Auto-optimizations safe
- Respects confidence levels
- Performance tracked

---

### PHASE6.6: Create Backlink Building Flow
**File**: `lib/ai/flows/backlink-building-flow.ts`

**Description**:
Automated backlink opportunity identification and outreach.

**Process**:
1. Identify backlink opportunities:
   - Industry directories
   - Partner websites
   - Guest post opportunities
   - Resource pages
   - Broken link building
2. Draft personalized outreach emails
3. Send outreach (via email integration)
4. Track responses and success
5. Monitor acquired backlinks

**Confidence Levels**:
- Tier 1 (Auto): Directory submissions
- Tier 2 (Auto + notify): Partner link requests
- Tier 3 (Review first): Guest post pitches
- Tier 4 (Human-led): High-value partnerships

**Database Tables**:
- `backlink_opportunities` - Prospects
- `backlink_outreach` - Email tracking
- `backlinks` - Acquired links

**Acceptance Criteria**:
- Opportunities relevant
- Outreach emails personalized
- Response tracking works
- Success rate >10%
- Respects confidence levels

---

### PHASE6.7: Create Competitor Analysis Flow
**File**: `lib/ai/flows/competitor-analysis-flow.ts`

**Description**:
Weekly competitive intelligence gathering.

**Process**:
1. Monitor competitor websites (webscraping/APIs)
2. Track competitor pricing changes
3. Identify new equipment offerings
4. Analyze competitor content strategy
5. Monitor social media activity
6. Generate competitive insights report

**Analysis Points**:
- Pricing comparison
- Equipment offerings (gaps)
- Content strategy (topics, frequency)
- Social media engagement
- SEO performance
- Market positioning

**Database Tables**:
- `competitor_analysis` - Reports
- `competitor_pricing` - Price tracking

**Acceptance Criteria**:
- Weekly reports generated
- Insights actionable
- Pricing data accurate
- Gap analysis useful
- Admin notified of major changes

---

## New Sales Flows (2 flows)

### PHASE6.8: Create Quote Generation Flow
**File**: `lib/ai/flows/quote-generation-flow.ts`

**Description**:
Automatic quote creation from customer inquiries.

**Process**:
1. Parse customer requirements
2. Recommend equipment (using recommendation flow)
3. Calculate pricing (tier-based)
4. Add delivery/setup if needed
5. Apply discounts (tier, bulk)
6. Generate quote document (PDF)
7. Email to customer

**Confidence Levels**:
- Tier 1 (Auto-send): Standard equipment, <$5k
- Tier 2 (Auto + notify): Custom packages, $5k-$15k
- Tier 3 (Review first): High-value, >$15k
- Tier 4 (Human-led): Complex events, custom requirements

**Database Tables**:
- `quotes` - Quote records
- `quote_items` - Line items

**Acceptance Criteria**:
- Quotes accurate
- Pricing respects tiers
- PDF generation works
- Email delivery reliable
- Respects confidence levels

---

### PHASE6.9: Create Sales Follow-Up Flow
**File**: `lib/ai/flows/sales-followup-flow.ts`

**Description**:
Automated follow-up for quotes and leads.

**Process**:
1. Monitor quote expiration dates
2. Send reminder emails (3 days, 1 day before expiration)
3. Re-engage cold leads (no response after 7 days)
4. Offer incentives (discount, upgrade)
5. Schedule calls for high-value leads
6. Move to nurture sequence if not ready

**Follow-up Sequence**:
- Day 0: Quote sent
- Day 3: Check-in email ("Questions?")
- Day 7: Reminder (expires in 3 days)
- Day 9: Final reminder + incentive
- Day 14: Move to nurture sequence

**Confidence Levels**:
- Tier 1 (Auto): Standard reminder emails
- Tier 2 (Auto + notify): Incentive offers
- Tier 3 (Review first): Discount approvals >10%
- Tier 4 (Human-led): Call scheduling for >$20k leads

**Database Tables**:
- `email_sequences` - Follow-up automation
- `leads` - Lead tracking

**Acceptance Criteria**:
- Timely follow-ups
- Emails personalized
- Incentives drive conversions
- Respects confidence levels
- Conversion tracking works

---

## New Equipment Flows (2 flows)

### PHASE6.10: Create Inventory Optimization Flow
**File**: `lib/ai/flows/inventory-optimization-flow.ts`

**Description**:
Predictive inventory management and purchasing recommendations.

**Process**:
1. Analyze rental frequency by equipment
2. Predict demand for upcoming periods
3. Calculate utilization rates
4. Identify overstock (low utilization)
5. Identify understock (frequent unavailability)
6. Generate purchase recommendations
7. Suggest equipment to retire/sell

**Predictions Use**:
- Historical rental data
- Seasonal trends
- Upcoming events (calendar)
- Market trends

**Confidence Levels**:
- Tier 1 (Auto): Restock consumables
- Tier 2 (Auto + notify): Purchase <$5k items
- Tier 3 (Review first): Purchase $5k-$20k
- Tier 4 (Human-led): Major purchases >$20k

**Database Tables**:
- `inventory_tracking` - Current stock
- `rental_history` - Historical data
- `purchase_recommendations` - AI suggestions

**Acceptance Criteria**:
- Predictions accurate (>80%)
- Recommendations actionable
- Utilization insights useful
- Respects confidence levels
- Cost savings demonstrated

---

### PHASE6.11: Create Maintenance Scheduling Flow
**File**: `lib/ai/flows/maintenance-scheduling-flow.ts`

**Description**:
Predictive maintenance scheduling to prevent downtime.

**Process**:
1. Track equipment usage (rental hours)
2. Monitor for maintenance triggers:
   - Usage thresholds
   - Age
   - Previous issues
   - Manufacturer recommendations
3. Schedule maintenance windows (low-demand periods)
4. Create maintenance work orders
5. Notify technicians
6. Update equipment status

**Maintenance Types**:
- Routine (every X hours)
- Preventive (before issues arise)
- Reactive (repair needed)

**Confidence Levels**:
- Tier 1 (Auto-schedule): Routine maintenance
- Tier 2 (Auto + notify): Preventive maintenance
- Tier 3 (Review first): Costly repairs
- Tier 4 (Human-led): Equipment replacement decisions

**Database Tables**:
- `equipment` - Equipment records
- `maintenance_schedule` - Scheduled maintenance
- `maintenance_history` - Completed work

**Acceptance Criteria**:
- Scheduling optimized (low-demand)
- Prevents equipment failures
- Work orders clear
- Notifications sent
- Downtime minimized

---

## New Operations Flows (2 flows)

### PHASE6.12: Create Order Fulfillment Flow
**File**: `lib/ai/flows/order-fulfillment-flow.ts`

**Description**:
Automated order processing and shipping coordination.

**Process**:
1. Order placed → Validate payment
2. Check inventory availability
3. Generate packing list
4. Create shipping label (Shippo API)
5. Notify warehouse
6. Track shipment
7. Send tracking to customer
8. Confirm delivery
9. Request review

**Order Types**:
- Sales orders → Ship
- Rental pickups → Notify customer
- Rental deliveries → Schedule delivery

**Confidence Levels**:
- Tier 1 (Auto): Standard orders <$2k
- Tier 2 (Auto + notify): Orders $2k-$10k
- Tier 3 (Review first): Bulk orders >$10k
- Tier 4 (Human-led): Custom/international orders

**Database Tables**:
- `orders` - Order records
- `shipments` - Shipping info
- `fulfillment_queue` - Processing queue

**Acceptance Criteria**:
- Orders processed within 24h
- Shipping labels accurate
- Tracking updates work
- Customer notifications timely
- Error handling robust

---

### PHASE6.13: Create Rental Logistics Flow
**File**: `lib/ai/flows/rental-logistics-flow.ts`

**Description**:
Automated rental pickup/delivery scheduling and coordination.

**Process**:
1. Rental booked → Schedule pickup/delivery
2. Optimize route (multiple rentals same day)
3. Assign driver
4. Send reminders (customer + driver)
5. Track GPS (optional future enhancement)
6. Confirm pickup/delivery
7. Schedule return
8. Automate late return extensions
9. Process returns (inspection, restocking)

**Rental Events**:
- 48h before: Pickup reminder
- 24h before: Confirmation + instructions
- Pickup day: Driver assigned, route optimized
- During rental: Check-in (optional)
- Return due: Return reminder
- Post-return: Inspection, restock

**Confidence Levels**:
- Tier 1 (Auto): Standard local deliveries
- Tier 2 (Auto + notify): Multi-stop routes
- Tier 3 (Review first): Long-distance deliveries
- Tier 4 (Human-led): Complex event setups

**Database Tables**:
- `rentals` - Rental records
- `delivery_schedule` - Logistics
- `drivers` - Driver assignments

**Acceptance Criteria**:
- Scheduling optimized
- Reminders sent on time
- Routes efficient
- Returns processed correctly
- Late fees handled automatically

---

## New Analytics Flows (3 flows)

### PHASE6.14: Create Business Intelligence Flow
**File**: `lib/ai/flows/business-intelligence-flow.ts`

**Description**:
Daily/weekly/monthly business analytics and insights.

**Process**:
1. Aggregate data from all tables
2. Calculate KPIs:
   - Revenue (daily, monthly, YTD)
   - Lead conversion rate
   - Customer LTV
   - Equipment utilization
   - Marketing ROI
3. Identify trends (growing, declining)
4. Detect anomalies (sudden changes)
5. Generate executive summary
6. Create predictive forecasts
7. Send daily digest to admin

**Reports Generated**:
- Daily snapshot (key metrics)
- Weekly summary (trends, insights)
- Monthly deep dive (comprehensive)
- Quarterly forecasts (predictions)

**Database Tables**:
- `business_analytics` - Calculated metrics
- `analytics_daily` - Daily snapshots

**Acceptance Criteria**:
- Reports accurate
- Trends correctly identified
- Anomalies detected
- Forecasts reasonable (>70% accuracy)
- Insights actionable
- Daily digest helpful

---

### PHASE6.15: Create Customer Intelligence Flow
**File**: `lib/ai/flows/customer-intelligence-flow.ts`

**Description**:
Customer behavior analysis and retention strategies.

**Process**:
1. Analyze customer purchase patterns
2. Calculate customer LTV
3. Identify churn risk (no activity >90 days)
4. Segment customers (high-value, at-risk, new)
5. Generate personalized retention offers
6. Recommend upsell/cross-sell opportunities
7. Trigger re-engagement campaigns

**Customer Segments**:
- VIPs (high LTV, frequent)
- Regulars (moderate activity)
- At-risk (declining activity)
- Churned (no activity >180 days)
- New (first 90 days)

**Database Tables**:
- `customers` - Customer data
- `customer_analytics` - Behavior analysis
- `retention_campaigns` - Re-engagement

**Acceptance Criteria**:
- Segmentation accurate
- Churn predictions >75% accuracy
- Retention offers relevant
- Re-engagement effective
- LTV calculations correct

---

### PHASE6.16: Create Performance Optimization Flow
**File**: `lib/ai/flows/performance-optimization-flow.ts`

**Description**:
Platform performance monitoring and optimization.

**Process**:
1. Monitor system metrics:
   - Page load times
   - API response times
   - Database query performance
   - Error rates
2. Identify performance bottlenecks
3. Generate optimization recommendations
4. Auto-implement safe optimizations (cache, CDN)
5. Alert for critical issues
6. Track improvements over time

**Optimizations**:
- Database query optimization
- Image compression/optimization
- Cache configuration
- CDN usage
- Code splitting

**Database Tables**:
- `performance_metrics` - System monitoring
- `optimization_log` - Applied changes

**Acceptance Criteria**:
- Metrics collected continuously
- Bottlenecks identified accurately
- Recommendations actionable
- Auto-optimizations safe
- Performance improvements measurable

---

## Implementation Notes

### Flow Structure
All flows follow this structure:
```typescript
export const flowName = defineFlow(
  {
    name: 'flow-name',
    inputSchema: z.object({...}),
    outputSchema: z.object({...}),
  },
  async (input) => {
    // 1. Data gathering
    // 2. AI processing
    // 3. Decision making
    // 4. Action execution
    // 5. Logging/tracking
    return output
  }
)
```

### Confidence System
All flows respect 4-tier confidence:
- **Tier 1 (95%)**: Fully autonomous, no approval
- **Tier 2 (3%)**: Auto-execute + notify
- **Tier 3 (1.5%)**: Review & approve first
- **Tier 4 (0.5%)**: Human-led with AI assist

### RAG Integration
Flows use RAG system for:
- Company knowledge base
- Historical data analysis
- Customer preferences
- Best practices

### Error Handling
All flows include:
- Try/catch blocks
- Fallback logic
- Error logging (ai_operations table)
- Admin notifications for failures

### Testing
Each flow requires:
- Unit tests (inputs → outputs)
- Integration tests (with database)
- End-to-end tests (full workflow)
- Performance tests (<3s response)

---

## Success Criteria
- All 16 flows operational
- 95%+ autonomous operation achieved
- <5 min/day admin time
- No critical errors
- Performance <3s per flow
- Confidence system respected
- Business metrics improved

**Note**: These flows are the CORE of the autonomous platform. Quality and reliability are paramount.
