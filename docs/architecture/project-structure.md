# Project Structure

The project will follow a logical monorepo structure to organize code and maintain a clean separation of concerns.

```
/apps/web/
├── /app/                      # Next.js App Router
│   ├── /api/                  # API routes for backend services
│   ├── /(admin)/              # Route group for protected admin pages
│   │   ├── /dashboard/        # Main admin dashboard with analytics
│   │   └── /content/          # CMS pages for managing content and automations
│   ├── /(site)/               # Route group for public site pages
│   │   ├── /products/         # Combined Products & Equipment page (Sales/Rentals)
│   │   ├── /events/           # Events & Production services
│   │   ├── /structures/       # Structures & Installations
│   │   ├── /brands/           # Brands & Partners
│   │   ├── /contact/
│   │   ├── /portfolio/        # About Us / Projects & Portfolio with social media assets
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
```