# Story PHASE1.1: Create Route Group Structure

## Status
Draft

## Story
**As a** Platform Developer,
**I want** to create Next.js 15 route groups for proper layout separation,
**so that** public, customer, admin, and auth pages can have distinct layouts without navigation overlap

## Context
The current codebase has a critical architectural flaw: public and admin content are mixed on the homepage, and navigation components (top nav + sidebar) display simultaneously causing overlap and content cutoff. This BLOCKING issue prevents all other development until resolved.

**Current State**:
- Homepage (`app/page.tsx`) mixes public hero with admin dashboard components
- No route groups exist
- `app/layout.tsx` is not minimal (contains navigation)
- EGNavigation and admin sidebar display together
- 60% of required pages missing

**Target State**:
- Route groups: `(public)`, `(customer)`, `(admin)`, `(auth)` directories created
- Root layout is minimal (providers only, no navigation)
- Each route group will have its own layout
- Foundation for proper role-based layouts

## Acceptance Criteria
1. Directory structure created with all 4 route groups: `app/(public)/`, `app/(customer)/`, `app/(admin)/`, `app/(auth)/`
2. Root `app/layout.tsx` refactored to minimal (providers only: AuthProvider, ThemeProvider, TanStack Query, fonts)
3. Root layout contains NO navigation components (EGNavigation or sidebar)
4. Next.js correctly recognizes route groups (test with `npm run dev`, check console for warnings)
5. Temporary test page renders in each route group with correct URL pattern (e.g., `/test` for public, `/customer/test` for customer)
6. No TypeScript errors, no build errors
7. Documentation updated explaining route group structure

## Tasks / Subtasks

- [ ] **Create Route Group Directories** (AC: 1)
  - [ ] Create `app/(public)/` directory
  - [ ] Create `app/(customer)/` directory
  - [ ] Create `app/(admin)/` directory
  - [ ] Create `app/(auth)/` directory
  - [ ] Verify directories exist with correct naming (parentheses required)

- [ ] **Refactor Root Layout to Minimal** (AC: 2, 3)
  - [ ] Read current `app/layout.tsx`
  - [ ] Remove EGNavigation import and usage
  - [ ] Remove any sidebar imports
  - [ ] Keep only: html/body wrapper, font configuration, providers (Auth, Theme, TanStack Query)
  - [ ] Ensure dark theme className on html element
  - [ ] Verify children are rendered without any navigation wrapper

- [ ] **Create Temporary Test Pages** (AC: 5)
  - [ ] Create `app/(public)/test/page.tsx` with content: "Public Route Group Test"
  - [ ] Create `app/(customer)/test/page.tsx` with content: "Customer Route Group Test"
  - [ ] Create `app/(admin)/test/page.tsx` with content: "Admin Route Group Test"
  - [ ] Create `app/(auth)/test/page.tsx` with content: "Auth Route Group Test"

- [ ] **Verify Next.js Route Group Recognition** (AC: 4)
  - [ ] Run `npm run dev`
  - [ ] Check terminal output for route compilation messages
  - [ ] Verify no errors related to route groups
  - [ ] Check for any warnings about duplicate routes

- [ ] **Test Route Accessibility** (AC: 5)
  - [ ] Navigate to http://localhost:3000/test (should show public test)
  - [ ] Navigate to http://localhost:3000/customer/test (should show customer test)
  - [ ] Navigate to http://localhost:3000/admin/test (should show admin test)
  - [ ] Navigate to http://localhost:3000/auth/test (should show auth test)
  - [ ] Verify each page displays correct test content

- [ ] **Verify No Errors** (AC: 6)
  - [ ] Run TypeScript check: `npx tsc --noEmit`
  - [ ] Run build: `npm run build`
  - [ ] Fix any TypeScript or build errors
  - [ ] Verify all test pages accessible after build

- [ ] **Update Documentation** (AC: 7)
  - [ ] Document route group structure in architecture docs
  - [ ] Explain purpose of each route group
  - [ ] Document that root layout is minimal
  - [ ] Add note that each route group will have its own layout

## Dev Notes

### Architecture Context
From `FINAL-MASTER-VALIDATION.md` and `AUTONOMOUS-ADMIN-UNIFIED.md`:

**Route Group Purpose**:
- `(public)`: Public-facing pages, accessible without authentication, uses EGNavigation (top nav) + Footer
- `(customer)`: Customer portal, requires customer authentication, uses top nav with user menu dropdown
- `(admin)`: Admin console, requires admin authentication, uses sidebar ONLY (no top nav)
- `(auth)`: Authentication pages (login, register, reset password), uses minimal centered layout

**Critical Requirements**:
- Admin pages must NEVER show top navigation (EGNavigation)
- Public pages must NEVER show admin sidebar
- Customer pages have top nav with user dropdown
- No layout overlap or content cutoff

### File Structure
```
app/
├── layout.tsx                      # MINIMAL: providers only, no navigation
├── (public)/                       # Public route group (will add layout next story)
│   └── test/page.tsx              # Temporary test page
├── (customer)/                     # Customer portal route group
│   └── test/page.tsx              # Temporary test page
├── (admin)/                        # Admin console route group
│   └── test/page.tsx              # Temporary test page
└── (auth)/                         # Authentication route group
    └── test/page.tsx              # Temporary test page
```

### Next.js 15 Route Groups
- Route groups use parentheses: `(name)`
- They do NOT appear in URL paths
- They allow different layouts without affecting URL structure
- Perfect for our use case: same domain, different layouts per user type

### Provider Requirements
Root layout must include:
```typescript
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'EG Sound and Lighting - Premium Audio/Visual Solutions',
  description: 'Professional audio/visual equipment rental...',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-black text-white`}>
        {/* TODO: Add AuthProvider, ThemeProvider, TanStack Query providers */}
        {children}
      </body>
    </html>
  )
}
```

### Related Files
- `app/layout.tsx` - MODIFY to minimal
- `components/ui/eg-navigation.tsx` - DO NOT MODIFY (will be used in public layout)
- `components/blocks/enhanced-dashboard.tsx` - DO NOT MODIFY (will be used in admin layout)

### Testing

**Test Framework**: Next.js built-in (no additional testing for this story, manual verification only)

**Test Requirements**:
1. Visual verification: Load each test page in browser
2. Console verification: No errors or warnings in terminal
3. Build verification: `npm run build` succeeds
4. TypeScript verification: `npx tsc --noEmit` passes

**Test Locations**: No automated tests for this story (foundational architecture)

**Manual Test Checklist**:
- [ ] All 4 route group directories exist
- [ ] Root layout is minimal (no navigation)
- [ ] Test pages render at correct URLs
- [ ] No console errors
- [ ] TypeScript compiles
- [ ] Build succeeds

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2025-10-04 | 1.0 | Initial story creation from Phase 1 requirements | SM Agent |

## Dev Agent Record

### Agent Model Used
_To be filled by dev agent_

### Debug Log References
_To be filled by dev agent_

### Completion Notes List
_To be filled by dev agent_

### File List
_To be filled by dev agent_

## QA Results
_To be filled by QA agent_
