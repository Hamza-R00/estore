import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// GET /api/admin/analytics - Get analytics data
export async function GET(request: Request) {
  try {
    const supabase = await createClient()

    // TODO: Re-enable admin authorization after setting up auth
    // Check admin authorization
    // const { data: { user } } = await supabase.auth.getUser()
    // if (!user) {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    // }

    // const { data: profile } = await supabase
    //   .from('user_profiles')
    //   .select('role')
    //   .eq('id', user.id)
    //   .single()

    // if (profile?.role !== 'admin') {
    //   return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    // }

    const { searchParams } = new URL(request.url)
    const period = searchParams.get('period') || '30'

    // Calculate date range
    const now = new Date()
    let startDate = new Date()

    switch (period) {
      case '7':
        startDate.setDate(now.getDate() - 7)
        break
      case '30':
        startDate.setDate(now.getDate() - 30)
        break
      case '90':
        startDate.setDate(now.getDate() - 90)
        break
      case '365':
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

    // Get top products from order items
    const { data: orderItems } = await supabase
      .from('order_items')
      .select(`
        product_id,
        price,
        quantity,
        products (id, name)
      `)

    const productStats: Record<string, any> = {}
    orderItems?.forEach(item => {
      const pid = item.product_id
      if (!productStats[pid]) {
        productStats[pid] = {
          id: pid,
          name: item.products?.name || 'Unknown Product',
          count: 0,
          revenue: 0
        }
      }
      productStats[pid].count += item.quantity
      productStats[pid].revenue += item.price * item.quantity
    })

    const topProducts = Object.values(productStats)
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

    // Get daily revenue for chart
    const dailyRevenue: Record<string, number> = {}
    orders?.forEach(order => {
      const date = new Date(order.created_at).toISOString().split('T')[0]
      if (!dailyRevenue[date]) dailyRevenue[date] = 0
      dailyRevenue[date] += order.total_amount
    })

    const dailyRevenueArray = Object.entries(dailyRevenue)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, revenue]) => ({ date, revenue }))

    // Get inventory alerts (low stock products)
    const { data: lowStockProducts } = await supabase
      .from('products')
      .select('id, name, stock_quantity')
      .lte('stock_quantity', 10)
      .gt('stock_quantity', 0)
      .order('stock_quantity', { ascending: true })

    return NextResponse.json({
      totalRevenue,
      totalOrders: totalOrders || 0,
      averageOrderValue,
      totalCustomers: totalCustomers || 0,
      newCustomers: newCustomers || 0,
      ordersByStatus,
      topProducts,
      lowStockProducts: lowStockProducts || [],
      dailyRevenue: dailyRevenueArray
    })
  } catch (error) {
    console.error('Error in GET /api/admin/analytics:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
