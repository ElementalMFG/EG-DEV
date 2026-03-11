# API Endpoints Reference

**Platform:** EG Sound and Lighting
**Last Updated:** 2025-10-16

This document provides a comprehensive reference for all API endpoints in the platform.

---

## 📋 Table of Contents

1. [Authentication](#authentication)
2. [Customers](#customers)
3. [Equipment](#equipment)
4. [Rentals](#rentals)
5. [Orders](#orders)
6. [Leads](#leads)
7. [Content](#content)
8. [Schedule](#schedule)
9. [AI Operations](#ai-operations)
10. [Payments](#payments)

---

## 🔐 Authentication

All API endpoints require authentication unless otherwise specified. Authentication is handled via Supabase session cookies.

**Headers:**
```
Cookie: sb-access-token=<token>
```

**Error Response:**
```json
{
  "error": "Unauthorized",
  "status": 401
}
```

---

## 👥 Customers

### GET `/api/customers`

Retrieve customer list with optional filtering.

**Authentication:** Required (Admin)

**Query Parameters:**
- `limit` (number, default: 50) - Maximum number of results
- `tier` (string, optional) - Filter by customer tier

**Response:**
```json
{
  "customers": [
    {
      "id": "uuid",
      "full_name": "John Doe",
      "company_name": "Tech Corp",
      "customer_tier": "platinum",
      "email": "john@techcorp.com",
      "created_at": "2024-01-15T10:00:00Z"
    }
  ]
}
```

**Customer Tiers:**
- `platinum` - Highest tier
- `vip` - VIP customers
- `dealer` - Dealer accounts
- `contractor` - Contractor accounts
- `retail` - Retail customers

**Example:**
```bash
GET /api/customers?limit=10&tier=platinum
```

---

## 🎧 Equipment

### GET `/api/equipment`

Retrieve equipment inventory with availability.

**Authentication:** Optional (public endpoint)

**Query Parameters:**
- `limit` (number, default: 100) - Maximum number of results
- `category` (string, optional) - Filter by category
- `status` (string, optional) - Filter by status

**Response:**
```json
{
  "equipment": [
    {
      "id": "uuid",
      "name": "Yamaha QL5 Digital Mixer",
      "brand": "Yamaha",
      "category": "audio",
      "description": "Professional mixing console",
      "daily_rate": 350.00,
      "image_url": "https://...",
      "status": "available",
      "quantity_available": 3,
      "quantity_total": 5,
      "featured": true,
      "rating": 4.8,
      "review_count": 12
    }
  ]
}
```

**Equipment Status:**
- `available` - Ready to rent
- `rented` - Currently rented out
- `maintenance` - Under maintenance
- `retired` - No longer available

**Example:**
```bash
GET /api/equipment?category=audio&status=available&limit=20
```

---

## 📦 Rentals

### GET `/api/rentals/customer`

Get authenticated customer's rental history and active rentals.

**Authentication:** Required (Customer)

**Query Parameters:**
- `status` (string, default: 'active') - Filter by rental status

**Response:**
```json
{
  "rentals": [
    {
      "id": "uuid",
      "rental_number": "RENT-2024-001",
      "equipment_name": "QSC K12.2 Speakers",
      "equipment_id": "uuid",
      "quantity": 2,
      "status": "active",
      "rental_start_date": "2024-10-20T14:00:00Z",
      "rental_end_date": "2024-10-22T14:00:00Z",
      "delivery_method": "pickup",
      "delivery_address": null,
      "total_cost": 450.00,
      "deposit_amount": 100.00,
      "days_remaining": 3
    }
  ]
}
```

**Rental Status:**
- `confirmed` - Rental confirmed
- `prepared` - Equipment prepared
- `picked_up` - Customer picked up
- `active` - Currently active
- `overdue` - Past return date

### GET `/api/rentals/admin`

Get all active rentals for admin operations view (next 48 hours).

**Authentication:** Required (Admin)

**Response:**
```json
{
  "rentals": [
    {
      "id": "uuid",
      "customer": "John Doe",
      "equipment": "PA System Package",
      "type": "pickup",
      "time": "Today, 2:00 PM",
      "status": "scheduled",
      "location": "123 Main St",
      "contact": "(555) 123-4567"
    }
  ]
}
```

**Rental Types:**
- `pickup` - Customer pickup
- `delivery` - Delivery to customer
- `return` - Equipment return

---

## 🛒 Orders

### GET `/api/orders`

Retrieve order history for authenticated customer.

**Authentication:** Required (Customer)

**Query Parameters:**
- `limit` (number, default: 20)
- `status` (string, optional)

**Response:**
```json
{
  "orders": [
    {
      "id": "uuid",
      "order_number": "ORD-2024-001",
      "status": "delivered",
      "total_amount": 2450.00,
      "created_at": "2024-10-01T10:00:00Z",
      "items": [
        {
          "equipment_name": "Shure SM58",
          "quantity": 4,
          "unit_price": 100.00
        }
      ]
    }
  ]
}
```

---

## 💼 Leads

### GET `/api/leads`

Get sales leads with AI qualification data.

**Authentication:** Required (Admin)

**Query Parameters:**
- `limit` (number, default: 50)
- `status` (string, optional) - Filter by lead status

**Response:**
```json
{
  "leads": [
    {
      "id": "uuid",
      "name": "Sarah Johnson",
      "company": "Tech Conference 2025",
      "value": 12500,
      "probability": 85,
      "ai_confidence": 92,
      "status": "hot",
      "next_action": "Send equipment list",
      "last_contact": "2024-10-15T14:00:00Z",
      "email": "sarah@techconf.com",
      "phone": "(555) 987-6543",
      "deal_stage": "proposal",
      "priority": "high"
    }
  ]
}
```

**Lead Status:**
- `hot` - High probability close
- `quoted` - Quote sent
- `closing_soon` - Near close
- `nurturing` - Long-term nurture

---

## 📝 Content

### GET `/api/blog`

Retrieve blog posts for content management.

**Authentication:** Required (Admin)

**Query Parameters:**
- `limit` (number, default: 20)
- `status` (string, optional) - Filter by publish status

**Response:**
```json
{
  "content": [
    {
      "id": "uuid",
      "type": "blog_post",
      "title": "Top 10 Audio Equipment Trends for 2025",
      "status": "published",
      "ai_generated": true,
      "ai_score": 94,
      "publish_date": "2024-10-15T09:00:00Z",
      "views": 1247,
      "engagement": null
    }
  ]
}
```

**Content Status:**
- `draft` - Not published
- `scheduled` - Scheduled for publishing
- `published` - Live on site

---

## 📅 Schedule

### GET `/api/schedule`

Get aggregated schedule from multiple sources (next 48 hours).

**Authentication:** Required (Admin)

**Data Sources:**
- Rental pickups/deliveries
- Scheduled blog posts
- Email campaigns (future)

**Response:**
```json
{
  "schedule": [
    {
      "id": "rental-pickup-abc123",
      "type": "rental_pickup",
      "title": "Equipment Pickup - John Doe",
      "time": "2024-10-16T14:00:00Z",
      "status": "scheduled",
      "details": "PA System Package"
    },
    {
      "id": "content-def456",
      "type": "content_publish",
      "title": "Publish Blog: Audio Equipment Guide",
      "time": "2024-10-17T09:00:00Z",
      "status": "scheduled",
      "details": "SEO optimized • Auto-share to social media"
    }
  ]
}
```

**Schedule Types:**
- `rental_pickup` - Equipment pickup
- `rental_return` - Equipment return
- `content_publish` - Blog/content publishing
- `email_campaign` - Email campaign (future)
- `maintenance` - Equipment maintenance (future)

---

## 🤖 AI Operations

### GET `/api/ai/operations`

Get AI operations activity feed.

**Authentication:** Required (Admin)

**Status:** ⚠️ Stub endpoint (Phase 10.x)

**Query Parameters:**
- `limit` (number, default: 20)

**Current Response:**
```json
{
  "operations": [],
  "message": "AI operations tracking will be available in Phase 10.x"
}
```

**Future Response:**
```json
{
  "operations": [
    {
      "id": "uuid",
      "agent": "Email Responder",
      "action": "Sent follow-up email to customer",
      "result": "success",
      "timestamp": "2024-10-16T10:30:00Z",
      "details": "Response time: 2.3s • Personalization: 94%",
      "type": "email"
    }
  ]
}
```

### GET `/api/ai/approvals`

Get AI-generated content awaiting approval.

**Authentication:** Required (Admin)

**Status:** ⚠️ Stub endpoint (Phase 10.x)

**Current Response:**
```json
{
  "approvals": [],
  "message": "AI approval queue will be available in Phase 10.x"
}
```

**Future Response:**
```json
{
  "approvals": [
    {
      "id": "uuid",
      "type": "blog_post",
      "title": "Equipment Trends 2025",
      "description": "AI-generated blog post",
      "ai_confidence": 92,
      "created_at": "2024-10-16T09:00:00Z",
      "priority": "high"
    }
  ]
}
```

### POST `/api/ai/approvals`

Approve or reject AI-generated content.

**Authentication:** Required (Admin)

**Request Body:**
```json
{
  "id": "uuid",
  "action": "approve"
}
```

**Actions:**
- `approve` - Approve content
- `reject` - Reject content

**Response:**
```json
{
  "success": true
}
```

---

## 💳 Payments

### POST `/api/payments/create-intent`

Create Stripe payment intent for order.

**Authentication:** Required (Customer)

**Request Body:**
```json
{
  "amount": 2450.00,
  "order_id": "uuid"
}
```

**Response:**
```json
{
  "clientSecret": "pi_xxx_secret_xxx",
  "paymentIntentId": "pi_xxx"
}
```

### POST `/api/webhooks/stripe`

Handle Stripe webhook events.

**Authentication:** Stripe signature verification

**Events Handled:**
- `payment_intent.succeeded`
- `payment_intent.payment_failed`
- `charge.refunded`

---

## 🔧 Common Patterns

### Error Handling

All endpoints use consistent error responses:

```json
{
  "error": "Error message",
  "status": 400
}
```

**Common Status Codes:**
- `200` - Success
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

### Pagination

For endpoints returning large datasets:

```bash
GET /api/endpoint?limit=20&offset=40
```

### Filtering

Multiple filters can be combined:

```bash
GET /api/equipment?category=audio&status=available&brand=Yamaha
```

### Date Formats

All dates use ISO 8601 format:

```
2024-10-16T14:30:00Z
```

---

## 📊 Rate Limiting

**Current:** No rate limiting implemented
**Future:** 100 requests per minute per user

---

## 🔒 Security

- All endpoints use HTTPS in production
- Row Level Security (RLS) enforced on database
- Session-based authentication
- CORS configured for allowed origins
- Input validation on all endpoints
- SQL injection prevention via Supabase client

---

## 📝 Notes

- Stub endpoints are marked with ⚠️ and will be implemented in Phase 10.x
- All monetary values are in USD
- Timestamps are in UTC
- Pagination defaults can be overridden
- Empty arrays returned when no data found

---

**Document Version:** 1.0
**Maintained By:** Development Team
**Questions:** See main documentation or CLAUDE.md
