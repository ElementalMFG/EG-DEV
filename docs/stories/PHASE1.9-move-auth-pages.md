# Story PHASE1.9: Move Auth Pages to Auth Route Group

## Status
Draft

## Story
**As a** Platform Developer,
**I want** to move authentication pages into the auth route group,
**so that** auth pages automatically use the minimal centered layout without navigation or footer

## Context
With the auth route group and layout created (PHASE1.5), we now need to move any existing authentication pages (login, register, reset password) into the `app/(auth)/` route group so they inherit the proper minimal centered card layout.

**Current State**:
- Auth pages may exist at `app/auth/*` (outside route group) or various locations
- These pages may have inconsistent layouts
- Auth pages may incorrectly show navigation or footer

**Target State**:
- All auth pages moved to `app/(auth)/` route group
- Auth pages automatically inherit auth layout (centered card, no navigation, no footer)
- URL structure remains the same (`/auth/login`, `/auth/register`, etc.)
- Consistent authentication experience

## Acceptance Criteria
1. Identify all existing auth pages (login, register, reset-password, verify-email, etc.)
2. Move all auth pages to `app/(auth)/` route group while preserving structure
3. Update any imports or references broken by the move
4. Auth pages accessible at same URLs (`/auth/login`, `/auth/register`, etc.)
5. Auth pages use auth layout (centered card, no navigation, no footer)
6. Remove old `app/auth/` directory if empty
7. Test all moved pages render correctly with auth layout
8. No TypeScript errors, no build errors

## Tasks / Subtasks

- [ ] **Inventory Existing Auth Pages** (AC: 1)
  - [ ] Check for existing auth pages in `app/auth/` directory
  - [ ] Check for auth pages in other locations (root, etc.)
  - [ ] Note page structure (login, register, reset-password, verify-email)
  - [ ] Identify any auth-specific components or utilities
  - [ ] Document current URL structure

- [ ] **Move Auth Pages to Route Group** (AC: 2)
  - [ ] Move `app/auth/login/page.tsx` → `app/(auth)/login/page.tsx` (if exists)
  - [ ] Move `app/auth/register/page.tsx` → `app/(auth)/register/page.tsx` (if exists)
  - [ ] Move `app/auth/reset-password/page.tsx` → `app/(auth)/reset-password/page.tsx` (if exists)
  - [ ] Move `app/auth/verify-email/page.tsx` → `app/(auth)/verify-email/page.tsx` (if exists)
  - [ ] Move any other auth-related pages
  - [ ] Preserve directory structure within `(auth)/` route group

- [ ] **Handle Existing Auth Layout** (AC: 3)
  - [ ] Check if `app/auth/layout.tsx` exists
  - [ ] If exists: Compare with new `app/(auth)/layout.tsx` from PHASE1.5
  - [ ] If they're different: Merge any unique content into route group layout
  - [ ] If they're the same: Delete old auth layout
  - [ ] Ensure `app/(auth)/layout.tsx` is the single source of truth

- [ ] **Update Imports and References** (AC: 3)
  - [ ] Search for any imports referencing old auth page paths
  - [ ] Update import paths if necessary
  - [ ] Update any Link components pointing to auth pages (should still work)
  - [ ] Update middleware references (from PHASE1.6) if needed
  - [ ] Verify no hardcoded paths are broken

- [ ] **Clean Up Old Auth Directory** (AC: 6)
  - [ ] Check if `app/auth/` directory is empty
  - [ ] If empty: Delete `app/auth/` directory
  - [ ] If not empty: Investigate remaining files and move or delete as needed

- [ ] **Test Moved Auth Pages** (AC: 4, 5, 7)
  - [ ] Run `npm run dev`
  - [ ] Navigate to http://localhost:3000/auth/login (if exists)
  - [ ] Verify page loads with auth layout (centered card)
  - [ ] Verify NO navigation bar (no top nav, no sidebar)
  - [ ] Verify NO footer
  - [ ] Navigate to other auth pages (/auth/register, /auth/reset-password)
  - [ ] Verify each page uses auth layout
  - [ ] Test responsive behavior (mobile, tablet, desktop)

- [ ] **Verify No Errors** (AC: 8)
  - [ ] Run TypeScript check: `npx tsc --noEmit`
  - [ ] Run build: `npm run build`
  - [ ] Fix any TypeScript or build errors
  - [ ] Verify no console errors in browser
  - [ ] Verify no 404 errors for auth routes

## Dev Notes

### Architecture Context
From `FINAL-MASTER-VALIDATION.md`:

**Auth Pages** (to be created in later phases if they don't exist):
1. `/auth/login` - Login page with email/password form
2. `/auth/register` - Registration page for new customers
3. `/auth/reset-password` - Password reset request page
4. `/auth/verify-email` - Email verification page

**Auth Layout Requirements**:
- Minimal, focused design
- Centered card on clean background
- NO navigation (top nav or sidebar)
- NO footer
- Reduces distractions during authentication flow

**Route Group Behavior**:
- Route groups (parentheses) do NOT affect URL structure
- `app/(auth)/login/page.tsx` → URL: `/auth/login`
- `app/(auth)/register/page.tsx` → URL: `/auth/register`
- Route groups ONLY affect layout inheritance

### File Structure

**Before (Current State - may vary)**:
```
app/
├── auth/
│   ├── layout.tsx (?)                # May or may not exist
│   ├── login/page.tsx (?)            # Login page
│   ├── register/page.tsx (?)         # Register page
│   ├── reset-password/page.tsx (?)   # Reset password
│   └── verify-email/page.tsx (?)     # Verify email
```

**After (Target State)**:
```
app/
├── (auth)/
│   ├── layout.tsx                    # Auth layout (from PHASE1.5)
│   ├── login/page.tsx                # Login page (moved)
│   ├── register/page.tsx             # Register page (moved)
│   ├── reset-password/page.tsx       # Reset password (moved)
│   ├── verify-email/page.tsx         # Verify email (moved)
│   └── test/page.tsx                 # Test page (from PHASE1.1)
```

### Migration Steps

**1. Identify What Exists**:
```bash
# Check what auth pages currently exist
ls -R app/auth/
```

**2. Move Pages** (preserve structure):
```bash
# Example moves (adjust based on what actually exists)
mv app/auth/login/ app/(auth)/login/
mv app/auth/register/ app/(auth)/register/
mv app/auth/reset-password/ app/(auth)/reset-password/
# etc.
```

**3. Handle Old Layout**:
- If `app/auth/layout.tsx` exists, compare it with `app/(auth)/layout.tsx`
- Merge any unique logic or components
- Delete old layout if no longer needed

**4. Clean Up**:
```bash
# Remove old auth directory if empty
rmdir app/auth/
```

### Potential Scenarios

**Scenario A: Auth Pages Don't Exist Yet**
- If no pages exist in `app/auth/`, this story is quick
- No files to move, just verify route group is ready for new pages
- Auth pages will be created in Phase 4 (Authentication System stories)
- Mark story as complete

**Scenario B: Some Auth Pages Exist**
- Move existing pages to route group
- Preserve existing authentication logic (Supabase auth calls)
- Ensure forms and validation still work after move

**Scenario C: Auth Pages Exist with Custom Layout**
- Compare old layout with new auth layout from PHASE1.5
- Merge differences if old layout has unique features
- Prefer new layout (from PHASE1.5) as it's aligned with final architecture

### Common Issues and Fixes

**Issue 1: Import Paths Break**
- **Symptom**: TypeScript errors about missing modules
- **Fix**: Update import paths for auth-related components or utilities

**Issue 2: Supabase Auth Doesn't Work**
- **Symptom**: Login/register actions fail
- **Fix**: Verify Supabase client imports still work, update paths if needed

**Issue 3: Redirects Break**
- **Symptom**: After login, redirect doesn't work
- **Fix**: Update redirect URLs if they reference old paths

**Issue 4: Middleware Doesn't Recognize Auth Routes**
- **Symptom**: Middleware redirects auth pages incorrectly
- **Fix**: Verify middleware patterns (from PHASE1.6) match new route structure

### URL Structure Verification

**URLs Should NOT Change**:
- `/auth/login` → Still `/auth/login` (not `/(auth)/login`)
- `/auth/register` → Still `/auth/register`
- `/auth/reset-password` → Still `/auth/reset-password`

Route groups are invisible in URLs. They only affect layout hierarchy.

### Testing Strategy

**Test Each Auth Page** (if they exist):
1. Navigate to `/auth/login` → Should show login form in centered card
2. Navigate to `/auth/register` → Should show register form in centered card
3. Navigate to `/auth/reset-password` → Should show reset form in centered card
4. Navigate to `/auth/verify-email` → Should show verification page in centered card

**Verify Layout Consistency**:
- [ ] Centered card visible on all auth pages
- [ ] NO top navigation (EGNavigation) on any auth page
- [ ] NO sidebar on any auth page
- [ ] NO footer on any auth page
- [ ] Card has proper styling (border, shadow, padding)
- [ ] Background is subtle (gradient or watermark)

**Test Authentication Flows** (if pages exist):
- [ ] Login form submits correctly
- [ ] Register form submits correctly
- [ ] Password reset form submits correctly
- [ ] Redirects work after successful auth
- [ ] Error messages display correctly

### Related Files
- `app/auth/*` - May exist (to be moved)
- `app/(auth)/layout.tsx` - EXISTS (from PHASE1.5, auth layout)
- `app/(auth)/*` - Target location for moved pages
- `middleware.ts` - May reference auth routes (from PHASE1.6)
- `lib/supabase.ts` - May be used by auth pages for authentication

### Edge Cases

**Edge Case 1: No Auth Pages Exist**
- If no pages exist yet, this story is minimal
- Verify route group is ready for Phase 4 (Authentication System)
- Document that pages will be created in Phase 4

**Edge Case 2: Auth Pages Use Server Actions**
- Preserve any server actions or API routes used for auth
- Verify server actions still work after move
- Update paths in server actions if needed

**Edge Case 3: Auth Pages Have Custom Components**
- Move any auth-specific components with the pages
- Consider creating `components/auth/` directory for shared auth components
- Update imports in moved pages

**Edge Case 4: Auth Pages Use Supabase Auth UI**
- If using `@supabase/auth-ui-react` or similar
- Verify component imports still work
- Update any custom styling or theming

### Integration with Middleware

From PHASE1.6, middleware handles auth route behavior:
- Unauthenticated users can access auth routes
- Authenticated users redirected to their portal (/customer or /admin)

Verify middleware still works correctly after moving auth pages:
```typescript
// From middleware.ts (PHASE1.6)
const AUTH_ROUTES = ['/auth/login', '/auth/register', '/auth/reset-password']

if (AUTH_ROUTES.includes(pathname)) {
  if (isAdmin) {
    return NextResponse.redirect(new URL('/admin', request.url))
  }
  if (isCustomer) {
    return NextResponse.redirect(new URL('/customer', request.url))
  }
  return response // Allow access for unauthenticated users
}
```

No changes needed to middleware - route groups don't affect URL paths.

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2025-10-06 | 1.0 | Initial story creation for moving auth pages | SM Agent |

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
