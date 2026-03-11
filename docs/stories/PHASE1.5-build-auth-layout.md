# Story PHASE1.5: Build Auth Layout

## Status
Draft

## Story
**As a** Platform Developer,
**I want** to create the auth route group layout with minimal centered card design,
**so that** authentication pages (login, register, reset password) have a clean, focused user experience

## Context
Authentication pages need a completely different layout from public, customer, and admin pages. Auth pages should be minimal and focused: centered card on a clean background with no navigation or footer to distract users during authentication flows.

**Current State**:
- Route group `app/(auth)/` exists but has no layout
- Auth pages will be created in later stories
- No auth-specific styling or layout exists

**Target State**:
- `app/(auth)/layout.tsx` created with minimal centered design
- No navigation (top nav or sidebar)
- No footer
- Centered card container for auth forms
- Background with subtle branding (EG logo watermark or gradient)
- Dark theme consistent with brand

## Acceptance Criteria
1. `app/(auth)/layout.tsx` created with proper TypeScript types
2. Layout has NO navigation components (no top nav, no sidebar)
3. Layout has NO footer
4. Layout renders children in centered card container
5. Card has proper styling (border, shadow, padding, max-width)
6. Background has subtle branding (logo watermark or gradient)
7. Responsive design (card adapts to mobile/tablet/desktop)
8. Test page at `/auth/test` renders in centered card
9. No TypeScript errors, no build errors

## Tasks / Subtasks

- [ ] **Create Auth Layout File** (AC: 1)
  - [ ] Create `app/(auth)/layout.tsx`
  - [ ] Add proper TypeScript types for children prop
  - [ ] DO NOT import any navigation components
  - [ ] DO NOT import footer component

- [ ] **Implement Minimal Centered Layout** (AC: 2, 3, 4, 5)
  - [ ] Create full-height container (min-h-screen)
  - [ ] Use flexbox to center content (flex, items-center, justify-center)
  - [ ] Create card container with max-width (max-w-md or max-w-lg)
  - [ ] Add card styling:
    - [ ] Background (bg-gray-900 or bg-gray-950)
    - [ ] Border (border, border-gray-800)
    - [ ] Border radius (rounded-lg or rounded-xl)
    - [ ] Padding (p-8 or p-10)
    - [ ] Shadow (shadow-xl)
  - [ ] Render children inside card

- [ ] **Add Background Styling** (AC: 6)
  - [ ] Apply background color (bg-black)
  - [ ] Option A: Add subtle gradient overlay
  - [ ] Option B: Add EG logo watermark (large, very low opacity)
  - [ ] Option C: Add subtle pattern or texture
  - [ ] Ensure background doesn't distract from auth form

- [ ] **Add Branding Header** (Optional Enhancement)
  - [ ] Add EG logo above card (optional)
  - [ ] Add business name text (optional)
  - [ ] Keep minimal and not distracting

- [ ] **Apply Responsive Styling** (AC: 7)
  - [ ] Card has proper width on mobile (w-full with mx-4 padding)
  - [ ] Card has proper width on tablet (max-w-md)
  - [ ] Card has proper width on desktop (max-w-lg)
  - [ ] Test padding and spacing at different breakpoints
  - [ ] Ensure card never touches screen edges on mobile

- [ ] **Test Layout Rendering** (AC: 8)
  - [ ] Run `npm run dev`
  - [ ] Navigate to http://localhost:3000/auth/test
  - [ ] Verify NO navigation bar (no top nav, no sidebar)
  - [ ] Verify NO footer
  - [ ] Verify test page content renders in centered card
  - [ ] Verify card is properly centered vertically and horizontally
  - [ ] Verify background styling is subtle
  - [ ] Test responsive behavior (resize browser)

- [ ] **Verify No Errors** (AC: 9)
  - [ ] Run TypeScript check: `npx tsc --noEmit`
  - [ ] Run build: `npm run build`
  - [ ] Fix any TypeScript or build errors
  - [ ] Verify no console errors in browser

## Dev Notes

### Architecture Context
From `FINAL-MASTER-VALIDATION.md`:

**Auth Layout Requirements**:
- **Navigation**: NONE (completely minimal)
- **Footer**: NONE
- **Structure**: Full-height centered container with card
- **Pages**: Login, Register, Reset Password, Verify Email
- **Goal**: Focused, distraction-free authentication experience

**Layout Hierarchy**:
```
Root Layout (minimal, providers only)
└── Auth Layout (centered card, no navigation, no footer)
    └── Auth Pages (/auth/login, /auth/register, etc.)
```

**Why Minimal Design**:
- Authentication is a critical user flow that should be focused
- No distractions (navigation, footer, etc.)
- Professional, trustworthy appearance
- Fast loading and simple rendering

### File Structure
```
app/
├── layout.tsx                      # Root layout (minimal)
└── (auth)/
    ├── layout.tsx                  # AUTH LAYOUT (this story)
    └── test/page.tsx               # Test page (from PHASE1.1)
```

### Auth Layout Implementation
Create at `app/(auth)/layout.tsx`:

```typescript
import { ReactNode } from 'react'

export default function AuthLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4">
      {/* Optional: Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-950 opacity-50" />

      {/* Optional: Logo watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <div className="text-9xl font-bold text-white">EG</div>
      </div>

      {/* Main card container */}
      <div className="relative z-10 w-full max-w-md">
        {/* Optional: Logo/branding above card */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-neon-green rounded-xl mb-4">
            <span className="text-black font-bold text-2xl">EG</span>
          </div>
          <h1 className="text-2xl font-bold text-white">EG Sound and Lighting</h1>
          <p className="text-sm text-gray-400 mt-1">Premium Audio/Visual Solutions</p>
        </div>

        {/* Auth card */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8">
          {children}
        </div>

        {/* Optional: Footer links */}
        <div className="text-center mt-6 text-sm text-gray-400">
          <a href="/" className="hover:text-neon-green transition">
            Back to Home
          </a>
        </div>
      </div>
    </div>
  )
}
```

**Alternative Minimal Version** (if branding above card is too much):
```typescript
export default function AuthLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-950" />

      {/* Auth card */}
      <div className="relative z-10 w-full max-w-md bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8">
        {children}
      </div>
    </div>
  )
}
```

### Styling Requirements
- **Background**: Black with subtle gradient (`bg-black`, gradient overlay)
- **Card Background**: Gray-900 (`bg-gray-900`)
- **Card Border**: Gray-800 (`border-gray-800`)
- **Card Radius**: Large rounded corners (`rounded-xl`)
- **Card Shadow**: Extra large shadow (`shadow-2xl`)
- **Card Padding**: Generous padding (`p-8` or `p-10`)
- **Max Width**: Medium (`max-w-md` = 448px)
- **Text**: White primary, gray-400 secondary
- **Accent**: Neon green for links/buttons

### Design Variations
Choose one approach:

**Option A: Gradient Background Only** (cleanest)
- Black background with subtle gray gradient
- Centered card
- No logo or watermark

**Option B: Logo Watermark** (branded)
- Black background
- Large "EG" text as watermark (very low opacity)
- Centered card

**Option C: Logo Above Card** (most branded)
- Black background
- EG logo/brand above card
- Centered card
- Optional "Back to Home" link below card

**Recommendation**: Start with Option A (cleanest), can enhance later if needed.

### Responsive Behavior
- **Mobile (<640px)**: Full width card with horizontal padding (w-full, mx-4)
- **Tablet (640px-1024px)**: Medium width card (max-w-md)
- **Desktop (>1024px)**: Same as tablet (auth cards shouldn't be too wide)
- **Padding**: Always maintain padding around card (p-4 on container)

### What NOT to Include
- ❌ NO EGNavigation (public layout only)
- ❌ NO AdminSidebar (admin layout only)
- ❌ NO CustomerNavigation (customer layout only)
- ❌ NO Footer (public layout only)
- ❌ NO complex animations or distractions

### Related Files
- `app/(auth)/layout.tsx` - CREATE (this story)
- `app/(auth)/test/page.tsx` - EXISTS (from PHASE1.1, test with)
- All other navigation/footer components - DO NOT USE

### Testing

**Test Framework**: Manual verification only (no automated tests for layouts)

**Test Requirements**:
1. Visual verification: Centered card, no navigation, no footer
2. Centering verification: Card is vertically and horizontally centered
3. Background verification: Background is subtle and not distracting
4. Responsive verification: Card adapts to different screen sizes
5. Console verification: No errors or warnings
6. Build verification: `npm run build` succeeds

**Manual Test Checklist**:
- [ ] NO top navigation (EGNavigation does not appear)
- [ ] NO sidebar (AdminSidebar does not appear)
- [ ] NO footer (Footer does not appear)
- [ ] Page content renders in centered card
- [ ] Card is centered both vertically and horizontally
- [ ] Card has proper styling (background, border, shadow, padding)
- [ ] Background is subtle (gradient or watermark, if used)
- [ ] Mobile: Card has proper width and padding (doesn't touch edges)
- [ ] Tablet: Card has proper max-width
- [ ] Desktop: Card stays at reasonable width (not too wide)
- [ ] No console errors
- [ ] TypeScript compiles
- [ ] Build succeeds

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2025-10-06 | 1.0 | Initial story creation for auth layout | SM Agent |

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
