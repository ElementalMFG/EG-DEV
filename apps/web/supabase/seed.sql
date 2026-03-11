-- ===========================================================================
-- EG Sound and Lighting - Seed Data
-- Development and Testing Data
-- ===========================================================================

-- Clean existing data (optional - uncomment if needed)
-- TRUNCATE TABLE admin_users, customers, equipment, orders CASCADE;

-- ===========================================================================
-- ADMIN USERS
-- ===========================================================================

-- Create admin users (passwords need to be set via Supabase Auth)
INSERT INTO admin_users (id, email, first_name, last_name, role, is_active, created_at)
VALUES
  ('a1111111-1111-1111-1111-111111111111', 'admin@egsoundlighting.com', 'Super', 'Admin', 'super_admin', true, NOW()),
  ('a2222222-2222-2222-2222-222222222222', 'manager@egsoundlighting.com', 'Operations', 'Manager', 'operations_manager', true, NOW()),
  ('a3333333-3333-3333-3333-333333333333', 'sales@egsoundlighting.com', 'Sales', 'Rep', 'sales_rep', true, NOW())
ON CONFLICT (id) DO NOTHING;

-- ===========================================================================
-- EQUIPMENT CATEGORIES
-- ===========================================================================

INSERT INTO equipment_categories (id, name, slug, description, display_order)
VALUES
  ('c1111111-1111-1111-1111-111111111111', 'DJ Equipment', 'dj-equipment', 'Professional DJ controllers, turntables, and mixers', 1),
  ('c2222222-2222-2222-2222-222222222222', 'Lighting', 'lighting', 'Stage lighting, LEDs, moving heads, and effects', 2),
  ('c3333333-3333-3333-3333-333333333333', 'Audio Systems', 'audio-systems', 'Speakers, amplifiers, and sound reinforcement', 3),
  ('c4444444-4444-4444-4444-444444444444', 'Staging', 'staging', 'Stages, platforms, and structural elements', 4),
  ('c5555555-5555-5555-5555-555555555555', 'Video Equipment', 'video-equipment', 'Projectors, screens, and video walls', 5)
ON CONFLICT (id) DO NOTHING;

-- ===========================================================================
-- EQUIPMENT
-- ===========================================================================

-- DJ Equipment
INSERT INTO equipment (id, category_id, name, sku, description, price_per_day, price_per_week, sale_price, quantity_available, quantity_total, status)
VALUES
  -- DJ Controllers
  ('e1000001-0000-0000-0000-000000000001', 'c1111111-1111-1111-1111-111111111111',
   'Pioneer DDJ-1000', 'DJ-PDDJ-1000',
   'Professional 4-channel DJ controller with large jog wheels and studio-quality sound',
   150.00, 500.00, 1299.99, 3, 3, 'available'),

  ('e1000002-0000-0000-0000-000000000002', 'c1111111-1111-1111-1111-111111111111',
   'Technics SL-1200MK7', 'DJ-TECH-1200',
   'Industry standard direct drive turntable with high-torque motor',
   75.00, 250.00, 899.99, 6, 6, 'available'),

  ('e1000003-0000-0000-0000-000000000003', 'c1111111-1111-1111-1111-111111111111',
   'Allen & Heath Xone:96', 'DJ-AH-X96',
   'Premium 6-channel DJ mixer with built-in effects and EQs',
   200.00, 650.00, 2499.99, 2, 2, 'available'),

-- Lighting
  ('e2000001-0000-0000-0000-000000000001', 'c2222222-2222-2222-2222-222222222222',
   'Chauvet Rogue R2 Spot', 'LT-CHAU-R2SP',
   'High-powered 240W LED moving head with zoom and prism effects',
   120.00, 400.00, 3299.99, 8, 10, 'available'),

  ('e2000002-0000-0000-0000-000000000002', 'c2222222-2222-2222-2222-222222222222',
   'Martin MAC Aura XB', 'LT-MART-AXBA',
   'Compact LED wash light with backlight and stunning colors',
   100.00, 350.00, 2799.99, 12, 12, 'available'),

  ('e2000003-0000-0000-0000-000000000003', 'c2222222-2222-2222-2222-222222222222',
   'ADJ Mega Bar 50RGB RC', 'LT-ADJ-MB50',
   'LED bar with 8 sections and wireless DMX control',
   40.00, 130.00, 499.99, 20, 20, 'available'),

  ('e2000004-0000-0000-0000-000000000004', 'c2222222-2222-2222-2222-222222222222',
   'Elation Platinum Spot 5R', 'LT-ELAT-PS5R',
   'Lightweight moving head with gobos and 3-facet rotating prism',
   150.00, 500.00, 4199.99, 6, 8, 'available'),

-- Audio Systems
  ('e3000001-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333',
   'QSC K12.2 Active Speaker', 'AUD-QSC-K122',
   '2000W powered loudspeaker with 12" woofer and 1.75" compression driver',
   60.00, 200.00, 899.99, 16, 16, 'available'),

  ('e3000002-0000-0000-0000-000000000002', 'c3333333-3333-3333-3333-333333333333',
   'JBL SRX828SP Dual 18" Sub', 'AUD-JBL-828',
   'Powered dual 18" subwoofer with 2000W Class-D amplifier',
   100.00, 350.00, 2199.99, 8, 8, 'available'),

  ('e3000003-0000-0000-0000-000000000003', 'c3333333-3333-3333-3333-333333333333',
   'Yamaha QL5 Digital Mixer', 'AUD-YAM-QL5',
   '32-channel digital mixing console with touchscreen and effects',
   250.00, 850.00, 7999.99, 2, 2, 'available'),

  ('e3000004-0000-0000-0000-000000000004', 'c3333333-3333-3333-3333-333333333333',
   'Shure SM58 Microphone', 'AUD-SHU-SM58',
   'Industry standard dynamic vocal microphone',
   15.00, 50.00, 99.99, 30, 30, 'available'),

  ('e3000005-0000-0000-0000-000000000005', 'c3333333-3333-3333-3333-333333333333',
   'Sennheiser EW 135 G4 Wireless', 'AUD-SEN-EW135',
   'Professional wireless handheld microphone system',
   50.00, 175.00, 699.99, 10, 10, 'available'),

-- Staging
  ('e4000001-0000-0000-0000-000000000001', 'c4444444-4444-4444-4444-444444444444',
   'Staging Concepts Stage Deck 4x8', 'STG-SC-48',
   '4ft x 8ft aluminum stage deck with adjustable legs (24-48")',
   35.00, 120.00, 899.99, 40, 40, 'available'),

  ('e4000002-0000-0000-0000-000000000002', 'c4444444-4444-4444-4444-444444444444',
   'Intellistage Portable Stage Riser', 'STG-INT-RISR',
   '4ft x 4ft lightweight riser with carpet top',
   25.00, 85.00, 499.99, 24, 24, 'available'),

  ('e4000003-0000-0000-0000-000000000003', 'c4444444-4444-4444-4444-444444444444',
   'Stage Steps with Handrails', 'STG-STEP-HR',
   'Aluminum steps with safety handrails for stage access',
   20.00, 70.00, 399.99, 12, 12, 'available'),

-- Video Equipment
  ('e5000001-0000-0000-0000-000000000001', 'c5555555-5555-5555-5555-555555555555',
   'Epson Pro L1755U Projector', 'VID-EPS-L1755',
   '15000 lumen WUXGA laser projector with HDBaseT',
   400.00, 1400.00, 14999.99, 4, 4, 'available'),

  ('e5000002-0000-0000-0000-000000000002', 'c5555555-5555-5555-5555-555555555555',
   'Da-Lite Fast-Fold Screen 12x16', 'VID-DAL-FF1216',
   'Portable fast-fold projection screen 12ft x 16ft with case',
   150.00, 500.00, 4999.99, 3, 3, 'available'),

  ('e5000003-0000-0000-0000-000000000003', 'c5555555-5555-5555-5555-555555555555',
   'Blackmagic ATEM Mini Pro', 'VID-BM-ATMP',
   'Live production switcher with 4 HDMI inputs and streaming',
   75.00, 250.00, 595.00, 6, 6, 'available')

ON CONFLICT (id) DO NOTHING;

-- ===========================================================================
-- CUSTOMERS
-- ===========================================================================

-- Test customers with various tiers
INSERT INTO customers (id, email, first_name, last_name, name, phone, company, customer_tier, status, email_verified, registration_source, created_at)
VALUES
  ('c0000001-0000-0000-0000-000000000001', 'john.retail@example.com', 'John', 'Retail', 'John Retail', '+1-555-0101', NULL, 'retail', 'active', true, 'website', NOW() - INTERVAL '6 months'),

  ('c0000002-0000-0000-0000-000000000002', 'sarah.pro@example.com', 'Sarah', 'Pro', 'Sarah Pro', '+1-555-0102', 'Pro Events LLC', 'pro', 'active', true, 'website', NOW() - INTERVAL '1 year'),

  ('c0000003-0000-0000-0000-000000000003', 'mike.enterprise@example.com', 'Mike', 'Enterprise', 'Mike Enterprise', '+1-555-0103', 'EventCo International', 'enterprise', 'active', true, 'sales_outreach', NOW() - INTERVAL '2 years'),

  ('c0000004-0000-0000-0000-000000000004', 'lisa.vip@example.com', 'Lisa', 'VIP', 'Lisa VIP', '+1-555-0104', 'Elite Productions', 'vip', 'active', true, 'referral', NOW() - INTERVAL '3 years'),

  ('c0000005-0000-0000-0000-000000000005', 'bob.newuser@example.com', 'Bob', 'New', 'Bob New', '+1-555-0105', NULL, 'retail', 'active', true, 'website', NOW() - INTERVAL '1 week'),

  ('c0000006-0000-0000-0000-000000000006', 'emily.venue@example.com', 'Emily', 'Venue', 'Emily Venue', '+1-555-0106', 'Grand Ballroom Events', 'enterprise', 'active', true, 'partner', NOW() - INTERVAL '18 months'),

  ('c0000007-0000-0000-0000-000000000007', 'david.dj@example.com', 'David', 'DJ', 'David DJ', '+1-555-0107', 'DJ Soundwave', 'pro', 'active', true, 'website', NOW() - INTERVAL '8 months')

ON CONFLICT (id) DO NOTHING;

-- ===========================================================================
-- SAMPLE ORDERS
-- ===========================================================================

-- Order 1: Recent retail purchase
INSERT INTO orders (id, customer_id, order_type, order_number, subtotal, tax_amount, discount_amount, total_amount, status, payment_status, payment_method, created_at)
VALUES
  ('o0000001-0000-0000-0000-000000000001', 'c0000001-0000-0000-0000-000000000001', 'sale', 'ORD-2025-0001', 99.99, 10.00, 0, 109.99, 'completed', 'paid', 'credit_card', NOW() - INTERVAL '2 days')
ON CONFLICT (id) DO NOTHING;

INSERT INTO order_items (order_id, equipment_id, quantity, unit_price, subtotal)
VALUES
  ('o0000001-0000-0000-0000-000000000001', 'e3000004-0000-0000-0000-000000000004', 1, 99.99, 99.99);

-- Order 2: Enterprise order (pending)
INSERT INTO orders (id, customer_id, order_type, order_number, subtotal, tax_amount, discount_amount, total_amount, status, payment_status, payment_method, created_at)
VALUES
  ('o0000002-0000-0000-0000-000000000002', 'c0000003-0000-0000-0000-000000000003', 'sale', 'ORD-2025-0002', 15999.92, 1600.00, 2399.99, 15199.93, 'pending', 'pending', 'purchase_order', NOW() - INTERVAL '1 day')
ON CONFLICT (id) DO NOTHING;

INSERT INTO order_items (order_id, equipment_id, quantity, unit_price, subtotal)
VALUES
  ('o0000002-0000-0000-0000-000000000002', 'e3000003-0000-0000-0000-000000000003', 2, 7999.96, 15999.92);

-- ===========================================================================
-- SAMPLE RENTALS
-- ===========================================================================

-- Rental 1: Active rental (Pro customer)
INSERT INTO rentals (id, customer_id, rental_number, start_date, end_date, status, subtotal, tax_amount, total_amount, deposit_amount, payment_status, created_at)
VALUES
  ('r0000001-0000-0000-0000-000000000001', 'c0000002-0000-0000-0000-000000000002', 'RENT-2025-0001',
   NOW() + INTERVAL '3 days', NOW() + INTERVAL '5 days', 'confirmed', 560.00, 56.00, 616.00, 200.00, 'deposit_paid', NOW() - INTERVAL '1 week')
ON CONFLICT (id) DO NOTHING;

INSERT INTO rental_items (rental_id, equipment_id, quantity, daily_rate, total_cost)
VALUES
  ('r0000001-0000-0000-0000-000000000001', 'e2000001-0000-0000-0000-000000000001', 2, 120.00, 480.00),
  ('r0000001-0000-0000-0000-000000000001', 'e2000003-0000-0000-0000-000000000003', 2, 40.00, 160.00);

-- Rental 2: Completed rental (VIP customer)
INSERT INTO rentals (id, customer_id, rental_number, start_date, end_date, status, subtotal, tax_amount, total_amount, deposit_amount, payment_status, created_at, returned_at)
VALUES
  ('r0000002-0000-0000-0000-000000000002', 'c0000004-0000-0000-0000-000000000004', 'RENT-2025-0002',
   NOW() - INTERVAL '10 days', NOW() - INTERVAL '8 days', 'returned', 1300.00, 130.00, 1430.00, 500.00, 'fully_paid', NOW() - INTERVAL '15 days', NOW() - INTERVAL '8 days')
ON CONFLICT (id) DO NOTHING;

INSERT INTO rental_items (rental_id, equipment_id, quantity, daily_rate, total_cost)
VALUES
  ('r0000002-0000-0000-0000-000000000002', 'e3000001-0000-0000-0000-000000000001', 4, 60.00, 480.00),
  ('r0000002-0000-0000-0000-000000000002', 'e3000002-0000-0000-0000-000000000002', 2, 100.00, 400.00),
  ('r0000002-0000-0000-0000-000000000002', 'e1000001-0000-0000-0000-000000000001', 1, 150.00, 300.00),
  ('r0000002-0000-0000-0000-000000000002', 'e3000005-0000-0000-0000-000000000005', 2, 50.00, 200.00);

-- ===========================================================================
-- LEADS
-- ===========================================================================

INSERT INTO leads (id, email, first_name, last_name, phone, company, source, status, lead_score, estimated_value, created_at)
VALUES
  ('l0000001-0000-0000-0000-000000000001', 'potential@bigwedding.com', 'Jennifer', 'Smith', '+1-555-0201', NULL, 'website_form', 'new', 75, 5000.00, NOW() - INTERVAL '2 hours'),

  ('l0000002-0000-0000-0000-000000000002', 'events@corporateusa.com', 'Robert', 'Johnson', '+1-555-0202', 'Corporate USA', 'sales_outreach', 'qualified', 85, 15000.00, NOW() - INTERVAL '3 days'),

  ('l0000003-0000-0000-0000-000000000003', 'festival@summerfest.org', 'Maria', 'Garcia', '+1-555-0203', 'Summer Music Festival', 'referral', 'contacted', 90, 50000.00, NOW() - INTERVAL '1 week')

ON CONFLICT (id) DO NOTHING;

-- ===========================================================================
-- BLOG POSTS (for content system)
-- ===========================================================================

INSERT INTO blog_posts (id, title, slug, content, excerpt, category, author_id, status, published_at, created_at)
VALUES
  ('b0000001-0000-0000-0000-000000000001',
   'Ultimate Guide to Event Lighting',
   'ultimate-guide-event-lighting',
   '<p>Professional event lighting can transform any venue...</p>',
   'Learn how to choose the right lighting equipment for your next event',
   'guides', 'a1111111-1111-1111-1111-111111111111', 'published', NOW() - INTERVAL '1 month', NOW() - INTERVAL '1 month'),

  ('b0000002-0000-0000-0000-000000000002',
   'Top 10 DJ Controllers for 2025',
   'top-10-dj-controllers-2025',
   '<p>The best DJ controllers combine quality, features, and value...</p>',
   'Our picks for the best DJ controllers available this year',
   'equipment_reviews', 'a1111111-1111-1111-1111-111111111111', 'published', NOW() - INTERVAL '2 weeks', NOW() - INTERVAL '2 weeks'),

  ('b0000003-0000-0000-0000-000000000003',
   'How to Plan a Corporate Event',
   'how-to-plan-corporate-event',
   '<p>Planning a successful corporate event requires attention to detail...</p>',
   'Step-by-step guide to corporate event planning',
   'event_planning', 'a2222222-2222-2222-2222-222222222222', 'draft', NULL, NOW() - INTERVAL '3 days')

ON CONFLICT (id) DO NOTHING;

-- ===========================================================================
-- EQUIPMENT IMAGES (placeholder data)
-- ===========================================================================

-- Add some image URLs to equipment (update existing records)
UPDATE equipment SET image_url = 'https://placehold.co/600x400/4f46e5/ffffff?text=Pioneer+DDJ-1000'
WHERE id = 'e1000001-0000-0000-0000-000000000001';

UPDATE equipment SET image_url = 'https://placehold.co/600x400/4f46e5/ffffff?text=Technics+SL-1200'
WHERE id = 'e1000002-0000-0000-0000-000000000002';

UPDATE equipment SET image_url = 'https://placehold.co/600x400/4f46e5/ffffff?text=Moving+Head+Light'
WHERE id = 'e2000001-0000-0000-0000-000000000001';

UPDATE equipment SET image_url = 'https://placehold.co/600x400/4f46e5/ffffff?text=QSC+Speaker'
WHERE id = 'e3000001-0000-0000-0000-000000000001';

UPDATE equipment SET image_url = 'https://placehold.co/600x400/4f46e5/ffffff?text=Stage+Deck'
WHERE id = 'e4000001-0000-0000-0000-000000000001';

-- ===========================================================================
-- NOTIFICATION QUEUE (test notifications)
-- ===========================================================================

INSERT INTO notification_queue (id, channel, recipient_email, recipient_phone, priority, status, scheduled_for, created_at, email_data, sms_data)
VALUES
  ('n0000001-0000-0000-0000-000000000001', 'email', 'john.retail@example.com', NULL, 'normal', 'pending', NOW() + INTERVAL '1 hour', NOW(),
   jsonb_build_object('subject', 'Order Confirmation', 'to', 'john.retail@example.com', 'template', 'order_confirmation'),
   NULL),

  ('n0000002-0000-0000-0000-000000000002', 'sms', NULL, '+1-555-0102', 'high', 'pending', NOW() + INTERVAL '2 days', NOW(),
   NULL,
   jsonb_build_object('to', '+1-555-0102', 'message', 'Rental pickup reminder: Your equipment is ready for pickup tomorrow'))

ON CONFLICT (id) DO NOTHING;

-- ===========================================================================
-- SUMMARY
-- ===========================================================================

DO $$
DECLARE
  admin_count INT;
  customer_count INT;
  equipment_count INT;
  order_count INT;
  rental_count INT;
  lead_count INT;
BEGIN
  SELECT COUNT(*) INTO admin_count FROM admin_users;
  SELECT COUNT(*) INTO customer_count FROM customers;
  SELECT COUNT(*) INTO equipment_count FROM equipment;
  SELECT COUNT(*) INTO order_count FROM orders;
  SELECT COUNT(*) INTO rental_count FROM rentals;
  SELECT COUNT(*) INTO lead_count FROM leads;

  RAISE NOTICE '========================================';
  RAISE NOTICE 'EG Sound and Lighting - Seed Data Applied';
  RAISE NOTICE '========================================';
  RAISE NOTICE 'Admin Users:  %', admin_count;
  RAISE NOTICE 'Customers:    %', customer_count;
  RAISE NOTICE 'Equipment:    %', equipment_count;
  RAISE NOTICE 'Orders:       %', order_count;
  RAISE NOTICE 'Rentals:      %', rental_count;
  RAISE NOTICE 'Leads:        %', lead_count;
  RAISE NOTICE '========================================';
  RAISE NOTICE 'Ready for testing!';
  RAISE NOTICE '========================================';
END $$;
