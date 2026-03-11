# Story PHASE1.8: Move Existing Admin Pages to Admin Route Group

## Status
Draft

## Story
**As a** Platform Developer,
**I want** to move existing admin pages into the admin route group,
**so that** admin pages automatically use the admin layout with sidebar navigation

## Context
With the admin route group and layout created (PHASE1.3), we now need to move any existing admin pages from the root `app/` directory into the `app/(admin)/` route group so they inherit the proper admin layout with sidebar navigation.

**Current State**:
- Admin pages may exist at `app/admin/*` (outside route group)
- These pages don't benefit from the admin layout
- Navigation may still overlap or be inconsistent

**Target State**:
- All admin pages moved to `app/(admin)/` route group
- Admin pages automatically inherit admin layout (sidebar, no top nav)
- URL structure remains the same (`/admin/*`)
- Consistent admin experience across all admin pages

## Acceptance Criteria
1. Identify all existing admin pages in `app/admin/` directory
2. Move all admin pages to `app/(admin)/` route group while preserving structure
3. Update any imports or references broken by the move
4. Admin pages accessible at same URLs (`/admin`, `/admin/business`, etc.)
5. Admin pages use admin layout (sidebar visible, no top nav, no footer)
6. Remove old `app/admin/` directory if empty
7. Test all moved pages render correctly with admin layout
8. No TypeScript errors, no build errors

## Tasks / Subtasks

- [ ] **Inventory Existing Admin Pages** (AC: 1)
  - [ ] List all files in `app/admin/` directory
  - [ ] Note page structure (page.tsx, layout.tsx, nested routes)
  - [ ] Identify any admin-specific components or utilities
  - [ ] Document current URL structure

- [ ] **Move Admin Pages to Route Group** (AC: 2)
  - [ ] Move `app/admin/page.tsx` → `app/(admin)/page.tsx` (AI Orchestrator dashboard)
  - [ ] Move `app/admin/business/page.tsx` → `app/(admin)/business/page.tsx` (if exists)
  - [ ] Move `app/admin/marketing/page.tsx` → `app/(admin)/marketing/page.tsx` (if exists)
  - [ ] Move `app/admin/insights/page.tsx` → `app/(admin)/insights/page.tsx` (if exists)
  - [ ] Move `app/admin/control/page.tsx` → `app/(admin)/control/page.tsx` (if exists)
  - [ ] Move any other admin pages or nested routes
  - [ ] Preserve directory structure within `(admin)/` route group

- [ ] **Handle Existing Admin Layout** (AC: 3)
  - [ ] Check if `app/admin/layout.tsx` exists
  - [ ] If exists: Compare with new `app/(admin)/layout.tsx` from PHASE1.3
  - [ ] If they're different: Merge any unique content into route group layout
  - [ ] If they're the same: Delete old admin layout
  - [ ] Ensure `app/(admin)/layout.tsx` is the single source of truth

- [ ] **Update Imports and References** (AC: 3)
  - [ ] Search for any imports referencing old admin page paths
  - [ ] Update import paths if necessary (unlikely for pages)
  - [ ] Update any Link components pointing to admin pages (should still work)
  - [ ] Verify no hardcoded paths are broken

- [ ] **Clean Up Old Admin Directory** (AC: 6)
  - [ ] Check if `app/admin/` directory is empty
  - [ ] If empty: Delete `app/admin/` directory
  - [ ] If not empty: Investigate remaining files and move or delete as needed

- [ ] **Test Moved Admin Pages** (AC: 4, 5, 7)
  - [ ] Run `npm run dev`
  - [ ] Navigate to http://localhost:3000/admin
  - [ ] Verify page loads with admin layout (sidebar, no top nav)
  - [ ] Navigate to other admin pages (/admin/business, /admin/marketing, etc.)
  - [ ] Verify each page uses admin layout
  - [ ] Verify sidebar navigation works (active states)
  - [ ] Verify no top navigation (EGNavigation should not appear)
  - [ ] Verify no footer

- [ ] **Verify No Errors** (AC: 8)
  - [ ] Run TypeScript check: `npx tsc --noEmit`
  - [ ] Run build: `npm run build`
  - [ ] Fix any TypeScript or build errors
  - [ ] Verify no console errors in browser
  - [ ] Verify no 404 errors for admin routes

## Dev Notes

### Architecture Context
From `FINAL-MASTER-VALIDATION.md` and `AUTONOMOUS-ADMIN-UNIFIED.md`:

**Admin Pages Structure** (Final 5-page design):
1. `/admin` - AI Orchestrator Dashboard (main command center)
2. `/admin/business` - Business Ops (Sales + Equipment + Operations)
3. `/admin/marketing` - Marketing Engine (Content + Social + SEO)
4. `/admin/insights` - Analytics & Intelligence (automatic dashboards)
5. `/admin/control` - Control Center (Settings + Assets + Automation)

**Route Group Behavior**:
- Route groups (parentheses) do NOT affect URL structure
- `app/(admin)/page.tsx` → URL: `/admin`
- `app/(admin)/business/page.tsx` → URL: `/admin/business`
- Route groups ONLY affect layout inheritance

### File Structure

**Before (Current State)**:
```
app/
├── admin/
│   ├── layout.tsx (?)                # May or may not exist
│   ├── page.tsx (?)                  # AI Orchestrator
│   ├── business/page.tsx (?)         # Business Ops
│   ├── marketing/page.tsx (?)        # Marketing
│   ├── insights/page.tsx (?)         # Insights
│   └── control/page.tsx (?)          # Control Center
```

**After (Target State)**:
```
app/
├── (admin)/
│   ├── layout.tsx                    # Admin layout (from PHASE1.3)
│   ├── page.tsx                      # AI Orchestrator (moved)
│   ├── business/page.tsx             # Business Ops (moved)
│   ├── marketing/page.tsx            # Marketing (moved)
│   ├── insights/page.tsx             # Insights (moved)
│   ├── control/page.tsx              # Control Center (moved)
│   └── test/page.tsx                 # Test page (from PHASE1.1)
```

### Migration Steps

**1. Identify What Exists**:
```bash
# Check what admin pages currently exist
ls -R app/admin/
```

**2. Move Pages** (preserve structure):
```bash
# Example moves (adjust based on what actually exists)
mv app/admin/page.tsx app/(admin)/page.tsx
mv app/admin/business/ app/(admin)/business/
mv app/admin/marketing/ app/(admin)/marketing/
# etc.
```

**3. Handle Old Layout**:
- If `app/admin/layout.tsx` exists, compare it with `app/(admin)/layout.tsx`
- Merge any unique logic or components
- Delete old layout if no longer needed

**4. Clean Up**:
```bash
# Remove old admin directory if empty
rmdir app/admin/
```

### Potential Scenarios

**Scenario A: Admin Pages Don't Exist Yet**
- If no pages exist in `app/admin/`, this story is quick
- No files to move, just verify route group is ready for new pages
- Mark story as complete

**Scenario B: Some Admin Pages Exist**
- Move existing pages to route group
- Preserve any existing functionality
- Update any admin-specific logic

**Scenario C: Admin Pages Exist with Old Layout**
- Compare old layout with new admin layout from PHASE1.3
- Merge differences if old layout has unique features
- Prefer new layout (from PHASE1.3) as it's aligned with final architecture

### Common Issues and Fixes

**Issue 1: Import Paths Break**
- **Symptom**: TypeScript errors about missing modules
- **Fix**: Update import paths if components moved with pages

**Issue 2: Links Don't Work**
- **Symptom**: 404 errors when clicking admin navigation
- **Fix**: Verify route group pages are in correct location

**Issue 3: Layout Not Applied**
- **Symptom**: Admin pages don't show sidebar
- **Fix**: Ensure `app/(admin)/layout.tsx` exists and is correct

**Issue 4: Duplicate Layouts**
- **Symptom**: Two layouts trying to render
- **Fix**: Remove old `app/admin/layout.tsx`, keep only route group layout

### URL Structure Verification

**URLs Should NOT Change**:
- `/admin` → Still `/admin` (not `/(admin)`)
- `/admin/business` → Still `/admin/business`
- `/admin/marketing` → Still `/admin/marketing`

Route groups are invisible in URLs. They only affect layout hierarchy.

### Testing Strategy

**Test Each Admin Page**:
1. Navigate to `/admin` → Should show AI Orchestrator with sidebar
2. Navigate to `/admin/business` → Should show Business Ops with sidebar
3. Navigate to `/admin/marketing` → Should show Marketing with sidebar
4. Navigate to `/admin/insights` → Should show Insights with sidebar
5. Navigate to `/admin/control` → Should show Control Center with sidebar

**Verify Layout Consistency**:
- [ ] Sidebar visible on all admin pages
- [ ] NO top navigation (EGNavigation) on any admin page
- [ ] NO footer on any admin page
- [ ] Active page highlighted in sidebar
- [ ] Content area properly positioned (no overlap with sidebar)

### Related Files
- `app/admin/*` - May exist (to be moved)
- `app/(admin)/layout.tsx` - EXISTS (from PHASE1.3, admin layout)
- `app/(admin)/*` - Target location for moved pages
- `components/blocks/admin-sidebar.tsx` - Used by admin layout

### Edge Cases

**Edge Case 1: No Admin Pages Exist**
- If no pages exist yet, this story is minimal
- Verify route group is ready for Phase 2 (Admin Console stories)
- Document that pages will be created in Phase 2

**Edge Case 2: Admin Pages Have Custom Logic**
- Preserve any authentication checks or role checks
- Move logic to middleware if appropriate (from PHASE1.6)
- Keep page components focused on UI

**Edge Case 3: Admin Pages Import Shared Components**
- Verify shared component imports still work after move
- Update paths if needed (unlikely, but possible)

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2025-10-06 | 1.0 | Initial story creation for moving admin pages | SM Agent |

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
