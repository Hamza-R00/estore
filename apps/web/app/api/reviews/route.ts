import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// GET /api/reviews?productId={id}&limit={num}&offset={num}&sort={helpful|recent|rating}
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const productId = searchParams.get('productId')
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')
    const sort = searchParams.get('sort') || 'helpful' // helpful, recent, rating
    const minRating = searchParams.get('minRating') ? parseInt(searchParams.get('minRating')!) : null

    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Build query
    let query = supabase
      .from('reviews')
      .select(`
        *,
        user_profiles!inner(full_name, avatar_url)
      `)
      .eq('product_id', productId)
      .eq('is_approved', true) // Only show approved reviews

    // Apply rating filter if provided
    if (minRating) {
      query = query.gte('rating', minRating)
    }

    // Apply sorting
    if (sort === 'helpful') {
      query = query.order('helpful_count', { ascending: false })
    } else if (sort === 'recent') {
      query = query.order('created_at', { ascending: false })
    } else if (sort === 'rating') {
      query = query.order('rating', { ascending: false })
    }

    // Apply pagination
    query = query.range(offset, offset + limit - 1)

    const { data: reviews, error } = await query

    if (error) {
      console.error('Error fetching reviews:', error)
      return NextResponse.json(
        { error: 'Failed to fetch reviews' },
        { status: 500 }
      )
    }

    // Get review statistics
    const { data: stats } = await supabase
      .from('reviews')
      .select('rating')
      .eq('product_id', productId)
      .eq('is_approved', true)

    const totalReviews = stats?.length || 0
    const averageRating = totalReviews > 0
      ? stats!.reduce((sum, r) => sum + r.rating, 0) / totalReviews
      : 0

    const ratingDistribution = {
      5: stats?.filter(r => r.rating === 5).length || 0,
      4: stats?.filter(r => r.rating === 4).length || 0,
      3: stats?.filter(r => r.rating === 3).length || 0,
      2: stats?.filter(r => r.rating === 2).length || 0,
      1: stats?.filter(r => r.rating === 1).length || 0,
    }

    return NextResponse.json({
      reviews,
      pagination: {
        total: totalReviews,
        limit,
        offset,
        hasMore: totalReviews > offset + limit,
      },
      statistics: {
        averageRating: Math.round(averageRating * 10) / 10,
        totalReviews,
        ratingDistribution,
      },
    })
  } catch (error) {
    console.error('Error in GET /api/reviews:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/reviews - Submit a new review
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Check authentication
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { productId, rating, title, comment } = body

    // Validate input
    if (!productId || !rating || !title || !comment) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      )
    }

    // Check if user has already reviewed this product
    const { data: existingReview } = await supabase
      .from('reviews')
      .select('id')
      .eq('product_id', productId)
      .eq('user_id', user.id)
      .single()

    if (existingReview) {
      return NextResponse.json(
        { error: 'You have already reviewed this product' },
        { status: 400 }
      )
    }

    // Check if user has purchased this product (verified purchase)
    const { data: orderItems } = await supabase
      .from('order_items')
      .select('id, orders!inner(user_id, status)')
      .eq('product_id', productId)
      .eq('orders.user_id', user.id)
      .eq('orders.status', 'delivered')

    const isVerifiedPurchase = orderItems && orderItems.length > 0

    // Create review (pending approval)
    const { data: review, error: insertError } = await supabase
      .from('reviews')
      .insert({
        product_id: productId,
        user_id: user.id,
        rating,
        title,
        comment,
        is_verified_purchase: isVerifiedPurchase,
        is_approved: false, // Needs admin approval
      })
      .select()
      .single()

    if (insertError) {
      console.error('Error creating review:', insertError)
      return NextResponse.json(
        { error: 'Failed to create review' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      message: 'Review submitted successfully. It will appear after admin approval.',
      review,
    })
  } catch (error) {
    console.error('Error in POST /api/reviews:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
