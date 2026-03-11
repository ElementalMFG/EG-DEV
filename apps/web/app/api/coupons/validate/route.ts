/**
 * Coupon Validation API
 * Validate and apply coupon codes
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling } from '@/lib/api/middleware'

/**
 * POST /api/coupons/validate
 * Validate a coupon code and return discount information
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  const body = await request.json()
  const { code, subtotal } = body

  if (!code) {
    return apiResponse({ error: 'Coupon code required' }, 400)
  }

  const supabase = await createServerClient()

  // Get coupon from database
  const { data: coupon, error } = await supabase
    .from('coupons')
    .select('*')
    .eq('code', code.toUpperCase())
    .maybeSingle<any>()

  if (error || !coupon) {
    return apiResponse(
      { valid: false, error: 'Invalid coupon code' },
      400
    )
  }

  // Check if coupon is active
  if (!coupon.is_active) {
    return apiResponse(
      { valid: false, error: 'This coupon is no longer active' },
      400
    )
  }

  // Check expiration date
  if (coupon.expiration_date && new Date(coupon.expiration_date) < new Date()) {
    return apiResponse(
      { valid: false, error: 'This coupon has expired' },
      400
    )
  }

  // Check usage limit
  if (coupon.usage_limit && coupon.times_used >= coupon.usage_limit) {
    return apiResponse(
      { valid: false, error: 'This coupon has reached its usage limit' },
      400
    )
  }

  // Check minimum purchase amount
  if (coupon.minimum_purchase && subtotal < coupon.minimum_purchase) {
    return apiResponse(
      {
        valid: false,
        error: `Minimum purchase of $${coupon.minimum_purchase} required`,
      },
      400
    )
  }

  // Calculate discount
  let discountAmount = 0

  if (coupon.discount_type === 'percentage') {
    discountAmount = (subtotal * coupon.discount_value) / 100
    // Apply max discount if set
    if (coupon.max_discount && discountAmount > coupon.max_discount) {
      discountAmount = coupon.max_discount
    }
  } else if (coupon.discount_type === 'fixed') {
    discountAmount = coupon.discount_value
  }

  // Don't allow discount to exceed subtotal
  discountAmount = Math.min(discountAmount, subtotal)

  return apiResponse({
    valid: true,
    coupon: {
      code: coupon.code,
      description: coupon.description,
      discountType: coupon.discount_type,
      discountValue: coupon.discount_value,
      discountAmount,
    },
  })
})
