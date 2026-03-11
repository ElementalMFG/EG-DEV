# Route Group Architecture

**Date**: 2025-10-06
**Status**: ✅ Implemented (PHASE1.1)

---

## Overview

The EG Sound & Lighting platform uses Next.js 15 route groups to achieve proper layout separation for different user types and page contexts.

## Route Group Structure

```
app/
├── layout.tsx                      # Minimal root layout (providers only)
├── (public)/                       # Public-facing pages
│   ├── layout.tsx                 # EGNavigation + Footer
│   └── [pages]                    # Home, Equipment, Services, etc.
├── (customer)/                     # Customer portal
│   ├── layout.tsx                 # Top nav + user menu dropdown
│   └── [pages]                    # Dashboard, Orders, Rentals, etc.
├── (admin)/                        # Admin console
│   ├── layout.tsx                 # Sidebar ONLY (no top nav)
│   └── [pages]                    # AI Orchestrator, Business, Marketing, etc.
└── (auth)/                         # Authentication pages
    ├── layout.tsx                 # Centered card layout (minimal)
    └── [pages]                    # Login, Register, Reset Password
```

## Route Group Purposes

### (public) - Public Pages
**URL Pattern**: `/`, `/about`, `/equipment-services`, etc.
**Authentication**: None required
**Layout Components**:
- EGNavigation (top navigation bar)
- Footer (site footer)

**Pages**:
- Homepage
- Equipment-Services (unified catalog + services)
- Events
- Structures
- Brands
- Projects
- About
- Contact

### (customer) - Customer Portal
**URL Pattern**: `/customer/*`
**Authentication**: Required (customer role)
**Layout Components**:
- CustomerNavigation (top nav with user menu dropdown)
- No sidebar
- No footer

**Pages**:
- Dashboard
- Orders
- Rentals
- Quotes
- Profile
- Payment Methods
- Settings
- Support

### (admin) - Admin Console
**URL Pattern**: `/admin/*`
**Authentication**: Required (admin role)
**Layout Components**:
- AdminSidebar (left sidebar navigation)
- **NO top navigation** (critical requirement)
- No footer

**Pages**:
- AI Orchestrator (main dashboard)
- Business Operations
- Marketing Engine
- Analytics & Insights
- Control Center

### (auth) - Authentication
**URL Pattern**: `/auth/*`
**Authentication**: None (but redirects if already authenticated)
**Layout Components**:
- Centered card container
- **NO navigation** (minimal distraction)
- **NO footer**

**Pages**:
- Login
- Register
- Reset Password
- Verify Email

## Critical Architecture Rules

1. **Admin pages NEVER show top navigation** (EGNavigation)
   - Admin uses sidebar ONLY
   - This prevents navigation overlap bug

2. **Public pages NEVER show admin sidebar**
   - Public uses top nav + footer only
   - Clean separation of concerns

3. **Customer pages use top nav with user menu**
   - Similar to public but with user-specific dropdown
   - No sidebar (that's admin only)

4. **Auth pages are completely minimal**
   - No distractions during authentication flow
   - Centered card design

## How Route Groups Work

Route groups in Next.js 15:
- Use parentheses: `(name)`
- Do NOT appear in URL paths
- Allow different layouts without affecting URLs
- Perfect for our multi-user-type platform

**Example**:
- File: `app/(public)/about/page.tsx`
- URL: `/about` (NOT `/(public)/about`)

## Root Layout (Minimal)

The root layout (`app/layout.tsx`) is intentionally minimal:
- Contains ONLY providers (no navigation)
- Renders `{children}` without wrappers
- Each route group adds its own layout

**What's in Root Layout**:
- ✅ HTML/body wrapper
- ✅ Font configuration (Inter)
- ✅ Dark theme class
- ✅ Global CSS import
- ✅ Metadata
- ❌ NO navigation components
- ❌ NO sidebars
- ❌ NO footers

## Middleware Integration

Middleware (`middleware.ts`) protects routes:
- Public routes → Accessible to all
- Auth routes → Redirect if already authenticated
- Customer routes → Require customer authentication
- Admin routes → Require admin authentication AND role

See `middleware.ts` for implementation details.

## Testing Routes

**Test pages created** (PHASE1.1):
- `/test` → Public route group test
- `/customer/test` → Customer route group test
- `/admin/test` → Admin route group test
- `/auth/test` → Auth route group test

These test pages verify route groups are working correctly.

## Migration Notes

**Old Structure** (deprecated):
```
app/
├── admin/           # Old admin pages (to be moved)
├── auth/            # Old auth pages (to be moved)
└── page.tsx         # Old homepage (mixed content - to be fixed)
```

**New Structure** (correct):
```
app/
├── (public)/        # Public pages
├── (customer)/      # Customer portal
├── (admin)/         # Admin console
└── (auth)/          # Auth pages
```

Pages from old structure are being migrated in PHASE1.7-1.9.

## Benefits of This Architecture

1. **No Navigation Overlap**: Each route group has its own layout
2. **Clean Separation**: Public/customer/admin have distinct UX
3. **Type Safety**: Layout components scoped to route groups
4. **Flexibility**: Can add new route groups easily
5. **SEO Friendly**: Public pages can have different SEO config
6. **Performance**: Layouts loaded only when needed

---

**Implemented in**: PHASE1.1
**Next Steps**: PHASE1.2-1.5 (Create layouts for each route group)
