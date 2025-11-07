import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { paymentIntentId: string } }
) {
  try {
    const supabase = createClient()
    const { paymentIntentId } = params

    // Fetch order by stripe_payment_intent_id
    const { data: order, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (
          *,
          products (*)
        )
      `)
      .eq('stripe_payment_intent_id', paymentIntentId)
      .single()

    if (error) {
      console.error('Error fetching order:', error)
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      orderNumber: order.id.toString().padStart(6, '0'),
      totalAmount: order.total_amount,
      status: order.status,
      items: order.order_items,
      createdAt: order.created_at,
    })
  } catch (error) {
    console.error('Error in order API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
