import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// GET /api/loyalty - Get user's loyalty status
export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: profile, error } = await supabase
      .from('user_profiles')
      .select('loyalty_tier, loyalty_points, lifetime_spend')
      .eq('id', user.id)
      .single()

    if (error) {
      console.error('Error fetching loyalty status:', error)
      return NextResponse.json({ error: 'Failed to fetch loyalty status' }, { status: 500 })
    }

    // Calculate tier benefits and progress
    const tiers = {
      bronze: {
        minSpend: 0,
        pointsMultiplier: 1,
        benefits: ['Earn 1 point per dollar', 'Birthday discount']
      },
      silver: {
        minSpend: 500,
        pointsMultiplier: 1.5,
        benefits: ['Earn 1.5 points per dollar', 'Free shipping', 'Early sale access', 'Birthday discount']
      },
      gold: {
        minSpend: 1500,
        pointsMultiplier: 2,
        benefits: ['Earn 2 points per dollar', 'Free shipping', 'Priority support', 'Early sale access', 'Exclusive deals', 'Birthday discount']
      }
    }

    const currentTier = profile.loyalty_tier
    const nextTier = currentTier === 'bronze' ? 'silver' : currentTier === 'silver' ? 'gold' : null
    const progressToNext = nextTier ? {
      tier: nextTier,
      required: tiers[nextTier].minSpend,
      current: profile.lifetime_spend,
      percentage: (profile.lifetime_spend / tiers[nextTier].minSpend) * 100
    } : null

    return NextResponse.json({
      loyalty: {
        ...profile,
        currentTierBenefits: tiers[profile.loyalty_tier as keyof typeof tiers],
        progressToNext
      }
    })
  } catch (error) {
    console.error('Error in GET /api/loyalty:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/loyalty/redeem - Redeem loyalty points
export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { points } = await request.json()

    if (!points || points <= 0) {
      return NextResponse.json({ error: 'Invalid points amount' }, { status: 400 })
    }

    // Get current points
    const { data: profile, error: profileError } = await supabase
      .from('user_profiles')
      .select('loyalty_points')
      .eq('id', user.id)
      .single()

    if (profileError || !profile) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 })
    }

    if (profile.loyalty_points < points) {
      return NextResponse.json({ error: 'Insufficient points' }, { status: 400 })
    }

    // Deduct points
    const { data: updated, error: updateError } = await supabase
      .from('user_profiles')
      .update({
        loyalty_points: profile.loyalty_points - points
      })
      .eq('id', user.id)
      .select()
      .single()

    if (updateError) {
      console.error('Error redeeming points:', updateError)
      return NextResponse.json({ error: 'Failed to redeem points' }, { status: 500 })
    }

    // Calculate discount value (100 points = $1)
    const discountValue = points / 100

    return NextResponse.json({
      success: true,
      pointsRedeemed: points,
      discountValue,
      remainingPoints: updated.loyalty_points
    })
  } catch (error) {
    console.error('Error in POST /api/loyalty/redeem:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
