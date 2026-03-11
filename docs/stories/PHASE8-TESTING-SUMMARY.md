# Phase 8: Comprehensive Testing - Story Summary

## Overview
Phase 8 implements comprehensive testing across all layers: unit, integration, E2E, performance, and security. Total: 7 stories.

## Prerequisites
- All features implemented (Phases 1-7)
- Testing infrastructure setup
- CI/CD pipeline configured

## Testing Strategy

### Test Coverage Goals
- **Unit Tests**: >80% coverage for critical business logic
- **Integration Tests**: All API routes and database operations
- **E2E Tests**: All critical user flows
- **Performance Tests**: <3s AI responses, <2s page loads
- **Security Tests**: No critical vulnerabilities

---

## Story List

### PHASE8.1: Setup Testing Infrastructure
**Priority**: P0 - Foundation for all testing

**Description**:
Configure testing tools and frameworks.

**Testing Tools**:

**Unit & Integration Tests**:
- **Vitest** - Fast, Vite-native test runner
- **Testing Library** - React component testing
- **MSW** (Mock Service Worker) - API mocking

**E2E Tests**:
- **Playwright** - Cross-browser E2E testing
- Multiple browsers (Chromium, Firefox, WebKit)

**Performance Tests**:
- **Lighthouse CI** - Performance audits
- **k6** or **Artillery** - Load testing

**Code Quality**:
- **ESLint** - Linting
- **Prettier** - Code formatting
- **TypeScript** - Type checking

**Files to Create**:
```
tests/
├── setup.ts                    # Test setup/config
├── helpers/                    # Test utilities
│   ├── db-helpers.ts          # Database test helpers
│   ├── auth-helpers.ts        # Auth mocking
│   └── fixtures.ts            # Test data
├── unit/                      # Unit tests
├── integration/               # Integration tests
└── e2e/                       # E2E tests
```

**Configuration Files**:
- `vitest.config.ts` - Vitest config
- `playwright.config.ts` - Playwright config
- `.github/workflows/test.yml` - CI testing workflow

**Test Database**:
- Separate Supabase project for testing
- Or local Supabase instance (Docker)
- Seed data for consistent tests

**Acceptance Criteria**:
- All tools installed and configured
- Test commands work (`npm run test`, `npm run test:e2e`)
- CI pipeline runs tests on PR
- Test database configured
- Coverage reports generated

---

### PHASE8.2: Unit Tests - Business Logic
**Priority**: P0 - Core logic validation

**Description**:
Test all business logic functions and utilities.

**Test Coverage**:

**Pricing Logic**:
- `lib/pricing/calculate-rental-price.ts`
  - Base rate calculation
  - Tier discounts
  - Demand adjustment
  - Bulk discounts
  - Edge cases (same-day, long-term)

**Inventory Logic**:
- `lib/inventory/availability.ts`
  - Real-time availability checks
  - Reservation locks
  - Conflict detection

**Quote Logic**:
- `lib/quotes/generate.ts`
  - Quote calculations
  - Line item totals
  - Tax calculations
  - Discount applications

**Cart Logic**:
- `stores/cart-store.ts`
  - Add/remove items
  - Quantity updates
  - Total calculations
  - Rental date updates

**Utilities**:
- `lib/utils/dates.ts` - Date calculations
- `lib/utils/currency.ts` - Currency formatting
- `lib/utils/validation.ts` - Form validation

**Example Test**:
```typescript
import { describe, it, expect } from 'vitest'
import { calculateRentalPrice } from '@/lib/pricing/calculate-rental-price'

describe('calculateRentalPrice', () => {
  it('calculates daily rate correctly', () => {
    const result = calculateRentalPrice({
      equipment: { dailyRate: 100, weeklyRate: 500 },
      startDate: new Date('2025-01-01'),
      endDate: new Date('2025-01-04'),
      customerTier: 'basic'
    })
    expect(result).toBe(400) // 4 days * $100
  })

  it('applies tier discount', () => {
    const result = calculateRentalPrice({
      equipment: { dailyRate: 100, weeklyRate: 500 },
      startDate: new Date('2025-01-01'),
      endDate: new Date('2025-01-04'),
      customerTier: 'premium' // 10% discount
    })
    expect(result).toBe(360) // $400 - 10%
  })
})
```

**Acceptance Criteria**:
- >80% coverage for pricing logic
- >80% coverage for inventory logic
- >80% coverage for utilities
- All edge cases tested
- Tests run fast (<1s)

---

### PHASE8.3: Integration Tests - API Routes & Database
**Priority**: P0 - API validation

**Description**:
Test all API routes and database operations.

**Test Coverage**:

**API Routes**:
```
tests/integration/api/
├── auth/
│   ├── login.test.ts
│   ├── register.test.ts
│   └── logout.test.ts
├── orders/
│   ├── create-order.test.ts
│   ├── get-orders.test.ts
│   └── update-order.test.ts
├── rentals/
│   ├── create-rental.test.ts
│   ├── get-rentals.test.ts
│   └── extend-rental.test.ts
├── quotes/
│   ├── create-quote.test.ts
│   └── accept-quote.test.ts
└── equipment/
    ├── search.test.ts
    └── availability.test.ts
```

**Database Operations**:
- CRUD operations for all tables
- Query performance
- RLS policies (Row Level Security)
- Triggers and functions

**Example Test**:
```typescript
import { describe, it, expect, beforeEach } from 'vitest'
import { createClient } from '@supabase/supabase-js'

describe('POST /api/orders', () => {
  let supabase: any

  beforeEach(async () => {
    supabase = createClient(/* test db */)
    await cleanDatabase()
  })

  it('creates order successfully', async () => {
    const response = await fetch('/api/orders', {
      method: 'POST',
      body: JSON.stringify({
        customerId: 'test-123',
        items: [{ equipmentId: 'eq-1', quantity: 1 }],
        total: 100
      })
    })

    expect(response.status).toBe(201)
    const data = await response.json()
    expect(data.order.id).toBeDefined()

    // Verify database
    const { data: order } = await supabase
      .from('orders')
      .select('*')
      .eq('id', data.order.id)
      .single()

    expect(order.total).toBe(100)
  })

  it('returns 400 for invalid data', async () => {
    const response = await fetch('/api/orders', {
      method: 'POST',
      body: JSON.stringify({ invalid: 'data' })
    })

    expect(response.status).toBe(400)
  })
})
```

**Acceptance Criteria**:
- All API routes tested
- Success and error cases covered
- Database operations verified
- RLS policies tested
- Authentication/authorization tested
- Response formats validated

---

### PHASE8.4: E2E Tests - Critical User Flows
**Priority**: P0 - User experience validation

**Description**:
Test complete user journeys from start to finish.

**Critical Flows to Test**:

**1. Customer Registration & First Order**:
```typescript
test('new customer can register and place order', async ({ page }) => {
  // 1. Visit homepage
  await page.goto('/')

  // 2. Navigate to equipment page
  await page.click('text=View Equipment')

  // 3. Add item to cart
  await page.click('[data-testid="add-to-cart-eq-1"]')

  // 4. Go to checkout
  await page.click('[data-testid="cart-icon"]')
  await page.click('text=Checkout')

  // 5. Register account
  await page.fill('[name="email"]', 'test@example.com')
  await page.fill('[name="password"]', 'Test1234!')
  await page.click('text=Create Account')

  // 6. Complete checkout
  await page.fill('[name="address"]', '123 Test St')
  await page.fill('[data-testid="stripe-card"]', '4242424242424242')
  await page.click('text=Place Order')

  // 7. Verify confirmation
  await expect(page.locator('text=Order Confirmed')).toBeVisible()
})
```

**2. Rental Booking Flow**:
- Browse equipment
- Select rental dates
- Add to cart
- Checkout as logged-in user
- Verify booking confirmation

**3. Quote Request Flow**:
- Navigate to contact/quote page
- Fill quote request form
- Submit
- Verify quote appears in customer dashboard
- Admin approves quote
- Customer accepts quote
- Quote converts to order

**4. Admin Approval Flow**:
- AI generates content (blog post)
- Content appears in approval queue
- Admin reviews and approves
- Content publishes to blog

**5. Customer Support Flow**:
- Customer submits support ticket
- Ticket appears in admin dashboard
- Admin responds
- Customer sees response
- Ticket resolved

**Flows to Test**:
```
tests/e2e/
├── customer-registration.spec.ts
├── equipment-rental.spec.ts
├── equipment-purchase.spec.ts
├── quote-request.spec.ts
├── customer-portal.spec.ts
├── admin-approval.spec.ts
├── social-posting.spec.ts
└── payment-processing.spec.ts
```

**Acceptance Criteria**:
- All critical flows tested
- Tests run in multiple browsers
- Tests include authentication
- Visual regression testing (screenshots)
- Tests pass consistently (no flakiness)
- Parallel execution works

---

### PHASE8.5: Performance Testing
**Priority**: P1 - Speed and scale validation

**Description**:
Test performance under load and optimize bottlenecks.

**Performance Tests**:

**Page Load Performance**:
- Lighthouse CI audits on all pages
- Target: >90 performance score
- Core Web Vitals:
  - LCP (Largest Contentful Paint) <2.5s
  - FID (First Input Delay) <100ms
  - CLS (Cumulative Layout Shift) <0.1

**API Response Times**:
- All API endpoints <500ms
- AI flow responses <3s
- Database queries <100ms

**Load Testing**:
```typescript
// k6 load test example
import http from 'k6/http'
import { check } from 'k6'

export const options = {
  stages: [
    { duration: '1m', target: 50 },  // Ramp up to 50 users
    { duration: '3m', target: 50 },  // Stay at 50 users
    { duration: '1m', target: 100 }, // Ramp up to 100
    { duration: '3m', target: 100 }, // Stay at 100
    { duration: '1m', target: 0 },   // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests <500ms
    http_req_failed: ['rate<0.01'],   // <1% failure rate
  },
}

export default function () {
  const res = http.get('https://egsoundlighting.com/api/equipment')
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time <500ms': (r) => r.timings.duration < 500,
  })
}
```

**Database Performance**:
- Query profiling (identify slow queries)
- Index optimization
- Connection pooling verification

**Caching Tests**:
- CDN cache hit rates
- API cache effectiveness
- Static asset caching

**Acceptance Criteria**:
- Lighthouse scores >90 on all pages
- API endpoints meet <500ms target
- AI flows <3s response time
- Load tests pass (100 concurrent users)
- No memory leaks
- Database queries optimized

---

### PHASE8.6: Security Testing
**Priority**: P0 - Protect against vulnerabilities

**Description**:
Test security measures and identify vulnerabilities.

**Security Tests**:

**Authentication & Authorization**:
- Unauthenticated access blocked
- Role-based access enforced (customer vs admin)
- Session management secure
- Token expiration works
- Password reset secure

**SQL Injection**:
- Test all inputs for SQL injection
- Verify parameterized queries

**XSS (Cross-Site Scripting)**:
- Test input fields for XSS
- Verify output encoding

**CSRF (Cross-Site Request Forgery)**:
- Verify CSRF tokens on forms
- Test CSRF protection

**RLS (Row Level Security)**:
- Customers can't see other customers' data
- Admins have appropriate access
- Test RLS policies on all tables

**API Security**:
- Rate limiting works
- Input validation enforced
- Error messages don't leak sensitive info

**Dependency Vulnerabilities**:
- Run `npm audit`
- Check for known vulnerabilities
- Update dependencies

**Environment Variables**:
- No secrets in client-side code
- Environment variables properly secured

**Example Security Test**:
```typescript
test('customer cannot access other customer data', async () => {
  // Login as customer 1
  const customer1 = await loginAs('customer1@test.com')

  // Try to access customer 2's orders
  const response = await fetch('/api/orders?customerId=customer2', {
    headers: { Authorization: `Bearer ${customer1.token}` }
  })

  // Should be denied
  expect(response.status).toBe(403)
})
```

**Tools**:
- **npm audit** - Dependency vulnerabilities
- **OWASP ZAP** - Penetration testing
- **Snyk** - Security scanning

**Acceptance Criteria**:
- No critical vulnerabilities found
- All inputs validated and sanitized
- Authentication secure
- Authorization enforced
- RLS policies working
- Rate limiting effective
- Secrets properly secured
- npm audit shows no high/critical issues

---

### PHASE8.7: Accessibility Testing
**Priority**: P1 - Inclusive design

**Description**:
Ensure platform is accessible to all users.

**Accessibility Standards**:
- WCAG 2.1 Level AA compliance
- Keyboard navigation
- Screen reader compatible
- Color contrast ratios

**Tests**:

**Automated Testing**:
- **axe-core** - Accessibility audits
- Lighthouse accessibility score >90
- eslint-plugin-jsx-a11y

**Manual Testing**:
- Keyboard-only navigation
- Screen reader testing (NVDA, JAWS)
- Zoom to 200% (responsive)
- Color blindness simulation

**Common Issues to Check**:
- Alt text on all images
- Form labels properly associated
- Heading hierarchy (h1 → h2 → h3)
- Focus indicators visible
- ARIA attributes used correctly
- Color contrast ≥4.5:1 (text)
- Color contrast ≥3:1 (UI components)
- No flashing content

**Example Test**:
```typescript
import { axe, toHaveNoViolations } from 'jest-axe'

expect.extend(toHaveNoViolations)

test('homepage has no accessibility violations', async () => {
  const { container } = render(<HomePage />)
  const results = await axe(container)
  expect(results).toHaveNoViolations()
})
```

**Acceptance Criteria**:
- Lighthouse accessibility score >90
- axe-core reports no violations
- Keyboard navigation works on all pages
- Screen reader announces content correctly
- Color contrast meets WCAG AA
- Focus management proper
- Forms accessible

---

## Testing CI/CD Pipeline

### GitHub Actions Workflow
```yaml
name: Test Suite

on:
  pull_request:
    branches: [main, develop]
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '20'

      - name: Install dependencies
        run: npm ci

      - name: Type check
        run: npm run type-check

      - name: Lint
        run: npm run lint

      - name: Unit & Integration Tests
        run: npm run test
        env:
          DATABASE_URL: ${{ secrets.TEST_DATABASE_URL }}

      - name: E2E Tests
        run: npm run test:e2e

      - name: Upload coverage
        uses: codecov/codecov-action@v3

  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run Snyk
        run: npx snyk test

  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run Lighthouse CI
        run: npm run lighthouse
```

---

## Success Criteria
- >80% code coverage
- All tests passing in CI
- E2E tests cover critical flows
- Performance targets met
- No critical security vulnerabilities
- Accessibility score >90
- Tests run in <10 minutes
- Reliable (no flaky tests)

**Note**: Comprehensive testing ensures quality, catches bugs early, and enables confident deployments.
