import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient();
    const body = await request.json();
    const { product_id, activity_type } = body;

    // Get user if authenticated
    const { data: { user } } = await supabase.auth.getUser();

    // Track activity
    await supabase.from('trending_activity').insert({
      product_id,
      activity_type,
      user_id: user?.id || null,
      session_id: request.headers.get('x-session-id') || 'anonymous',
    });

    // Update product counters
    const updates: any = {};
    if (activity_type === 'view') updates.view_count = 1;
    else if (activity_type === 'add_to_cart') updates.add_to_cart_count = 1;
    else if (activity_type === 'purchase') updates.purchase_count = 1;

    if (Object.keys(updates).length > 0) {
      await supabase.rpc('increment_product_counter', {
        p_product_id: product_id,
        p_counter: Object.keys(updates)[0],
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Activity tracking error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
