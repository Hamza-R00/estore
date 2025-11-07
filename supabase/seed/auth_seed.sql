-- =============================================
-- SEED DATA FOR CUSTOM AUTHENTICATION SYSTEM
-- This script adds default admin and sample customer users
-- =============================================

-- Clean up existing test users (optional)
DELETE FROM custom_users WHERE email IN (
  'admin@example.com',
  'customer1@example.com',
  'customer2@example.com',
  'customer3@example.com'
);

-- Insert default admin user
-- Email: admin@example.com
-- Password: admin123
-- Password hash generated with bcrypt rounds=10
INSERT INTO custom_users (email, password_hash, name, role, email_verified, is_active)
VALUES (
  'admin@example.com',
  '$2b$10$rBV2zcT5eU4NzS7LHqU4TO7P3s3JrQZvQXmSjj5wVPYR6dPqHq3Vy',
  'Admin User',
  'ADMIN',
  true,
  true
)
ON CONFLICT (email) DO UPDATE SET
  password_hash = EXCLUDED.password_hash,
  name = EXCLUDED.name,
  role = EXCLUDED.role,
  email_verified = EXCLUDED.email_verified,
  is_active = EXCLUDED.is_active;

-- Insert sample customer users for testing
-- All use password: admin123
INSERT INTO custom_users (email, password_hash, name, role, email_verified, is_active)
VALUES
  (
    'customer1@example.com',
    '$2b$10$rBV2zcT5eU4NzS7LHqU4TO7P3s3JrQZvQXmSjj5wVPYR6dPqHq3Vy',
    'John Doe',
    'CUSTOMER',
    true,
    true
  ),
  (
    'customer2@example.com',
    '$2b$10$rBV2zcT5eU4NzS7LHqU4TO7P3s3JrQZvQXmSjj5wVPYR6dPqHq3Vy',
    'Jane Smith',
    'CUSTOMER',
    true,
    true
  ),
  (
    'customer3@example.com',
    '$2b$10$rBV2zcT5eU4NzS7LHqU4TO7P3s3JrQZvQXmSjj5wVPYR6dPqHq3Vy',
    'Bob Johnson',
    'CUSTOMER',
    true,
    true
  )
ON CONFLICT (email) DO UPDATE SET
  password_hash = EXCLUDED.password_hash,
  name = EXCLUDED.name,
  role = EXCLUDED.role,
  email_verified = EXCLUDED.email_verified,
  is_active = EXCLUDED.is_active;

-- Verify inserted data
SELECT
  email,
  name,
  role,
  email_verified,
  is_active,
  created_at
FROM custom_users
ORDER BY role DESC, email;

-- Success message
DO $$
BEGIN
  RAISE NOTICE '✅ Authentication seed data created successfully!';
  RAISE NOTICE '';
  RAISE NOTICE '📧 Test Credentials:';
  RAISE NOTICE '─────────────────────────────────────────────';
  RAISE NOTICE '🔐 ADMIN:';
  RAISE NOTICE '   Email: admin@example.com';
  RAISE NOTICE '   Password: admin123';
  RAISE NOTICE '';
  RAISE NOTICE '👤 CUSTOMERS:';
  RAISE NOTICE '   Email: customer1@example.com | Password: admin123';
  RAISE NOTICE '   Email: customer2@example.com | Password: admin123';
  RAISE NOTICE '   Email: customer3@example.com | Password: admin123';
  RAISE NOTICE '─────────────────────────────────────────────';
END $$;
