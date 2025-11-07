import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// GET /api/admin/orders/[id] - Get single order with items
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = await createClient()

    // Check admin authorization (bypass in development)
    if (process.env.NODE_ENV !== 'development') {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }

      const { data: profile } = await supabase
        .from('user_profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (profile?.role !== 'admin') {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
    }

    // Fetch order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select(`
        *,
        customer:user_profiles!orders_user_id_fkey(
          id,
          full_name,
          phone
        )
      `)
      .eq('id', params.id)
      .single()

    if (orderError || !order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    // Fetch order items
    const { data: items, error: itemsError } = await supabase
      .from('order_items')
      .select(`
        *,
        product:products(id, name, images)
      `)
      .eq('order_id', params.id)

    if (itemsError) {
      console.error('Error fetching order items:', itemsError)
    }

    return NextResponse.json({
      order: {
        ...order,
        items: items || []
      }
    })
  } catch (error) {
    console.error('Error in GET /api/admin/orders/[id]:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// PATCH /api/admin/orders/[id] - Update order status and details
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = await createClient()

    // Check admin authorization (bypass in development)
    if (process.env.NODE_ENV !== 'development') {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }

      const { data: profile } = await supabase
        .from('user_profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (profile?.role !== 'admin') {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
    }

    const body = await request.json()
    const { status, tracking_number, notes } = body

    // Validate status
    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded']
    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        { error: `Invalid status. Must be one of: ${validStatuses.join(', ')}` },
        { status: 400 }
      )
    }

    // Build update object
    const updates: any = { updated_at: new Date().toISOString() }

    if (status !== undefined) {
      updates.status = status

      // Set shipped_at when status changes to shipped
      if (status === 'shipped' && !updates.shipped_at) {
        updates.shipped_at = new Date().toISOString()
      }

      // Set delivered_at when status changes to delivered
      if (status === 'delivered' && !updates.delivered_at) {
        updates.delivered_at = new Date().toISOString()
      }
    }

    if (tracking_number !== undefined) updates.tracking_number = tracking_number
    if (notes !== undefined) updates.notes = notes

    // Update order
    const { data: order, error } = await supabase
      .from('orders')
      .update(updates)
      .eq('id', params.id)
      .select()
      .single()

    if (error) {
      console.error('Error updating order:', error)
      return NextResponse.json({ error: 'Failed to update order' }, { status: 500 })
    }

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    // TODO: Send email notification to customer about status change

    return NextResponse.json({ order })
  } catch (error) {
    console.error('Error in PATCH /api/admin/orders/[id]:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
