# 🔍 Authentication System - Complete Audit & Fix Plan

## Issues Identified

### 1. ❌ Supabase Client Not Persisting Auth State
**Problem**: The `AuthProvider` uses the client-side Supabase client, but the auth session isn't being properly maintained between page loads.

**Evidence**:
- Browser shows "Sign In" / "Get Started" even after successful login
- Dashboard loads (meaning server-side auth works via cookies)
- Navigation doesn't show user dropdown (meaning client-side auth state is lost)

**Root Cause**: Client-side Supabase client needs to load the session from cookies/localStorage on initialization.

### 2. ❌ RLS Policy Prevents Client-Side Customer Fetch
**Problem**: The policy `Customers can view own profile` requires `auth.uid() = id`, but the client-side fetch fails because the user's JWT isn't being sent.

**Evidence**:
```bash
# Test with anon key only (what client is doing):
curl with anon key → returns []

# Test with service role (what works):
curl with service_role → returns customer data
```

**Root Cause**: Supabase client isn't automatically attaching the user's access token to requests.

### 3. ⚠️ Duplicate/Conflicting Supabase Client Exports
**Files**:
- `/lib/supabase/client.ts` - Has `createServerClient()` using SERVICE_ROLE (❌ WRONG)
- `/lib/supabase/server.ts` - Has proper `createServerClient()` using SSR with cookies (✅ CORRECT)

**Problem**: Imports are inconsistent across the codebase.

## Fix Plan

### Step 1: Fix Supabase Client Initialization
The client needs to:
1. Check for existing session in localStorage/cookies on mount
2. Automatically refresh tokens
3. Properly set auth headers on all requests

### Step 2: Fix AuthProvider Session Loading
The `AuthProvider` needs to:
1. Wait for Supabase to fully initialize before fetching customer
2. Use `supabase.auth.getUser()` instead of just `getSession()` (more secure)
3. Ensure the session is loaded before making customer queries

### Step 3: Add Anon Policy for Public Access (Optional)
If we want customer data accessible without auth (not recommended), we'd need:
```sql
CREATE POLICY "Public read for own data" ON customers
  FOR SELECT TO anon
  USING (auth.uid() = id);
```

But this is already handled by the `authenticated` role policy.

### Step 4: Clean Up Supabase Imports
- Remove `createServerClient` from `/lib/supabase/client.ts`
- Ensure all server-side code imports from `/lib/supabase/server.ts`
- Ensure all client-side code uses `/lib/supabase/client.ts`

## Implementation

### Fix 1: Update Supabase Client
