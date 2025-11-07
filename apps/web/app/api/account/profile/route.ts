import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// GET /api/account/profile - Get user profile
export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: profile, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (error) {
      console.error('Error fetching profile:', error)
      return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 })
    }

    return NextResponse.json({ profile: { ...profile, email: user.email } })
  } catch (error) {
    console.error('Error in GET /api/account/profile:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// PATCH /api/account/profile - Update user profile
export async function PATCH(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const {
      full_name,
      phone,
      height,
      weight,
      fit_preference,
      email_notifications,
      sms_notifications,
      push_notifications
    } = body

    const updates: any = {}
    if (full_name !== undefined) updates.full_name = full_name
    if (phone !== undefined) updates.phone = phone
    if (height !== undefined) updates.height = height
    if (weight !== undefined) updates.weight = weight
    if (fit_preference !== undefined) updates.fit_preference = fit_preference
    if (email_notifications !== undefined) updates.email_notifications = email_notifications
    if (sms_notifications !== undefined) updates.sms_notifications = sms_notifications
    if (push_notifications !== undefined) updates.push_notifications = push_notifications

    const { data: profile, error } = await supabase
      .from('user_profiles')
      .update(updates)
      .eq('id', user.id)
      .select()
      .single()

    if (error) {
      console.error('Error updating profile:', error)
      return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
    }

    return NextResponse.json({ profile })
  } catch (error) {
    console.error('Error in PATCH /api/account/profile:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
