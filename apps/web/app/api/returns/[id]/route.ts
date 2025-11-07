import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: order, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items(
          *,
          product:products(*)
        )
      `)
      .eq('id', params.id)
      .eq('user_id', user.id)
      .single();

    if (error || !order) {
      return NextResponse.json({ error: 'Return not found' }, { status: 404 });
    }

    return NextResponse.json({ return: order });
  } catch (error) {
    console.error('Return fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createClient();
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

    const body = await request.json();
    const { status, tracking_number, refund_amount, admin_notes } = body;

    const updateData: any = {};
    if (status) updateData.status = status;
    if (tracking_number) updateData.return_shipping_tracking = tracking_number;
    if (refund_amount) updateData.refund_amount = refund_amount;
    if (admin_notes) updateData.return_admin_notes = admin_notes;

    // Add timestamps based on status
    if (status === 'return_approved') {
      updateData.return_approved_at = new Date().toISOString();
    } else if (status === 'return_in_transit') {
      updateData.return_shipped_at = new Date().toISOString();
    } else if (status === 'return_completed') {
      updateData.return_completed_at = new Date().toISOString();
      updateData.refund_processed_at = new Date().toISOString();
    }

    const { error } = await supabase
      .from('orders')
      .update(updateData)
      .eq('id', params.id);

    if (error) throw error;

    // TODO: Send status update email to customer

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Return update error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
