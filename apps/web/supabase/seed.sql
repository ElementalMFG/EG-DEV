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
  ('a2222222-2222-2222-2222-222222222222', 'manager@egsoundlighting.com', 'Operations', 'Manager', 'manager', true, NOW()),
  ('a3333333-3333-3333-3333-333333333333', 'sales@egsoundlighting.com', 'Sales', 'Rep', 'sales', true, NOW())
ON CONFLICT (id) DO NOTHING;

-- ===========================================================================
-- EQUIPMENT CATEGORIES
-- ===========================================================================

INSERT INTO equipment_categories (id, name, slug, description, display_order)
VALUES
  ('c3333333-3333-3333-3333-333333333333', 'Audio Systems', 'audio-systems', 'Professional Audio Systems gear and accessories', 1),
  ('c2222222-2222-2222-2222-222222222222', 'Lighting', 'lighting', 'Professional Lighting gear and accessories', 2),
  ('c5555555-5555-5555-5555-555555555555', 'Video Equipment', 'video-equipment', 'Professional Video Equipment gear and accessories', 3),
  ('c4444444-4444-4444-4444-444444444444', 'Staging', 'staging', 'Professional Staging gear and accessories', 4),
  ('c6666666-6666-6666-6666-666666666666', 'Effects', 'effects', 'Professional Effects gear and accessories', 5),
  ('c7777777-7777-7777-7777-777777777777', 'Power', 'power', 'Professional Power gear and accessories', 6),
  ('c8888888-8888-8888-8888-888888888888', 'Rigging', 'rigging', 'Professional Rigging gear and accessories', 7),
  ('c1111111-1111-1111-1111-111111111111', 'DJ Equipment', 'dj-equipment', 'Professional DJ Equipment gear and accessories', 8)
ON CONFLICT (id) DO NOTHING;

-- ===========================================================================
-- REAL INVENTORY EQUIPMENT
-- ===========================================================================

INSERT INTO equipment (id, category_id, name, slug, category, subcategory, equipment_type, brand, sku, description, rental_price_daily, rental_price_weekly, sale_price, available_quantity, total_quantity, availability_status, primary_image_url)
VALUES
  ('e0000001-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Incubus Sub Triple 21" subwoofer', 'void-incubus-sub-triple-21-subwoofer', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0001', 'Void Incubus Sub Triple 21" subwoofer - Professional Sound Reinforcement', 400.00, 1400.00, 8000.00, 4, 4, 'available', '/images/equipment/void_incubus_sub_triple_21__subwoofer.png'),
  ('e0000002-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Hyperfold Quad 15" subwoofer', 'void-hyperfold-quad-15-subwoofer', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0002', 'Void Hyperfold Quad 15" subwoofer - Professional Sound Reinforcement', 300.00, 1050.00, 6000.00, 4, 4, 'available', '/images/equipment/void_hyperfold_quad_15__subwoofer.png'),
  ('e0000003-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Stasys Xair Dual 18" subwoofer', 'void-stasys-xair-dual-18-subwoofer', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0003', 'Void Stasys Xair Dual 18" subwoofer - Professional Sound Reinforcement', 250.00, 875.00, 5000.00, 6, 6, 'available', '/images/equipment/void_stasys_xair_dual_18__subwoofer.jpg'),
  ('e0000004-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Sub Vantage Quad 15" subwoofer', 'void-sub-vantage-quad-15-subwoofer', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0004', 'Void Sub Vantage Quad 15" subwoofer - Professional Sound Reinforcement', 250.00, 875.00, 5000.00, 2, 2, 'available', '/images/equipment/void_sub_vantage_quad_15__subwoofer.jpg'),
  ('e0000005-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Stasys 118 Single 18" subwoofer', 'void-stasys-118-single-18-subwoofer', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0005', 'Void Stasys 118 Single 18" subwoofer - Professional Sound Reinforcement', 150.00, 525.00, 3000.00, 2, 2, 'available', '/images/equipment/void_stasys_118_single_18__subwoofer.jpg'),
  ('e0000006-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void nexus XL Single 21" subwoofer', 'void-nexus-xl-single-21-subwoofer', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0006', 'Void nexus XL Single 21" subwoofer - Professional Sound Reinforcement', 250.00, 875.00, 5000.00, 10, 10, 'available', '/images/equipment/void_nexus_xl_single_21__subwoofer.jpg'),
  ('e0000007-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void nexus Q quad 12" subwoofer', 'void-nexus-q-quad-12-subwoofer', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0007', 'Void nexus Q quad 12" subwoofer - Professional Sound Reinforcement', 250.00, 875.00, 5000.00, 2, 2, 'available', '/images/equipment/void_nexus_q_quad_12__subwoofer.png'),
  ('e0000008-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void horn extention', 'void-horn-extention', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0008', 'Void horn extention - Professional Sound Reinforcement', 200.00, 700.00, 4000.00, 4, 4, 'available', '/images/equipment/void_horn_extention.jpg'),
  ('e0000009-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Air Array Loudspeaker', 'void-air-array-loudspeaker', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0009', 'Void Air Array Loudspeaker - Professional Sound Reinforcement', 550.00, 1925.00, 11000.00, 2, 2, 'available', '/images/equipment/void_air_array_loudspeaker.jpg'),
  ('e0000010-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Nexus 6 Loudspeaker', 'void-nexus-6-loudspeaker', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0010', 'Void Nexus 6 Loudspeaker - Professional Sound Reinforcement', 450.00, 1575.00, 9000.00, 2, 2, 'available', '/images/equipment/void_nexus_6_loudspeaker.png'),
  ('e0000011-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Air Motion Loudspeaker', 'void-air-motion-loudspeaker', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0011', 'Void Air Motion Loudspeaker - Professional Sound Reinforcement', 200.00, 700.00, 4000.00, 2, 2, 'available', '/images/equipment/void_air_motion_loudspeaker.png'),
  ('e0000012-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Tri Motion Loudspeaker', 'void-tri-motion-loudspeaker', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0012', 'Void Tri Motion Loudspeaker - Professional Sound Reinforcement', 250.00, 875.00, 5000.00, 2, 2, 'available', '/images/equipment/void_tri_motion_loudspeaker.jpg'),
  ('e0000013-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Air Vantage Loudspeaker', 'void-air-vantage-loudspeaker', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0013', 'Void Air Vantage Loudspeaker - Professional Sound Reinforcement', 150.00, 525.00, 3000.00, 2, 2, 'available', '/images/equipment/void_air_vantage_loudspeaker.jpg'),
  ('e0000014-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Airten V3 Loudspeaker', 'void-airten-v3-loudspeaker', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0014', 'Void Airten V3 Loudspeaker - Professional Sound Reinforcement', 150.00, 525.00, 3000.00, 2, 2, 'available', '/images/equipment/void_airten_v3_loudspeaker.jpg'),
  ('e0000015-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Air8', 'void-air8', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0015', 'Void Air8 - Professional Sound Reinforcement', 100.00, 350.00, 2000.00, 2, 2, 'available', '/images/equipment/void_air8.png'),
  ('e0000016-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Venu 212 V2', 'void-venu-212-v2', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0016', 'Void Venu 212 V2 - Professional Sound Reinforcement', 100.00, 350.00, 2000.00, 1, 1, 'available', '/images/equipment/void_venu_212_v2.jpg'),
  ('e0000017-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Bias Q2  Amplifier', 'void-bias-q2-amplifier', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0017', 'Void Bias Q2  Amplifier - Professional Sound Reinforcement', 75.00, 262.50, 1500.00, 1, 1, 'available', '/images/equipment/void_bias_q2__amplifier.jpg'),
  ('e0000018-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Bias Q5 Amplifier', 'void-bias-q5-amplifier', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0018', 'Void Bias Q5 Amplifier - Professional Sound Reinforcement', 150.00, 525.00, 3000.00, 13, 13, 'available', '/images/equipment/void_bias_q5_amplifier.jpg'),
  ('e0000019-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Void Bias Q1 Amplifier', 'void-bias-q1-amplifier', 'audio', 'Sound Reinforcement', 'Audio', 'Void', 'EG-AUD-0019', 'Void Bias Q1 Amplifier - Professional Sound Reinforcement', 50.00, 175.00, 1000.00, 1, 1, 'available', '/images/equipment/void_bias_q1_amplifier.png'),
  ('e0000020-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'QSC HPR122i stage monitor', 'qsc-hpr122i-stage-monitor', 'audio', 'Sound Reinforcement', 'Audio', 'QSC', 'EG-AUD-0020', 'QSC HPR122i stage monitor - Professional Sound Reinforcement', 50.00, 175.00, 1000.00, 4, 4, 'available', '/images/equipment/qsc_hpr122i_stage_monitor.jpg'),
  ('e0000021-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Midas M32', 'midas-m32', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', 'Midas', 'EG-AUD-0021', 'Midas M32 - Professional Sound Reinforcement', 200.00, 700.00, 4000.00, 1, 1, 'available', '/images/equipment/midas_m32.jpg'),
  ('e0000022-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Midas C32 rack', 'midas-c32-rack', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', 'Midas', 'EG-AUD-0022', 'Midas C32 rack - Professional Sound Reinforcement', 75.00, 262.50, 1500.00, 1, 1, 'available', '/images/equipment/midas_c32_rack.jpg'),
  ('e0000023-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Midas DL16', 'midas-dl16', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', 'Midas', 'EG-AUD-0023', 'Midas DL16 - Professional Sound Reinforcement', 50.00, 175.00, 1000.00, 1, 1, 'available', '/images/equipment/midas_dl16.jpg'),
  ('e0000024-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Midas DL32', 'midas-dl32', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', 'Midas', 'EG-AUD-0024', 'Midas DL32 - Professional Sound Reinforcement', 50.00, 175.00, 1000.00, 1, 1, 'maintenance', '/images/equipment/midas_dl32.jpg'),
  ('e0000025-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Behringer x32 rack', 'behringer-x32-rack', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', 'Behringer', 'EG-AUD-0025', 'Behringer x32 rack - Professional Sound Reinforcement', 75.00, 262.50, 1500.00, 1, 1, 'available', '/images/equipment/behringer_x32_rack.jpg'),
  ('e0000026-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Behringer x32 producer', 'behringer-x32-producer', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', 'Behringer', 'EG-AUD-0026', 'Behringer x32 producer - Professional Sound Reinforcement', 100.00, 350.00, 2000.00, 1, 1, 'available', '/images/equipment/behringer_x32_producer.jpg'),
  ('e0000027-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Behringer S32', 'behringer-s32', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', 'Behringer', 'EG-AUD-0027', 'Behringer S32 - Professional Sound Reinforcement', 75.00, 262.50, 1500.00, 1, 1, 'available', '/images/equipment/behringer_s32.jpg'),
  ('e0000028-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Mics', 'mics', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', NULL, 'EG-AUD-0028', 'Mics - Professional Sound Reinforcement', 100.00, 350.00, 2000.00, 2, 2, 'available', '/images/equipment/mics.jpg'),
  ('e0000029-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Shure wireless', 'shure-wireless', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', 'Shure', 'EG-AUD-0029', 'Shure wireless - Professional Sound Reinforcement', 100.00, 350.00, 2000.00, 2, 2, 'available', '/images/equipment/shure_wireless.jpg'),
  ('e0000030-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'ULP4 W/ SM58 wireless mic', 'ulp4-w-sm58-wireless-mic', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', NULL, 'EG-AUD-0030', 'ULP4 W/ SM58 wireless mic - Professional Sound Reinforcement', 100.00, 350.00, 2000.00, 2, 2, 'available', '/images/equipment/ulp4_w__sm58_wireless_mic.jpg'),
  ('e0000031-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'SM58', 'sm58', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', NULL, 'EG-AUD-0031', 'SM58 - Professional Sound Reinforcement', 10.00, 35.00, 200.00, 6, 6, 'available', '/images/equipment/sm58.jpg'),
  ('e0000032-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'SM57', 'sm57', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', NULL, 'EG-AUD-0032', 'SM57 - Professional Sound Reinforcement', 10.00, 35.00, 200.00, 4, 4, 'available', '/images/equipment/sm57.png'),
  ('e0000033-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Audix drum mic set', 'audix-drum-mic-set', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', 'Audix', 'EG-AUD-0033', 'Audix drum mic set - Professional Sound Reinforcement', 100.00, 350.00, 2000.00, 1, 1, 'available', '/images/equipment/audix_drum_mic_set.jpg'),
  ('e0000034-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'f10', 'f10', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', NULL, 'EG-AUD-0034', 'f10 - Professional Sound Reinforcement', 50.00, 175.00, 1000.00, 3, 3, 'available', '/images/equipment/f10.png'),
  ('e0000035-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'd6', 'd6', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', NULL, 'EG-AUD-0035', 'd6 - Professional Sound Reinforcement', 50.00, 175.00, 1000.00, 1, 1, 'available', '/images/equipment/d6.jpg'),
  ('e0000036-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'f12', 'f12', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', NULL, 'EG-AUD-0036', 'f12 - Professional Sound Reinforcement', 50.00, 175.00, 1000.00, 1, 1, 'available', '/images/equipment/f12.png'),
  ('e0000037-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'f15', 'f15', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', NULL, 'EG-AUD-0037', 'f15 - Professional Sound Reinforcement', 50.00, 175.00, 1000.00, 2, 2, 'available', '/images/equipment/f15.jpg'),
  ('e0000038-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'd1', 'd1', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', NULL, 'EG-AUD-0038', 'd1 - Professional Sound Reinforcement', 50.00, 175.00, 1000.00, 1, 1, 'available', '/images/equipment/d1.jpg'),
  ('e0000039-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'm422 cond. mic', 'm422-cond-mic', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', NULL, 'EG-AUD-0039', 'm422 cond. mic - Professional Sound Reinforcement', 50.00, 175.00, 1000.00, 1, 1, 'available', '/images/equipment/m422_cond__mic.jpg'),
  ('e0000040-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'sm91 kick mic', 'sm91-kick-mic', 'audio', 'Sound Reinforcement', 'Mixers/sound boards', NULL, 'EG-AUD-0040', 'sm91 kick mic - Professional Sound Reinforcement', 50.00, 175.00, 1000.00, 1, 1, 'available', '/images/equipment/sm91_kick_mic.jpg'),
  ('e0000041-0000-0000-0000-000000000001', 'c1111111-1111-1111-1111-111111111111', 'Pioneer CDJ 2000 NXS2', 'pioneer-cdj-2000-nxs2', 'audio', 'Sound Reinforcement', 'DJ Gear', 'Pioneer', 'EG-AUD-0041', 'Pioneer CDJ 2000 NXS2 - Professional Sound Reinforcement', 100.00, 350.00, 2000.00, 4, 4, 'available', '/images/equipment/pioneer_cdj_2000_nxs2.jpg'),
  ('e0000042-0000-0000-0000-000000000001', 'c1111111-1111-1111-1111-111111111111', 'Pioneer DJM 900 NXS2', 'pioneer-djm-900-nxs2', 'audio', 'Sound Reinforcement', 'DJ Gear', 'Pioneer', 'EG-AUD-0042', 'Pioneer DJM 900 NXS2 - Professional Sound Reinforcement', 100.00, 350.00, 2000.00, 1, 1, 'available', '/images/equipment/pioneer_djm_900_nxs2.jpg'),
  ('e0000043-0000-0000-0000-000000000001', 'c1111111-1111-1111-1111-111111111111', 'Pioneer CDJ 3000', 'pioneer-cdj-3000', 'audio', 'Sound Reinforcement', 'DJ Gear', 'Pioneer', 'EG-AUD-0043', 'Pioneer CDJ 3000 - Professional Sound Reinforcement', 125.00, 437.50, 2500.00, 2, 2, 'available', '/images/equipment/pioneer_cdj_3000.jpg'),
  ('e0000044-0000-0000-0000-000000000001', 'c1111111-1111-1111-1111-111111111111', 'Pioneer DJM A9', 'pioneer-djm-a9', 'audio', 'Sound Reinforcement', 'DJ Gear', 'Pioneer', 'EG-AUD-0044', 'Pioneer DJM A9 - Professional Sound Reinforcement', 150.00, 525.00, 3000.00, 1, 1, 'available', '/images/equipment/pioneer_djm_a9.jpg'),
  ('e0000045-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Motion Labs 200amp cam lock', 'motion-labs-200amp-cam-lock', 'audio', 'Sound Reinforcement', 'Power distrobution', 'Motion Labs', 'EG-AUD-0045', 'Motion Labs 200amp cam lock - Professional Sound Reinforcement', 350.00, 1225.00, 7000.00, 1, 1, 'available', '/images/equipment/motion_labs_200amp_cam_lock.jpg'),
  ('e0000046-0000-0000-0000-000000000001', 'c7777777-7777-7777-7777-777777777777', 'lex cam lock distro', 'lex-cam-lock-distro', 'power', 'Power Distribution', 'Power distrobution', NULL, 'EG-POW-0046', 'lex cam lock distro - Professional Power Distribution', 100.00, 350.00, 2000.00, 1, 1, 'available', '/images/equipment/lex_cam_lock_distro.jpg'),
  ('e0000047-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Spyder box 6x20amp', 'spyder-box-6x20amp', 'audio', 'Sound Reinforcement', 'Power distrobution', NULL, 'EG-AUD-0047', 'Spyder box 6x20amp - Professional Sound Reinforcement', 50.00, 175.00, 1000.00, 1, 1, 'available', '/images/equipment/spyder_box_6x20amp.jpg'),
  ('e0000048-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', '100 amp 3 phase power distro', '100-amp-3-phase-power-distro', 'audio', 'Sound Reinforcement', 'Power distrobution', NULL, 'EG-AUD-0048', '100 amp 3 phase power distro - Professional Sound Reinforcement', 200.00, 700.00, 4000.00, 1, 1, 'available', '/images/equipment/100_amp_3_phase_power_distro.jpg'),
  ('e0000049-0000-0000-0000-000000000001', 'c2222222-2222-2222-2222-222222222222', '230 watt Sharpy 7R beam', '230-watt-sharpy-7r-beam', 'lighting', 'Stage Lighting', 'Power distrobution', NULL, 'EG-LIG-0049', '230 watt Sharpy 7R beam - Professional Stage Lighting', 75.00, 262.50, 1500.00, 28, 28, 'available', '/images/equipment/230_watt_sharpy_7r_beam.jpg'),
  ('e0000050-0000-0000-0000-000000000001', 'c2222222-2222-2222-2222-222222222222', 'NWTIIC 400 watt LED B/S/W Hybrid', 'nwtiic-400-watt-led-b-s-w-hybrid', 'lighting', 'Stage Lighting', 'Power distrobution', NULL, 'EG-LIG-0050', 'NWTIIC 400 watt LED B/S/W Hybrid - Professional Stage Lighting', 100.00, 350.00, 2000.00, 10, 10, 'available', '/images/equipment/nwtiic_400_watt_led_b_s_w_hybrid.png'),
  ('e0000051-0000-0000-0000-000000000001', 'c2222222-2222-2222-2222-222222222222', 'NWTIIC 19x15 watt 4 in 1 zoom wash', 'nwtiic-19x15-watt-4-in-1-zoom-wash', 'lighting', 'Stage Lighting', 'Power distrobution', NULL, 'EG-LIG-0051', 'NWTIIC 19x15 watt 4 in 1 zoom wash - Professional Stage Lighting', 75.00, 262.50, 1500.00, 10, 10, 'available', '/images/equipment/nwtiic_19x15_watt_4_in_1_zoom_wash.jpg'),
  ('e0000052-0000-0000-0000-000000000001', 'c2222222-2222-2222-2222-222222222222', 'NWTIIC  2x2 100 watt LED blinders', 'nwtiic-2x2-100-watt-led-blinders', 'lighting', 'Stage Lighting', 'Power distrobution', NULL, 'EG-LIG-0052', 'NWTIIC  2x2 100 watt LED blinders - Professional Stage Lighting', 50.00, 175.00, 1000.00, 8, 8, 'available', '/images/equipment/nwtiic__2x2_100_watt_led_blinders.jpg'),
  ('e0000053-0000-0000-0000-000000000001', 'c2222222-2222-2222-2222-222222222222', 'NWTIIC 1000 watt Led strobe w/ pixel strip', 'nwtiic-1000-watt-led-strobe-w-pixel-strip', 'lighting', 'Stage Lighting', 'Power distrobution', 'Robe', 'EG-LIG-0053', 'NWTIIC 1000 watt Led strobe w/ pixel strip - Professional Stage Lighting', 40.00, 140.00, 800.00, 10, 10, 'available', '/images/equipment/nwtiic_1000_watt_led_strobe_w__pixel_strip.png'),
  ('e0000054-0000-0000-0000-000000000001', 'c2222222-2222-2222-2222-222222222222', 'NWTIIC 18 watt RGBWA UV 6 in 1 LED wa', 'nwtiic-18-watt-rgbwa-uv-6-in-1-led-wa', 'lighting', 'Stage Lighting', 'Power distrobution', NULL, 'EG-LIG-0054', 'NWTIIC 18 watt RGBWA UV 6 in 1 LED wa - Professional Stage Lighting', 35.00, 122.50, 700.00, 16, 16, 'available', '/images/equipment/nwtiic_18_watt_rgbwa_uv_6_in_1_led_wa.jpg'),
  ('e0000055-0000-0000-0000-000000000001', 'c1111111-1111-1111-1111-111111111111', 'AMDJ slim par', 'amdj-slim-par', 'lighting', 'Stage Lighting', 'Power distrobution', NULL, 'EG-LIG-0055', 'AMDJ slim par - Professional Stage Lighting', 10.00, 35.00, 200.00, 20, 20, 'available', '/images/equipment/amdj_slim_par.jpg'),
  ('e0000056-0000-0000-0000-000000000001', 'c7777777-7777-7777-7777-777777777777', 'Volux Farris Blade IP65', 'volux-farris-blade-ip65', 'power', 'Power Distribution', 'Power distrobution', NULL, 'EG-POW-0056', 'Volux Farris Blade IP65 - Professional Power Distribution', 100.00, 350.00, 2000.00, 24, 24, 'available', '/images/equipment/volux_farris_blade_ip65.png'),
  ('e0000057-0000-0000-0000-000000000001', 'c2222222-2222-2222-2222-222222222222', 'Volux Phantra 7x60w beamwash', 'volux-phantra-7x60w-beamwash', 'lighting', 'Stage Lighting', 'Power distrobution', NULL, 'EG-LIG-0057', 'Volux Phantra 7x60w beamwash - Professional Stage Lighting', 100.00, 350.00, 2000.00, 24, 24, 'available', '/images/equipment/volux_phantra_7x60w_beamwash.jpg'),
  ('e0000058-0000-0000-0000-000000000001', 'c7777777-7777-7777-7777-777777777777', 'Volux hydrop', 'volux-hydrop', 'power', 'Power Distribution', 'Power distrobution', NULL, 'EG-POW-0058', 'Volux hydrop - Professional Power Distribution', 25.00, 87.50, 500.00, 46, 46, 'available', '/images/equipment/volux_hydrop.jpg'),
  ('e0000059-0000-0000-0000-000000000001', 'c2222222-2222-2222-2222-222222222222', 'Chauvet FX-B', 'chauvet-fx-b', 'lighting', 'Stage Lighting', 'Power distrobution', 'Chauvet', 'EG-LIG-0059', 'Chauvet FX-B - Professional Stage Lighting', 125.00, 437.50, 2500.00, 30, 30, 'available', '/images/equipment/chauvet_fx_b.png'),
  ('e0000060-0000-0000-0000-000000000001', 'c2222222-2222-2222-2222-222222222222', 'elation dart 360', 'elation-dart-360', 'lighting', 'Stage Lighting', 'Power distrobution', NULL, 'EG-LIG-0060', 'elation dart 360 - Professional Stage Lighting', 100.00, 350.00, 2000.00, 16, 16, 'available', '/images/equipment/elation_dart_360.png'),
  ('e0000061-0000-0000-0000-000000000001', 'c2222222-2222-2222-2222-222222222222', 'GrandMa 2 light', 'grandma-2-light', 'lighting', 'Stage Lighting', 'Power distrobution', NULL, 'EG-LIG-0061', 'GrandMa 2 light - Professional Stage Lighting', 600.00, 2100.00, 12000.00, 1, 1, 'available', '/images/equipment/grandma_2_light.jpg'),
  ('e0000062-0000-0000-0000-000000000001', 'c5555555-5555-5555-5555-555555555555', 'DVS Vizra 3 IP 500mm x 1000mm (cuvable', 'dvs-vizra-3-ip-500mm-x-1000mm-cuvable', 'video', 'Visuals & Video', 'Video Wall', NULL, 'EG-VID-0062', 'DVS Vizra 3 IP 500mm x 1000mm (cuvable - Professional Visuals & Video', 100.00, 350.00, 2000.00, 150, 150, 'available', '/images/equipment/dvs_vizra_3_ip_500mm_x_1000mm__cuvable.jpg'),
  ('e0000063-0000-0000-0000-000000000001', 'c5555555-5555-5555-5555-555555555555', 'Novastar VX1000 processor', 'novastar-vx1000-processor', 'video', 'Visuals & Video', 'Video Wall', NULL, 'EG-VID-0063', 'Novastar VX1000 processor - Professional Visuals & Video', 100.00, 350.00, 2000.00, 1, 1, 'available', '/images/equipment/novastar_vx1000_processor.jpg'),
  ('e0000064-0000-0000-0000-000000000001', 'c5555555-5555-5555-5555-555555555555', 'Novastar VX600 processor', 'novastar-vx600-processor', 'video', 'Visuals & Video', 'Video Wall', NULL, 'EG-VID-0064', 'Novastar VX600 processor - Professional Visuals & Video', 90.00, 315.00, 1800.00, 1, 1, 'available', '/images/equipment/novastar_vx600_processor.jpg'),
  ('e0000065-0000-0000-0000-000000000001', 'c5555555-5555-5555-5555-555555555555', 'Panisonic DW10000U projector', 'panisonic-dw10000u-projector', 'video', 'Visuals & Video', 'Projectors', NULL, 'EG-VID-0065', 'Panisonic DW10000U projector - Professional Visuals & Video', 300.00, 1050.00, 6000.00, 5, 5, 'available', '/images/equipment/panisonic_dw10000u_projector.jpg'),
  ('e0000066-0000-0000-0000-000000000001', 'c5555555-5555-5555-5555-555555555555', 'Panisonic PJD7828HDL', 'panisonic-pjd7828hdl', 'video', 'Visuals & Video', 'Projectors', NULL, 'EG-VID-0066', 'Panisonic PJD7828HDL - Professional Visuals & Video', 40.00, 140.00, 800.00, 4, 4, 'available', '/images/equipment/panisonic_pjd7828hdl.jpg'),
  ('e0000067-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', 'Tomcat 10'' black segment', 'tomcat-10-black-segment', 'rigging', 'Support & Rigging', 'Truss', 'Tomcat', 'EG-RIG-0067', 'Tomcat 10'' black segment - Professional Support & Rigging', 35.00, 122.50, 700.00, 10, 10, 'available', '/images/equipment/tomcat_10__black_segment.jpg'),
  ('e0000068-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', 'Applied Industries 8'' black segment', 'applied-industries-8-black-segment', 'rigging', 'Support & Rigging', 'Truss', NULL, 'EG-RIG-0068', 'Applied Industries 8'' black segment - Professional Support & Rigging', 30.00, 105.00, 600.00, 2, 2, 'available', '/images/equipment/applied_industries_8__black_segment.jpg'),
  ('e0000069-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', 'Applied Industries 6'' segment', 'applied-industries-6-segment', 'rigging', 'Support & Rigging', 'Truss', NULL, 'EG-RIG-0069', 'Applied Industries 6'' segment - Professional Support & Rigging', 25.00, 87.50, 500.00, 2, 2, 'available', '/images/equipment/applied_industries_6__segment.jpg'),
  ('e0000070-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', 'Applied Industries 5 way corner block', 'applied-industries-5-way-corner-block', 'rigging', 'Support & Rigging', 'Truss', NULL, 'EG-RIG-0070', 'Applied Industries 5 way corner block - Professional Support & Rigging', 15.00, 52.50, 300.00, 6, 6, 'available', '/images/equipment/applied_industries_5_way_corner_block.jpg'),
  ('e0000071-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', 'Tomcat 36" base plate', 'tomcat-36-base-plate', 'rigging', 'Support & Rigging', 'Truss', 'Tomcat', 'EG-RIG-0071', 'Tomcat 36" base plate - Professional Support & Rigging', 35.00, 122.50, 700.00, 8, 8, 'available', '/images/equipment/tomcat_36__base_plate.jpg'),
  ('e0000072-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', '30 Degree angle block', '30-degree-angle-block', 'rigging', 'Support & Rigging', 'Truss', NULL, 'EG-RIG-0072', '30 Degree angle block - Professional Support & Rigging', 15.00, 52.50, 300.00, 2, 2, 'available', '/images/equipment/30_degree_angle_block.jpg'),
  ('e0000073-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', 'Global Truss 8'' segment', 'global-truss-8-segment', 'rigging', 'Support & Rigging', '(pin)', 'Global Truss', 'EG-RIG-0073', 'Global Truss 8'' segment - Professional Support & Rigging', 20.00, 70.00, 400.00, 4, 4, 'available', '/images/equipment/global_truss_8__segment.jpg'),
  ('e0000074-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', 'Global Truss 7.5'' segment', 'global-truss-75-segment', 'rigging', 'Support & Rigging', '(pin)', 'Global Truss', 'EG-RIG-0074', 'Global Truss 7.5'' segment - Professional Support & Rigging', 15.00, 52.50, 300.00, 2, 2, 'available', '/images/equipment/global_truss_7_5__segment.jpg'),
  ('e0000075-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', 'Global Truss 3.5'' segment', 'global-truss-35-segment', 'rigging', 'Support & Rigging', '(pin)', 'Global Truss', 'EG-RIG-0075', 'Global Truss 3.5'' segment - Professional Support & Rigging', 10.00, 35.00, 200.00, 4, 4, 'available', '/images/equipment/global_truss_3_5__segment.jpg'),
  ('e0000076-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', '36" aluminum base plate', '36-aluminum-base-plate', 'rigging', 'Support & Rigging', '(pin)', NULL, 'EG-RIG-0076', '36" aluminum base plate - Professional Support & Rigging', 20.00, 70.00, 400.00, 4, 4, 'available', '/images/equipment/36__aluminum_base_plate.jpg'),
  ('e0000077-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', '24" steel base plate', '24-steel-base-plate', 'rigging', 'Support & Rigging', '(pin)', NULL, 'EG-RIG-0077', '24" steel base plate - Professional Support & Rigging', 10.00, 35.00, 200.00, 4, 4, 'available', '/images/equipment/24__steel_base_plate.jpg'),
  ('e0000078-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', 'Truss ladder segment', 'truss-ladder-segment', 'rigging', 'Support & Rigging', '(pin)', NULL, 'EG-RIG-0078', 'Truss ladder segment - Professional Support & Rigging', 15.00, 52.50, 300.00, 28, 28, 'available', '/images/equipment/truss_ladder_segment.jpg'),
  ('e0000079-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', 'Truss ladder cart', 'truss-ladder-cart', 'rigging', 'Support & Rigging', '(pin)', NULL, 'EG-RIG-0079', 'Truss ladder cart - Professional Support & Rigging', 100.00, 350.00, 2000.00, 2, 2, 'available', '/images/equipment/truss_ladder_cart.jpg'),
  ('e0000080-0000-0000-0000-000000000001', 'c4444444-4444-4444-4444-444444444444', 'Dome', 'dome', 'staging', 'Stages & Domes', '(pin)', NULL, 'EG-STA-0080', 'Dome - Professional Stages & Domes', 7000.00, 24500.00, 140000.00, 1, 1, 'available', '/images/equipment/dome.jpg'),
  ('e0000081-0000-0000-0000-000000000001', 'c4444444-4444-4444-4444-444444444444', '44'' domeguys w/ cover', '44-domeguys-w-cover', 'staging', 'Stages & Domes', '(pin)', NULL, 'EG-STA-0081', '44'' domeguys w/ cover - Professional Stages & Domes', 7000.00, 24500.00, 140000.00, 1, 1, 'available', '/images/equipment/44__domeguys_w__cover.jpg'),
  ('e0000082-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', 'W/ 360° projections', 'w-360-projections', 'rigging', 'Support & Rigging', '(pin)', NULL, 'EG-RIG-0082', 'W/ 360° projections - Professional Support & Rigging', 15000.00, 52500.00, 300000.00, 1, 1, 'available', '/images/equipment/w__360__projections.jpg'),
  ('e0000083-0000-0000-0000-000000000001', 'c6666666-6666-6666-6666-666666666666', 'Slick lasers 4 watt', 'slick-lasers-4-watt', 'effects', 'Atmospheric Effects', 'Lasers', NULL, 'EG-EFF-0083', 'Slick lasers 4 watt - Professional Atmospheric Effects', 200.00, 700.00, 4000.00, 4, 4, 'available', '/images/equipment/slick_lasers_4_watt.jpg'),
  ('e0000084-0000-0000-0000-000000000001', 'c6666666-6666-6666-6666-666666666666', 'Slick Lasers 5 watt', 'slick-lasers-5-watt', 'effects', 'Atmospheric Effects', 'Lasers', NULL, 'EG-EFF-0084', 'Slick Lasers 5 watt - Professional Atmospheric Effects', 250.00, 875.00, 5000.00, 2, 2, 'available', '/images/equipment/slick_lasers_5_watt.jpg'),
  ('e0000085-0000-0000-0000-000000000001', 'c6666666-6666-6666-6666-666666666666', 'Slick Lasers 15 watt', 'slick-lasers-15-watt', 'effects', 'Atmospheric Effects', 'Lasers', NULL, 'EG-EFF-0085', 'Slick Lasers 15 watt - Professional Atmospheric Effects', 500.00, 1750.00, 10000.00, 8, 8, 'available', '/images/equipment/slick_lasers_15_watt.jpg'),
  ('e0000086-0000-0000-0000-000000000001', 'c6666666-6666-6666-6666-666666666666', 'Slick Lasers 30 watt', 'slick-lasers-30-watt', 'effects', 'Atmospheric Effects', 'Lasers', NULL, 'EG-EFF-0086', 'Slick Lasers 30 watt - Professional Atmospheric Effects', 1000.00, 3500.00, 20000.00, 10, 10, 'available', '/images/equipment/slick_lasers_30_watt.jpg'),
  ('e0000087-0000-0000-0000-000000000001', 'c6666666-6666-6666-6666-666666666666', 'Hazers', 'hazers', 'effects', 'Atmospheric Effects', 'Lasers', NULL, 'EG-EFF-0087', 'Hazers - Professional Atmospheric Effects', 50.00, 175.00, 1000.00, 1, 1, 'available', '/images/equipment/hazers.jpg'),
  ('e0000088-0000-0000-0000-000000000001', 'c6666666-6666-6666-6666-666666666666', 'Amhaze whisper', 'amhaze-whisper', 'effects', 'Atmospheric Effects', 'Lasers', NULL, 'EG-EFF-0088', 'Amhaze whisper - Professional Atmospheric Effects', 50.00, 175.00, 1000.00, 1, 1, 'available', '/images/equipment/amhaze_whisper.jpg'),
  ('e0000089-0000-0000-0000-000000000001', 'c6666666-6666-6666-6666-666666666666', 'amhaze II', 'amhaze-ii', 'effects', 'Atmospheric Effects', 'Lasers', NULL, 'EG-EFF-0089', 'amhaze II - Professional Atmospheric Effects', 50.00, 175.00, 1000.00, 1, 1, 'available', '/images/equipment/amhaze_ii.jpg'),
  ('e0000090-0000-0000-0000-000000000001', 'c6666666-6666-6666-6666-666666666666', 'radiance', 'radiance', 'effects', 'Atmospheric Effects', 'Lasers', NULL, 'EG-EFF-0090', 'radiance - Professional Atmospheric Effects', 160.00, 560.00, 3200.00, 4, 4, 'available', '/images/equipment/radiance.png'),
  ('e0000091-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', 'T-180 crank stand 440lb limit', 't-180-crank-stand-440lb-limit', 'rigging', 'Support & Rigging', 'Lifts', NULL, 'EG-RIG-0091', 'T-180 crank stand 440lb limit - Professional Support & Rigging', 200.00, 700.00, 4000.00, 2, 2, 'available', '/images/equipment/t_180_crank_stand_440lb_limit.jpg'),
  ('e0000092-0000-0000-0000-000000000001', 'c8888888-8888-8888-8888-888888888888', 'ProX XTF-FT6033 (728 LB limit)', 'prox-xtf-ft6033-728-lb-limit', 'rigging', 'Support & Rigging', 'Lifts', 'ProX', 'EG-RIG-0092', 'ProX XTF-FT6033 (728 LB limit) - Professional Support & Rigging', 350.00, 1225.00, 7000.00, 2, 2, 'available', '/images/equipment/prox_xtf_ft6033__728_lb_limit_.jpg'),
  ('e0000093-0000-0000-0000-000000000001', 'c4444444-4444-4444-4444-444444444444', 'Projection stages', 'projection-stages', 'staging', 'Stages & Domes', 'Lifts', NULL, 'EG-STA-0093', 'Projection stages - Professional Stages & Domes', 2500.00, 8750.00, 50000.00, 1, 1, 'available', '/images/equipment/projection_stages.jpg'),
  ('e0000094-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Cosmic Butterfly stage', 'cosmic-butterfly-stage', 'audio', 'Sound Reinforcement', 'Lifts', NULL, 'EG-AUD-0094', 'Cosmic Butterfly stage - Professional Sound Reinforcement', 2500.00, 8750.00, 50000.00, 1, 1, 'available', '/images/equipment/cosmic_butterfly_stage.jpg'),
  ('e0000095-0000-0000-0000-000000000001', 'c4444444-4444-4444-4444-444444444444', 'GeoCrystal stage', 'geocrystal-stage', 'staging', 'Stages & Domes', 'Lifts', NULL, 'EG-STA-0095', 'GeoCrystal stage - Professional Stages & Domes', 2500.00, 8750.00, 50000.00, 1, 1, 'available', '/images/equipment/geocrystal_stage.png'),
  ('e0000096-0000-0000-0000-000000000001', 'c4444444-4444-4444-4444-444444444444', 'Sacred Plains stage', 'sacred-plains-stage', 'staging', 'Stages & Domes', 'Lifts', NULL, 'EG-STA-0096', 'Sacred Plains stage - Professional Stages & Domes', 2500.00, 8750.00, 50000.00, 1, 1, 'available', '/images/equipment/sacred_plains_stage.png'),
  ('e0000097-0000-0000-0000-000000000001', 'c3333333-3333-3333-3333-333333333333', 'Club Cannon MK2  micro', 'club-cannon-mk2-micro', 'audio', 'Sound Reinforcement', 'Cryo', NULL, 'EG-AUD-0097', 'Club Cannon MK2  micro - Professional Sound Reinforcement', 150.00, 525.00, 3000.00, 4, 4, 'available', '/images/equipment/club_cannon_mk2__micro.png'),
  ('e0000098-0000-0000-0000-000000000001', 'c6666666-6666-6666-6666-666666666666', 'Club Cannon big red button', 'club-cannon-big-red-button', 'effects', 'Atmospheric Effects', 'Cryo', NULL, 'EG-EFF-0098', 'Club Cannon big red button - Professional Atmospheric Effects', 100.00, 350.00, 2000.00, 1, 1, 'available', '/images/equipment/club_cannon_big_red_button.png')
ON CONFLICT (id) DO NOTHING;

-- ===========================================================================
-- CUSTOMERS
-- ===========================================================================

-- Test customers with various tiers
INSERT INTO customers (id, email, first_name, last_name, phone, company, customer_tier, account_status, email_verified, created_at)
VALUES
  ('c0000001-0000-0000-0000-000000000001', 'john.retail@example.com', 'John', 'Retail', '+1-555-0101', NULL, 'retail', 'active', true, NOW() - INTERVAL '6 months'),

  ('c0000002-0000-0000-0000-000000000002', 'sarah.pro@example.com', 'Sarah', 'Pro', '+1-555-0102', 'Pro Events LLC', 'contractor', 'active', true, NOW() - INTERVAL '1 year'),

  ('c0000003-0000-0000-0000-000000000003', 'mike.enterprise@example.com', 'Mike', 'Enterprise', '+1-555-0103', 'EventCo International', 'platinum', 'active', true, NOW() - INTERVAL '2 years'),

  ('c0000004-0000-0000-0000-000000000004', 'lisa.vip@example.com', 'Lisa', 'VIP', '+1-555-0104', 'Elite Productions', 'vip', 'active', true, NOW() - INTERVAL '3 years'),

  ('c0000005-0000-0000-0000-000000000005', 'bob.newuser@example.com', 'Bob', 'New', '+1-555-0105', NULL, 'retail', 'active', true, NOW() - INTERVAL '1 week'),

  ('c0000006-0000-0000-0000-000000000006', 'emily.venue@example.com', 'Emily', 'Venue', '+1-555-0106', 'Grand Ballroom Events', 'platinum', 'active', true, NOW() - INTERVAL '18 months'),

  ('c0000007-0000-0000-0000-000000000007', 'david.dj@example.com', 'David', 'DJ', '+1-555-0107', 'DJ Soundwave', 'contractor', 'active', true, NOW() - INTERVAL '8 months')

ON CONFLICT (id) DO NOTHING;

-- ===========================================================================
-- SAMPLE ORDERS
-- ===========================================================================

-- Order 1: Recent retail purchase
INSERT INTO orders (id, customer_id, order_type, order_number, subtotal, tax_amount, discount_amount, total_amount, status, payment_status, payment_method, created_at)
VALUES
  ('00000001-0000-0000-0000-000000000001', 'c0000001-0000-0000-0000-000000000001', 'sale', 'ORD-2025-0001', 99.99, 10.00, 0, 109.99, 'completed', 'paid', 'credit_card', NOW() - INTERVAL '2 days')
ON CONFLICT (id) DO NOTHING;

INSERT INTO order_items (order_id, equipment_id, item_name, quantity, unit_price, total_price)
VALUES
  ('00000001-0000-0000-0000-000000000001', 'e3000004-0000-0000-0000-000000000004', 'Shure SM58 Microphone', 1, 99.99, 99.99);

-- Order 2: Enterprise order (pending)
INSERT INTO orders (id, customer_id, order_type, order_number, subtotal, tax_amount, discount_amount, total_amount, status, payment_status, payment_method, created_at)
VALUES
  ('00000002-0000-0000-0000-000000000002', 'c0000003-0000-0000-0000-000000000003', 'sale', 'ORD-2025-0002', 15999.92, 1600.00, 2399.99, 15199.93, 'pending', 'pending', 'purchase_order', NOW() - INTERVAL '1 day')
ON CONFLICT (id) DO NOTHING;

INSERT INTO order_items (order_id, equipment_id, item_name, quantity, unit_price, total_price)
VALUES
  ('00000002-0000-0000-0000-000000000002', 'e3000003-0000-0000-0000-000000000003', 'Yamaha QL5 Digital Mixer', 2, 7999.96, 15999.92);

-- ===========================================================================
-- SAMPLE RENTALS
-- ===========================================================================

-- Rental 1: Active rental (Pro customer)
INSERT INTO rentals (id, customer_id, rental_number, rental_start_date, rental_end_date, status, subtotal, tax_amount, total_rental_cost, deposit_amount, created_at)
VALUES
  ('00000003-0000-0000-0000-000000000001', 'c0000002-0000-0000-0000-000000000002', 'RENT-2025-0001',
   NOW() + INTERVAL '3 days', NOW() + INTERVAL '5 days', 'confirmed', 560.00, 56.00, 616.00, 200.00, NOW() - INTERVAL '1 week')
ON CONFLICT (id) DO NOTHING;

INSERT INTO rental_items (rental_id, equipment_id, item_name, quantity, daily_rate, total_item_cost)
VALUES
  ('00000003-0000-0000-0000-000000000001', 'e2000001-0000-0000-0000-000000000001', 'Chauvet Rogue R2 Spot', 2, 120.00, 480.00),
  ('00000003-0000-0000-0000-000000000001', 'e2000003-0000-0000-0000-000000000003', 'ADJ Mega Bar 50RGB RC', 2, 40.00, 160.00);

-- Rental 2: Completed rental (VIP customer)
INSERT INTO rentals (id, customer_id, rental_number, rental_start_date, rental_end_date, status, subtotal, tax_amount, total_rental_cost, deposit_amount, created_at, actual_return_date)
VALUES
  ('00000004-0000-0000-0000-000000000002', 'c0000004-0000-0000-0000-000000000004', 'RENT-2025-0002',
   NOW() - INTERVAL '10 days', NOW() - INTERVAL '8 days', 'returned', 1300.00, 130.00, 1430.00, 500.00, NOW() - INTERVAL '15 days', NOW() - INTERVAL '8 days')
ON CONFLICT (id) DO NOTHING;

INSERT INTO rental_items (rental_id, equipment_id, item_name, quantity, daily_rate, total_item_cost)
VALUES
  ('00000004-0000-0000-0000-000000000002', 'e3000001-0000-0000-0000-000000000001', 'QSC K12.2 Active Speaker', 4, 60.00, 480.00),
  ('00000004-0000-0000-0000-000000000002', 'e3000002-0000-0000-0000-000000000002', 'JBL SRX828SP Dual 18" Sub', 2, 100.00, 400.00),
  ('00000004-0000-0000-0000-000000000002', 'e1000001-0000-0000-0000-000000000001', 'Pioneer DDJ-1000', 1, 150.00, 300.00),
  ('00000004-0000-0000-0000-000000000002', 'e3000005-0000-0000-0000-000000000005', 'Sennheiser EW 135 G4 Wireless', 2, 50.00, 200.00);

-- ===========================================================================
-- LEADS
-- ===========================================================================

INSERT INTO leads (id, email, first_name, last_name, name, phone, company, source, status, lead_score, estimated_value, created_at)
VALUES
  ('10000001-0000-0000-0000-000000000001', 'potential@bigwedding.com', 'Jennifer', 'Smith', 'Jennifer Smith', '+1-555-0201', NULL, 'website', 'new', 75, 5000.00, NOW() - INTERVAL '2 hours'),

  ('10000002-0000-0000-0000-000000000002', 'events@corporateusa.com', 'Robert', 'Johnson', 'Robert Johnson', '+1-555-0202', 'Corporate USA', 'direct', 'qualified', 85, 15000.00, NOW() - INTERVAL '3 days'),

  ('10000003-0000-0000-0000-000000000003', 'festival@summerfest.org', 'Maria', 'Garcia', 'Maria Garcia', '+1-555-0203', 'Summer Music Festival', 'referral', 'contacted', 90, 50000.00, NOW() - INTERVAL '1 week')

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
UPDATE equipment SET primary_image_url = 'https://placehold.co/600x400/4f46e5/ffffff?text=Pioneer+DDJ-1000'
WHERE id = 'e1000001-0000-0000-0000-000000000001';

UPDATE equipment SET primary_image_url = 'https://placehold.co/600x400/4f46e5/ffffff?text=Technics+SL-1200'
WHERE id = 'e1000002-0000-0000-0000-000000000002';

UPDATE equipment SET primary_image_url = 'https://placehold.co/600x400/4f46e5/ffffff?text=Moving+Head+Light'
WHERE id = 'e2000001-0000-0000-0000-000000000001';

UPDATE equipment SET primary_image_url = 'https://placehold.co/600x400/4f46e5/ffffff?text=QSC+Speaker'
WHERE id = 'e3000001-0000-0000-0000-000000000001';

UPDATE equipment SET primary_image_url = 'https://placehold.co/600x400/4f46e5/ffffff?text=Stage+Deck'
WHERE id = 'e4000001-0000-0000-0000-000000000001';

-- ===========================================================================
-- NOTIFICATION QUEUE (test notifications)
-- ===========================================================================

INSERT INTO notification_queue (id, notification_type, channel, recipient_type, recipient_id, recipient_email, recipient_phone, priority, status, scheduled_at, created_at, content)
VALUES
  ('f0000001-0000-0000-0000-000000000001', 'order_confirmation', 'email', 'customer', 'c0000001-0000-0000-0000-000000000001', 'john.retail@example.com', NULL, 3, 'pending', NOW() + INTERVAL '1 hour', NOW(),
   '{"subject": "Order Confirmation", "template": "order_confirmation"}'),

  ('f0000002-0000-0000-0000-000000000002', 'rental_pickup_reminder', 'sms', 'customer', 'c0000002-0000-0000-0000-000000000002', NULL, '+1-555-0102', 4, 'pending', NOW() + INTERVAL '2 days', NOW(),
   '{"message": "Rental pickup reminder: Your equipment is ready for pickup tomorrow"}')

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
