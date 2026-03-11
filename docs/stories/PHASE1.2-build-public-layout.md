# Story PHASE1.2: Build Public Layout

## Status
Draft

## Story
**As a** Platform Developer,
**I want** to create the public route group layout with EGNavigation and Footer,
**so that** public pages have consistent top navigation and footer across all public routes

## Context
With route groups created (PHASE1.1), we now need to implement the public layout that will wrap all public-facing pages. This layout must include EGNavigation (top nav) and Footer, providing a consistent public user experience.

**Current State**:
- Route group `app/(public)/` exists but has no layout
- EGNavigation component exists at `components/ui/eg-navigation.tsx`
- Footer component needs to be created
- Public pages will fall back to root layout (minimal, no navigation)

**Target State**:
- `app/(public)/layout.tsx` created with EGNavigation + Footer
- All pages in `(public)` route group automatically get this layout
- Responsive design with proper spacing
- Footer with business info, links, social media

## Acceptance Criteria
1. `app/(public)/layout.tsx` created with proper TypeScript types
2. EGNavigation component imported and rendered at top
3. Footer component created at `components/ui/footer.tsx` with:
   - Business name, tagline, contact info
   - Quick links (About, Services, Equipment, Contact)
   - Social media links
   - Copyright notice
4. Layout wraps children with proper spacing/padding
5. Responsive design (mobile, tablet, desktop)
6. Dark theme styling consistent with brand (black + neon accents)
7. Test page at `/test` renders with navigation and footer
8. No TypeScript errors, no build errors

## Tasks / Subtasks

- [ ] **Create Footer Component** (AC: 3)
  - [ ] Create `components/ui/footer.tsx`
  - [ ] Import necessary dependencies (Link, social icons)
  - [ ] Build footer sections:
    - [ ] Business info section (name, tagline, address, phone, email)
    - [ ] Quick links section (4 columns: Company, Services, Equipment, Support)
    - [ ] Social media icons (Instagram, Facebook, LinkedIn, YouTube)
    - [ ] Bottom bar with copyright and legal links
  - [ ] Apply dark theme styling (bg-black, text-white, neon accents)
  - [ ] Ensure responsive grid layout (4 cols desktop, 2 cols tablet, 1 col mobile)
  - [ ] Add hover effects and transitions

- [ ] **Create Public Layout File** (AC: 1)
  - [ ] Create `app/(public)/layout.tsx`
  - [ ] Add proper TypeScript types for children prop
  - [ ] Import EGNavigation from `components/ui/eg-navigation.tsx`
  - [ ] Import Footer from `components/ui/footer.tsx`

- [ ] **Implement Layout Structure** (AC: 2, 4)
  - [ ] Render EGNavigation at top (fixed or static position)
  - [ ] Render children in main content area with proper padding
  - [ ] Render Footer at bottom
  - [ ] Add proper semantic HTML (header, main, footer tags)
  - [ ] Ensure main content has min-height to push footer down

- [ ] **Apply Responsive Styling** (AC: 5, 6)
  - [ ] Use Tailwind classes for responsive design
  - [ ] Ensure proper spacing on mobile (px-4, py-6)
  - [ ] Ensure proper spacing on desktop (px-8, py-12)
  - [ ] Test navigation collapse on mobile
  - [ ] Test footer stacking on mobile
  - [ ] Verify dark theme consistency (black background, white text, neon accents)

- [ ] **Test Layout Rendering** (AC: 7)
  - [ ] Run `npm run dev`
  - [ ] Navigate to http://localhost:3000/test
  - [ ] Verify EGNavigation renders at top
  - [ ] Verify test page content renders in middle
  - [ ] Verify Footer renders at bottom
  - [ ] Test responsive behavior (resize browser)
  - [ ] Test all footer links (should navigate or scroll)

- [ ] **Verify No Errors** (AC: 8)
  - [ ] Run TypeScript check: `npx tsc --noEmit`
  - [ ] Run build: `npm run build`
  - [ ] Fix any TypeScript or build errors
  - [ ] Verify no console errors in browser

## Dev Notes

### Architecture Context
From `FINAL-MASTER-VALIDATION.md` and `AUTONOMOUS-ADMIN-UNIFIED.md`:

**Public Layout Requirements**:
- **Navigation**: EGNavigation (top nav with logo, menu items, CTA buttons)
- **Footer**: Full footer with business info, links, social media
- **Styling**: Dark theme (black background, white text, neon green/cyan accents)
- **Responsive**: Mobile-first design, collapsible navigation
- **Pages Using This Layout**: Home, About, Services, Equipment/Booking, Contact, Blog

**Layout Hierarchy**:
```
Root Layout (minimal, providers only)
└── Public Layout (EGNavigation + Footer)
    └── Public Pages (/, /about, /services, etc.)
```

### File Structure
```
app/
├── layout.tsx                      # Root layout (minimal)
└── (public)/
    ├── layout.tsx                  # PUBLIC LAYOUT (this story)
    └── test/page.tsx               # Test page (from PHASE1.1)

components/ui/
├── eg-navigation.tsx               # EXISTS (do not modify)
└── footer.tsx                      # CREATE (this story)
```

### EGNavigation Component
Already exists at `components/ui/eg-navigation.tsx`. Do NOT modify.

**Features**:
- Logo and brand name
- Navigation menu items (Home, About, Services, Equipment, Contact)
- CTA buttons (Get Quote, Login)
- Mobile hamburger menu
- Dark theme styling

### Footer Component Design
Create new component at `components/ui/footer.tsx`:

```typescript
import Link from 'next/link'
import { Instagram, Facebook, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Business Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">EG Sound and Lighting</h3>
            <p className="text-gray-400 mb-4">Premium Audio/Visual Solutions</p>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>123 Business St, City, ST 12345</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@egsoundlighting.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links - Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-neon-green transition">About Us</Link></li>
              <li><Link href="/services" className="hover:text-neon-green transition">Services</Link></li>
              <li><Link href="/equipment-services" className="hover:text-neon-green transition">Equipment</Link></li>
              <li><Link href="/contact" className="hover:text-neon-green transition">Contact</Link></li>
            </ul>
          </div>

          {/* Quick Links - Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/faq" className="hover:text-neon-green transition">FAQ</Link></li>
              <li><Link href="/rental-terms" className="hover:text-neon-green transition">Rental Terms</Link></li>
              <li><Link href="/shipping" className="hover:text-neon-green transition">Shipping</Link></li>
              <li><Link href="/returns" className="hover:text-neon-green transition">Returns</Link></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-white font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                 className="text-gray-400 hover:text-neon-cyan transition">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                 className="text-gray-400 hover:text-neon-cyan transition">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                 className="text-gray-400 hover:text-neon-cyan transition">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                 className="text-gray-400 hover:text-neon-cyan transition">
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; 2025 EG Sound and Lighting. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-neon-green transition">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-neon-green transition">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
```

### Public Layout Implementation
Create at `app/(public)/layout.tsx`:

```typescript
import { EGNavigation } from '@/components/ui/eg-navigation'
import { Footer } from '@/components/ui/footer'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <EGNavigation />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  )
}
```

### Styling Requirements
- **Background**: Black (`bg-black`)
- **Text**: White primary (`text-white`), gray secondary (`text-gray-400`)
- **Accents**: Neon green (`text-neon-green`) and neon cyan (`text-neon-cyan`)
- **Borders**: Dark gray (`border-gray-800`)
- **Hover Effects**: Color transition on links and social icons
- **Spacing**: Consistent padding/margin using Tailwind spacing scale

### Tailwind Custom Colors
Ensure `tailwind.config.ts` includes neon colors:
```typescript
colors: {
  'neon-green': '#39FF14',
  'neon-cyan': '#00FFFF',
}
```

### Related Files
- `components/ui/eg-navigation.tsx` - EXISTS (import only)
- `components/ui/footer.tsx` - CREATE (this story)
- `app/(public)/layout.tsx` - CREATE (this story)
- `app/(public)/test/page.tsx` - EXISTS (from PHASE1.1, test with)

### Testing

**Test Framework**: Manual verification only (no automated tests for layouts)

**Test Requirements**:
1. Visual verification: Navigation + content + footer render correctly
2. Responsive verification: Test on mobile, tablet, desktop sizes
3. Link verification: All footer links navigate correctly
4. Console verification: No errors or warnings in browser console
5. Build verification: `npm run build` succeeds

**Manual Test Checklist**:
- [ ] EGNavigation renders at top
- [ ] Page content renders in middle with proper spacing
- [ ] Footer renders at bottom with all sections
- [ ] Footer is responsive (stacks on mobile)
- [ ] All footer links work
- [ ] Social media links have hover effects
- [ ] Dark theme consistent throughout
- [ ] No layout shift or content cutoff

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2025-10-06 | 1.0 | Initial story creation for public layout | SM Agent |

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
