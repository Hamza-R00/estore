# E-Store Visual Style Guide

> **Purpose:** This document defines the visual design system for E-Store. Use this guide to cross-check designs, ensure consistency, and maintain brand standards across all UI implementations.

## Table of Contents

- [Brand Overview](#brand-overview)
- [Color System](#color-system)
- [Typography](#typography)
- [Spacing & Layout](#spacing--layout)
- [Components](#components)
- [Effects & Animations](#effects--animations)
- [Responsive Design](#responsive-design)
- [Accessibility](#accessibility)

---

## Brand Overview

**Brand Personality:** Modern, AI-powered, smart, clean, trustworthy
**Design Inspiration:** Stripe, Airbnb, Linear (S-Tier SaaS)
**Visual Style:** Minimalist, professional, polished with subtle animations

---

## Color System

### Primary Colors

**Primary (Blue)**
- Used for: Primary actions, links, focus states
- HSL: `210 100% 40%`
- Hex: `#0080FF`

```
primary-50:  #E6F2FF (lightest)
primary-100: #CCE4FF
primary-200: #99CCFF
primary-300: #66B2FF
primary-400: #3399FF
primary-500: #0080FF (default)
primary-600: #0066CC
primary-700: #004D99
primary-800: #003366
primary-900: #001A33 (darkest)
```

**Secondary (Orange)**
- Used for: CTAs, highlights, accent elements
- HSL: `14 100% 60%`
- Hex: `#FF6B35`

```
secondary-50:  #FFF4EB
secondary-100: #FFE5D6
secondary-200: #FFCBAD
secondary-300: #FFB184
secondary-400: #FF975B
secondary-500: #FF6B35 (default)
secondary-600: #E65320
secondary-700: #B33B10
secondary-800: #802708
secondary-900: #4D1300
```

### Semantic Colors

```css
Success:     #10B981 (green)
Warning:     #F59E0B (amber)
Destructive: #EF4444 (red)
Error:       #EF4444 (red)
```

### Neutrals

```css
Black:       #000000 (primary text, headers)
Gray-900:    #1A1A1A (dark text)
Gray-700:    #333333 (body text)
Gray-500:    #666666 (muted text)
Gray-300:    #B3B3B3 (borders)
Gray-100:    #E5E5E5 (subtle backgrounds)
Gray-50:     #F5F5F5 (lightest backgrounds)
White:       #FFFFFF
```

### CSS Variables (Light Mode)

```css
--background:    0 0% 100%         /* White */
--foreground:    222.2 84% 4.9%    /* Near black */
--card:          0 0% 100%
--muted:         210 40% 96.1%     /* Light gray */
--border:        214.3 31.8% 91.4% /* Border gray */
```

### Dark Mode

```css
--background:    222.2 84% 4.9%    /* Dark blue-gray */
--foreground:    0 0% 100%         /* White */
--card:          222.2 84% 4.9%
--muted:         217.2 32.6% 17.5% /* Dark muted */
--border:        217.2 32.6% 17.5% /* Dark border */
```

### Usage Guidelines

- **Primary**: Main buttons, links, brand elements
- **Secondary**: CTAs, promotional elements, accent highlights
- **Success**: Confirmations, positive states
- **Warning**: Alerts, cautionary messages
- **Destructive**: Delete actions, errors
- **Neutrals**: Text, backgrounds, borders

**Contrast Requirements:** All text/background combinations must meet WCAG AA (4.5:1 for normal text, 3:1 for large text)

---

## Typography

### Font Family

**Primary:** Inter (sans-serif)
- Loaded via Next.js font optimization
- Fallback: `system-ui, -apple-system, sans-serif`

```typescript
import { Inter } from 'next/font/google'
const inter = Inter({ subsets: ['latin'] })
```

### Type Scale

```css
/* Headers */
H1:    2rem      (32px)   - font-bold
H2:    1.5rem    (24px)   - font-bold
H3:    1.25rem   (20px)   - font-semibold
H4:    1.125rem  (18px)   - font-semibold

/* Body Text */
Large:  1.125rem (18px)   - font-normal
Base:   1rem     (16px)   - font-normal (default)
Small:  0.875rem (14px)   - font-normal
XSmall: 0.75rem  (12px)   - font-normal
```

### Font Weights

```css
Regular:    400 (normal)
Medium:     500
SemiBold:   600
Bold:       700
```

### Line Heights

```css
Tight:   1.25    (headers)
Normal:  1.5     (body text - default)
Relaxed: 1.75    (long-form content)
```

### Usage Examples

```tsx
/* Page Title */
<h1 className="text-3xl font-bold text-foreground">
  Products
</h1>

/* Section Header */
<h2 className="text-2xl font-bold text-foreground mb-4">
  Featured Items
</h2>

/* Body Text */
<p className="text-base text-foreground leading-relaxed">
  Description text...
</p>

/* Muted Text */
<span className="text-sm text-muted-foreground">
  Secondary information
</span>
```

---

## Spacing & Layout

### Spacing Scale

**Base Unit:** 8px (0.5rem)

```css
1:   0.25rem    (4px)
2:   0.5rem     (8px)
3:   0.75rem    (12px)
4:   1rem       (16px)   ê Most common
6:   1.5rem     (24px)   ê Common
8:   2rem       (32px)
12:  3rem       (48px)
16:  4rem       (64px)
20:  5rem       (80px)
24:  6rem       (96px)
```

### Layout Standards

**Component Padding:**
```css
Small:    p-2 sm:p-3      (8-12px)
Default:  p-4 sm:p-6      (16-24px)
Large:    p-6 sm:p-8      (24-32px)
```

**Gaps (Grid/Flex):**
```css
Tight:    gap-2           (8px)
Default:  gap-4           (16px)
Loose:    gap-6           (24px)
Section:  gap-8 md:gap-12 (32-48px)
```

**Container:**
```css
Max Width:  1400px (2xl)
Padding:    2rem (32px)
Center:     mx-auto
```

### Border Radius

```css
sm:    0.25rem    (4px)   - Small elements
md:    0.375rem   (6px)   - Inputs
DEFAULT: 0.5rem   (8px)   - Buttons, cards
lg:    0.5rem     (8px)   - Modal, large cards
full:  9999px             - Pills, avatars
```

### Shadows

```css
/* Elevation Levels */
shadow-sm:   0 1px 2px 0 rgb(0 0 0 / 0.05)           /* Subtle lift */
shadow:      0 1px 3px 0 rgb(0 0 0 / 0.1)            /* Cards */
shadow-md:   0 4px 6px -1px rgb(0 0 0 / 0.1)         /* Dropdowns */
shadow-lg:   0 10px 15px -3px rgb(0 0 0 / 0.1)       /* Modals */
shadow-xl:   0 20px 25px -5px rgb(0 0 0 / 0.1)       /* Overlays */
```

---

## Components

### Buttons

**Variants:**

```tsx
/* Primary Button (Default) */
<Button variant="default" size="md">
  Add to Cart
</Button>
// Classes: bg-primary-600 text-white hover:bg-primary-700

/* Secondary Button */
<Button variant="secondary">
  Learn More
</Button>
// Classes: bg-secondary-500 text-white hover:bg-secondary-600

/* Outline Button */
<Button variant="outline">
  Cancel
</Button>
// Classes: border-2 border-primary-600 text-primary-600 hover:bg-primary-50

/* Ghost Button */
<Button variant="ghost">
  View Details
</Button>
// Classes: text-primary-600 hover:bg-primary-50

/* Danger Button */
<Button variant="danger">
  Delete
</Button>
// Classes: bg-red-600 text-white hover:bg-red-700
```

**Sizes:**
```tsx
<Button size="sm">Small</Button>     // px-3 py-1.5 text-sm
<Button size="md">Medium</Button>    // px-4 py-2 text-base (default)
<Button size="lg">Large</Button>     // px-6 py-3 text-lg
<Button size="xl">X-Large</Button>   // px-8 py-4 text-xl
```

**States:**
- **Default:** Base styling
- **Hover:** Darker background, smooth transition
- **Active:** Slightly compressed (can add transform)
- **Focus:** 2px ring with offset, ring color matches variant
- **Disabled:** 50% opacity, cursor not-allowed
- **Loading:** Spinner icon, "Loading..." text

### Cards

```tsx
/* Standard Card */
<div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
  {/* Content */}
</div>

/* Product Card */
<div className="group relative bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-all">
  <div className="aspect-square overflow-hidden">
    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
  </div>
  <div className="p-4">
    <h3 className="font-semibold text-lg">Product Name</h3>
    <p className="text-sm text-muted-foreground">Category</p>
    <p className="text-xl font-bold mt-2">$99.99</p>
  </div>
</div>
```

**Card Spacing:**
- Padding: `p-4` (small cards) to `p-6` (large cards)
- Gap between cards: `gap-4` (mobile) to `gap-6` (desktop)

### Form Inputs

```tsx
/* Text Input */
<input
  type="text"
  className="w-full px-4 py-2 border border-border rounded-md
             bg-background text-foreground
             focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
             disabled:opacity-50 disabled:cursor-not-allowed"
/>

/* Textarea */
<textarea
  className="w-full px-4 py-2 border border-border rounded-md
             bg-background text-foreground min-h-[100px]
             focus:outline-none focus:ring-2 focus:ring-primary-500"
/>

/* Select */
<select
  className="w-full px-4 py-2 border border-border rounded-md
             bg-background text-foreground
             focus:outline-none focus:ring-2 focus:ring-primary-500"
>
  <option>Option 1</option>
</select>
```

**Input States:**
- Default: Border with `border-border` color
- Focus: 2px primary ring, remove border color
- Error: Red border, red ring on focus
- Disabled: 50% opacity, not-allowed cursor

### Badges

```tsx
/* Status Badges */
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
  Active
</span>

<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
  Pending
</span>

<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
  Inactive
</span>
```

### Modals

```tsx
<div className="fixed inset-0 z-50 flex items-center justify-center">
  {/* Backdrop */}
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />

  {/* Modal */}
  <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6">
    <h2 className="text-2xl font-bold mb-4">Modal Title</h2>
    {/* Content */}
    <div className="flex gap-3 justify-end mt-6">
      <Button variant="ghost">Cancel</Button>
      <Button variant="default">Confirm</Button>
    </div>
  </div>
</div>
```

**Modal Standards:**
- Backdrop: `bg-black/50` with `backdrop-blur-sm`
- Max width: `max-w-md` (small) to `max-w-4xl` (large)
- Padding: `p-6` (mobile) to `p-8` (desktop)
- Z-index: `z-50`

---

## Effects & Animations

### Transitions

**Duration:**
```css
Fast:     150ms    (hover states, small changes)
Default:  200ms    (most transitions)
Medium:   300ms    (animations, transforms)
Slow:     600ms    (page transitions)
```

**Easing:**
```css
ease-in-out:  Default for most transitions
ease-out:     For entering elements
ease-in:      For exiting elements
```

### Hover Effects

```tsx
/* Card Hover */
<div className="transition-shadow hover:shadow-lg">

/* Image Scale */
<img className="transition-transform duration-300 hover:scale-105" />

/* Button Hover */
<button className="transition-colors hover:bg-primary-700">
```

### Custom Animations

```css
/* Fade In (Page Transitions) */
.animate-fade-in {
  animation: fadeIn 0.6s ease-out;
}

/* Float (Hero Elements) */
.animate-float {
  animation: float 6s ease-in-out infinite;
}

/* Glow (Special Effects) */
.animate-glow {
  animation: glow 2s ease-in-out infinite alternate;
}

/* Shimmer (Loading States) */
.shimmer {
  animation: shimmer 2s infinite;
  background: linear-gradient(to right, #f6f7f8 0%, #edeef1 20%, #f6f7f8 40%);
}
```

### Loading States

```tsx
/* Spinner */
<svg className="animate-spin h-5 w-5 text-primary-600">
  <circle className="opacity-25" />
  <path className="opacity-75" />
</svg>

/* Skeleton */
<div className="animate-pulse bg-gray-200 rounded h-4 w-full" />

/* Shimmer Effect */
<div className="shimmer h-48 rounded-lg" />
```

### Focus States

```css
/* Default Focus Ring */
*:focus-visible {
  outline: 2px solid rgb(0, 0, 0);
  outline-offset: 2px;
}

/* Component Focus */
focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
```

---

## Responsive Design

### Breakpoints

```css
sm:   640px    (Mobile landscape)
md:   768px    (Tablet)
lg:   1024px   (Desktop)
xl:   1280px   (Large desktop)
2xl:  1536px   (Extra large)
```

### Mobile-First Approach

Always design for mobile first, then enhance for larger screens:

```tsx
<div className="
  grid grid-cols-1           /* Mobile: 1 column */
  sm:grid-cols-2             /* Tablet: 2 columns */
  lg:grid-cols-3             /* Desktop: 3 columns */
  xl:grid-cols-4             /* Large: 4 columns */
  gap-4 sm:gap-6
">
```

### Common Responsive Patterns

```tsx
/* Responsive Padding */
<div className="px-4 sm:px-6 lg:px-8">

/* Responsive Text Size */
<h1 className="text-2xl sm:text-3xl lg:text-4xl">

/* Hide on Mobile */
<div className="hidden md:block">

/* Show on Mobile Only */
<div className="block md:hidden">

/* Responsive Grid */
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
```

### Container Pattern

```tsx
<div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
  {/* Content */}
</div>
```

---

## Accessibility

### WCAG 2.1 AA Standards

**Color Contrast:**
- Normal text: Minimum 4.5:1
- Large text (18px+): Minimum 3:1
- UI components: Minimum 3:1

**Keyboard Navigation:**
- All interactive elements must be keyboard accessible
- Tab order must be logical
- Focus states must be visible

**ARIA Labels:**
```tsx
/* Icon-only buttons */
<button aria-label="Close menu">
  <XIcon />
</button>

/* Form inputs */
<input
  id="email"
  type="email"
  aria-required="true"
  aria-invalid={hasError}
  aria-describedby="email-error"
/>

/* Live regions */
<div role="alert" aria-live="polite">
  Success message
</div>
```

**Semantic HTML:**
```tsx
/* Use proper heading hierarchy */
<h1> í <h2> í <h3>

/* Use semantic elements */
<header>, <nav>, <main>, <footer>, <article>, <section>

/* Use button for actions, a for navigation */
<button onClick={handleAction}>Submit</button>
<a href="/page">Go to page</a>
```

### Custom Scrollbar (Accessibility-Friendly)

```css
::-webkit-scrollbar {
  width: 12px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, rgb(0, 0, 0), rgb(77, 77, 77));
  border-radius: 6px;
}
```

---

## Special Effects

### Glass Effect

```css
.glass-effect {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
```

### Gradient Text

```css
.gradient-text {
  background: linear-gradient(to right, #0066CC, #FF6B35);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### Grid Background

```css
.bg-grid {
  background-image:
    linear-gradient(to right, rgb(255 255 255 / 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgb(255 255 255 / 0.05) 1px, transparent 1px);
  background-size: 32px 32px;
}
```

---

## Design Validation Checklist

When reviewing designs, verify:

- [ ] **Colors** match the defined palette
- [ ] **Typography** uses Inter font and correct scale
- [ ] **Spacing** follows 8px base unit (multiples of 4, 8, 12, 16, etc.)
- [ ] **Border radius** uses defined values (sm/md/lg)
- [ ] **Shadows** are appropriate for elevation level
- [ ] **Hover states** have smooth transitions (150-300ms)
- [ ] **Focus states** are visible (ring-2 with offset)
- [ ] **Responsive** design works on mobile/tablet/desktop
- [ ] **Contrast ratios** meet WCAG AA standards
- [ ] **Animations** are purposeful and not distracting
- [ ] **Loading states** are implemented
- [ ] **Error states** are clear and helpful
- [ ] **Keyboard navigation** works correctly
- [ ] **ARIA labels** are present for non-text elements

---

## Cross-Reference

This style guide complements:
- **Design Principles:** `/context/design-principles.md` - Philosophy and UX patterns
- **CLAUDE.md:** `/CLAUDE.md` - Development setup and technical architecture
- **Tailwind Config:** `/apps/web/tailwind.config.ts` - Token definitions
- **Global Styles:** `/apps/web/app/globals.css` - CSS variables and utilities

---

**Version:** 1.0.0
**Last Updated:** 2025-11-06
**Maintained By:** E-Store Development Team
