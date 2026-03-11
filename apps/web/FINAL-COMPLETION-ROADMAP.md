# EG Sound and Lighting - Final Completion Roadmap

**Created**: October 13, 2025
**Target Completion**: November 10, 2025 (4 weeks)
**Current Status**: 65% Complete
**Target**: 100% Production Ready

---

## 🎯 Mission: Complete All Stories to 100%

This roadmap provides **step-by-step instructions** to complete ALL remaining work and achieve a **fully functional, production-ready platform** with **nothing missing**.

---

## 📋 WEEK 1: CRITICAL BLOCKERS (40 hours)
**Goal**: Fix architecture issues and make core features functional

### DAY 1: Fix Route Groups Architecture (8 hours)

#### Task 1.1: Create (admin) Route Group (2h)
**Story**: PHASE1.3 - Build Admin Layout (INCOMPLETE)

**Actions**:
```bash
# 1. Create (admin) route group directory
mkdir -p app/\(admin\)

# 2. Move admin layout
mv app/admin/layout.tsx app/\(admin\)/layout.tsx

# 3. Create admin route group layout
```

**File**: `/app/(admin)/layout.tsx`
```typescript
import { AdminSidebar } from '@/components/ui/admin-sidebar'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-black">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto p-8">
        {children}
      </main>
    </div>
  )
}
```

**Actions**:
```bash
# 4. Move all admin pages
mv app/admin/page.tsx app/\(admin\)/admin/page.tsx
mv app/admin/business app/\(admin\)/admin/business
mv app/admin/marketing app/\(admin\)/admin/marketing
mv app/admin/insights app/\(admin\)/admin/insights
mv app/admin/control app/\(admin\)/admin/control
mv app/admin/customers app/\(admin\)/admin/customers
mv app/admin/inventory app/\(admin\)/admin/inventory
mv app/admin/orders app/\(admin\)/admin/orders
mv app/admin/rentals app/\(admin\)/admin/rentals

# 5. Delete old admin directory
rm -rf app/admin
```

**Verification**:
- Visit http://localhost:3000/admin - should show ONLY sidebar (no top nav)
- Check all admin pages still accessible
- Verify middleware still protects routes

#### Task 1.2: Create (customer) Route Group (2h)
**Story**: PHASE1.4 - Build Customer Layout (INCOMPLETE)

**Actions**:
```bash
# 1. Create (customer) route group directory
mkdir -p app/\(customer\)

# 2. Create customer route group layout
```

**File**: `/app/(customer)/layout.tsx`
```typescript
import { CustomerNavigation } from '@/components/ui/customer-navigation'

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-black">
      <CustomerNavigation />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  )
}
```

**Actions**:
```bash
# 3. Move all customer pages
mv app/customer app/\(customer\)/customer
```

**Verification**:
- Visit http://localhost:3000/customer - should show customer nav only
- Check all customer pages accessible
- Verify middleware redirects unauthenticated users

#### Task 1.3: Update Middleware (1h)
**Story**: PHASE1.6 - Create Middleware (COMPLETE but needs updates)

**File**: `/middleware.ts`
```typescript
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req: request, res })

  const {
    data: { session },
  } = await supabase.auth.getSession()

  const path = request.nextUrl.pathname

  // Protect admin routes
  if (path.startsWith('/admin')) {
    if (!session) {
      return NextResponse.redirect(new URL('/login?redirect=/admin', request.url))
    }

    // Check if user is admin
    const { data: adminUser } = await supabase
      .from('admin_users')
      .select('id')
      .eq('user_id', session.user.id)
      .single()

    if (!adminUser) {
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  // Protect customer routes
  if (path.startsWith('/customer')) {
    if (!session) {
      return NextResponse.redirect(new URL('/login?redirect=/customer', request.url))
    }
  }

  return res
}

export const config = {
  matcher: ['/admin/:path*', '/customer/:path*']
}
```

#### Task 1.4: Fix Navigation Links (1h)
**Story**: Multiple - Navigation fixes

**Files to Update**:
1. `/components/ui/admin-sidebar.tsx` - Ensure all links use `/admin/*` paths
2. `/components/ui/customer-navigation.tsx` - Ensure all links use `/customer/*` paths
3. `/components/ui/eg-navigation.tsx` - Update public navigation links

**Verification**:
```bash
npm run build
npm run dev
# Test all navigation links
# No 404 errors
# No double headers/sidebars
```

#### Task 1.5: Test & Document (2h)
**Actions**:
1. Test all routes manually
2. Test authentication flows
3. Test navigation in all sections
4. Document route structure
5. Update sitemap

---

### DAY 2-3: Complete Checkout Flow (16 hours)

#### Task 2.1: Integrate Stripe Elements (4h)
**Story**: 3.2 - Secure Checkout (INCOMPLETE)

**Install Dependencies**:
```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```

**File**: `/app/(public)/checkout/page.tsx`
```typescript
'use client'

import { useState, useEffect } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import { CheckoutForm } from '@/components/checkout/checkout-form'
import { useCartStore } from '@/stores/cart-store'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export default function CheckoutPage() {
  const [clientSecret, setClientSecret] = useState('')
  const cart = useCartStore(state => state.items)

  useEffect(() => {
    // Create PaymentIntent as soon as the page loads
    fetch('/api/payments/create-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: cart,
        currency: 'usd',
      }),
    })
      .then(res => res.json())
      .then(data => setClientSecret(data.clientSecret))
  }, [cart])

  const appearance = {
    theme: 'night',
    variables: {
      colorPrimary: '#22d3ee', // neon-cyan
    },
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        {clientSecret && (
          <Elements options={{ clientSecret, appearance }} stripe={stripePromise}>
            <CheckoutForm />
          </Elements>
        )}
      </div>
    </div>
  )
}
```

**File**: `/components/checkout/checkout-form.tsx`
```typescript
'use client'

import { useState } from 'react'
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/stores/cart-store'
import { useRouter } from 'next/navigation'

export function CheckoutForm() {
  const stripe = useStripe()
  const elements = useElements()
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)
  const clearCart = useCartStore(state => state.clearCart)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) return

    setProcessing(true)
    setError(null)

    const { error: submitError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
      },
      redirect: 'if_required',
    })

    if (submitError) {
      setError(submitError.message || 'An error occurred')
      setProcessing(false)
    } else {
      // Payment successful
      clearCart()
      router.push('/checkout/success')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />

      {error && (
        <div className="text-red-500 text-sm">{error}</div>
      )}

      <Button
        type="submit"
        disabled={!stripe || processing}
        className="w-full"
      >
        {processing ? 'Processing...' : 'Pay Now'}
      </Button>
    </form>
  )
}
```

**Verification**:
- Payment form displays
- Can enter card details
- Test with Stripe test cards
- Payment processes successfully

#### Task 2.2: Create Order in Database (4h)
**Story**: 3.4 - Order Management (INCOMPLETE)

**File**: `/app/api/orders/route.ts`
```typescript
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const supabase = createRouteHandlerClient({ cookies })

    const {
      data: { session },
    } = await supabase.auth.getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { items, shippingAddress, paymentIntentId, total } = body

    // Get customer
    const { data: customer } = await supabase
      .from('customers')
      .select('id')
      .eq('user_id', session.user.id)
      .single()

    if (!customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    // Create order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        customer_id: customer.id,
        order_type: 'sale',
        status: 'confirmed',
        payment_status: 'paid',
        total_amount: total,
        shipping_address: shippingAddress,
        stripe_payment_intent_id: paymentIntentId,
      })
      .select()
      .single()

    if (orderError) {
      throw orderError
    }

    // Create order items
    const orderItems = items.map((item: any) => ({
      order_id: order.id,
      equipment_id: item.id,
      quantity: item.quantity,
      unit_price: item.price,
      subtotal: item.price * item.quantity,
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)

    if (itemsError) {
      throw itemsError
    }

    // Deduct inventory
    for (const item of items) {
      await supabase.rpc('deduct_inventory', {
        p_equipment_id: item.id,
        p_quantity: item.quantity,
      })
    }

    return NextResponse.json({ order })
  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}
```

**Database Function**: Add to migration
```sql
CREATE OR REPLACE FUNCTION deduct_inventory(
  p_equipment_id UUID,
  p_quantity INTEGER
)
RETURNS VOID AS $$
BEGIN
  UPDATE equipment
  SET
    quantity_available = quantity_available - p_quantity,
    quantity_total = quantity_total
  WHERE id = p_equipment_id;
END;
$$ LANGUAGE plpgsql;
```

#### Task 2.3: Send Confirmation Email (2h)
**Story**: 5.1 - Communication System (INCOMPLETE)

**Update**: `/app/api/orders/route.ts`
```typescript
import { sendEmail } from '@/lib/integrations/email-service'

// After order creation:
await sendEmail({
  to: session.user.email!,
  template: 'order-confirmation',
  data: {
    orderNumber: order.order_number,
    customerName: customer.full_name,
    items: items,
    total: total,
    estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
  },
})
```

**Create Template**: `/lib/integrations/email-templates/order-confirmation.tsx`
```typescript
export const orderConfirmationTemplate = (data: any) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #22d3ee 0%, #a855f7 100%); padding: 30px; text-align: center; color: white; }
    .content { background: #f9f9f9; padding: 30px; }
    .order-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
    .item { border-bottom: 1px solid #eee; padding: 15px 0; }
    .total { font-size: 1.5em; font-weight: bold; text-align: right; margin-top: 20px; }
    .button { background: #22d3ee; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Order Confirmed! 🎉</h1>
      <p>Thank you for your order, ${data.customerName}!</p>
    </div>
    <div class="content">
      <p>Your order <strong>#${data.orderNumber}</strong> has been confirmed and is being prepared for shipment.</p>

      <div class="order-details">
        <h2>Order Details</h2>
        ${data.items.map((item: any) => `
          <div class="item">
            <div><strong>${item.name}</strong></div>
            <div>Quantity: ${item.quantity} × $${item.price.toFixed(2)} = $${(item.quantity * item.price).toFixed(2)}</div>
          </div>
        `).join('')}

        <div class="total">
          Total: $${data.total.toFixed(2)}
        </div>
      </div>

      <p><strong>Estimated Delivery:</strong> ${data.estimatedDelivery}</p>

      <a href="https://egsoundlighting.com/customer/orders" class="button">Track Your Order</a>

      <p>If you have any questions, please don't hesitate to contact us.</p>
    </div>
  </div>
</body>
</html>
`
```

#### Task 2.4: Create Success Page (2h)
**Story**: 3.2 - Secure Checkout (INCOMPLETE)

**File**: `/app/(public)/checkout/success/page.tsx`
```typescript
'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const [orderNumber, setOrderNumber] = useState<string>('')

  useEffect(() => {
    const paymentIntent = searchParams.get('payment_intent')

    if (paymentIntent) {
      // Create order with payment intent
      fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentIntentId: paymentIntent,
          // Include cart data from localStorage or state
        }),
      })
        .then(res => res.json())
        .then(data => {
          setOrderNumber(data.order.order_number)
        })
    }
  }, [searchParams])

  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div className="max-w-md w-full text-center space-y-6">
        <CheckCircle className="w-20 h-20 text-neon-green mx-auto" />

        <h1 className="text-3xl font-bold">Order Confirmed!</h1>

        <p className="text-muted-foreground">
          Thank you for your order. Your order number is <strong className="text-neon-cyan">#{orderNumber}</strong>
        </p>

        <p className="text-sm text-muted-foreground">
          We've sent a confirmation email with your order details.
        </p>

        <div className="flex gap-4 justify-center pt-6">
          <Link href="/customer/orders">
            <Button>View Orders</Button>
          </Link>
          <Link href="/equipment">
            <Button variant="outline">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
```

#### Task 2.5: Add Cart Validation (2h)
**Story**: 3.1 - Shopping Cart (INCOMPLETE)

**Update**: `/stores/cart-store.ts`
```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  maxQuantity?: number
}

interface CartStore {
  items: CartItem[]
  addItem: (item: CartItem) => Promise<boolean>
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => Promise<boolean>
  clearCart: () => void
  total: () => number
  validateCart: () => Promise<{ valid: boolean; errors: string[] }>
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: async (item) => {
        // Check inventory availability
        const response = await fetch(`/api/equipment/${item.id}/availability`)
        const { available } = await response.json()

        if (available < item.quantity) {
          return false
        }

        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id)
          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.id === item.id
                  ? { ...i, quantity: Math.min(i.quantity + item.quantity, available) }
                  : i
              ),
            }
          }
          return { items: [...state.items, { ...item, maxQuantity: available }] }
        })

        return true
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }))
      },

      updateQuantity: async (id, quantity) => {
        const response = await fetch(`/api/equipment/${id}/availability`)
        const { available } = await response.json()

        if (quantity > available) {
          return false
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        }))

        return true
      },

      clearCart: () => set({ items: [] }),

      total: () => {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      },

      validateCart: async () => {
        const items = get().items
        const errors: string[] = []

        for (const item of items) {
          const response = await fetch(`/api/equipment/${item.id}/availability`)
          const { available } = await response.json()

          if (available < item.quantity) {
            errors.push(`${item.name} only has ${available} available (you have ${item.quantity} in cart)`)
          }
        }

        return { valid: errors.length === 0, errors }
      },
    }),
    {
      name: 'cart-storage',
    }
  )
)
```

#### Task 2.6: Test Complete Flow (2h)
**Actions**:
1. Add items to cart
2. Proceed to checkout
3. Enter payment details (test card: 4242 4242 4242 4242)
4. Complete payment
5. Verify order in database
6. Verify inventory deducted
7. Verify email sent
8. Check success page

---

### DAY 4-5: Integrate Real Data (16 hours)

#### Task 3.1: Customer Dashboard Real Data (4h)
**Story**: 2.3 - Customer Dashboard (INCOMPLETE)

**File**: `/app/(customer)/customer/page.tsx`
```typescript
'use client'

import { useEffect, useState } from 'react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { useQuery } from '@tanstack/react-query'
import { DashboardOverview } from '@/components/customer/dashboard-overview'
import { ActiveRentals } from '@/components/customer/active-rentals'
import { RecentOrders } from '@/components/customer/recent-orders'
import { QuickActions } from '@/components/customer/quick-actions'

export default function CustomerDashboard() {
  const supabase = createClientComponentClient()

  // Fetch customer data
  const { data: customer, isLoading: customerLoading } = useQuery({
    queryKey: ['customer'],
    queryFn: async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) throw new Error('Not authenticated')

      const { data, error } = await supabase
        .from('customers')
        .select('*')
        .eq('user_id', session.user.id)
        .single()

      if (error) throw error
      return data
    },
  })

  // Fetch orders
  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ['orders', customer?.id],
    queryFn: async () => {
      if (!customer) return []

      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (
            *,
            equipment (name, category)
          )
        `)
        .eq('customer_id', customer.id)
        .order('created_at', { ascending: false })
        .limit(5)

      if (error) throw error
      return data
    },
    enabled: !!customer,
  })

  // Fetch active rentals
  const { data: rentals, isLoading: rentalsLoading } = useQuery({
    queryKey: ['rentals', customer?.id],
    queryFn: async () => {
      if (!customer) return []

      const { data, error } = await supabase
        .from('rental_reservations')
        .select(`
          *,
          equipment (name, category)
        `)
        .eq('customer_id', customer.id)
        .in('status', ['confirmed', 'active'])
        .order('rental_start_date', { ascending: true })

      if (error) throw error
      return data
    },
    enabled: !!customer,
  })

  // Calculate stats
  const stats = {
    totalOrders: orders?.length || 0,
    activeRentals: rentals?.filter(r => r.status === 'active').length || 0,
    upcomingRentals: rentals?.filter(r => r.status === 'confirmed').length || 0,
    totalSpent: orders?.reduce((sum, o) => sum + o.total_amount, 0) || 0,
    loyaltyPoints: customer?.loyalty_points || 0,
    tier: customer?.customer_tier || 'retail',
  }

  if (customerLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="space-y-8">
      <DashboardOverview customer={customer} stats={stats} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <ActiveRentals rentals={rentals} loading={rentalsLoading} />
          <RecentOrders orders={orders} loading={ordersLoading} />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>
    </div>
  )
}
```

**Update Components** to use real data instead of mock data:
- `/components/customer/dashboard-overview.tsx`
- `/components/customer/active-rentals.tsx`
- `/components/customer/recent-orders.tsx`

#### Task 3.2: Equipment Catalog Real Data (4h)
**Story**: 4.1 - Equipment Catalog (INCOMPLETE)

**File**: `/app/(public)/equipment/page.tsx`
```typescript
'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { EquipmentFilters } from '@/components/public/equipment-filters'
import { EquipmentGrid } from '@/components/public/equipment-grid'

export default function EquipmentPage() {
  const supabase = createClientComponentClient()
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    brand: 'all',
    priceRange: [0, 10000],
    availability: 'all',
  })

  const { data: equipment, isLoading } = useQuery({
    queryKey: ['equipment', filters],
    queryFn: async () => {
      let query = supabase
        .from('equipment')
        .select('*')
        .gte('quantity_available', filters.availability === 'available' ? 1 : 0)

      if (filters.search) {
        query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
      }

      if (filters.category !== 'all') {
        query = query.eq('category', filters.category)
      }

      if (filters.brand !== 'all') {
        query = query.eq('manufacturer', filters.brand)
      }

      query = query
        .gte('daily_rate', filters.priceRange[0])
        .lte('daily_rate', filters.priceRange[1])

      const { data, error } = await query

      if (error) throw error
      return data
    },
  })

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Equipment Catalog</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <EquipmentFilters filters={filters} onFilterChange={setFilters} />
        </div>

        <div className="lg:col-span-3">
          <EquipmentGrid equipment={equipment} loading={isLoading} />
        </div>
      </div>
    </div>
  )
}
```

#### Task 3.3: Admin Dashboard Real Data (4h)
**Story**: 8.1 - Admin Business Operations (INCOMPLETE)

**File**: `/app/(admin)/admin/page.tsx`
```typescript
'use client'

import { useQuery } from '@tanstack/react-query'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { AIAgentStatus } from '@/components/admin/ai-agent-status'
import { ApprovalQueue } from '@/components/admin/approval-queue'
import { AIActivityFeed } from '@/components/admin/ai-activity-feed'
import { PerformanceSummary } from '@/components/admin/performance-summary'

export default function AdminDashboard() {
  const supabase = createClientComponentClient()

  // Fetch AI operations for approval
  const { data: approvalQueue } = useQuery({
    queryKey: ['approval-queue'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('ai_operations')
        .select('*')
        .eq('requires_approval', true)
        .eq('approved', false)
        .order('created_at', { ascending: false })

      if (error) throw error
      return data
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  })

  // Fetch AI activity feed
  const { data: activityFeed } = useQuery({
    queryKey: ['activity-feed'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('ai_operations')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) throw error
      return data
    },
    refetchInterval: 30000,
  })

  // Fetch business metrics
  const { data: metrics } = useQuery({
    queryKey: ['business-metrics'],
    queryFn: async () => {
      // Revenue today
      const { data: revenueData } = await supabase
        .from('orders')
        .select('total_amount')
        .gte('created_at', new Date().toISOString().split('T')[0])
        .eq('payment_status', 'paid')

      const revenueToday = revenueData?.reduce((sum, o) => sum + o.total_amount, 0) || 0

      // Active rentals
      const { count: activeRentals } = await supabase
        .from('rental_reservations')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'active')

      // New leads today
      const { count: newLeads } = await supabase
        .from('leads')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', new Date().toISOString().split('T')[0])

      // Equipment utilization
      const { data: equipmentData } = await supabase
        .from('equipment')
        .select('quantity_total, quantity_available')

      const utilization = equipmentData
        ? ((equipmentData.reduce((sum, e) => sum + (e.quantity_total - e.quantity_available), 0) /
            equipmentData.reduce((sum, e) => sum + e.quantity_total, 0)) * 100).toFixed(1)
        : 0

      return {
        revenueToday,
        activeRentals,
        newLeads,
        utilization,
      }
    },
    refetchInterval: 60000, // Refresh every minute
  })

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">AI Orchestrator</h1>

      <PerformanceSummary metrics={metrics} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <AIAgentStatus />
        </div>
        <div>
          <ApprovalQueue queue={approvalQueue} />
        </div>
      </div>

      <AIActivityFeed activities={activityFeed} />
    </div>
  )
}
```

#### Task 3.4: Add TanStack Query Provider (1h)
**Story**: Infrastructure

**File**: `/app/layout.tsx`
```typescript
'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // 1 minute
        refetchOnWindowFocus: false,
      },
    },
  }))

  return (
    <html lang="en" className="dark">
      <body>
        <QueryClientProvider client={queryClient}>
          {children}
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </body>
    </html>
  )
}
```

#### Task 3.5: Add Loading & Error States (3h)
**Story**: Multiple

**Create Components**:
1. `/components/shared/loading-skeleton.tsx`
2. `/components/shared/error-message.tsx`
3. `/components/shared/empty-state.tsx`

**Example**: `/components/shared/loading-skeleton.tsx`
```typescript
export function LoadingSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="h-4 bg-gray-800 rounded animate-pulse" />
      ))}
    </div>
  )
}

export function CardSkeleton() {
  return (
    <div className="border border-gray-800 rounded-lg p-6 space-y-4">
      <div className="h-6 bg-gray-800 rounded w-1/3 animate-pulse" />
      <div className="space-y-2">
        <div className="h-4 bg-gray-800 rounded animate-pulse" />
        <div className="h-4 bg-gray-800 rounded w-5/6 animate-pulse" />
      </div>
    </div>
  )
}
```

---

## 📋 WEEK 2: ESSENTIAL FEATURES (40 hours)

### DAY 6-7: Complete Customer Portal (16 hours)

#### Task 4.1: Profile Management (4h)
**Story**: 2.5 - Profile Management

**File**: `/app/(customer)/customer/profile/page.tsx`
```typescript
'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AvatarUpload } from '@/components/customer/avatar-upload'

export default function ProfilePage() {
  const supabase = createClientComponentClient()
  const queryClient = useQueryClient()
  const [editing, setEditing] = useState(false)

  // Fetch customer
  const { data: customer } = useQuery({
    queryKey: ['customer'],
    queryFn: async () => {
      const { data: { session } } = await supabase.auth.getSession()
      const { data } = await supabase
        .from('customers')
        .select('*')
        .eq('user_id', session!.user.id)
        .single()
      return data
    },
  })

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async (values: any) => {
      const { error } = await supabase
        .from('customers')
        .update(values)
        .eq('id', customer!.id)

      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customer'] })
      setEditing(false)
    },
  })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    updateMutation.mutate({
      full_name: formData.get('full_name'),
      phone: formData.get('phone'),
      company_name: formData.get('company_name'),
    })
  }

  if (!customer) return <div>Loading...</div>

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold">Profile</h1>

      <AvatarUpload
        currentAvatar={customer.avatar_url}
        onUpload={(url) => updateMutation.mutate({ avatar_url: url })}
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="full_name">Full Name</Label>
          <Input
            id="full_name"
            name="full_name"
            defaultValue={customer.full_name}
            disabled={!editing}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            defaultValue={customer.email}
            disabled
          />
          <p className="text-sm text-muted-foreground">
            Email cannot be changed here. Contact support to change your email.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            defaultValue={customer.phone}
            disabled={!editing}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="company_name">Company Name</Label>
          <Input
            id="company_name"
            name="company_name"
            defaultValue={customer.company_name}
            disabled={!editing}
          />
        </div>

        <div className="flex gap-4">
          {!editing ? (
            <Button type="button" onClick={() => setEditing(true)}>
              Edit Profile
            </Button>
          ) : (
            <>
              <Button type="submit" disabled={updateMutation.isPending}>
                {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditing(false)}
              >
                Cancel
              </Button>
            </>
          )}
        </div>
      </form>
    </div>
  )
}
```

**Create**: `/components/customer/avatar-upload.tsx`
```typescript
'use client'

import { useState } from 'react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Upload } from 'lucide-react'

interface AvatarUploadProps {
  currentAvatar?: string | null
  onUpload: (url: string) => void
}

export function AvatarUpload({ currentAvatar, onUpload }: AvatarUploadProps) {
  const supabase = createClientComponentClient()
  const [uploading, setUploading] = useState(false)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)

    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const filePath = `avatars/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('customer-assets')
      .upload(filePath, file)

    if (uploadError) {
      alert('Error uploading avatar')
      setUploading(false)
      return
    }

    const { data: { publicUrl } } = supabase.storage
      .from('customer-assets')
      .getPublicUrl(filePath)

    onUpload(publicUrl)
    setUploading(false)
  }

  return (
    <div className="flex items-center gap-6">
      <Avatar className="w-24 h-24">
        <AvatarImage src={currentAvatar || undefined} />
        <AvatarFallback>User</AvatarFallback>
      </Avatar>

      <div>
        <input
          type="file"
          id="avatar-upload"
          accept="image/*"
          onChange={handleUpload}
          className="hidden"
        />
        <label htmlFor="avatar-upload">
          <Button type="button" variant="outline" disabled={uploading} asChild>
            <span>
              <Upload className="w-4 h-4 mr-2" />
              {uploading ? 'Uploading...' : 'Upload Avatar'}
            </span>
          </Button>
        </label>
      </div>
    </div>
  )
}
```

#### Task 4.2: Address Management (4h)
**Story**: 2.6 - Address Management

#### Task 4.3: Notification Preferences (2h)
**Story**: 2.7 - Notification Preferences

#### Task 4.4: Password Reset UI (2h)
**Story**: 2.4 - Password Reset

#### Task 4.5: Payment Methods UI (4h)
**Story**: 3.3 - Payment Methods

---

### DAY 8-9: E-Commerce Features (16 hours)

#### Task 5.1: Pricing Tiers (4h)
**Story**: 3.5 - Pricing Tiers

#### Task 5.2: Equipment Rental Booking (6h)
**Story**: 4.2 - Rental Booking System

#### Task 5.3: Inventory Real-time (4h)
**Story**: 4.3 - Inventory Management System

#### Task 5.4: Order Status Workflow (2h)
**Story**: 3.4 - Order Management

---

### DAY 10: Communication Automation (8 hours)

#### Task 6.1: Connect Email Triggers (3h)
**Story**: 5.1 - Communication System

#### Task 6.2: Connect SMS Triggers (2h)
**Story**: 5.1 - Communication System

#### Task 6.3: Notification Preferences (2h)
**Story**: 2.7 - Notification Preferences

#### Task 6.4: Test All Notifications (1h)
**Story**: Testing

---

## 📋 WEEK 3: TESTING & POLISH (40 hours)

### DAY 11-12: Comprehensive Testing (16 hours)

#### Task 7.1: API Route Tests (6h)
**Story**: 1.8 - Testing Infrastructure

Create test files for all API routes:
- `/app/api/__tests__/orders.test.ts`
- `/app/api/__tests__/equipment.test.ts`
- `/app/api/__tests__/customers.test.ts`
- etc.

**Example**: `/app/api/__tests__/orders.test.ts`
```typescript
import { describe, it, expect, beforeAll } from 'vitest'
import { createMocks } from 'node-mocks-http'
import { POST } from '../orders/route'

describe('/api/orders', () => {
  it('creates an order successfully', async () => {
    const { req, res } = createMocks({
      method: 'POST',
      body: {
        items: [
          { id: '123', quantity: 1, price: 100 }
        ],
        total: 100,
        shippingAddress: '123 Main St',
      },
    })

    const response = await POST(req as any)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.order).toBeDefined()
    expect(data.order.total_amount).toBe(100)
  })

  it('returns 401 if not authenticated', async () => {
    // Test unauthorized access
  })

  it('validates required fields', async () => {
    // Test validation
  })
})
```

#### Task 7.2: Component Tests (4h)
**Story**: 1.8 - Testing Infrastructure

#### Task 7.3: E2E Tests (4h)
**Story**: 1.8 - Testing Infrastructure

**File**: `/e2e/checkout.spec.ts`
```typescript
import { test, expect } from '@playwright/test'

test('complete checkout flow', async ({ page }) => {
  // Navigate to equipment page
  await page.goto('/equipment')

  // Add item to cart
  await page.click('[data-testid="add-to-cart-button"]')

  // Go to cart
  await page.click('[data-testid="cart-button"]')

  // Proceed to checkout
  await page.click('[data-testid="checkout-button"]')

  // Fill shipping information
  await page.fill('[name="name"]', 'John Doe')
  await page.fill('[name="address"]', '123 Main St')
  await page.fill('[name="city"]', 'Austin')

  // Continue to payment
  await page.click('[data-testid="continue-to-payment"]')

  // Enter payment details (test card)
  await page.frameLocator('iframe[name="__privateStripeFrame"]')
    .locator('[name="cardnumber"]')
    .fill('4242424242424242')

  await page.frameLocator('iframe[name="__privateStripeFrame"]')
    .locator('[name="exp-date"]')
    .fill('1230')

  await page.frameLocator('iframe[name="__privateStripeFrame"]')
    .locator('[name="cvc"]')
    .fill('123')

  // Submit payment
  await page.click('[data-testid="pay-now-button"]')

  // Verify success page
  await expect(page).toHaveURL(/\/checkout\/success/)
  await expect(page.locator('text=Order Confirmed')).toBeVisible()
})
```

#### Task 7.4: Test Coverage Setup (2h)
**Story**: 1.8 - Testing Infrastructure

**Update**: `vitest.config.ts`
```typescript
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        '.next/',
        'coverage/',
        '**/*.config.{js,ts}',
        '**/*.d.ts',
      ],
      threshold: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
})
```

---

### DAY 13-14: Real-time Features (16 hours)

#### Task 8.1: Activate Realtime Subscriptions (6h)
**Story**: Multiple

**Update**: `/lib/supabase/realtime.ts`
```typescript
import { createClient } from '@/lib/supabase/client'

export function subscribeToOrders(customerId: string, callback: (payload: any) => void) {
  const supabase = createClient()

  const channel = supabase
    .channel('orders-changes')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'orders',
        filter: `customer_id=eq.${customerId}`,
      },
      callback
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}

export function subscribeToInventory(equipmentIds: string[], callback: (payload: any) => void) {
  const supabase = createClient()

  const channel = supabase
    .channel('inventory-changes')
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'equipment',
        filter: `id=in.(${equipmentIds.join(',')})`,
      },
      callback
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}
```

**Use in Components**:
```typescript
'use client'

import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { subscribeToOrders } from '@/lib/supabase/realtime'

export function OrdersList({ customerId }: { customerId: string }) {
  const queryClient = useQueryClient()

  useEffect(() => {
    const unsubscribe = subscribeToOrders(customerId, () => {
      // Invalidate queries to refetch data
      queryClient.invalidateQueries({ queryKey: ['orders'] })
    })

    return unsubscribe
  }, [customerId, queryClient])

  // ... rest of component
}
```

#### Task 8.2: Live Inventory Updates (4h)
#### Task 8.3: Live Order Tracking (4h)
#### Task 8.4: Real-time Notifications (2h)

---

### DAY 15: Admin Data Integration (8 hours)

#### Task 9.1: Connect Admin Dashboards (4h)
#### Task 9.2: Implement AI Approval Processing (3h)
#### Task 9.3: Add Analytics Calculations (1h)

---

## 📋 WEEK 4: ADVANCED FEATURES (40 hours)

### DAY 16-17: AI Flow Integration (16 hours)

#### Task 10.1: Connect Lead Qualification (3h)
**Story**: 6.1 - Lead Generation System

#### Task 10.2: Connect Equipment Recommendations (3h)
**Story**: 10.1 - Genkit AI Foundation

#### Task 10.3: Content Generation Dashboard (6h)
**Story**: 10.4 - Gemini Content Automation

#### Task 10.4: Implement Confidence Tiers (4h)
**Story**: 10.2 - Autonomous Business Operations

---

### DAY 18-19: Project & Media Management (16 hours)

#### Task 11.1: Project Management Dashboard (8h)
**Story**: 6.2 - Project Production Management

#### Task 11.2: Media Upload & Gallery (6h)
**Story**: 6.3 - Media Management System

#### Task 11.3: Social Media Publishing (2h)
**Story**: 10.4 - Gemini Content Automation

---

### DAY 20: Final Polish (8 hours)

#### Task 12.1: Fix All TypeScript Warnings (2h)
#### Task 12.2: Performance Optimization (2h)
#### Task 12.3: Add Loading Skeletons (2h)
#### Task 12.4: Final Testing & Bug Fixes (2h)

---

## ✅ Completion Checklist

### Infrastructure (100%)
- [x] Next.js 15 setup
- [x] TypeScript configuration
- [x] Database schema
- [x] Authentication system
- [ ] Route groups fixed
- [ ] Testing infrastructure complete

### Customer Features (Target: 100%)
- [ ] Registration & Login (100%)
- [ ] Customer Dashboard (100%)
- [ ] Profile Management (100%)
- [ ] Address Management (100%)
- [ ] Password Reset (100%)
- [ ] Notification Preferences (100%)

### E-Commerce (Target: 100%)
- [ ] Shopping Cart with validation (100%)
- [ ] Complete Checkout Flow (100%)
- [ ] Payment Methods (100%)
- [ ] Order Management (100%)
- [ ] Pricing Tiers (100%)

### Equipment (Target: 100%)
- [ ] Equipment Catalog with real data (100%)
- [ ] Rental Booking System (100%)
- [ ] Inventory Management with real-time (100%)

### Admin (Target: 100%)
- [ ] All dashboards with real data (100%)
- [ ] AI Approval Queue functional (100%)
- [ ] Analytics with calculations (100%)

### AI Flows (Target: 100%)
- [ ] All 10 flows integrated into UI (100%)
- [ ] Confidence tier system working (100%)
- [ ] Content generation accessible (100%)

### Communication (Target: 100%)
- [ ] Email triggers connected (100%)
- [ ] SMS triggers connected (100%)
- [ ] Automated sequences (100%)

### Testing (Target: 100%)
- [ ] Unit tests (80%+ coverage)
- [ ] Integration tests (all API routes)
- [ ] E2E tests (critical flows)
- [ ] CI/CD with tests

### Real-time (Target: 100%)
- [ ] Order updates live
- [ ] Inventory updates live
- [ ] Notification updates live

### Advanced (Target: 100%)
- [ ] Project Management
- [ ] Media Management
- [ ] SEO/LLMO Automation
- [ ] Google Workspace Integration

---

## 📊 Progress Tracking

### Week 1 Goals
- [ ] Route groups fixed
- [ ] Checkout flow complete
- [ ] Real data integrated
- [ ] AI flows connected
- [ ] Basic tests written

### Week 2 Goals
- [ ] Customer portal complete
- [ ] E-commerce features complete
- [ ] Communication automated
- [ ] Equipment & rentals functional

### Week 3 Goals
- [ ] 80%+ test coverage
- [ ] Real-time features active
- [ ] Admin dashboards functional
- [ ] All bugs fixed

### Week 4 Goals
- [ ] AI flows fully integrated
- [ ] Project management complete
- [ ] Media management complete
- [ ] Final polish complete

---

## 🎉 Definition of Done

A feature is **COMPLETE** when:
1. ✅ Code is written and working
2. ✅ Connected to real database (no mock data)
3. ✅ Tests are written and passing
4. ✅ TypeScript has no errors
5. ✅ UI has loading and error states
6. ✅ Responsive design works
7. ✅ Documented in code comments
8. ✅ Verified manually by testing

---

## 🚀 Success Criteria

The platform is **100% COMPLETE** when:

1. **All Stories Implemented** (110/110)
2. **Zero Mock Data** (all real Supabase queries)
3. **80%+ Test Coverage** (unit + integration + E2E)
4. **Zero TypeScript Errors**
5. **All Routes Functional**
6. **AI Flows Integrated**
7. **Real-time Features Active**
8. **Communication Automated**
9. **Build Succeeds**
10. **Ready for Production Deployment**

---

**Estimated Timeline**: 4 weeks (160 hours)
**Current Status**: 65% complete → **Target**: 100% complete
**Next Action**: Start Week 1, Day 1, Task 1.1

---

*This roadmap provides complete, step-by-step instructions to finish ALL remaining work and achieve a fully functional, production-ready platform with NOTHING missing.*
