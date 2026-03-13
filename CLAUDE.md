# EG Sound and Lighting - AI-Powered Audio/Visual Business Platform

## 🎯 Project Overview

**Mission**: Create a fully autonomous audio/visual equipment rental and event production business platform using cutting-edge AI automation, real-time inventory management, and comprehensive business intelligence.

**Business Model**: Multi-revenue stream platform including equipment sales/rentals, custom installations, event production services, and strategic partnerships.

## 🏗️ Architecture & Technology Stack

### Core Technologies
- **Framework**: Next.js 15 with App Router and TypeScript 5.x
- **Database**: Supabase (PostgreSQL) with pgvector for AI embeddings
- **UI**: shadcn/ui with Tailwind CSS (dark theme + neon accents)
- **AI**: Google Genkit with Gemini 2.5 Flash (multimodal)
- **State**: TanStack Query v5 + Zustand v4
- **Payments**: Stripe integration
- **3D/Animation**: Three.js, Framer Motion, GSAP

### Database Schema
**45+ Tables** including:
- **Core Business**: customers, leads, orders, rentals, equipment, projects
- **AI Operations**: embeddings, ai_operations, generated_content
- **Business Intelligence**: analytics_daily, competitor_analysis, business_analytics
- **Automation**: email_sequences, automated_tasks, notification_queue

## 📋 Development Methodology

### BMAD Framework Integration
- **Dev Agent**: James (Full Stack Developer) - Primary development executor
- **Story-Driven**: 38 comprehensive user stories from foundation to advanced AI
- **Sequential Development**: Foundation → Core Business → AI Automation
- **Quality Assurance**: Comprehensive testing and validation at each stage

### MCP Server Integration
**Active MCP Servers:**
1. **Supabase MCP** - Database operations, schema management, type generation
   - Project: camfzsdrrslkvsgcmyxm (read-only access)
   - Command: `npx @supabase/mcp-server-supabase@latest --read-only --project-ref=camfzsdrrslkvsgcmyxm`
   - Capabilities: Schema introspection, table analysis, query assistance

2. **shadcn-ui MCP** - React component documentation and guidance
   - Command: `npx @jpisnice/shadcn-ui-mcp-server --github-api-key`
   - Enhanced rate limits with GitHub token integration
   - Capabilities: Component documentation, installation guidance, prop specifications

3. **Genkit MCP** - AI workflow management and Gemini integration
   - Command: `genkit mcp`
   - Working directory: Project root
   - Capabilities: Flow management, tool documentation, AI workflow integration

**MCP Configuration Status**: ✅ All three servers configured and functional in `.mcp.json`

## 🎪 Story-Based Development Plan

### Phase 1: Foundation (Stories 1.1-1.8)
**Priority**: Critical infrastructure setup
- **1.1**: Project Setup (Next.js 15, TypeScript, dependencies)
- **1.2**: Supabase Configuration (database, auth, storage)
- **1.3**: Database Schema (45+ tables, pgvector, RLS)
- **1.4**: Authentication System (customer + admin tiers)
- **1.5**: Row Level Security (data protection policies)
- **1.6**: API Foundation (REST routes, validation, middleware)
- **1.7**: TypeScript Types (45+ table types, API interfaces)
- **1.8**: Testing Infrastructure (unit, integration, E2E)

### Phase 2: Core Business (Stories 2.1-4.3)
**Priority**: Revenue-generating functionality
- **2.x**: Customer Management (registration, profiles, tiers, notifications)
- **3.x**: E-commerce (cart, checkout, payments, pricing tiers, order management)
- **4.x**: Equipment Management (catalog, rentals, inventory optimization)

### Phase 3: Advanced Features (Stories 5.1-13.1)
**Priority**: Business automation and intelligence
- **5.1**: Communication System (email, SMS, notifications)
- **6.x**: Lead Generation & Project Management
- **7.1**: SEO/LLMO Automation (AI search optimization)
- **8.x**: Admin Operations & Agentic UI
- **9.x**: Frontend Experience (hero section, contact system)
- **10.x**: AI Operations (Genkit integration, autonomous business)

## 🔧 Development Standards

### Code Quality Requirements
- **TypeScript**: Strict mode, no `any` types, comprehensive interfaces
- **Testing**: >80% coverage for critical paths
- **Performance**: <3s AI responses, <2s page loads, 60fps animations
- **Security**: PCI DSS compliance, GDPR compliance, RLS on all tables
- **SEO**: Optimized for traditional + AI search engines

### File Structure
```
/apps/web/                      # Main Next.js application
├── app/                        # App Router (pages + API routes)
├── components/                 # React components (ui/, shared/, forms/)
├── lib/                        # Core business logic
│   ├── ai/                     # Genkit configuration
│   ├── db/                     # Database utilities
│   └── supabase.ts            # Supabase client
├── hooks/                      # Custom React hooks
├── stores/                     # Zustand state management
└── types/                      # TypeScript definitions
```

## 🚀 Autonomous Development Guidelines

### For Dev Agent (James):
1. **Read Current Story Completely**: Each story contains all necessary specifications - THIS IS YOUR SINGLE SOURCE OF TRUTH
2. **Load Required Architecture Files**: Always read the devLoadAlwaysFiles from .bmad-core/core-config.yaml before starting
3. **Use MCP Servers Strategically**:
   - **Supabase MCP**: For all database operations, schema creation, and type generation
   - **shadcn-ui MCP**: For React component selection, props, and installation guidance
   - **Genkit MCP**: For AI workflow integration (Stories 10.x+)
4. **Maintain Context Alignment**: Verify current story requirements against database schema and architecture docs
5. **Follow Sequential Order**: Complete Phase 1 before Phase 2, etc.
6. **Update Story Progress**: Mark tasks complete only when fully implemented and tested
7. **Maintain Quality**: All code must pass linting, type checking, and tests

### Key Automation Features to Implement:
- **Real-time Inventory Sync**: Prevent equipment double-booking
- **AI-Powered Lead Qualification**: Automatic scoring and nurturing
- **Dynamic Pricing**: Optimize based on demand and customer tier
- **Autonomous Content Generation**: Blog posts, product descriptions, marketing
- **Predictive Analytics**: Demand forecasting, customer behavior analysis

## 🎯 Business Success Metrics

### Technical KPIs:
- **Performance**: <3s AI response times, <2s page loads
- **Reliability**: >99.9% uptime, automatic error recovery
- **Quality**: >95% test coverage, zero critical security issues

### Business KPIs:
- **Automation**: >95% lead qualification automated
- **Revenue**: Multiple stream optimization and growth tracking
- **Customer Experience**: Real-time availability, instant quotes
- **Efficiency**: Minimize manual operations, maximize autonomous functionality

## 🔄 Integration Points

### External Services:
- **Google Workspace**: Calendar, Gmail, Drive integration
- **Stripe**: Payment processing and subscription management
- **AI Services**: Gemini 2.5 Flash for multimodal content generation

### Real-time Features:
- **Equipment Availability**: Live inventory status across all channels
- **Customer Notifications**: Order updates, rental reminders, maintenance alerts
- **Business Intelligence**: Live dashboard updates, performance monitoring

## 📊 Development Context

**Current Status**: Ready for autonomous development with complete story specifications, optimized MCP server integration, and comprehensive technical foundation.

**Next Steps**: Execute Story 1.1 (Project Setup) using the BMAD dev agent with full MCP server support for database management, component guidance, and AI integration.

**Expected Outcome**: World-class autonomous audio/visual business platform with industry-leading automation, real-time capabilities, and comprehensive business intelligence.

---

*This platform represents the future of audio/visual business automation - completely autonomous, AI-powered, and optimized for maximum profitability and customer satisfaction.*

## UI Feedback Protocol
- We use **Drawbridge** for visual UI edits.
- Pending tasks are located in `.moat/moat-tasks.md`.
- To process UI feedback, run the `/bridge` command.
- Ensure you reference visual screenshots in `.moat/screenshots/` when styling.