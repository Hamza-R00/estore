import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// GET /api/recommendations - Get personalized product recommendations
export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'personalized' // personalized, also_bought, trending, similar
    const productId = searchParams.get('productId') || ''
    const limit = parseInt(searchParams.get('limit') || '8')

    const { data: { user } } = await supabase.auth.getUser()

    switch (type) {
      case 'also_bought': {
        // Customers who bought this also bought...
        if (!productId) {
          return NextResponse.json({ error: 'productId required for also_bought' }, { status: 400 })
        }

        // Get orders containing this product
        const { data: orderItems } = await supabase
          .from('order_items')
          .select('order_id')
          .eq('product_id', productId)

        if (!orderItems || orderItems.length === 0) {
          // Fallback to popular products
          const { data: products } = await supabase
            .from('products')
            .select('*')
            .eq('is_active', true)
            .order('purchase_count', { ascending: false })
            .limit(limit)

          return NextResponse.json({ recommendations: products || [] })
        }

        const orderIds = orderItems.map(item => item.order_id)

        // Get other products from those orders
        const { data: relatedProducts } = await supabase
          .from('order_items')
          .select(`
            product_id,
            product:products(*)
          `)
          .in('order_id', orderIds)
          .neq('product_id', productId)

        // Count occurrences and sort by frequency
        const productFrequency: Record<string, any> = {}
        relatedProducts?.forEach((item: any) => {
          if (item.product) {
            const pid = item.product.id
            if (!productFrequency[pid]) {
              productFrequency[pid] = { product: item.product, count: 0 }
            }
            productFrequency[pid].count++
          }
        })

        const recommendations = Object.values(productFrequency)
          .sort((a: any, b: any) => b.count - a.count)
          .slice(0, limit)
          .map((item: any) => item.product)

        return NextResponse.json({ recommendations })
      }

      case 'similar': {
        // Similar products based on category and tags
        if (!productId) {
          return NextResponse.json({ error: 'productId required for similar' }, { status: 400 })
        }

        const { data: product } = await supabase
          .from('products')
          .select('category_id, price')
          .eq('id', productId)
          .single()

        if (!product) {
          return NextResponse.json({ error: 'Product not found' }, { status: 404 })
        }

        // Find products in same category with similar price range
        const priceMin = product.price * 0.7
        const priceMax = product.price * 1.3

        const { data: similarProducts } = await supabase
          .from('products')
          .select('*')
          .eq('category_id', product.category_id)
          .eq('is_active', true)
          .neq('id', productId)
          .gte('price', priceMin)
          .lte('price', priceMax)
          .order('view_count', { ascending: false })
          .limit(limit)

        return NextResponse.json({ recommendations: similarProducts || [] })
      }

      case 'trending': {
        // Trending products based on recent activity
        const { data: trending } = await supabase
          .from('products')
          .select('*')
          .eq('is_active', true)
          .order('add_to_cart_count', { ascending: false })
          .order('view_count', { ascending: false })
          .limit(limit)

        return NextResponse.json({ recommendations: trending || [] })
      }

      case 'personalized':
      default: {
        // Personalized recommendations based on user history
        if (!user) {
          // Not logged in, return popular products
          const { data: popular } = await supabase
            .from('products')
            .select('*')
            .eq('is_active', true)
            .order('purchase_count', { ascending: false })
            .limit(limit)

          return NextResponse.json({ recommendations: popular || [] })
        }

        // Get user's purchase history
        const { data: userOrders } = await supabase
          .from('orders')
          .select('id')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(5)

        if (!userOrders || userOrders.length === 0) {
          // No history, return popular in user's preferred categories if any
          const { data: popular } = await supabase
            .from('products')
            .select('*')
            .eq('is_active', true)
            .order('purchase_count', { ascending: false })
            .limit(limit)

          return NextResponse.json({ recommendations: popular || [] })
        }

        const orderIds = userOrders.map(o => o.id)

        // Get categories from purchased products
        const { data: purchasedItems } = await supabase
          .from('order_items')
          .select(`
            product:products(category_id)
          `)
          .in('order_id', orderIds)

        const preferredCategories = new Set(
          purchasedItems?.map((item: any) => item.product?.category_id).filter(Boolean)
        )

        // Get products from preferred categories that user hasn't bought
        const { data: recommendations } = await supabase
          .from('products')
          .select('*')
          .in('category_id', Array.from(preferredCategories))
          .eq('is_active', true)
          .order('purchase_count', { ascending: false })
          .limit(limit)

        return NextResponse.json({ recommendations: recommendations || [] })
      }
    }
  } catch (error) {
    console.error('Error in GET /api/recommendations:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
