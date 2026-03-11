# Requirements

## Functional Requirements

- The site must display consistently across a wide array of browsers and devices, including mobile.
- The site architecture and navigation must be redesigned to be user-friendly and reflect the core business offerings.
- The site must provide clear, prominent pathways for users to make contact, including a web form and a visible phone number.
- The homepage must feature a captivating, full-screen 3D interactive hero section (using WebGL/Three.js) with mouse movement response, interactive parallax scrolling revealing content in dynamic layered experiences, fluid animations, and clear call-to-action to guide user journeys.
- The site must promote EG's authorized dealer status for key partners where appropriate, including a dedicated "Brands & Partners" page.
- The site will include an external link to a third-party vendor site for EG merchandise.
- The site must include on-site search functionality for finding equipment and services.
- A secure, powerful Admin Console will be available for authorized users to log in and manage the entire business ecosystem.
- The platform's entire content and architecture must be optimized for Search Engine Optimization (SEO) and Large Language Model Optimization (LLMO) to ensure maximum ranking in both traditional Google search AND AI-powered search engines (Perplexity, SearchGPT, Claude search, Gemini search), including structured data markup, semantic content organization, conversational query optimization, entity relationship mapping, natural language processing compatibility, AI search engine compatibility, and maximum discoverability when LLMs recommend audio/visual companies.
- **[MVP]** Manual media management for portfolio/projects with ability to upload and organize content.
- **[POST-MVP]** Social Media Automation: The system will automatically pull, optimize, and display new media from linked social media accounts. It will also have the capability to perform sentiment analysis, create and schedule posts, and allow for automated or agent-assisted responses to comments and mentions.
- **SEO & Content Automation Engine**: Automated blog post generation based on trending keywords, competitor analysis, backlink opportunity identification, meta tag optimization, structured data implementation (JSON-LD, Schema.org), LLMO-optimized content formatting to rank #1 in AI search engines (Perplexity, SearchGPT, Claude search, Gemini search), semantic markup, entity extraction, conversational query targeting, LLM recommendation optimization, and dual-channel content performance tracking (traditional search + AI search engines) with automatic optimization suggestions.

- **Lead Intelligence & Automation**: Advanced lead scoring system, automated email sequences, follow-up scheduling, appointment booking integration, lead qualification using AI analysis, pipeline management with conversion probability tracking, and automated quote generation.

- **Google Workspace Integration**: Full integration with Google Calendar for appointment scheduling and availability management, Google Meet for virtual consultations, Gmail for automated lead communications and follow-ups, and Google Drive for sharing quotes, contracts, and project documents.

- **Customer Communication Hub**: Multi-type inquiry system supporting equipment rentals, event production services, business acquisitions, partnership opportunities, general consultations, and technical support. Integrated contact forms with intelligent routing, automated acknowledgments, and personalized response workflows.

- **Dual Authentication System**: Comprehensive authentication supporting both customer accounts and admin users. Customer authentication enables account creation, login, password reset, and profile management. Admin authentication provides role-based access control for business management. Support for social login options (Google, Apple) and guest checkout capabilities for maximum conversion.

- **E-Commerce & Rental Management**: Complete online purchasing and rental system supporting direct equipment sales and rental bookings. Features include shopping cart, secure checkout, comprehensive Stripe payment processing with multiple payment methods, order management, automated rental scheduling with conflict prevention, real-time inventory tracking, dynamic pricing tiers, bulk discounts, wish lists, order history, and intelligent rental return management.

- **Stripe Payment Processing Integration**: Full Stripe payment platform integration supporting credit/debit cards, digital wallets (Apple Pay, Google Pay), ACH transfers, international payments, subscription billing, automatic retry logic, comprehensive refund management, chargeback handling, PCI compliance, payment analytics, and webhook integration for real-time payment status updates.

- **Advanced Inventory Management System**: Intelligent inventory management with real-time stock tracking, automated restock alerts, equipment maintenance scheduling, rental availability calendar, condition tracking, depreciation management, utilization analytics, automated equipment rotation, maintenance cost tracking, insurance management, equipment lifecycle optimization, and predictive analytics for optimal inventory levels.

- **Communication & Notification Infrastructure**: Multi-channel communication system supporting email (via Supabase Edge Functions), web push notifications, and in-app messaging. Automated notification workflows for order confirmations, rental reminders, maintenance alerts, payment confirmations, marketing campaigns, and customer lifecycle events. Optional SMS integration available through Supabase-compatible services when needed.

- **File Storage & Media Management**: Comprehensive media management with Supabase Storage integration for equipment images, 360° renders, videos, documents, rental agreements, invoices, maintenance records, and customer uploads. Automated image optimization, thumbnail generation, and CDN distribution.

- **Background Job Processing**: Robust job queue system for handling automated tasks, payment processing, email sending, inventory updates, maintenance scheduling, analytics processing, SEO optimization, and AI content generation. Includes job monitoring, retry logic, and failure handling.

- **Security & Compliance Framework**: Enterprise-level security with data encryption, audit logging, GDPR compliance, PCI compliance for payments, role-based access control, API security, rate limiting, and comprehensive security monitoring and alerting.

- **Customer Account Features**: Self-service customer portal with order tracking, rental management, multiple shipping addresses, payment methods, purchase history, rental return scheduling, notifications, loyalty rewards, and personalized product recommendations. Enhanced experience for logged-in users while maintaining full browsing capabilities for anonymous visitors.

- **Content Management & Generation**: Visual CMS with AI-powered content generation for product descriptions, service pages, case studies, blog posts, and landing pages. Automatic SEO optimization, LLMO semantic structuring for maximum AI search engine ranking, keyword integration, entity relationship mapping, conversational tone optimization for voice search and AI assistants, LLM recommendation signals optimization, and comprehensive content performance analysis across both traditional search and AI-powered discovery channels (Perplexity, SearchGPT, Claude search, etc.).

- **Agent-Driven UI Components**:
  - **+ (Add) Badge**: Create equipment, projects, blog posts, case studies with AI assistance for descriptions, SEO optimization, and content generation.
  - **Edit Badge**: Manual or AI-assisted content optimization, pricing suggestions, SEO improvements, and performance enhancement.
  - **Insights Badge**: Real-time analysis of content performance, SEO ranking, conversion rates, lead quality, and optimization recommendations.

- **Advanced Analytics & Business Intelligence**: Comprehensive dashboard with traffic analytics, conversion tracking, lead source analysis, revenue attribution, competitor monitoring, keyword ranking tracking (traditional + AI search engines), LLMO performance metrics, AI-powered search visibility scoring, recommendation frequency tracking, ROI analysis across both SEO and LLMO channels, and predictive business insights.

- **Automated Marketing Operations**: Blog publishing schedules, SEO monitoring and alerts, LLMO performance tracking and alerts, AI search engine ranking monitoring (Perplexity, SearchGPT, Claude search, Gemini search), backlink outreach tracking, review management, local SEO optimization, LLM recommendation optimization, and dual-channel content calendar management.

- **Customer Success Automation**: Testimonial collection workflows, case study generation from completed projects, client satisfaction tracking, and referral program management.

## Non-Functional Requirements

- Performance: The site must be extremely fast, meeting or exceeding Google's Core Web Vitals standards. All animations and 3D elements must run smoothly at 60fps.
- Security: All user data, especially lead information, must be encrypted and stored securely. The admin console must have robust, role-based access controls.
- Scalability: The architecture must be designed to handle a significant increase in traffic and an expansion of automated tasks without performance degradation.
- Accessibility: The entire platform, from the main site to the admin console, must adhere to WCAG AA standards.
- **Visual Design Excellence**: The visual design must be cutting-edge, visually striking, and highly reactive with a premium dark theme (#000000 or very dark gray), vibrant neon-inspired EDM-like accent colors, multi-point gradients, modern typography (Inter), gamified interfaces, physics-based transitions, pulsating neon glows for interactive elements, and a responsive horizontal navigation bar featuring the EG logo. All interfaces must establish EG as a high-end, authoritative brand with memorable visual impact.
- Analytics Integration: The site will be integrated with Google Analytics and other tools for comprehensive KPI tracking.
- **UI/UX Excellence**: The application must deliver a cutting-edge, visually striking, and highly interactive experience using the approved technology stack (Next.js 14.x, shadcn/ui with custom Tailwind theming, Supabase, Three.js/WebGL for 3D elements, Framer Motion for animations). Development agents must utilize the shadcn/ui MCP server to build beautiful, consistent, and impressive UI components following the dark theme with vibrant EDM-like accents, 3D interactive hero sections, parallax scrolling, 360° equipment renders, and gamified admin interfaces with agentic badges (+, Edit, Insights).