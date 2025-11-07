# E-Store - AI-Powered E-Commerce Platform

A modern, full-stack e-commerce platform built with Next.js 14, Supabase, and AI integrations. This project demonstrates production-ready architecture with comprehensive features including AI-powered recommendations, size guides, customer service automation, and real-time engagement features.

## Features

### Core E-Commerce
- 🛍️ Product catalog with categories, filtering, and search
- 🛒 Shopping cart with persistent state
- 💳 Stripe payment integration
- 🔐 User authentication (email, OAuth, magic links)
- 📧 Order confirmation emails
- 👨‍💼 Admin panel for product and order management

### AI & Automation
- 🤖 AI chatbot (OpenAI GPT-4 / Claude integration)
- 📏 AI-powered size recommendations
- 🎯 Personalized product recommendations
- 💬 WhatsApp Business integration via Twilio
- 📊 Custom analytics with AI insights

### Customer Experience
- ⭐ Product reviews and ratings
- 💝 Smart wishlist with price drop alerts
- 🎁 Loyalty rewards program (Bronze/Silver/Gold tiers)
- 🔔 Smart notifications (email, SMS, push, WhatsApp)
- 🔥 Real-time trending feed
- 🏃 Abandoned cart recovery

### Business Features
- 📦 Bulk ordering for B2B customers
- 🎟️ Smart discounts engine with A/B testing
- 📈 Real-time analytics dashboard
- 🔄 Self-service return/exchange portal
- 🚚 Order tracking and fulfillment

## Tech Stack

### Frontend
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS with custom blue theme
- **UI Components**: Radix UI + shadcn/ui
- **State Management**: Zustand + TanStack Query
- **Forms**: React Hook Form + Zod validation

### Backend
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Edge Functions**: Supabase Edge Functions (Deno)
- **Real-time**: Supabase Realtime

### Infrastructure
- **Monorepo**: Turborepo
- **Hosting**: Vercel (frontend) + Supabase (backend)
- **Payments**: Stripe
- **AI**: OpenAI API / Anthropic Claude
- **Communications**: Twilio (SMS/WhatsApp)
- **Email**: Resend / SendGrid
- **Search**: Algolia

## Project Structure

```
estore/
├── apps/
│   ├── web/              # Customer-facing Next.js app (port 3000)
│   └── admin/            # Admin dashboard (port 3001)
├── packages/
│   ├── ui/               # Shared UI components
│   ├── types/            # Shared TypeScript types
│   ├── utils/            # Shared utility functions
│   └── config/           # Shared configs (ESLint, Prettier, etc.)
├── supabase/
│   ├── migrations/       # Database migrations
│   ├── functions/        # Edge Functions
│   └── seed/             # Seed data
├── turbo.json           # Turborepo configuration
└── package.json         # Root package.json
```

## Getting Started

### Prerequisites

- **Node.js**: 18.0.0 or higher
- **npm**: 9.0.0 or higher
- **Supabase Account**: Create at [supabase.com](https://supabase.com)
- **Stripe Account**: Create at [stripe.com](https://stripe.com)

### Installation

1. **Clone the repository**
   ```bash
   cd estore
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**

   a. Create a new Supabase project at [app.supabase.com](https://app.supabase.com)

   b. Install Supabase CLI:
   ```bash
   npm install -g supabase
   ```

   c. Link your project:
   ```bash
   supabase link --project-ref your-project-ref
   ```

   d. Run migrations:
   ```bash
   supabase db push
   ```

   e. Seed the database (optional, for development):
   ```bash
   supabase db reset --db-url your-database-url < supabase/seed/seed.sql
   ```

4. **Configure environment variables**

   Create `.env.local` files in both `apps/web` and `apps/admin`:

   **apps/web/.env.local**:
   ```env
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

   # Stripe
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

   # OpenAI (optional for AI features)
   OPENAI_API_KEY=your_openai_api_key

   # Twilio (optional for SMS/WhatsApp)
   TWILIO_ACCOUNT_SID=your_twilio_account_sid
   TWILIO_AUTH_TOKEN=your_twilio_auth_token

   # Email (optional)
   RESEND_API_KEY=your_resend_api_key

   # App
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

   **apps/admin/.env.local**:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   NEXT_PUBLIC_APP_URL=http://localhost:3001
   ```

5. **Start development servers**

   ```bash
   # Start all apps
   npm run dev

   # Or start individually
   cd apps/web && npm run dev      # Customer app on http://localhost:3000
   cd apps/admin && npm run dev    # Admin app on http://localhost:3001
   ```

## Database Schema

The platform includes comprehensive database schema with:

- **users & user_profiles**: Extended user profiles with preferences and loyalty data
- **categories**: Hierarchical product categories
- **products**: Products with variants (sizes, colors), images, and metadata
- **orders & order_items**: Complete order management
- **cart_items**: Persistent shopping cart
- **wishlist_items**: User wishlists
- **reviews**: Product reviews with moderation
- **discounts**: Coupon and discount management
- **abandoned_carts**: Cart recovery system
- **notifications**: Multi-channel notifications
- **trending_activity**: Real-time activity feed

### Row Level Security (RLS)

All tables have comprehensive RLS policies ensuring:
- Users can only access their own data
- Admins have elevated permissions
- Public data (products, categories) is accessible to all
- Sensitive operations are protected

## Development Workflow

### Running Tests
```bash
npm run test           # Run all tests
npm run test:watch     # Watch mode
```

### Linting & Formatting
```bash
npm run lint           # Lint all packages
npm run format         # Format code with Prettier
```

### Building for Production
```bash
npm run build          # Build all packages
```

### Cleaning
```bash
npm run clean          # Clean all build artifacts
```

## Deployment

### Vercel (Recommended for Next.js apps)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy web app:
   ```bash
   cd apps/web
   vercel
   ```

3. Deploy admin app:
   ```bash
   cd apps/admin
   vercel
   ```

### Environment Variables

Set all environment variables in your Vercel project settings. Never commit secrets to Git.

## Key Features Implementation Status

✅ **Completed**
- Turborepo monorepo structure
- Next.js 14+ apps (web + admin)
- TypeScript configuration with strict mode
- Tailwind CSS with custom blue theme
- Shared packages (types, utils, UI)
- Supabase database schema
- Row Level Security policies
- Product catalog with filtering
- Admin dashboard layout

🚧 **In Progress / To Do**
- Stripe payment integration
- AI chatbot integration
- Shopping cart functionality
- User authentication UI
- Product reviews system
- Loyalty rewards program
- WhatsApp integration
- Email notifications
- Analytics dashboard
- Abandoned cart recovery
- Size recommendation AI
- Real-time trending feed

## Contributing

This is a portfolio/demonstration project. Feel free to fork and customize for your own use.

## License

MIT License - feel free to use this project as a learning resource or starting point for your own e-commerce platform.

## Support

For questions or issues, please check:
- PRD documentation in `/prd` folder
- Database schema in `/supabase/migrations`
- Code comments and TypeScript types

## Acknowledgments

Built with:
- [Next.js](https://nextjs.org/)
- [Supabase](https://supabase.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Turborepo](https://turbo.build/)
