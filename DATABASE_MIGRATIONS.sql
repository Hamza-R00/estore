-- =============================================
-- DATABASE MIGRATIONS FOR REMAINING FEATURES
-- Run this in your Supabase SQL Editor
-- =============================================

-- =============================================
-- PART 1: Returns & Refunds Columns
-- =============================================

-- Add return-related columns to orders table
ALTER TABLE orders ADD COLUMN IF NOT EXISTS return_tracking_number TEXT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS return_reason TEXT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS return_comments TEXT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS return_requested_at TIMESTAMPTZ;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS return_approved_at TIMESTAMPTZ;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS return_shipped_at TIMESTAMPTZ;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS return_completed_at TIMESTAMPTZ;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS return_shipping_tracking TEXT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS refund_amount NUMERIC;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS refund_processed_at TIMESTAMPTZ;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS return_admin_notes TEXT;

-- Update order status check constraint to include return statuses
ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_status_check;
ALTER TABLE orders ADD CONSTRAINT orders_status_check CHECK (
  status IN (
    'pending', 'processing', 'shipped', 'delivered', 'cancelled',
    'return_requested', 'return_approved', 'return_in_transit',
    'return_completed', 'return_rejected'
  )
);

-- =============================================
-- PART 2: Push Subscriptions Table
-- =============================================

-- Create push_subscriptions table
CREATE TABLE IF NOT EXISTS push_subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subscription JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_push_subscriptions_user_id ON push_subscriptions(user_id);

-- Enable RLS
ALTER TABLE push_subscriptions ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their own subscriptions"
  ON push_subscriptions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own subscriptions"
  ON push_subscriptions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own subscriptions"
  ON push_subscriptions FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own subscriptions"
  ON push_subscriptions FOR DELETE
  USING (auth.uid() = user_id);

-- =============================================
-- PART 3: Database Functions
-- =============================================

-- Function to increment product counters
CREATE OR REPLACE FUNCTION increment_product_counter(
  p_product_id UUID,
  p_counter TEXT
)
RETURNS VOID AS $$
BEGIN
  IF p_counter = 'view_count' THEN
    UPDATE products SET view_count = COALESCE(view_count, 0) + 1 WHERE id = p_product_id;
  ELSIF p_counter = 'add_to_cart_count' THEN
    UPDATE products SET add_to_cart_count = COALESCE(add_to_cart_count, 0) + 1 WHERE id = p_product_id;
  ELSIF p_counter = 'purchase_count' THEN
    UPDATE products SET purchase_count = COALESCE(purchase_count, 0) + 1 WHERE id = p_product_id;
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Function to get trending products
CREATE OR REPLACE FUNCTION get_trending_products(
  p_limit INTEGER DEFAULT 20,
  p_category_id UUID DEFAULT NULL
)
RETURNS TABLE (
  id UUID,
  name TEXT,
  description TEXT,
  price NUMERIC,
  sale_price NUMERIC,
  images TEXT[],
  category_id UUID,
  is_active BOOLEAN,
  stock_quantity INTEGER,
  trending_score NUMERIC
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    p.id,
    p.name,
    p.description,
    p.price,
    p.sale_price,
    p.images,
    p.category_id,
    p.is_active,
    p.stock_quantity,
    (
      COALESCE(p.view_count, 0) * 1 +
      COALESCE(p.add_to_cart_count, 0) * 3 +
      COALESCE(p.purchase_count, 0) * 5
    )::NUMERIC as trending_score
  FROM products p
  WHERE p.is_active = true
    AND (p_category_id IS NULL OR p.category_id = p_category_id)
  ORDER BY trending_score DESC
  LIMIT p_limit;
END;
$$ LANGUAGE plpgsql;

-- =============================================
-- PART 4: Indexes for Performance
-- =============================================

-- Indexes for abandoned_carts
CREATE INDEX IF NOT EXISTS idx_abandoned_carts_user_id ON abandoned_carts(user_id);
CREATE INDEX IF NOT EXISTS idx_abandoned_carts_last_activity ON abandoned_carts(last_activity);
CREATE INDEX IF NOT EXISTS idx_abandoned_carts_is_abandoned ON abandoned_carts(is_abandoned);
CREATE INDEX IF NOT EXISTS idx_abandoned_carts_recovery_stage ON abandoned_carts(recovery_email_stage);

-- Indexes for trending_activity
CREATE INDEX IF NOT EXISTS idx_trending_activity_product_id ON trending_activity(product_id);
CREATE INDEX IF NOT EXISTS idx_trending_activity_type ON trending_activity(activity_type);
CREATE INDEX IF NOT EXISTS idx_trending_activity_created_at ON trending_activity(created_at);
CREATE INDEX IF NOT EXISTS idx_trending_activity_session_id ON trending_activity(session_id);

-- Indexes for notifications
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_is_read ON notifications(is_read);

-- Indexes for orders (returns)
CREATE INDEX IF NOT EXISTS idx_orders_return_tracking ON orders(return_tracking_number);
CREATE INDEX IF NOT EXISTS idx_orders_return_requested_at ON orders(return_requested_at);

-- =============================================
-- VERIFICATION QUERIES
-- =============================================

-- Run these to verify everything is set up correctly

-- Check if return columns exist
SELECT column_name
FROM information_schema.columns
WHERE table_name = 'orders'
  AND column_name LIKE 'return_%';

-- Check if push_subscriptions table exists
SELECT table_name
FROM information_schema.tables
WHERE table_name = 'push_subscriptions';

-- Check if functions exist
SELECT routine_name
FROM information_schema.routines
WHERE routine_name IN ('increment_product_counter', 'get_trending_products');

-- Check indexes
SELECT indexname
FROM pg_indexes
WHERE tablename IN ('abandoned_carts', 'trending_activity', 'notifications', 'orders', 'push_subscriptions');

-- =============================================
-- SUCCESS MESSAGE
-- =============================================

DO $$
BEGIN
  RAISE NOTICE '✅ Database migrations completed successfully!';
  RAISE NOTICE 'All tables, columns, functions, and indexes are in place.';
END $$;
