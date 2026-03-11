# Story PHASE1.7: Fix Homepage - Move to Public Route Group

## Status
Draft

## Story
**As a** Platform Developer,
**I want** to move the homepage to the public route group and remove admin content,
**so that** the homepage is a proper public landing page without admin components or navigation overlap

## Context
This story fixes the CRITICAL bug identified in the codebase: the current homepage (`app/page.tsx`) mixes public hero content with admin dashboard components, causing navigation overlap and content cutoff. The homepage needs to be moved to the public route group and cleaned of all admin content.

**Current State (BROKEN)**:
- Homepage at `app/page.tsx` (root level, not in route group)
- Contains BOTH public hero section AND admin dashboard components
- EGNavigation + admin sidebar display simultaneously
- Content overlap and cutoff (60% of page inaccessible)
- Confusion between public and admin interfaces

**Target State**:
- Homepage moved to `app/(public)/page.tsx`
- Contains ONLY public content (hero section, features, CTA)
- Uses public layout (EGNavigation + Footer, no sidebar)
- Clean, professional public landing page
- Old `app/page.tsx` removed

## Acceptance Criteria
1. New homepage created at `app/(public)/page.tsx`
2. Homepage contains ONLY public content:
   - Hero section (headline, subheadline, CTA buttons)
   - Features/benefits section (3-4 key features)
   - Social proof (optional: testimonials or client logos)
   - Final CTA section (get quote, contact us)
3. Homepage does NOT contain:
   - Admin dashboard components
   - Enhanced dashboard
   - Admin sidebar
   - Admin-specific content
4. Homepage uses public layout (EGNavigation at top, Footer at bottom)
5. Old `app/page.tsx` file removed (no longer needed)
6. Homepage is responsive (mobile, tablet, desktop)
7. Dark theme styling consistent with brand
8. Homepage accessible at http://localhost:3000/
9. No TypeScript errors, no build errors

## Tasks / Subtasks

- [ ] **Read Current Homepage** (AC: 1)
  - [ ] Read `app/page.tsx` to understand current content
  - [ ] Identify public content to keep (hero section)
  - [ ] Identify admin content to remove (dashboard, sidebar, admin components)

- [ ] **Create New Public Homepage** (AC: 1, 2)
  - [ ] Create `app/(public)/page.tsx`
  - [ ] Add proper TypeScript types and metadata
  - [ ] Copy hero section from old homepage (if exists)
  - [ ] Build/enhance hero section:
    - [ ] Headline: "Premium Audio/Visual Solutions"
    - [ ] Subheadline: Brief description of services
    - [ ] Primary CTA: "Get a Quote" → `/contact`
    - [ ] Secondary CTA: "View Equipment" → `/equipment-services`
  - [ ] Remove ALL admin components (enhanced-dashboard, admin-specific imports)

- [ ] **Build Features Section** (AC: 2)
  - [ ] Create features/benefits section with 3-4 items:
    - [ ] Professional Equipment Rentals
    - [ ] Expert Installation Services
    - [ ] Event Production Support
    - [ ] Competitive Pricing
  - [ ] Use icons from lucide-react
  - [ ] Apply grid layout (responsive: 1 col mobile, 2 cols tablet, 4 cols desktop)
  - [ ] Add hover effects and animations (optional)

- [ ] **Build Final CTA Section** (AC: 2)
  - [ ] Create final CTA section at bottom of page
  - [ ] Headline: "Ready to Elevate Your Event?"
  - [ ] CTA buttons: "Get Started" or "Contact Us"
  - [ ] Background with contrast (gradient or solid color)

- [ ] **Apply Responsive Styling** (AC: 6, 7)
  - [ ] Hero section responsive (text size, padding, CTA button layout)
  - [ ] Features section responsive (grid columns)
  - [ ] CTA section responsive (button layout)
  - [ ] Use Tailwind breakpoints (sm, md, lg)
  - [ ] Apply dark theme (black background, white text, neon accents)

- [ ] **Remove Old Homepage** (AC: 5)
  - [ ] Delete `app/page.tsx` (root level)
  - [ ] Verify no broken imports or references

- [ ] **Test Homepage** (AC: 8)
  - [ ] Run `npm run dev`
  - [ ] Navigate to http://localhost:3000/
  - [ ] Verify new public homepage loads
  - [ ] Verify EGNavigation at top
  - [ ] Verify Footer at bottom
  - [ ] Verify NO sidebar (admin component should not appear)
  - [ ] Verify NO admin dashboard content
  - [ ] Test responsive behavior (resize browser)
  - [ ] Test all links and CTAs

- [ ] **Verify No Errors** (AC: 9)
  - [ ] Run TypeScript check: `npx tsc --noEmit`
  - [ ] Run build: `npm run build`
  - [ ] Fix any TypeScript or build errors
  - [ ] Verify no console errors in browser

## Dev Notes

### Architecture Context
From `FINAL-MASTER-VALIDATION.md` and `AUTONOMOUS-ADMIN-UNIFIED.md`:

**Homepage Critical Fix**:
This story addresses the #1 BLOCKING issue in the codebase:
- **Problem**: Homepage mixes public and admin content, causing navigation overlap
- **Solution**: Move homepage to `(public)` route group, remove ALL admin content
- **Result**: Clean public landing page with proper layout

**What This Fixes**:
- ✅ Navigation overlap (top nav + sidebar simultaneously)
- ✅ Content cutoff (60% of page inaccessible)
- ✅ Confusion between public and admin interfaces
- ✅ Poor user experience

### File Structure
```
app/
├── page.tsx                        # DELETE (old broken homepage)
├── layout.tsx                      # Root layout (minimal, providers only)
└── (public)/
    ├── layout.tsx                  # Public layout (from PHASE1.2)
    └── page.tsx                    # NEW PUBLIC HOMEPAGE (this story)
```

### Public Homepage Implementation
Create at `app/(public)/page.tsx`:

```typescript
import Link from 'next/link'
import { ArrowRight, Sparkles, Zap, Users, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata = {
  title: 'EG Sound and Lighting - Premium Audio/Visual Solutions',
  description: 'Professional audio/visual equipment rental, custom installations, and event production services. Elevate your events with industry-leading AV technology.',
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-neon-green/10 via-black to-neon-cyan/10" />

        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 border border-gray-800 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-neon-green" />
              <span className="text-sm text-gray-300">Premium Audio/Visual Solutions</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              Elevate Your Event with
              <span className="block text-neon-green mt-2">
                Professional AV Equipment
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              From equipment rentals to custom installations and full-service event production,
              we deliver industry-leading audio/visual technology for unforgettable experiences.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-neon-green text-black hover:bg-neon-green/90">
                  Get a Quote
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/equipment-services">
                <Button size="lg" variant="outline" className="border-gray-700 hover:bg-gray-900">
                  View Equipment
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose EG Sound and Lighting?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Industry-leading equipment, expert support, and competitive pricing for all your AV needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-neon-green/50 transition">
              <div className="w-12 h-12 bg-neon-green/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-neon-green" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Equipment</h3>
              <p className="text-gray-400 text-sm">
                Top-tier audio/visual equipment from industry-leading manufacturers.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-neon-green/50 transition">
              <div className="w-12 h-12 bg-neon-cyan/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-neon-cyan" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Support</h3>
              <p className="text-gray-400 text-sm">
                Professional installation, setup, and on-site technical support.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-neon-green/50 transition">
              <div className="w-12 h-12 bg-neon-green/10 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-neon-green" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Proven Experience</h3>
              <p className="text-gray-400 text-sm">
                Years of experience delivering successful events of all sizes.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-neon-green/50 transition">
              <div className="w-12 h-12 bg-neon-cyan/10 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-neon-cyan" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Flexible Pricing</h3>
              <p className="text-gray-400 text-sm">
                Competitive rates with flexible rental periods to fit your budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-neon-green/5 to-neon-cyan/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Elevate Your Next Event?
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Get a free quote today and discover how we can bring your vision to life
            with professional audio/visual solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-neon-green text-black hover:bg-neon-green/90">
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="border-gray-700 hover:bg-gray-900">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
```

### Content Requirements
**What to INCLUDE**:
- ✅ Hero section (headline, subheadline, CTAs)
- ✅ Features/benefits (4 key features with icons)
- ✅ Final CTA section
- ✅ Public content only
- ✅ Links to public pages (contact, equipment-services, about)

**What to REMOVE** (from old homepage):
- ❌ Admin dashboard components
- ❌ Enhanced dashboard imports
- ❌ Admin sidebar
- ❌ Admin-specific content
- ❌ Protected content
- ❌ User session checks (not needed for public page)

### Styling Requirements
- **Background**: Black (`bg-black`) with gradient overlays
- **Text**: White primary (`text-white`), gray-400 secondary (`text-gray-400`)
- **Accents**: Neon green (`bg-neon-green`, `text-neon-green`) and neon cyan (`text-neon-cyan`)
- **Cards**: Gray-900 background (`bg-gray-900`) with gray-800 border (`border-gray-800`)
- **Buttons**: Neon green primary, outline secondary
- **Hover Effects**: Border color transitions, background changes
- **Responsive**: Mobile-first, adjust text size and layout per breakpoint

### Component Dependencies
Ensure these components exist:
- `@/components/ui/button` - shadcn/ui Button component
- Icons from `lucide-react`: ArrowRight, Sparkles, Zap, Users, Award

If Button component doesn't exist:
```bash
npx shadcn-ui@latest add button
```

### Related Files
- `app/page.tsx` - DELETE (old broken homepage)
- `app/(public)/page.tsx` - CREATE (this story)
- `app/(public)/layout.tsx` - EXISTS (from PHASE1.2, provides EGNavigation + Footer)
- `components/ui/eg-navigation.tsx` - EXISTS (used by public layout)
- `components/ui/footer.tsx` - EXISTS (used by public layout)

### Testing

**Test Framework**: Manual verification only

**Test Requirements**:
1. Visual verification: Hero, features, CTA sections render correctly
2. Layout verification: EGNavigation at top, Footer at bottom, NO sidebar
3. Responsive verification: Test on mobile, tablet, desktop
4. Link verification: All CTAs and links work
5. Console verification: No errors or warnings
6. Build verification: `npm run build` succeeds

**Manual Test Checklist**:
- [ ] Navigate to http://localhost:3000/
- [ ] Public homepage loads (not old mixed homepage)
- [ ] EGNavigation visible at top
- [ ] Hero section renders with headline and CTAs
- [ ] Features section renders with 4 features
- [ ] Final CTA section renders
- [ ] Footer visible at bottom
- [ ] NO admin sidebar (critical - must not appear)
- [ ] NO admin dashboard content
- [ ] All links work (Get Quote, View Equipment, Learn More)
- [ ] Mobile: Layout stacks correctly
- [ ] Tablet: Grid shows 2 columns
- [ ] Desktop: Grid shows 4 columns
- [ ] No console errors
- [ ] TypeScript compiles
- [ ] Build succeeds

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2025-10-06 | 1.0 | Initial story creation for fixing homepage | SM Agent |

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
