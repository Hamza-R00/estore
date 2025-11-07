# Complete Testing Guide - Final Features

This guide will walk you through testing all the new features that were just implemented.

---

## 🧪 Testing Checklist Overview

- [ ] **Database Setup** (5 min)
- [ ] **Dependencies & Environment** (5 min)
- [ ] **Returns & Refunds System** (10 min)
- [ ] **Abandoned Cart Recovery** (15 min)
- [ ] **Push Notifications** (10 min)
- [ ] **Trending Products** (10 min)
- [ ] **Integration Testing** (10 min)

**Total Estimated Time: 65 minutes**

---

## 📋 Pre-Testing Setup

### Step 1: Install Dependencies

```bash
npm install web-push
```

### Step 2: Generate VAPID Keys

```bash
npx web-push generate-vapid-keys
```

Copy the output and add to `.env.local`:

```env
NEXT_PUBLIC_VAPID_PUBLIC_KEY=BKxxx...
VAPID_PRIVATE_KEY=xxx...
VAPID_SUBJECT=mailto:admin@yourdomain.com
```

### Step 3: Run Database Migrations

1. Open Supabase Dashboard → SQL Editor
2. Copy entire content from `DATABASE_MIGRATIONS.sql`
3. Click "RUN"
4. Verify: Should see "✅ Database migrations completed successfully!"

### Step 4: Start Development Servers

**Terminal 1 (Web App):**
```bash
cd apps/web
npm run dev
```

**Terminal 2 (Admin App):**
```bash
cd apps/admin
npm run dev
```

**URLs:**
- Web: http://localhost:3000
- Admin: http://localhost:3001

---

## 🧪 Feature Testing

### 1. Returns & Refunds System

#### A. Database Verification

**Run in Supabase SQL Editor:**
```sql
-- Check if return columns exist
SELECT column_name
FROM information_schema.columns
WHERE table_name = 'orders'
  AND column_name LIKE 'return_%';

-- Should return ~11 columns
```

#### B. Create Test Order (if needed)

**Option 1: Use existing delivered order**
1. Go to Admin → Orders
2. Find an order and change status to "delivered"

**Option 2: Create new test order via API**
```javascript
// Run in browser console on web app
await fetch('/api/orders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    items: [{ product_id: 'PRODUCT_UUID', quantity: 1 }],
    total_amount: 99.99
  })
});
```

#### C. Test Customer Return Flow

**Test Steps:**
1. ✅ **Access Returns Page**
   - Navigate to: http://localhost:3000/account/returns
   - Should see "No returns found" (initially)
   - Click "View Your Orders"

2. ✅ **Initiate Return**
   - Go to http://localhost:3000/account/returns/new
   - Select a delivered order (must be delivered within 30 days)
   - Select items to return
   - Choose reason (e.g., "Wrong Size")
   - Add comments (optional)
   - Click "Submit Return Request"

3. ✅ **View Return Details**
   - Should redirect to return details page
   - Verify return tracking number is displayed
   - Check status shows "Requested"
   - Timeline should show first step active

4. ✅ **Verify Returns List**
   - Go back to `/account/returns`
   - New return should appear in list
   - Test status filters (Requested, Approved, etc.)

**Expected Results:**
- ✅ Return created successfully
- ✅ Return tracking number generated (format: RET-timestamp-CODE)
- ✅ Order status changed to "return_requested"
- ✅ Return appears in customer's returns list

#### D. Test Admin Return Management

**Test Steps:**
1. ✅ **Access Admin Returns Dashboard**
   - Navigate to: http://localhost:3001/returns
   - Should see stats cards (Requested, Approved, etc.)
   - New return should appear in table

2. ✅ **Manage Return**
   - Click "Manage" on a return
   - Should see return details page
   - Test form fields:
     - Change status to "Approved"
     - Add return tracking number
     - Set refund amount
     - Add admin notes
   - Click "Update Return"

3. ✅ **Quick Actions**
   - Test "Approve Return" button
   - Test "Reject Return" button
   - Test "Mark as Completed" button

4. ✅ **Verify Status Updates**
   - Customer return details should reflect changes
   - Timeline should update
   - Refund information should display

**Expected Results:**
- ✅ Admin can view all returns
- ✅ Stats update correctly
- ✅ Status changes persist
- ✅ Customer sees updated status

---

### 2. Abandoned Cart Recovery

#### A. Test Cart Tracking

**Run in browser console:**
```javascript
// Simulate adding items to cart
const cartData = [
  { product_id: 'PRODUCT_UUID_1', quantity: 2, price: 29.99 },
  { product_id: 'PRODUCT_UUID_2', quantity: 1, price: 49.99 }
];

// Save to localStorage
localStorage.setItem('cart', JSON.stringify(cartData));

// Track activity (this would normally happen automatically)
await fetch('/api/abandoned-carts/track', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ cart_data: cartData })
});
```

#### B. Test Abandonment Detection

**Manual Trigger:**
```bash
curl -X POST http://localhost:3000/api/abandoned-carts/detect
```

**Verify in Supabase:**
```sql
SELECT * FROM abandoned_carts WHERE is_abandoned = true;
```

#### C. Test Recovery Email System

**Manual Trigger:**
```bash
curl -X POST http://localhost:3000/api/abandoned-carts/send-recovery
```

**Check Resend Dashboard:**
1. Go to https://resend.com/emails
2. Look for abandoned cart emails
3. Verify email content and discount codes

#### D. Test Cart Restoration

**Test Steps:**
1. ✅ **Get Restoration Link**
   - Check abandoned_carts table for a cart ID
   - Construct URL: http://localhost:3000/cart/restore/CART_ID
   - If discount code exists, add: ?code=COMEBACK10-XXXXX

2. ✅ **Test Restoration**
   - Open restoration URL
   - Should see "Restoring Your Cart" loading state
   - Should show success message
   - Discount code should display (if provided)
   - Click "View Cart"
   - Cart should have restored items

**Expected Results:**
- ✅ Cart items restored to localStorage
- ✅ Discount code applied (if provided)
- ✅ Redirect to cart page works
- ✅ Success message displays

#### E. Test Analytics Dashboard

**Test Steps:**
1. ✅ **Access Dashboard**
   - Navigate to: http://localhost:3001/abandoned-carts
   - Should see 4 metric cards:
     - Total Abandoned
     - Recovered
     - Recovery Rate
     - Potential Revenue

2. ✅ **Verify Email Performance**
   - Email recovery section should show:
     - Stage 1 count and progress bar
     - Stage 2 count and progress bar
     - Stage 3 count and progress bar

3. ✅ **Check Recent Carts Table**
   - Should list recent abandoned carts
   - Display: abandoned date, items, value, email stage, discount code

**Expected Results:**
- ✅ Stats calculate correctly
- ✅ Charts render properly
- ✅ Recent carts table populated

---

### 3. Push Notifications

#### A. Verify Service Worker

**Test Steps:**
1. ✅ **Check SW File**
   - Navigate to: http://localhost:3000/sw.js
   - Should see JavaScript code (not 404)

2. ✅ **Register Service Worker**
   - Open browser DevTools → Console
   - Run:
   ```javascript
   if ('serviceWorker' in navigator) {
     navigator.serviceWorker.register('/sw.js')
       .then(reg => console.log('SW registered:', reg))
       .catch(err => console.error('SW registration failed:', err));
   }
   ```

3. ✅ **Verify Registration**
   - DevTools → Application → Service Workers
   - Should see sw.js registered and activated

**Expected Results:**
- ✅ Service worker file accessible
- ✅ SW registers successfully
- ✅ SW shows as activated

#### B. Test Notification Permission

**Test Steps:**
1. ✅ **Request Permission**
   ```javascript
   Notification.requestPermission()
     .then(permission => console.log('Permission:', permission));
   ```

2. ✅ **Grant Permission**
   - Browser should show permission prompt
   - Click "Allow"
   - Console should log: "Permission: granted"

**Expected Results:**
- ✅ Permission prompt appears
- ✅ Permission granted successfully

#### C. Test Push Subscription

**Test Steps:**
1. ✅ **Subscribe to Push**
   ```javascript
   // Get service worker registration
   const reg = await navigator.serviceWorker.ready;

   // Subscribe
   const subscription = await reg.pushManager.subscribe({
     userVisibleOnly: true,
     applicationServerKey: 'YOUR_VAPID_PUBLIC_KEY'
   });

   // Send to backend
   await fetch('/api/notifications/subscribe', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify(subscription)
   });
   ```

2. ✅ **Verify in Database**
   ```sql
   SELECT * FROM push_subscriptions;
   ```

**Expected Results:**
- ✅ Subscription created
- ✅ Stored in database
- ✅ Associated with user

#### D. Test Sending Notifications (Admin)

**Test Steps:**
1. ✅ **Send Test Notification**
   - This requires admin API access
   - Run with admin auth token:
   ```bash
   curl -X POST http://localhost:3000/api/notifications/send \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer ADMIN_TOKEN" \
     -d '{
       "title": "Test Notification",
       "message": "This is a test push notification!",
       "type": "promotional",
       "url": "/products"
     }'
   ```

2. ✅ **Check Browser**
   - Notification should appear
   - Click notification
   - Should navigate to specified URL

**Expected Results:**
- ✅ Notification sent successfully
- ✅ Appears in browser
- ✅ Click action works

---

### 4. Trending Products

#### A. Test Activity Tracking

**Test Steps:**
1. ✅ **Track Product View**
   ```javascript
   // Track a product view
   await fetch('/api/products/activity', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({
       product_id: 'PRODUCT_UUID',
       activity_type: 'view'
     })
   });
   ```

2. ✅ **Track Cart Add**
   ```javascript
   await fetch('/api/products/activity', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({
       product_id: 'PRODUCT_UUID',
       activity_type: 'add_to_cart'
     })
   });
   ```

3. ✅ **Verify in Database**
   ```sql
   SELECT * FROM trending_activity
   ORDER BY created_at DESC
   LIMIT 10;
   ```

**Expected Results:**
- ✅ Activities tracked
- ✅ Stored with timestamps
- ✅ Session IDs captured

#### B. Test Trending Score

**Test Steps:**
1. ✅ **Get Trending Products**
   - Navigate to: http://localhost:3000/api/products/trending
   - Should return JSON with products
   - Each product should have trending_score

2. ✅ **Verify Score Calculation**
   ```sql
   SELECT
     id,
     name,
     view_count,
     add_to_cart_count,
     purchase_count,
     (view_count * 1 + add_to_cart_count * 3 + purchase_count * 5) as score
   FROM products
   WHERE is_active = true
   ORDER BY score DESC
   LIMIT 10;
   ```

**Expected Results:**
- ✅ Products ordered by score
- ✅ Score reflects activity weights
- ✅ Only active products shown

#### C. Test Viewer Counter

**Test Steps:**
1. ✅ **Track Multiple Views**
   - Open product page in 3 different browser tabs
   - Each should track a view

2. ✅ **Check Viewer Count**
   - API: http://localhost:3000/api/products/PRODUCT_UUID/viewers
   - Should return count of unique viewers in last 5 minutes

**Expected Results:**
- ✅ Counts unique sessions
- ✅ Updates in real-time
- ✅ 5-minute window works

#### D. Test Trending Page UI

**Test Steps:**
1. ✅ **Access Trending Page**
   - Navigate to: http://localhost:3000/trending
   - Should see "Trending Now" header
   - Live update indicator should be pulsing

2. ✅ **Verify Product Display**
   - Products should have:
     - Trending badge (#1, #2, #3, etc.)
     - Product images
     - Prices (with sale price if applicable)
     - Viewer count ("X viewing now")
     - "View Details" button

3. ✅ **Test Auto-Refresh**
   - Wait 30 seconds
   - Page should refresh products automatically

4. ✅ **Test Social Proof**
   - Viewer counts should update every 10 seconds
   - Badges should show trending rank

**Expected Results:**
- ✅ Page loads all trending products
- ✅ Auto-refresh works
- ✅ Viewer counts update
- ✅ Click navigates to product

---

## 🔗 Integration Testing

### Test Complete User Journeys

#### Journey 1: Return a Product
1. Customer logs in
2. Views order history
3. Initiates return
4. Receives return confirmation
5. Admin approves return
6. Customer sees approval
7. Admin processes refund

#### Journey 2: Recover Abandoned Cart
1. Customer adds items to cart
2. Leaves site (30+ min)
3. Cart marked as abandoned
4. Customer receives email (1 hour)
5. Clicks restoration link
6. Cart restored with items
7. Completes checkout

#### Journey 3: Trending Product Discovery
1. Customer browses homepage
2. Clicks "Trending" link
3. Sees live trending feed
4. Notices viewer counter
5. Clicks trending product
6. Product view tracked
7. Adds to cart
8. Cart add tracked

---

## ✅ Testing Checklist

### Database
- [ ] Migrations ran successfully
- [ ] All new columns exist
- [ ] All new tables created
- [ ] Functions created (increment_product_counter, get_trending_products)
- [ ] Indexes created

### Returns & Refunds
- [ ] Customer can view returns list
- [ ] Customer can submit return request
- [ ] Return tracking number generated
- [ ] Return details page works
- [ ] Admin can view all returns
- [ ] Admin can approve/reject returns
- [ ] Admin can process refunds
- [ ] Status updates reflect correctly

### Abandoned Cart Recovery
- [ ] Cart activity tracked
- [ ] Abandonment detected after 30 min
- [ ] Recovery emails sent (Stage 1, 2, 3)
- [ ] Discount codes generated
- [ ] Cart restoration works
- [ ] Analytics dashboard shows stats
- [ ] Email performance tracked

### Push Notifications
- [ ] Service worker registered
- [ ] Permission requested
- [ ] Subscription stored
- [ ] Notifications sent successfully
- [ ] Notification clicks work
- [ ] Admin can send bulk notifications

### Trending Products
- [ ] Activity tracking works (view, cart, purchase)
- [ ] Trending score calculated correctly
- [ ] Viewer counter works
- [ ] Trending page loads
- [ ] Products ranked properly
- [ ] Auto-refresh works (30 sec)
- [ ] Viewer counts update (10 sec)

### UI/UX
- [ ] All pages responsive
- [ ] Loading states work
- [ ] Error messages display
- [ ] Success messages show
- [ ] Navigation works
- [ ] Forms validate properly

---

## 🐛 Common Issues & Fixes

### Issue: Service Worker Not Registering
**Fix:**
- Ensure running on localhost (not file://)
- Check browser DevTools Console for errors
- Verify sw.js is in public folder
- Try hard refresh (Ctrl+Shift+R)

### Issue: Push Notifications Not Appearing
**Fix:**
- Check notification permission granted
- Verify VAPID keys in .env
- Ensure HTTPS in production (localhost OK for dev)
- Check browser DevTools → Application → Notifications

### Issue: Database Functions Not Found
**Fix:**
- Re-run DATABASE_MIGRATIONS.sql
- Check Supabase logs for errors
- Verify SQL syntax
- Ensure proper permissions

### Issue: Trending Products Empty
**Fix:**
- Need activity data first
- Track some views/carts manually
- Update product counters
- Check products are active

### Issue: Email Not Sending
**Fix:**
- Verify RESEND_API_KEY in .env
- Check Resend dashboard for errors
- Ensure FROM_EMAIL is verified domain
- Check email service rate limits

---

## 📊 Performance Benchmarks

### Expected Load Times
- Trending Page: < 2 seconds
- Returns List: < 1 second
- Cart Restoration: < 1 second
- Analytics Dashboard: < 2 seconds

### API Response Times
- Activity Tracking: < 100ms
- Trending Products: < 500ms
- Viewer Count: < 100ms
- Return Creation: < 300ms

---

## 🎉 Testing Complete!

Once all checkboxes are checked, your platform is fully tested and ready for production!

**Next Steps:**
1. Review test results
2. Fix any issues found
3. Deploy to staging
4. Run tests again on staging
5. Deploy to production

---

**Happy Testing! 🚀**
