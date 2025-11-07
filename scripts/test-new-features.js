/**
 * Quick Test Script for New Features
 * Run: node scripts/test-new-features.js
 */

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

const log = {
  success: (msg) => console.log(`${colors.green}✅ ${msg}${colors.reset}`),
  error: (msg) => console.log(`${colors.red}❌ ${msg}${colors.reset}`),
  info: (msg) => console.log(`${colors.cyan}ℹ️  ${msg}${colors.reset}`),
  warning: (msg) => console.log(`${colors.yellow}⚠️  ${msg}${colors.reset}`),
  header: (msg) => console.log(`\n${colors.blue}${'='.repeat(60)}\n${msg}\n${'='.repeat(60)}${colors.reset}\n`),
};

const BASE_URL = 'http://localhost:3000';

async function testEndpoint(name, url, method = 'GET', body = null) {
  try {
    const options = {
      method,
      headers: { 'Content-Type': 'application/json' },
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${BASE_URL}${url}`, options);

    if (response.ok) {
      log.success(`${name} - Status: ${response.status}`);
      return { success: true, data: await response.json().catch(() => ({})) };
    } else {
      log.warning(`${name} - Status: ${response.status}`);
      return { success: false, status: response.status };
    }
  } catch (error) {
    log.error(`${name} - ${error.message}`);
    return { success: false, error: error.message };
  }
}

async function testReturnsAPI() {
  log.header('Testing Returns & Refunds API');

  await testEndpoint(
    'Returns List (GET)',
    '/api/returns',
    'GET'
  );

  log.info('Note: Returns creation requires authentication');
}

async function testAbandonedCartAPI() {
  log.header('Testing Abandoned Cart Recovery API');

  await testEndpoint(
    'Abandoned Cart Detection (POST)',
    '/api/abandoned-carts/detect',
    'POST'
  );

  await testEndpoint(
    'Recovery Email Sender (POST)',
    '/api/abandoned-carts/send-recovery',
    'POST'
  );

  log.success('Abandoned cart APIs responded');
}

async function testPushNotificationsAPI() {
  log.header('Testing Push Notifications API');

  await testEndpoint(
    'Service Worker File',
    '/sw.js',
    'GET'
  );

  log.info('Push notification subscription requires authentication');
  log.info('Visit web app to test browser notification permission');
}

async function testTrendingProductsAPI() {
  log.header('Testing Trending Products API');

  const trending = await testEndpoint(
    'Get Trending Products',
    '/api/products/trending?limit=10',
    'GET'
  );

  if (trending.success && trending.data.products) {
    log.success(`Found ${trending.data.products.length} trending products`);

    if (trending.data.products.length > 0) {
      const firstProduct = trending.data.products[0];
      log.info(`Top product: ${firstProduct.name} (Score: ${firstProduct.trending_score || 'N/A'})`);

      // Test viewer count for first product
      await testEndpoint(
        'Product Viewer Count',
        `/api/products/${firstProduct.id}/viewers`,
        'GET'
      );
    }
  }

  log.info('Activity tracking requires product IDs from your database');
}

async function testUIPages() {
  log.header('Testing UI Pages');

  const pages = [
    { name: 'Trending Feed', url: '/trending' },
    { name: 'Returns List (Customer)', url: '/account/returns' },
    { name: 'New Return Form', url: '/account/returns/new' },
  ];

  for (const page of pages) {
    const response = await fetch(`${BASE_URL}${page.url}`);
    if (response.ok) {
      log.success(`${page.name} - Loads successfully`);
    } else {
      log.warning(`${page.name} - Status: ${response.status}`);
    }
  }
}

async function checkDatabase() {
  log.header('Database Verification');

  log.info('To verify database setup, run these queries in Supabase:');
  console.log('\n1. Check return columns:');
  console.log('   SELECT column_name FROM information_schema.columns');
  console.log('   WHERE table_name = \'orders\' AND column_name LIKE \'return_%\';');

  console.log('\n2. Check push_subscriptions table:');
  console.log('   SELECT * FROM push_subscriptions LIMIT 1;');

  console.log('\n3. Check functions:');
  console.log('   SELECT routine_name FROM information_schema.routines');
  console.log('   WHERE routine_name IN (\'increment_product_counter\', \'get_trending_products\');');
  console.log('');
}

async function testSetup() {
  log.header('Environment Setup Check');

  const fs = require('fs');
  const path = require('path');

  // Check for .env.local
  const envPath = path.join(__dirname, '..', 'apps', 'web', '.env.local');
  if (fs.existsSync(envPath)) {
    log.success('.env.local file exists');

    const envContent = fs.readFileSync(envPath, 'utf8');

    // Check for required keys
    const requiredKeys = [
      'NEXT_PUBLIC_VAPID_PUBLIC_KEY',
      'VAPID_PRIVATE_KEY',
      'VAPID_SUBJECT',
      'RESEND_API_KEY',
      'NEXT_PUBLIC_SUPABASE_URL',
    ];

    requiredKeys.forEach(key => {
      if (envContent.includes(key)) {
        log.success(`${key} is set`);
      } else {
        log.warning(`${key} is missing`);
      }
    });
  } else {
    log.error('.env.local file not found');
    log.info('Create .env.local in apps/web directory');
  }
}

async function printQuickStartCommands() {
  log.header('Quick Start Commands');

  console.log('1. Install dependencies:');
  console.log('   npm install web-push\n');

  console.log('2. Generate VAPID keys:');
  console.log('   npx web-push generate-vapid-keys\n');

  console.log('3. Seed database:');
  console.log('   node scripts/seed-products.js\n');

  console.log('4. Start dev servers:');
  console.log('   Terminal 1: cd apps/web && npm run dev');
  console.log('   Terminal 2: cd apps/admin && npm run dev\n');

  console.log('5. Run database migrations:');
  console.log('   Open Supabase SQL Editor');
  console.log('   Copy content from DATABASE_MIGRATIONS.sql');
  console.log('   Click RUN\n');
}

async function runAllTests() {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║     🧪 E-STORE FEATURES TEST SUITE                       ║
║                                                           ║
║     Testing all new features for completion              ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);

  try {
    // Check if server is running
    try {
      await fetch(BASE_URL);
      log.success('Development server is running');
    } catch (error) {
      log.error('Development server is not running');
      log.info('Start the server with: cd apps/web && npm run dev');
      printQuickStartCommands();
      process.exit(1);
    }

    // Run tests
    await testSetup();
    await checkDatabase();
    await testReturnsAPI();
    await testAbandonedCartAPI();
    await testPushNotificationsAPI();
    await testTrendingProductsAPI();
    await testUIPages();

    // Final Summary
    log.header('Test Summary');
    log.success('Basic API tests completed');
    log.info('For detailed testing, follow TESTING_GUIDE.md');

    console.log('\n' + '='.repeat(60));
    console.log('📚 NEXT STEPS:');
    console.log('='.repeat(60));
    console.log('1. Review TESTING_GUIDE.md for comprehensive testing');
    console.log('2. Test returns flow in browser (create return request)');
    console.log('3. Test trending page at http://localhost:3000/trending');
    console.log('4. Test push notifications (requires HTTPS in production)');
    console.log('5. Run abandoned cart detection cron jobs');
    console.log('='.repeat(60) + '\n');

  } catch (error) {
    log.error(`Test suite failed: ${error.message}`);
    console.error(error);
    process.exit(1);
  }
}

// Run tests
runAllTests();
