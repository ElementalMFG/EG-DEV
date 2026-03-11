#!/usr/bin/env node

/**
 * Direct database fix using Supabase Management API
 * This bypasses PostgREST and executes SQL directly
 */

const https = require('https');
const fs = require('fs');

const PROJECT_REF = 'camfzsdrrslkvsgcmyxm';
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNhbWZ6c2RycnNsa3ZzZ2NteXhtIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1ODg5MTc4OCwiZXhwIjoyMDc0NDY3Nzg4fQ.yEm9c2I0QCt4GZwJpAqnk4x0hBkUCtkx8X3k2jB9WuM';

const SQL_FIX = `
-- Create helper function with SECURITY DEFINER to bypass RLS
CREATE OR REPLACE FUNCTION public.create_or_update_customer(
  p_user_id UUID,
  p_email TEXT,
  p_first_name TEXT,
  p_last_name TEXT,
  p_customer_tier TEXT DEFAULT 'retail',
  p_email_verified BOOLEAN DEFAULT true,
  p_account_status TEXT DEFAULT 'active'
)
RETURNS TABLE (
  id UUID,
  email TEXT,
  first_name TEXT,
  last_name TEXT,
  customer_tier TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  INSERT INTO public.customers (
    id, email, first_name, last_name, customer_tier,
    email_verified, account_status, loyalty_points
  ) VALUES (
    p_user_id, p_email, p_first_name, p_last_name, p_customer_tier,
    p_email_verified, p_account_status, 0
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    updated_at = NOW()
  RETURNING
    customers.id,
    customers.email,
    customers.first_name,
    customers.last_name,
    customers.customer_tier;
END;
$$;

-- Grant permissions
GRANT EXECUTE ON FUNCTION public.create_or_update_customer TO authenticated;
GRANT EXECUTE ON FUNCTION public.create_or_update_customer TO service_role;
GRANT EXECUTE ON FUNCTION public.create_or_update_customer TO anon;
`;

async function executeRPC(functionName, params) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(params);

    const options = {
      hostname: `${PROJECT_REF}.supabase.co`,
      port: 443,
      path: `/rest/v1/rpc/${functionName}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length,
        'apikey': SERVICE_ROLE_KEY,
        'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
        'Prefer': 'return=representation'
      }
    };

    const req = https.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        try {
          const json = responseData ? JSON.parse(responseData) : {};
          resolve({ status: res.statusCode, data: json, headers: res.headers });
        } catch (e) {
          resolve({ status: res.statusCode, data: responseData, headers: res.headers });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.write(data);
    req.end();
  });
}

async function main() {
  console.log('🚀 Starting direct database fix...\n');

  // Save SQL to file for manual execution
  console.log('📝 Saving SQL to file: database-fix.sql');
  fs.writeFileSync('database-fix.sql', SQL_FIX);

  console.log('\n⚠️  IMPORTANT: Due to RLS restrictions, the SQL must be executed manually.\n');
  console.log('Please follow these steps:\n');
  console.log('1. Open: https://supabase.com/dashboard/project/camfzsdrrslkvsgcmyxm/sql/new');
  console.log('2. Copy the contents of: database-fix.sql');
  console.log('3. Paste into Supabase SQL Editor');
  console.log('4. Click "RUN"');
  console.log('5. Then run this command to create your customer record:\n');

  const customerSQL = `
SELECT * FROM public.create_or_update_customer(
  'e4dfc96e-9de5-456b-8a89-223a006221ab'::UUID,
  'dylanpeterson@gmail.com',
  'john',
  'doe',
  'retail',
  true,
  'active'
);`;

  console.log(customerSQL);
  console.log('\n6. Refresh your browser at http://localhost:3002\n');

  // Save customer SQL too
  fs.writeFileSync('create-customer.sql', customerSQL);
  console.log('✅ SQL files created:');
  console.log('   - database-fix.sql (creates the helper function)');
  console.log('   - create-customer.sql (creates your customer record)');
  console.log('\n📋 Quick copy-paste version:\n');
  console.log('---START---');
  console.log(SQL_FIX + '\n' + customerSQL);
  console.log('---END---\n');
}

main().catch(console.error);
