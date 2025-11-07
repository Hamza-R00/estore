# AI-Powered E-Commerce Platform - Product Requirements Document (PRD)

**Part 3 of 4: Personalization Epics**

---

## Epic Overview

This document contains epics focused on personalization and customer engagement through AI-powered recommendations, abandoned cart recovery, loyalty programs, wishlists, and dynamic discounts.

**Epics in this file:**
6. AI Product Recommendations
7. Abandoned Cart Recovery
8. Loyalty Rewards Program
9. Smart Wishlist
10. Smart Discounts Engine

---

## Epic 6: AI Product Recommendations

**Goal:** Implement an AI-powered recommendation engine that suggests relevant products based on browsing behavior, purchase history, and collaborative filtering. This epic aims to drive 35%+ of orders through personalized recommendations and increase average order value.

### Story 6.1: Recommendation Data Collection and Tracking

**As a** system,
**I want** to track customer browsing behavior and purchase patterns,
**so that** the recommendation algorithm has data to generate personalized suggestions.

**Acceptance Criteria:**

1. Event tracking implemented for: product views, add to cart, purchases, wishlist adds, search queries
2. Events stored in database table `customer_events` with user_id, event_type, product_id, timestamp
3. Anonymous users tracked via session ID (converted to user_id upon registration)
4. Product affinity matrix calculated from co-purchase data (products bought together)
5. Category preferences inferred from browsing history
6. Data retention policy: 12 months of event data for analysis
7. Privacy compliance: customers can opt-out of behavior tracking in settings
8. Real-time event processing using Supabase Edge Functions

### Story 6.2: Collaborative Filtering Algorithm

**As a** customer,
**I want** to see products that similar customers purchased,
**so that** I discover items I'm likely to enjoy.

**Acceptance Criteria:**

1. Collaborative filtering algorithm implemented (item-based or user-based)
2. "Customers also bought" section on product detail pages (4-6 products)
3. Recommendations based on co-purchase patterns from order data
4. Fallback to popular products in same category if insufficient data
5. Recommendations exclude products already purchased by customer
6. Algorithm runs nightly to update recommendation cache
7. Recommendation quality metric tracked (click-through rate, conversion rate)
8. Edge Function API endpoint: GET /recommendations?product_id=X&user_id=Y

### Story 6.3: Personalized Homepage Recommendations

**As a** customer,
**I want** to see a personalized homepage with products tailored to my interests,
**so that** I discover relevant items quickly.

**Acceptance Criteria:**

1. Homepage displays "Recommended for You" section (logged-in users)
2. Recommendations based on browsing history, past purchases, and wishlist items
3. Section shows 8-12 products in responsive grid
4. New customers see trending products or best-sellers (cold start problem)
5. Recommendations refresh daily based on latest activity
6. "Inspired by your recent views" section shows products similar to recently viewed items
7. A/B testing framework to measure homepage layout effectiveness
8. Anonymous users see generic "Popular Products" instead

### Story 6.4: Search-Based Recommendations

**As a** customer,
**I want** to see relevant product suggestions when I search,
**so that** I find what I'm looking for faster.

**Acceptance Criteria:**

1. Search results page includes "You might also like" section below results
2. Recommendations based on search query keywords and customer profile
3. Autocomplete search suggests products, categories, and brands
4. "Trending searches" displayed when search bar is focused
5. Search queries logged for analytics and recommendation improvement
6. Typo correction and synonym handling in search (via Algolia)
7. Search results prioritized by relevance score + personalization factor

### Story 6.5: Email Recommendation Campaigns

**As a** customer,
**I want** to receive personalized product recommendations via email,
**so that** I stay engaged and discover new products.

**Acceptance Criteria:**

1. Weekly recommendation email sent to opted-in customers
2. Email content personalized with "Recommended for You" product grid (4-6 products)
3. Email includes "Based on your recent activity" context
4. Recommendations exclude recently purchased items
5. Email template responsive (mobile-friendly)
6. Click tracking on recommendation links for attribution
7. Unsubscribe link and preference center in footer
8. Send time optimization (deliver during customer's most active time - future)

### Story 6.6: Recommendation Performance Dashboard

**As an** admin,
**I want** to monitor recommendation engine performance and impact on revenue,
**so that** I can optimize the algorithm and prove ROI.

**Acceptance Criteria:**

1. Admin dashboard displays recommendation metrics: impressions, clicks, conversions, revenue
2. Click-through rate (CTR) and conversion rate per recommendation type (homepage, PDP, email)
3. Percentage of orders containing recommended products (target: 35%+)
4. Average order value comparison: orders with vs. without recommended items
5. Top performing product pairs (products frequently bought together)
6. Recommendation coverage: % of products being recommended
7. A/B test results dashboard (if testing different algorithms)
8. Export metrics to CSV for executive reporting

---

## Epic 7: Abandoned Cart Recovery

**Goal:** Build an automated abandoned cart recovery system that detects cart abandonment, sends personalized email campaigns with dynamic discounts, and provides one-click cart restoration. This epic aims to recover 25%+ of abandoned carts and increase conversion rates.

### Story 7.1: Abandoned Cart Detection and Tracking

**As a** system,
**I want** to automatically detect when a customer abandons their cart,
**so that** I can trigger recovery campaigns.

**Acceptance Criteria:**

1. Cart considered abandoned after 30 minutes of inactivity with items in cart
2. Abandoned cart event logged in database with cart contents, user_id, timestamp
3. Only carts with authenticated users tracked (need email for recovery)
4. Cart value and item count stored for segmentation
5. Abandoned cart dashboard shows: total abandoned carts, total value, recovery rate
6. Abandoned carts auto-deleted after 30 days if not recovered
7. Database webhook triggers Edge Function to schedule recovery emails

### Story 7.2: Abandoned Cart Email Sequence

**As a** customer,
**I want** to receive reminders about items left in my cart,
**so that** I complete my purchase if I forgot or got distracted.

**Acceptance Criteria:**

1. Email sequence with 3 emails sent over 7 days:
   - Email 1: 1 hour after abandonment - "You left items in your cart"
   - Email 2: 24 hours after abandonment - "Still interested? Complete your order"
   - Email 3: 7 days after abandonment - "Last chance! Your cart expires soon"
2. Each email includes cart items with product images, names, prices
3. One-click "Complete Purchase" button that restores cart and directs to checkout
4. Email personalized with customer name
5. Emails sent via Resend/SendGrid with tracking pixels for open/click analytics
6. Email unsubscribe option (but keep transactional emails like order confirmations)
7. Sequence stops if customer completes purchase or empties cart

### Story 7.3: Dynamic Discount Offers in Recovery Emails

**As a** customer,
**I want** to receive special offers to incentivize completing my abandoned cart purchase,
**so that** I feel motivated to complete the order.

**Acceptance Criteria:**

1. Email 2 and 3 include discount offers based on cart value:
   - Cart $50-99: 10% off
   - Cart $100-199: 15% off
   - Cart $200+: 20% off
2. Unique discount code generated per customer (single-use, expires in 7 days)
3. Discount code automatically applied when clicking "Complete Purchase" link
4. Discount tracked in database (code, percentage, usage, expiration)
5. A/B testing framework to test discount percentages for optimal recovery rate
6. Admin can configure discount rules per cart value tier
7. Discount only applies to items in abandoned cart (not sitewide)

### Story 7.4: One-Click Cart Restoration

**As a** customer,
**I want** to restore my cart with one click from the recovery email,
**so that** I can quickly complete my purchase.

**Acceptance Criteria:**

1. Email links include signed token for cart restoration
2. Clicking "Complete Purchase" link:
   - Logs user in (if not already logged in)
   - Restores cart with exact items from abandonment
   - Applies discount code if included in email
   - Redirects to checkout page
3. Cart restoration works across devices (email opened on mobile, cart restored on desktop)
4. If items are out of stock, notify customer and offer alternatives
5. If prices changed, show updated prices and total
6. Restored cart data logged for attribution (recovered via email 1, 2, or 3)

### Story 7.5: Abandoned Cart Recovery Analytics

**As an** admin,
**I want** to track abandoned cart recovery performance and revenue,
**so that** I can optimize the recovery campaign.

**Acceptance Criteria:**

1. Admin dashboard displays:
   - Abandonment rate (% of carts abandoned)
   - Recovery rate (% of abandoned carts recovered)
   - Revenue recovered from abandoned carts
   - Email performance (open rate, click rate, conversion rate per email in sequence)
2. Cart abandonment segmented by cart value, user type (new vs. returning), device type
3. Most abandoned products identified (items frequently left in abandoned carts)
4. Time-to-recovery metric (how long after email customer completes purchase)
5. Discount ROI: revenue gained vs. discount cost
6. Trends over time (chart of abandonment and recovery rates)
7. Export data to CSV for executive reporting

---

## Epic 8: Loyalty Rewards Program

**Goal:** Implement a tiered loyalty program that rewards customers with points on purchases, provides member-exclusive benefits, and drives repeat purchase behavior. This epic aims to achieve 50%+ loyalty program enrollment within 6 months and increase customer lifetime value.

### Story 8.1: Loyalty Program Data Model and Configuration

**As an** admin,
**I want** to configure loyalty program rules (points earning, tier thresholds, rewards),
**so that** the program aligns with business goals.

**Acceptance Criteria:**

1. Database schema created: `loyalty_accounts` (user_id, points_balance, tier, tier_expiry)
2. `loyalty_transactions` table logs all point earn/redeem events
3. Three membership tiers defined: Bronze (default), Silver (>$500/year), Gold (>$2000/year)
4. Points earning rule: 1 point per $1 spent (configurable multiplier per tier)
5. Admin can configure tier thresholds, point values, and benefits per tier
6. Tier benefits defined:
   - Bronze: Standard points, early access to sales
   - Silver: 1.25x points, free shipping, birthday discount
   - Gold: 1.5x points, free shipping, priority support, exclusive products
7. Tier status reviewed quarterly based on trailing 12-month spend

### Story 8.2: Customer Loyalty Program Enrollment

**As a** customer,
**I want** to automatically enroll in the loyalty program,
**so that** I start earning rewards on my purchases.

**Acceptance Criteria:**

1. All registered customers automatically enrolled at Bronze tier
2. Loyalty account created upon user registration
3. Welcome email sent explaining program benefits and how to earn points
4. Loyalty status displayed in customer portal dashboard
5. Points balance and tier prominently shown (widget with icon)
6. "Learn More" link to loyalty program landing page with full details
7. Opt-out option available in account settings (customer can decline participation)

### Story 8.3: Points Earning on Purchases

**As a** customer,
**I want** to earn points automatically on every purchase,
**so that** I can redeem them for discounts.

**Acceptance Criteria:**

1. Points calculated on order total (excluding shipping, taxes, and discounts)
2. Points awarded upon order delivery (not at purchase to account for returns)
3. Loyalty transaction created logging points earned, order_id, timestamp
4. Points balance updated in `loyalty_accounts` table
5. Order confirmation email shows points earned: "You earned 50 points on this order!"
6. Points earning visible at checkout: "Complete this order to earn 50 points"
7. Tier multiplier applied automatically (Silver: 1.25x, Gold: 1.5x)
8. Bonus point promotions supported (e.g., double points weekends)

### Story 8.4: Points Redemption at Checkout

**As a** customer,
**I want** to redeem my loyalty points for discounts at checkout,
**so that** I save money on my purchases.

**Acceptance Criteria:**

1. Checkout page displays available points balance
2. "Use Points" toggle allows customer to apply points to order
3. Conversion rate: 100 points = $1 discount
4. Maximum redemption limit per order (e.g., up to 50% of order total)
5. Points deducted from balance immediately upon order completion
6. Loyalty transaction logged for redemption (negative points value)
7. Order summary shows points redeemed and discount applied
8. Refund policy: if order is returned, points are refunded to account

### Story 8.5: Tier Progression and Member Benefits

**As a** customer,
**I want** to see my tier status, progress toward next tier, and exclusive benefits,
**so that** I'm motivated to shop more and unlock rewards.

**Acceptance Criteria:**

1. Loyalty page in customer portal shows current tier with badge icon
2. Progress bar displays spend toward next tier (e.g., "$250 more to reach Silver")
3. Tier benefits listed per level with checkmarks for unlocked benefits
4. Auto-upgrade when customer reaches tier threshold (email notification sent)
5. Auto-downgrade at tier expiry if spend threshold not maintained (grace period email warning)
6. Tier-exclusive benefits enforced:
   - Early access to sales: 24-hour early access link sent via email
   - Free shipping: automatically applied at checkout for Silver/Gold
   - Birthday discount: auto-generated coupon code sent on birthday month
7. Tier status badge displayed on profile and in customer portal

### Story 8.6: Loyalty Program Analytics and Performance

**As an** admin,
**I want** to track loyalty program enrollment, engagement, and impact on revenue,
**so that** I can measure program ROI.

**Acceptance Criteria:**

1. Admin dashboard displays:
   - Total loyalty members (enrollment rate %)
   - Members per tier (Bronze/Silver/Gold breakdown)
   - Points issued vs. redeemed (liability tracking)
   - Average points balance per customer
   - Repeat purchase rate for loyalty members vs. non-members
2. Customer lifetime value (LTV) comparison: loyalty members vs. non-members
3. Revenue from loyalty members (% of total revenue)
4. Most active loyalty members leaderboard (top spenders)
5. Tier churn rate (% of members downgrading)
6. Trend charts: enrollment over time, points issued/redeemed over time
7. Export loyalty data to CSV for financial reporting

---

## Epic 9: Smart Wishlist

**Goal:** Build an intelligent wishlist feature that allows customers to save products, receive price drop and back-in-stock notifications, and share wishlists with others. This epic enhances customer engagement and provides signals for demand forecasting.

### Story 9.1: Wishlist Creation and Management

**As a** customer,
**I want** to add products to my wishlist and organize them,
**so that** I can save items for future purchase.

**Acceptance Criteria:**

1. "Add to Wishlist" heart icon button on product cards and detail pages
2. Clicking heart adds product to default wishlist and shows filled heart (visual feedback)
3. Wishlist page displays all saved items in grid layout with product images, names, prices
4. Remove from wishlist button (heart icon or X button)
5. Multiple wishlists support: customer can create named lists (e.g., "Birthday Ideas", "Holiday Shopping")
6. Move items between wishlists (drag-and-drop or dropdown selector)
7. Wishlist items sorted by date added (most recent first), with sort options
8. Quick add to cart button on wishlist items
9. Mobile-optimized wishlist view (swipe to delete)

### Story 9.2: Price Drop Notifications

**As a** customer,
**I want** to receive alerts when wishlisted items go on sale,
**so that** I can buy them at a lower price.

**Acceptance Criteria:**

1. Price tracking enabled automatically for all wishlisted items
2. Nightly cron job checks for price changes on wishlisted products
3. Email notification sent when price drops by >5% or more
4. Email includes: product image, old price (strikethrough), new price, savings amount, "Shop Now" button
5. Notification sent only once per price drop (not repeated daily)
6. Price history chart displayed on product detail page (optional future enhancement)
7. Customer can opt-out of price drop emails in notification preferences
8. Push notification support (if PWA installed)

### Story 9.3: Back-in-Stock Alerts

**As a** customer,
**I want** to be notified when an out-of-stock wishlisted product is available again,
**so that** I don't miss the opportunity to purchase it.

**Acceptance Criteria:**

1. Out-of-stock products on wishlist display "Notify Me" badge
2. When product stock quantity changes from 0 to >0, trigger back-in-stock notification
3. Email notification sent immediately when product restocks
4. Email includes product image, "Back in Stock!" headline, and "Shop Now" button
5. Notification sent to all customers who wishlisted that product
6. Notification preference (opt-in/opt-out) in account settings
7. SMS notification option (if customer provided phone number and opted in)
8. Inventory data from database `products.stock_quantity` field

### Story 9.4: Wishlist Sharing and Social Features

**As a** customer,
**I want** to share my wishlist with friends and family,
**so that** they can buy me gifts from my wishlist.

**Acceptance Criteria:**

1. "Share Wishlist" button generates unique shareable link
2. Link publicly accessible (no login required to view)
3. Shared wishlist displays: customer name, list name, product grid
4. Viewers can add items from shared wishlist to their own cart
5. Privacy settings: customer can set wishlist to public, unlisted (link only), or private
6. Purchased items marked as "Already Purchased" on shared wishlist (prevent duplicate gifts)
7. Copy link to clipboard button
8. Share via email or social media buttons (future enhancement)
9. Wishlist owner notified when someone purchases from their wishlist (optional setting)

### Story 9.5: Wishlist Analytics for Admin

**As an** admin,
**I want** to view wishlist trends and most-wishlisted products,
**so that** I can forecast demand and plan inventory.

**Acceptance Criteria:**

1. Admin dashboard displays:
   - Total active wishlists
   - Total items wishlisted
   - Most wishlisted products (top 20)
   - Wishlist-to-purchase conversion rate (% of wishlisted items eventually purchased)
2. Products with high wishlist count but low stock flagged for reorder
3. Wishlist activity trends over time (chart)
4. Price drop effectiveness: conversion rate after price drop emails
5. Back-in-stock alert effectiveness: conversion rate after restock emails
6. Export wishlist data to CSV for demand forecasting

---

## Epic 10: Smart Discounts Engine

**Goal:** Build a flexible discount system that supports automated rules, personalized coupon generation, flash sales, and A/B testing. This epic provides the tools to run effective promotions while measuring their impact on revenue and customer behavior.

### Story 10.1: Discount Rules Engine and Configuration

**As an** admin,
**I want** to create discount campaigns with flexible rules (cart value, user tiers, time-based),
**so that** I can run targeted promotions.

**Acceptance Criteria:**

1. Database schema for `discount_campaigns` (name, type, rules, start_date, end_date, active)
2. Admin UI to create/edit discount campaigns
3. Discount types supported:
   - Percentage off (e.g., 20% off)
   - Fixed amount off (e.g., $10 off)
   - Free shipping
   - Buy X Get Y (e.g., Buy 2 Get 1 Free)
4. Rule conditions:
   - Minimum cart value (e.g., $50 minimum)
   - User tier (e.g., Gold members only)
   - Product category/SKU (e.g., specific products on sale)
   - Time-based (e.g., weekend only, flash sale hours)
5. Stackability settings (can discounts combine or are they mutually exclusive?)
6. Usage limits: total uses, per-customer uses
7. Priority/ranking (which discount applies if multiple are eligible)

### Story 10.2: Personalized Coupon Code Generation

**As an** admin,
**I want** to generate unique coupon codes for targeted customers,
**so that** I can run personalized promotions.

**Acceptance Criteria:**

1. Bulk coupon code generation (e.g., generate 1000 unique codes)
2. Code format customizable (prefix + random string, e.g., "WELCOME-ABC123")
3. Assign codes to specific customers or customer segments (e.g., lapsed customers, high spenders)
4. Email distribution of personalized codes
5. Single-use vs. multi-use code configuration
6. Expiration date enforcement (codes auto-expire)
7. Coupon code redemption tracking (who used which code, when)
8. Prevent code sharing abuse (rate limiting, IP tracking)

### Story 10.3: Automatic Best Discount Application

**As a** customer,
**I want** the system to automatically apply the best available discount at checkout,
**so that** I always get the maximum savings without hunting for codes.

**Acceptance Criteria:**

1. Checkout page evaluates all eligible discounts for customer's cart
2. Best discount automatically applied (highest savings)
3. Discount breakdown displayed: "Discount Applied: 20% off ($15 savings)"
4. Customer can manually enter a different code if desired (overrides auto-discount)
5. If manual code is invalid/expired, clear error message shown
6. Discount removal option (X button next to applied discount)
7. Order summary shows original total, discount amount, and final total
8. Backend logic prevents discount stacking unless explicitly allowed

### Story 10.4: Flash Sales with Countdown Timers

**As a** customer,
**I want** to see flash sales with countdown timers,
**so that** I feel urgency to complete my purchase.

**Acceptance Criteria:**

1. Flash sale banner on homepage showing sale name, discount, and countdown timer
2. Timer displays: HH:MM:SS remaining until sale ends
3. Timer updates in real-time (JavaScript countdown)
4. Product cards display flash sale badge and discounted price
5. Sale ends automatically at specified time (server-side enforcement)
6. Limited inventory support: show "Only X items left at this price!"
7. Post-sale: products revert to regular price, flash sale badge removed
8. Admin can schedule flash sales in advance (set start and end times)

### Story 10.5: A/B Testing for Discount Strategies

**As an** admin,
**I want** to A/B test different discount strategies,
**so that** I can optimize promotions for maximum revenue.

**Acceptance Criteria:**

1. A/B test configuration interface in admin panel
2. Test variants: different discount percentages, different messaging, etc.
3. Traffic split: 50/50 or custom ratio (e.g., 70/30)
4. Users randomly assigned to variant A or B (persistent assignment via cookie/session)
5. Each variant tracked separately: conversions, revenue, average order value
6. Statistical significance calculator (p-value, confidence interval)
7. Winner declared when significance threshold reached
8. Ability to end test early and apply winning variant to 100% of users
9. Test results exported to CSV for reporting

### Story 10.6: Discount Performance Dashboard

**As an** admin,
**I want** to track discount campaign performance and ROI,
**so that** I can evaluate effectiveness and plan future promotions.

**Acceptance Criteria:**

1. Admin dashboard displays:
   - Active campaigns and their performance
   - Total discount revenue (revenue generated from discounted orders)
   - Discount cost (total discount amount given)
   - ROI calculation: (discount revenue - discount cost) / discount cost
   - Redemption rate (% of issued codes redeemed)
2. Per-campaign metrics: impressions, clicks, conversions, revenue
3. Customer acquisition cost (CAC) for discount-driven orders
4. Repeat purchase rate of discount customers (do they come back?)
5. Margin impact: gross margin with vs. without discounts
6. Top performing campaigns leaderboard
7. Export campaign data to CSV for executive reporting

---

**End of Part 3 of 4**

📄 **Previous:** [Part 2 - Core Features Epics](./02-core-features-epics.md)
📄 **Next:** [Part 4 - Engagement & Analytics Epics](./04-engagement-analytics-epics.md)
