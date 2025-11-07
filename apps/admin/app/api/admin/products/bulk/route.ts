import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// POST /api/admin/products/bulk - Bulk operations (update status, delete, etc.)
export async function POST(request: Request) {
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
    const { action, productIds, updates } = body

    if (!action || !productIds || !Array.isArray(productIds) || productIds.length === 0) {
      return NextResponse.json(
        { error: 'Invalid request. Action and productIds are required' },
        { status: 400 }
      )
    }

    let result

    switch (action) {
      case 'activate':
        // Activate multiple products
        result = await supabase
          .from('products')
          .update({ is_active: true, updated_at: new Date().toISOString() })
          .in('id', productIds)
          .select('id')

        if (result.error) {
          throw result.error
        }

        return NextResponse.json({
          message: `${result.data?.length || 0} products activated successfully`,
          affectedIds: result.data?.map(p => p.id) || []
        })

      case 'deactivate':
        // Deactivate multiple products
        result = await supabase
          .from('products')
          .update({ is_active: false, updated_at: new Date().toISOString() })
          .in('id', productIds)
          .select('id')

        if (result.error) {
          throw result.error
        }

        return NextResponse.json({
          message: `${result.data?.length || 0} products deactivated successfully`,
          affectedIds: result.data?.map(p => p.id) || []
        })

      case 'delete':
        // Delete multiple products
        result = await supabase
          .from('products')
          .delete()
          .in('id', productIds)

        if (result.error) {
          throw result.error
        }

        return NextResponse.json({
          message: `${productIds.length} products deleted successfully`,
          affectedIds: productIds
        })

      case 'update':
        // Bulk update with custom fields
        if (!updates || typeof updates !== 'object') {
          return NextResponse.json(
            { error: 'Updates object is required for update action' },
            { status: 400 }
          )
        }

        result = await supabase
          .from('products')
          .update({ ...updates, updated_at: new Date().toISOString() })
          .in('id', productIds)
          .select('id')

        if (result.error) {
          throw result.error
        }

        return NextResponse.json({
          message: `${result.data?.length || 0} products updated successfully`,
          affectedIds: result.data?.map(p => p.id) || []
        })

      case 'feature':
        // Mark products as featured
        result = await supabase
          .from('products')
          .update({ is_featured: true, updated_at: new Date().toISOString() })
          .in('id', productIds)
          .select('id')

        if (result.error) {
          throw result.error
        }

        return NextResponse.json({
          message: `${result.data?.length || 0} products marked as featured`,
          affectedIds: result.data?.map(p => p.id) || []
        })

      case 'unfeature':
        // Remove featured status
        result = await supabase
          .from('products')
          .update({ is_featured: false, updated_at: new Date().toISOString() })
          .in('id', productIds)
          .select('id')

        if (result.error) {
          throw result.error
        }

        return NextResponse.json({
          message: `${result.data?.length || 0} products unfeatured`,
          affectedIds: result.data?.map(p => p.id) || []
        })

      default:
        return NextResponse.json(
          { error: 'Invalid action. Supported actions: activate, deactivate, delete, update, feature, unfeature' },
          { status: 400 }
        )
    }
  } catch (error) {
    console.error('Error in POST /api/admin/products/bulk:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
