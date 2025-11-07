import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createClient();
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();

    const { data, error } = await supabase
      .from('trending_activity')
      .select('session_id')
      .eq('product_id', params.id)
      .eq('activity_type', 'view')
      .gte('created_at', fiveMinutesAgo);

    if (error) throw error;

    // Count unique sessions
    const uniqueViewers = new Set((data || []).map(d => d.session_id)).size;

    return NextResponse.json({ viewers: uniqueViewers });
  } catch (error) {
    console.error('Viewers count error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
