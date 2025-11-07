# Quick Start Guide - E-Commerce Platform

This guide will help you get the application running locally with Phase 1 features.

---

## Prerequisites

- Node.js 18+ installed
- npm 9+ installed
- Supabase account (free tier works)
- Stripe account (test mode)

---

## Step 1: Install Dependencies

```bash
# From root directory
npm install

# This will install dependencies for all workspaces (apps/web, apps/admin, packages/*)
```

---

## Step 2: Set Up Supabase

### 2.1 Create Supabase Project

1. Go to https://supabase.com/dashboard
2. Create a new project
3. Wait for the database to be provisioned (~2 minutes)
4. Note down your:
   - Project URL
   - Anon/Public Key
   - Service Role Key (keep secret!)

### 2.2 Run Database Migrations

```bash
# Initialize Supabase CLI (if not already done)
npx supabase init

# Link to your project
npx supabase link --project-ref YOUR_PROJECT_REF

# Run migrations
npx supabase db push
```

Alternatively, run migrations manually in Supabase SQL Editor:
1. Copy contents of `supabase/migrations/20250103000000_init_schema.sql`
2. Paste in SQL Editor and execute
3. Copy contents of `supabase/migrations/20250103000001_rls_policies.sql`
4. Paste in SQL Editor and execute

### 2.3 Add Seed Data (Optional)

```bash
# Run seed script to add sample products and categories
psql YOUR_DATABASE_URL < supabase/seed/sample_data.sql
```

Or add manually via Supabase Table Editor.

---

## Step 3: Set Up Stripe

### 3.1 Get Stripe Keys

1. Go to https://dashboard.stripe.com/test/apikeys
2. Copy your:
   - Publishable Key (starts with `pk_test_`)
   - Secret Key (starts with `sk_test_`)

### 3.2 Set Up Webhook (Later)

This can be configured after deployment. For local testing, use Stripe CLI.

---

## Step 4: Configure Environment Variables

### 4.1 Create `.env.local` in `apps/web/`

```bash
cd apps/web
cp .env.example .env.local
```

### 4.2 Fill in the values

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx  # Leave empty for now

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### 4.3 Create `.env.local` in `apps/admin/` (Same values)

```bash
cd apps/admin
cp .env.example .env.local
# Fill in same values as above
```

---

## Step 5: Run the Application

### 5.1 Start Development Server

```bash
# From root directory
npm run dev
```

This starts both:
- Customer-facing app: http://localhost:3000
- Admin app: http://localhost:3001

### 5.2 Verify Everything Works

1. Open http://localhost:3000
2. Browse products
3. Add items to cart
4. Open cart sidebar (click cart icon)
5. Try to sign up/login

---

## Step 6: Test Key Features

### Test Authentication

1. Go to http://localhost:3000/auth/signup
2. Create an account with email/password
3. Check your email for verification link
4. Click verification link
5. Log in at http://localhost:3000/auth/login

### Test Shopping Cart

1. Browse products
2. Click "Add to Cart"
3. Click cart icon in header
4. Verify cart sidebar opens
5. Update quantities
6. Remove items
7. Refresh page - cart should persist

### Test Checkout (Partial)

1. Add items to cart
2. Click "Checkout" button
3. You should see checkout API is ready
4. (Checkout UI is still in progress)

---

## Troubleshooting

### Issue: "Cannot connect to Supabase"

- Check your `NEXT_PUBLIC_SUPABASE_URL` is correct
- Check your `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct
- Ensure your Supabase project is active

### Issue: "Cart not persisting"

- Check browser localStorage is enabled
- Clear browser cache and try again
- Check console for errors

### Issue: "Module not found"

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Issue: Database errors

- Verify migrations ran successfully
- Check RLS policies are in place
- Ensure you're using the correct database URL

---

## What's Working (Phase 1 - Partial)

✅ **Working:**
- Authentication (signup, login, OAuth setup)
- Shopping cart (add, remove, update, persist)
- Basic checkout API
- Database schema and RLS policies

⏳ **In Progress:**
- Checkout UI
- Payment processing
- Order management

🔴 **Not Yet Implemented:**
- Product search
- Reviews system
- Wishlist
- Returns/exchanges
- Admin dashboard (full)

---

## Next Development Steps

See `IMPLEMENTATION_STATUS.md` for detailed roadmap and priority tasks.

**Immediate next steps:**
1. Complete checkout UI with Stripe Elements
2. Implement Stripe webhook handler
3. Create order confirmation page
4. Build admin order management
5. Sync cart with database for logged-in users

---

## Useful Commands

```bash
# Run tests
npm test

# Build for production
npm run build

# Lint code
npm run lint

# Format code
npm run format

# Clean build artifacts
npm run clean

# Run specific app
npm run dev --workspace=apps/web
npm run dev --workspace=apps/admin
```

---

## Documentation

- **PRD:** `/prd/` folder contains all feature specifications
- **Database Schema:** `/supabase/migrations/`
- **Implementation Status:** `IMPLEMENTATION_STATUS.md`
- **Project Summary:** `PROJECT_SUMMARY.md`

---

## Getting Help

1. Check `IMPLEMENTATION_STATUS.md` for feature status
2. Review PRD documents for requirements
3. Check Supabase logs for database errors
4. Check browser console for frontend errors
5. Check terminal for server errors

---

## Production Deployment

For production deployment guide, see `DEPLOYMENT.md` (to be created).

**Quick checklist:**
- [ ] Set up production Supabase project
- [ ] Configure production Stripe account
- [ ] Deploy to Vercel
- [ ] Set environment variables in Vercel
- [ ] Run migrations on production database
- [ ] Configure custom domain
- [ ] Set up monitoring and error tracking

---

**Last Updated:** 2025-11-05
