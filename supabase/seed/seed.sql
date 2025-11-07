-- =============================================
-- SEED DATA FOR DEVELOPMENT - LUXURY COLLECTIONS
-- =============================================

-- Clear existing data (for development)
TRUNCATE categories, products, discounts CASCADE;

-- Insert Main Collections (Luxury Fashion Categories)
INSERT INTO categories (id, name, slug, description, image_url, is_active, sort_order) VALUES
('11111111-1111-1111-1111-111111111111', 'ESSENTIALS', 'essentials', 'Timeless pieces for every wardrobe', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=1600&fit=crop', true, 1),
('22222222-2222-2222-2222-222222222222', 'STREETWEAR', 'streetwear', 'Urban style meets luxury', 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=1200&h=1600&fit=crop', true, 2),
('33333333-3333-3333-3333-333333333333', 'MINIMAL', 'minimal', 'Clean lines and sophisticated simplicity', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=1600&fit=crop', true, 3),
('44444444-4444-4444-4444-444444444444', 'AVANT-GARDE', 'avant-garde', 'Bold statements and cutting-edge design', 'https://images.unsplash.com/photo-1558769132-cb1aea3c8e1d?w=1200&h=1600&fit=crop', true, 4),
('55555555-5555-5555-5555-555555555555', 'TAILORED', 'tailored', 'Precision craftsmanship and perfect fits', 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&h=1600&fit=crop', true, 5),
('66666666-6666-6666-6666-666666666666', 'OUTERWEAR', 'outerwear', 'Statement pieces for all seasons', 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200&h=1600&fit=crop', true, 6),
('77777777-7777-7777-7777-777777777777', 'ACCESSORIES', 'accessories', 'Complete your look with refined details', 'https://images.unsplash.com/photo-1509941943102-10c232535736?w=1200&h=1600&fit=crop', true, 7),
('88888888-8888-8888-8888-888888888888', 'FOOTWEAR', 'footwear', 'From classic to contemporary', 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200&h=1600&fit=crop', true, 8);

-- Insert Luxury Products
DO $$
DECLARE
  essentials_id UUID := '11111111-1111-1111-1111-111111111111';
  streetwear_id UUID := '22222222-2222-2222-2222-222222222222';
  minimal_id UUID := '33333333-3333-3333-3333-333333333333';
  avantgarde_id UUID := '44444444-4444-4444-4444-444444444444';
  tailored_id UUID := '55555555-5555-5555-5555-555555555555';
  outerwear_id UUID := '66666666-6666-6666-6666-666666666666';
  accessories_id UUID := '77777777-7777-7777-7777-777777777777';
  footwear_id UUID := '88888888-8888-8888-8888-888888888888';
BEGIN
  -- ESSENTIALS Collection
  INSERT INTO products (name, description, price, sale_price, category_id, sku, stock_quantity, sizes, colors, images, is_active, is_featured) VALUES
  ('Premium Cotton T-Shirt', 'Ultra-soft 100% organic cotton tee. Essential wardrobe staple with perfect weight and drape.', 89.00, NULL, essentials_id, 'ESS-TEE-001', 150, ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], ARRAY['White', 'Black', 'Gray', 'Navy'], ARRAY[
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=1200&h=1400&fit=crop'
  ], true, true),

  ('Classic White Shirt', 'Timeless button-down in premium Italian cotton. Impeccable construction for lasting elegance.', 195.00, NULL, essentials_id, 'ESS-SHT-001', 100, ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], ARRAY['White', 'Ivory', 'Light Blue'], ARRAY[
    'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=1200&h=1400&fit=crop'
  ], true, true),

  ('Tailored Denim', 'Japanese selvedge denim with modern slim fit. Fades beautifully with wear.', 298.00, 249.00, essentials_id, 'ESS-DNM-001', 80, ARRAY['28', '30', '32', '34', '36', '38'], ARRAY['Indigo', 'Black', 'Light Wash'], ARRAY[
    'https://images.unsplash.com/photo-1542272604-787c3835535d?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=1200&h=1400&fit=crop'
  ], true, true),

  -- STREETWEAR Collection
  ('Oversized Hoodie', 'Statement hoodie in premium heavyweight fleece. Bold silhouette with perfect drape.', 245.00, NULL, streetwear_id, 'STW-HOD-001', 120, ARRAY['S', 'M', 'L', 'XL', 'XXL'], ARRAY['Black', 'Ash Gray', 'Olive', 'Burgundy'], ARRAY[
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=1200&h=1400&fit=crop'
  ], true, true),

  ('Cargo Pants', 'Utilitarian style meets luxury construction. Multiple pockets with refined detailing.', 285.00, 229.00, streetwear_id, 'STW-CRG-001', 90, ARRAY['28', '30', '32', '34', '36'], ARRAY['Black', 'Olive', 'Sand', 'Navy'], ARRAY[
    'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1200&h=1400&fit=crop'
  ], true, true),

  ('Graphic T-Shirt', 'Limited edition artist collaboration. Premium cotton with bold graphics.', 145.00, NULL, streetwear_id, 'STW-GRP-001', 200, ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], ARRAY['White', 'Black'], ARRAY[
    'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=1200&h=1400&fit=crop'
  ], true, true),

  -- MINIMAL Collection
  ('Pure Cashmere Sweater', 'Luxury Mongolian cashmere in refined minimalist cut. Effortless sophistication.', 495.00, NULL, minimal_id, 'MIN-CSH-001', 60, ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['Cream', 'Charcoal', 'Navy', 'Camel'], ARRAY[
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1620799140782-b4f9abbb42df?w=1200&h=1400&fit=crop'
  ], true, true),

  ('Silk Slip Dress', 'Pure silk charmeuse in timeless silhouette. Elegant simplicity at its finest.', 385.00, 299.00, minimal_id, 'MIN-DRS-001', 50, ARRAY['XS', 'S', 'M', 'L'], ARRAY['Black', 'Ivory', 'Champagne'], ARRAY[
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=1200&h=1400&fit=crop'
  ], true, true),

  ('Tailored Trousers', 'Precision-cut trousers in Italian wool. Clean lines and impeccable drape.', 345.00, NULL, minimal_id, 'MIN-TRS-001', 70, ARRAY['24', '26', '28', '30', '32', '34'], ARRAY['Black', 'Navy', 'Charcoal', 'Ivory'], ARRAY[
    'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=1200&h=1400&fit=crop'
  ], true, true),

  -- AVANT-GARDE Collection
  ('Deconstructed Blazer', 'Architectural tailoring with asymmetric cuts. Bold statement piece for the fearless.', 895.00, NULL, avantgarde_id, 'AVG-BLZ-001', 40, ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['Black', 'Charcoal'], ARRAY[
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1200&h=1400&fit=crop'
  ], true, true),

  ('Sculptural Dress', 'Avant-garde silhouette in structured fabric. Art meets fashion in wearable form.', 745.00, 599.00, avantgarde_id, 'AVG-DRS-001', 30, ARRAY['XS', 'S', 'M', 'L'], ARRAY['Black', 'White'], ARRAY[
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&h=1400&fit=crop'
  ], true, true),

  -- TAILORED Collection
  ('Wool Suit Jacket', 'Italian wool in modern slim fit. Impeccable construction with hand-finished details.', 1295.00, NULL, tailored_id, 'TLR-JKT-001', 45, ARRAY['36', '38', '40', '42', '44', '46'], ARRAY['Navy', 'Charcoal', 'Black'], ARRAY[
    'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=1200&h=1400&fit=crop'
  ], true, true),

  ('Double-Breasted Coat', 'Classic overcoat in luxurious wool blend. Timeless elegance for generations.', 1895.00, 1499.00, tailored_id, 'TLR-COT-001', 35, ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['Camel', 'Navy', 'Black'], ARRAY[
    'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1548623743-ed3a50ff4ad4?w=1200&h=1400&fit=crop'
  ], true, true),

  -- OUTERWEAR Collection
  ('Leather Biker Jacket', 'Premium Italian leather with attitude. Timeless rebel style crafted to perfection.', 1650.00, NULL, outerwear_id, 'OUT-LTH-001', 55, ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'], ARRAY['Black', 'Brown'], ARRAY[
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=1200&h=1400&fit=crop'
  ], true, true),

  ('Puffer Jacket', 'Oversized silhouette in technical fabric. Urban luxury meets function.', 695.00, 549.00, outerwear_id, 'OUT-PUF-001', 85, ARRAY['S', 'M', 'L', 'XL', 'XXL'], ARRAY['Black', 'Olive', 'Navy'], ARRAY[
    'https://images.unsplash.com/photo-1548624313-b9e0f254b634?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1200&h=1400&fit=crop'
  ], true, true),

  -- ACCESSORIES Collection
  ('Italian Leather Bag', 'Hand-crafted in Tuscany. Timeless design meets supreme functionality.', 895.00, NULL, accessories_id, 'ACC-BAG-001', 40, ARRAY['One Size'], ARRAY['Black', 'Tan', 'Cognac'], ARRAY[
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=1200&h=1400&fit=crop'
  ], true, true),

  ('Silk Scarf', 'Pure silk with hand-rolled edges. Versatile luxury accent piece.', 185.00, NULL, accessories_id, 'ACC-SCF-001', 100, ARRAY['One Size'], ARRAY['Black/White', 'Navy/Gold', 'Burgundy'], ARRAY[
    'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1591562180132-9c5c7e0c5f0d?w=1200&h=1400&fit=crop'
  ], true, true),

  -- FOOTWEAR Collection
  ('Minimalist Sneakers', 'Italian leather sneakers in refined silhouette. Understated luxury for everyday.', 445.00, 369.00, footwear_id, 'FTW-SNK-001', 120, ARRAY['7', '8', '9', '10', '11', '12', '13'], ARRAY['White', 'Black', 'Gray'], ARRAY[
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1200&h=1400&fit=crop'
  ], true, true),

  ('Chelsea Boots', 'Handcrafted leather boots. Classic British style with modern edge.', 595.00, NULL, footwear_id, 'FTW-BOT-001', 75, ARRAY['7', '8', '9', '10', '11', '12', '13'], ARRAY['Black', 'Brown', 'Tan'], ARRAY[
    'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200&h=1400&fit=crop'
  ], true, true),

  ('Leather Loafers', 'Italian craftsmanship at its finest. Effortless elegance for any occasion.', 495.00, NULL, footwear_id, 'FTW-LOF-001', 90, ARRAY['7', '8', '9', '10', '11', '12'], ARRAY['Black', 'Burgundy', 'Tan'], ARRAY[
    'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=1200&h=1400&fit=crop'
  ], true, true);
END $$;

-- Insert Luxury Discount Codes
INSERT INTO discounts (code, type, value, min_purchase, max_uses, starts_at, expires_at, is_active) VALUES
('LUXURY10', 'percentage', 10, 200, 1000, NOW(), NOW() + INTERVAL '30 days', true),
('VIP15', 'percentage', 15, 500, 500, NOW(), NOW() + INTERVAL '60 days', true),
('FREESHIP', 'free_shipping', 0, 300, NULL, NOW(), NOW() + INTERVAL '90 days', true),
('FIRST25', 'percentage', 25, 100, 1000, NOW(), NOW() + INTERVAL '14 days', true),
('EXCLUSIVE20', 'percentage', 20, 400, 250, NOW(), NOW() + INTERVAL '45 days', true);

-- Note: User profiles and orders will be created when users sign up and make purchases
-- through the application
