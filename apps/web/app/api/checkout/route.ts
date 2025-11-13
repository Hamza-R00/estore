import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@/lib/supabase/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
})

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { items, shippingAddress, billingAddress } = body

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'Cart is empty' },
        { status: 400 }
      )
    }

    // Validate items have valid prices
    for (const item of items) {
      if (!item.price || typeof item.price !== 'number' || isNaN(item.price)) {
        console.error('Invalid item price:', item)
        return NextResponse.json(
          { error: `Invalid price for item: ${item.name || item.productId}` },
          { status: 400 }
        )
      }
      if (!item.quantity || typeof item.quantity !== 'number' || item.quantity <= 0) {
        console.error('Invalid item quantity:', item)
        return NextResponse.json(
          { error: `Invalid quantity for item: ${item.name || item.productId}` },
          { status: 400 }
        )
      }
    }

    // Calculate totals
    const subtotal = items.reduce((sum: number, item: any) => {
      const itemTotal = (item.price || 0) * (item.quantity || 0)
      return sum + itemTotal
    }, 0)
    const shipping = subtotal >= 100 ? 0 : 10
    const tax = subtotal * 0.08
    const total = subtotal + shipping + tax

    // Validate totals
    if (isNaN(total) || total <= 0 || !isFinite(total)) {
      console.error('Invalid total calculated:', { subtotal, shipping, tax, total, items })
      return NextResponse.json(
        { error: 'Invalid order total calculated' },
        { status: 400 }
      )
    }

    // Create Stripe Payment Intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        user_id: user.id,
        user_email: user.email || '',
      },
    })

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    // Create order in database with default addresses if not provided
    const defaultAddress = {
      firstName: '',
      lastName: '',
      email: user.email || '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
    }

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: user.id,
        order_number: orderNumber,
        status: 'pending',
        payment_status: 'pending',
        subtotal,
        tax,
        shipping,
        discount: 0,
        total_amount: total,
        shipping_address: shippingAddress || defaultAddress,
        billing_address: billingAddress || defaultAddress,
        payment_method: 'card',
        stripe_payment_intent_id: paymentIntent.id,
        customer_email: user.email || shippingAddress?.email || '',
        customer_phone: shippingAddress?.phone || '',
      })
      .select()
      .single()

    if (orderError) {
      console.error('Order creation error:', orderError)
      return NextResponse.json(
        { error: 'Failed to create order' },
        { status: 500 }
      )
    }

    // Create order items
    const orderItems = items.map((item: any) => ({
      order_id: order.id,
      product_id: item.productId,
      quantity: item.quantity,
      price: item.price,
      size: item.size || null,
      color: item.color || null,
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)

    if (itemsError) {
      console.error('Order items error:', itemsError)
      // Rollback: delete the order
      await supabase.from('orders').delete().eq('id', order.id)
      return NextResponse.json(
        { error: 'Failed to create order items' },
        { status: 500 }
      )
    }

    // Update product stock
    for (const item of items) {
      await supabase.rpc('decrement_stock', {
        product_id: item.productId,
        quantity: item.quantity,
      })
    }

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      orderId: order.id,
      orderNumber: order.order_number,
    })

  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
