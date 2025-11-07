import { NextRequest, NextResponse } from 'next/server';
import { removeAuthCookie, getCurrentUser } from '@/lib/auth/utils';
import { deleteUserSessions } from '@/lib/auth/db';

export async function POST(request: NextRequest) {
  try {
    // Get current user
    const user = await getCurrentUser();

    // Remove cookie
    await removeAuthCookie();

    // Delete user sessions from database if user exists
    if (user) {
      await deleteUserSessions(user.userId);
    }

    return NextResponse.json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { error: 'An error occurred during logout' },
      { status: 500 }
    );
  }
}
