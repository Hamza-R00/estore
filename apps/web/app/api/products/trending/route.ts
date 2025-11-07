import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  try {
    const supabase = createClient();
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '20');
    const category = searchParams.get('category');

    // Calculate trending score based on recent activity
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

    const { data: products, error } = await supabase.rpc('get_trending_products', {
      p_limit: limit,
      p_category_id: category || null,
    });

    if (error) {
      // Fallback to simple query
      let fallbackQuery = supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('purchase_count', { ascending: false })
        .limit(limit);

      if (category) {
        fallbackQuery = fallbackQuery.eq('category_id', category);
      }

      const { data: fallbackProducts, error: fallbackError } = await fallbackQuery;

      if (fallbackError) throw fallbackError;

      return NextResponse.json({ products: fallbackProducts });
    }

    return NextResponse.json({ products });
  } catch (error) {
    console.error('Trending products error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
