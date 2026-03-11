/**
 * Seed Equipment Database
 * Populates the equipment table with initial inventory
 *
 * Run with: npx ts-node scripts/seed-equipment.ts
 */

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

const supabase = createClient(supabaseUrl, supabaseKey)

const equipment = [
  // AUDIO EQUIPMENT
  {
    name: 'QSC K12.2 Powered Speaker (Pair)',
    slug: 'qsc-k12-2-powered-speaker-pair',
    category: 'audio',
    brand: 'QSC',
    model: 'K12.2',
    description: 'Professional 2000W powered loudspeaker pair with superior sound quality',
    is_for_rent: true,
    is_for_sale: false,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 150.00,
    rental_price_weekly: 525.00,
    rental_price_monthly: 1800.00,
    quantity_available: 4
  },
  {
    name: 'Shure SM58 Wireless Microphone',
    slug: 'shure-sm58-wireless-microphone',
    category: 'audio',
    brand: 'Shure',
    model: 'SM58',
    description: 'Industry-standard wireless vocal microphone',
    is_for_rent: true,
    is_for_sale: true,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 75.00,
    rental_price_weekly: 262.00,
    rental_price_monthly: 900.00,
    sale_price: 399.00,
    quantity_available: 8
  },
  {
    name: 'Yamaha MG16XU Mixer',
    slug: 'yamaha-mg16xu-mixer',
    category: 'audio',
    brand: 'Yamaha',
    model: 'MG16XU',
    description: '16-channel analog mixer with USB and effects',
    is_for_rent: true,
    is_for_sale: true,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 100.00,
    rental_price_weekly: 350.00,
    rental_price_monthly: 1200.00,
    sale_price: 499.00,
    quantity_available: 3
  },
  {
    name: 'JBL PRX815W Powered Speaker (Pair)',
    slug: 'jbl-prx815w-powered-speaker-pair',
    category: 'audio',
    brand: 'JBL',
    model: 'PRX815W',
    description: 'Professional 1500W powered speaker pair with Wi-Fi control',
    is_for_rent: true,
    is_for_sale: false,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 250.00,
    rental_price_weekly: 875.00,
    rental_price_monthly: 3000.00,
    quantity_available: 2
  },
  {
    name: 'Sennheiser EW 500 G4 Wireless Mic System',
    slug: 'sennheiser-ew-500-g4-wireless-mic',
    category: 'audio',
    brand: 'Sennheiser',
    model: 'EW 500 G4',
    description: 'Professional wireless microphone system with handheld transmitter',
    is_for_rent: true,
    is_for_sale: true,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 125.00,
    rental_price_weekly: 437.00,
    rental_price_monthly: 1500.00,
    sale_price: 699.00,
    quantity_available: 6
  },

  // LIGHTING EQUIPMENT
  {
    name: 'Chauvet DJ SlimPAR 64 RGBA (Set of 8)',
    slug: 'chauvet-dj-slimpar-64-rgba-set-8',
    category: 'lighting',
    brand: 'Chauvet DJ',
    model: 'SlimPAR 64 RGBA',
    description: 'Low-profile LED wash light set with full color mixing',
    is_for_rent: true,
    is_for_sale: false,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 200.00,
    rental_price_weekly: 700.00,
    rental_price_monthly: 2400.00,
    quantity_available: 3
  },
  {
    name: 'ADJ MyDMX 3.0 Controller',
    slug: 'adj-mydmx-3-0-controller',
    category: 'lighting',
    brand: 'ADJ',
    model: 'MyDMX 3.0',
    description: 'Professional DMX lighting control software and interface',
    is_for_rent: true,
    is_for_sale: true,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 75.00,
    rental_price_weekly: 262.00,
    rental_price_monthly: 900.00,
    sale_price: 299.00,
    quantity_available: 4
  },
  {
    name: 'Moving Head LED Spot (Pair)',
    slug: 'moving-head-led-spot-pair',
    category: 'lighting',
    brand: 'Elation',
    model: 'Platinum Spot 5R',
    description: 'Professional moving head spotlight pair with gobo wheel',
    is_for_rent: true,
    is_for_sale: false,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 150.00,
    rental_price_weekly: 525.00,
    rental_price_monthly: 1800.00,
    quantity_available: 4
  },

  // VIDEO EQUIPMENT
  {
    name: 'Epson PowerLite 5050UB Projector',
    slug: 'epson-powerlite-5050ub-projector',
    category: 'video',
    brand: 'Epson',
    model: 'PowerLite 5050UB',
    description: '4K PRO-UHD projector with 2600 lumens',
    is_for_rent: true,
    is_for_sale: true,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 200.00,
    rental_price_weekly: 700.00,
    rental_price_monthly: 2400.00,
    sale_price: 2999.00,
    quantity_available: 2
  },
  {
    name: '12ft x 9ft Projection Screen',
    slug: '12ft-9ft-projection-screen',
    category: 'video',
    description: 'Professional tripod projection screen',
    is_for_rent: true,
    is_for_sale: false,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 100.00,
    rental_price_weekly: 350.00,
    rental_price_monthly: 1200.00,
    quantity_available: 5
  },
  {
    name: 'Blackmagic ATEM Video Switcher',
    slug: 'blackmagic-atem-video-switcher',
    category: 'video',
    brand: 'Blackmagic Design',
    model: 'ATEM Mini Pro',
    description: 'Professional live production switcher with streaming',
    is_for_rent: true,
    is_for_sale: true,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 250.00,
    rental_price_weekly: 875.00,
    rental_price_monthly: 3000.00,
    sale_price: 595.00,
    quantity_available: 3
  },

  // STAGING EQUIPMENT
  {
    name: '8ft x 8ft Stage Deck (Set of 4)',
    slug: '8ft-8ft-stage-deck-set-4',
    category: 'staging',
    description: 'Modular stage deck set with adjustable legs',
    is_for_rent: true,
    is_for_sale: false,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 300.00,
    rental_price_weekly: 1050.00,
    rental_price_monthly: 3600.00,
    quantity_available: 8
  },
  {
    name: 'Stage Steps with Handrail',
    slug: 'stage-steps-handrail',
    category: 'staging',
    description: 'Professional stage access stairs with safety handrail',
    is_for_rent: true,
    is_for_sale: false,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 75.00,
    rental_price_weekly: 262.00,
    rental_price_monthly: 900.00,
    quantity_available: 6
  },
  {
    name: 'Pipe & Drape Backdrop (20ft)',
    slug: 'pipe-drape-backdrop-20ft',
    category: 'staging',
    description: '20ft adjustable pipe and drape backdrop system',
    is_for_rent: true,
    is_for_sale: false,
    is_active: true,
    is_available: true,
    condition: 'excellent',
    rental_price_daily: 100.00,
    rental_price_weekly: 350.00,
    rental_price_monthly: 1200.00,
    quantity_available: 10
  }
]

async function seedEquipment() {
  console.log('🌱 Seeding equipment database...')

  try {
    const { data, error } = await supabase
      .from('equipment')
      .insert(equipment)
      .select()

    if (error) {
      console.error('❌ Error seeding equipment:', error)
      throw error
    }

    console.log(`✅ Successfully seeded ${data?.length || 0} equipment items`)

    // Show summary
    const categories = equipment.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    console.log('\n📊 Seeded equipment by category:')
    Object.entries(categories).forEach(([category, count]) => {
      console.log(`  ${category}: ${count} items`)
    })

    console.log('\n✨ Equipment seeding complete!')

  } catch (error) {
    console.error('❌ Seeding failed:', error)
    process.exit(1)
  }
}

seedEquipment()
