/**
 * Equipment Data Fetcher
 * Fetches real-time equipment and pricing from database for AI quote generation
 */

import { createServerClient } from '@/lib/supabase/server'

export interface EquipmentItem {
  id: string
  name: string
  category: string
  rental_price_daily: number
  rental_price_weekly: number
  rental_price_monthly: number
  is_available: boolean
  condition: string
  brand?: string
  model?: string
  description?: string
}

export interface EquipmentCatalog {
  audio: EquipmentItem[]
  lighting: EquipmentItem[]
  video: EquipmentItem[]
  staging: EquipmentItem[]
  all: EquipmentItem[]
}

/**
 * Fetch all available equipment from database
 */
export async function fetchAvailableEquipment(): Promise<EquipmentCatalog> {
  try {
    const supabase = await createServerClient()

    const { data: equipment, error } = await supabase
      .from('equipment')
      .select('id, name, category, rental_price_daily, rental_price_weekly, rental_price_monthly, is_available, condition, brand, model, description')
      .eq('is_active', true)
      .eq('is_for_rent', true)
      .not('rental_price_daily', 'is', null)
      .order('category')
      .order('rental_price_daily')

    if (error) {
      console.error('[Equipment Fetcher] Database error:', error)
      throw error
    }

    if (!equipment || equipment.length === 0) {
      console.warn('[Equipment Fetcher] No equipment found in database')
      return getDefaultEquipmentCatalog()
    }

    console.log(`[Equipment Fetcher] Loaded ${equipment.length} items from database`)

    // Organize by category
    const catalog: EquipmentCatalog = {
      audio: equipment.filter(e => e.category === 'audio'),
      lighting: equipment.filter(e => e.category === 'lighting'),
      video: equipment.filter(e => e.category === 'video'),
      staging: equipment.filter(e => e.category === 'staging'),
      all: equipment
    }

    return catalog

  } catch (error) {
    console.error('[Equipment Fetcher] Error fetching equipment:', error)
    return getDefaultEquipmentCatalog()
  }
}

/**
 * Format equipment catalog for AI prompt
 */
export function formatEquipmentForAI(catalog: EquipmentCatalog): string {
  const categories = ['audio', 'lighting', 'video', 'staging'] as const

  let formatted = 'Equipment Catalog (current pricing):\n\n'

  for (const category of categories) {
    const items = catalog[category]
    if (items.length === 0) continue

    formatted += `${category.toUpperCase()}:\n`

    for (const item of items) {
      const displayName = item.brand && item.model
        ? `${item.brand} ${item.model} - ${item.name}`
        : item.name

      formatted += `- ${displayName}: $${item.rental_price_daily}/day`

      if (item.condition && item.condition !== 'excellent') {
        formatted += ` (${item.condition})`
      }

      formatted += '\n'
    }

    formatted += '\n'
  }

  return formatted
}

/**
 * Default equipment catalog (fallback when database is empty)
 */
function getDefaultEquipmentCatalog(): EquipmentCatalog {
  console.log('[Equipment Fetcher] Using default equipment catalog')

  const defaultItems: EquipmentItem[] = [
    // Audio
    { id: '1', name: 'QSC K12.2 Powered Speaker (Pair)', category: 'audio', rental_price_daily: 150, rental_price_weekly: 525, rental_price_monthly: 1800, is_available: true, condition: 'excellent', brand: 'QSC', model: 'K12.2' },
    { id: '2', name: 'Shure SM58 Wireless Microphone', category: 'audio', rental_price_daily: 75, rental_price_weekly: 262, rental_price_monthly: 900, is_available: true, condition: 'excellent', brand: 'Shure', model: 'SM58' },
    { id: '3', name: 'Yamaha MG16XU Mixer', category: 'audio', rental_price_daily: 100, rental_price_weekly: 350, rental_price_monthly: 1200, is_available: true, condition: 'excellent', brand: 'Yamaha', model: 'MG16XU' },
    { id: '4', name: 'JBL PRX815W Powered Speaker (Pair)', category: 'audio', rental_price_daily: 250, rental_price_weekly: 875, rental_price_monthly: 3000, is_available: true, condition: 'excellent', brand: 'JBL', model: 'PRX815W' },
    { id: '5', name: 'Sennheiser EW 500 G4 Wireless Mic System', category: 'audio', rental_price_daily: 125, rental_price_weekly: 437, rental_price_monthly: 1500, is_available: true, condition: 'excellent', brand: 'Sennheiser', model: 'EW 500 G4' },
    { id: '6', name: 'JBL VTX Line Array System', category: 'audio', rental_price_daily: 500, rental_price_weekly: 1750, rental_price_monthly: 6000, is_available: true, condition: 'excellent', brand: 'JBL', model: 'VTX' },
    { id: '7', name: 'Allen & Heath SQ-7 Digital Mixer', category: 'audio', rental_price_daily: 200, rental_price_weekly: 700, rental_price_monthly: 2400, is_available: true, condition: 'excellent', brand: 'Allen & Heath', model: 'SQ-7' },

    // Lighting
    { id: '8', name: 'Chauvet DJ SlimPAR 64 RGBA (Set of 8)', category: 'lighting', rental_price_daily: 200, rental_price_weekly: 700, rental_price_monthly: 2400, is_available: true, condition: 'excellent', brand: 'Chauvet', model: 'SlimPAR 64 RGBA' },
    { id: '9', name: 'ADJ MyDMX 3.0 Controller', category: 'lighting', rental_price_daily: 75, rental_price_weekly: 262, rental_price_monthly: 900, is_available: true, condition: 'excellent', brand: 'ADJ', model: 'MyDMX 3.0' },
    { id: '10', name: 'Moving Head LED Spot (Pair)', category: 'lighting', rental_price_daily: 150, rental_price_weekly: 525, rental_price_monthly: 1800, is_available: true, condition: 'excellent' },
    { id: '11', name: 'LED Uplighting Package (12 units)', category: 'lighting', rental_price_daily: 180, rental_price_weekly: 630, rental_price_monthly: 2160, is_available: true, condition: 'excellent' },
    { id: '12', name: 'Intelligent LED Wall Wash (Set of 12)', category: 'lighting', rental_price_daily: 300, rental_price_weekly: 1050, rental_price_monthly: 3600, is_available: true, condition: 'excellent' },
    { id: '13', name: 'GrandMA3 Lighting Console', category: 'lighting', rental_price_daily: 350, rental_price_weekly: 1225, rental_price_monthly: 4200, is_available: true, condition: 'excellent', brand: 'MA Lighting', model: 'GrandMA3' },

    // Video
    { id: '14', name: 'Epson PowerLite 5050UB Projector', category: 'video', rental_price_daily: 200, rental_price_weekly: 700, rental_price_monthly: 2400, is_available: true, condition: 'excellent', brand: 'Epson', model: 'PowerLite 5050UB' },
    { id: '15', name: '12ft x 9ft Projection Screen', category: 'video', rental_price_daily: 100, rental_price_weekly: 350, rental_price_monthly: 1200, is_available: true, condition: 'excellent' },
    { id: '16', name: 'HDMI Distribution System', category: 'video', rental_price_daily: 50, rental_price_weekly: 175, rental_price_monthly: 600, is_available: true, condition: 'excellent' },
    { id: '17', name: 'Barco 20K Projector', category: 'video', rental_price_daily: 400, rental_price_weekly: 1400, rental_price_monthly: 4800, is_available: true, condition: 'excellent', brand: 'Barco', model: '20K' },
    { id: '18', name: 'LED Video Wall P3.9 (10ft x 6ft)', category: 'video', rental_price_daily: 800, rental_price_weekly: 2800, rental_price_monthly: 9600, is_available: true, condition: 'excellent' },
    { id: '19', name: 'Blackmagic ATEM Video Switcher', category: 'video', rental_price_daily: 250, rental_price_weekly: 875, rental_price_monthly: 3000, is_available: true, condition: 'excellent', brand: 'Blackmagic', model: 'ATEM' },

    // Staging
    { id: '20', name: '8ft x 8ft Stage Deck (Set of 4)', category: 'staging', rental_price_daily: 300, rental_price_weekly: 1050, rental_price_monthly: 3600, is_available: true, condition: 'excellent' },
    { id: '21', name: 'Stage Steps with Handrail', category: 'staging', rental_price_daily: 75, rental_price_weekly: 262, rental_price_monthly: 900, is_available: true, condition: 'excellent' },
    { id: '22', name: 'Pipe & Drape Backdrop (20ft)', category: 'staging', rental_price_daily: 100, rental_price_weekly: 350, rental_price_monthly: 1200, is_available: true, condition: 'excellent' },
    { id: '23', name: 'Modular Stage System (16ft x 12ft)', category: 'staging', rental_price_daily: 500, rental_price_weekly: 1750, rental_price_monthly: 6000, is_available: true, condition: 'excellent' },
    { id: '24', name: 'Truss Lighting Rig', category: 'staging', rental_price_daily: 350, rental_price_weekly: 1225, rental_price_monthly: 4200, is_available: true, condition: 'excellent' },
    { id: '25', name: 'Custom Stage Build (24ft x 16ft)', category: 'staging', rental_price_daily: 1200, rental_price_weekly: 4200, rental_price_monthly: 14400, is_available: true, condition: 'excellent' }
  ]

  return {
    audio: defaultItems.filter(e => e.category === 'audio'),
    lighting: defaultItems.filter(e => e.category === 'lighting'),
    video: defaultItems.filter(e => e.category === 'video'),
    staging: defaultItems.filter(e => e.category === 'staging'),
    all: defaultItems
  }
}
