EG Sound and Lighting Product Requirements Document (PRD)

1. Goals and Background Context

Goals

    To increase brand authority and market reach by achieving relisting on key partner websites.

    To boost qualified lead generation and conversion for rentals, sales, and production by at least 25% in the first year.

    To penetrate the national touring market by generating a consistent flow of inquiries for touring packages.

    To create a fully automated business ecosystem that uses an agentic AI core to manage social media, content, marketing, and operational tasks with minimal human intervention.

    To build a platform that serves as a powerful, intuitive, and simple-to-use business engine for the EG Sound and Lighting team.

Background Context

The current EG Sound and Lighting website is an outdated platform that hinders business growth and operational efficiency. It fails to work correctly on modern devices, does not effectively market the company's key value propositions, and lacks the tools needed for efficient business management. This project will replace the existing site with a modern, high-performance web application. The new platform will be strategically designed to solve these issues by focusing on a superior user experience, discoverability (SEO/LLMO), and powerful, automated funnels for lead generation, thereby providing a strong foundation for future, scalable growth.

Change Log

Date	Version	Description	Author
2025-09-23	3.0	Final version. Comprehensive integration of agentic UI, MCP servers, and full business automation specs across all relevant sections.	Gemini, PM

2. Requirements

Functional Requirements

    The site must display consistently across a wide array of browsers and devices, including mobile.

    The site architecture and navigation must be redesigned to be user-friendly and reflect the core business offerings.

    The site must provide clear, prominent pathways for users to make contact, including a web form and a visible phone number.

    The homepage must feature a captivating, 3D interactive hero section with parallax scrolling, animated elements, and a clear call-to-action to guide user journeys.

    The site must promote EG’s authorized dealer status for key partners where appropriate, including a dedicated "Brands & Partners" page.

    The site will include an external link to a third-party vendor site for EG merchandise.

    The site must include on-site search functionality for finding equipment and services.

    The site must dynamically integrate and synchronize with social media accounts (Instagram, Facebook, etc.), pulling and displaying high-quality images and videos.

    A secure, powerful Admin Console will be available for authorized users to log in and manage the entire business ecosystem.

    The platform's entire content and architecture must be optimized for Search Engine Optimization (SEO) and Large Language Model Optimization (LLMO).

    Social Media Automation: The system must automatically pull, optimize, and display new media from linked social media accounts. It must also have the capability to perform sentiment analysis, create and schedule posts, and allow for automated or agent-assisted responses to comments and mentions.

    Content Management & Generation: The Admin Console will feature a visual CMS and an AI-powered interface for generating high-quality, SEO-optimized text for product descriptions, blog posts, and marketing campaigns from natural language prompts.

    Agent-Driven UI Components:

        A customizable + (Add) badge component will be available to allow admins to add new items (e.g., equipment, portfolio projects).

        Clicking the badge will reveal Dual-Input Forms. These forms will contain both traditional input fields for manual entry and a dedicated "Agent Instructions" field. The system must process tasks from either a full prompt or a combination of manual and prompted input.

        Edit and Insights badge components will appear on-hover over content blocks. Clicking Edit will open an interface for manual or agent-assisted revisions. Clicking Insights will provide an AI-driven analysis of the content's performance, tone, or SEO value.

    Analytics & Business Intelligence: The Admin Console must include a customizable dashboard with real-time analytics for website traffic, social media engagement, lead generation funnels, and marketing campaign performance.

    Lead Management & Conversion: The platform must include a CRM-like system for tracking leads from capture to conversion, featuring automated lead qualification and follow-up sequences.

    AI-Powered Business Operations: The platform must enable the automation of all possible business tasks, from scheduling social media posts to generating customer-specific sales quotes, all accessible via the intuitive admin UI.

Non-Functional Requirements

    Performance: The site must be extremely fast, meeting or exceeding Google's Core Web Vitals standards. All animations and 3D elements must run smoothly at 60fps.

    Security: All user data, especially lead information, must be encrypted and stored securely. The admin console must have robust, role-based access controls.

    Scalability: The architecture must be designed to handle a significant increase in traffic and an expansion of automated tasks without performance degradation.

    Accessibility: The entire platform, from the main site to the admin console, must adhere to WCAG AA standards.

    Branding: The visual design will be captivating and gamified, with a dark theme, vibrant EDM-like accents, and a responsive, horizontal navigation bar featuring the EG logo.

    Analytics Integration: The site will be integrated with Google Analytics and other tools for comprehensive KPI tracking.

    Tech Stack Adherence: The application must be built on the approved technology stack (Next.js, shadcn/ui, Supabase, etc.).

3. User Interface Design Goals

    Overall UX Vision: To create a clean, professional, and intuitive user experience that establishes EG as a high-end, authoritative brand while making the admin experience powerful and simple.

    Key Interaction Paradigms: The site will use clear calls-to-action. The admin UI will be defined by its seamless integration of agentic components that make complex workflows feel simple.

    Core Screens and Views: Homepage, Equipment Sales/Rentals Pages, Contact Page, About Us, Projects & Portfolio, Admin Console Login, Customizable Analytics Dashboard, CMS, Automated Tasks Monitor.

    Target Device and Platforms: The application will be fully responsive for all modern web platforms.

4. Technical Assumptions

    Repository Structure: A Monorepo will be used to house all project code.

    Service Architecture: A modern Jamstack architecture with a Supabase BaaS and a powerful agentic layer built on MCP servers.

    AI Integration: The platform will use a modular system of MCP Servers to interface with AI models and external services (e.g., Supabase, social media APIs, marketing tools).

    Development Workflow: The process will be supported by an AI assistant that uses MCP servers to provide up-to-date component code, documentation, and a deep understanding of the project's codebase.

    Testing: A comprehensive testing strategy (Unit, Integration, E2E) will be implemented to ensure the reliability of all features, especially complex agentic workflows.

5. Epic List

    Epic 1: Foundation & Core Site MVP: Establish the technical foundation, build core user-facing pages, and create the basic lead-generation system.

    Epic 2: Sales & Rentals Funnels: Build dedicated, SEO-optimized pages for equipment and services.

    Epic 3: Automated Asset & Brand Management: Implement the automated social media synchronization and brand-related pages.

    Epic 4: Admin Console & Agentic Core: Develop the full Admin Console with a customizable dashboard and the core agentic functionality.

    Epic 5: Content, Marketing & Conversion Automation: Integrate the AI-powered content generation, lead conversion, and marketing campaign tools.

    Epic 6: Comprehensive Analytics & Reporting: Finalize the analytics dashboard with all necessary metrics and reporting tools.

6. User Scenarios

    Scenario 1: A potential client visits the site, is impressed by the 3D homepage, navigates to the rental page, sees a new speaker system that was just posted on Instagram a day earlier, fills out an inquiry form, and receives an automated follow-up email.

    Scenario 2: An admin user logs into the dashboard, clicks a + button to add a new equipment card. In the form, they provide an image URL and a simple prompt to the agent: "This is a new Void Acoustics speaker. Write a compelling description for sales and post it on our social media." The agent handles the rest.

    Scenario 3: The admin provides a prompt to the AI agent: "Write a short social media post for Instagram and Facebook announcing the new speaker system, with a clear CTA to the rentals page." The agent generates the copy and schedules the post.

    Scenario 4: An admin wants to improve the SEO of an existing product. They click the Insights badge on the equipment card and prompt the agent: "Analyze the current description and suggest 5 keywords to improve its search ranking. Also, rewrite the description incorporating those keywords." The agent provides the analysis and new copy in real-time.

    Scenario 5: An admin logs into the console, sees a new lead, and clicks their profile. An AI agent provides a summary of the client's potential needs. The admin then uses the Edit badge on an equipment card to update its rental price and instructs the agent to create a new promotional social media post about it.

    Scenario 6: A new video is posted to EG Sound and Lighting's Instagram. The social media MCP server detects it, pulls it, and stores it. The Agentic Core then decides where on the website to best display this new content (e.g., the Portfolio page) and automatically adds it. The admin receives an Insights notification on the dashboard about the new post's performance a few days later.

7. Data Dictionary

    leads table: id (UUID), created_at (timestamp), name (text), email (text), phone (text), message (text), status (text), source (text), agent_notes (JSONB).

    equipment table: id (UUID), created_at (timestamp), name (text), description (text), image_url (text), is_for_sale (boolean), is_for_rent (boolean), agent_generated_copy (JSONB).

    social_media_assets table: id (UUID), created_at (timestamp), source_platform (text), media_url (text), caption (text), asset_type (text), published_on_site (boolean).

    blog_posts table: id (UUID), title (text), content (text), author_id (UUID), published_at (timestamp), seo_keywords (array of text).

    campaigns table: id (UUID), name (text), description (text), start_date (timestamp), end_date (timestamp), status (text).

8. Release Plan

    Phase 1 (MVP): Launch the core site with Home, Contact, Sales, and Rentals pages, and the basic admin lead viewer.

    Phase 2 (Post-MVP): Implement the full CMS, dynamic social media integration, and initial AI-powered content generation tools.

    Phase 3 (Long-Term): Introduce advanced features like a full e-commerce system, a client portal, and predictive analytics.

9. Glossary

    SEO: Search Engine Optimization.

    LLMO: Large Language Model Optimization.

    BaaS: Backend-as-a-Service.

    Jamstack: A modern web development architecture based on client-side JavaScript, reusable APIs, and prebuilt Markup.

    MCP: Model Context Protocol - a standardized protocol that enables AI agents to securely interact with external tools and services.

    Agentic Core: The central, server-side function that orchestrates automated tasks using a network of MCP servers.