-- =============================================
-- COMPLETE ESTORE DATABASE SETUP
-- Run this in your Supabase SQL Editor
-- =============================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================
-- DROP EXISTING TABLES (if needed)
-- =============================================
DROP TABLE IF EXISTS public.notifications CASCADE;
DROP TABLE IF EXISTS public.trending_activity CASCADE;
DROP TABLE IF EXISTS public.abandoned_carts CASCADE;
DROP TABLE IF EXISTS public.discounts CASCADE;
DROP TABLE IF EXISTS public.reviews CASCADE;
DROP TABLE IF EXISTS public.wishlist_items CASCADE;
DROP TABLE IF EXISTS public.cart_items CASCADE;
DROP TABLE IF EXISTS public.order_items CASCADE;
DROP TABLE IF EXISTS public.orders CASCADE;
DROP TABLE IF EXISTS public.products CASCADE;
DROP TABLE IF EXISTS public.categories CASCADE;
DROP TABLE IF EXISTS public.user_profiles CASCADE;

-- =============================================
-- CREATE TABLES
-- =============================================

-- User profiles
CREATE TABLE public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  height NUMERIC,
  weight NUMERIC,
  fit_preference TEXT CHECK (fit_preference IN ('tight', 'regular', 'loose')),
  loyalty_tier TEXT NOT NULL DEFAULT 'bronze' CHECK (loyalty_tier IN ('bronze', 'silver', 'gold')),
  loyalty_points INTEGER NOT NULL DEFAULT 0,
  lifetime_spend NUMERIC NOT NULL DEFAULT 0,
  email_notifications BOOLEAN DEFAULT true,
  sms_notifications BOOLEAN DEFAULT false,
  push_notifications BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Categories
CREATE TABLE public.categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  parent_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_categories_parent ON categories(parent_id);

-- Products
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL CHECK (price >= 0),
  sale_price NUMERIC CHECK (sale_price IS NULL OR sale_price >= 0),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  sku TEXT UNIQUE NOT NULL,
  stock_quantity INTEGER NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  images TEXT[] DEFAULT ARRAY[]::TEXT[],
  sizes TEXT[] DEFAULT ARRAY[]::TEXT[],
  colors TEXT[] DEFAULT ARRAY[]::TEXT[],
  is_active BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  metadata JSONB DEFAULT '{}'::JSONB,
  view_count INTEGER DEFAULT 0,
  add_to_cart_count INTEGER DEFAULT 0,
  purchase_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_products_active ON products(is_active);
CREATE INDEX idx_products_featured ON products(is_featured);

-- Orders
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  order_number TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (
    status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')
  ),
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (
    payment_status IN ('pending', 'paid', 'failed', 'refunded')
  ),
  subtotal NUMERIC NOT NULL CHECK (subtotal >= 0),
  tax NUMERIC NOT NULL DEFAULT 0 CHECK (tax >= 0),
  shipping NUMERIC NOT NULL DEFAULT 0 CHECK (shipping >= 0),
  discount NUMERIC NOT NULL DEFAULT 0 CHECK (discount >= 0),
  total_amount NUMERIC NOT NULL CHECK (total_amount >= 0),
  shipping_address JSONB NOT NULL,
  billing_address JSONB NOT NULL,
  payment_method TEXT,
  stripe_payment_intent_id TEXT,
  notes TEXT,
  customer_email TEXT,
  customer_phone TEXT,
  shipped_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_number ON orders(order_number);
CREATE INDEX idx_orders_status ON orders(status);

-- Order Items
CREATE TABLE public.order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  price NUMERIC NOT NULL CHECK (price >= 0),
  size TEXT,
  color TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_product ON order_items(product_id);

-- Cart Items
CREATE TABLE public.cart_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  size TEXT,
  color TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, product_id, size, color)
);

CREATE INDEX idx_cart_user ON cart_items(user_id);
CREATE INDEX idx_cart_product ON cart_items(product_id);

-- Wishlist Items
CREATE TABLE public.wishlist_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

CREATE INDEX idx_wishlist_user ON wishlist_items(user_id);
CREATE INDEX idx_wishlist_product ON wishlist_items(product_id);

-- Reviews
CREATE TABLE public.reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title TEXT NOT NULL,
  comment TEXT NOT NULL,
  is_verified_purchase BOOLEAN DEFAULT false,
  is_approved BOOLEAN DEFAULT false,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(product_id, user_id)
);

CREATE INDEX idx_reviews_product ON reviews(product_id);
CREATE INDEX idx_reviews_user ON reviews(user_id);

-- Discounts
CREATE TABLE public.discounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('percentage', 'fixed', 'free_shipping')),
  value NUMERIC NOT NULL CHECK (value > 0),
  min_purchase NUMERIC DEFAULT 0,
  max_uses INTEGER,
  uses_count INTEGER DEFAULT 0,
  starts_at TIMESTAMPTZ NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_discounts_code ON discounts(code);

-- =============================================
-- INSERT SAMPLE DATA
-- =============================================

-- Insert Categories
INSERT INTO public.categories (id, name, slug, description, is_active, sort_order) VALUES
('11111111-1111-1111-1111-111111111111', 'Clothing', 'clothing', 'Fashion apparel for all occasions', true, 1),
('22222222-2222-2222-2222-222222222222', 'Shoes', 'shoes', 'Footwear collection', true, 2),
('33333333-3333-3333-3333-333333333333', 'Accessories', 'accessories', 'Complete your look', true, 3),
('44444444-4444-4444-4444-444444444444', 'Sale', 'sale', 'Special offers and discounts', true, 4),
('55555555-5555-5555-5555-555555555555', 'New Arrivals', 'new-arrivals', 'Latest products', true, 5);

-- Insert Products
INSERT INTO public.products (name, description, price, sale_price, category_id, sku, stock_quantity, sizes, colors, images, is_active, is_featured) VALUES
-- CLOTHING (8 products)
('Premium Cotton T-Shirt', 'Ultra-soft 100% organic cotton tee. Essential wardrobe staple with perfect weight and drape.', 89.00, NULL, '11111111-1111-1111-1111-111111111111', 'CLO-TEE-001', 150, ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], ARRAY['White', 'Black', 'Gray', 'Navy'], ARRAY['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1200&h=1400&fit=crop'], true, true),
('Classic White Shirt', 'Timeless button-down in premium Italian cotton. Impeccable construction for lasting elegance.', 195.00, NULL, '11111111-1111-1111-1111-111111111111', 'CLO-SHT-001', 100, ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], ARRAY['White', 'Ivory', 'Light Blue'], ARRAY['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=1200&h=1400&fit=crop'], true, true),
('Tailored Denim', 'Japanese selvedge denim with modern slim fit. Fades beautifully with wear.', 298.00, 249.00, '11111111-1111-1111-1111-111111111111', 'CLO-DNM-001', 80, ARRAY['28', '30', '32', '34', '36', '38'], ARRAY['Indigo', 'Black', 'Light Wash'], ARRAY['https://images.unsplash.com/photo-1542272604-787c3835535d?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=1200&h=1400&fit=crop'], true, true),
('Oversized Hoodie', 'Statement hoodie in premium heavyweight fleece. Bold silhouette with perfect drape.', 245.00, NULL, '11111111-1111-1111-1111-111111111111', 'CLO-HOD-001', 120, ARRAY['S', 'M', 'L', 'XL', 'XXL'], ARRAY['Black', 'Ash Gray', 'Olive', 'Burgundy'], ARRAY['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=1200&h=1400&fit=crop'], true, true),
('Cargo Pants', 'Utilitarian style meets luxury construction. Multiple pockets with refined detailing.', 285.00, 229.00, '11111111-1111-1111-1111-111111111111', 'CLO-CRG-001', 90, ARRAY['28', '30', '32', '34', '36'], ARRAY['Black', 'Olive', 'Sand', 'Navy'], ARRAY['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1200&h=1400&fit=crop'], true, false),
('Pure Cashmere Sweater', 'Luxury Mongolian cashmere in refined minimalist cut. Effortless sophistication.', 495.00, NULL, '11111111-1111-1111-1111-111111111111', 'CLO-CSH-001', 60, ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['Cream', 'Charcoal', 'Navy', 'Camel'], ARRAY['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1620799140782-b4f9abbb42df?w=1200&h=1400&fit=crop'], true, true),
('Silk Slip Dress', 'Pure silk charmeuse in timeless silhouette. Elegant simplicity at its finest.', 385.00, 299.00, '11111111-1111-1111-1111-111111111111', 'CLO-DRS-001', 50, ARRAY['XS', 'S', 'M', 'L'], ARRAY['Black', 'Ivory', 'Champagne'], ARRAY['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=1200&h=1400&fit=crop'], true, true),
('Leather Biker Jacket', 'Premium Italian leather with attitude. Timeless rebel style crafted to perfection.', 1650.00, NULL, '11111111-1111-1111-1111-111111111111', 'CLO-LTH-001', 55, ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], ARRAY['Black', 'Brown'], ARRAY['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=1200&h=1400&fit=crop'], true, true),

-- SHOES (4 products)
('Minimalist Sneakers', 'Italian leather sneakers in refined silhouette. Understated luxury for everyday.', 445.00, 369.00, '22222222-2222-2222-2222-222222222222', 'SHO-SNK-001', 120, ARRAY['7', '8', '9', '10', '11', '12', '13'], ARRAY['White', 'Black', 'Gray'], ARRAY['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1200&h=1400&fit=crop'], true, true),
('Chelsea Boots', 'Handcrafted leather boots. Classic British style with modern edge.', 595.00, NULL, '22222222-2222-2222-2222-222222222222', 'SHO-BOT-001', 75, ARRAY['7', '8', '9', '10', '11', '12', '13'], ARRAY['Black', 'Brown', 'Tan'], ARRAY['https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200&h=1400&fit=crop'], true, true),
('Leather Loafers', 'Italian craftsmanship at its finest. Effortless elegance for any occasion.', 495.00, NULL, '22222222-2222-2222-2222-222222222222', 'SHO-LOF-001', 90, ARRAY['7', '8', '9', '10', '11', '12'], ARRAY['Black', 'Burgundy', 'Tan'], ARRAY['https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=1200&h=1400&fit=crop'], true, true),
('Running Sneakers', 'Performance meets style. Technical fabrics with modern silhouette.', 285.00, 229.00, '22222222-2222-2222-2222-222222222222', 'SHO-RUN-001', 140, ARRAY['7', '8', '9', '10', '11', '12', '13'], ARRAY['Black/White', 'Gray/Blue', 'Navy/Red'], ARRAY['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1200&h=1400&fit=crop'], true, false),

-- ACCESSORIES (4 products)
('Italian Leather Bag', 'Hand-crafted in Tuscany. Timeless design meets supreme functionality.', 895.00, NULL, '33333333-3333-3333-3333-333333333333', 'ACC-BAG-001', 40, ARRAY['One Size'], ARRAY['Black', 'Tan', 'Cognac'], ARRAY['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=1200&h=1400&fit=crop'], true, true),
('Silk Scarf', 'Pure silk with hand-rolled edges. Versatile luxury accent piece.', 185.00, NULL, '33333333-3333-3333-3333-333333333333', 'ACC-SCF-001', 100, ARRAY['One Size'], ARRAY['Black/White', 'Navy/Gold', 'Burgundy'], ARRAY['https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1591562180132-9c5c7e0c5f0d?w=1200&h=1400&fit=crop'], true, true),
('Leather Belt', 'Full-grain leather with polished buckle. Classic accessory essential.', 145.00, NULL, '33333333-3333-3333-3333-333333333333', 'ACC-BLT-001', 80, ARRAY['30', '32', '34', '36', '38', '40'], ARRAY['Black', 'Brown', 'Tan'], ARRAY['https://images.unsplash.com/photo-1624222247344-550fb60583c1?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=1200&h=1400&fit=crop'], true, false),
('Aviator Sunglasses', 'Classic aviator style with premium UV protection. Timeless sophistication.', 295.00, 245.00, '33333333-3333-3333-3333-333333333333', 'ACC-SUN-001', 110, ARRAY['One Size'], ARRAY['Gold/Green', 'Silver/Blue', 'Black/Gray'], ARRAY['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200&h=1400&fit=crop'], true, true);

-- =============================================
-- SETUP COMPLETE
-- =============================================
SELECT 'Database setup complete! 🎉' as message;
SELECT COUNT(*) as category_count FROM categories;
SELECT COUNT(*) as product_count FROM products;
