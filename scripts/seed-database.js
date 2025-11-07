#!/usr/bin/env node

/**
 * Database Seeding Script
 * This script runs migrations and seeds the database with luxury products
 */

const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, '../apps/web/.env.local') })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl) {
  console.error('❌ Error: NEXT_PUBLIC_SUPABASE_URL is not set')
  process.exit(1)
}

if (!supabaseServiceKey) {
  console.error('❌ Error: No Supabase key found')
  process.exit(1)
}

console.log('🔗 Connecting to Supabase:', supabaseUrl)

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function runMigrations() {
  console.log('\n📦 Running migrations...')

  const migrationFiles = [
    '../supabase/migrations/20250103000000_init_schema.sql',
    '../supabase/migrations/20250103000001_rls_policies.sql'
  ]

  for (const file of migrationFiles) {
    try {
      const filePath = path.join(__dirname, file)
      if (!fs.existsSync(filePath)) {
        console.log(`⚠️  Migration file not found: ${file}`)
        continue
      }

      const sql = fs.readFileSync(filePath, 'utf8')
      console.log(`  Running: ${path.basename(file)}`)

      // Note: We can't run raw SQL directly with anon key
      // The user needs to run migrations using Supabase dashboard or CLI
      console.log(`  ⚠️  Please run this migration manually in Supabase SQL Editor`)
    } catch (error) {
      console.error(`  ❌ Error in ${file}:`, error.message)
    }
  }
}

async function seedDatabase() {
  console.log('\n🌱 Seeding database with luxury products...')

  try {
    const seedPath = path.join(__dirname, '../supabase/seed/seed.sql')

    if (!fs.existsSync(seedPath)) {
      console.error('❌ Seed file not found:', seedPath)
      return
    }

    const sql = fs.readFileSync(seedPath, 'utf8')

    console.log('  📝 Seed file loaded. Please run this in Supabase SQL Editor:')
    console.log('  👉 https://supabase.com/dashboard/project/_/sql')
    console.log('\n  Or use this alternative approach...\n')

    // Alternative: Insert data using Supabase client
    await seedWithClient()

  } catch (error) {
    console.error('❌ Error seeding database:', error.message)
  }
}

async function seedWithClient() {
  console.log('  🚀 Inserting data using Supabase client...\n')

  try {
    // Insert Categories
    console.log('  📁 Inserting collections...')
    const { data: categories, error: catError } = await supabase
      .from('categories')
      .upsert([
        { id: '11111111-1111-1111-1111-111111111111', name: 'ESSENTIALS', slug: 'essentials', description: 'Timeless pieces for every wardrobe', image_url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=1600&fit=crop', is_active: true, sort_order: 1 },
        { id: '22222222-2222-2222-2222-222222222222', name: 'STREETWEAR', slug: 'streetwear', description: 'Urban style meets luxury', image_url: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=1200&h=1600&fit=crop', is_active: true, sort_order: 2 },
        { id: '33333333-3333-3333-3333-333333333333', name: 'MINIMAL', slug: 'minimal', description: 'Clean lines and sophisticated simplicity', image_url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=1600&fit=crop', is_active: true, sort_order: 3 },
        { id: '44444444-4444-4444-4444-444444444444', name: 'AVANT-GARDE', slug: 'avant-garde', description: 'Bold statements and cutting-edge design', image_url: 'https://images.unsplash.com/photo-1558769132-cb1aea3c8e1d?w=1200&h=1600&fit=crop', is_active: true, sort_order: 4 },
        { id: '55555555-5555-5555-5555-555555555555', name: 'TAILORED', slug: 'tailored', description: 'Precision craftsmanship and perfect fits', image_url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&h=1600&fit=crop', is_active: true, sort_order: 5 },
        { id: '66666666-6666-6666-6666-666666666666', name: 'OUTERWEAR', slug: 'outerwear', description: 'Statement pieces for all seasons', image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200&h=1600&fit=crop', is_active: true, sort_order: 6 },
        { id: '77777777-7777-7777-7777-777777777777', name: 'ACCESSORIES', slug: 'accessories', description: 'Complete your look with refined details', image_url: 'https://images.unsplash.com/photo-1509941943102-10c232535736?w=1200&h=1600&fit=crop', is_active: true, sort_order: 7 },
        { id: '88888888-8888-8888-8888-888888888888', name: 'FOOTWEAR', slug: 'footwear', description: 'From classic to contemporary', image_url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200&h=1600&fit=crop', is_active: true, sort_order: 8 }
      ], { onConflict: 'id' })

    if (catError) {
      console.error('  ❌ Error inserting categories:', catError.message)
      return
    }

    console.log('  ✅ Collections inserted successfully')

    // Insert Products
    console.log('  👕 Inserting luxury products...')

    const products = [
      // ESSENTIALS
      {
        name: 'Premium Cotton T-Shirt',
        description: 'Ultra-soft 100% organic cotton tee. Essential wardrobe staple with perfect weight and drape.',
        price: 89.00,
        category_id: '11111111-1111-1111-1111-111111111111',
        sku: 'ESS-TEE-001',
        stock_quantity: 150,
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['White', 'Black', 'Gray', 'Navy'],
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&h=1400&fit=crop', 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1200&h=1400&fit=crop'],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Classic White Shirt',
        description: 'Timeless button-down in premium Italian cotton. Impeccable construction for lasting elegance.',
        price: 195.00,
        category_id: '11111111-1111-1111-1111-111111111111',
        sku: 'ESS-SHT-001',
        stock_quantity: 100,
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['White', 'Ivory', 'Light Blue'],
        images: ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1200&h=1400&fit=crop'],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Tailored Denim',
        description: 'Japanese selvedge denim with modern slim fit. Fades beautifully with wear.',
        price: 298.00,
        sale_price: 249.00,
        category_id: '11111111-1111-1111-1111-111111111111',
        sku: 'ESS-DNM-001',
        stock_quantity: 80,
        sizes: ['28', '30', '32', '34', '36', '38'],
        colors: ['Indigo', 'Black', 'Light Wash'],
        images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=1200&h=1400&fit=crop'],
        is_active: true,
        is_featured: true
      },
      // STREETWEAR
      {
        name: 'Oversized Hoodie',
        description: 'Statement hoodie in premium heavyweight fleece. Bold silhouette with perfect drape.',
        price: 245.00,
        category_id: '22222222-2222-2222-2222-222222222222',
        sku: 'STW-HOD-001',
        stock_quantity: 120,
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'Ash Gray', 'Olive', 'Burgundy'],
        images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&h=1400&fit=crop'],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Cargo Pants',
        description: 'Utilitarian style meets luxury construction. Multiple pockets with refined detailing.',
        price: 285.00,
        sale_price: 229.00,
        category_id: '22222222-2222-2222-2222-222222222222',
        sku: 'STW-CRG-001',
        stock_quantity: 90,
        sizes: ['28', '30', '32', '34', '36'],
        colors: ['Black', 'Olive', 'Sand', 'Navy'],
        images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1200&h=1400&fit=crop'],
        is_active: true,
        is_featured: true
      },
      // MINIMAL
      {
        name: 'Pure Cashmere Sweater',
        description: 'Luxury Mongolian cashmere in refined minimalist cut. Effortless sophistication.',
        price: 495.00,
        category_id: '33333333-3333-3333-3333-333333333333',
        sku: 'MIN-CSH-001',
        stock_quantity: 60,
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: ['Cream', 'Charcoal', 'Navy', 'Camel'],
        images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&h=1400&fit=crop'],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Silk Slip Dress',
        description: 'Pure silk charmeuse in timeless silhouette. Elegant simplicity at its finest.',
        price: 385.00,
        sale_price: 299.00,
        category_id: '33333333-3333-3333-3333-333333333333',
        sku: 'MIN-DRS-001',
        stock_quantity: 50,
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Black', 'Ivory', 'Champagne'],
        images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200&h=1400&fit=crop'],
        is_active: true,
        is_featured: true
      },
      // OUTERWEAR
      {
        name: 'Leather Biker Jacket',
        description: 'Premium Italian leather with attitude. Timeless rebel style crafted to perfection.',
        price: 1650.00,
        category_id: '66666666-6666-6666-6666-666666666666',
        sku: 'OUT-LTH-001',
        stock_quantity: 55,
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'Brown'],
        images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200&h=1400&fit=crop'],
        is_active: true,
        is_featured: true
      },
      // FOOTWEAR
      {
        name: 'Minimalist Sneakers',
        description: 'Italian leather sneakers in refined silhouette. Understated luxury for everyday.',
        price: 445.00,
        sale_price: 369.00,
        category_id: '88888888-8888-8888-8888-888888888888',
        sku: 'FTW-SNK-001',
        stock_quantity: 120,
        sizes: ['7', '8', '9', '10', '11', '12', '13'],
        colors: ['White', 'Black', 'Gray'],
        images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200&h=1400&fit=crop'],
        is_active: true,
        is_featured: true
      },
      {
        name: 'Chelsea Boots',
        description: 'Handcrafted leather boots. Classic British style with modern edge.',
        price: 595.00,
        category_id: '88888888-8888-8888-8888-888888888888',
        sku: 'FTW-BOT-001',
        stock_quantity: 75,
        sizes: ['7', '8', '9', '10', '11', '12', '13'],
        colors: ['Black', 'Brown', 'Tan'],
        images: ['https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=1200&h=1400&fit=crop'],
        is_active: true,
        is_featured: true
      }
    ]

    const { data: productsData, error: prodError } = await supabase
      .from('products')
      .insert(products)

    if (prodError) {
      console.error('  ❌ Error inserting products:', prodError.message)
      return
    }

    console.log(`  ✅ ${products.length} luxury products inserted successfully`)

    console.log('\n✨ Database seeding completed!\n')
    console.log('🎉 Your luxury e-commerce store is now live with:')
    console.log('   • 8 Premium Collections')
    console.log(`   • ${products.length} Luxury Products`)
    console.log('   • High-quality Unsplash images')
    console.log('\n🚀 Visit http://localhost:3000 to see your store!\n')

  } catch (error) {
    console.error('❌ Unexpected error:', error.message)
  }
}

async function main() {
  console.log('╔════════════════════════════════════════╗')
  console.log('║   🏪 ESTORE Database Seeding Script   ║')
  console.log('╚════════════════════════════════════════╝')

  await runMigrations()
  await seedDatabase()
}

main()
