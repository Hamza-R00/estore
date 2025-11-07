import { createClient } from '@/lib/supabase/server';
import { AuthUser } from './utils';

/**
 * Find user by email
 */
export async function findUserByEmail(email: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('custom_users')
    .select('*')
    .eq('email', email.toLowerCase())
    .single();

  if (error) {
    return null;
  }

  return data;
}

/**
 * Find user by ID
 */
export async function findUserById(id: string): Promise<AuthUser | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('custom_users')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    return null;
  }

  return {
    id: data.id,
    email: data.email,
    name: data.name,
    role: data.role,
    isActive: data.is_active,
    emailVerified: data.email_verified,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
}

/**
 * Create a new user
 */
export async function createUser(
  email: string,
  passwordHash: string,
  name: string,
  role: 'ADMIN' | 'CUSTOMER' = 'CUSTOMER'
) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('custom_users')
    .insert({
      email: email.toLowerCase(),
      password_hash: passwordHash,
      name,
      role,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

/**
 * Update user's last login timestamp
 */
export async function updateLastLogin(userId: string) {
  const supabase = await createClient();
  await supabase
    .from('custom_users')
    .update({ last_login_at: new Date().toISOString() })
    .eq('id', userId);
}

/**
 * Create a session record
 */
export async function createSession(userId: string, tokenHash: string) {
  const supabase = await createClient();
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

  await supabase.from('user_sessions').insert({
    user_id: userId,
    token_hash: tokenHash,
    expires_at: expiresAt.toISOString(),
  });
}

/**
 * Delete all sessions for a user
 */
export async function deleteUserSessions(userId: string) {
  const supabase = await createClient();
  await supabase.from('user_sessions').delete().eq('user_id', userId);
}

/**
 * Check if email exists
 */
export async function emailExists(email: string): Promise<boolean> {
  const user = await findUserByEmail(email);
  return user !== null;
}
