import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// POST /api/discounts/validate - Validate and apply discount code
export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { code, cartTotal, items } = await request.json()

    if (!code) {
      return NextResponse.json({ error: 'Discount code required' }, { status: 400 })
    }

    // Fetch discount
    const { data: discount, error } = await supabase
      .from('discounts')
      .select('*')
      .eq('code', code.toUpperCase())
      .eq('is_active', true)
      .single()

    if (error || !discount) {
      return NextResponse.json({ error: 'Invalid discount code' }, { status: 404 })
    }

    // Check if discount is within valid dates
    const now = new Date()
    if (discount.start_date && new Date(discount.start_date) > now) {
      return NextResponse.json({ error: 'Discount not yet active' }, { status: 400 })
    }

    if (discount.end_date && new Date(discount.end_date) < now) {
      return NextResponse.json({ error: 'Discount has expired' }, { status: 400 })
    }

    // Check usage limit
    if (discount.usage_limit && discount.usage_count >= discount.usage_limit) {
      return NextResponse.json({ error: 'Discount code has reached usage limit' }, { status: 400 })
    }

    // Check minimum order value
    if (discount.minimum_order_value && cartTotal < discount.minimum_order_value) {
      return NextResponse.json({
        error: `Minimum order value of $${discount.minimum_order_value} required`
      }, { status: 400 })
    }

    // Calculate discount amount
    let discountAmount = 0

    switch (discount.discount_type) {
      case 'percentage':
        discountAmount = (cartTotal * discount.discount_value) / 100
        if (discount.max_discount_amount) {
          discountAmount = Math.min(discountAmount, discount.max_discount_amount)
        }
        break

      case 'fixed':
        discountAmount = discount.discount_value
        break

      case 'free_shipping':
        // Shipping discount will be applied at checkout
        discountAmount = 0 // Actual amount calculated in checkout
        break

      case 'bogo':
        // Buy One Get One - calculate based on items
        // This is simplified; actual BOGO logic would be more complex
        if (items && Array.isArray(items)) {
          const sortedItems = items.sort((a: any, b: any) => b.price - a.price)
          const freeItems = Math.floor(sortedItems.length / 2)
          discountAmount = sortedItems.slice(sortedItems.length - freeItems)
            .reduce((sum: number, item: any) => sum + item.price, 0)
        }
        break
    }

    return NextResponse.json({
      valid: true,
      discount: {
        id: discount.id,
        code: discount.code,
        type: discount.discount_type,
        amount: discountAmount,
        description: discount.description
      }
    })
  } catch (error) {
    console.error('Error validating discount:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
