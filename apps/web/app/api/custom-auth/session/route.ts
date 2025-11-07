import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/utils';
import { findUserById } from '@/lib/auth/db';

export async function GET(request: NextRequest) {
  try {
    // Get current user from JWT token
    const tokenPayload = await getCurrentUser();

    if (!tokenPayload) {
      return NextResponse.json({ user: null, authenticated: false });
    }

    // Fetch full user data from database
    const user = await findUserById(tokenPayload.userId);

    if (!user || !user.isActive) {
      return NextResponse.json({ user: null, authenticated: false });
    }

    // Return user data (without sensitive information)
    return NextResponse.json({
      authenticated: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        emailVerified: user.emailVerified,
      },
    });
  } catch (error) {
    console.error('Session check error:', error);
    return NextResponse.json({ user: null, authenticated: false });
  }
}
