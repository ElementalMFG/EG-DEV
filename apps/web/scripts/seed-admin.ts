/**
 * Seed Script: Create Default Admin Account
 *
 * This script creates a default admin account for development and testing.
 *
 * Usage:
 *   npx tsx scripts/seed-admin.ts
 *
 * Default Credentials:
 *   Email: admin@egsound.com
 *   Password: Admin123!@#
 *   Role: super_admin
 */

import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database'
import * as dotenv from 'dotenv'
import * as path from 'path'

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') })

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Missing required environment variables')
  console.error('   Required: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY')
  process.exit(1)
}

const supabase = createClient<Database>(
  SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
)

const DEFAULT_ADMIN = {
  email: 'admin@egsound.com',
  password: 'Admin123!@#',
  firstName: 'System',
  lastName: 'Administrator',
  role: 'super_admin',
  department: 'IT',
  jobTitle: 'System Administrator',
}

async function seedAdminAccount() {
  console.log('🌱 Seeding default admin account...\n')

  try {
    // Check if admin already exists
    const { data: existingAdmin } = await supabase
      .from('admin_users')
      .select('id, email')
      .eq('email', DEFAULT_ADMIN.email)
      .single()

    if (existingAdmin) {
      console.log('✅ Admin account already exists')
      console.log(`   Email: ${existingAdmin.email}`)
      console.log(`   ID: ${existingAdmin.id}`)
      console.log('\n📝 Default Credentials:')
      console.log(`   Email: ${DEFAULT_ADMIN.email}`)
      console.log(`   Password: ${DEFAULT_ADMIN.password}`)
      return
    }

    // Create auth user with service role
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: DEFAULT_ADMIN.email,
      password: DEFAULT_ADMIN.password,
      email_confirm: true,
      user_metadata: {
        first_name: DEFAULT_ADMIN.firstName,
        last_name: DEFAULT_ADMIN.lastName,
        role: DEFAULT_ADMIN.role,
      },
    })

    if (authError) {
      console.error('❌ Failed to create auth user:', authError.message)
      process.exit(1)
    }

    if (!authData.user) {
      console.error('❌ No user returned from auth.createUser')
      process.exit(1)
    }

    console.log('✅ Auth user created')
    console.log(`   User ID: ${authData.user.id}`)

    // Create admin user record
    const { error: adminError } = await supabase.from('admin_users').insert({
      id: authData.user.id,
      email: DEFAULT_ADMIN.email,
      first_name: DEFAULT_ADMIN.firstName,
      last_name: DEFAULT_ADMIN.lastName,
      role: DEFAULT_ADMIN.role,
      department: DEFAULT_ADMIN.department,
      job_title: DEFAULT_ADMIN.jobTitle,
      is_active: true,
      email_verified: true,
      email_notifications: true,
      sms_notifications: false,
      desktop_notifications: true,
      two_factor_enabled: false,
      theme_preference: 'dark',
      language: 'en',
      timezone: 'America/New_York',
      date_format: 'MM/DD/YYYY',
      access_level: 100, // Maximum access level
      api_access_enabled: true,
      employment_status: 'active',
    })

    if (adminError) {
      console.error('❌ Failed to create admin user record:', adminError.message)
      // Try to clean up auth user
      await supabase.auth.admin.deleteUser(authData.user.id)
      process.exit(1)
    }

    console.log('✅ Admin user record created')
    console.log('\n🎉 Default admin account created successfully!\n')
    console.log('📝 Default Credentials:')
    console.log(`   Email: ${DEFAULT_ADMIN.email}`)
    console.log(`   Password: ${DEFAULT_ADMIN.password}`)
    console.log(`   Role: ${DEFAULT_ADMIN.role}`)
    console.log('\n⚠️  SECURITY WARNING:')
    console.log('   Change the default password immediately in production!')
    console.log('   Enable two-factor authentication for enhanced security.')

  } catch (error) {
    console.error('❌ Unexpected error:', error)
    process.exit(1)
  }
}

// Run the seed script
seedAdminAccount()
  .then(() => {
    console.log('\n✅ Seed script completed')
    process.exit(0)
  })
  .catch((error) => {
    console.error('\n❌ Seed script failed:', error)
    process.exit(1)
  })
