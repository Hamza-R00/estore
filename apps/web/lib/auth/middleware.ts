import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from './utils';

/**
 * Middleware to protect routes that require authentication
 */
export async function requireAuth(
  request: NextRequest,
  handler: (request: NextRequest) => Promise<NextResponse>
): Promise<NextResponse> {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return handler(request);
}

/**
 * Middleware to protect routes that require admin role
 */
export async function requireAdmin(
  request: NextRequest,
  handler: (request: NextRequest) => Promise<NextResponse>
): Promise<NextResponse> {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (user.role !== 'ADMIN') {
    return NextResponse.json(
      { error: 'Forbidden - Admin access required' },
      { status: 403 }
    );
  }

  return handler(request);
}

/**
 * Get authenticated user or throw error
 */
export async function getAuthenticatedUser() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user;
}

/**
 * Get admin user or throw error
 */
export async function getAdminUser() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('Unauthorized');
  }
  if (user.role !== 'ADMIN') {
    throw new Error('Forbidden - Admin access required');
  }
  return user;
}
