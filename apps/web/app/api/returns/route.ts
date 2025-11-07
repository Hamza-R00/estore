import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { order_id, reason, comments, items } = body;

    // Validate order exists and belongs to user
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .eq('id', order_id)
      .eq('user_id', user.id)
      .single();

    if (orderError || !order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    // Check if order is delivered
    if (order.status !== 'delivered') {
      return NextResponse.json(
        { error: 'Can only return delivered orders' },
        { status: 400 }
      );
    }

    // Check return window (30 days from delivery)
    const deliveredAt = new Date(order.delivered_at);
    const now = new Date();
    const daysSinceDelivery = Math.floor((now.getTime() - deliveredAt.getTime()) / (1000 * 60 * 60 * 24));

    if (daysSinceDelivery > 30) {
      return NextResponse.json(
        { error: 'Return window has expired (30 days)' },
        { status: 400 }
      );
    }

    // Generate return tracking number
    const returnNumber = `RET-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Update order with return info
    const { error: updateError } = await supabase
      .from('orders')
      .update({
        status: 'return_requested',
        return_tracking_number: returnNumber,
        return_reason: reason,
        return_comments: comments,
        return_requested_at: new Date().toISOString(),
      })
      .eq('id', order_id);

    if (updateError) throw updateError;

    // TODO: Send return confirmation email

    return NextResponse.json({
      success: true,
      returnNumber,
      message: 'Return request submitted successfully',
    });
  } catch (error) {
    console.error('Return creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    let query = supabase
      .from('orders')
      .select('*')
      .eq('user_id', user.id)
      .in('status', ['return_requested', 'return_approved', 'return_in_transit', 'return_completed', 'return_rejected'])
      .order('return_requested_at', { ascending: false });

    if (status) {
      query = query.eq('status', status);
    }

    const { data: returns, error } = await query;

    if (error) throw error;

    return NextResponse.json({ returns });
  } catch (error) {
    console.error('Returns fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
