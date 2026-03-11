# Story PHASE1.4: Build Customer Portal Layout

## Status
Draft

## Story
**As a** Platform Developer,
**I want** to create the customer portal route group layout with top navigation and user menu,
**so that** authenticated customers have a personalized portal experience with account management

## Context
Customer portal needs a different layout than both public pages and admin console. Customers get top navigation (like public) but with a personalized user menu dropdown instead of CTA buttons. No sidebar. No footer.

**Current State**:
- Route group `app/(customer)/` exists but has no layout
- Customer portal is for authenticated users (customers, not admins)
- No customer-specific navigation exists

**Target State**:
- `app/(customer)/layout.tsx` created with top navigation + user menu
- Navigation bar similar to public (logo, minimal menu) but with user dropdown
- User dropdown shows: Profile, Orders, Rentals, Quotes, Settings, Logout
- Clean, minimal interface focused on customer self-service
- No footer (unlike public pages)

## Acceptance Criteria
1. `app/(customer)/layout.tsx` created with proper TypeScript types
2. Customer navigation component created at `components/ui/customer-navigation.tsx` with:
   - EG Sound & Lighting logo/brand
   - Minimal menu items (Dashboard, My Orders, My Rentals, Quotes)
   - User menu dropdown (Profile, Settings, Logout)
3. Layout does NOT include sidebar (that's admin only)
4. Layout does NOT include footer (that's public only)
5. User dropdown shows user name and email from auth context
6. Responsive design (hamburger menu on mobile)
7. Test page at `/customer/test` renders with customer navigation
8. No TypeScript errors, no build errors

## Tasks / Subtasks

- [ ] **Create Customer Navigation Component** (AC: 2)
  - [ ] Create `components/ui/customer-navigation.tsx`
  - [ ] Import necessary dependencies (Link, User icon, ChevronDown, etc.)
  - [ ] Build navigation structure:
    - [ ] Logo/brand on left
    - [ ] Navigation menu items (Dashboard, My Orders, My Rentals, Quotes)
    - [ ] User menu dropdown on right
  - [ ] Create user dropdown menu with items:
    - [ ] Profile (link to `/customer/profile`)
    - [ ] Settings (link to `/customer/settings`)
    - [ ] Divider
    - [ ] Logout button (triggers sign out)
  - [ ] Add dropdown state management (open/close)
  - [ ] Apply dark theme styling (bg-black, border-gray-800)
  - [ ] Add hover effects and transitions

- [ ] **Add Authentication Context Integration** (AC: 5)
  - [ ] Import Supabase auth context/hook
  - [ ] Fetch current user data (name, email)
  - [ ] Display user name in dropdown button
  - [ ] Display user email in dropdown header
  - [ ] Handle loading state while fetching user data
  - [ ] Handle logout action (call Supabase signOut, redirect to login)

- [ ] **Add Mobile Responsiveness** (AC: 6)
  - [ ] Create state for mobile menu open/closed
  - [ ] Add hamburger menu button (visible on mobile only)
  - [ ] Navigation menu slides in/out on mobile
  - [ ] User dropdown still accessible on mobile
  - [ ] Close mobile menu when nav item clicked

- [ ] **Create Customer Layout File** (AC: 1, 3, 4)
  - [ ] Create `app/(customer)/layout.tsx`
  - [ ] Add proper TypeScript types for children prop
  - [ ] Import CustomerNavigation from `components/ui/customer-navigation.tsx`
  - [ ] DO NOT include sidebar (admin only)
  - [ ] DO NOT include footer (public only)

- [ ] **Implement Layout Structure** (AC: 1)
  - [ ] Render CustomerNavigation at top
  - [ ] Render children in main content area with proper padding
  - [ ] Add semantic HTML (header, main tags)
  - [ ] Ensure proper spacing and min-height for content

- [ ] **Test Layout Rendering** (AC: 7)
  - [ ] Run `npm run dev`
  - [ ] Navigate to http://localhost:3000/customer/test
  - [ ] Verify CustomerNavigation renders at top
  - [ ] Verify user menu dropdown works (click to open/close)
  - [ ] Verify all navigation links are present
  - [ ] Verify NO sidebar (admin only)
  - [ ] Verify NO footer (public only)
  - [ ] Test responsive behavior (resize browser)
  - [ ] Test mobile hamburger menu

- [ ] **Verify No Errors** (AC: 8)
  - [ ] Run TypeScript check: `npx tsc --noEmit`
  - [ ] Run build: `npm run build`
  - [ ] Fix any TypeScript or build errors
  - [ ] Verify no console errors in browser

## Dev Notes

### Architecture Context
From `FINAL-MASTER-VALIDATION.md` and `AUTONOMOUS-ADMIN-UNIFIED.md`:

**Customer Portal Layout Requirements**:
- **Navigation**: Top navigation bar (similar to public but with user menu)
- **No Sidebar**: Sidebar is for admin console only
- **No Footer**: Footer is for public pages only
- **User Menu**: Personalized dropdown with account options
- **Authentication Required**: All customer portal pages require authentication

**Layout Hierarchy**:
```
Root Layout (minimal, providers only)
└── Customer Layout (top nav with user menu, no sidebar, no footer)
    └── Customer Pages (/customer/*, requires auth)
```

**Customer Portal Pages** (will be created in later stories):
- `/customer` - Customer dashboard
- `/customer/orders` - Order history
- `/customer/rentals` - Active/past rentals
- `/customer/quotes` - Quote requests
- `/customer/profile` - User profile
- `/customer/settings` - Account settings

### File Structure
```
app/
├── layout.tsx                      # Root layout (minimal)
└── (customer)/
    ├── layout.tsx                  # CUSTOMER LAYOUT (this story)
    └── test/page.tsx               # Test page (from PHASE1.1)

components/ui/
├── eg-navigation.tsx               # Public navigation (do not use)
├── customer-navigation.tsx         # CREATE (this story)
```

### Customer Navigation Component Design
Create new component at `components/ui/customer-navigation.tsx`:

```typescript
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  User,
  ChevronDown,
  Settings,
  LogOut,
  Menu,
  X,
  Package,
  FileText,
  Calendar
} from 'lucide-react'
import { cn } from '@/lib/utils'
// TODO: Import Supabase auth hook when ready
// import { useAuth } from '@/lib/hooks/use-auth'

const navigationItems = [
  { name: 'Dashboard', href: '/customer', icon: User },
  { name: 'My Orders', href: '/customer/orders', icon: Package },
  { name: 'My Rentals', href: '/customer/rentals', icon: Calendar },
  { name: 'Quotes', href: '/customer/quotes', icon: FileText },
]

export function CustomerNavigation() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  // TODO: Replace with actual auth hook
  const user = {
    name: 'John Doe',
    email: 'john@example.com'
  }

  const handleLogout = async () => {
    // TODO: Implement Supabase sign out
    console.log('Logout clicked')
  }

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/customer" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-neon-green rounded-md flex items-center justify-center">
              <span className="text-black font-bold text-sm">EG</span>
            </div>
            <span className="text-white font-semibold hidden sm:inline">
              Customer Portal
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navigationItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    isActive
                      ? "text-neon-green"
                      : "text-gray-400 hover:text-white"
                  )}
                >
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* User Menu Dropdown (Desktop) */}
          <div className="hidden md:block relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-900 hover:bg-gray-800 transition"
            >
              <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
                <User className="w-4 h-4 text-gray-400" />
              </div>
              <span className="text-sm text-white">{user.name}</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>

            {/* Dropdown Menu */}
            {userMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setUserMenuOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-56 bg-gray-900 border border-gray-800 rounded-lg shadow-lg z-20">
                  <div className="p-3 border-b border-gray-800">
                    <p className="text-sm font-medium text-white">{user.name}</p>
                    <p className="text-xs text-gray-400">{user.email}</p>
                  </div>
                  <div className="p-2">
                    <Link
                      href="/customer/profile"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:bg-gray-800 hover:text-white rounded-md transition"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <User className="w-4 h-4" />
                      Profile
                    </Link>
                    <Link
                      href="/customer/settings"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:bg-gray-800 hover:text-white rounded-md transition"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </Link>
                  </div>
                  <div className="p-2 border-t border-gray-800">
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:bg-gray-800 rounded-md transition"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-800 py-4">
            <nav className="space-y-2">
              {navigationItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md transition",
                      isActive
                        ? "bg-neon-green/10 text-neon-green"
                        : "text-gray-400 hover:bg-gray-900 hover:text-white"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-gray-800">
              <div className="px-3 py-2 mb-2">
                <p className="text-sm font-medium text-white">{user.name}</p>
                <p className="text-xs text-gray-400">{user.email}</p>
              </div>
              <Link
                href="/customer/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:bg-gray-900 hover:text-white rounded-md transition"
              >
                <User className="w-4 h-4" />
                Profile
              </Link>
              <Link
                href="/customer/settings"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:bg-gray-900 hover:text-white rounded-md transition"
              >
                <Settings className="w-4 h-4" />
                Settings
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-3 py-2 text-sm text-red-400 hover:bg-gray-900 rounded-md transition mt-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
```

### Customer Layout Implementation
Create at `app/(customer)/layout.tsx`:

```typescript
import { CustomerNavigation } from '@/components/ui/customer-navigation'

// Note: Customer layout has navigation but NO sidebar and NO footer

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <CustomerNavigation />
      <main className="min-h-screen bg-black">
        <div className="container mx-auto px-4 py-8">
          {children}
        </div>
      </main>
    </>
  )
}
```

### Styling Requirements
- **Background**: Black (`bg-black`)
- **Navigation Bar**: Black with gray-800 border
- **Text**: White primary (`text-white`), gray-400 secondary (`text-gray-400`)
- **Active State**: Neon green (`text-neon-green`)
- **User Menu**: Gray-900 background (`bg-gray-900`)
- **Hover Effects**: Smooth transitions on links and buttons
- **Dropdown**: Shadow and border for visual separation

### Authentication Integration
**For This Story (MVP)**:
- Use placeholder user data (hardcoded object)
- Console log for logout action
- Comment TODO notes for Supabase integration

**For Future Stories**:
- Replace with actual Supabase auth hook (`useAuth`)
- Implement real sign out functionality
- Add middleware protection (redirect to login if not authenticated)

### Related Files
- `components/ui/eg-navigation.tsx` - DO NOT USE (public layout only)
- `components/blocks/admin-sidebar.tsx` - DO NOT USE (admin layout only)
- `components/ui/customer-navigation.tsx` - CREATE (this story)
- `app/(customer)/layout.tsx` - CREATE (this story)
- `app/(customer)/test/page.tsx` - EXISTS (from PHASE1.1, test with)

### Testing

**Test Framework**: Manual verification only (no automated tests for layouts)

**Test Requirements**:
1. Visual verification: Top nav renders, no sidebar, no footer
2. Navigation verification: All 4 menu items work
3. Dropdown verification: User menu opens/closes correctly
4. Responsive verification: Mobile menu works
5. Console verification: No errors or warnings
6. Build verification: `npm run build` succeeds

**Manual Test Checklist**:
- [ ] CustomerNavigation renders at top
- [ ] Logo and brand visible
- [ ] All 4 navigation items present
- [ ] User dropdown button shows user name
- [ ] Clicking dropdown opens menu
- [ ] Dropdown shows user name and email
- [ ] Dropdown has Profile, Settings, Logout options
- [ ] Clicking outside dropdown closes it
- [ ] NO sidebar visible (that's admin only)
- [ ] NO footer visible (that's public only)
- [ ] Mobile: Hamburger menu visible
- [ ] Mobile: Navigation menu slides in/out
- [ ] Mobile: User info and actions accessible
- [ ] No console errors
- [ ] TypeScript compiles
- [ ] Build succeeds

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2025-10-06 | 1.0 | Initial story creation for customer portal layout | SM Agent |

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
