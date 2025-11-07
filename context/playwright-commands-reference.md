# Playwright MCP Commands Reference

Quick reference for using Playwright MCP tools during agent comparison testing.

## Essential Commands

### 1. Navigate to Page

```javascript
mcp__playwright__browser_navigate({
  url: 'http://localhost:3000/products'
})
```

### 2. Resize Browser (Test Responsiveness)

```javascript
// Desktop - 1920px (Large)
mcp__playwright__browser_resize({ width: 1920, height: 1080 })

// Desktop - 1440px (Standard)
mcp__playwright__browser_resize({ width: 1440, height: 900 })

// Desktop - 1280px (Small)
mcp__playwright__browser_resize({ width: 1280, height: 720 })

// Tablet - iPad (768px)
mcp__playwright__browser_resize({ width: 768, height: 1024 })

// Mobile - iPhone 12/13/14 (390px)
mcp__playwright__browser_resize({ width: 390, height: 844 })

// Mobile - iPhone SE (375px)
mcp__playwright__browser_resize({ width: 375, height: 667 })

// Mobile - Small (320px)
mcp__playwright__browser_resize({ width: 320, height: 568 })
```

### 3. Take Screenshot

```javascript
// Full page screenshot
mcp__playwright__browser_take_screenshot({
  filename: 'screenshot.png',
  fullPage: true
})

// Viewport only
mcp__playwright__browser_take_screenshot({
  filename: 'screenshot.png',
  fullPage: false
})

// With custom path
mcp__playwright__browser_take_screenshot({
  filename: 'agent-comparison-results/baseline/desktop-1440.png',
  fullPage: true
})
```

### 4. Check Console Errors

```javascript
// All console messages
mcp__playwright__browser_console_messages()

// Only errors
mcp__playwright__browser_console_messages({ onlyErrors: true })
```

### 5. Take Page Snapshot (Accessibility Tree)

```javascript
// Basic snapshot
mcp__playwright__browser_snapshot()

// Detailed snapshot (includes more info)
mcp__playwright__browser_snapshot({ verbose: true })
```

### 6. Test Interactions

```javascript
// Click element
mcp__playwright__browser_click({
  element: 'Apply Filters button',
  ref: 'button-123'
})

// Hover over element
mcp__playwright__browser_hover({
  element: 'Product card',
  ref: 'card-456'
})

// Type in input
mcp__playwright__browser_type({
  element: 'Search input',
  ref: 'input-789',
  text: 'shoes'
})
```

### 7. Wait for Elements

```javascript
// Wait for text to appear
mcp__playwright__browser_wait_for({ text: 'Products loaded' })

// Wait for specific time (milliseconds)
mcp__playwright__browser_wait_for({ time: 2000 })
```

## Complete Test Workflow

### Baseline Test (No Agents)

```javascript
// 1. Navigate
mcp__playwright__browser_navigate({ url: 'http://localhost:3000/products' })

// 2. Desktop test
mcp__playwright__browser_resize({ width: 1440, height: 900 })
mcp__playwright__browser_take_screenshot({
  filename: 'agent-comparison-results/baseline/desktop-1440.png',
  fullPage: true
})

// 3. Tablet test
mcp__playwright__browser_resize({ width: 768, height: 1024 })
mcp__playwright__browser_take_screenshot({
  filename: 'agent-comparison-results/baseline/tablet-768.png',
  fullPage: true
})

// 4. Mobile test
mcp__playwright__browser_resize({ width: 375, height: 812 })
mcp__playwright__browser_take_screenshot({
  filename: 'agent-comparison-results/baseline/mobile-375.png',
  fullPage: true
})

// 5. Small mobile test
mcp__playwright__browser_resize({ width: 320, height: 568 })
mcp__playwright__browser_take_screenshot({
  filename: 'agent-comparison-results/baseline/mobile-320.png',
  fullPage: true
})

// 6. Check for errors
mcp__playwright__browser_console_messages({ onlyErrors: true })
```

### Agent Test

```javascript
// Same as baseline but save to 'agents' folder:

mcp__playwright__browser_navigate({ url: 'http://localhost:3000/products' })

mcp__playwright__browser_resize({ width: 1440, height: 900 })
mcp__playwright__browser_take_screenshot({
  filename: 'agent-comparison-results/agents/desktop-1440.png',
  fullPage: true
})

mcp__playwright__browser_resize({ width: 768, height: 1024 })
mcp__playwright__browser_take_screenshot({
  filename: 'agent-comparison-results/agents/tablet-768.png',
  fullPage: true
})

mcp__playwright__browser_resize({ width: 375, height: 812 })
mcp__playwright__browser_take_screenshot({
  filename: 'agent-comparison-results/agents/mobile-375.png',
  fullPage: true
})

mcp__playwright__browser_resize({ width: 320, height: 568 })
mcp__playwright__browser_take_screenshot({
  filename: 'agent-comparison-results/agents/mobile-320.png',
  fullPage: true
})

mcp__playwright__browser_console_messages({ onlyErrors: true })
```

## Interactive Testing

### Test Hover States

```javascript
// 1. Take snapshot to get element refs
mcp__playwright__browser_snapshot()

// 2. Hover over button
mcp__playwright__browser_hover({
  element: 'Primary button',
  ref: 'REF_FROM_SNAPSHOT'
})

// 3. Screenshot hover state
mcp__playwright__browser_take_screenshot({
  filename: 'hover-state.png'
})
```

### Test Click Interactions

```javascript
// 1. Click filter button
mcp__playwright__browser_click({
  element: 'Filter toggle',
  ref: 'REF_FROM_SNAPSHOT'
})

// 2. Wait for animation
mcp__playwright__browser_wait_for({ time: 300 })

// 3. Screenshot opened state
mcp__playwright__browser_take_screenshot({
  filename: 'filters-open.png'
})
```

### Test Form Inputs

```javascript
// 1. Type in search
mcp__playwright__browser_type({
  element: 'Search input',
  ref: 'REF_FROM_SNAPSHOT',
  text: 'test query'
})

// 2. Screenshot with input
mcp__playwright__browser_take_screenshot({
  filename: 'search-filled.png'
})

// 3. Submit form
mcp__playwright__browser_click({
  element: 'Search button',
  ref: 'REF_FROM_SNAPSHOT'
})
```

## Common Issues & Solutions

### Issue: Screenshots are blank

**Solution:** Wait for page load
```javascript
mcp__playwright__browser_navigate({ url: 'http://localhost:3000/products' })
mcp__playwright__browser_wait_for({ time: 2000 }) // Wait 2 seconds
mcp__playwright__browser_take_screenshot({ filename: 'page.png', fullPage: true })
```

### Issue: Console shows 404 errors

**Solution:** Check if dev server is running
```bash
# Terminal
cd apps/web
npm run dev
```

### Issue: Need element reference for interaction

**Solution:** Take snapshot first
```javascript
// 1. Take snapshot to see all elements
mcp__playwright__browser_snapshot()

// 2. Find the element and copy its ref (e.g., "button-123")

// 3. Use ref in interaction
mcp__playwright__browser_click({
  element: 'Add to Cart',
  ref: 'button-123'
})
```

## Best Practices

1. **Always navigate first** before taking screenshots
2. **Wait for animations** before capturing states
3. **Take full-page screenshots** to see everything
4. **Check console errors** to catch JavaScript issues
5. **Test all breakpoints** (320px, 375px, 768px, 1440px, 1920px)
6. **Use descriptive filenames** for easy comparison
7. **Take snapshot** before interactions to get refs

## Quick Copy-Paste Templates

### Full Responsive Test (5 viewports)

```javascript
// Navigate
mcp__playwright__browser_navigate({ url: 'http://localhost:3000/products' })

// Desktop 1920
mcp__playwright__browser_resize({ width: 1920, height: 1080 })
mcp__playwright__browser_take_screenshot({ filename: 'APPROACH/desktop-1920.png', fullPage: true })

// Desktop 1440
mcp__playwright__browser_resize({ width: 1440, height: 900 })
mcp__playwright__browser_take_screenshot({ filename: 'APPROACH/desktop-1440.png', fullPage: true })

// Tablet 768
mcp__playwright__browser_resize({ width: 768, height: 1024 })
mcp__playwright__browser_take_screenshot({ filename: 'APPROACH/tablet-768.png', fullPage: true })

// Mobile 375
mcp__playwright__browser_resize({ width: 375, height: 812 })
mcp__playwright__browser_take_screenshot({ filename: 'APPROACH/mobile-375.png', fullPage: true })

// Mobile 320
mcp__playwright__browser_resize({ width: 320, height: 568 })
mcp__playwright__browser_take_screenshot({ filename: 'APPROACH/mobile-320.png', fullPage: true })

// Check errors
mcp__playwright__browser_console_messages({ onlyErrors: true })
```

**Replace `APPROACH` with:**
- `agent-comparison-results/baseline` for baseline test
- `agent-comparison-results/agents` for agent test

---

**Version:** 1.0.0
**Last Updated:** 2025-11-06
