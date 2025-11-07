const { createClient } = require('@supabase/supabase-js')

// Supabase credentials from your .env file
const supabaseUrl = 'https://ukvenmhyufkalcbzlpwc.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVrdmVubWh5dWZrYWxjYnpscHdjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxNjQ4MDEsImV4cCI6MjA3Nzc0MDgwMX0.YyUwKlo2ey55HHWPEwWdUEL1b-YsEFRHHevforI3oag'

const supabase = createClient(supabaseUrl, supabaseKey)

async function seedDatabase() {
  console.log('🌱 Starting database seed...\n')

  try {
    // First, check if categories exist
    const { data: existingCategories } = await supabase
      .from('categories')
      .select('id')
      .limit(1)

    if (existingCategories && existingCategories.length > 0) {
      console.log('⚠️  Categories already exist. Clearing products...')
      await supabase.from('products').delete().neq('id', '00000000-0000-0000-0000-000000000000')
    }

    // Insert categories matching the user's filter requirements
    console.log('📁 Creating categories...')
    const categories = [
      {
        id: '11111111-1111-1111-1111-111111111111',
        name: 'Clothing',
        slug: 'clothing',
        description: 'Fashion apparel for all occasions',
        is_active: true,
        sort_order: 1
      },
      {
        id: '22222222-2222-2222-2222-222222222222',
        name: 'Shoes',
        slug: 'shoes',
        description: 'Footwear collection',
        is_active: true,
        sort_order: 2
      },
      {
        id: '33333333-3333-3333-3333-333333333333',
        name: 'Accessories',
        slug: 'accessories',
        description: 'Complete your look',
        is_active: true,
        sort_order: 3
      },
      {
        id: '44444444-4444-4444-4444-444444444444',
        name: 'Sale',
        slug: 'sale',
        description: 'Special offers and discounts',
        is_active: true,
        sort_order: 4
      },
      {
        id: '55555555-5555-5555-5555-555555555555',
        name: 'New Arrivals',
        slug: 'new-arrivals',
        description: 'Latest products',
        is_active: true,
        sort_order: 5
      }
    ]

    const { error: catError } = await supabase
      .from('categories')
      .upsert(categories, { onConflict: 'id' })

    if (catError) {
      console.error('Error creating categories:', catError)
      throw catError
    }

    console.log('✅ Categories created\n')

    // Insert products
    console.log('🛍️  Adding products...')

    const products = [
      // CLOTHING PRODUCTS
      {
        name: 'Premium Cotton T-Shirt',
        description: 'Ultra-soft 100% organic cotton tee. Essential wardrobe staple with perfect weight and drape.',
        price: 89.00,
        sale_price: null,
        category_id: '11111111-1111-1111-1111-111111111111',
        sku: 'CLO-TEE-001',
        stock_quantity: 150,
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['White', 'Black', 'Gray', 'Navy'],
        images: [
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Classic White Shirt',
        description: 'Timeless button-down in premium Italian cotton. Impeccable construction for lasting elegance.',
        price: 195.00,
        sale_price: null,
        category_id: '11111111-1111-1111-1111-111111111111',
        sku: 'CLO-SHT-001',
        stock_quantity: 100,
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['White', 'Ivory', 'Light Blue'],
        images: [
          'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Tailored Denim',
        description: 'Japanese selvedge denim with modern slim fit. Fades beautifully with wear.',
        price: 298.00,
        sale_price: 249.00,
        category_id: '11111111-1111-1111-1111-111111111111',
        sku: 'CLO-DNM-001',
        stock_quantity: 80,
        sizes: ['28', '30', '32', '34', '36', '38'],
        colors: ['Indigo', 'Black', 'Light Wash'],
        images: [
          'https://images.unsplash.com/photo-1542272604-787c3835535d?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Oversized Hoodie',
        description: 'Statement hoodie in premium heavyweight fleece. Bold silhouette with perfect drape.',
        price: 245.00,
        sale_price: null,
        category_id: '11111111-1111-1111-1111-111111111111',
        sku: 'CLO-HOD-001',
        stock_quantity: 120,
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'Ash Gray', 'Olive', 'Burgundy'],
        images: [
          'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Cargo Pants',
        description: 'Utilitarian style meets luxury construction. Multiple pockets with refined detailing.',
        price: 285.00,
        sale_price: 229.00,
        category_id: '11111111-1111-1111-1111-111111111111',
        sku: 'CLO-CRG-001',
        stock_quantity: 90,
        sizes: ['28', '30', '32', '34', '36'],
        colors: ['Black', 'Olive', 'Sand', 'Navy'],
        images: [
          'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: false
      },
      {
        name: 'Pure Cashmere Sweater',
        description: 'Luxury Mongolian cashmere in refined minimalist cut. Effortless sophistication.',
        price: 495.00,
        sale_price: null,
        category_id: '11111111-1111-1111-1111-111111111111',
        sku: 'CLO-CSH-001',
        stock_quantity: 60,
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: ['Cream', 'Charcoal', 'Navy', 'Camel'],
        images: [
          'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1620799140782-b4f9abbb42df?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Silk Slip Dress',
        description: 'Pure silk charmeuse in timeless silhouette. Elegant simplicity at its finest.',
        price: 385.00,
        sale_price: 299.00,
        category_id: '11111111-1111-1111-1111-111111111111',
        sku: 'CLO-DRS-001',
        stock_quantity: 50,
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Black', 'Ivory', 'Champagne'],
        images: [
          'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Leather Biker Jacket',
        description: 'Premium Italian leather with attitude. Timeless rebel style crafted to perfection.',
        price: 1650.00,
        sale_price: null,
        category_id: '11111111-1111-1111-1111-111111111111',
        sku: 'CLO-LTH-001',
        stock_quantity: 55,
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'Brown'],
        images: [
          'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: true
      },

      // SHOES PRODUCTS
      {
        name: 'Minimalist Sneakers',
        description: 'Italian leather sneakers in refined silhouette. Understated luxury for everyday.',
        price: 445.00,
        sale_price: 369.00,
        category_id: '22222222-2222-2222-2222-222222222222',
        sku: 'SHO-SNK-001',
        stock_quantity: 120,
        sizes: ['7', '8', '9', '10', '11', '12', '13'],
        colors: ['White', 'Black', 'Gray'],
        images: [
          'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Chelsea Boots',
        description: 'Handcrafted leather boots. Classic British style with modern edge.',
        price: 595.00,
        sale_price: null,
        category_id: '22222222-2222-2222-2222-222222222222',
        sku: 'SHO-BOT-001',
        stock_quantity: 75,
        sizes: ['7', '8', '9', '10', '11', '12', '13'],
        colors: ['Black', 'Brown', 'Tan'],
        images: [
          'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Leather Loafers',
        description: 'Italian craftsmanship at its finest. Effortless elegance for any occasion.',
        price: 495.00,
        sale_price: null,
        category_id: '22222222-2222-2222-2222-222222222222',
        sku: 'SHO-LOF-001',
        stock_quantity: 90,
        sizes: ['7', '8', '9', '10', '11', '12'],
        colors: ['Black', 'Burgundy', 'Tan'],
        images: [
          'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Running Sneakers',
        description: 'Performance meets style. Technical fabrics with modern silhouette.',
        price: 285.00,
        sale_price: 229.00,
        category_id: '22222222-2222-2222-2222-222222222222',
        sku: 'SHO-RUN-001',
        stock_quantity: 140,
        sizes: ['7', '8', '9', '10', '11', '12', '13'],
        colors: ['Black/White', 'Gray/Blue', 'Navy/Red'],
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: false
      },

      // ACCESSORIES PRODUCTS
      {
        name: 'Italian Leather Bag',
        description: 'Hand-crafted in Tuscany. Timeless design meets supreme functionality.',
        price: 895.00,
        sale_price: null,
        category_id: '33333333-3333-3333-3333-333333333333',
        sku: 'ACC-BAG-001',
        stock_quantity: 40,
        sizes: ['One Size'],
        colors: ['Black', 'Tan', 'Cognac'],
        images: [
          'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Silk Scarf',
        description: 'Pure silk with hand-rolled edges. Versatile luxury accent piece.',
        price: 185.00,
        sale_price: null,
        category_id: '33333333-3333-3333-3333-333333333333',
        sku: 'ACC-SCF-001',
        stock_quantity: 100,
        sizes: ['One Size'],
        colors: ['Black/White', 'Navy/Gold', 'Burgundy'],
        images: [
          'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1591562180132-9c5c7e0c5f0d?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Leather Belt',
        description: 'Full-grain leather with polished buckle. Classic accessory essential.',
        price: 145.00,
        sale_price: null,
        category_id: '33333333-3333-3333-3333-333333333333',
        sku: 'ACC-BLT-001',
        stock_quantity: 80,
        sizes: ['30', '32', '34', '36', '38', '40'],
        colors: ['Black', 'Brown', 'Tan'],
        images: [
          'https://images.unsplash.com/photo-1624222247344-550fb60583c1?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: false
      },
      {
        name: 'Aviator Sunglasses',
        description: 'Classic aviator style with premium UV protection. Timeless sophistication.',
        price: 295.00,
        sale_price: 245.00,
        category_id: '33333333-3333-3333-3333-333333333333',
        sku: 'ACC-SUN-001',
        stock_quantity: 110,
        sizes: ['One Size'],
        colors: ['Gold/Green', 'Silver/Blue', 'Black/Gray'],
        images: [
          'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1200&h=1400&fit=crop',
          'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200&h=1400&fit=crop'
        ],
        is_active: true,
        is_featured: true
      }
    ]

    const { data: insertedProducts, error: prodError } = await supabase
      .from('products')
      .insert(products)
      .select()

    if (prodError) {
      console.error('Error creating products:', prodError)
      throw prodError
    }

    console.log(`✅ Added ${insertedProducts.length} products\n`)

    // Print summary
    console.log('📊 Summary:')
    console.log(`   - Categories: ${categories.length}`)
    console.log(`   - Products: ${insertedProducts.length}`)
    console.log(`   - Clothing: 8 products`)
    console.log(`   - Shoes: 4 products`)
    console.log(`   - Accessories: 4 products`)
    console.log(`   - Sale items: Products with sale_price set`)
    console.log(`   - New Arrivals: All products (recently added)`)

    console.log('\n✨ Database seeded successfully!')
    console.log('🎉 Your store is now populated with products!')

  } catch (error) {
    console.error('\n❌ Error seeding database:', error.message)
    process.exit(1)
  }
}

seedDatabase()
