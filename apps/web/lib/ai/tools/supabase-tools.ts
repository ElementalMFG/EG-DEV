/**
 * Supabase Tool Integrations for Genkit Agents
 * Complete database access layer with schema validation
 *
 * Tools provide agents with:
 * - Equipment inventory management
 * - Customer data access
 * - Order and rental operations
 * - Business analytics queries
 * - Real-time availability checks
 */

import { createServiceRoleClient } from '@/lib/supabase/server'
import { MCPToolRegistry, MCPTool } from '../core/genkit-mcp-integration'
import { z } from 'zod'
import { Database } from '@/types/database'

type Equipment = Database['public']['Tables']['equipment']['Row']
type Customer = Database['public']['Tables']['customers']['Row']
type Order = Database['public']['Tables']['orders']['Row']
type Rental = Database['public']['Tables']['rentals']['Row']

/**
 * Equipment Search Tool
 */
const equipmentSearchTool: MCPTool = {
  name: 'search_equipment',
  description: 'Search equipment catalog with filters for category, availability, price range, and more',
  category: 'database',
  inputSchema: z.object({
    query: z.string().optional(),
    category: z.enum(['audio', 'lighting', 'stage', 'dj', 'video', 'power']).optional(),
    availability: z.enum(['available', 'rented', 'maintenance', 'retired']).optional(),
    minPrice: z.number().optional(),
    maxPrice: z.number().optional(),
    limit: z.number().default(10)
  }),
  outputSchema: z.object({
    equipment: z.array(z.object({
      id: z.string(),
      name: z.string(),
      category: z.string(),
      dailyRate: z.number(),
      weeklyRate: z.number(),
      availability: z.string(),
      quantity: z.number(),
      description: z.string().nullable()
    })),
    total: z.number()
  }),
  handler: async (input) => {
    const supabase = createServiceRoleClient()

    let query = supabase
      .from('equipment')
      .select('*', { count: 'exact' })

    if (input.query) {
      query = query.or(`name.ilike.%${input.query}%,description.ilike.%${input.query}%`)
    }

    if (input.category) {
      query = query.eq('category', input.category)
    }

    if (input.availability) {
      query = query.eq('availability_status', input.availability)
    }

    if (input.minPrice !== undefined) {
      query = query.gte('rental_price_daily', input.minPrice)
    }

    if (input.maxPrice !== undefined) {
      query = query.lte('rental_price_daily', input.maxPrice)
    }

    const { data, error, count } = await query
      .limit(input.limit)
      .order('name')

    if (error) throw error

    return {
      equipment: (data || []).map((item: Equipment) => ({
        id: item.id,
        name: item.name,
        category: item.category || 'uncategorized',
        dailyRate: item.rental_price_daily || 0,
        weeklyRate: item.rental_price_weekly || 0,
        availability: item.availability_status || 'unknown',
        quantity: item.total_quantity || 0,
        description: item.description
      })),
      total: count || 0
    }
  }
}

/**
 * Check Equipment Availability Tool
 */
const checkAvailabilityTool: MCPTool = {
  name: 'check_equipment_availability',
  description: 'Check real-time availability of equipment for specific dates',
  category: 'database',
  inputSchema: z.object({
    equipmentId: z.string().uuid(),
    startDate: z.string(),
    endDate: z.string(),
    quantity: z.number().default(1)
  }),
  outputSchema: z.object({
    available: z.boolean(),
    quantityAvailable: z.number(),
    conflictingRentals: z.array(z.object({
      id: z.string(),
      startDate: z.string(),
      endDate: z.string(),
      quantity: z.number()
    }))
  }),
  handler: async (input) => {
    const supabase = createServiceRoleClient()

    // Get equipment
    const { data: equipment } = await supabase
      .from('equipment')
      .select('id, available_quantity, total_quantity')
      .eq('id', input.equipmentId)
      .single()

    if (!equipment) {
      throw new Error('Equipment not found')
    }

    // Check for conflicting rentals
    const { data: rentals } = await supabase
      .from('rentals')
      .select('id, start_date, end_date, quantity')
      .eq('equipment_id', input.equipmentId)
      .in('status', ['confirmed', 'in_progress'])
      .or(`start_date.lte.${input.endDate},end_date.gte.${input.startDate}`)

    const bookedQuantity = ((rentals || []) as any[]).reduce((sum, r) => sum + (r.quantity || 0), 0)
    const quantityAvailable = ((equipment as any).available_quantity || 0) - bookedQuantity

    return {
      available: quantityAvailable >= input.quantity,
      quantityAvailable,
      conflictingRentals: ((rentals || []) as any[]).map((r: any) => ({
        id: r.id,
        startDate: r.start_date,
        endDate: r.end_date,
        quantity: r.quantity || 0
      }))
    }
  }
}

/**
 * Customer Lookup Tool
 */
const customerLookupTool: MCPTool = {
  name: 'lookup_customer',
  description: 'Look up customer information by email, phone, or ID',
  category: 'database',
  inputSchema: z.object({
    customerId: z.string().uuid().optional(),
    email: z.string().email().optional(),
    phone: z.string().optional()
  }),
  outputSchema: z.object({
    found: z.boolean(),
    customer: z.object({
      id: z.string(),
      name: z.string(),
      email: z.string(),
      phone: z.string().nullable(),
      company: z.string().nullable(),
      tier: z.string(),
      totalOrders: z.number(),
      totalRentals: z.number(),
      lifetimeValue: z.number()
    }).nullable()
  }),
  handler: async (input) => {
    const supabase = createServiceRoleClient()

    if (!input.customerId && !input.email && !input.phone) {
      throw new Error('Must provide at least one search criterion')
    }

    let query = supabase.from('customers').select('*')

    if (input.customerId) {
      query = query.eq('id', input.customerId)
    } else if (input.email) {
      query = query.eq('email', input.email)
    } else if (input.phone) {
      query = query.eq('phone', input.phone)
    }

    const { data: customer, error } = await query.single()

    if (error || !customer) {
      return { found: false, customer: null }
    }

    // Get customer stats
    const { count: orderCount } = await supabase
      .from('orders')
      .select('*', { count: 'exact', head: true })
      .eq('customer_id', (customer as any).id)

    const { count: rentalCount } = await supabase
      .from('rentals')
      .select('*', { count: 'exact', head: true })
      .eq('customer_id', (customer as any).id)

    const { data: orders } = await supabase
      .from('orders')
      .select('total_amount')
      .eq('customer_id', (customer as any).id)

    const lifetimeValue = ((orders || []) as any[]).reduce((sum, o) => sum + (o.total_amount || 0), 0)

    return {
      found: true,
      customer: {
        id: (customer as any).id,
        name: (customer as any).name,
        email: (customer as any).email,
        phone: (customer as any).phone,
        company: (customer as any).company,
        tier: (customer as any).customer_tier || 'retail',
        totalOrders: orderCount || 0,
        totalRentals: rentalCount || 0,
        lifetimeValue
      }
    }
  }
}

/**
 * Create Rental Tool
 */
const createRentalTool: MCPTool = {
  name: 'create_rental',
  description: 'Create a new equipment rental with automated availability checking',
  category: 'database',
  inputSchema: z.object({
    customerId: z.string().uuid(),
    equipmentId: z.string().uuid(),
    quantity: z.number().positive(),
    startDate: z.string(),
    endDate: z.string(),
    deliveryAddress: z.string().optional(),
    notes: z.string().optional()
  }),
  outputSchema: z.object({
    success: z.boolean(),
    rentalId: z.string().optional(),
    message: z.string(),
    estimatedCost: z.number().optional()
  }),
  handler: async (input) => {
    const supabase = createServiceRoleClient()

    // Check availability first
    const availabilityCheck = await checkAvailabilityTool.handler({
      equipmentId: input.equipmentId,
      startDate: input.startDate,
      endDate: input.endDate,
      quantity: input.quantity
    })

    if (!availabilityCheck.available) {
      return {
        success: false,
        message: `Equipment not available. Only ${availabilityCheck.quantityAvailable} units available.`
      }
    }

    // Get equipment pricing
    const { data: equipment } = await supabase
      .from('equipment')
      .select('rental_price_daily, rental_price_weekly')
      .eq('id', input.equipmentId)
      .single()

    if (!equipment) {
      return {
        success: false,
        message: 'Equipment not found'
      }
    }

    // Calculate duration and cost
    const start = new Date(input.startDate)
    const end = new Date(input.endDate)
    const durationDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))

    // Use weekly rate if rental is 7+ days
    const dailyRate = (equipment as any).rental_price_daily || 0
    const weeklyRate = (equipment as any).rental_price_weekly || 0
    const totalCost = durationDays >= 7
      ? Math.floor(durationDays / 7) * weeklyRate + (durationDays % 7) * dailyRate
      : durationDays * dailyRate

    // Create rental
    const { data: rental, error } = await (supabase
      .from('rentals') as any)
      .insert({
        customer_id: input.customerId,
        equipment_id: input.equipmentId,
        quantity: input.quantity,
        start_date: input.startDate,
        end_date: input.endDate,
        duration_days: durationDays,
        total_amount: totalCost * input.quantity,
        status: 'pending',
        delivery_address: input.deliveryAddress,
        notes: input.notes
      })
      .select('id')
      .single()

    if (error) {
      return {
        success: false,
        message: `Failed to create rental: ${error.message}`
      }
    }

    return {
      success: true,
      rentalId: rental.id,
      message: 'Rental created successfully',
      estimatedCost: totalCost * input.quantity
    }
  }
}

/**
 * Get Business Analytics Tool
 */
const getAnalyticsTool: MCPTool = {
  name: 'get_business_analytics',
  description: 'Retrieve business analytics and metrics for a specific time period',
  category: 'database',
  inputSchema: z.object({
    startDate: z.string(),
    endDate: z.string(),
    metrics: z.array(z.enum(['revenue', 'rentals', 'orders', 'customers', 'utilization'])).default(['revenue', 'rentals', 'orders'])
  }),
  outputSchema: z.object({
    period: z.object({
      startDate: z.string(),
      endDate: z.string()
    }),
    metrics: z.object({
      revenue: z.number().optional(),
      rentals: z.number().optional(),
      orders: z.number().optional(),
      newCustomers: z.number().optional(),
      equipmentUtilization: z.number().optional()
    })
  }),
  handler: async (input) => {
    const supabase = createServiceRoleClient()
    const metrics: any = {}

    if (input.metrics.includes('revenue')) {
      const { data: orders } = await supabase
        .from('orders')
        .select('total_amount')
        .gte('created_at', input.startDate)
        .lte('created_at', input.endDate)

      metrics.revenue = ((orders || []) as any[]).reduce((sum, o) => sum + (o.total_amount || 0), 0)
    }

    if (input.metrics.includes('rentals')) {
      const { count } = await supabase
        .from('rentals')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', input.startDate)
        .lte('created_at', input.endDate)

      metrics.rentals = count || 0
    }

    if (input.metrics.includes('orders')) {
      const { count } = await supabase
        .from('orders')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', input.startDate)
        .lte('created_at', input.endDate)

      metrics.orders = count || 0
    }

    if (input.metrics.includes('customers')) {
      const { count } = await supabase
        .from('customers')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', input.startDate)
        .lte('created_at', input.endDate)

      metrics.newCustomers = count || 0
    }

    return {
      period: {
        startDate: input.startDate,
        endDate: input.endDate
      },
      metrics
    }
  }
}

/**
 * Register all Supabase tools with MCP
 */
export function registerSupabaseTools(): void {
  MCPToolRegistry.register(equipmentSearchTool)
  MCPToolRegistry.register(checkAvailabilityTool)
  MCPToolRegistry.register(customerLookupTool)
  MCPToolRegistry.register(createRentalTool)
  MCPToolRegistry.register(getAnalyticsTool)

  console.log('✓ Supabase tools registered with MCP')
}

/**
 * Export individual tools for testing
 */
export {
  equipmentSearchTool,
  checkAvailabilityTool,
  customerLookupTool,
  createRentalTool,
  getAnalyticsTool
}
