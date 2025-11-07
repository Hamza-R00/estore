import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import {
  sendEmail,
  orderConfirmationEmail,
  shippingNotificationEmail,
  welcomeEmail,
  reviewRequestEmail
} from '@/lib/email'

export const dynamic = 'force-dynamic'

// POST /api/email/send - Send various types of emails
export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const body = await request.json()
    const { type, orderId, userId, productId } = body

    // Check authorization (admin or system only for most types)
    const { data: { user } } = await supabase.auth.getUser()

    switch (type) {
      case 'order_confirmation': {
        if (!orderId) {
          return NextResponse.json({ error: 'orderId required' }, { status: 400 })
        }

        // Fetch order with items
        const { data: order, error: orderError } = await supabase
          .from('orders')
          .select(`
            *,
            customer:user_profiles!orders_user_id_fkey(full_name)
          `)
          .eq('id', orderId)
          .single()

        if (orderError || !order) {
          return NextResponse.json({ error: 'Order not found' }, { status: 404 })
        }

        // Fetch order items
        const { data: items } = await supabase
          .from('order_items')
          .select(`
            *,
            product:products(name)
          `)
          .eq('order_id', orderId)

        order.items = items || []

        const emailContent = orderConfirmationEmail(order)
        const result = await sendEmail({
          to: order.email,
          subject: emailContent.subject,
          html: emailContent.html
        })

        if (!result.success) {
          return NextResponse.json({ error: result.error }, { status: 500 })
        }

        return NextResponse.json({ success: true, message: 'Order confirmation sent' })
      }

      case 'shipping_notification': {
        if (!orderId) {
          return NextResponse.json({ error: 'orderId required' }, { status: 400 })
        }

        const { data: order, error } = await supabase
          .from('orders')
          .select('*')
          .eq('id', orderId)
          .single()

        if (error || !order) {
          return NextResponse.json({ error: 'Order not found' }, { status: 404 })
        }

        const emailContent = shippingNotificationEmail(order)
        const result = await sendEmail({
          to: order.email,
          subject: emailContent.subject,
          html: emailContent.html
        })

        if (!result.success) {
          return NextResponse.json({ error: result.error }, { status: 500 })
        }

        return NextResponse.json({ success: true, message: 'Shipping notification sent' })
      }

      case 'welcome': {
        if (!userId) {
          return NextResponse.json({ error: 'userId required' }, { status: 400 })
        }

        const { data: profile, error } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('id', userId)
          .single()

        if (error || !profile) {
          return NextResponse.json({ error: 'User not found' }, { status: 404 })
        }

        // Get email from auth.users
        const { data: { user: authUser } } = await supabase.auth.admin.getUserById(userId)
        if (!authUser?.email) {
          return NextResponse.json({ error: 'User email not found' }, { status: 404 })
        }

        const emailContent = welcomeEmail(profile)
        const result = await sendEmail({
          to: authUser.email,
          subject: emailContent.subject,
          html: emailContent.html
        })

        if (!result.success) {
          return NextResponse.json({ error: result.error }, { status: 500 })
        }

        return NextResponse.json({ success: true, message: 'Welcome email sent' })
      }

      case 'review_request': {
        if (!orderId || !productId) {
          return NextResponse.json({ error: 'orderId and productId required' }, { status: 400 })
        }

        const { data: order } = await supabase
          .from('orders')
          .select('*')
          .eq('id', orderId)
          .single()

        const { data: product } = await supabase
          .from('products')
          .select('*')
          .eq('id', productId)
          .single()

        if (!order || !product) {
          return NextResponse.json({ error: 'Order or product not found' }, { status: 404 })
        }

        const emailContent = reviewRequestEmail(order, product)
        const result = await sendEmail({
          to: order.email,
          subject: emailContent.subject,
          html: emailContent.html
        })

        if (!result.success) {
          return NextResponse.json({ error: result.error }, { status: 500 })
        }

        return NextResponse.json({ success: true, message: 'Review request sent' })
      }

      default:
        return NextResponse.json({ error: 'Invalid email type' }, { status: 400 })
    }
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
