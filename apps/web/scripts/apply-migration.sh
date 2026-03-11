#!/bin/bash

# Apply the migration SQL to Supabase
# This creates the helper function that can bypass RLS

SUPABASE_URL="https://camfzsdrrslkvsgcmyxm.supabase.co"
SERVICE_ROLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNhbWZ6c2RycnNsa3ZzZ2NteXhtIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1ODg5MTc4OCwiZXhwIjoyMDc0NDY3Nzg4fQ.yEm9c2I0QCt4GZwJpAqnk4x0hBkUCtkx8X3k2jB9WuM"

echo "📝 Reading migration SQL..."
SQL_CONTENT=$(cat supabase/migrations/20251020000002_create_customer_helper.sql)

echo "🚀 Executing migration via Supabase..."

# Try using the query RPC endpoint
curl -X POST "${SUPABASE_URL}/rest/v1/rpc/exec_sql" \
  -H "apikey: ${SERVICE_ROLE_KEY}" \
  -H "Authorization: Bearer ${SERVICE_ROLE_KEY}" \
  -H "Content-Type: application/json" \
  -d "{\"query\": $(echo "$SQL_CONTENT" | jq -Rs .)}"

echo ""
echo "✅ Migration execution attempted"
echo ""
echo "Now calling the function to create customer record..."

# Call the new function
curl -X POST "${SUPABASE_URL}/rest/v1/rpc/create_or_update_customer" \
  -H "apikey: ${SERVICE_ROLE_KEY}" \
  -H "Authorization: Bearer ${SERVICE_ROLE_KEY}" \
  -H "Content-Type: application/json" \
  -H "Prefer: return=representation" \
  -d '{
    "p_user_id": "e4dfc96e-9de5-456b-8a89-223a006221ab",
    "p_email": "dylanpeterson@gmail.com",
    "p_first_name": "john",
    "p_last_name": "doe",
    "p_customer_tier": "retail",
    "p_email_verified": true,
    "p_account_status": "active"
  }'

echo ""
echo "🎉 Done!"
