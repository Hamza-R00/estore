import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// GET /api/admin/analytics - Get analytics data
export async function GET(request: Request) {
  try {
    const supabase = await createClient()

    // Check admin authorization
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

    const { searchParams } = new URL(request.url)
    const period = searchParams.get('period') || '30d' // 7d, 30d, 90d, 1y, all

    // Calculate date range
    const now = new Date()
    let startDate = new Date()

    switch (period) {
      case '7d':
        startDate.setDate(now.getDate() - 7)
        break
      case '30d':
        startDate.setDate(now.getDate() - 30)
        break
      case '90d':
        startDate.setDate(now.getDate() - 90)
        break
      case '1y':
        startDate.setFullYear(now.getFullYear() - 1)
        break
      case 'all':
        startDate = new Date('2000-01-01')
        break
    }

    // Get orders within period
    const { data: orders, count: totalOrders } = await supabase
      .from('orders')
      .select('*', { count: 'exact' })
      .gte('created_at', startDate.toISOString())
      .neq('status', 'cancelled')

    // Calculate revenue metrics
    const totalRevenue = orders?.reduce((sum, order) => sum + order.total_amount, 0) || 0
    const averageOrderValue = totalOrders ? totalRevenue / totalOrders : 0

    // Get order stats by status
    const ordersByStatus = {
      pending: orders?.filter(o => o.status === 'pending').length || 0,
      processing: orders?.filter(o => o.status === 'processing').length || 0,
      shipped: orders?.filter(o => o.status === 'shipped').length || 0,
      delivered: orders?.filter(o => o.status === 'delivered').length || 0
    }

    // Get top products
    const { data: topProducts } = await supabase
      .from('products')
      .select('id, name, images, purchase_count, price')
      .order('purchase_count', { ascending: false })
      .limit(10)

    // Calculate revenue by product
    const { data: orderItems } = await supabase
      .from('order_items')
      .select(`
        product_id,
        price,
        quantity,
        product:products(name)
      `)

    const revenueByProduct: Record<string, any> = {}
    orderItems?.forEach(item => {
      const pid = item.product_id
      if (!revenueByProduct[pid]) {
        revenueByProduct[pid] = {
          product_id: pid,
          product_name: item.product?.name,
          revenue: 0,
          units_sold: 0
        }
      }
      revenueByProduct[pid].revenue += item.price * item.quantity
      revenueByProduct[pid].units_sold += item.quantity
    })

    const topProductsByRevenue = Object.values(revenueByProduct)
      .sort((a: any, b: any) => b.revenue - a.revenue)
      .slice(0, 10)

    // Get customer metrics
    const { count: totalCustomers } = await supabase
      .from('user_profiles')
      .select('*', { count: 'exact' })
      .eq('role', 'customer')

    const { count: newCustomers } = await supabase
      .from('user_profiles')
      .select('*', { count: 'exact' })
      .eq('role', 'customer')
      .gte('created_at', startDate.toISOString())

    // Calculate conversion rate (orders / customers)
    const conversionRate = totalCustomers ? (totalOrders / totalCustomers) * 100 : 0

    // Get daily revenue for chart
    const dailyRevenue: Record<string, number> = {}
    orders?.forEach(order => {
      const date = new Date(order.created_at).toISOString().split('T')[0]
      if (!dailyRevenue[date]) dailyRevenue[date] = 0
      dailyRevenue[date] += order.total_amount
    })

    const revenueChart = Object.entries(dailyRevenue)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, revenue]) => ({ date, revenue }))

    // Get inventory alerts (low stock products)
    const { data: lowStockProducts } = await supabase
      .from('products')
      .select('id, name, stock_quantity')
      .lte('stock_quantity', 10)
      .gt('stock_quantity', 0)
      .order('stock_quantity', { ascending: true })

    // Get out of stock products
    const { data: outOfStockProducts } = await supabase
      .from('products')
      .select('id, name, stock_quantity')
      .eq('stock_quantity', 0)

    return NextResponse.json({
      summary: {
        totalRevenue,
        totalOrders,
        averageOrderValue,
        totalCustomers,
        newCustomers,
        conversionRate
      },
      ordersByStatus,
      topProducts,
      topProductsByRevenue,
      revenueChart,
      inventory: {
        lowStock: lowStockProducts || [],
        outOfStock: outOfStockProducts || []
      }
    })
  } catch (error) {
    console.error('Error in GET /api/admin/analytics:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
