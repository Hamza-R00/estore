-- =============================================
-- CUSTOM AUTHENTICATION SYSTEM
-- Users table with password hashing and role-based access
-- =============================================

-- Create custom users table for JWT-based authentication
CREATE TABLE IF NOT EXISTS public.custom_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'CUSTOMER' CHECK (role IN ('ADMIN', 'CUSTOMER')),
  is_active BOOLEAN DEFAULT true,
  email_verified BOOLEAN DEFAULT false,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_custom_users_email ON custom_users(email);
CREATE INDEX IF NOT EXISTS idx_custom_users_role ON custom_users(role);
CREATE INDEX IF NOT EXISTS idx_custom_users_is_active ON custom_users(is_active);

-- Enable RLS
ALTER TABLE custom_users ENABLE ROW LEVEL SECURITY;

-- RLS Policies for custom_users
CREATE POLICY "Users can view their own data"
  ON custom_users FOR SELECT
  USING (id = current_setting('app.current_user_id', true)::uuid);

CREATE POLICY "Users can update their own data"
  ON custom_users FOR UPDATE
  USING (id = current_setting('app.current_user_id', true)::uuid);

-- Only allow admins to view all users
CREATE POLICY "Admins can view all users"
  ON custom_users FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM custom_users
      WHERE id = current_setting('app.current_user_id', true)::uuid
      AND role = 'ADMIN'
    )
  );

-- Add updated_at trigger
CREATE TRIGGER update_custom_users_updated_at BEFORE UPDATE ON custom_users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create sessions table for JWT token management
CREATE TABLE IF NOT EXISTS public.user_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES custom_users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_token_hash ON user_sessions(token_hash);
CREATE INDEX IF NOT EXISTS idx_user_sessions_expires_at ON user_sessions(expires_at);

-- Enable RLS
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for sessions
CREATE POLICY "Users can view their own sessions"
  ON user_sessions FOR SELECT
  USING (user_id = current_setting('app.current_user_id', true)::uuid);

CREATE POLICY "Users can delete their own sessions"
  ON user_sessions FOR DELETE
  USING (user_id = current_setting('app.current_user_id', true)::uuid);

-- Function to clean up expired sessions
CREATE OR REPLACE FUNCTION cleanup_expired_sessions()
RETURNS void AS $$
BEGIN
  DELETE FROM user_sessions WHERE expires_at < NOW();
END;
$$ LANGUAGE plpgsql;

-- Insert default admin user (password: admin123)
-- Password hash generated with bcrypt rounds=10
INSERT INTO custom_users (email, password_hash, name, role, email_verified)
VALUES (
  'admin@example.com',
  '$2b$10$rBV2zcT5eU4NzS7LHqU4TO7P3s3JrQZvQXmSjj5wVPYR6dPqHq3Vy',
  'Admin User',
  'ADMIN',
  true
)
ON CONFLICT (email) DO NOTHING;

-- Insert sample customer users for testing
INSERT INTO custom_users (email, password_hash, name, role, email_verified)
VALUES
  (
    'customer1@example.com',
    '$2b$10$rBV2zcT5eU4NzS7LHqU4TO7P3s3JrQZvQXmSjj5wVPYR6dPqHq3Vy',
    'John Doe',
    'CUSTOMER',
    true
  ),
  (
    'customer2@example.com',
    '$2b$10$rBV2zcT5eU4NzS7LHqU4TO7P3s3JrQZvQXmSjj5wVPYR6dPqHq3Vy',
    'Jane Smith',
    'CUSTOMER',
    true
  )
ON CONFLICT (email) DO NOTHING;

-- Success message
DO $$
BEGIN
  RAISE NOTICE '✅ Custom authentication system created successfully!';
  RAISE NOTICE 'Default credentials:';
  RAISE NOTICE '  Admin: admin@example.com / admin123';
  RAISE NOTICE '  Customer: customer1@example.com / admin123';
END $$;
