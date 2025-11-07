import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { sendEmail } from '@/lib/email';

function generateDiscountCode(percentage: number): string {
  return `COMEBACK${percentage}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
}

export async function POST() {
  try {
    const supabase = createClient();
    const now = new Date();

    // Stage 1: 1 hour after abandonment
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000).toISOString();
    const { data: stage1Carts } = await supabase
      .from('abandoned_carts')
      .select('*, user:user_profiles(*)')
      .eq('is_abandoned', true)
      .eq('recovery_email_stage', 0)
      .lt('abandoned_at', oneHourAgo);

    for (const cart of stage1Carts || []) {
      await sendEmail({
        to: cart.user.email,
        type: 'abandoned_cart',
        data: {
          name: cart.user.full_name,
          cartItems: cart.cart_data,
          restoreUrl: `${process.env.NEXT_PUBLIC_APP_URL}/cart/restore/${cart.id}`,
        },
      });

      await supabase
        .from('abandoned_carts')
        .update({
          recovery_email_stage: 1,
          last_email_sent_at: now.toISOString(),
        })
        .eq('id', cart.id);
    }

    // Stage 2: 24 hours with 10% discount
    const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
    const { data: stage2Carts } = await supabase
      .from('abandoned_carts')
      .select('*, user:user_profiles(*)')
      .eq('is_abandoned', true)
      .eq('recovery_email_stage', 1)
      .lt('abandoned_at', twentyFourHoursAgo);

    for (const cart of stage2Carts || []) {
      const discountCode = generateDiscountCode(10);

      // Create discount in database
      await supabase.from('discounts').insert({
        code: discountCode,
        type: 'percentage',
        value: 10,
        active: true,
        start_date: now.toISOString(),
        end_date: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        usage_limit: 1,
        min_order_value: 0,
      });

      await sendEmail({
        to: cart.user.email,
        type: 'abandoned_cart_reminder',
        data: {
          name: cart.user.full_name,
          discountCode,
          discountPercentage: 10,
          cartItems: cart.cart_data,
          restoreUrl: `${process.env.NEXT_PUBLIC_APP_URL}/cart/restore/${cart.id}?code=${discountCode}`,
        },
      });

      await supabase
        .from('abandoned_carts')
        .update({
          recovery_email_stage: 2,
          discount_code: discountCode,
          last_email_sent_at: now.toISOString(),
        })
        .eq('id', cart.id);
    }

    // Stage 3: 7 days with 15% discount
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
    const { data: stage3Carts } = await supabase
      .from('abandoned_carts')
      .select('*, user:user_profiles(*)')
      .eq('is_abandoned', true)
      .eq('recovery_email_stage', 2)
      .lt('abandoned_at', sevenDaysAgo);

    for (const cart of stage3Carts || []) {
      const discountCode = generateDiscountCode(15);

      await supabase.from('discounts').insert({
        code: discountCode,
        type: 'percentage',
        value: 15,
        active: true,
        start_date: now.toISOString(),
        end_date: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        usage_limit: 1,
        min_order_value: 0,
      });

      await sendEmail({
        to: cart.user.email,
        type: 'abandoned_cart_last_chance',
        data: {
          name: cart.user.full_name,
          discountCode,
          discountPercentage: 15,
          cartItems: cart.cart_data,
          restoreUrl: `${process.env.NEXT_PUBLIC_APP_URL}/cart/restore/${cart.id}?code=${discountCode}`,
        },
      });

      await supabase
        .from('abandoned_carts')
        .update({
          recovery_email_stage: 3,
          discount_code: discountCode,
          last_email_sent_at: now.toISOString(),
        })
        .eq('id', cart.id);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Recovery email error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
