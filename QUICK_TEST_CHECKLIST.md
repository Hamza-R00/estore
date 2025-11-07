# ⚡ Quick Test Checklist

Use this checklist for rapid testing of all new features.

---

## 🚀 Before You Start

**1. Ensure services are running:**
```bash
# Terminal 1 - Web App
cd apps/web && npm run dev

# Terminal 2 - Admin App
cd apps/admin && npm run dev
```

**2. Run automated test:**
```bash
node scripts/test-new-features.js
```

---

## ✅ Quick Manual Tests (15 minutes)

### Test 1: Trending Products (2 min)

1. Open: http://localhost:3000/trending
2. ✅ Page loads with products
3. ✅ "Trending Now" header visible
4. ✅ Products have trending badges (#1, #2, etc.)
5. ✅ Live update indicator is pulsing
6. ✅ Click a product → navigates to detail page

**Pass/Fail:** _________

---

### Test 2: Returns System - Customer (5 min)

1. Open: http://localhost:3000/account/returns
2. ✅ Page loads (may show "no returns")
3. Click "View Your Orders"
4. Open: http://localhost:3000/account/returns/new
5. ✅ Select an order (if available)
6. ✅ Select items to return
7. ✅ Choose reason from dropdown
8. ✅ Submit return request
9. ✅ Redirects to return details
10. ✅ Return tracking number displays

**Pass/Fail:** _________

---

### Test 3: Returns Management - Admin (3 min)

1. Open: http://localhost:3001/returns
2. ✅ Stats cards display (Requested, Approved, etc.)
3. ✅ Returns table shows data
4. Click "Manage" on a return
5. ✅ Return details page loads
6. ✅ Can change status
7. ✅ Can add tracking number
8. ✅ Can set refund amount
9. Click "Update Return"
10. ✅ Changes saved successfully

**Pass/Fail:** _________

---

### Test 4: Abandoned Cart Analytics (2 min)

1. Open: http://localhost:3001/abandoned-carts
2. ✅ Dashboard loads with 4 metric cards
3. ✅ Email performance section visible
4. ✅ Progress bars render
5. ✅ Recent carts table displays
6. ✅ Stats calculate correctly

**Pass/Fail:** _________

---

### Test 5: Push Notifications (3 min)

**Browser Console Test:**

1. Open: http://localhost:3000
2. Press F12 → Console
3. Run:
```javascript
// Check if service worker API exists
console.log('SW supported:', 'serviceWorker' in navigator);
console.log('Push supported:', 'PushManager' in window);
console.log('Notifications supported:', 'Notification' in window);

// Register service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(reg => console.log('✅ SW Registered:', reg))
    .catch(err => console.error('❌ SW Failed:', err));
}

// Request permission
Notification.requestPermission()
  .then(perm => console.log('Permission:', perm));
```

4. ✅ All APIs supported
5. ✅ Service worker registers
6. ✅ Permission granted

**Pass/Fail:** _________

---

## 🔧 API Quick Tests

### Test APIs with Browser Console

**Open any page and press F12 → Console:**

```javascript
// Test 1: Trending Products API
fetch('/api/products/trending?limit=5')
  .then(r => r.json())
  .then(d => console.log('✅ Trending:', d.products?.length, 'products'))
  .catch(e => console.error('❌ Trending failed:', e));

// Test 2: Abandoned Cart Detection
fetch('/api/abandoned-carts/detect', { method: 'POST' })
  .then(r => r.json())
  .then(d => console.log('✅ Detection:', d))
  .catch(e => console.error('❌ Detection failed:', e));

// Test 3: Service Worker File
fetch('/sw.js')
  .then(r => r.text())
  .then(t => console.log('✅ SW file:', t.length, 'bytes'))
  .catch(e => console.error('❌ SW file missing:', e));

// Test 4: Activity Tracking (replace PRODUCT_UUID)
fetch('/api/products/activity', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    product_id: 'PRODUCT_UUID',
    activity_type: 'view'
  })
})
  .then(r => r.json())
  .then(d => console.log('✅ Activity tracked:', d))
  .catch(e => console.error('❌ Tracking failed:', e));
```

---

## 📊 Database Verification

**Run in Supabase SQL Editor:**

```sql
-- 1. Check return columns (should return ~11 rows)
SELECT column_name
FROM information_schema.columns
WHERE table_name = 'orders'
  AND column_name LIKE 'return_%';

-- 2. Check push_subscriptions table exists
SELECT COUNT(*) FROM push_subscriptions;

-- 3. Check database functions
SELECT routine_name
FROM information_schema.routines
WHERE routine_name IN (
  'increment_product_counter',
  'get_trending_products'
);

-- 4. Check trending_activity table
SELECT COUNT(*) FROM trending_activity;

-- 5. Check abandoned_carts table
SELECT COUNT(*) FROM abandoned_carts WHERE is_abandoned = true;
```

**Expected Results:**
- ✅ 11 return columns
- ✅ push_subscriptions table exists
- ✅ 2 functions found
- ✅ trending_activity has data
- ✅ abandoned_carts may be empty (normal)

---

## 🎯 Feature Completion Checklist

Mark completed features:

### Core Features (Already Done)
- [x] Authentication
- [x] Product Catalog
- [x] Shopping Cart
- [x] Checkout & Payments
- [x] Order Management
- [x] Email Notifications
- [x] Reviews & Ratings
- [x] Wishlist
- [x] Account Portal
- [x] Admin Dashboard
- [x] Analytics

### New Features (Just Implemented)
- [ ] **Returns & Refunds** - Customer can request, Admin can manage
- [ ] **Abandoned Cart Recovery** - 3-stage email automation
- [ ] **Push Notifications** - Service worker + browser notifications
- [ ] **Trending Products** - Live feed with viewer counts
- [ ] **Cart Restoration** - One-click cart recovery from email

---

## 🐛 Common Issues & Quick Fixes

### Issue: "Service Worker registration failed"
**Fix:**
- Ensure `sw.js` is in `apps/web/public/` folder
- Hard refresh: Ctrl+Shift+R
- Check console for specific error

### Issue: "Trending page shows no products"
**Fix:**
- Run: `node scripts/seed-products.js`
- Track some product views manually
- Check products are `is_active = true`

### Issue: "Push notifications not working"
**Fix:**
- Check VAPID keys in `.env.local`
- Ensure notification permission granted
- Test on localhost (production needs HTTPS)

### Issue: "Returns page shows error"
**Fix:**
- Run `DATABASE_MIGRATIONS.sql` in Supabase
- Check order has `status = 'delivered'`
- Verify order is within 30-day window

---

## 📈 Success Criteria

**All features working if:**
- ✅ Trending page loads with products
- ✅ Can create return request
- ✅ Admin can manage returns
- ✅ Service worker registered
- ✅ Abandoned cart detection runs
- ✅ Analytics dashboard displays data
- ✅ All API endpoints respond (200 or 401)

---

## 🎉 Testing Complete!

**When all checkmarks are done:**
1. Review `TESTING_GUIDE.md` for comprehensive tests
2. Test on different browsers
3. Test responsive design (mobile)
4. Verify email sending (check Resend dashboard)
5. Ready for staging deployment!

---

## 📞 Need Help?

- **Full Testing Guide:** `TESTING_GUIDE.md`
- **Setup Guide:** `SETUP_GUIDE.md`
- **Database Setup:** `DATABASE_MIGRATIONS.sql`
- **Technical Docs:** `FINAL_IMPLEMENTATION_REPORT.md`

---

**Total Quick Test Time: ~15 minutes**

**Status:** _____________ (Pass/Fail)

**Notes:**
_____________________________________________
_____________________________________________
_____________________________________________
