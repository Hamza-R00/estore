# 🛠️ Tools & DevOps Setup Guide

This guide covers all the development tools, testing frameworks, and monitoring solutions installed in the E-Store project.

---

## 📦 Installed Packages

### ✅ Core Development Tools

1. **Sentry** - Error Tracking & Performance Monitoring
2. **Stripe** - Payment Processing
3. **Playwright** - End-to-End Testing
4. **Spotlight** - Development Debugging Tool
5. **React Query DevTools** - Data Fetching Debug Tools

---

## 🔍 1. Sentry - Error Tracking

### What is Sentry?
Sentry provides real-time error tracking and performance monitoring for your application.

### Installation
```bash
npm install @sentry/nextjs
```

### Configuration Files Created
- `apps/web/sentry.client.config.ts` - Client-side monitoring
- `apps/web/sentry.server.config.ts` - Server-side monitoring
- `apps/web/sentry.edge.config.ts` - Edge runtime monitoring

### Setup Steps

1. **Create a Sentry Account**
   - Go to https://sentry.io
   - Create a new project (select Next.js)
   - Copy your DSN

2. **Add Environment Variables**
   ```env
   NEXT_PUBLIC_SENTRY_DSN=your_sentry_dsn_here
   SENTRY_ORG=your_organization
   SENTRY_PROJECT=your_project_name
   SENTRY_AUTH_TOKEN=your_auth_token
   ```

3. **Features Enabled**
   - ✅ Error tracking (client & server)
   - ✅ Performance monitoring
   - ✅ Session replay (10% sample rate)
   - ✅ Error replay (100% on errors)
   - ✅ Source maps upload

### Usage Example
```typescript
import * as Sentry from '@sentry/nextjs'

// Manually capture an error
try {
  // some code
} catch (error) {
  Sentry.captureException(error)
}

// Add breadcrumbs
Sentry.addBreadcrumb({
  message: 'User clicked checkout',
  level: 'info',
})
```

---

## 💳 2. Stripe - Payment Processing

### What is Stripe?
Stripe is a payment processing platform for accepting online payments.

### Installation
```bash
npm install stripe @stripe/stripe-js
```

### Configuration Files Created
- `apps/web/lib/stripe/client.ts` - Client-side Stripe instance
- `apps/web/lib/stripe/server.ts` - Server-side Stripe utilities

### Setup Steps

1. **Create a Stripe Account**
   - Go to https://stripe.com
   - Complete account setup
   - Get API keys from Dashboard

2. **Add Environment Variables**
   ```env
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
   STRIPE_SECRET_KEY=sk_test_xxx
   STRIPE_WEBHOOK_SECRET=whsec_xxx
   ```

3. **Test Mode vs Live Mode**
   - Use `pk_test_` and `sk_test_` for development
   - Use `pk_live_` and `sk_live_` for production

### Usage Example

**Client-side (Checkout)**
```typescript
import { getStripe } from '@/lib/stripe/client'

const stripe = await getStripe()
// Use stripe.js methods
```

**Server-side (API Route)**
```typescript
import { createCheckoutSession } from '@/lib/stripe/server'

const session = await createCheckoutSession({
  lineItems: [
    {
      price_data: {
        currency: 'usd',
        product_data: { name: 'Product Name' },
        unit_amount: 2000, // $20.00
      },
      quantity: 1,
    },
  ],
  successUrl: 'http://localhost:3000/success',
  cancelUrl: 'http://localhost:3000/cancel',
})
```

### Webhook Setup
1. Install Stripe CLI: https://stripe.com/docs/stripe-cli
2. Forward webhooks to local:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```

---

## 🎭 3. Playwright - E2E Testing

### What is Playwright?
Playwright is a modern end-to-end testing framework for web applications.

### Installation
```bash
npm install -D @playwright/test playwright
```

### Configuration Files Created
- `apps/web/playwright.config.ts` - Main configuration
- `apps/web/tests/home.spec.ts` - Homepage tests
- `apps/web/tests/products.spec.ts` - Products page tests

### Setup Steps

1. **Install Playwright Browsers**
   ```bash
   cd apps/web
   npx playwright install
   ```

2. **Browsers Configured**
   - ✅ Chromium (Desktop)
   - ✅ Firefox (Desktop)
   - ✅ WebKit (Safari)
   - ✅ Mobile Chrome (Pixel 5)
   - ✅ Mobile Safari (iPhone 12)

### Running Tests

```bash
# Run all tests
npm run test

# Run tests in UI mode (recommended)
npm run test:ui

# Run tests with browser visible
npm run test:headed

# Debug mode with Playwright Inspector
npm run test:debug

# Run specific test file
npx playwright test tests/home.spec.ts

# Run tests in specific browser
npx playwright test --project=chromium
```

### Writing Tests

```typescript
import { test, expect } from '@playwright/test'

test('should load homepage', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/E-Store/)
})
```

### Test Reports
After running tests, view the HTML report:
```bash
npx playwright show-report
```

---

## 🔦 4. Spotlight - Development Debugging

### What is Spotlight?
Spotlight is a debugging overlay that integrates with Sentry to show errors in development.

### Installation
```bash
npm install @spotlightjs/spotlight
```

### Usage

Spotlight automatically integrates with Sentry and shows:
- ✅ Errors as they occur
- ✅ Performance issues
- ✅ Network requests
- ✅ Console logs
- ✅ Redux/Zustand state changes

### Accessing Spotlight
While running `npm run dev`, open the Spotlight overlay:
- Press **Ctrl + Shift + L** (Windows/Linux)
- Press **Cmd + Shift + L** (Mac)
- Or visit `http://localhost:8969`

---

## 🔧 5. React Query DevTools

### What are DevTools?
Browser extension for debugging React Query cache, queries, and mutations.

### Installation
```bash
npm install -D @tanstack/react-query-devtools
```

### Usage

Add to your app layout:
```typescript
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

export default function RootLayout({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}
```

### Features
- ✅ View all queries in cache
- ✅ See query status (loading, error, success)
- ✅ Manually refetch queries
- ✅ Clear cache
- ✅ Time travel debugging

---

## 🎨 6. VS Code Configuration

### Settings Created
- `.vscode/settings.json` - Workspace settings
- `.vscode/extensions.json` - Recommended extensions
- `.vscode/launch.json` - Debug configurations

### Recommended Extensions

**Essential:**
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- Playwright Test for VSCode

**TypeScript & React:**
- Error Lens
- ES7+ React/Redux snippets

**Database:**
- Supabase (official extension)

**Git:**
- GitLens

**Debugging:**
- Sentry for VSCode
- Spotlight for VSCode

### Installing Extensions

1. Open VS Code
2. Press `Ctrl+Shift+P` (Windows) or `Cmd+Shift+P` (Mac)
3. Type "Show Recommended Extensions"
4. Click "Install All"

---

## 🐛 7. Debugging Configuration

### Debug Next.js App

1. **Press F5** in VS Code
2. Select "Next.js: debug full stack"
3. Set breakpoints in your code
4. Debug in VS Code!

### Available Debug Configurations

1. **Next.js: debug server-side**
   - Debug server components and API routes

2. **Next.js: debug client-side**
   - Debug React components in Chrome

3. **Next.js: debug full stack**
   - Debug both server and client simultaneously

4. **Admin: debug server-side**
   - Debug the admin dashboard

5. **Playwright: debug tests**
   - Debug E2E tests with breakpoints

---

## 📝 8. Code Quality Tools

### Prettier (Auto-formatting)

**Configuration:** `.prettierrc`

```json
{
  "semi": false,
  "singleQuote": true,
  "trailingComma": "es5",
  "printWidth": 100,
  "tabWidth": 2
}
```

**Format on Save:** Enabled in VS Code settings

**Manual Format:**
```bash
npm run format
```

### ESLint (Linting)

**Configuration:** `.eslintrc.json`

**Run Linting:**
```bash
npm run lint
```

**Auto-fix issues:**
```bash
npm run lint -- --fix
```

---

## 🚀 Quick Start Commands

### Development
```bash
# Start dev server
npm run dev

# Start with debugging
# Press F5 in VS Code

# Start with Spotlight overlay
npm run dev
# Then open http://localhost:8969
```

### Testing
```bash
# Run all tests
npm run test

# Interactive test UI
npm run test:ui

# Debug tests
npm run test:debug
```

### Code Quality
```bash
# Format code
npm run format

# Lint code
npm run lint

# Type check
npm run type-check
```

### Building
```bash
# Build for production
npm run build

# Start production server
npm run start
```

---

## 🔑 Environment Variables Checklist

Create `apps/web/.env.local`:

```env
# Required for basic functionality
NEXT_PUBLIC_SUPABASE_URL=xxx
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Stripe (required for payments)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

# Sentry (optional but recommended)
NEXT_PUBLIC_SENTRY_DSN=xxx
SENTRY_ORG=xxx
SENTRY_PROJECT=xxx
SENTRY_AUTH_TOKEN=xxx

# Optional services
OPENAI_API_KEY=xxx
TWILIO_ACCOUNT_SID=xxx
TWILIO_AUTH_TOKEN=xxx
RESEND_API_KEY=xxx
```

---

## 📊 Monitoring Dashboard URLs

After deployment, access these dashboards:

- **Sentry**: https://sentry.io/organizations/[org]/projects/[project]
- **Stripe**: https://dashboard.stripe.com
- **Vercel**: https://vercel.com/dashboard
- **Supabase**: https://app.supabase.com

---

## 🆘 Troubleshooting

### Sentry not capturing errors
1. Check DSN is set in `.env.local`
2. Restart dev server after adding env vars
3. Verify Sentry configs are in root of `apps/web`

### Stripe webhook not working locally
1. Install Stripe CLI: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
2. Copy webhook secret to `.env.local`
3. Create webhook endpoint at `apps/web/app/api/webhooks/stripe/route.ts`

### Playwright tests failing
1. Install browsers: `npx playwright install`
2. Start dev server: `npm run dev`
3. Run tests in another terminal: `npm run test`

### VS Code extensions not working
1. Open Command Palette (Ctrl+Shift+P)
2. Run "Developer: Reload Window"
3. Check `.vscode/settings.json` is at project root

---

## 📚 Additional Resources

- **Sentry Docs**: https://docs.sentry.io/platforms/javascript/guides/nextjs/
- **Stripe Docs**: https://stripe.com/docs
- **Playwright Docs**: https://playwright.dev
- **Next.js Docs**: https://nextjs.org/docs

---

## ✅ Setup Verification

Run this checklist to verify everything is working:

```bash
# 1. Install all dependencies
npm install

# 2. Install Playwright browsers
cd apps/web && npx playwright install

# 3. Copy environment variables
cp apps/web/.env.example apps/web/.env.local
# Then fill in your actual values

# 4. Start dev server
npm run dev
# Visit http://localhost:3000

# 5. Run tests
npm run test:ui

# 6. Check Spotlight
# Press Ctrl+Shift+L or visit http://localhost:8969

# 7. Format code
npm run format

# 8. Lint code
npm run lint
```

**All tools are now installed and configured! Happy coding! 🎉**
