# Authentication System Documentation

**Last Updated**: 2025-10-07
**Status**: ✅ Fully Functional
**Version**: 1.0

---

## Overview

The EG Sound and Lighting platform uses **Supabase Auth** with a dual-role system:
- **Admin Users**: Full access to admin dashboard and business operations
- **Customer Users**: Access to customer portal for orders, rentals, and account management
- **Public Users**: Browse equipment, services, and public pages without authentication

---

## Architecture

### Authentication Flow

```
User visits site
    ↓
Public pages (no auth required)
    ↓
User clicks "Sign In" or "Get Started"
    ↓
/auth/login or /auth/signup
    ↓
Supabase Auth validates credentials
    ↓
Middleware checks user role
    ↓
Admin → /admin/dashboard
Customer → /customer/dashboard
```

### Role Detection

1. **User authenticates** via Supabase Auth
2. **Middleware checks** `admin_users` table for admin role
3. **Middleware checks** `customers` table for customer role
4. **Redirect** to appropriate dashboard

---

## Key Files

### 1. Middleware (`/apps/web/middleware.ts`)
**Purpose**: Route protection and role-based access control

**Protected Routes**:
- `/admin/*` - Requires admin role
- `/customer/*` - Requires authentication (admin or customer)
- `/auth/*` - Redirects authenticated users to dashboard

**Public Routes**:
- `/` - Homepage
- `/about` - About page
- `/services` - Services page
- `/equipment-services` - Equipment services
- `/contact` - Contact page
- `/equipment` - Public equipment catalog
- `/blog/*` - Blog posts
- `/api/*` - API routes

**Logic**:
```typescript
// Admin route protection
if (pathname.startsWith('/admin')) {
  if (!user) redirect to login
  if (!isAdmin) redirect to /customer
}

// Customer route protection
if (pathname.startsWith('/customer')) {
  if (!user) redirect to login
}

// Auth page redirect
if (user && pathname.startsWith('/auth/')) {
  redirect to dashboard based on role
}
```

### 2. Login API (`/apps/web/app/api/auth/login/route.ts`)
**Purpose**: Authenticate users and return role information

**Request**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response**:
```json
{
  "success": true,
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "isAdmin": true,
    "adminRole": "super_admin",
    "isCustomer": false,
    "customerTier": null
  }
}
```

### 3. Login Form (`/apps/web/components/auth/login-form.tsx`)
**Purpose**: User-facing login interface

**Features**:
- Email/password validation
- Error handling
- Loading states
- Redirect based on user role
- Link to signup and password reset

### 4. Auth Helpers (`/apps/web/lib/auth/helpers.ts`)
**Purpose**: Reusable authentication utilities

**Functions**:

#### `getUserRole()` - Server-side
```typescript
const userRole = await getUserRole()
// Returns: { isAuthenticated, isAdmin, isCustomer, user }
```

#### `getUserRoleClient()` - Client-side
```typescript
const userRole = await getUserRoleClient()
// Returns: { isAuthenticated, isAdmin, isCustomer, user }
```

#### `requireAdmin()` - Server-side
```typescript
const userRole = await requireAdmin()
// Throws error if not admin
```

#### `requireAuth()` - Server-side
```typescript
const userRole = await requireAuth()
// Throws error if not authenticated
```

---

## Database Tables

### `admin_users` Table
**Purpose**: Store admin user information and permissions

**Key Fields**:
- `id` (UUID) - Primary key
- `email` (TEXT) - Admin email (unique)
- `role` (TEXT) - Admin role (super_admin, admin, manager, etc.)
- `is_active` (BOOLEAN) - Active status
- `permissions` (JSONB) - Granular permissions

### `customers` Table
**Purpose**: Store customer information and tier data

**Key Fields**:
- `id` (UUID) - Primary key
- `email` (TEXT) - Customer email (unique)
- `customer_tier` (TEXT) - Tier level (retail, contractor, dealer, vip, platinum)
- `total_spent` (DECIMAL) - Lifetime spending
- `loyalty_points` (INTEGER) - Reward points

---

## User Flows

### New User Signup Flow

1. User clicks "Get Started" in navigation
2. Redirect to `/auth/signup`
3. User fills out signup form
4. Supabase creates auth user
5. Customer record created in `customers` table
6. User redirected to `/customer/dashboard`

### Existing User Login Flow

1. User clicks "Sign In" in navigation
2. Redirect to `/auth/login`
3. User enters credentials
4. API checks Supabase auth
5. API checks `admin_users` and `customers` tables
6. Return role information
7. Frontend redirects to appropriate dashboard

### Admin Access Flow

1. Admin user logs in
2. Middleware detects admin role from `admin_users` table
3. Redirect to `/admin/dashboard`
4. Admin has full access to admin routes

### Customer Access Flow

1. Customer user logs in
2. Middleware allows access to customer routes
3. Redirect to `/customer/dashboard`
4. Customer can access orders, rentals, profile, etc.

---

## Navigation Components

### Public Navigation (`/apps/web/components/ui/eg-navigation.tsx`)
**Features**:
- Equipment categories dropdown
- Services menu
- Contact link
- **"Sign In"** button → `/auth/login`
- **"Get Started"** button → `/auth/signup`

### Admin Navigation (`/apps/web/components/admin/admin-sidebar.tsx`)
**Features**:
- Dashboard link
- AI Orchestrator
- Business Operations
- Marketing Engine
- Analytics
- Settings
- Logout

### Customer Navigation (`/apps/web/components/customer/customer-navigation.tsx`)
**Features**:
- Dashboard link
- Orders
- Rentals
- Quotes
- Profile
- Logout

---

## Environment Variables

Required in `.env.local`:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

---

## Security Features

### 1. Row Level Security (RLS)
- All database tables have RLS enabled
- Users can only access their own data
- Admins have elevated permissions

### 2. Middleware Protection
- All routes checked on server-side
- No client-side route protection
- Prevents unauthorized access

### 3. Password Security
- Supabase handles password hashing
- Password reset flow available
- Email verification optional

### 4. Session Management
- HTTP-only cookies
- Automatic session refresh
- Secure session storage

---

## Testing

### Test Admin Login

**Email**: `admin@egsoundlighting.com`
**Password**: Set in Supabase Auth

**Expected Flow**:
1. Visit `/auth/login`
2. Enter admin credentials
3. Redirect to `/admin/dashboard`
4. See admin sidebar and dashboard

### Test Customer Login

**Email**: `customer@example.com`
**Password**: Set in Supabase Auth

**Expected Flow**:
1. Visit `/auth/login`
2. Enter customer credentials
3. Redirect to `/customer/dashboard`
4. See customer navigation and dashboard

### Test Unauthorized Access

**Scenario**: Try to access `/admin` without login

**Expected Flow**:
1. Visit `/admin`
2. Middleware detects no user
3. Redirect to `/auth/login?returnUrl=/admin`
4. After login, redirect back to `/admin`

---

## Common Issues & Solutions

### Issue: User stuck in redirect loop
**Cause**: User authenticated but no role in `admin_users` or `customers`
**Solution**: Ensure user exists in appropriate table

### Issue: Admin redirected to customer portal
**Cause**: Admin user not in `admin_users` table or `is_active = false`
**Solution**: Verify admin record exists and is active

### Issue: Cannot access login page
**Cause**: Middleware misconfiguration
**Solution**: Verify `/auth/login` is not in protected routes

### Issue: Session not persisting
**Cause**: Cookie configuration issue
**Solution**: Check Supabase client initialization

---

## Adding New Protected Routes

### 1. Add to Middleware

```typescript
// In middleware.ts
if (pathname.startsWith('/new-route')) {
  if (!user) {
    // redirect to login
  }
  // check role if needed
}
```

### 2. Create Route Group (if needed)

```typescript
// apps/web/app/(new-group)/layout.tsx
export default function NewGroupLayout({ children }) {
  return (
    <>
      <NewNavigation />
      <main>{children}</main>
    </>
  )
}
```

### 3. Add Navigation Link

```typescript
// In appropriate navigation component
<Link href="/new-route">New Route</Link>
```

---

## API Routes

### Login
**POST** `/api/auth/login`
- Validates credentials
- Returns user with role information

### Signup
**POST** `/api/auth/signup`
- Creates new user
- Creates customer record
- Returns success/error

### Logout
**POST** `/api/auth/logout`
- Clears session
- Redirects to homepage

### Password Reset
**POST** `/api/auth/reset-password`
- Sends reset email
- Returns confirmation

---

## Best Practices

1. **Always check auth server-side** - Never trust client-side checks
2. **Use helpers** - Use `getUserRole()` and `requireAdmin()` helpers
3. **Handle errors** - Gracefully handle auth errors
4. **Clear redirects** - Always specify `returnUrl` for login redirects
5. **Test both roles** - Test features as both admin and customer
6. **Secure API routes** - Always verify user in API routes
7. **Log auth events** - Track login/logout for security

---

## Future Enhancements

- [ ] Multi-factor authentication (MFA)
- [ ] OAuth providers (Google, Facebook)
- [ ] Session timeout warnings
- [ ] Role-based permissions system
- [ ] Audit log for admin actions
- [ ] Account lockout after failed attempts
- [ ] Email verification requirement
- [ ] Password strength requirements

---

## Support

For auth-related issues:
1. Check this documentation
2. Verify Supabase configuration
3. Check browser console for errors
4. Review middleware logs
5. Test with known good credentials

---

**Documentation maintained by**: Dev Team
**Last audit**: 2025-10-07
**Next review**: 2025-11-07
