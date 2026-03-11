# Story PHASE1.3: Build Admin Layout

## Status
Draft

## Story
**As a** Platform Developer,
**I want** to create the admin route group layout with sidebar navigation ONLY (no top nav),
**so that** admin pages have a clean, focused interface without navigation overlap

## Context
This is a CRITICAL story that fixes the core architectural flaw identified in the codebase. Admin pages must NEVER show the public EGNavigation (top nav). Instead, admin uses a sidebar-only layout for a clean, professional admin console experience.

**Current State**:
- Route group `app/(admin)/` exists but has no layout
- Admin sidebar component exists at `components/blocks/enhanced-dashboard.tsx`
- Currently homepage shows BOTH top nav + sidebar (WRONG - causes overlap)
- No separation between public and admin layouts

**Target State**:
- `app/(admin)/layout.tsx` created with sidebar ONLY
- NO EGNavigation in admin layout
- Sidebar with 5 pages: AI Orchestrator, Business, Marketing, Insights, Control
- Full-height sidebar with proper spacing for content area
- Dark theme with admin-specific styling

**Critical Requirements**:
- ❌ NEVER include EGNavigation in admin layout
- ✅ Sidebar navigation ONLY
- ✅ No top navigation bar
- ✅ No content overlap or cutoff

## Acceptance Criteria
1. `app/(admin)/layout.tsx` created with proper TypeScript types
2. Admin sidebar component integrated (NOT EGNavigation)
3. Layout does NOT import or render EGNavigation
4. Sidebar includes 5 navigation items:
   - AI Orchestrator (`/admin`)
   - Business Ops (`/admin/business`)
   - Marketing Engine (`/admin/marketing`)
   - Analytics & Insights (`/admin/insights`)
   - Control Center (`/admin/control`)
5. Sidebar is fixed/sticky with proper height (full viewport)
6. Content area has proper left margin/padding to avoid sidebar overlap
7. Responsive design (sidebar collapses to hamburger on mobile)
8. Test page at `/admin/test` renders with sidebar ONLY (no top nav)
9. No TypeScript errors, no build errors

## Tasks / Subtasks

- [ ] **Create Admin Sidebar Component** (AC: 2, 4)
  - [ ] Create `components/blocks/admin-sidebar.tsx`
  - [ ] Import necessary dependencies (Link, icons from lucide-react)
  - [ ] Define 5 navigation items with icons:
    - [ ] AI Orchestrator (home icon) - `/admin`
    - [ ] Business Ops (briefcase icon) - `/admin/business`
    - [ ] Marketing Engine (megaphone icon) - `/admin/marketing`
    - [ ] Analytics & Insights (bar-chart icon) - `/admin/insights`
    - [ ] Control Center (settings icon) - `/admin/control`
  - [ ] Build sidebar structure with logo at top, nav items, user info at bottom
  - [ ] Add active state highlighting (check current pathname)
  - [ ] Apply dark theme styling (bg-gray-900, border-gray-800)
  - [ ] Make sidebar fixed with full height (h-screen)

- [ ] **Add Mobile Responsiveness** (AC: 7)
  - [ ] Create state for mobile menu open/closed
  - [ ] Add hamburger menu button (visible on mobile only)
  - [ ] Sidebar slides in/out on mobile
  - [ ] Overlay/backdrop when mobile menu is open
  - [ ] Close mobile menu when nav item clicked

- [ ] **Create Admin Layout File** (AC: 1, 3)
  - [ ] Create `app/(admin)/layout.tsx`
  - [ ] Add proper TypeScript types for children prop
  - [ ] Import AdminSidebar from `components/blocks/admin-sidebar.tsx`
  - [ ] DO NOT import EGNavigation (critical requirement)

- [ ] **Implement Layout Structure** (AC: 5, 6)
  - [ ] Render AdminSidebar as fixed left sidebar
  - [ ] Render children in main content area
  - [ ] Add proper margins to content area (ml-64 on desktop to avoid sidebar overlap)
  - [ ] Add proper padding to content area (p-6 or p-8)
  - [ ] Use flexbox or grid for layout positioning
  - [ ] Ensure content area takes remaining viewport width

- [ ] **Test Layout Rendering** (AC: 8)
  - [ ] Run `npm run dev`
  - [ ] Navigate to http://localhost:3000/admin/test
  - [ ] Verify AdminSidebar renders on left
  - [ ] Verify NO top navigation (EGNavigation should not appear)
  - [ ] Verify test page content renders in main area without overlap
  - [ ] Test sidebar navigation (click each item)
  - [ ] Test mobile responsiveness (resize browser to mobile width)
  - [ ] Test hamburger menu on mobile

- [ ] **Verify No Errors** (AC: 9)
  - [ ] Run TypeScript check: `npx tsc --noEmit`
  - [ ] Run build: `npm run build`
  - [ ] Fix any TypeScript or build errors
  - [ ] Verify no console errors in browser
  - [ ] Verify no layout shift or content cutoff

## Dev Notes

### Architecture Context
From `FINAL-MASTER-VALIDATION.md` and `AUTONOMOUS-ADMIN-UNIFIED.md`:

**Admin Layout Critical Requirements**:
- **Navigation**: Sidebar ONLY (no top nav)
- **Structure**: Fixed left sidebar (240px width) + main content area
- **Pages**: 5 admin pages (AI Orchestrator, Business, Marketing, Insights, Control)
- **Styling**: Dark theme (gray-900 sidebar, black content area)
- **Mobile**: Collapsible sidebar with hamburger menu

**Layout Hierarchy**:
```
Root Layout (minimal, providers only)
└── Admin Layout (sidebar ONLY, no top nav)
    └── Admin Pages (/admin, /admin/business, /admin/marketing, etc.)
```

**Why This Matters**:
The current codebase has a CRITICAL bug where admin and public content are mixed, causing:
- Top navigation + sidebar displaying simultaneously
- Content overlap and cutoff (60% of page inaccessible)
- Confusion between public and admin interfaces
- Poor user experience

This story FIXES that by ensuring admin layout NEVER includes EGNavigation.

### File Structure
```
app/
├── layout.tsx                      # Root layout (minimal)
└── (admin)/
    ├── layout.tsx                  # ADMIN LAYOUT (this story)
    └── test/page.tsx               # Test page (from PHASE1.1)

components/blocks/
└── admin-sidebar.tsx               # CREATE (this story)
```

### Admin Sidebar Component Design
Create new component at `components/blocks/admin-sidebar.tsx`:

```typescript
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home,
  Briefcase,
  Megaphone,
  BarChart,
  Settings,
  Menu,
  X
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'AI Orchestrator', href: '/admin', icon: Home },
  { name: 'Business Ops', href: '/admin/business', icon: Briefcase },
  { name: 'Marketing Engine', href: '/admin/marketing', icon: Megaphone },
  { name: 'Analytics & Insights', href: '/admin/insights', icon: BarChart },
  { name: 'Control Center', href: '/admin/control', icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Mobile hamburger button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-gray-900 p-2 rounded-md"
      >
        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-screen w-64 bg-gray-900 border-r border-gray-800",
          "transition-transform duration-300",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-xl font-bold text-white">EG Admin</h1>
          <p className="text-xs text-gray-400 mt-1">Sound & Lighting</p>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                  isActive
                    ? "bg-neon-green/10 text-neon-green"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </nav>

        {/* User info at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
              <span className="text-sm font-medium text-white">AD</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">Admin User</p>
              <p className="text-xs text-gray-400">admin@egsound.com</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
```

### Admin Layout Implementation
Create at `app/(admin)/layout.tsx`:

```typescript
import { AdminSidebar } from '@/components/blocks/admin-sidebar'

// CRITICAL: DO NOT import EGNavigation here!
// Admin layout should ONLY have sidebar navigation

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-black">
      <AdminSidebar />

      {/* Main content area */}
      <main className="flex-1 lg:ml-64 overflow-y-auto">
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
```

### Styling Requirements
- **Sidebar Background**: Gray-900 (`bg-gray-900`)
- **Content Background**: Black (`bg-black`)
- **Text**: White primary (`text-white`), gray-400 secondary (`text-gray-400`)
- **Active State**: Neon green background (`bg-neon-green/10`) with neon green text (`text-neon-green`)
- **Borders**: Dark gray-800 (`border-gray-800`)
- **Sidebar Width**: 16rem / 64 (256px) on desktop
- **Content Margin**: ml-64 on desktop to offset sidebar width
- **Transitions**: Smooth transitions for hover and mobile menu

### Responsive Behavior
- **Desktop (lg+)**: Sidebar always visible, fixed position
- **Mobile (<lg)**: Sidebar hidden by default, hamburger button visible
- **Mobile Menu Open**: Sidebar slides in from left, backdrop overlay, body scroll locked
- **Mobile Nav Click**: Sidebar closes automatically

### Critical Requirements (Must Verify)
1. ❌ **NO EGNavigation import** in admin layout
2. ❌ **NO top navigation bar** in admin pages
3. ✅ **Sidebar ONLY** for admin navigation
4. ✅ **No content overlap** - proper margins applied
5. ✅ **Full height sidebar** - fixed position, h-screen

### Related Files
- `components/ui/eg-navigation.tsx` - DO NOT USE (this is for public layout only)
- `components/blocks/admin-sidebar.tsx` - CREATE (this story)
- `app/(admin)/layout.tsx` - CREATE (this story)
- `app/(admin)/test/page.tsx` - EXISTS (from PHASE1.1, test with)

### Testing

**Test Framework**: Manual verification only (no automated tests for layouts)

**Test Requirements**:
1. Visual verification: Sidebar + content render correctly, NO top nav
2. Navigation verification: All 5 sidebar links work
3. Active state verification: Current page highlighted in sidebar
4. Responsive verification: Mobile hamburger menu works
5. Console verification: No errors or warnings
6. Build verification: `npm run build` succeeds

**Manual Test Checklist**:
- [ ] AdminSidebar renders on left side
- [ ] NO top navigation bar (EGNavigation does not appear)
- [ ] Page content renders in main area without overlap
- [ ] All 5 navigation items present and clickable
- [ ] Active page highlighted in sidebar
- [ ] Sidebar is full height (no gaps)
- [ ] Content area has proper padding/margin
- [ ] Mobile: Hamburger menu visible
- [ ] Mobile: Sidebar slides in/out correctly
- [ ] Mobile: Backdrop overlay appears when menu open
- [ ] No console errors
- [ ] TypeScript compiles
- [ ] Build succeeds

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2025-10-06 | 1.0 | Initial story creation for admin layout | SM Agent |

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
