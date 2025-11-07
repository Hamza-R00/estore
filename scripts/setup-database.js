const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://ukvenmhyufkalcbzlpwc.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVrdmVubWh5dWZrYWxjYnpscHdjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxNjQ4MDEsImV4cCI6MjA3Nzc0MDgwMX0.YyUwKlo2ey55HHWPEwWdUEL1b-YsEFRHHevforI3oag'

const supabase = createClient(supabaseUrl, supabaseKey)

async function setupDatabase() {
  console.log('🚀 Setting up database...\n')

  try {
    // Read and execute the complete SQL setup
    const fs = require('fs')
    const path = require('path')
    const sql = fs.readFileSync(path.join(__dirname, 'complete-setup.sql'), 'utf8')

    console.log('📝 Executing SQL setup script...')

    // Execute the SQL using Supabase RPC
    const { data, error } = await supabase.rpc('exec_sql', { sql_query: sql })

    if (error) {
      console.log('⚠️  RPC method not available. Using manual setup...\n')

      // Manual setup approach
      await manualSetup()
    } else {
      console.log('✅ SQL executed successfully!')
      console.log(data)
    }

  } catch (error) {
    console.error('❌ Error:', error.message)
    console.log('\n📋 MANUAL SETUP REQUIRED:')
    console.log('Please run the SQL script in your Supabase dashboard:')
    console.log('1. Go to: https://ukvenmhyufkalcbzlpwc.supabase.co')
    console.log('2. Navigate to SQL Editor')
    console.log('3. Paste the contents of scripts/complete-setup.sql')
    console.log('4. Click "Run"')
    process.exit(1)
  }
}

async function manualSetup() {
  console.log('🔧 Running manual setup...\n')

  // Check if tables exist
  const { data: tables, error: tableError } = await supabase
    .from('categories')
    .select('id')
    .limit(1)

  if (tableError && tableError.code === 'PGRST204') {
    console.error('❌ Tables do not exist yet.')
    console.log('\n📋 MANUAL STEPS REQUIRED:')
    console.log('1. Open your Supabase dashboard: https://ukvenmhyufkalcbzlpwc.supabase.co')
    console.log('2. Go to SQL Editor')
    console.log('3. Copy and paste the contents of scripts/complete-setup.sql')
    console.log('4. Click "Run" to execute')
    console.log('\nOnce complete, your store will have:')
    console.log('  ✓ 5 Categories (Clothing, Shoes, Accessories, Sale, New Arrivals)')
    console.log('  ✓ 16 Products across all categories')
    console.log('  ✓ All necessary database tables and indexes')
    process.exit(1)
  }

  console.log('✅ Tables already exist!')
  console.log('✨ Database is ready!')
}

setupDatabase()
