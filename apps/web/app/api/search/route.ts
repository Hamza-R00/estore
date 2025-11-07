import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// GET /api/search - Product search with filters
export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)

    // Search parameters
    const query = searchParams.get('q') || ''
    const category = searchParams.get('category') || ''
    const minPrice = parseFloat(searchParams.get('minPrice') || '0')
    const maxPrice = parseFloat(searchParams.get('maxPrice') || '999999')
    const sizes = searchParams.get('sizes')?.split(',').filter(Boolean) || []
    const colors = searchParams.get('colors')?.split(',').filter(Boolean) || []
    const rating = parseFloat(searchParams.get('rating') || '0')
    const inStock = searchParams.get('inStock') === 'true'
    const sortBy = searchParams.get('sortBy') || 'relevance' // relevance, price_asc, price_desc, newest, popular, rating
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '24')

    const offset = (page - 1) * limit

    // Build base query
    let dbQuery = supabase
      .from('products')
      .select(`
        *,
        category:categories(id, name, slug)
      `, { count: 'exact' })
      .eq('is_active', true)

    // Search query
    if (query) {
      dbQuery = dbQuery.or(`name.ilike.%${query}%,description.ilike.%${query}%,sku.ilike.%${query}%`)
    }

    // Category filter
    if (category) {
      dbQuery = dbQuery.eq('category_id', category)
    }

    // Price range filter
    dbQuery = dbQuery.gte('price', minPrice).lte('price', maxPrice)

    // In stock filter
    if (inStock) {
      dbQuery = dbQuery.gt('stock_quantity', 0)
    }

    // Size filter (if product has ANY of the requested sizes)
    if (sizes.length > 0) {
      dbQuery = dbQuery.overlaps('sizes', sizes)
    }

    // Color filter (if product has ANY of the requested colors)
    if (colors.length > 0) {
      dbQuery = dbQuery.overlaps('colors', colors)
    }

    // Sorting
    switch (sortBy) {
      case 'price_asc':
        dbQuery = dbQuery.order('price', { ascending: true })
        break
      case 'price_desc':
        dbQuery = dbQuery.order('price', { ascending: false })
        break
      case 'newest':
        dbQuery = dbQuery.order('created_at', { ascending: false })
        break
      case 'popular':
        dbQuery = dbQuery.order('purchase_count', { ascending: false })
        break
      case 'rating':
        // Note: This would need a computed average_rating column or JOIN with reviews
        dbQuery = dbQuery.order('view_count', { ascending: false })
        break
      case 'relevance':
      default:
        // For relevance, prioritize exact matches then view count
        dbQuery = dbQuery.order('view_count', { ascending: false })
        break
    }

    // Pagination
    dbQuery = dbQuery.range(offset, offset + limit - 1)

    const { data: products, error, count } = await dbQuery

    if (error) {
      console.error('Error searching products:', error)
      return NextResponse.json({ error: 'Search failed' }, { status: 500 })
    }

    // Get facets (available filters)
    const facetsQuery = supabase
      .from('products')
      .select('category_id, sizes, colors, price')
      .eq('is_active', true)

    if (query) {
      facetsQuery.or(`name.ilike.%${query}%,description.ilike.%${query}%`)
    }

    const { data: facetsData } = await facetsQuery

    // Calculate facets
    const categories = new Set<string>()
    const allSizes = new Set<string>()
    const allColors = new Set<string>()
    let priceMin = Infinity
    let priceMax = 0

    facetsData?.forEach((product: any) => {
      if (product.category_id) categories.add(product.category_id)
      product.sizes?.forEach((size: string) => allSizes.add(size))
      product.colors?.forEach((color: string) => allColors.add(color))
      if (product.price < priceMin) priceMin = product.price
      if (product.price > priceMax) priceMax = product.price
    })

    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / limit)
      },
      facets: {
        categories: Array.from(categories),
        sizes: Array.from(allSizes),
        colors: Array.from(allColors),
        priceRange: {
          min: priceMin === Infinity ? 0 : priceMin,
          max: priceMax
        }
      }
    })
  } catch (error) {
    console.error('Error in GET /api/search:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
