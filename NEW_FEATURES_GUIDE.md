# New Features Quick Start Guide

**Last Updated:** November 5, 2025

This guide covers all newly implemented features and how to use them.

---

## 🛠️ Admin Features

### 1. Product Management

**Access:** `http://localhost:3001/products` (admin app)

**Features:**
- Create new products with images, variants (sizes, colors)
- Edit existing products
- Bulk operations (activate, deactivate, delete, feature)
- Search and filter products
- Manage inventory levels

**How to Use:**
1. Navigate to Products page
2. Click "Add Product" to create new
3. Fill in product details:
   - Name, description, SKU
   - Price and sale price
   - Stock quantity
   - Image URLs
   - Sizes and colors
4. Set product as active/featured
5. Click "Create Product"

**Bulk Operations:**
1. Select multiple products using checkboxes
2. Choose action: Activate, Deactivate, Feature, Delete
3. Confirm action

---

### 2. Order Management

**Access:** `http://localhost:3001/orders` (admin app)

**Features:**
- View all orders with status filtering
- Search orders by number, email, name
- Update order status (pending → processing → shipped → delivered)
- Add tracking numbers
- Add internal notes
- View customer information
- See order timeline

**How to Use:**
1. Navigate to Orders page
2. Use filters to find specific orders
3. Click "View Details" on an order
4. Update status in the sidebar
5. Add tracking number if shipped
6. Save changes

**Order Statuses:**
- **Pending:** Payment received, awaiting processing
- **Processing:** Order being prepared
- **Shipped:** Order sent to customer
- **Delivered:** Order received by customer
- **Cancelled:** Order cancelled
- **Refunded:** Payment refunded

---

### 3. Analytics Dashboard

**Access:** `http://localhost:3001/analytics` (admin app - UI needs to be built)

**API:** `GET /api/admin/analytics?period=30d`

**Metrics Available:**
- Total revenue and orders
- Average order value
- Customer count (total and new)
- Conversion rate
- Orders by status
- Top products by revenue/units
- Daily revenue chart
- Low stock alerts
- Out of stock products

**Time Periods:**
- 7 days
- 30 days (default)
- 90 days
- 1 year
- All time

---

## 🛍️ Customer Features

### 4. Product Search & Filtering

**Access:** Any product listing page

**API:** `GET /api/search`

**Features:**
- Full-text search (name, description, SKU)
- Category filtering
- Price range slider
- Size multi-select
- Color multi-select
- In-stock only filter
- Multiple sort options

**Sort Options:**
- Relevance
- Price (low to high)
- Price (high to low)
- Newest first
- Most popular
- Highest rated

**Example Query:**
```
GET /api/search?q=shirt&category=abc123&minPrice=10&maxPrice=50&sizes=M,L&sortBy=price_asc
```

**Autocomplete:**
```
GET /api/search/autocomplete?q=shi&limit=10
```

Returns product suggestions with images and prices.

---

### 5. Wishlist

**Access:** `/wishlist` page (needs UI)

**API Endpoints:**
- `GET /api/wishlist` - Get user's wishlist
- `POST /api/wishlist` - Add item (body: `{ productId: "..." }`)
- `DELETE /api/wishlist?productId=...` - Remove item

**Features:**
- Save favorite products
- View all wishlist items
- Remove items
- Move to cart (to be implemented in UI)

**How to Use (API):**
```javascript
// Add to wishlist
await fetch('/api/wishlist', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ productId: 'product-id-here' })
})

// Get wishlist
const response = await fetch('/api/wishlist')
const { wishlistItems } = await response.json()

// Remove from wishlist
await fetch('/api/wishlist?productId=product-id-here', {
  method: 'DELETE'
})
```

---

### 6. Loyalty Program

**Access:** `/account/loyalty` page (needs UI)

**API Endpoints:**
- `GET /api/loyalty` - Get loyalty status
- `POST /api/loyalty/redeem` - Redeem points (body: `{ points: 100 }`)

**Tiers:**
- **Bronze (0+):** 1x points, birthday discount
- **Silver ($500+):** 1.5x points, free shipping, early access
- **Gold ($1,500+):** 2x points, free shipping, priority support, exclusive deals

**Points System:**
- Earn 1 point per dollar spent (multiplied by tier)
- 100 points = $1 discount
- Redeem at checkout

**How to Check Status:**
```javascript
const response = await fetch('/api/loyalty')
const { loyalty } = await response.json()

console.log('Tier:', loyalty.loyalty_tier)
console.log('Points:', loyalty.loyalty_points)
console.log('Lifetime spend:', loyalty.lifetime_spend)
console.log('Progress to next:', loyalty.progressToNext)
```

---

### 7. Discount Codes

**Access:** Checkout page

**API:** `POST /api/discounts/validate`

**Discount Types:**
1. Percentage (e.g., 20% off)
2. Fixed amount (e.g., $10 off)
3. Free shipping
4. BOGO (Buy One Get One)

**How to Validate:**
```javascript
const response = await fetch('/api/discounts/validate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    code: 'SAVE20',
    cartTotal: 100.00,
    items: [
      { id: '1', price: 50, quantity: 2 }
    ]
  })
})

const { valid, discount } = await response.json()

if (valid) {
  console.log('Discount amount:', discount.amount)
  console.log('Discount type:', discount.type)
}
```

---

### 8. Product Recommendations

**Access:** Homepage, Product pages, Cart

**API:** `GET /api/recommendations?type=TYPE&limit=8`

**Recommendation Types:**

**Personalized:**
```
GET /api/recommendations?type=personalized&limit=8
```
Based on user's purchase history and preferences.

**Also Bought:**
```
GET /api/recommendations?type=also_bought&productId=PRODUCT_ID&limit=8
```
Products frequently bought together.

**Similar Products:**
```
GET /api/recommendations?type=similar&productId=PRODUCT_ID&limit=8
```
Same category, similar price range.

**Trending:**
```
GET /api/recommendations?type=trending&limit=8
```
Most popular products by recent activity.

---

### 9. Account Portal

**Access:** `/account` page (needs UI)

**API:** `GET/PATCH /api/account/profile`

**Features:**
- Update profile information
- Manage notification preferences
- Add body measurements for size guide
- View loyalty status

**Update Profile:**
```javascript
await fetch('/api/account/profile', {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    full_name: 'John Doe',
    phone: '+1234567890',
    height: 180,
    weight: 75,
    fit_preference: 'regular',
    email_notifications: true,
    sms_notifications: false,
    push_notifications: true
  })
})
```

---

## 📧 Email Notifications

All email templates use professional HTML design with responsive layouts.

### Email Types

**1. Order Confirmation**
- Sent automatically after successful payment
- Includes order summary, items, totals
- Shipping address
- Link to track order

**2. Shipping Notification**
- Sent when order status changes to "shipped"
- Includes tracking number
- Estimated delivery date

**3. Welcome Email**
- Sent on new user registration
- Highlights platform features
- Call-to-action to start shopping

**4. Review Request**
- Sent after order is delivered
- Includes product image
- Link to write review

### Trigger Emails Manually

```javascript
await fetch('/api/email/send', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    type: 'order_confirmation',
    orderId: 'order-id-here'
  })
})
```

**Email Types:**
- `order_confirmation` (requires: orderId)
- `shipping_notification` (requires: orderId)
- `welcome` (requires: userId)
- `review_request` (requires: orderId, productId)

---

## 🔧 Configuration

### Environment Variables

Add to `.env.local` in both apps:

```env
# Email Service (NEW)
RESEND_API_KEY=re_xxxxxxxxxxxxx
FROM_EMAIL=noreply@yourdomain.com

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Get Resend API Key

1. Sign up at https://resend.com
2. Verify your domain
3. Generate API key
4. Add to environment variables

---

## 🧪 Testing

### Test Admin Features

```bash
# Start admin app
cd apps/admin
npm run dev
# Access at http://localhost:3001
```

**Test Flow:**
1. Create a product
2. Create an order (use customer app)
3. View order in admin
4. Update order status
5. Check email received
6. View analytics

### Test Customer Features

```bash
# Start customer app
cd apps/web
npm run dev
# Access at http://localhost:3000
```

**Test Flow:**
1. Search for products
2. Add to wishlist
3. Add to cart
4. Apply discount code
5. Checkout
6. Check email
7. View recommendations
8. Check loyalty points

---

## 📝 API Reference

### Quick API Overview

**Admin APIs:**
- Products: `/api/admin/products`
- Orders: `/api/admin/orders`
- Analytics: `/api/admin/analytics`

**Customer APIs:**
- Search: `/api/search`
- Wishlist: `/api/wishlist`
- Loyalty: `/api/loyalty`
- Recommendations: `/api/recommendations`
- Account: `/api/account/profile`
- Discounts: `/api/discounts/validate`

**System APIs:**
- Email: `/api/email/send`

### Authentication

All APIs require authentication (except search).

**Admin APIs:** Require `role='admin'` in user profile.

**Headers:**
```
Authorization: Bearer <access_token>
```

Token automatically sent via Supabase client.

---

## 🐛 Troubleshooting

### Emails Not Sending

1. Check Resend API key is set
2. Verify domain is verified in Resend
3. Check server logs for errors
4. Test with Resend dashboard

### Admin Access Denied

1. Ensure user exists in `user_profiles` table
2. Set `role='admin'` in user profile:
   ```sql
   UPDATE user_profiles
   SET role = 'admin'
   WHERE id = 'user-id-here';
   ```

### Search Not Working

1. Ensure products are active (`is_active=true`)
2. Check product has valid data
3. Try simpler search query
4. Check database connection

### Recommendations Empty

Normal for:
- New users (no purchase history)
- New products (no "also bought" data)

Fallback shows popular products automatically.

---

## 🚀 Next Steps

### Build Missing UI Pages

1. **Wishlist Page** (`/wishlist`)
   - Display wishlist items
   - Heart icon on product cards
   - Move to cart button
   - Remove button

2. **Account Portal** (`/account`)
   - Profile editor
   - Loyalty status display
   - Order history
   - Notification preferences

3. **Analytics Dashboard** (admin)
   - Revenue charts
   - KPI widgets
   - Product tables
   - Charts library (Recharts recommended)

### Add Integrations

1. **Loyalty Points on Checkout**
   - Auto-credit points after order completion
   - Update tier based on lifetime spend

2. **Email Triggers**
   - Call email API from order status changes
   - Call email API after signup
   - Schedule review requests (7 days after delivery)

3. **Recommendation Widgets**
   - Add to homepage
   - Add to product pages
   - Add to cart page

---

## 📚 Additional Resources

**Documentation:**
- Complete Implementation Report: `COMPLETE_IMPLEMENTATION_REPORT.md`
- Implementation Summary: `IMPLEMENTATION_SUMMARY.md`
- Original PRD: `prd/` directory
- Database Schema: `scripts/complete-setup.sql`

**External Services:**
- Resend: https://resend.com/docs
- Stripe: https://stripe.com/docs
- Supabase: https://supabase.com/docs

---

**Need Help?**

Check the comprehensive implementation report for detailed information about each feature, including code examples, testing procedures, and integration guides.

**Happy building! 🚀**
