#!/bin/bash

# ===========================================================================
# Database Verification Script
# Checks that all migrations and seed data are properly applied
# ===========================================================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

print_header() {
  echo -e "\n${BLUE}========================================${NC}"
  echo -e "${BLUE}$1${NC}"
  echo -e "${BLUE}========================================${NC}\n"
}

print_success() {
  echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
  echo -e "${RED}❌ $1${NC}"
}

print_warning() {
  echo -e "${YELLOW}⚠️  $1${NC}"
}

# Load environment
if [ ! -f ".env.local" ]; then
  print_error ".env.local not found. Run deployment script first."
  exit 1
fi

source .env.local

print_header "Database Verification"

# Check if Supabase CLI is available
if ! command -v supabase &> /dev/null; then
  print_error "Supabase CLI not found"
  exit 1
fi

# ===========================================================================
# Check Tables
# ===========================================================================

print_header "Checking Tables"

EXPECTED_TABLES=(
  "embeddings"
  "generated_content"
  "ai_operation_costs"
  "ai_processing_queue"
  "ai_model_performance"
  "customers"
  "customer_addresses"
  "customer_sessions"
  "orders"
  "order_items"
  "rentals"
  "rental_items"
  "equipment"
  "equipment_categories"
  "payment_methods"
  "payments"
  "admin_users"
  "leads"
  "blog_posts"
  "notification_queue"
)

TABLES_FOUND=0
TABLES_MISSING=0

for table in "${EXPECTED_TABLES[@]}"; do
  if npx supabase db dump --table "$table" &> /dev/null; then
    print_success "Table exists: $table"
    ((TABLES_FOUND++))
  else
    print_error "Table missing: $table"
    ((TABLES_MISSING++))
  fi
done

echo ""
echo "Tables found: $TABLES_FOUND / ${#EXPECTED_TABLES[@]}"

if [ $TABLES_MISSING -gt 0 ]; then
  print_error "$TABLES_MISSING tables missing"
  echo "Run: npx supabase db push"
  exit 1
else
  print_success "All required tables exist"
fi

# ===========================================================================
# Check Functions
# ===========================================================================

print_header "Checking Functions"

EXPECTED_FUNCTIONS=(
  "calculate_order_total"
  "check_rental_availability"
  "get_customer_price"
  "calculate_rental_cost"
  "calculate_customer_ltv"
  "get_customer_engagement_score"
  "search_equipment"
  "queue_customer_notification"
)

echo "Expected functions: ${#EXPECTED_FUNCTIONS[@]}"
print_warning "Manual verification recommended in Supabase Dashboard"

# ===========================================================================
# Check Seed Data
# ===========================================================================

print_header "Checking Seed Data"

# This would require actual database queries
# For now, provide instructions
echo "To verify seed data, run these SQL queries in Supabase SQL Editor:"
echo ""
echo "SELECT COUNT(*) FROM admin_users;    -- Expected: 3"
echo "SELECT COUNT(*) FROM customers;      -- Expected: 7"
echo "SELECT COUNT(*) FROM equipment;      -- Expected: 18"
echo "SELECT COUNT(*) FROM orders;         -- Expected: 2"
echo ""

# ===========================================================================
# Check RLS
# ===========================================================================

print_header "Checking RLS Status"

echo "RLS should be enabled on all tables."
echo "Verify in Supabase Dashboard → Authentication → Policies"
echo ""

# ===========================================================================
# Summary
# ===========================================================================

print_header "Verification Summary"

if [ $TABLES_MISSING -eq 0 ]; then
  print_success "Database structure verified!"
  echo ""
  echo "Manual checks recommended:"
  echo "  1. Verify seed data counts (run SQL queries above)"
  echo "  2. Check RLS policies in Supabase Dashboard"
  echo "  3. Test API endpoints"
  echo ""
  exit 0
else
  print_error "Database verification failed"
  echo "Fix issues and run again"
  exit 1
fi
