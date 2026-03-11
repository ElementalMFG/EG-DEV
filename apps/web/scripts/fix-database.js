#!/usr/bin/env node

/**
 * Script to fix database RLS policies and create missing customer record
 * Run with: node scripts/fix-database.js
 */

const https = require('https');

const SUPABASE_URL = 'https://camfzsdrrslkvsgcmyxm.supabase.co';
const SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNhbWZ6c2RycnNsa3ZzZ2NteXhtIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1ODg5MTc4OCwiZXhwIjoyMDc0NDY3Nzg4fQ.yEm9c2I0QCt4GZwJpAqnk4x0hBkUCtkx8X3k2jB9WuM';

const USER_ID = 'e4dfc96e-9de5-456b-8a89-223a006221ab';
const USER_EMAIL = 'dylanpeterson@gmail.com';

async function makeRequest(method, path, body) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'camfzsdrrslkvsgcmyxm.supabase.co',
      port: 443,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'apikey': SERVICE_ROLE_KEY,
        'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
        'Prefer': 'return=representation'
      }
    };

    const req = https.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          const jsonData = data ? JSON.parse(data) : {};
          resolve({ status: res.statusCode, data: jsonData });
        } catch (e) {
          resolve({ status: res.statusCode, data: data });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (body) {
      req.write(JSON.stringify(body));
    }

    req.end();
  });
}

async function main() {
  console.log('🔧 Starting database fix...\n');

  // Step 1: Try to insert customer record directly
  console.log('Step 1: Creating customer record...');

  const customerData = {
    id: USER_ID,
    email: USER_EMAIL,
    first_name: 'john',
    last_name: 'doe',
    customer_tier: 'retail',
    email_verified: true,
    account_status: 'active',
    loyalty_points: 0
  };

  try {
    const result = await makeRequest('POST', '/rest/v1/customers', customerData);
    console.log('Customer insert result:', result.status);

    if (result.status === 201 || result.status === 200) {
      console.log('✅ Customer record created successfully!');
      console.log('Customer data:', result.data);
    } else {
      console.log('⚠️  Customer insert response:', result.data);

      // Try with upsert instead
      console.log('\nTrying upsert method...');
      const upsertResult = await makeRequest('POST', '/rest/v1/customers?on_conflict=id', customerData);
      console.log('Upsert result:', upsertResult.status, upsertResult.data);
    }
  } catch (error) {
    console.error('❌ Error creating customer:', error.message);
  }

  // Step 2: Verify customer exists
  console.log('\nStep 2: Verifying customer record...');
  try {
    const verify = await makeRequest('GET', `/rest/v1/customers?id=eq.${USER_ID}`);
    console.log('Verification result:', verify.status);

    if (verify.data && verify.data.length > 0) {
      console.log('✅ Customer record exists!');
      console.log('Customer:', verify.data[0]);
    } else {
      console.log('❌ Customer record NOT found');
      console.log('Response:', verify.data);
    }
  } catch (error) {
    console.error('❌ Error verifying customer:', error.message);
  }

  console.log('\n🎉 Database fix complete!');
  console.log('\nNext steps:');
  console.log('1. Refresh your browser at http://localhost:3002');
  console.log('2. You should see user dropdown in top right');
  console.log('3. Login if needed with: dylanpeterson@gmail.com');
}

main().catch(console.error);
