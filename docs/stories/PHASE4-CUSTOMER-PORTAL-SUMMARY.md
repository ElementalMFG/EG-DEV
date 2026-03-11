# Phase 4: Customer Portal - Story Summary

## Overview
Phase 4 implements the customer portal with 8 pages using customer layout (top nav with user menu). Requires authentication, customer role.

## Prerequisites
- Phase 1 complete (customer layout with CustomerNavigation)
- Authentication system working
- Middleware protecting customer routes
- Customer data in database

## Story List

### PHASE4.1: Build Customer Dashboard
**Priority**: P0 - Main customer interface

**File**: `app/(customer)/page.tsx`

**Description**:
Unified dashboard showing orders, rentals, and quick actions.

**Components**:
- Welcome section (Hello, {customer_name})
- Upcoming rentals section (next 7 days)
  - Rental cards with pickup/return dates
  - Equipment list
  - Contact info for support
- Recent order history (last 5)
  - Order number, date, total
  - Status (Processing, Shipped, Delivered)
  - Quick reorder button
- Active quotes section
  - Quote cards with expiration
  - Accept/decline actions
- Quick actions panel:
  - Browse Equipment
  - Request Quote
  - View My Rentals
  - Contact Support
- Notifications/alerts (rental reminders, promotions)

**Database Tables**:
- `customers` - Customer profile
- `rentals` - Upcoming rentals
- `orders` - Order history
- `quotes` - Active quotes

**Acceptance Criteria**:
- Dashboard displays all sections
- Data accurate for logged-in customer
- Quick actions work
- Responsive design
- Real-time rental status

---

### PHASE4.2: Build Orders Page
**Priority**: P0 - Order management

**File**: `app/(customer)/orders/page.tsx`

**Description**:
Complete order history with filtering and details.

**Components**:
- Order list with filters (Date, Status, Amount)
- Order cards with:
  - Order number, date, total
  - Status badge (Processing, Shipped, Delivered)
  - Items summary (X items)
  - Tracking info (if shipped)
  - View Details button
- Order detail modal/page:
  - Full order breakdown
  - Line items with prices
  - Shipping address
  - Payment method (last 4 digits)
  - Download invoice button
  - Reorder button
- Pagination (10 orders per page)
- Search functionality

**Database Tables**:
- `orders` - Order history
- `order_items` - Line items
- `shipments` - Tracking info

**Acceptance Criteria**:
- All orders display correctly
- Filtering works
- Order details accurate
- Invoice download works
- Reorder creates cart correctly

---

### PHASE4.3: Build Rentals Page
**Priority**: P0 - Rental management

**File**: `app/(customer)/rentals/page.tsx`

**Description**:
All rentals (upcoming, active, past) with management features.

**Components**:
- Tabbed interface: [Upcoming] [Active] [Past]
- Rental cards with:
  - Rental ID, dates (pickup/return)
  - Equipment list with images
  - Location/delivery info
  - Total cost
  - Status (Confirmed, Ready, Picked Up, Returned)
  - Actions (Extend, Contact, Cancel)
- Rental detail view:
  - Full equipment list
  - Pickup/return instructions
  - Emergency contact
  - Insurance info
  - Add equipment to existing rental (if available)
- Calendar view option (visual timeline)
- Extension request modal (triggers approval flow)

**Database Tables**:
- `rentals` - All rentals
- `rental_items` - Equipment per rental
- `equipment` - Equipment details

**Acceptance Criteria**:
- All rentals display correctly
- Tabs filter appropriately
- Extension requests work
- Calendar view functional
- Contact actions work

---

### PHASE4.4: Build Quotes Page
**Priority**: P1 - Quote management

**File**: `app/(customer)/quotes/page.tsx`

**Description**:
Request and manage quotes for equipment, services, events.

**Components**:
- Quote request form:
  - Type (Equipment Rental, Event Production, Custom)
  - Date range
  - Equipment/services needed
  - Event details (if applicable)
  - Budget range
  - Additional notes
- Active quotes section:
  - Quote cards with expiration countdown
  - Quote details (equipment, pricing, terms)
  - Accept/decline buttons
  - Questions/negotiation chat
- Past quotes section (for reference)
- Quote detail view:
  - Full breakdown
  - Line items with quantities and prices
  - Terms and conditions
  - Download PDF button

**Database Tables**:
- `quotes` - Quote records
- `quote_items` - Line items
- `quote_messages` - Negotiation chat

**Genkit Flow**:
- Quote generation flow (AI-powered pricing)

**Acceptance Criteria**:
- Quote request form works
- Active quotes display with countdown
- Accept/decline actions work
- Chat/questions functional
- PDF download works

---

### PHASE4.5: Build Profile Page
**Priority**: P1 - Account management

**File**: `app/(customer)/profile/page.tsx`

**Description**:
Customer profile and account information.

**Components**:
- Profile information form:
  - Name, email, phone
  - Company name (optional)
  - Business type (optional)
- Addresses section:
  - Default billing address
  - Default shipping address
  - Saved addresses list
  - Add/edit/delete addresses
- Account preferences:
  - Email notifications toggle
  - SMS notifications toggle
  - Marketing preferences
- Customer tier display:
  - Current tier (Basic, Pro, Premium)
  - Benefits overview
  - Progress to next tier
- Account statistics:
  - Member since date
  - Total orders
  - Total rentals
  - Lifetime spend

**Database Tables**:
- `customers` - Profile data
- `customer_addresses` - Saved addresses
- `customer_tiers` - Tier information

**Acceptance Criteria**:
- Profile form edits and saves
- Address management works
- Preferences save correctly
- Tier information accurate
- Validation on all fields

---

### PHASE4.6: Build Payment Methods Page
**Priority**: P1 - Payment management

**File**: `app/(customer)/payment-methods/page.tsx`

**Description**:
Manage saved payment methods (Stripe integration).

**Components**:
- Saved payment methods list:
  - Card brand and last 4 digits
  - Expiration date
  - Default indicator
  - Delete button
- Add payment method button:
  - Stripe Elements integration
  - Card input form
  - Save as default checkbox
- Payment history section:
  - Past payments list
  - Invoice links
- Billing history summary

**Database Tables**:
- `customer_payment_methods` - Saved cards (tokenized)
- `payments` - Payment history

**External Integration**:
- Stripe Payment Methods API
- Stripe Elements for card input

**Acceptance Criteria**:
- Saved cards display (last 4 only)
- Add card works via Stripe
- Set default works
- Delete card works
- Payment history accurate
- Secure (PCI compliant)

---

### PHASE4.7: Build Settings Page
**Priority**: P2 - Account settings

**File**: `app/(customer)/settings/page.tsx`

**Description**:
Account settings and preferences.

**Components**:
- Notification preferences:
  - Email notifications (order updates, rental reminders, promotions)
  - SMS notifications (urgent alerts only)
  - Frequency settings
- Password change form:
  - Current password
  - New password (with strength indicator)
  - Confirm password
- Two-factor authentication:
  - Enable/disable toggle
  - Setup instructions
- Privacy settings:
  - Marketing opt-in/out
  - Data sharing preferences
- Delete account option (with confirmation)

**Database Tables**:
- `customers` - Settings
- `customer_preferences` - Detailed preferences

**Acceptance Criteria**:
- Preferences save correctly
- Password change works
- 2FA setup functional
- Delete account works (with confirmation)
- Validation on all fields

---

### PHASE4.8: Build Support Page
**Priority**: P2 - Customer support

**File**: `app/(customer)/support/page.tsx`

**Description**:
Help center and support contact.

**Components**:
- FAQ section (searchable)
  - Categories (Orders, Rentals, Equipment, Billing)
  - Expandable Q&A
- Contact support form:
  - Issue type (Order, Rental, Equipment, Billing, Other)
  - Order/rental number (if applicable)
  - Description
  - Upload attachments
  - Priority level
- Support ticket history:
  - Open tickets
  - Closed tickets
  - Ticket details and responses
- Live chat widget (optional, future enhancement)
- Knowledge base links
- Emergency contact (phone number)

**Database Tables**:
- `support_tickets` - Ticket records
- `ticket_messages` - Ticket conversation
- `faq_items` - FAQ content

**Acceptance Criteria**:
- FAQ searchable and expandable
- Support form submits correctly
- Ticket history displays
- File upload works
- Email notifications sent

---

## Implementation Notes

### Authentication
All customer portal pages require:
- Middleware redirect if not authenticated
- Customer role verification
- Session management

### Shared Components
- `RentalCard` - Rental display
- `OrderCard` - Order display
- `QuoteCard` - Quote display
- `AddressForm` - Address input
- `PaymentMethodCard` - Card display
- `NotificationPreferences` - Settings form

### Real-time Features
- Rental status updates (Supabase subscriptions)
- Order tracking updates
- Quote expiration countdowns
- New notifications

### Data Security
- Customer can only see their own data (RLS policies)
- Payment info tokenized (Stripe)
- Sensitive data encrypted
- Audit logging for changes

### Mobile Optimization
- All pages mobile-first responsive
- Touch-friendly UI elements
- Optimized for small screens
- Fast load times

### Testing Checklist
- [ ] All pages require authentication
- [ ] Customer can only see their data
- [ ] Forms validate and submit correctly
- [ ] Real-time updates work
- [ ] Payment integration secure
- [ ] Responsive on all devices
- [ ] No console errors
- [ ] Fast load times

---

## Success Criteria
- All 8 customer portal pages functional
- Customers can self-serve for most operations
- Real-time status updates working
- Payment integration secure and compliant
- Excellent mobile experience
- <3s page load times
- Customer satisfaction high

**Note**: Customer portal reduces support burden by enabling self-service for orders, rentals, quotes, and account management.
