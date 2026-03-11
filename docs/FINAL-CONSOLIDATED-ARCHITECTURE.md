# EG Sound & Lighting - Final Consolidated Architecture
## Maximum Autonomous Operation with Genkit Flows

**Status**: FINAL SPECIFICATION - Ready for Implementation
**Date**: 2025-10-03
**Priority**: P0 - Foundation for All Development

---

## 🎯 EXECUTIVE SUMMARY

### Architecture Analysis Complete

**Current State**:
- ✅ Genkit AI foundation exists (`lib/ai/`)
- ✅ 2 Genkit flows operational (lead-qualification, equipment-recommendation)
- ✅ MCP Tool Registry implemented with rate limiting
- ✅ RAG system foundation present
- ✅ Supabase tools registered (equipment search, availability, customer lookup)
- ✅ Business tools (lead scoring, product recommendations)
- ❌ **CRITICAL**: No route groups (public/customer/admin layouts mixed)
- ❌ **CRITICAL**: Homepage mixing public + admin content
- ❌ 60% of pages missing
- ❌ 14/16 autonomous agents not implemented

**Optimal Consolidation Strategy**:
- **Admin Pages**: 15+ pages → **8 unified command centers**
- **Public Pages**: Merge `/equipment` + `/services` → `/equipment-services`
- **Genkit Agents**: Expand from 2 → **16+ fully autonomous flows**
- **Human Oversight**: 4-tier confidence system (95% fully autonomous)

---

## 🏗️ CONSOLIDATED PAGE STRUCTURE

### Final Admin Architecture (8 Pages)

```
app/(admin)/
├── dashboard/page.tsx          # 1. Business Intelligence Hub
├── marketing/page.tsx          # 2. Unified Marketing (Content+Social+SEO+LLMO)
├── sales/page.tsx              # 3. Unified Sales (Leads+Customers+CRM)
├── equipment/page.tsx          # 4. Unified Equipment (CRUD+Inventory+Scheduling)
├── operations/page.tsx         # 5. Operations (Orders+Rentals+Fulfillment)
├── media/page.tsx              # 6. Media Library (Files+Social Sync)
├── analytics/page.tsx          # 7. Analytics Center (All metrics)
└── settings/page.tsx           # 8. Settings (Config+Users+Automation)
```

**Rationale**:
- Each page is a **unified command center** with tabbed interface
- **No sub-pages** - everything accessible from main view
- **AI agent status** always visible in sidebar
- **Approval queue** integrated into each relevant page
- **Reduces cognitive load** - admin sees full context at once

### Public/Customer Structure

```
app/(public)/
├── page.tsx                         # Homepage
├── equipment-services/page.tsx      # UNIFIED: Equipment + Services + Booking
├── events/page.tsx                  # Events & Production
├── structures/page.tsx              # Installations
├── brands/page.tsx                  # Partners
├── projects/page.tsx                # Portfolio
├── about/page.tsx
└── contact/page.tsx

app/(customer)/
├── dashboard/page.tsx               # Customer portal (unified)
└── ...
```

---

## 🤖 GENKIT AUTONOMOUS AGENT ARCHITECTURE

### Existing Genkit Infrastructure

**Location**: `/apps/web/lib/ai/`

**Current Implementation**:
```typescript
// Genkit Configuration (genkit.config.ts)
export const ai = genkit({
  plugins: [googleAI({ apiKey: process.env.GOOGLE_AI_API_KEY })],
  model: 'googleai/gemini-2.0-flash-exp'
})

// MCP Tool Registry (core/genkit-mcp-integration.ts)
- MCPToolRegistry: Central tool registration
- AgentRegistry: Agent configuration and management
- WorkflowStateManager: Workflow persistence
- MCPMetrics: Performance tracking

// RAG System (core/rag-system.ts)
- pgvector integration with Supabase
- Semantic search with embeddings
- Knowledge base retrieval

// Existing Flows (flows/)
1. lead-qualification-flow.ts - Lead processing pipeline
2. equipment-recommendation-flow.ts - Product recommendations

// Existing Tools (tools/)
- business-tools.ts: Lead scoring, product recommendations
- supabase-tools.ts: Equipment search, availability, customer lookup
```

### 16 Autonomous Genkit Flows to Implement

All flows use **Genkit `defineFlow`** pattern with:
- ✅ Type-safe inputs/outputs (Zod schemas)
- ✅ Genkit tools integration
- ✅ RAG retrieval when needed
- ✅ Human approval checkpoints
- ✅ MCP metrics tracking

---

#### **Marketing Command Center Flows** (`/admin/marketing`)

**1. Blog Content Generation Flow**
```typescript
// File: lib/ai/flows/blog-generation-flow.ts
export const blogGenerationFlow = ai.defineFlow(
  {
    name: 'blog-generation',
    inputSchema: z.object({
      topic: z.string(),
      keywords: z.array(z.string()),
      tone: z.enum(['professional', 'technical', 'educational']),
      length: z.enum(['short', 'medium', 'long']),
      includeImages: z.boolean().default(true),
      seoOptimization: z.boolean().default(true),
      llmoOptimization: z.boolean().default(true)
    }),
    outputSchema: z.object({
      title: z.string(),
      content: z.string(), // 2000+ words
      metaDescription: z.string(),
      slug: z.string(),
      featuredImagePrompt: z.string(),
      seoScore: z.number(),
      llmoScore: z.number(),
      keywords: z.array(z.string()),
      internalLinks: z.array(z.object({ text: z.string(), url: z.string() })),
      socialPosts: z.object({
        instagram: z.string(),
        facebook: z.string(),
        linkedin: z.string()
      }),
      schemaMarkup: z.any(),
      readingTime: z.number(),
      qualityScore: z.number()
    }),
  },
  async (input) => {
    // Step 1: RAG - Retrieve relevant context
    const context = await ragSystem.retrieve({
      query: input.topic,
      collectionName: 'content_knowledge',
      topK: 10
    })

    // Step 2: Generate with tools
    const { output } = await ai.generate({
      model: 'googleai/gemini-2.0-flash-exp',
      prompt: `You are an expert content writer for EG Sound & Lighting...

        Topic: ${input.topic}
        Keywords: ${input.keywords.join(', ')}
        Tone: ${input.tone}
        Length: ${input.length}

        Context from knowledge base:
        ${context.map(c => c.content).join('\n\n')}

        Generate a comprehensive blog post that:
        1. Is SEO-optimized for Google
        2. Is optimized for AI search engines (LLMO)
        3. Includes natural keyword placement
        4. Has engaging headers and structure
        5. Includes internal linking opportunities
        6. Has a compelling meta description
        ...`,
      tools: [
        keywordResearchTool,
        internalLinkFinderTool,
        seoOptimizerTool,
        schemaGeneratorTool
      ],
      config: {
        temperature: 0.7,
        maxOutputTokens: 8192
      },
      output: { schema: BlogContentSchema }
    })

    // Step 3: Enhance with SEO/LLMO optimization
    const optimized = await ai.generate({
      model: 'googleai/gemini-2.0-flash-exp',
      prompt: dotprompt('seo-llmo-optimizer'),
      input: { content: output },
      tools: [seoAnalyzerTool, llmoEnhancerTool]
    })

    // Step 4: Store in database
    const supabase = createServiceRoleClient()
    const { data: blogPost } = await supabase
      .from('blog_posts')
      .insert({
        title: optimized.title,
        content: optimized.content,
        slug: optimized.slug,
        meta_description: optimized.metaDescription,
        seo_score: optimized.seoScore,
        llmo_score: optimized.llmoScore,
        status: 'pending_review', // Requires approval
        ai_generated: true,
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    return optimized
  }
)
```

**2. Social Media Posting Flow**
```typescript
// File: lib/ai/flows/social-posting-flow.ts
export const socialPostingFlow = ai.defineFlow(
  {
    name: 'social-posting',
    inputSchema: z.object({
      content: z.string().optional(),
      type: z.enum(['product_showcase', 'event_highlight', 'tip', 'case_study', 'promotional']),
      platforms: z.array(z.enum(['instagram', 'facebook', 'linkedin'])),
      includeImage: z.boolean().default(true),
      imageSource: z.string().optional(), // Media library ID
      scheduledTime: z.string().optional() // ISO date
    }),
    outputSchema: z.object({
      posts: z.array(z.object({
        platform: z.string(),
        content: z.string(),
        hashtags: z.array(z.string()),
        imageUrl: z.string().optional(),
        scheduledFor: z.string(),
        posted: z.boolean(),
        postId: z.string().optional()
      })),
      overallEngagementPrediction: z.number(),
      bestPostingTime: z.string()
    }),
  },
  async (input) => {
    // Step 1: Generate platform-specific content
    const { output } = await ai.generate({
      model: 'googleai/gemini-2.0-flash-exp',
      prompt: dotprompt('social-content-generator'),
      input: {
        baseContent: input.content,
        type: input.type,
        platforms: input.platforms
      },
      tools: [
        hashtagGeneratorTool,
        engagementPredictorTool,
        optimalTimingTool
      ]
    })

    // Step 2: Post to platforms (fully autonomous if confidence > 0.8)
    const posts = []
    for (const platform of input.platforms) {
      const platformPost = output.posts.find(p => p.platform === platform)

      // Post via API
      if (platform === 'instagram') {
        const result = await postToInstagram({
          caption: platformPost.content,
          hashtags: platformPost.hashtags,
          imageUrl: input.imageUrl,
          scheduledTime: input.scheduledTime || platformPost.bestTime
        })
        posts.push({ ...platformPost, posted: true, postId: result.id })
      }
      // ... Facebook, LinkedIn
    }

    // Step 3: Track in database
    await supabase.from('social_posts').insert(posts)

    return { posts, ...output }
  }
)
```

**3. SEO Keyword Tracking Flow**
```typescript
// File: lib/ai/flows/seo-tracking-flow.ts
export const seoTrackingFlow = ai.defineFlow(
  {
    name: 'seo-tracking',
    inputSchema: z.object({
      keywords: z.array(z.string()),
      trackingInterval: z.enum(['daily', 'weekly']),
      competitorDomains: z.array(z.string()).optional()
    }),
    outputSchema: z.object({
      rankings: z.array(z.object({
        keyword: z.string(),
        googlePosition: z.number(),
        bingPosition: z.number(),
        aiSearchMentions: z.object({
          perplexity: z.number(),
          searchgpt: z.number(),
          claude: z.number()
        }),
        trend: z.enum(['up', 'down', 'stable']),
        competitorComparison: z.any()
      })),
      recommendations: z.array(z.string())
    }),
  },
  async (input) => {
    // Autonomous keyword rank checking
    const rankings = await Promise.all(
      input.keywords.map(async (keyword) => {
        // Google/Bing ranking
        const googleRank = await checkGoogleRanking(keyword, 'egsoundlighting.com')
        const bingRank = await checkBingRanking(keyword, 'egsoundlighting.com')

        // AI search mentions (Perplexity, SearchGPT, Claude)
        const aiMentions = await ai.generate({
          prompt: dotprompt('ai-search-tracker'),
          input: { keyword, brand: 'EG Sound and Lighting' },
          tools: [perplexitySearchTool, searchGPTTool, claudeSearchTool]
        })

        return {
          keyword,
          googlePosition: googleRank,
          bingPosition: bingRank,
          aiSearchMentions: aiMentions.output,
          trend: calculateTrend(keyword),
          competitorComparison: await analyzeCompetitors(keyword, input.competitorDomains)
        }
      })
    )

    // Store in database
    await supabase.from('keyword_rankings').upsert(rankings)

    return { rankings, recommendations: generateRecommendations(rankings) }
  }
)
```

**4. Backlink Building Flow**
```typescript
// File: lib/ai/flows/backlink-outreach-flow.ts
export const backlinkOutreachFlow = ai.defineFlow(
  {
    name: 'backlink-outreach',
    inputSchema: z.object({
      targetKeywords: z.array(z.string()),
      outreachLimit: z.number().default(50),
      industryFocus: z.array(z.string())
    }),
    outputSchema: z.object({
      targets: z.array(z.object({
        domain: z.string(),
        contactEmail: z.string(),
        relevanceScore: z.number(),
        domainAuthority: z.number(),
        outreachSent: z.boolean(),
        responseReceived: z.boolean().optional()
      })),
      totalSent: z.number(),
      estimatedAcquisitionRate: z.number()
    }),
  },
  async (input) => {
    // Step 1: Identify backlink opportunities
    const { output: opportunities } = await ai.generate({
      prompt: dotprompt('backlink-opportunity-finder'),
      input: {
        keywords: input.targetKeywords,
        industry: input.industryFocus
      },
      tools: [
        industryPublicationFinderTool,
        manufacturerPartnerFinderTool,
        competitorBacklinkAnalyzerTool,
        domainAuthorityCheckerTool
      ]
    })

    // Step 2: Generate personalized outreach emails
    const targets = []
    for (const opportunity of opportunities.slice(0, input.outreachLimit)) {
      const { output: email } = await ai.generate({
        prompt: dotprompt('backlink-outreach-email'),
        input: {
          recipientDomain: opportunity.domain,
          recipientName: opportunity.contactName,
          relevantContent: opportunity.contentMatch,
          ourContent: findRelevantContent(input.targetKeywords)
        }
      })

      // Send email (autonomous)
      const sent = await sendOutreachEmail({
        to: opportunity.contactEmail,
        subject: email.subject,
        body: email.body
      })

      targets.push({
        ...opportunity,
        outreachSent: sent,
        sentAt: new Date().toISOString()
      })
    }

    // Store campaign
    await supabase.from('backlink_campaigns').insert({
      targets,
      total_sent: targets.length,
      created_at: new Date().toISOString()
    })

    return { targets, totalSent: targets.length, estimatedAcquisitionRate: 0.15 }
  }
)
```

**5. LLMO Optimization Flow**
```typescript
// File: lib/ai/flows/llmo-optimization-flow.ts
export const llmoOptimizationFlow = ai.defineFlow(
  {
    name: 'llmo-optimization',
    inputSchema: z.object({
      contentId: z.string(),
      contentType: z.enum(['blog', 'product_page', 'service_page']),
      targetQueries: z.array(z.string())
    }),
    outputSchema: z.object({
      optimizedContent: z.string(),
      llmoScore: z.number(),
      entityEnhancements: z.array(z.string()),
      conversationalOptimizations: z.array(z.string()),
      aiSearchPredictedVisibility: z.number()
    }),
  },
  async (input) => {
    // Retrieve content
    const content = await getContentById(input.contentId)

    // Optimize for AI search engines
    const { output } = await ai.generate({
      prompt: dotprompt('llmo-content-optimizer'),
      input: {
        originalContent: content,
        targetQueries: input.targetQueries,
        optimizationGoals: ['perplexity', 'searchgpt', 'claude', 'gemini']
      },
      tools: [
        entityExtractionTool,
        conversationalQueryGeneratorTool,
        semanticContextBuilderTool,
        factCheckingTool,
        citationPreparationTool
      ]
    })

    // Update content
    await supabase.from(getTableName(input.contentType)).update({
      content: output.optimizedContent,
      llmo_score: output.llmoScore,
      last_llmo_optimization: new Date().toISOString()
    }).eq('id', input.contentId)

    return output
  }
)
```

---

#### **Sales & CRM Flows** (`/admin/sales`)

**6. Lead Qualification Flow** (✅ EXISTS - ENHANCE)
```typescript
// File: lib/ai/flows/lead-qualification-flow.ts (EXISTING)
// Enhancements needed:
- Add automatic quote generation
- Add email sequence trigger
- Add CRM update
- Add calendar booking
```

**7. Quote Generation Flow**
```typescript
// File: lib/ai/flows/quote-generation-flow.ts
export const quoteGenerationFlow = ai.defineFlow(
  {
    name: 'quote-generation',
    inputSchema: z.object({
      leadId: z.string(),
      requirements: z.string(),
      budget: z.number().optional(),
      eventDate: z.string(),
      eventType: z.string()
    }),
    outputSchema: z.object({
      quote: z.object({
        lineItems: z.array(z.object({
          equipment: z.string(),
          quantity: z.number(),
          dailyRate: z.number(),
          duration: z.number(),
          subtotal: z.number()
        })),
        subtotal: z.number(),
        tax: z.number(),
        total: z.number(),
        discounts: z.array(z.object({ type: z.string(), amount: z.number() }))
      }),
      quotePdfUrl: z.string(),
      validUntil: z.string(),
      sentToCustomer: z.boolean()
    }),
  },
  async (input) => {
    // Step 1: Get equipment recommendations
    const { output: recommendations } = await ai.generate({
      prompt: dotprompt('equipment-quote-generator'),
      input: {
        requirements: input.requirements,
        eventType: input.eventType,
        budget: input.budget
      },
      tools: [
        equipmentSearchTool,
        pricingCalculatorTool,
        availabilityCheckerTool,
        discountCalculatorTool
      ]
    })

    // Step 2: Build quote
    const quote = buildQuoteFromRecommendations(recommendations, input)

    // Step 3: Generate PDF
    const pdfUrl = await generateQuotePDF(quote)

    // Step 4: Send to customer (autonomous)
    await sendQuoteEmail({
      to: getLeadEmail(input.leadId),
      quotePdfUrl: pdfUrl,
      quote
    })

    // Step 5: Update CRM
    await supabase.from('quotes').insert({
      lead_id: input.leadId,
      quote_data: quote,
      pdf_url: pdfUrl,
      status: 'sent',
      valid_until: addDays(new Date(), 30).toISOString()
    })

    return { quote, quotePdfUrl: pdfUrl, validUntil: addDays(new Date(), 30).toISOString(), sentToCustomer: true }
  }
)
```

**8. Email Nurturing Flow**
```typescript
// File: lib/ai/flows/email-nurturing-flow.ts
export const emailNurturingFlow = ai.defineFlow(
  {
    name: 'email-nurturing',
    inputSchema: z.object({
      customerId: z.string(),
      segmentType: z.enum(['new_lead', 'active_customer', 'dormant', 'vip']),
      triggerEvent: z.string().optional()
    }),
    outputSchema: z.object({
      emailsSent: z.array(z.object({
        subject: z.string(),
        sentAt: z.string(),
        opened: z.boolean().optional(),
        clicked: z.boolean().optional()
      })),
      nextScheduledEmail: z.string().optional()
    }),
  },
  async (input) => {
    // Get customer profile
    const customer = await getCustomerProfile(input.customerId)

    // Generate personalized email sequence
    const { output: sequence } = await ai.generate({
      prompt: dotprompt('email-sequence-generator'),
      input: {
        customerProfile: customer,
        segmentType: input.segmentType,
        triggerEvent: input.triggerEvent
      },
      tools: [
        customerBehaviorAnalyzerTool,
        contentRecommendationTool,
        sendTimeOptimizerTool
      ]
    })

    // Send emails (autonomous)
    const emailsSent = []
    for (const email of sequence.emails) {
      const sent = await sendEmail({
        to: customer.email,
        subject: email.subject,
        body: email.body,
        scheduledFor: email.sendTime
      })
      emailsSent.push({ ...email, sentAt: sent.sentAt })
    }

    return { emailsSent, nextScheduledEmail: sequence.nextEmail }
  }
)
```

**9. Customer Service AI Flow**
```typescript
// File: lib/ai/flows/customer-service-flow.ts
export const customerServiceFlow = ai.defineFlow(
  {
    name: 'customer-service',
    inputSchema: z.object({
      customerId: z.string().optional(),
      message: z.string(),
      channel: z.enum(['email', 'chat', 'social_dm', 'phone']),
      urgency: z.enum(['low', 'medium', 'high', 'critical']).optional()
    }),
    outputSchema: z.object({
      response: z.string(),
      sentiment: z.enum(['positive', 'neutral', 'negative']),
      intent: z.string(),
      resolved: z.boolean(),
      escalateToHuman: z.boolean(),
      nextActions: z.array(z.string())
    }),
  },
  async (input) => {
    // Step 1: Analyze inquiry with RAG
    const context = await ragSystem.retrieve({
      query: input.message,
      collectionName: 'customer_support_knowledge',
      topK: 5
    })

    // Step 2: Generate response
    const { output } = await ai.generate({
      prompt: dotprompt('customer-service-responder'),
      input: {
        customerMessage: input.message,
        customerHistory: input.customerId ? await getCustomerHistory(input.customerId) : null,
        knowledgeBase: context
      },
      tools: [
        orderLookupTool,
        rentalStatusTool,
        equipmentAvailabilityTool,
        policyLookupTool
      ]
    })

    // Step 3: Send response (if confidence > 0.8 and not negative sentiment)
    if (output.confidence > 0.8 && output.sentiment !== 'negative') {
      await sendCustomerResponse({
        channel: input.channel,
        to: getCustomerContact(input.customerId, input.channel),
        message: output.response
      })
    } else {
      // Escalate to human
      await createSupportTicket({
        customerId: input.customerId,
        message: input.message,
        aiResponse: output.response,
        reason: output.sentiment === 'negative' ? 'Negative sentiment' : 'Low confidence'
      })
    }

    return output
  }
)
```

---

#### **Equipment & Inventory Flows** (`/admin/equipment`)

**10. Equipment Recommendation Flow** (✅ EXISTS - ENHANCE)
```typescript
// File: lib/ai/flows/equipment-recommendation-flow.ts (EXISTING)
// Current: Basic product recommendations
// Enhancements needed:
- Add pricing optimization
- Add availability checking
- Add alternative suggestions
- Add bundle recommendations
```

**11. Inventory Forecasting Flow**
```typescript
// File: lib/ai/flows/inventory-forecasting-flow.ts
export const inventoryForecastingFlow = ai.defineFlow(
  {
    name: 'inventory-forecasting',
    inputSchema: z.object({
      equipmentCategory: z.string().optional(),
      forecastPeriod: z.enum(['week', 'month', 'quarter']),
      includeSeasonality: z.boolean().default(true)
    }),
    outputSchema: z.object({
      forecast: z.array(z.object({
        equipment: z.string(),
        currentInventory: z.number(),
        predictedDemand: z.number(),
        recommendedRestock: z.number(),
        confidence: z.number(),
        reasoning: z.string()
      })),
      totalRestockValue: z.number(),
      priorityItems: z.array(z.string())
    }),
  },
  async (input) => {
    // Analyze historical rental data
    const historicalData = await getHistoricalRentalData(input.forecastPeriod)

    // Generate forecast
    const { output } = await ai.generate({
      prompt: dotprompt('inventory-forecaster'),
      input: {
        historicalData,
        currentInventory: await getCurrentInventory(),
        upcomingEvents: await getUpcomingEvents(),
        seasonality: input.includeSeasonality
      },
      tools: [
        demandAnalyzerTool,
        seasonalityCalculatorTool,
        marketTrendAnalyzerTool
      ]
    })

    // Auto-create purchase orders for high-confidence recommendations
    for (const item of output.forecast.filter(f => f.confidence > 0.85)) {
      if (item.recommendedRestock > 0) {
        await createPurchaseOrder({
          equipment: item.equipment,
          quantity: item.recommendedRestock,
          reason: item.reasoning,
          status: 'pending_approval'
        })
      }
    }

    return output
  }
)
```

**12. Pricing Optimization Flow**
```typescript
// File: lib/ai/flows/pricing-optimization-flow.ts
export const pricingOptimizationFlow = ai.defineFlow(
  {
    name: 'pricing-optimization',
    inputSchema: z.object({
      equipmentId: z.string(),
      competitorPricing: z.array(z.object({ competitor: z.string(), price: z.number() })).optional(),
      demandLevel: z.enum(['low', 'medium', 'high']).optional()
    }),
    outputSchema: z.object({
      recommendedPrice: z.number(),
      priceRange: z.object({ min: z.number(), max: z.number() }),
      reasoning: z.string(),
      expectedRevenueLift: z.number(),
      confidenceLevel: z.number()
    }),
  },
  async (input) => {
    // Analyze pricing factors
    const { output } = await ai.generate({
      prompt: dotprompt('pricing-optimizer'),
      input: {
        equipment: await getEquipmentDetails(input.equipmentId),
        competitorPricing: input.competitorPricing,
        historicalPerformance: await getPricingHistory(input.equipmentId),
        currentDemand: input.demandLevel || await analyzeDemand(input.equipmentId)
      },
      tools: [
        competitorPricingAnalyzerTool,
        demandElasticityCalculatorTool,
        revenueOptimizerTool
      ]
    })

    // Auto-update pricing if confidence > 0.9 and within 10% variance
    if (output.confidenceLevel > 0.9) {
      const currentPrice = await getCurrentPrice(input.equipmentId)
      const variance = Math.abs(output.recommendedPrice - currentPrice) / currentPrice

      if (variance <= 0.10) {
        // Autonomous price update
        await supabase.from('equipment').update({
          daily_rate: output.recommendedPrice,
          last_price_update: new Date().toISOString(),
          price_update_reason: output.reasoning
        }).eq('id', input.equipmentId)
      }
    }

    return output
  }
)
```

---

#### **Operations Flows** (`/admin/operations`)

**13. Rental Lifecycle Flow**
```typescript
// File: lib/ai/flows/rental-lifecycle-flow.ts
export const rentalLifecycleFlow = ai.defineFlow(
  {
    name: 'rental-lifecycle',
    inputSchema: z.object({
      rentalId: z.string(),
      action: z.enum([
        'confirm_booking',
        'send_pickup_reminder',
        'send_return_reminder',
        'process_return',
        'handle_late_return',
        'process_extension'
      ])
    }),
    outputSchema: z.object({
      actionTaken: z.string(),
      customerNotified: z.boolean(),
      nextScheduledAction: z.string().optional(),
      inventoryUpdated: z.boolean()
    }),
  },
  async (input) => {
    const rental = await getRentalDetails(input.rentalId)

    switch (input.action) {
      case 'confirm_booking':
        // Send confirmation email with rental agreement
        await sendEmail({
          to: rental.customer_email,
          template: 'rental-confirmation',
          data: rental
        })
        // Schedule pickup reminder
        await scheduleReminder(rental.id, 'pickup', rental.pickup_date)
        break

      case 'send_pickup_reminder':
        // Auto-send pickup reminder
        const { output: reminder } = await ai.generate({
          prompt: dotprompt('pickup-reminder-generator'),
          input: { rental }
        })
        await sendSMS({
          to: rental.customer_phone,
          message: reminder.message
        })
        break

      case 'handle_late_return':
        // Calculate late fee
        const lateFee = calculateLateFee(rental)
        // Send notice
        await sendEmail({
          to: rental.customer_email,
          template: 'late-return-notice',
          data: { rental, lateFee }
        })
        // Update invoice
        await addLateFeeToInvoice(rental.id, lateFee)
        break

      // ... other actions
    }

    return {
      actionTaken: input.action,
      customerNotified: true,
      nextScheduledAction: getNextAction(rental, input.action),
      inventoryUpdated: true
    }
  }
)
```

---

#### **Analytics & Intelligence Flows**

**14. Performance Analytics Flow**
```typescript
// File: lib/ai/flows/analytics-generation-flow.ts
export const analyticsGenerationFlow = ai.defineFlow(
  {
    name: 'analytics-generation',
    inputSchema: z.object({
      reportType: z.enum(['daily', 'weekly', 'monthly', 'quarterly']),
      metrics: z.array(z.enum(['revenue', 'bookings', 'inventory', 'customer', 'marketing']))
    }),
    outputSchema: z.object({
      report: z.object({
        period: z.string(),
        metrics: z.any(),
        insights: z.array(z.string()),
        recommendations: z.array(z.string()),
        alerts: z.array(z.string())
      }),
      reportUrl: z.string()
    }),
  },
  async (input) => {
    // Gather all metrics
    const data = await gatherMetrics(input.reportType, input.metrics)

    // Generate insights with AI
    const { output } = await ai.generate({
      prompt: dotprompt('analytics-insights-generator'),
      input: {
        data,
        historicalComparison: await getHistoricalData(input.reportType)
      },
      tools: [
        trendAnalyzerTool,
        anomalyDetectorTool,
        forecastingTool,
        benchmarkComparatorTool
      ]
    })

    // Generate PDF report
    const reportUrl = await generateAnalyticsReport(output)

    // Auto-send to stakeholders
    await emailReport(reportUrl, getStakeholders())

    return { report: output, reportUrl }
  }
)
```

**15. Competitor Intelligence Flow**
```typescript
// File: lib/ai/flows/competitor-intelligence-flow.ts
export const competitorIntelligenceFlow = ai.defineFlow(
  {
    name: 'competitor-intelligence',
    inputSchema: z.object({
      competitors: z.array(z.string()),
      analysisAreas: z.array(z.enum(['pricing', 'content', 'seo', 'social', 'products']))
    }),
    outputSchema: z.object({
      insights: z.array(z.object({
        competitor: z.string(),
        area: z.string(),
        findings: z.string(),
        opportunities: z.array(z.string()),
        threats: z.array(z.string())
      })),
      strategicRecommendations: z.array(z.string())
    }),
  },
  async (input) => {
    const insights = []

    for (const competitor of input.competitors) {
      for (const area of input.analysisAreas) {
        const analysis = await analyzeCompetitor(competitor, area)
        insights.push(analysis)
      }
    }

    // Generate strategic recommendations
    const { output } = await ai.generate({
      prompt: dotprompt('competitive-strategy-generator'),
      input: { competitorInsights: insights },
      tools: [gapAnalysisTool, marketPositioningTool]
    })

    return { insights, strategicRecommendations: output.recommendations }
  }
)
```

**16. Customer Behavior Prediction Flow**
```typescript
// File: lib/ai/flows/customer-prediction-flow.ts
export const customerPredictionFlow = ai.defineFlow(
  {
    name: 'customer-prediction',
    inputSchema: z.object({
      customerId: z.string(),
      predictionType: z.enum(['churn_risk', 'upsell_opportunity', 'next_rental', 'ltv'])
    }),
    outputSchema: z.object({
      prediction: z.any(),
      confidence: z.number(),
      reasoning: z.string(),
      recommendedActions: z.array(z.string())
    }),
  },
  async (input) => {
    const customer = await getCustomerProfile(input.customerId)
    const history = await getCustomerHistory(input.customerId)

    const { output } = await ai.generate({
      prompt: dotprompt(`customer-${input.predictionType}-predictor`),
      input: {
        customerProfile: customer,
        rentalHistory: history,
        engagementData: await getEngagementMetrics(input.customerId)
      },
      tools: [
        behaviorAnalyzerTool,
        patternRecognitionTool,
        ltvCalculatorTool
      ]
    })

    // Take autonomous action based on prediction
    if (input.predictionType === 'churn_risk' && output.prediction.risk > 0.7) {
      // Trigger retention campaign
      await emailNurturingFlow.run({
        customerId: input.customerId,
        segmentType: 'dormant',
        triggerEvent: 'churn_risk_detected'
      })
    }

    return output
  }
)
```

---

## 🔧 GENKIT IMPLEMENTATION PATTERNS

### Standard Flow Template

```typescript
// Template for all Genkit flows
import { z } from 'zod'
import { ai } from '@/lib/ai/genkit.config'
import { ragSystem } from '@/lib/ai/core/rag-system'
import { dotprompt } from '@genkit-ai/dotprompt'

export const myAgenticFlow = ai.defineFlow(
  {
    name: 'flow-name',
    inputSchema: z.object({
      // Define input with Zod
    }),
    outputSchema: z.object({
      // Define output with Zod
    }),
  },
  async (input) => {
    // Step 1: RAG Retrieval (if needed)
    const context = await ragSystem.retrieve({
      query: input.query,
      collectionName: 'knowledge_base',
      topK: 10,
      threshold: 0.7
    })

    // Step 2: AI Generation with Tools
    const { output } = await ai.generate({
      model: 'googleai/gemini-2.0-flash-exp',
      prompt: dotprompt('prompt-name'), // Load from prompts directory
      input: { ...input, context },
      tools: [
        tool1,
        tool2,
        tool3
      ],
      config: {
        temperature: 0.7,
        maxOutputTokens: 8192
      },
      output: { schema: OutputSchema } // Structured output
    })

    // Step 3: Database Operations
    const supabase = createServiceRoleClient()
    await supabase.from('table').insert(output)

    // Step 4: External Actions (email, API calls, etc.)
    if (shouldTakeAction(output)) {
      await performAction(output)
    }

    // Step 5: Track Metrics
    await MCPMetrics.track({
      flow: 'flow-name',
      duration: Date.now() - startTime,
      success: true
    })

    return output
  }
)
```

### Dotprompt Usage

```typescript
// File: prompts/blog-generator.prompt
---
model: googleai/gemini-2.0-flash-exp
config:
  temperature: 0.7
  maxOutputTokens: 8192
input:
  schema:
    topic: string
    keywords: string[]
    tone: string
output:
  schema: BlogContentSchema
---

You are an expert content writer for EG Sound & Lighting, a professional audio/visual equipment rental company.

Topic: {{topic}}
Keywords: {{keywords}}
Tone: {{tone}}

Generate a comprehensive blog post that:
1. Is 2000+ words
2. SEO-optimized for Google
3. Optimized for AI search engines (Perplexity, SearchGPT, Claude, Gemini)
4. Includes natural keyword placement
5. Has engaging headers (H2, H3)
6. Includes internal linking opportunities
7. Has a compelling meta description

Structure:
- Attention-grabbing title
- Meta description (150-160 chars)
- Introduction (200 words)
- Main content (4-5 sections with H2/H3 headers)
- Conclusion with CTA
- FAQ section

Style Guidelines:
- Professional yet approachable
- Technical accuracy
- Industry expertise
- Benefits-focused
```

### Tool Definition Pattern

```typescript
// File: lib/ai/tools/example-tool.ts
import { z } from 'zod'
import { ai } from '@/lib/ai/genkit.config'

export const exampleTool = ai.defineTool(
  {
    name: 'tool-name',
    description: 'Clear description for AI to understand when to use this tool',
    inputSchema: z.object({
      param1: z.string(),
      param2: z.number().optional()
    }),
    outputSchema: z.object({
      result: z.any(),
      success: z.boolean()
    }),
  },
  async (input) => {
    // Tool logic
    const result = await performOperation(input)
    return { result, success: true }
  }
)

// Register with MCP Registry
MCPToolRegistry.register({
  name: 'tool-name',
  description: 'Tool description',
  inputSchema: exampleTool.inputSchema,
  outputSchema: exampleTool.outputSchema,
  handler: exampleTool,
  category: 'business_logic',
  rateLimit: { requests: 100, window: 60000 } // 100 req/min
})
```

---

## 🤝 HUMAN OVERSIGHT SYSTEM

### 4-Tier Confidence Levels

```typescript
// File: lib/ai/core/confidence-system.ts

export enum ConfidenceLevel {
  FULLY_AUTONOMOUS = 'fully_autonomous',      // 95% of operations
  AUTO_EXECUTE_NOTIFY = 'auto_execute_notify', // 3% of operations
  REVIEW_APPROVE = 'review_approve',          // 1.5% of operations
  HUMAN_LED = 'human_led'                     // 0.5% of operations
}

export const confidenceConfig = {
  // Tier 1: Fully Autonomous (no approval needed)
  [ConfidenceLevel.FULLY_AUTONOMOUS]: {
    flows: [
      'seo-tracking',
      'analytics-generation',
      'social-content-sync',
      'inventory-tracking',
      'rental-reminders',
      'order-confirmations',
      'customer-service (positive sentiment)',
      'lead-capture',
      'keyword-research'
    ],
    action: 'execute',
    notification: 'daily_digest'
  },

  // Tier 2: Auto-Execute with Notification
  [ConfidenceLevel.AUTO_EXECUTE_NOTIFY]: {
    flows: [
      'blog-generation',
      'social-posting',
      'email-nurturing',
      'pricing-optimization (±10%)',
      'backlink-outreach'
    ],
    action: 'execute_then_notify',
    notification: 'immediate',
    undoWindow: 3600000 // 1 hour
  },

  // Tier 3: Review & Approve
  [ConfidenceLevel.REVIEW_APPROVE]: {
    flows: [
      'quote-generation (>$10k)',
      'pricing-optimization (>10%)',
      'campaign-launch',
      'customer-service (negative sentiment)',
      'major-content-changes'
    ],
    action: 'queue_for_approval',
    notification: 'immediate',
    timeout: 86400000 // 24 hours
  },

  // Tier 4: Human-Led
  [ConfidenceLevel.HUMAN_LED]: {
    flows: [
      'strategic-planning',
      'brand-positioning',
      'partnership-negotiations',
      'crisis-management'
    ],
    action: 'assist_only',
    notification: 'immediate'
  }
}
```

### Approval Queue UI Integration

```typescript
// Component: components/admin/ApprovalQueue.tsx
export function ApprovalQueue() {
  const { data: pendingApprovals } = useQuery({
    queryKey: ['approvals', 'pending'],
    queryFn: async () => {
      const res = await fetch('/api/ai/approvals/pending')
      return res.json()
    }
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Approvals ({pendingApprovals?.length || 0})</CardTitle>
      </CardHeader>
      <CardContent>
        {pendingApprovals?.map(approval => (
          <ApprovalItem
            key={approval.id}
            flow={approval.flow}
            input={approval.input}
            output={approval.output}
            aiScore={approval.qualityScore}
            onApprove={() => approveFlow(approval.id)}
            onReject={() => rejectFlow(approval.id)}
            onEdit={() => editAndApprove(approval.id)}
          />
        ))}
      </CardContent>
    </Card>
  )
}
```

---

## 📊 SUCCESS METRICS

**Autonomous Operation KPIs**:
- **Automation Rate**: >95% of operations fully autonomous
- **Admin Time Saved**: >30 hours/week
- **AI Quality Score**: >90% average across all flows
- **Human Intervention Rate**: <5%
- **Error Rate**: <1%

**Business Impact**:
- **Content Generation**: 15+ pieces/week, 90%+ quality
- **Lead Conversion**: 20%+ from inquiry to quote
- **Response Time**: <2 minutes for all inquiries
- **Equipment Utilization**: >80%
- **Revenue Growth**: >200% YoY through automation

---

## 🚀 IMPLEMENTATION ROADMAP

### Phase 1: Foundation (Days 1-3) - BLOCKING
1. Fix route group architecture
2. Build consolidated layouts
3. Fix homepage (remove admin content)
4. Implement middleware routing
5. Test authentication flows

### Phase 2: Pages (Days 4-10)
1. Build 7 public pages
2. Build customer portal
3. Build e-commerce (cart/checkout)
4. Build 8 admin command centers

### Phase 3: Genkit Agents (Days 11-20)
1. Implement 16 autonomous flows
2. Create dotprompts for each flow
3. Build tools for each domain
4. Integrate approval system
5. Test end-to-end automation

### Phase 4: Integration & Testing (Days 21-25)
1. Social media API integration (Instagram, Facebook)
2. Email automation (SendGrid/similar)
3. Google Workspace integration
4. Comprehensive testing
5. Performance optimization

### Phase 5: Production Launch (Days 26-30)
1. Final security audit
2. Load testing
3. Documentation
4. Deployment
5. Monitoring setup

---

**Document Status**: ✅ FINAL - Ready for Implementation
**Last Updated**: 2025-10-03
**Total Autonomous Flows**: 16
**Total Pages**: 8 admin + 7 public + customer portal
**Automation Rate Target**: 95%+
