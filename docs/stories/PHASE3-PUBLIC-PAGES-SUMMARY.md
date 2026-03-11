# Phase 3: Public Pages - Story Summary

## Overview
Phase 3 implements all public-facing pages using the public layout (top nav + footer). Total: 7 stories.

## Prerequisites
- Phase 1 complete (public layout with EGNavigation + Footer)
- Database schema available
- Equipment and services data in database

## Story List

### PHASE3.1: Build Equipment-Services Unified Page
**Priority**: P0 - Primary revenue page

**File**: `app/(public)/equipment-services/page.tsx`

**Description**:
CRITICAL - This is the UNIFIED page containing Equipment Catalog + Services + Sales + Rentals all in one interface. NOT separate pages.

**Components**:
- Tabbed interface: [Equipment] [Services] [Packages]
- Search and advanced filtering (category, brand, availability, price)
- Category navigation (Audio, Lighting, Video, Structures)
- Equipment cards with:
  - Image, name, brand, price (daily/weekly/purchase)
  - Real-time availability indicator
  - "Add to Cart" (sales) button
  - "Book Rental" button
  - Quick view modal with full specs
- Services section:
  - Installation services
  - Event production
  - Technical support
  - Custom packages
- Real-time availability from inventory_tracking table
- 360° equipment renders (future enhancement placeholder)

**Database Tables**:
- `equipment` - Product catalog
- `inventory_tracking` - Real-time availability
- `equipment_specifications` - Technical specs
- `pricing_tiers` - Customer-based pricing

**Acceptance Criteria**:
- Unified page displays all functionality
- Search and filtering work
- Real-time availability accurate
- Can add to cart and book rentals
- Mobile responsive
- Fast load time (<2s)

---

### PHASE3.2: Build Events Page
**Priority**: P1 - Service showcase

**File**: `app/(public)/events/page.tsx`

**Description**:
Showcase event production services and past events portfolio.

**Components**:
- Hero section (event production services)
- Service packages display (3-4 tiers)
- Past events portfolio grid
- Event type categories (Corporate, Weddings, Concerts, Festivals)
- Testimonials slider
- Contact form for event inquiries
- CTA section

**Database Tables**:
- `projects` - Past events
- `service_packages` - Event packages

**Acceptance Criteria**:
- Events page displays all content
- Portfolio grid with filtering
- Contact form submits correctly
- Images load efficiently

---

### PHASE3.3: Build Structures Page
**Priority**: P1 - Service showcase

**File**: `app/(public)/structures/page.tsx`

**Description**:
Display installation services for stages, trusses, rigging.

**Components**:
- Hero section (structure installation services)
- Structure types grid (Stages, Trusses, Rigging, Lighting Grids)
- Portfolio of installations
- Safety certifications display
- Technical capabilities
- Contact form
- CTA section

**Database Tables**:
- `projects` - Installation portfolio
- `equipment` (category: structures)

**Acceptance Criteria**:
- Structures page displays all sections
- Portfolio with images
- Contact form works
- Responsive design

---

### PHASE3.4: Build Brands Page
**Priority**: P2 - Brand showcase

**File**: `app/(public)/brands/page.tsx`

**Description**:
Display partner brands and equipment by brand.

**Components**:
- Brand logos grid (JBL, Chauvet, Shure, etc.)
- Brand filtering for equipment
- "View Equipment" links to equipment-services page with brand filter
- Partner testimonials (if available)
- Brand spotlight sections

**Database Tables**:
- `equipment` (brand field)
- Static brand information

**Acceptance Criteria**:
- Brand logos display in grid
- Links to equipment page with brand filter
- Responsive layout

---

### PHASE3.5: Build Projects Page
**Priority**: P1 - Portfolio showcase

**File**: `app/(public)/projects/page.tsx`

**Description**:
Display portfolio with social media integration.

**Components**:
- Portfolio grid with filters (Type, Industry, Date)
- Project cards with:
  - Featured image
  - Project name, client (if allowed), date
  - Equipment used
  - Brief description
  - View details button
- Integration with social media feed (Instagram, Facebook)
- Auto-sync with social posts (from social_media_posts table)
- Project detail modal/page
- CTA section

**Database Tables**:
- `projects` - Portfolio entries
- `social_media_posts` - Social feed integration
- `project_equipment` - Equipment used per project

**Acceptance Criteria**:
- Portfolio displays with filtering
- Social feed integrates correctly
- Project details show equipment used
- Images load efficiently
- Responsive gallery

---

### PHASE3.6: Build About Page
**Priority**: P2 - Company information

**File**: `app/(public)/about/page.tsx`

**Description**:
Company information, team, values.

**Components**:
- Company story section
- Mission and values
- Team member cards (optional)
- Business timeline
- Certifications and awards
- Service area map
- CTA section (Get Quote, Contact)

**Database Tables**:
- Static content (or `pages` table for CMS)

**Acceptance Criteria**:
- About page displays all content
- Professional layout
- Team section (if applicable)
- Responsive design

---

### PHASE3.7: Build Contact Page
**Priority**: P0 - Lead generation

**File**: `app/(public)/contact/page.tsx`

**Description**:
Contact form with AI-powered routing.

**Components**:
- Contact form with fields:
  - Name, Email, Phone
  - Inquiry type (Quote, Rental, Event, General)
  - Message
  - Preferred contact method
  - Urgency level
- AI-powered routing (triggers Genkit flow for lead qualification)
- Business hours display
- Location information
- Contact methods (phone, email, social)
- Map integration (Google Maps or similar - optional)
- Response time expectations

**Database Tables**:
- `leads` - Form submissions
- `ai_operations` - AI routing tracking

**Genkit Flow**:
- Lead qualification flow (exists, needs integration)

**Acceptance Criteria**:
- Form validates correctly
- Submission creates lead in database
- AI routing triggers and assigns to sales pipeline
- Confirmation message displays
- Email notification sent (admin + customer)
- Responsive design

---

## Implementation Notes

### Shared Components
- `EquipmentCard` - Equipment display
- `ServiceCard` - Service package display
- `ProjectCard` - Portfolio item
- `ContactForm` - Lead capture form
- `CTASection` - Call-to-action sections
- `Breadcrumbs` - Navigation breadcrumbs

### Styling
- Dark theme (black background, white text)
- Neon green and cyan accents
- Consistent spacing and typography
- High-quality images (WebP format)
- Smooth transitions and hover effects

### SEO Requirements
- Proper meta tags on all pages
- OpenGraph and Twitter Card tags
- Structured data (JSON-LD) for:
  - LocalBusiness (about page)
  - Product (equipment pages)
  - Service (services)
- Optimized images with alt text
- Fast load times (<2s)

### Performance
- Image optimization (Next.js Image component)
- Lazy loading for images
- Code splitting per page
- Minimal JavaScript bundle
- CDN for static assets

### Testing Checklist
- [ ] All pages render with public layout
- [ ] EGNavigation and Footer visible
- [ ] Links work correctly
- [ ] Forms submit successfully
- [ ] Images load properly
- [ ] Responsive on all devices
- [ ] SEO meta tags present
- [ ] Fast load times
- [ ] No console errors

---

## Success Criteria
- All 7 public pages functional
- Professional, modern design
- Fast performance (<2s load)
- Mobile responsive
- SEO optimized
- Lead generation working (contact forms)
- Equipment-services page is true UNIFIED interface

**Note**: Equipment-services page is THE primary revenue page combining catalog, services, sales, and rentals in ONE place.
