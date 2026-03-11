# Phase 5: E-commerce & Cart System - Story Summary

## Overview
Phase 5 implements the shopping cart, checkout, and order processing for both sales and rentals. Total: 4 stories.

## Prerequisites
- Phase 3 complete (equipment-services page with "Add to Cart" buttons)
- Phase 4 complete (customer portal for order tracking)
- Stripe integration configured
- Database schema for orders and rentals

## Story List

### PHASE5.1: Build Shopping Cart System
**Priority**: P0 - Core e-commerce

**Description**:
Global shopping cart with support for BOTH sales and rentals in same cart.

**Components**:

**Cart State Management** (Zustand store):
```typescript
interface CartItem {
  id: string
  equipmentId: string
  type: 'sale' | 'rental'
  quantity: number

  // For sales
  price?: number

  // For rentals
  rentalStartDate?: Date
  rentalEndDate?: Date
  rentalDailyRate?: number
  rentalWeeklyRate?: number
  rentalPeriod?: 'daily' | 'weekly'
}

interface CartStore {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  updateRentalDates: (id: string, start: Date, end: Date) => void
  clear: () => void
  getTotalSales: () => number
  getTotalRentals: () => number
  getTotal: () => number
}
```

**Cart Drawer/Modal**:
- Slides in from right (desktop) or bottom (mobile)
- Cart item list with:
  - Equipment image, name
  - Type badge (Sale / Rental)
  - Quantity selector
  - For rentals: Date range picker
  - Subtotal
  - Remove button
- Cart summary:
  - Sales subtotal
  - Rentals subtotal
  - Estimated tax
  - Total
- Action buttons:
  - Continue Shopping
  - Proceed to Checkout

**Cart Icon** (in navigation):
- Shows item count badge
- Opens cart drawer on click

**Persistent Cart**:
- Store in localStorage
- Sync with database for logged-in users
- Restore on page reload

**Database Tables**:
- `cart_items` - Saved carts for logged-in users

**Acceptance Criteria**:
- Can add sales and rentals to same cart
- Cart icon shows correct count
- Drawer opens/closes smoothly
- Item quantities update
- Rental dates editable in cart
- Cart persists across sessions
- Mobile responsive

---

### PHASE5.2: Build Checkout Flow
**Priority**: P0 - Order processing

**File**: `app/(public)/checkout/page.tsx` (or customer portal)

**Description**:
Multi-step checkout for sales and rentals.

**Checkout Steps**:

**Step 1: Review Cart**
- Display all cart items
- Edit quantities/dates
- Availability check (real-time)
- Apply coupon code
- Calculate totals

**Step 2: Customer Information**
- For guests: Name, email, phone
- For logged-in: Pre-filled from profile
- Separate billing/shipping toggle

**Step 3: Shipping/Delivery**
- For sales: Shipping address, shipping method
- For rentals: Delivery vs pickup option
  - If delivery: Address and time window
  - If pickup: Location and time selection
- Delivery fees calculation

**Step 4: Payment**
- Stripe Elements for card input
- Saved cards for logged-in customers
- Security badge (SSL, PCI)
- Order summary sidebar (sticky)

**Step 5: Confirmation**
- Order/rental confirmation
- Order number
- Next steps
- Email sent confirmation
- Redirect options (Dashboard, Continue Shopping)

**Components**:
- `CheckoutStepper` - Progress indicator
- `CartReview` - Cart display
- `CustomerInfoForm` - Contact info
- `ShippingForm` - Delivery address
- `PaymentForm` - Stripe integration
- `OrderSummary` - Sticky sidebar

**Order Processing**:
1. Create order/rental records in database
2. Process Stripe payment
3. Update inventory (mark as sold/reserved)
4. Send confirmation emails (customer + admin)
5. Trigger AI flows (order processing, scheduling)
6. Clear cart

**Database Tables**:
- `orders` - Sales orders
- `order_items` - Line items
- `rentals` - Rental bookings
- `rental_items` - Rental equipment
- `payments` - Payment records
- `shipments` - Shipping info

**External Integration**:
- Stripe Payment Intents API
- Email service (SendGrid or similar)

**Acceptance Criteria**:
- All steps navigate correctly
- Form validation works
- Stripe payment processes successfully
- Orders/rentals created in database
- Inventory updates correctly
- Confirmation emails sent
- Error handling (payment fails, out of stock, etc.)
- Mobile responsive

---

### PHASE5.3: Build Dynamic Pricing System
**Priority**: P1 - Revenue optimization

**Description**:
Customer tier-based pricing and dynamic rental rates.

**Features**:

**Customer Tiers**:
- Basic (0-$5k lifetime) - Standard pricing
- Pro ($5k-$20k) - 5% discount
- Premium ($20k+) - 10% discount + priority

**Rental Pricing Logic**:
```typescript
function calculateRentalPrice(
  equipment: Equipment,
  startDate: Date,
  endDate: Date,
  customerTier: CustomerTier
): number {
  const days = getDaysBetween(startDate, endDate)

  // Base rate selection
  let rate = days >= 7
    ? equipment.rentalWeeklyRate * Math.ceil(days / 7)
    : equipment.rentalDailyRate * days

  // Demand adjustment (high season)
  if (isHighDemandPeriod(startDate)) {
    rate *= 1.2 // 20% surge
  }

  // Tier discount
  rate *= (1 - customerTier.discountPercentage)

  // Quantity discount (bulk)
  if (cartQuantity >= 5) {
    rate *= 0.95 // 5% off
  }

  return rate
}
```

**Demand Forecasting**:
- Check historical demand for dates
- Identify high-demand periods (holidays, events)
- Apply surge pricing (up to 20%)

**Coupon System**:
- Create/manage coupon codes (admin)
- Apply at checkout
- Validation (expiration, usage limits)
- Track redemptions

**Database Tables**:
- `customer_tiers` - Tier definitions
- `pricing_rules` - Dynamic pricing rules
- `coupons` - Discount codes
- `coupon_usage` - Redemption tracking

**Acceptance Criteria**:
- Customer tier discount applied automatically
- Rental prices adjust based on dates and demand
- Bulk quantity discounts work
- Coupon codes validate and apply
- Pricing transparent to customer (show original + discount)

---

### PHASE5.4: Build Inventory Management Integration
**Priority**: P0 - Prevent double-booking

**Description**:
Real-time inventory tracking and availability checks.

**Features**:

**Real-time Availability Check**:
- Check before adding to cart
- Check again at checkout
- Lock inventory during checkout (5 min timeout)
- Release lock if checkout abandoned

**Inventory States**:
- Available
- Reserved (in cart, not paid)
- Rented (active rental)
- Out for Maintenance
- Sold

**Rental Calendar**:
- Visual calendar showing availability
- Block out booked dates
- Handle overlapping rentals (quantity-based)

**Low Stock Alerts**:
- Trigger when available < threshold
- Notify admin
- Display "Limited Availability" badge

**Automatic Updates**:
- Order placed → Reduce available count
- Rental returned → Increase available count
- Item sold → Remove from inventory

**Database Tables**:
- `inventory_tracking` - Real-time counts
- `inventory_locks` - Checkout locks
- `inventory_history` - Audit log

**Real-time Subscriptions** (Supabase):
- Subscribe to inventory_tracking changes
- Update UI when availability changes
- Show "Just booked" notifications

**Acceptance Criteria**:
- Availability check prevents overselling
- Inventory locks work correctly
- Real-time updates reflect immediately
- Rental calendar accurate
- Low stock alerts trigger
- No double-booking possible
- Inventory audit trail maintained

---

## Implementation Notes

### State Management
Use Zustand for cart state:
- Lightweight, performant
- Persists to localStorage
- TypeScript support
- Easy to debug

### Payment Flow
1. Create Stripe Payment Intent (server-side)
2. Client confirms payment with Stripe Elements
3. Webhook receives payment confirmation
4. Complete order/rental creation
5. Send confirmations

### Security
- Never store full card numbers
- Use Stripe tokenization
- Validate prices server-side (don't trust client)
- Implement rate limiting on checkout
- CSRF protection

### Error Handling
- Payment fails → Clear explanation, retry option
- Out of stock → Remove item, suggest alternatives
- Invalid dates → Highlight errors, suggest available dates
- Network errors → Save cart, allow retry

### Testing
- Test mixed cart (sales + rentals)
- Test payment success/failure
- Test inventory locking
- Test coupon validation
- Test tier pricing
- Test email delivery
- Test mobile checkout flow

### Performance
- Optimize cart icon updates
- Lazy load Stripe Elements
- Debounce quantity updates
- Cache pricing calculations

---

## Success Criteria
- Cart system handles sales and rentals seamlessly
- Checkout flow smooth and intuitive
- Payment processing secure and reliable
- Dynamic pricing optimizes revenue
- Inventory tracking prevents double-booking
- No orders lost due to technical issues
- Mobile checkout conversion rate >60%
- Average checkout time <3 minutes

**Note**: This phase is CRITICAL for revenue generation. Must be rock-solid and well-tested.
