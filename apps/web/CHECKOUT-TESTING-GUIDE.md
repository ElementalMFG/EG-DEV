# Checkout Flow Testing Guide

**Status**: ✅ Code Complete - Ready for Configuration and Testing
**Date**: October 14, 2025
**Implementation**: Week 1, Day 2-3 (Complete)

---

## ✅ What's Been Completed

### 1. Full Stripe Integration
- **Stripe Checkout Form** (`/components/checkout/stripe-checkout-form.tsx`)
  - Stripe Elements v2 with dark theme
  - Payment Intent creation
  - Card payment processing
  - Error handling and loading states

### 2. Order Creation System
- **API Endpoint** (`/app/api/orders/create/route.ts`)
  - Creates customer records (logged-in or guest)
  - Creates order with all details
  - Creates order items
  - Deducts inventory for sales
  - Creates rental reservations
  - Returns order confirmation

### 3. Database Functions
- **Migration** (`/supabase/migrations/20251014000000_inventory_functions.sql`)
  - `deduct_inventory(equipment_id, quantity)` - Atomic inventory deduction
  - `restore_inventory(equipment_id, quantity)` - For returns/cancellations
  - `check_inventory_available(equipment_id, quantity)` - Availability check
  - `get_low_stock_items(threshold)` - Low stock alerts

### 4. Success Page
- **Success Page** (`/app/(public)/checkout/success/page.tsx`)
  - Order confirmation display
  - Order number and details
  - "What's Next" guidance
  - Links to order tracking
  - Proper Suspense boundary for search params

### 5. Main Checkout Integration
- **Checkout Page** (`/app/(public)/checkout/page.tsx`)
  - 3-step flow: Contact → Delivery → Payment
  - Integrated StripeCheckoutForm on step 3
  - Order creation after payment success
  - Cart clearing and redirect to success page

---

## 🔧 Configuration Required

### Step 1: Environment Variables

Add these to `/apps/web/.env.local`:

```env
# Stripe API Keys (Get from https://dashboard.stripe.com/test/apikeys)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# Supabase (Should already exist)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

#### Getting Stripe Test Keys:

1. Go to https://dashboard.stripe.com/register
2. Create a free account (no credit card required for testing)
3. Switch to **Test Mode** (toggle in top right)
4. Go to **Developers → API Keys**
5. Copy:
   - **Publishable key** → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - **Secret key** → `STRIPE_SECRET_KEY`

### Step 2: Database Migration

Apply the inventory functions migration:

```bash
cd apps/web

# If using remote Supabase
npx supabase db push

# Or if using local Supabase
npx supabase db reset
```

**What this does:**
- Creates 4 PostgreSQL functions for inventory management
- Enables atomic inventory deduction (prevents overselling)
- Adds restore and check functions for future features

### Step 3: Verify Database Schema

Ensure these tables exist in your Supabase database:
- `customers` - Customer records
- `orders` - Order headers
- `order_items` - Order line items
- `equipment` - Inventory tracking
- `rental_reservations` - Rental bookings

**Check via Supabase Dashboard:**
1. Go to https://supabase.com/dashboard
2. Select your project
3. Go to **Table Editor**
4. Verify all 5 tables are present

---

## 🧪 Testing the Checkout Flow

### Prerequisites
- ✅ Environment variables configured
- ✅ Database migration applied
- ✅ Dev server running (`npm run dev`)
- ✅ Stripe test account created

### Test Scenario 1: Successful Purchase

#### Steps:
1. **Add items to cart**
   - Navigate to `/equipment`
   - Add 1-2 sale items to cart
   - Click shopping cart icon

2. **Proceed to checkout**
   - Click "Checkout" button
   - Should see 3-step checkout form

3. **Step 1: Contact Information**
   - Fill in:
     - First Name: Test
     - Last Name: Customer
     - Email: test@example.com
     - Phone: (555) 123-4567
   - Click "Continue"

4. **Step 2: Delivery**
   - Select "Delivery" or "Pickup"
   - If Delivery, fill in address:
     - Street: 123 Test St
     - City: San Francisco
     - State: CA
     - ZIP: 94105
   - Select shipping method
   - Click "Continue"

5. **Step 3: Payment**
   - Stripe form should load (dark themed)
   - Use Stripe test card: **4242 4242 4242 4242**
   - Expiry: Any future date (e.g., 12/25)
   - CVC: Any 3 digits (e.g., 123)
   - ZIP: Any 5 digits (e.g., 12345)
   - Click "Pay $[amount]"

6. **Success**
   - Should redirect to `/checkout/success`
   - Order number displayed
   - Cart should be empty

#### Expected Results:
- ✅ Payment processes successfully
- ✅ Order created in `orders` table
- ✅ Order items created in `order_items` table
- ✅ Inventory deducted in `equipment` table
- ✅ Cart cleared
- ✅ Success page displays order number

### Test Scenario 2: Failed Payment

#### Steps:
1. Follow steps 1-4 from Scenario 1
2. At payment step, use **declined card**: `4000 0000 0000 0002`
3. Enter other details same as Scenario 1
4. Click "Pay"

#### Expected Results:
- ❌ Payment fails with Stripe error message
- ❌ Order NOT created in database
- ❌ Inventory NOT deducted
- ✅ Cart remains intact
- ✅ User can try again or go back

### Test Scenario 3: Rental Booking

#### Steps:
1. Add rental items to cart instead of sale items
2. Set rental dates when adding to cart
3. Complete checkout with test card `4242 4242 4242 4242`

#### Expected Results:
- ✅ Payment succeeds
- ✅ Order created with type `rental` or `mixed`
- ✅ Rental reservation created in `rental_reservations` table
- ✅ Inventory NOT deducted (rentals don't deduct, just reserve)
- ✅ Success page shows rental dates

### Test Scenario 4: Mixed Order

#### Steps:
1. Add both sale and rental items to cart
2. Complete checkout

#### Expected Results:
- ✅ Order type is `mixed`
- ✅ Sales inventory deducted
- ✅ Rental reservation created
- ✅ Both types shown in order summary

---

## 🃏 Stripe Test Cards

Use these cards to test different scenarios:

| Card Number           | Scenario                     | Expected Result      |
|-----------------------|------------------------------|----------------------|
| `4242 4242 4242 4242` | Success                      | Payment succeeds     |
| `4000 0000 0000 0002` | Generic decline              | Payment fails        |
| `4000 0000 0000 9995` | Insufficient funds           | Payment fails        |
| `4000 0025 0000 3155` | 3D Secure authentication     | Extra auth step      |
| `4000 0000 0000 9987` | Expired card                 | Payment fails        |

**Full list**: https://stripe.com/docs/testing#cards

---

## 🔍 Verification Checklist

After running tests, verify in Supabase:

### Check Orders Table
```sql
SELECT
  order_number,
  order_type,
  status,
  payment_status,
  total_amount,
  created_at
FROM orders
ORDER BY created_at DESC
LIMIT 5;
```

### Check Order Items
```sql
SELECT
  oi.quantity,
  oi.unit_price,
  oi.subtotal,
  e.name as equipment_name
FROM order_items oi
JOIN equipment e ON oi.equipment_id = e.id
WHERE oi.order_id = 'your-order-id'
;
```

### Check Inventory Deduction
```sql
-- Before and after comparison
SELECT
  name,
  quantity_available,
  quantity_total
FROM equipment
WHERE name LIKE '%test%'  -- or your item name
;
```

### Check Rental Reservations
```sql
SELECT
  rr.rental_start_date,
  rr.rental_end_date,
  rr.quantity,
  rr.status,
  e.name as equipment_name
FROM rental_reservations rr
JOIN equipment e ON rr.equipment_id = e.id
ORDER BY rr.created_at DESC
LIMIT 5;
```

---

## 🐛 Troubleshooting

### Issue: "Payment form doesn't load"

**Symptoms**: Step 3 shows blank or error

**Causes**:
1. Missing or invalid Stripe publishable key
2. Browser blocking Stripe scripts
3. Network/CORS issues

**Solutions**:
```bash
# Check environment variable is set
echo $NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

# Should start with pk_test_

# If empty, add to .env.local and restart dev server
npm run dev
```

### Issue: "Order creation failed"

**Symptoms**: Payment succeeds but order not created

**Causes**:
1. Database migration not applied
2. Missing Supabase credentials
3. RLS policies blocking inserts
4. Invalid equipment IDs in cart

**Solutions**:
```bash
# Apply migration
npx supabase db push

# Check Supabase connection
curl $NEXT_PUBLIC_SUPABASE_URL/rest/v1/ \
  -H "apikey: $NEXT_PUBLIC_SUPABASE_ANON_KEY"

# Check browser console for detailed errors
# Open DevTools → Console tab
```

### Issue: "Inventory not deducting"

**Symptoms**: Order created but inventory unchanged

**Causes**:
1. `deduct_inventory` function not created
2. Function failing silently
3. Wrong equipment ID

**Solutions**:
```sql
-- Test function directly
SELECT deduct_inventory(
  'equipment-uuid-here'::uuid,
  1
);

-- If error, check function exists
\df deduct_inventory

-- Re-apply migration if needed
```

### Issue: "Cart not clearing after checkout"

**Symptoms**: Items still in cart after successful order

**Causes**:
1. JavaScript error before `clear()` is called
2. LocalStorage not clearing
3. Redirect happening too fast

**Solutions**:
- Check browser console for errors
- Manually clear: `localStorage.removeItem('cart-store')`
- Add delay before redirect (already implemented)

---

## 📊 Success Metrics

A successful implementation should show:

- ✅ **Payment Success Rate**: 100% with test cards
- ✅ **Order Creation Rate**: 100% after payment success
- ✅ **Inventory Accuracy**: Always matches expected values
- ✅ **No Orphaned Payments**: Every successful payment has an order
- ✅ **Cart Clearing**: 100% after order completion

---

## 🚀 Next Steps

Once testing is complete and all scenarios pass:

1. **Add Real Stripe Account** (for production):
   - Use live keys: `pk_live_...` and `sk_live_...`
   - Set up Stripe webhook for payment confirmation
   - Add webhook signature verification

2. **Enable Email Notifications**:
   - Set up email template for order confirmation
   - Update `/app/api/orders/create/route.ts` to send emails
   - Replace TODO comment with actual email sending

3. **Add Webhooks** (Important for production):
   - Handle `payment_intent.succeeded`
   - Handle `payment_intent.payment_failed`
   - Reconcile orders with Stripe payments

4. **Error Recovery**:
   - Add admin tool to match payments to orders
   - Handle edge cases (payment succeeds but order fails)
   - Add retry logic for failed inventory deductions

5. **Testing Coverage**:
   - Add E2E tests with Playwright
   - Test checkout flow automatically
   - Add API tests for order creation

---

## 📝 Test Log Template

Use this template to track your testing:

```markdown
## Test Run: [Date/Time]

### Environment
- Stripe Keys: ✅ Configured
- Database: ✅ Migration applied
- Dev Server: ✅ Running on localhost:3000

### Test Results

| Scenario | Status | Order # | Notes |
|----------|--------|---------|-------|
| Successful Purchase | ✅ | EG12345678 | All good |
| Failed Payment | ✅ | N/A | Error shown correctly |
| Rental Booking | ⏳ | - | Not tested yet |
| Mixed Order | ❌ | - | Issue with... |

### Issues Found
1. [Describe issue]
   - Expected: [what should happen]
   - Actual: [what happened]
   - Fix: [solution or next steps]

### Database Verification
- Orders Created: X
- Inventory Deducted: ✅
- Rentals Reserved: ✅
```

---

## 🎯 Definition of Done

Checkout is complete when:

- ✅ All environment variables configured
- ✅ Database migration applied successfully
- ✅ Test Scenario 1 (Success) passes
- ✅ Test Scenario 2 (Failure) passes
- ✅ Test Scenario 3 (Rental) passes
- ✅ Test Scenario 4 (Mixed) passes
- ✅ All database verifications pass
- ✅ No console errors during checkout
- ✅ Cart clears after successful order
- ✅ Success page displays correctly

**Current Status**: Code complete, awaiting configuration and testing

---

*Happy Testing! 🚀*
