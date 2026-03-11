# Source Tree Structure

## Project Architecture

The EG Sound and Lighting application follows a modern monorepo structure with Next.js App Router:

```
/
├── .bmad-core/                    # BMAD framework files
├── .ai/                          # AI debug logs and tools
├── apps/
│   └── web/                      # Main Next.js application
│       ├── app/                  # App Router directory
│       │   ├── (admin)/          # Admin routes group
│       │   │   ├── dashboard/
│       │   │   └── settings/
│       │   ├── (site)/           # Public site routes
│       │   │   ├── equipment/
│       │   │   ├── services/
│       │   │   ├── portfolio/
│       │   │   └── contact/
│       │   ├── api/              # API routes
│       │   │   ├── auth/
│       │   │   ├── equipment/
│       │   │   ├── orders/
│       │   │   ├── leads/
│       │   │   └── ai/
│       │   ├── globals.css
│       │   └── layout.tsx
│       ├── components/           # React components
│       │   ├── ui/              # shadcn/ui components
│       │   ├── forms/           # Form components
│       │   ├── layouts/         # Layout components
│       │   └── shared/          # Shared components
│       ├── lib/                 # Utilities and configurations
│       │   ├── ai/              # Genkit AI configuration
│       │   ├── auth/            # Authentication helpers
│       │   ├── db/              # Database utilities
│       │   ├── email/           # Email templates and utils
│       │   ├── payments/        # Stripe integration
│       │   └── utils.ts         # General utilities
│       ├── hooks/               # Custom React hooks
│       ├── stores/              # Zustand stores
│       ├── types/               # TypeScript type 
│       └── public/              # Static assets
├── docs/                        # Project dodefinitionscumentation
│   ├── architecture/            # Architecture documentation
│   ├── stories/                 # User stories
│   └── prd/                     # Product requirements
├── supabase/                    # Supabase configuration
│   ├── migrations/              # Database migrations
│   └── seed/                    # Database seed data
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## Key Directories Explained

### `/app` - Next.js App Router
- **Route Groups**: `(admin)` and `(site)` organize routes without affecting URLs
- **API Routes**: All backend functionality in `/api`
- **Page Components**: Each directory contains `page.tsx` and `layout.tsx`

### `/components` - React Components
- **ui/**: shadcn/ui components (Button, Card, Dialog, etc.)
- **forms/**: Form components with validation
- **layouts/**: Reusable layout components
- **shared/**: Components used across multiple pages

### `/lib` - Core Business Logic
- **ai/**: Genkit configuration and AI tools
- **db/**: Database queries and utilities
- **auth/**: Authentication and authorization
- **payments/**: Stripe integration
- **email/**: Email templates and sending logic

### `/hooks` - Custom Hooks
- Data fetching hooks (useEquipment, useOrders)
- Auth hooks (useUser, usePermissions)
- Form hooks (useFormValidation)

### `/stores` - State Management
- Zustand stores for client-side state
- Auth store, cart store, UI store

### `/types` - Type Definitions
- Database types (generated from Supabase)
- API response types
- Component prop types

## File Naming Conventions

- **React Components**: PascalCase (`UserProfile.tsx`)
- **Pages**: lowercase with hyphens (`user-profile/page.tsx`)
- **Utilities**: camelCase (`formatCurrency.ts`)
- **Constants**: UPPER_SNAKE_CASE (`API_ENDPOINTS.ts`)
- **Types**: PascalCase with suffix (`UserProfileProps`)

## Import Organization

```typescript
// 1. External libraries
import React from 'react'
import { NextPage } from 'next'

// 2. Internal utilities and types
import { cn } from '@/lib/utils'
import type { User } from '@/types/database'

// 3. Components
import { Button } from '@/components/ui/button'
import { UserCard } from '@/components/shared/user-card'
```