import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// GET /api/admin/products/[id] - Get single product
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

    const { data: product, error } = await supabase
      .from('products')
      .select(`
        *,
        category:categories(id, name, slug)
      `)
      .eq('id', params.id)
      .single()

    if (error || !product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    return NextResponse.json({ product })
  } catch (error) {
    console.error('Error in GET /api/admin/products/[id]:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// PATCH /api/admin/products/[id] - Update product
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
    const {
      name,
      description,
      price,
      sale_price,
      category_id,
      sku,
      stock_quantity,
      images,
      sizes,
      colors,
      is_active,
      is_featured,
      metadata
    } = body

    // Validation
    if (price !== undefined && price < 0) {
      return NextResponse.json(
        { error: 'Price must be non-negative' },
        { status: 400 }
      )
    }

    if (sale_price !== undefined && sale_price !== null && price !== undefined && sale_price >= price) {
      return NextResponse.json(
        { error: 'Sale price must be less than regular price' },
        { status: 400 }
      )
    }

    // Check if SKU already exists (if changing SKU)
    if (sku) {
      const { data: existingProduct } = await supabase
        .from('products')
        .select('id')
        .eq('sku', sku)
        .neq('id', params.id)
        .single()

      if (existingProduct) {
        return NextResponse.json(
          { error: 'A product with this SKU already exists' },
          { status: 409 }
        )
      }
    }

    // Build update object
    const updates: any = { updated_at: new Date().toISOString() }

    if (name !== undefined) updates.name = name
    if (description !== undefined) updates.description = description
    if (price !== undefined) updates.price = price
    if (sale_price !== undefined) updates.sale_price = sale_price
    if (category_id !== undefined) updates.category_id = category_id
    if (sku !== undefined) updates.sku = sku
    if (stock_quantity !== undefined) updates.stock_quantity = stock_quantity
    if (images !== undefined) updates.images = images
    if (sizes !== undefined) updates.sizes = sizes
    if (colors !== undefined) updates.colors = colors
    if (is_active !== undefined) updates.is_active = is_active
    if (is_featured !== undefined) updates.is_featured = is_featured
    if (metadata !== undefined) updates.metadata = metadata

    // Update product
    const { data: product, error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', params.id)
      .select()
      .single()

    if (error) {
      console.error('Error updating product:', error)
      return NextResponse.json({ error: 'Failed to update product' }, { status: 500 })
    }

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    return NextResponse.json({ product })
  } catch (error) {
    console.error('Error in PATCH /api/admin/products/[id]:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// DELETE /api/admin/products/[id] - Delete product
export async function DELETE(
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

    // Check if product exists
    const { data: product } = await supabase
      .from('products')
      .select('id, name')
      .eq('id', params.id)
      .single()

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    // Delete product
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', params.id)

    if (error) {
      console.error('Error deleting product:', error)
      return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 })
    }

    return NextResponse.json({
      message: 'Product deleted successfully',
      product: { id: params.id, name: product.name }
    })
  } catch (error) {
    console.error('Error in DELETE /api/admin/products/[id]:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
