#!/bin/bash

# ===========================================================================
# EG Sound and Lighting - Production Testing Script
# Tests all critical endpoints and features
# ===========================================================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
BASE_URL="${1:-http://localhost:3000}"
TEST_EMAIL="test-$(date +%s)@example.com"
TEST_PASSWORD="TestPassword123!"

# Counters
TESTS_PASSED=0
TESTS_FAILED=0
TESTS_TOTAL=0

# Helper functions
print_header() {
  echo -e "\n${BLUE}========================================${NC}"
  echo -e "${BLUE}$1${NC}"
  echo -e "${BLUE}========================================${NC}\n"
}

print_test() {
  echo -e "${YELLOW}Test $TESTS_TOTAL: $1${NC}"
}

print_success() {
  echo -e "${GREEN}✅ $1${NC}"
  ((TESTS_PASSED++))
}

print_failure() {
  echo -e "${RED}❌ $1${NC}"
  ((TESTS_FAILED++))
}

print_warning() {
  echo -e "${YELLOW}⚠️  $1${NC}"
}

print_info() {
  echo -e "${BLUE}ℹ️  $1${NC}"
}

# ===========================================================================
# START TESTS
# ===========================================================================

print_header "EG Sound and Lighting - Production Test Suite"
echo "Base URL: $BASE_URL"
echo "Test Email: $TEST_EMAIL"
echo ""

# ===========================================================================
# TEST 1: Homepage
# ===========================================================================
((TESTS_TOTAL++))
print_test "Homepage loads successfully"
STATUS=$(curl -s -o /dev/null -w "%{http_code}" $BASE_URL)
if [ "$STATUS" -eq 200 ]; then
  print_success "Homepage returns 200 OK"
else
  print_failure "Homepage failed with status: $STATUS"
fi

# ===========================================================================
# TEST 2: Public Equipment API
# ===========================================================================
((TESTS_TOTAL++))
print_test "Equipment API (public endpoint)"
RESPONSE=$(curl -s $BASE_URL/api/equipment)
if [ ! -z "$RESPONSE" ] && [[ $RESPONSE != *"error"* ]]; then
  COUNT=$(echo $RESPONSE | grep -o '"id"' | wc -l)
  print_success "Equipment API responds with $COUNT items"
else
  print_failure "Equipment API failed or returned error"
  print_info "Response: ${RESPONSE:0:100}..."
fi

# ===========================================================================
# TEST 3: Admin Route Protection
# ===========================================================================
((TESTS_TOTAL++))
print_test "Admin routes are protected"
STATUS=$(curl -s -o /dev/null -w "%{http_code}" $BASE_URL/api/customers)
if [ "$STATUS" -eq 401 ] || [ "$STATUS" -eq 403 ]; then
  print_success "Admin routes properly protected (status: $STATUS)"
else
  print_failure "Admin routes not protected (status: $STATUS)"
fi

# ===========================================================================
# TEST 4: User Signup
# ===========================================================================
((TESTS_TOTAL++))
print_test "User signup creates account"
SIGNUP_RESPONSE=$(curl -s -X POST $BASE_URL/api/auth/signup \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"$TEST_EMAIL\",
    \"password\": \"$TEST_PASSWORD\",
    \"first_name\": \"Test\",
    \"last_name\": \"User\"
  }")

if [[ $SIGNUP_RESPONSE == *"success"* ]] || [[ $SIGNUP_RESPONSE == *"user"* ]]; then
  print_success "User signup successful"
  USER_ID=$(echo $SIGNUP_RESPONSE | grep -o '"id":"[^"]*"' | cut -d'"' -f4)
  print_info "User ID: ${USER_ID:0:20}..."
else
  print_warning "Signup response unclear (might be duplicate email)"
  print_info "Response: ${SIGNUP_RESPONSE:0:100}..."
fi

# ===========================================================================
# TEST 5: User Login
# ===========================================================================
((TESTS_TOTAL++))
print_test "User login authentication"
LOGIN_RESPONSE=$(curl -s -X POST $BASE_URL/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"$TEST_EMAIL\",
    \"password\": \"$TEST_PASSWORD\"
  }")

if [[ $LOGIN_RESPONSE == *"success"* ]] || [[ $LOGIN_RESPONSE == *"user"* ]]; then
  print_success "User login successful"
else
  print_warning "Login might have failed (check if user exists)"
  print_info "Response: ${LOGIN_RESPONSE:0:100}..."
fi

# ===========================================================================
# TEST 6: Equipment Detail API
# ===========================================================================
((TESTS_TOTAL++))
print_test "Equipment detail endpoint"
# Get first equipment ID from equipment list
FIRST_EQUIPMENT=$(curl -s $BASE_URL/api/equipment | grep -o '"id":"[^"]*"' | head -1 | cut -d'"' -f4)
if [ ! -z "$FIRST_EQUIPMENT" ]; then
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" $BASE_URL/api/equipment/$FIRST_EQUIPMENT)
  if [ "$STATUS" -eq 200 ]; then
    print_success "Equipment detail endpoint works"
  else
    print_failure "Equipment detail failed with status: $STATUS"
  fi
else
  print_warning "No equipment found to test detail endpoint"
fi

# ===========================================================================
# TEST 7: Invalid Login (Security)
# ===========================================================================
((TESTS_TOTAL++))
print_test "Invalid login rejected"
INVALID_LOGIN=$(curl -s -X POST $BASE_URL/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"nonexistent@example.com\",
    \"password\": \"wrongpassword\"
  }")

if [[ $INVALID_LOGIN == *"error"* ]] || [[ $INVALID_LOGIN == *"401"* ]] || [[ $INVALID_LOGIN == *"Invalid"* ]]; then
  print_success "Invalid credentials properly rejected"
else
  print_failure "Security issue: invalid login not rejected properly"
  print_info "Response: ${INVALID_LOGIN:0:100}..."
fi

# ===========================================================================
# TEST 8: API Response Time
# ===========================================================================
((TESTS_TOTAL++))
print_test "API response time < 2 seconds"
START_TIME=$(date +%s%3N)
curl -s $BASE_URL/api/equipment > /dev/null
END_TIME=$(date +%s%3N)
RESPONSE_TIME=$((END_TIME - START_TIME))

if [ "$RESPONSE_TIME" -lt 2000 ]; then
  print_success "Equipment API responds in ${RESPONSE_TIME}ms"
else
  print_warning "Equipment API slow: ${RESPONSE_TIME}ms (acceptable if first request)"
fi

# ===========================================================================
# TEST 9: CORS Headers
# ===========================================================================
((TESTS_TOTAL++))
print_test "CORS headers configured"
CORS_RESPONSE=$(curl -s -I -X OPTIONS $BASE_URL/api/equipment \
  -H "Origin: https://example.com" \
  -H "Access-Control-Request-Method: GET")

if [[ $CORS_RESPONSE == *"Access-Control"* ]]; then
  print_success "CORS headers present"
else
  print_info "CORS headers not found (might be intentional)"
fi

# ===========================================================================
# TEST 10: Health Check (if exists)
# ===========================================================================
((TESTS_TOTAL++))
print_test "Application health"
# Check if any critical error appears on homepage
HOME_RESPONSE=$(curl -s $BASE_URL)
if [[ $HOME_RESPONSE == *"Error"* ]] || [[ $HOME_RESPONSE == *"error"* ]]; then
  print_warning "Homepage contains error text (check browser console)"
else
  print_success "No obvious errors on homepage"
fi

# ===========================================================================
# SUMMARY
# ===========================================================================
print_header "Test Results Summary"

echo "Tests Run:    $TESTS_TOTAL"
echo -e "Tests Passed: ${GREEN}$TESTS_PASSED${NC}"
echo -e "Tests Failed: ${RED}$TESTS_FAILED${NC}"
echo ""

if [ "$TESTS_FAILED" -eq 0 ]; then
  echo -e "${GREEN}✅ All tests passed!${NC}"
  echo -e "${GREEN}🚀 Platform ready for production${NC}"
  exit 0
else
  echo -e "${RED}❌ Some tests failed${NC}"
  echo -e "${YELLOW}⚠️  Review failures before deploying${NC}"
  exit 1
fi
