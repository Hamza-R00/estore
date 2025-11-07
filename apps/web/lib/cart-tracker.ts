import { createClient } from '@/lib/supabase/server';

export async function trackCartActivity(userId: string, cartItems: any[]) {
  try {
    const supabase = createClient();

    const { data, error } = await supabase
      .from('abandoned_carts')
      .upsert({
        user_id: userId,
        cart_data: cartItems,
        last_activity: new Date().toISOString(),
        is_abandoned: false,
      }, {
        onConflict: 'user_id',
      });

    if (error) console.error('Cart tracking error:', error);
  } catch (error) {
    console.error('Cart tracking error:', error);
  }
}
