import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST() {
  try {
    const supabase = createClient();

    // Find carts inactive for 30+ minutes
    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000).toISOString();

    const { data: carts, error } = await supabase
      .from('abandoned_carts')
      .select('*, user:user_profiles(*)')
      .lt('last_activity', thirtyMinutesAgo)
      .eq('is_abandoned', false)
      .not('cart_data', 'is', null);

    if (error) throw error;

    for (const cart of carts || []) {
      // Check if user has completed an order recently
      const { data: recentOrders } = await supabase
        .from('orders')
        .select('id')
        .eq('user_id', cart.user_id)
        .gte('created_at', cart.last_activity)
        .limit(1);

      if (!recentOrders || recentOrders.length === 0) {
        // Mark as abandoned and schedule recovery email
        await supabase
          .from('abandoned_carts')
          .update({
            is_abandoned: true,
            abandoned_at: new Date().toISOString(),
            recovery_email_stage: 0,
          })
          .eq('user_id', cart.user_id);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Abandoned cart detection error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
