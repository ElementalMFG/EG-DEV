# Admin Account Setup Guide

## Default Admin Credentials

**Email**: `admin@egsound.com`
**Password**: `Admin123!@#`
**Role**: `super_admin`

⚠️ **SECURITY WARNING**: Change the default password immediately after first login in production environments!

---

## Setup Methods

### Method 1: Using Supabase Dashboard (Recommended)

This is the easiest method when you don't have direct database access or the seed script can't connect.

#### Step 1: Create Auth User

1. Go to your Supabase Project Dashboard
2. Navigate to: **Authentication** → **Users**
3. Click **Add User** (or **Invite**)
4. Fill in the form:
   - **Email**: `admin@egsound.com`
   - **Password**: `Admin123!@#`
   - **Auto Confirm User**: ✅ Yes (check this box)
   - **Email Confirm**: ✅ Yes (check this box)
5. Click **Create User**
6. **IMPORTANT**: Copy the User ID (UUID) that appears - you'll need it in Step 2

#### Step 2: Create Admin User Record

1. Navigate to: **SQL Editor** in your Supabase Dashboard
2. Open the file: `scripts/seed-admin.sql`
3. Copy the INSERT statement from the SQL file
4. **Replace** `'USER_ID_HERE'` with the UUID you copied in Step 1
5. Run the SQL query
6. Verify the admin account was created by running the SELECT query at the bottom

---

### Method 2: Using Seed Script (For Local Development)

Use this method when you have network access to Supabase.

#### Prerequisites

- Node.js installed
- Environment variables configured in `.env.local`
- `SUPABASE_SERVICE_ROLE_KEY` must be set

#### Run the Script

```bash
npx tsx scripts/seed-admin.ts
```

#### Expected Output

```
🌱 Seeding default admin account...

✅ Auth user created
   User ID: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx

✅ Admin user record created

🎉 Default admin account created successfully!

📝 Default Credentials:
   Email: admin@egsound.com
   Password: Admin123!@#
   Role: super_admin

⚠️  SECURITY WARNING:
   Change the default password immediately in production!
   Enable two-factor authentication for enhanced security.

✅ Seed script completed
```

---

### Method 3: Manual SQL Query (Advanced)

If you have direct SQL access to your database:

```sql
-- First, create the auth user via Supabase Dashboard (Authentication → Users)
-- Then get the user ID:
SELECT id FROM auth.users WHERE email = 'admin@egsound.com';

-- Use that ID in this INSERT:
INSERT INTO admin_users (
  id,
  email,
  first_name,
  last_name,
  role,
  department,
  job_title,
  is_active,
  email_verified,
  email_notifications,
  theme_preference,
  access_level
) VALUES (
  'USER_ID_FROM_ABOVE_QUERY',
  'admin@egsound.com',
  'System',
  'Administrator',
  'super_admin',
  'IT',
  'System Administrator',
  true,
  true,
  true,
  'dark',
  100
);
```

---

## Logging In

### Via Web Interface

1. Navigate to `/login` in your application
2. Enter credentials:
   - Email: `admin@egsound.com`
   - Password: `Admin123!@#`
3. You'll be redirected to the admin dashboard

### Via API (Testing)

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@egsound.com",
    "password": "Admin123!@#"
  }'
```

---

## Admin Permissions

The default admin account has:

- **Role**: `super_admin`
- **Access Level**: 100 (maximum)
- **Permissions**: Full access to all features
- **API Access**: Enabled
- **Department**: IT
- **Job Title**: System Administrator

---

## Security Best Practices

### 1. Change Default Password

After first login, immediately change the password:

1. Go to **Profile** → **Security**
2. Click **Change Password**
3. Enter a strong password (minimum 12 characters, mix of uppercase, lowercase, numbers, symbols)

### 2. Enable Two-Factor Authentication

1. Go to **Profile** → **Security**
2. Click **Enable 2FA**
3. Scan QR code with authenticator app (Google Authenticator, Authy, etc.)
4. Enter verification code
5. Save backup codes securely

### 3. Review Admin Audit Logs

Regularly check admin activity:

1. Go to **Admin** → **Audit Logs**
2. Review recent admin actions
3. Look for suspicious activity

### 4. Create Individual Admin Accounts

- Don't share the default admin account
- Create individual admin accounts for each team member
- Use the default admin only for system tasks
- Assign appropriate roles (not everyone needs super_admin)

---

## Troubleshooting

### "Email already exists"

If you get this error when creating the admin user:

```sql
-- Check if user exists
SELECT id, email, role FROM admin_users WHERE email = 'admin@egsound.com';

-- If it exists but you need to reset it:
UPDATE admin_users
SET is_active = true,
    role = 'super_admin',
    updated_at = now()
WHERE email = 'admin@egsound.com';
```

### "User not found" when logging in

The auth user might not be confirmed:

1. Go to: **Authentication** → **Users**
2. Find `admin@egsound.com`
3. Click on the user
4. Click **Confirm email** if not already confirmed

### Can't access admin dashboard after login

Check the user's role:

```sql
-- Verify role is set correctly
SELECT id, email, role, is_active FROM admin_users
WHERE email = 'admin@egsound.com';

-- Update role if needed
UPDATE admin_users
SET role = 'super_admin',
    is_active = true
WHERE email = 'admin@egsound.com';
```

---

## Additional Admin Accounts

To create additional admin accounts:

### Via Signup Form (Recommended)

1. Create account via signup form at `/signup`
2. Use SQL to upgrade to admin:

```sql
-- Get the customer's user ID
SELECT id FROM customers WHERE email = 'newadmin@example.com';

-- Create admin_users record
INSERT INTO admin_users (
  id,
  email,
  first_name,
  last_name,
  role,
  department,
  job_title,
  is_active,
  email_verified
)
SELECT
  id,
  email,
  first_name,
  last_name,
  'admin', -- or 'super_admin', 'manager', etc.
  'Sales', -- department
  'Sales Manager',
  true,
  email_verified
FROM customers
WHERE email = 'newadmin@example.com';
```

### Admin Roles

Available roles (in order of permissions):

1. **super_admin** - Full system access, can manage all admins
2. **admin** - Full operational access, cannot manage super_admins
3. **manager** - Department management, limited admin access
4. **support** - Customer support access, read-only for most areas
5. **viewer** - Read-only access to dashboards and reports

---

## Related Documentation

- [Database Schema](./PROGRESS-TRACKER.md) - Full database structure
- [Authentication Flow](./app/api/auth/README.md) - Auth implementation details
- [Admin Features Roadmap](./NEXT-PRIORITY-ROADMAP.md) - Upcoming admin features

---

**Status**: ✅ Setup Complete
**Last Updated**: 2025-10-18
**Version**: 1.0.0
