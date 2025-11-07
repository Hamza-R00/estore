import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// GET /api/search/autocomplete - Get search suggestions
export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q') || ''
    const limit = parseInt(searchParams.get('limit') || '10')

    if (!query || query.length < 2) {
      return NextResponse.json({ suggestions: [] })
    }

    // Search products for suggestions
    const { data: products, error } = await supabase
      .from('products')
      .select('id, name, images, price')
      .eq('is_active', true)
      .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
      .order('view_count', { ascending: false })
      .limit(limit)

    if (error) {
      console.error('Error fetching autocomplete suggestions:', error)
      return NextResponse.json({ error: 'Failed to fetch suggestions' }, { status: 500 })
    }

    const suggestions = products.map(product => ({
      id: product.id,
      name: product.name,
      image: product.images?.[0] || null,
      price: product.price,
      type: 'product'
    }))

    return NextResponse.json({ suggestions })
  } catch (error) {
    console.error('Error in GET /api/search/autocomplete:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
