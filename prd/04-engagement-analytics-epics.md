# AI-Powered E-Commerce Platform - Product Requirements Document (PRD)

**Part 4 of 4: Engagement & Analytics Epics + Next Steps**

---

## Epic Overview

This document contains the final epics focused on customer engagement through AI chatbot, WhatsApp integration, notifications, trending feed, and comprehensive analytics dashboard.

**Epics in this file:**
11. AI Chatbot & WhatsApp Integration
12. Smart Notifications System
13. Trending Now Feed
14. Custom Analytics Dashboard

---

## Epic 11: AI Chatbot & WhatsApp Integration

**Goal:** Deploy an AI-powered chatbot on the website and WhatsApp to handle customer inquiries, provide product recommendations, track orders, and process returns—aiming for 90%+ resolution rate without human escalation.

### Story 11.1: Web Chatbot Widget and UI

**As a** customer,
**I want** to access a chatbot on the website to get instant answers,
**so that** I don't have to wait for email support or search through FAQs.

**Acceptance Criteria:**

1. Chat widget appears as floating button in bottom-right corner of all pages
2. Widget displays unread message count badge
3. Clicking widget opens chat interface (slide-up panel on desktop, full-screen on mobile)
4. Chat interface shows conversation history (persisted across sessions)
5. Message input field with send button and typing indicator
6. Chatbot avatar and name displayed ("AI Assistant" or custom branding)
7. "Minimize" and "Close" buttons to hide chat without losing conversation
8. Widget customizable: color theme, position, initial message
9. Accessibility: keyboard navigation, screen reader support

### Story 11.2: OpenAI/Claude Integration for Conversational AI

**As a** system,
**I want** to integrate with OpenAI GPT-4 or Anthropic Claude API for natural language understanding,
**so that** the chatbot can answer questions intelligently.

**Acceptance Criteria:**

1. Supabase Edge Function handles chat messages and calls OpenAI/Claude API
2. System prompt pre-trains chatbot on:
   - FAQs (shipping policies, return policies, sizing, payment methods)
   - Product catalog knowledge (can answer product-specific questions)
   - Order tracking procedures (hand-off to self-service portal)
3. Conversation context maintained across messages (message history passed to API)
4. Response streaming for real-time typing effect (enhanced UX)
5. Rate limiting to prevent API abuse (max 50 messages per session)
6. Cost optimization: cache common responses to reduce API calls
7. Fallback to error message if API unavailable: "Sorry, I'm temporarily unavailable. Please try again later."

### Story 11.3: Chatbot Capabilities and Integrations

**As a** customer,
**I want** the chatbot to help me with common tasks like tracking orders and finding products,
**so that** I can self-serve without contacting support.

**Acceptance Criteria:**

1. **Product Search:** Chatbot can search products by keyword and return results with images/links
2. **Order Tracking:** Customer provides order number, chatbot fetches status from database and displays tracking info
3. **Return Initiation:** Chatbot guides customer through return process and provides link to self-service portal
4. **Size Recommendations:** Chatbot asks for measurements and provides size suggestion
5. **General FAQs:** Chatbot answers questions about shipping times, payment methods, policies
6. **Escalation to Human:** If chatbot can't answer (low confidence), offer "Chat with a human" button
7. **Proactive Suggestions:** Chatbot suggests helpful actions (e.g., "Would you like to track your recent order?")
8. **Multi-turn Conversations:** Chatbot remembers context from earlier in the conversation

### Story 11.4: Sentiment Detection and Escalation

**As a** customer service manager,
**I want** frustrated or urgent conversations escalated to human agents,
**so that** we don't lose customers due to chatbot limitations.

**Acceptance Criteria:**

1. Sentiment analysis on customer messages (positive, neutral, negative)
2. Negative sentiment triggers escalation prompt: "I sense you're frustrated. Would you like to speak with a human?"
3. Escalation button sends conversation transcript to human agent (via support ticket system or email)
4. Confidence score tracking: low confidence responses (< 70%) trigger escalation prompt
5. Keywords trigger escalation: "manager", "refund", "cancel order", "terrible"
6. Escalated conversations flagged in admin dashboard for review
7. Admin can review escalated chats to identify chatbot improvement opportunities

### Story 11.5: WhatsApp Business Integration

**As a** customer,
**I want** to interact with the store via WhatsApp,
**so that** I can get support through my preferred messaging app.

**Acceptance Criteria:**

1. WhatsApp Business API integrated via Twilio
2. Customers can message store's WhatsApp number to initiate conversation
3. Chatbot responds to WhatsApp messages using same AI backend (OpenAI/Claude)
4. Supported WhatsApp use cases:
   - Order status inquiries ("What's the status of order #12345?")
   - Product recommendations ("Show me blue sneakers under $100")
   - Return/exchange requests ("I want to return my order")
   - FAQs (shipping, sizing, policies)
5. Rich media support: send product images, carousels, buttons (WhatsApp templates)
6. WhatsApp conversation history synced to customer profile
7. Notifications sent via WhatsApp (order updates, shipping confirmations) if customer opted in
8. Opt-in flow: customer must initiate conversation or explicitly opt-in for marketing messages

### Story 11.6: Chatbot Analytics and Continuous Improvement

**As an** admin,
**I want** to monitor chatbot performance and identify improvement opportunities,
**so that** I can increase resolution rates and customer satisfaction.

**Acceptance Criteria:**

1. Admin dashboard displays chatbot metrics:
   - Total conversations
   - Resolution rate (% of conversations resolved without escalation)
   - Average conversation length (message count)
   - Customer satisfaction (CSAT survey after conversation)
   - Top topics/intents (what customers ask about most)
2. Conversation transcripts searchable and reviewable
3. Unanswered questions log (questions chatbot couldn't answer)
4. Response time metrics (average time for bot to respond)
5. API cost tracking (OpenAI/Claude API spend)
6. A/B testing: compare different system prompts or AI models
7. Feedback loop: admin can add new FAQs to improve chatbot knowledge base

---

## Epic 12: Smart Notifications System

**Goal:** Implement a multi-channel notification system (push, SMS, email) that sends personalized, timely alerts for order updates, deals, restocks, and promotions—while respecting user preferences and avoiding spam.

### Story 12.1: Notification Preferences and Consent Management

**As a** customer,
**I want** to control which notifications I receive and how I receive them,
**so that** I only get relevant updates.

**Acceptance Criteria:**

1. Notification preferences page in customer portal
2. Notification types listed with toggle switches:
   - Order updates (order placed, shipped, delivered)
   - Promotions and deals
   - Price drop alerts
   - Back-in-stock alerts
   - Loyalty program updates
3. Channel selection per notification type: Email, SMS, Push (checkboxes)
4. Global opt-out option (unsubscribe from all non-transactional notifications)
5. Transactional notifications (order confirmations, password resets) cannot be disabled
6. SMS opt-in requires phone number verification
7. Push notification opt-in requires browser permission (PWA)
8. Preferences saved to database (`notification_preferences` table)

### Story 12.2: Push Notifications for Web and Mobile

**As a** customer,
**I want** to receive push notifications on my device,
**so that** I stay updated even when I'm not on the website.

**Acceptance Criteria:**

1. Push notification subscription prompt displayed after user browses 3+ pages (non-intrusive timing)
2. Web Push API integrated (works on PWA and desktop browsers)
3. Service worker registered for background notification delivery
4. Notification payload includes: title, body, icon, click action URL
5. Clicking notification opens relevant page (e.g., order tracking, product page)
6. Notifications sent for:
   - Order shipped / delivered
   - Flash sale starts
   - Price drop on wishlisted item
   - Abandoned cart reminder
7. Notification frequency limits: max 3 marketing notifications per week
8. User can manage/revoke push permission in browser settings

### Story 12.3: SMS Notifications via Twilio

**As a** customer,
**I want** to receive SMS alerts for important order updates,
**so that** I don't miss critical information.

**Acceptance Criteria:**

1. Twilio SMS API integrated
2. Phone number collected during checkout (optional field)
3. SMS verification: send verification code to confirm phone number
4. SMS sent for:
   - Order confirmation (with order number and tracking link)
   - Shipping notification (with carrier and tracking number)
   - Delivery notification
   - Failed delivery attempt
5. SMS includes link to track order or manage delivery preferences
6. SMS unsubscribe: reply "STOP" to opt-out (Twilio handles this automatically)
7. SMS cost management: only high-priority transactional SMS in MVP (no marketing SMS initially)
8. International SMS support (if selling globally)

### Story 12.4: Personalized Email Notifications

**As a** customer,
**I want** to receive personalized email alerts tailored to my interests,
**so that** I discover relevant products and deals.

**Acceptance Criteria:**

1. Email notifications sent via Resend or SendGrid
2. Email types:
   - **Transactional:** Order confirmation, shipping, delivery, returns, password reset
   - **Marketing:** Abandoned cart, recommendations, flash sales, loyalty updates, price drops
3. Personalization tokens: customer name, product recommendations, recent activity
4. Responsive email templates (mobile-friendly)
5. Unsubscribe link in footer (preference center link)
6. Email open and click tracking for analytics
7. Send time optimization: deliver emails during customer's active hours (future enhancement)
8. A/B testing: test subject lines, email content for engagement

### Story 12.5: Restock Notification System

**As a** customer,
**I want** to be notified when an out-of-stock product I'm interested in is back in stock,
**so that** I don't miss the opportunity to buy it.

**Acceptance Criteria:**

1. "Notify Me" button on out-of-stock product pages
2. Modal collects email and optional phone number for notification
3. Notification triggered when product stock changes from 0 to >0
4. Email sent immediately to all customers who requested restock notification
5. SMS sent if customer opted in for SMS notifications
6. Push notification sent if customer has push enabled
7. Notification includes product image, "Back in Stock!" message, and "Shop Now" button
8. Notification list cleared after product restocks (only send once per restock event)
9. Admin can manually trigger restock notifications for specific products

### Story 12.6: Notification Analytics and Optimization

**As an** admin,
**I want** to track notification performance and optimize send strategies,
**so that** I maximize engagement and revenue.

**Acceptance Criteria:**

1. Admin dashboard displays notification metrics:
   - Delivery rate (% of notifications successfully delivered)
   - Open rate (email and push)
   - Click-through rate (CTR)
   - Conversion rate (notifications leading to purchases)
   - Unsubscribe rate
2. Performance breakdown by notification type (order updates, promotions, restocks, etc.)
3. Channel comparison: email vs. SMS vs. push effectiveness
4. A/B test results for notification content
5. Cost tracking: SMS costs (Twilio), email costs (SendGrid)
6. Frequency analysis: identify customers receiving too many notifications (spam risk)
7. Engagement trends over time (chart)
8. Export notification data to CSV for reporting

---

## Epic 13: Trending Now Feed

**Goal:** Build a real-time activity feed that displays what other customers are viewing, purchasing, and wishlisting—creating social proof and FOMO to drive conversions. This epic leverages Supabase Realtime for live updates.

### Story 13.1: Real-Time Activity Event Tracking

**As a** system,
**I want** to track customer activity in real-time,
**so that** the trending feed has fresh data to display.

**Acceptance Criteria:**

1. Activity events tracked: product views, add to cart, purchases, wishlist adds
2. Events published to Supabase Realtime channel (`trending_activity`)
3. Event payload includes: event_type, product_id, timestamp, location (city/state - anonymized)
4. Events stored temporarily (last 24 hours) in `trending_events` table
5. High-frequency products flagged as "trending" (algorithmic threshold: >X events in last hour)
6. Privacy: no personally identifiable information (PII) in events (anonymized user data)
7. Event aggregation: count events per product for ranking

### Story 13.2: Trending Feed Display on Homepage

**As a** customer,
**I want** to see what's trending on the homepage,
**so that** I discover popular products and feel confident in my choices.

**Acceptance Criteria:**

1. "Trending Now" section on homepage with product grid (8-12 products)
2. Trending badge displayed on product cards
3. Products sorted by trending score (event frequency in last 2 hours)
4. Feed updates every 15 minutes (Supabase Realtime subscription)
5. Smooth animations when new trending products appear
6. Section includes social proof text: "See what everyone's buying right now"
7. Mobile-optimized: horizontal scrollable carousel on small screens
8. Empty state: if no trending data, show "Popular Products" fallback

### Story 13.3: Live Activity Indicators on Product Pages

**As a** customer,
**I want** to see live activity on product detail pages,
**so that** I feel urgency and trust in the product's popularity.

**Acceptance Criteria:**

1. "X people are viewing this right now" indicator on PDP (updates in real-time)
2. "Recently purchased" badge if product was bought in last 30 minutes
3. "Added to Y wishlists today" count displayed
4. Live counter updates via Supabase Realtime (no page refresh needed)
5. Activity data aggregated from last hour (not cumulative)
6. Threshold logic: only show "X people viewing" if count >= 3 (avoid showing "1 person" which feels lonely)
7. Animation: subtle pulse effect when count increases
8. Privacy: counts are aggregated, no individual user info shown

### Story 13.4: Trending Products API and Caching

**As a** developer,
**I want** an efficient API to fetch trending products,
**so that** the trending feed loads quickly without overwhelming the database.

**Acceptance Criteria:**

1. Supabase Edge Function endpoint: `GET /api/trending`
2. Query parameters: `limit` (default: 12), `category` (optional filter)
3. Response includes: product_id, name, image, price, trending_score, view_count
4. Trending score calculated: weighted combination of views, purchases, wishlist adds in last 2 hours
5. Results cached for 15 minutes (Redis or Supabase edge caching)
6. Fallback to popular products (all-time best sellers) if trending data insufficient
7. Rate limiting: max 60 requests per minute per IP
8. Response time < 100ms (p95)

### Story 13.5: Trending Feed Widget for Product Listings

**As a** customer,
**I want** to see trending products within category listings,
**so that** I can filter by popularity when browsing.

**Acceptance Criteria:**

1. Product listing page (PLP) has "Trending" sort option
2. Selecting "Trending" sorts products by trending score (descending)
3. Trending badge displayed on trending products in listing
4. Filter by trending: checkbox filter to show only trending products
5. Trending within category (respects current category filter)
6. Mobile: trending sort available in sort dropdown
7. Combines well with other filters (price, size, etc.)

### Story 13.6: Trending Analytics for Admin

**As an** admin,
**I want** to view trending product analytics and activity patterns,
**so that** I can identify demand spikes and optimize inventory.

**Acceptance Criteria:**

1. Admin dashboard displays:
   - Current trending products (top 20) with trending score
   - Activity heatmap (which hours have highest activity)
   - Trending product history (which products were trending this week)
   - Category trends (which categories are trending)
2. Real-time activity feed (live stream of purchases, views)
3. Conversion rate of trending products (do trending products convert better?)
4. Inventory alerts: trending products with low stock flagged
5. Export trending data to CSV for demand forecasting
6. Trending feed A/B test results (does trending feed increase conversions?)

---

## Epic 14: Custom Analytics Dashboard

**Goal:** Build a comprehensive admin analytics dashboard that provides real-time business intelligence, customer behavior insights, product performance metrics, and AI-generated recommendations—empowering data-driven decision making.

### Story 14.1: Real-Time Sales Metrics Dashboard

**As an** admin,
**I want** to view key sales metrics in real-time,
**so that** I can monitor business performance at a glance.

**Acceptance Criteria:**

1. Dashboard homepage displays KPI widgets:
   - Today's revenue (real-time)
   - Today's orders (count)
   - Average order value (AOV)
   - Conversion rate (% of visitors who purchase)
   - Revenue vs. yesterday (% change indicator)
2. Revenue chart: line graph showing revenue over time (last 7 days, 30 days, 90 days, year)
3. Orders chart: bar graph showing order volume by day
4. Top products by revenue (top 10) with thumbnails
5. Top products by units sold (top 10)
6. Auto-refresh every 5 minutes or manual refresh button
7. Date range selector for all metrics
8. Export data to CSV or PDF report

### Story 14.2: Customer Behavior Analytics

**As an** admin,
**I want** to understand customer behavior patterns,
**so that** I can optimize the user experience and marketing strategies.

**Acceptance Criteria:**

1. Traffic sources breakdown (direct, organic search, paid ads, social, referrals)
2. Visitor funnel visualization: homepage → product page → add to cart → checkout → purchase
3. Drop-off rates at each funnel stage
4. Average session duration and pages per session
5. New vs. returning customer ratio
6. Geographic distribution (top countries/states) with map visualization
7. Device breakdown (mobile, tablet, desktop)
8. Browser and OS statistics
9. Peak traffic hours heatmap (by day and hour)
10. Integration with Google Analytics or Mixpanel for deep dive (optional)

### Story 14.3: Product Performance Metrics

**As an** admin,
**I want** to track performance of individual products and categories,
**so that** I can identify best sellers and underperformers.

**Acceptance Criteria:**

1. Product performance table with sortable columns:
   - Product name and image
   - Total revenue
   - Units sold
   - Views
   - Add-to-cart rate (% of viewers who add to cart)
   - Conversion rate (% of viewers who purchase)
   - Return rate
   - Average rating (from reviews)
2. Category performance comparison (revenue, units sold per category)
3. Inventory status (in stock, low stock, out of stock counts)
4. Product lifecycle analysis (new products, declining products, steady sellers)
5. Filters: date range, category, price range, stock status
6. Drill-down: click product to see detailed performance over time
7. Export product performance report to CSV

### Story 14.4: Cohort Analysis and Customer Retention

**As an** admin,
**I want** to analyze customer cohorts and retention rates,
**so that** I can measure customer lifetime value and loyalty.

**Acceptance Criteria:**

1. Cohort table: rows = customer acquisition month, columns = months since acquisition
2. Retention rates displayed as percentages (% of cohort who made repeat purchase)
3. Color-coded heatmap (green = high retention, red = low retention)
4. Customer lifetime value (LTV) calculation per cohort
5. Churn rate per cohort
6. Repeat purchase rate (% of customers who purchased 2+ times)
7. Time to second purchase (average days between first and second purchase)
8. Loyalty program impact: retention rate of loyalty members vs. non-members

### Story 14.5: AI-Generated Insights and Recommendations

**As an** admin,
**I want** to receive AI-powered insights and actionable recommendations,
**so that** I can make data-driven decisions without manual analysis.

**Acceptance Criteria:**

1. Insights widget on dashboard homepage displays 3-5 automated insights daily:
   - "Product X has 200% revenue increase this week – consider increasing inventory"
   - "Conversion rate dropped 15% on mobile – investigate UX issues"
   - "Abandoned cart rate is 70% – consider email recovery campaign"
   - "Top 3 customers spent $10K this month – send thank you gift"
2. Insights generated using rule-based logic + AI (OpenAI API for natural language generation)
3. Each insight includes:
   - Insight text (concise, actionable)
   - Severity indicator (high, medium, low priority)
   - Recommended action button (links to relevant page or action)
4. Insights personalized based on business priorities and historical data
5. Admin can dismiss insights or mark as "Actioned"
6. Insight history log (past insights and actions taken)

### Story 14.6: Advanced Reporting and Export

**As an** admin,
**I want** to generate custom reports and export data,
**so that** I can share insights with stakeholders and perform external analysis.

**Acceptance Criteria:**

1. Report builder interface:
   - Select metrics (revenue, orders, AOV, conversion rate, etc.)
   - Select dimensions (product, category, customer segment, date)
   - Select date range and grouping (daily, weekly, monthly)
2. Preview report table with data
3. Export options: CSV, Excel, PDF
4. Scheduled reports: auto-generate and email reports daily/weekly/monthly
5. Saved report templates (admin can save frequently used report configurations)
6. Email distribution: send reports to multiple recipients
7. Report library: access previously generated reports
8. API access: programmatic data export for integrations (future)

---

## Next Steps

### PRD Completion Checklist

Before handing off to architecture and development, ensure the following:

- ✅ All 14 epics defined with clear goals and user stories
- ✅ Acceptance criteria specified for each story (testable and unambiguous)
- ✅ Functional and non-functional requirements documented (80+ FRs, 40+ NFRs)
- ✅ UI/UX design goals established with accessibility targets
- ✅ Technical stack decisions documented (Next.js, Supabase, Turborepo)
- ✅ Testing strategy defined (unit, integration, e2e)
- ✅ Security and compliance requirements specified (RLS, GDPR, CCPA)
- ✅ Success metrics aligned with Project Brief goals

### Handoff Prompts

#### UX Expert Prompt

Hello! I'm handing off the **AI-Powered E-Commerce Platform PRD** for UX design. Please review the PRD (all 4 parts) and create:

1. **User Flow Diagrams** for critical journeys:
   - Customer: Browse → Add to Cart → Checkout → Order Confirmation
   - Customer: Find Size → Get Recommendation → Purchase
   - Customer: Initiate Return → Print Label → Track Refund
   - B2B: Bulk Order via CSV → Quote Generation → Approval → Purchase

2. **Wireframes** for core screens listed in "UI Design Goals" section (Part 1):
   - Homepage, PLP, PDP, Cart, Checkout, Customer Portal, Admin Dashboard
   - Focus on responsive design (mobile-first)

3. **Design System** using Tailwind CSS and shadcn/ui:
   - Component library with buttons, forms, cards, modals
   - Color palette, typography, spacing guidelines
   - Accessibility compliance (WCAG 2.1 AA)

4. **High-Fidelity Mockups** for Epic 1 (Foundation) and Epic 2 (Size Guide) to start.

**Deliverables:** Figma files, design system documentation, component library (Storybook)

**Timeline:** 2-3 weeks for initial design phase

**Questions?** Review the "User Interface Design Goals" section (Part 1) and reach out if any requirements need clarification.

---

#### Architect Prompt

Hello! I'm handing off the **AI-Powered E-Commerce Platform PRD** for technical architecture. Please review the PRD (all 4 parts) and create:

1. **System Architecture Document** covering:
   - High-level architecture diagram (Next.js on Vercel + Supabase backend)
   - Database schema (ER diagram) with all tables, relationships, RLS policies
   - API design (Supabase Edge Functions, Next.js API Routes)
   - Integration architecture (Stripe, OpenAI, Twilio, Algolia, etc.)
   - Data flow diagrams for key features (e.g., checkout, recommendations, chatbot)

2. **Technical Specifications** per epic:
   - Database tables and fields required
   - API endpoints (RESTful, parameters, responses)
   - Third-party service integrations
   - Security considerations (authentication, authorization, data protection)

3. **Development Roadmap**:
   - Sprint planning (2-week sprints)
   - Epic sequencing (recommended order: 1, 2, 3, 5, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14)
   - Dependencies between epics/stories
   - Milestones and deliverable dates

4. **Infrastructure & DevOps Plan**:
   - Environment setup (local, staging, production)
   - CI/CD pipeline (GitHub Actions)
   - Monitoring and logging strategy (Sentry, Vercel Analytics)
   - Deployment process

**Key Technical Assumptions** (from Part 1):
- Monorepo with Turborepo
- Next.js 14+ with App Router
- Supabase for backend (PostgreSQL, Auth, Storage, Edge Functions, Realtime)
- TypeScript strict mode
- Full testing pyramid (unit, integration, e2e)

**Deliverables:** Architecture document (Markdown or Notion), database schema (dbdiagram.io or Supabase dashboard), API documentation (OpenAPI spec), sprint roadmap

**Timeline:** 1-2 weeks for architecture phase

**Questions?** Review the "Technical Assumptions" section (Part 1) and "Epic Details" (Parts 2-4) for detailed requirements.

---

## Document Summary

This PRD defines a comprehensive AI-powered e-commerce platform with **15 core features** organized into **14 epics** and **100+ user stories**.

**Feature Breakdown:**
- **Core E-Commerce:** Product catalog, cart, checkout, admin panels (Epic 1)
- **Core Trio:** AI Size Guide, Self-Service Portal, Bulk Orders (Epics 2-4)
- **Engagement:** Reviews, AI Chatbot, WhatsApp, Notifications, Trending Feed (Epics 5, 11-13)
- **Personalization:** Recommendations, Abandoned Cart, Loyalty, Wishlist, Discounts (Epics 6-10)
- **Analytics:** Custom dashboard with AI insights (Epic 14)

**Success Metrics:**
- 70% support cost reduction
- 40% return rate reduction
- 35% AOV increase
- 25% cart recovery rate
- 50% loyalty enrollment
- 90% AI chatbot resolution rate
- Sub-2-second page loads
- 99.5% uptime

**Timeline:** 5-7 months MVP development, 6-8 months to launch

**Tech Stack:** Next.js 14, Supabase (PostgreSQL, Auth, Storage, Realtime, Edge Functions), TypeScript, Tailwind CSS, shadcn/ui, Stripe, OpenAI/Claude, Twilio, Algolia

---

**PRD Complete!** 🎉

**Document Version:** 1.0
**Last Updated:** 2025-11-03
**Author:** Business Analyst (Mary)
**Next Owners:** UX Expert, Solution Architect, Development Team

📄 **All Parts:**
- [Part 1 - Foundation and Overview](./01-foundation-and-overview.md)
- [Part 2 - Core Features Epics](./02-core-features-epics.md)
- [Part 3 - Personalization Epics](./03-personalization-epics.md)
- [Part 4 - Engagement & Analytics Epics](./04-engagement-analytics-epics.md) ← You are here
