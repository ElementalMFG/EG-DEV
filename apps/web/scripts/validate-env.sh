#!/bin/bash

# ===========================================================================
# Environment Variables Validation Script
# Checks that all required environment variables are set
# ===========================================================================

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

print_info() {
  echo -e "${BLUE}ℹ️  $1${NC}"
}

# ===========================================================================
# Load Environment
# ===========================================================================

ENV_FILE="${1:-.env.local}"

if [ ! -f "$ENV_FILE" ]; then
  print_error "Environment file not found: $ENV_FILE"
  exit 1
fi

print_header "Environment Validation"
print_info "Checking: $ENV_FILE"

source "$ENV_FILE"

ERRORS=0
WARNINGS=0

# ===========================================================================
# Check Required Variables
# ===========================================================================

check_var() {
  local var_name=$1
  local var_value=${!var_name}
  local is_required=$2
  local pattern=$3

  if [ -z "$var_value" ]; then
    if [ "$is_required" = "true" ]; then
      print_error "$var_name is not set"
      ((ERRORS++))
    else
      print_warning "$var_name is not set (optional)"
      ((WARNINGS++))
    fi
    return 1
  fi

  # Check pattern if provided
  if [ -n "$pattern" ] && [[ ! $var_value =~ $pattern ]]; then
    print_error "$var_name has invalid format"
    ((ERRORS++))
    return 1
  fi

  # Mask sensitive values
  if [[ $var_name == *"SECRET"* ]] || [[ $var_name == *"KEY"* ]] || [[ $var_name == *"TOKEN"* ]]; then
    local masked="${var_value:0:10}...${var_value: -4}"
    print_success "$var_name = $masked"
  else
    print_success "$var_name = $var_value"
  fi

  return 0
}

# ===========================================================================
# Supabase Variables
# ===========================================================================

print_header "Supabase Configuration"

check_var "NEXT_PUBLIC_SUPABASE_URL" true "^https://.*\.supabase\.co$"
check_var "NEXT_PUBLIC_SUPABASE_ANON_KEY" true "^eyJ.*"
check_var "SUPABASE_SERVICE_ROLE_KEY" true "^eyJ.*"

# ===========================================================================
# Stripe Variables
# ===========================================================================

print_header "Stripe Configuration"

check_var "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY" true "^pk_"
check_var "STRIPE_SECRET_KEY" true "^sk_"
check_var "STRIPE_WEBHOOK_SECRET" true "^whsec_"

# ===========================================================================
# Email Variables
# ===========================================================================

print_header "Email Configuration"

check_var "EMAIL_PROVIDER" true
check_var "EMAIL_FROM" true "^[^@]+@[^@]+\.[^@]+$"

if [ "$EMAIL_PROVIDER" = "resend" ]; then
  check_var "RESEND_API_KEY" true "^re_"
elif [ "$EMAIL_PROVIDER" = "sendgrid" ]; then
  check_var "SENDGRID_API_KEY" true "^SG\."
else
  print_warning "Unknown EMAIL_PROVIDER: $EMAIL_PROVIDER"
  ((WARNINGS++))
fi

# ===========================================================================
# SMS Variables
# ===========================================================================

print_header "SMS Configuration (Twilio)"

check_var "TWILIO_ACCOUNT_SID" true "^AC"
check_var "TWILIO_AUTH_TOKEN" true
check_var "TWILIO_PHONE_NUMBER" true "^\+1"

# ===========================================================================
# AI Variables
# ===========================================================================

print_header "AI Configuration"

check_var "GOOGLE_AI_API_KEY" true "^AIza"

# ===========================================================================
# App Variables
# ===========================================================================

print_header "Application Configuration"

check_var "NEXT_PUBLIC_APP_URL" true "^https?://"
check_var "NODE_ENV" false
check_var "CRON_SECRET" true

# ===========================================================================
# Summary
# ===========================================================================

print_header "Validation Summary"

TOTAL_CHECKS=$((ERRORS + WARNINGS))
echo "Errors:   $ERRORS"
echo "Warnings: $WARNINGS"
echo ""

if [ $ERRORS -eq 0 ]; then
  print_success "All required environment variables are set!"

  if [ $WARNINGS -gt 0 ]; then
    print_warning "$WARNINGS optional variables not set"
  fi

  echo ""
  print_info "Environment is ready for deployment"
  exit 0
else
  print_error "$ERRORS required variables missing or invalid"
  echo ""
  print_info "Fix the errors above and run again"
  exit 1
fi
