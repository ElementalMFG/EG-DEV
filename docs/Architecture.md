EG Sound and Lighting Frontend Architecture

1. Introduction

This document provides the definitive technical architecture for the EG Sound and Lighting frontend application. It is based on the approved Project Brief, PRD, and UI/UX Specification. All frontend development must adhere to the standards and patterns defined herein, with a central focus on creating a high-performance, visually captivating web application that functions as a fully automated business tool.

The architecture is designed to support a seamless, agent-driven workflow, where complex tasks can be initiated via simple UI prompts, and a network of Model Context Protocol (MCP) servers handles the execution. This greenfield project will be built from scratch to allow for this custom, high-quality implementation.

Change Log

Date	Version	Description	Author
2025-09-22	2.0	Final, complete architecture document. Expanded on Agentic Core, MCP integration, data flow, and admin UI functionality.	Gemini, Architect

2. Frontend Tech Stack

This is the definitive technology stack. All development must use these specific technologies and versions.
Category	Technology	Version	Purpose & Rationale
Language	TypeScript	~5.x	Ensures type safety and robust, scalable code.
Framework	Next.js	~14.x	Provides a high-performance React framework with server rendering and SEO benefits.
UI Primitives	shadcn/ui	Latest	Delivers accessible, unstyled components for maximum customization, serving as the foundational building blocks.
CSS Framework	Tailwind CSS	~3.x	Required by shadcn/ui; provides a utility-first approach for rapid and highly customized styling.
State (Server)	TanStack Query	~5.x	Industry standard for fetching, caching, and managing data from Supabase.
State (Client)	Zustand	~4.x	A minimal, fast state management library for local UI state.
Form Handling	React Hook Form	~7.x	High-performance, flexible form management for both user-facing and admin forms.
Form Validation	Zod	~3.x	Provides end-to-end type-safe schema validation.
Icons	Lucide React	Latest	The default icon library for shadcn/ui, ensuring consistency.
Animations	Framer Motion & GSAP	Latest	Libraries for creating high-quality, performant, and engaging animations and transitions.
3D Graphics	Three.js (WebGL)	Latest	The primary library for creating the high-quality, interactive 3D and animated visuals on the site.

3. Agentic Architecture & MCP Integration

This project is built around a powerful Agentic Core that serves as the brain of the application. It orchestrates all automated and semi-automated tasks by communicating with a collection of specialized MCP servers.

    Agentic Core: A central, server-side function that interprets high-level natural language prompts from the admin UI. It analyzes the user's intent and breaks down the request into a series of logical steps, routing each step to the appropriate MCP server.

    Decoupling & Functionality: MCP servers separate the AI's logic from the specific APIs of third-party services. By chaining together "tools" from different MCP servers, the AI can execute complex, multi-step tasks automatically.

    Key MCP Servers:

        Supabase MCP Server: The primary tool for database interaction. The Agentic Core will use this MCP to perform CRUD operations (e.g., creating a new equipment entry from a + badge prompt). AI development tools will also use it to generate schemas and tables from prompts.

        Social Media Management MCP Server: Connects to social media APIs (e.g., Instagram, Facebook) to automatically pull new content (images, videos, comments) and to schedule/post new content based on agent instructions.

        Content Generation & SEO MCP Server: Used to generate engaging, SEO-optimized product descriptions, blog posts, and website copy based on admin prompts, and to provide optimization insights.

        shadcn/ui MCP Server: Used during the development workflow, this allows the AI assistant to access component code and documentation directly, generate new components, and enforce coding standards.

4. Project Structure

The project will follow a logical monorepo structure to organize code and maintain a clean separation of concerns.
Plaintext

/apps/web/
├── /app/                      # Next.js App Router
│   ├── /api/                  # API routes for backend services
│   ├── /(admin)/              # Route group for protected admin pages
│   │   ├── /dashboard/        # Main admin dashboard with analytics
│   │   └── /content/          # CMS pages for managing content and automations
│   ├── /(site)/               # Route group for public site pages
│   │   ├── /sales/
│   │   ├── /rentals/
│   │   ├── /contact/
│   │   ├── /portfolio/        # Portfolio section with social media assets
│   │   └── page.tsx           # Homepage
│   ├── globals.css            # Global styles and CSS variables
│   └── layout.tsx             # Root layout for the application
├── /components/               # Reusable React components
│   ├── /ui/                   # shadcn/ui components
│   ├── /agentic/              # Components with agent-driven logic (+, Edit, Insights badges)
│   └── /shared/               # Common components (e.g., SiteHeader)
├── /lib/                      # Helper functions, utilities, configs
│   ├── /api/                  # API clients and services (e.g., social media sync)
│   ├── supabase.ts            # Supabase client configuration
│   └── utils.ts               # General utility functions
├── /hooks/                    # Custom React hooks (e.g., use-auth.ts, use-agentic-task.ts)
├── /stores/                   # Zustand state management stores
└── /public/                   # Static assets (images, fonts, 3D models)

5. Component Standards

All components will be built with reusability and maintainability in mind.

    Naming: PascalCase for component files and functions (e.g., AgenticPlusBadge.tsx). use prefix for custom hooks (e.g., useSocialMediaSync.ts).

    Theming: shadcn/ui provides the core, which will be styled with custom CSS variables and Tailwind classes to create a dark, EDM-like aesthetic with vibrant accents.

    Animations: Micro-interactions will be integrated using Framer Motion. Complex 3D elements will be handled by a dedicated component that uses WebGL or three.js.

    Agentic Components: Components like the + and Edit badges will have a consistent interface, taking a user prompt as input and displaying real-time feedback on the agent's progress.

6. Data & Asset Management Flow

This system ensures a single source of truth for all media.

    Local Assets: Client-provided assets are uploaded to Supabase Storage.

    Social Media Synchronization: A scheduled job uses the Social Media Management MCP server to fetch new content from social platforms.

    Ingestion & Processing: Fetched media is automatically optimized and stored in Supabase Storage.

    Database Integration: Metadata for each asset (URL, caption, source) is stored in the social_media_assets table.

    Dynamic UI Display: The frontend queries the social_media_assets table to dynamically render galleries and carousels, ensuring the site is always up-to-date.

7. Security & Performance

    Security:

        Authentication: Supabase Auth will handle all user authentication for the admin console, with robust role-based access control (RBAC).

        Data Protection: All data transmission will be encrypted, and API keys will be stored securely as environment variables.

    Performance:

        Server Components: We will leverage Next.js Server Components for static, SEO-critical content to ensure fast load times.

        Image Optimization: All images and media will be served in modern formats (e.g., WebP) and optimized for web performance.

8. Testing Requirements

Tests will be co-located with the code they are testing. Vitest and React Testing Library will be used for unit and component testing. End-to-end tests will be performed using Playwright to ensure that complex agentic workflows, from an admin prompt to a social media post, function correctly and as expected.