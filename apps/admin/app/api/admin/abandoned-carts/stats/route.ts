import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Check admin authorization (bypass in development)
    if (process.env.NODE_ENV !== 'development') {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }

      // Check if user is admin
      const { data: profile } = await supabase
        .from('user_profiles')
        .select('role')
        .eq('id', user.id)
        .single();

      if (profile?.role !== 'admin') {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
      }
    }

    // Get all abandoned carts
    const { data: abandonedCarts, error } = await supabase
      .from('abandoned_carts')
      .select('*')
      .eq('is_abandoned', true);

    if (error) throw error;

    // Calculate stats
    const totalAbandoned = abandonedCarts?.length || 0;

    // Recovered carts (those where user completed an order after abandonment)
    const recovered = abandonedCarts?.filter(cart => {
      // This is a placeholder - in reality you'd check if user completed an order
      return cart.recovery_email_stage >= 1;
    }).length || 0;

    const recoveryRate = totalAbandoned > 0 ? (recovered / totalAbandoned) * 100 : 0;

    // Calculate average cart value
    const avgCartValue = abandonedCarts?.reduce((sum, cart) => {
      const cartTotal = cart.cart_data?.reduce((itemSum: number, item: any) => {
        return itemSum + (item.price * item.quantity);
      }, 0) || 0;
      return sum + cartTotal;
    }, 0) / totalAbandoned || 0;

    // Email performance
    const emailStats = {
      stage1: abandonedCarts?.filter(c => c.recovery_email_stage >= 1).length || 0,
      stage2: abandonedCarts?.filter(c => c.recovery_email_stage >= 2).length || 0,
      stage3: abandonedCarts?.filter(c => c.recovery_email_stage >= 3).length || 0,
    };

    // Potential revenue (total value of all abandoned carts)
    const potentialRevenue = abandonedCarts?.reduce((sum, cart) => {
      const cartTotal = cart.cart_data?.reduce((itemSum: number, item: any) => {
        return itemSum + (item.price * item.quantity);
      }, 0) || 0;
      return sum + cartTotal;
    }, 0) || 0;

    return NextResponse.json({
      totalAbandoned,
      recovered,
      recoveryRate: recoveryRate.toFixed(1),
      avgCartValue: avgCartValue.toFixed(2),
      potentialRevenue: potentialRevenue.toFixed(2),
      emailStats,
      recentCarts: abandonedCarts?.slice(0, 10) || [],
    });
  } catch (error) {
    console.error('Abandoned cart stats error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
