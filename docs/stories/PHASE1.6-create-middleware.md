# Story PHASE1.6: Create Middleware with Role Detection

## Status
Draft

## Story
**As a** Platform Developer,
**I want** to create Next.js middleware that detects user authentication and role,
**so that** routes are protected and users are automatically redirected to appropriate areas based on their role

## Context
With all route groups and layouts created, we now need middleware to handle authentication and role-based routing. Middleware will check if users are authenticated, determine their role (public, customer, admin), and redirect them to the correct area or login page.

**Current State**:
- No middleware exists
- Routes are not protected
- No authentication checks on routes
- Anyone can access admin or customer areas

**Target State**:
- `middleware.ts` created at project root
- Middleware checks authentication status
- Middleware determines user role (admin vs customer)
- Protected routes redirect unauthenticated users to login
- Authenticated users redirected to correct area based on role
- Public routes remain publicly accessible

## Acceptance Criteria
1. `middleware.ts` created at project root with proper TypeScript types
2. Middleware integrates with Supabase auth to check authentication
3. Middleware extracts user role from Supabase session or database
4. Public routes (`/`, `/about`, `/services`, etc.) remain publicly accessible
5. Auth routes (`/auth/*`) accessible to all but redirect authenticated users to their portal
6. Customer routes (`/customer/*`) require authentication, redirect to `/auth/login` if not authenticated
7. Admin routes (`/admin/*`) require authentication AND admin role, redirect to `/auth/login` or `/customer` if unauthorized
8. Middleware runs efficiently without blocking requests
9. No TypeScript errors, no build errors

## Tasks / Subtasks

- [ ] **Create Middleware File** (AC: 1)
  - [ ] Create `middleware.ts` at project root (same level as `app/`)
  - [ ] Import NextResponse, NextRequest from `next/server`
  - [ ] Import Supabase middleware utilities
  - [ ] Add proper TypeScript types

- [ ] **Implement Authentication Check** (AC: 2)
  - [ ] Create Supabase client for middleware (server-side)
  - [ ] Get session from Supabase auth
  - [ ] Check if user is authenticated (session exists)
  - [ ] Extract user ID and metadata

- [ ] **Implement Role Detection** (AC: 3)
  - [ ] Option A: Check user role from session metadata
  - [ ] Option B: Query database for user role (users table)
  - [ ] Determine if user is admin or customer
  - [ ] Handle edge cases (no role, invalid role, etc.)

- [ ] **Protect Public Routes** (AC: 4)
  - [ ] Define public route patterns (/, /about, /services, /equipment-services, /contact, /blog/*)
  - [ ] Allow unauthenticated access to public routes
  - [ ] No redirects for public routes

- [ ] **Handle Auth Routes** (AC: 5)
  - [ ] Define auth route patterns (/auth/login, /auth/register, /auth/reset-password)
  - [ ] Allow access to auth routes for unauthenticated users
  - [ ] Redirect authenticated customers to /customer
  - [ ] Redirect authenticated admins to /admin

- [ ] **Protect Customer Routes** (AC: 6)
  - [ ] Define customer route patterns (/customer/*)
  - [ ] Check if user is authenticated
  - [ ] If not authenticated: redirect to /auth/login with returnUrl parameter
  - [ ] If authenticated: allow access

- [ ] **Protect Admin Routes** (AC: 7)
  - [ ] Define admin route patterns (/admin/*)
  - [ ] Check if user is authenticated
  - [ ] If not authenticated: redirect to /auth/login
  - [ ] If authenticated but not admin role: redirect to /customer (or show 403)
  - [ ] If authenticated and admin role: allow access

- [ ] **Optimize Middleware Performance** (AC: 8)
  - [ ] Minimize database queries (cache role if possible)
  - [ ] Use efficient route matching (regex or startsWith)
  - [ ] Avoid blocking public routes with unnecessary checks
  - [ ] Return NextResponse.next() as quickly as possible

- [ ] **Configure Middleware Matcher**
  - [ ] Add matcher config to only run middleware on necessary routes
  - [ ] Exclude static assets (_next/static, _next/image, favicon.ico)
  - [ ] Include all app routes (/, /admin/*, /customer/*, /auth/*)

- [ ] **Test Middleware Behavior**
  - [ ] Test public routes: accessible without auth
  - [ ] Test auth routes: redirect if already authenticated
  - [ ] Test customer routes: redirect to login if not authenticated
  - [ ] Test admin routes: redirect if not authenticated or not admin
  - [ ] Test role-based redirects (customer trying to access admin)

- [ ] **Verify No Errors** (AC: 9)
  - [ ] Run TypeScript check: `npx tsc --noEmit`
  - [ ] Run build: `npm run build`
  - [ ] Test middleware in dev mode: `npm run dev`
  - [ ] Fix any TypeScript or runtime errors
  - [ ] Verify no console errors or warnings

## Dev Notes

### Architecture Context
From `FINAL-MASTER-VALIDATION.md`:

**Middleware Requirements**:
- Check authentication status on every request
- Determine user role (customer vs admin)
- Protect customer and admin routes
- Redirect unauthenticated users to login
- Redirect authenticated users away from auth pages
- Allow public access to public routes

**Route Protection Matrix**:
| Route Pattern | Unauthenticated | Authenticated Customer | Authenticated Admin |
|---------------|-----------------|------------------------|---------------------|
| `/` (public) | ✅ Allow | ✅ Allow | ✅ Allow |
| `/auth/*` | ✅ Allow | ❌ Redirect → /customer | ❌ Redirect → /admin |
| `/customer/*` | ❌ Redirect → /auth/login | ✅ Allow | ✅ Allow (admin can view) |
| `/admin/*` | ❌ Redirect → /auth/login | ❌ Redirect → /customer | ✅ Allow |

### File Structure
```
/
├── middleware.ts                   # CREATE (this story)
├── app/
│   ├── (public)/                   # Public access
│   ├── (auth)/                     # Auth pages
│   ├── (customer)/                 # Protected: customer
│   └── (admin)/                    # Protected: admin only
```

### Middleware Implementation
Create at `middleware.ts` (project root):

```typescript
import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient, type CookieOptions } from '@supabase/ssr'

// Route patterns
const PUBLIC_ROUTES = ['/', '/about', '/services', '/equipment-services', '/contact']
const AUTH_ROUTES = ['/auth/login', '/auth/register', '/auth/reset-password']
const CUSTOMER_ROUTES_PREFIX = '/customer'
const ADMIN_ROUTES_PREFIX = '/admin'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Create Supabase client for middleware
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value,
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value: '',
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value: '',
            ...options,
          })
        },
      },
    }
  )

  // Get session
  const { data: { session } } = await supabase.auth.getSession()

  // Determine user role
  let userRole: 'admin' | 'customer' | null = null
  if (session?.user) {
    // Option 1: Get role from user metadata (faster)
    userRole = session.user.user_metadata?.role as 'admin' | 'customer'

    // Option 2: Query database if not in metadata (more reliable)
    if (!userRole) {
      const { data: profile } = await supabase
        .from('users')
        .select('role')
        .eq('id', session.user.id)
        .single()

      userRole = profile?.role as 'admin' | 'customer'
    }
  }

  const isAuthenticated = !!session
  const isAdmin = isAuthenticated && userRole === 'admin'
  const isCustomer = isAuthenticated && userRole === 'customer'

  // 1. Public routes - always accessible
  if (PUBLIC_ROUTES.includes(pathname) || pathname.startsWith('/blog')) {
    return response
  }

  // 2. Auth routes - redirect if already authenticated
  if (AUTH_ROUTES.includes(pathname)) {
    if (isAdmin) {
      return NextResponse.redirect(new URL('/admin', request.url))
    }
    if (isCustomer) {
      return NextResponse.redirect(new URL('/customer', request.url))
    }
    return response // Allow access for unauthenticated users
  }

  // 3. Customer routes - require authentication
  if (pathname.startsWith(CUSTOMER_ROUTES_PREFIX)) {
    if (!isAuthenticated) {
      const loginUrl = new URL('/auth/login', request.url)
      loginUrl.searchParams.set('returnUrl', pathname)
      return NextResponse.redirect(loginUrl)
    }
    return response // Allow access for authenticated users (both customer and admin)
  }

  // 4. Admin routes - require authentication AND admin role
  if (pathname.startsWith(ADMIN_ROUTES_PREFIX)) {
    if (!isAuthenticated) {
      const loginUrl = new URL('/auth/login', request.url)
      loginUrl.searchParams.set('returnUrl', pathname)
      return NextResponse.redirect(loginUrl)
    }
    if (!isAdmin) {
      // Authenticated but not admin - redirect to customer portal
      return NextResponse.redirect(new URL('/customer', request.url))
    }
    return response // Allow access for admin
  }

  return response
}

// Configure which routes middleware runs on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public assets (images, etc.)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
```

### Key Implementation Details

**Supabase Auth in Middleware**:
- Use `@supabase/ssr` package for server-side auth
- Create server client with cookie handling
- Call `getSession()` to check authentication

**Role Detection Strategy**:
1. **Primary**: Check `session.user.user_metadata.role` (fastest, set during registration)
2. **Fallback**: Query `users` table if metadata is missing (more reliable but slower)
3. **Cache**: Consider caching role in session metadata for performance

**Redirect Patterns**:
- **Unauthenticated → Protected Route**: Redirect to `/auth/login?returnUrl={original_path}`
- **Authenticated → Auth Pages**: Redirect to user's portal (`/customer` or `/admin`)
- **Customer → Admin Route**: Redirect to `/customer` (or optionally show 403)
- **Public Routes**: No redirects, always accessible

**Performance Optimization**:
- Middleware runs on EVERY request - must be fast
- Use efficient route matching (startsWith, includes)
- Minimize database queries (prefer metadata over database lookups)
- Use matcher config to exclude static assets

### Environment Variables Required
Ensure these are set in `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Supabase User Schema
Ensure `users` table has `role` column:
```sql
CREATE TYPE user_role AS ENUM ('customer', 'admin');

ALTER TABLE users ADD COLUMN role user_role DEFAULT 'customer';
```

### Testing Strategy

**Test Cases**:
1. **Public Routes**:
   - Navigate to `/` → Should load without redirect
   - Navigate to `/about` → Should load without redirect

2. **Auth Routes (Unauthenticated)**:
   - Navigate to `/auth/login` → Should load
   - Navigate to `/auth/register` → Should load

3. **Auth Routes (Authenticated)**:
   - Login as customer → Navigate to `/auth/login` → Should redirect to `/customer`
   - Login as admin → Navigate to `/auth/login` → Should redirect to `/admin`

4. **Customer Routes (Unauthenticated)**:
   - Navigate to `/customer` → Should redirect to `/auth/login?returnUrl=/customer`
   - Navigate to `/customer/orders` → Should redirect to `/auth/login?returnUrl=/customer/orders`

5. **Customer Routes (Authenticated)**:
   - Login as customer → Navigate to `/customer` → Should load
   - Login as admin → Navigate to `/customer` → Should load (admin can view customer area)

6. **Admin Routes (Unauthenticated)**:
   - Navigate to `/admin` → Should redirect to `/auth/login?returnUrl=/admin`

7. **Admin Routes (Authenticated Customer)**:
   - Login as customer → Navigate to `/admin` → Should redirect to `/customer`

8. **Admin Routes (Authenticated Admin)**:
   - Login as admin → Navigate to `/admin` → Should load

### Related Files
- `middleware.ts` - CREATE (this story, at project root)
- `lib/supabase.ts` - May need to reference for Supabase setup
- `.env.local` - Ensure Supabase env vars are set

### Debugging Tips
- Add console logs to middleware (will show in terminal, not browser)
- Check response headers and cookies using browser DevTools
- Test with different user roles (create test admin and customer accounts)
- Verify Supabase session is being created correctly

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2025-10-06 | 1.0 | Initial story creation for middleware with role detection | SM Agent |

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
