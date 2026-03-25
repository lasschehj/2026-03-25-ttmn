# UX Design Skill

**Purpose**: Guide visual design decisions for clean, professional websites with consistent aesthetics.

## When to Use
- When choosing colors and typography
- When designing layouts
- When making visual decisions
- When reviewing user experience

## Design Philosophy

> "Good design is as little design as possible." - Dieter Rams

For a visitekaartje website:
- **Clarity** over creativity
- **Whitespace** over density
- **Consistency** over variety
- **Readability** over decoration

## Color Systems

### Approach: Start Simple

Pick **one** primary color, then build from there:

```css
/* Minimal palette - often enough */
--color-primary: #2563eb;      /* Blue - your brand */
--color-text: #111827;         /* Near black for text */
--color-text-muted: #6b7280;   /* Gray for secondary */
--color-background: #ffffff;   /* White */
--color-surface: #f9fafb;      /* Light gray for sections */
```

### Tailwind Color Classes

```tsx
// Primary colors
className="bg-blue-600 hover:bg-blue-700 text-white"

// Text hierarchy
className="text-gray-900"  // Headings
className="text-gray-600"  // Body
className="text-gray-500"  // Muted

// Backgrounds
className="bg-white"       // Main
className="bg-gray-50"     // Alternate sections
```

### Choosing a Primary Color

| Color | Feel | Use When |
|-------|------|----------|
| Blue (#2563eb) | Trust, professional | Default safe choice |
| Green (#059669) | Growth, eco | Nature, finance |
| Purple (#7c3aed) | Creative, premium | Design, luxury |
| Orange (#ea580c) | Energy, friendly | Food, social |
| Gray (#374151) | Serious, minimal | Professional services |

### Contrast Rules

- Text must have 4.5:1 contrast ratio (minimum)
- Use this checker: contrast-ratio.com
- When in doubt, darker text on light backgrounds

## Typography

### Font Selection

For simplicity, use system fonts (no loading delay):

```css
/* In Tailwind - already the default */
font-family: ui-sans-serif, system-ui, sans-serif;
```

Or pick ONE web font:
- **Inter** - Clean, modern (Google Fonts)
- **Plus Jakarta Sans** - Friendly, professional
- **DM Sans** - Geometric, contemporary

### Type Scale

```tsx
// Heading hierarchy
<h1 className="text-4xl md:text-5xl font-bold">Main Title</h1>
<h2 className="text-2xl md:text-3xl font-semibold">Section</h2>
<h3 className="text-xl font-medium">Subsection</h3>

// Body
<p className="text-base text-gray-600">Regular text</p>
<p className="text-lg text-gray-600">Emphasized text</p>
<p className="text-sm text-gray-500">Small/caption</p>
```

### Line Length

Optimal reading width is 50-75 characters:

```tsx
className="max-w-prose" // Tailwind's readable width
// OR
className="max-w-2xl"   // ~672px, good for content
```

## Layout Principles

### Spacing System

Use consistent spacing multipliers:

```tsx
// Vertical rhythm
className="py-4"   // Tight (16px)
className="py-8"   // Standard (32px)
className="py-16"  // Section (64px)
className="py-24"  // Hero (96px)

// Horizontal
className="px-4"   // Mobile
className="px-6 md:px-8"  // Tablet+
```

### Content Width

```tsx
// Content container
className="max-w-4xl mx-auto px-4"

// Full-width with contained content
className="w-full"
  <div className="max-w-4xl mx-auto px-4">
```

### Visual Hierarchy

Order of emphasis:
1. **Size** - Larger = more important
2. **Weight** - Bolder = more important
3. **Color** - Darker/colored = more important
4. **Spacing** - More space = more important

## Components Styling

### Buttons

```tsx
// Primary button
className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"

// Secondary button
className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
```

### Cards (if needed)

```tsx
className="p-6 bg-white rounded-xl shadow-sm border border-gray-100"
```

### Links

```tsx
// In text
className="text-blue-600 hover:text-blue-700 underline underline-offset-2"

// Navigation
className="text-gray-600 hover:text-gray-900 transition-colors"
```

## Quick Reference: Good Defaults

```tsx
// Hero section
<section className="min-h-screen flex items-center justify-center px-4 py-24">

// Content section
<section className="py-16 md:py-24">
  <div className="max-w-4xl mx-auto px-4">

// Call-to-action
<a className="inline-block px-8 py-4 bg-blue-600 text-white text-lg font-medium rounded-lg hover:bg-blue-700 transition-colors">

// Footer
<footer className="py-8 bg-gray-50 text-center text-gray-500 text-sm">
```

## Accessibility in Design

- Don't rely on color alone to convey information
- Ensure clickable areas are at least 44x44px
- Maintain consistent navigation patterns
- Use focus states for keyboard users

---

## F. Visual & Responsive Testing

### How Does It Look? Critical Questions

Before deploying, review each question:

| Question | How to Check |
|----------|--------------|
| Is the layout balanced? | Squint test: blur your vision, is it balanced? |
| Is there enough whitespace? | If crowded, add more padding |
| Is the hierarchy clear? | What's most important? Is it obvious? |
| Are colors consistent? | Same blue everywhere? Same gray? |
| Is text readable? | Would your parents read this easily? |

### Visual Checkpoints

```
Desktop (1440px+)
├── [ ] Hero fills viewport nicely
├── [ ] Content has max-width constraint  
├── [ ] Images/logo not pixelated
└── [ ] Footer at bottom

Tablet (768px - 1024px)
├── [ ] Layout adapts (no horizontal scroll)
├── [ ] Touch targets large enough (44px min)
├── [ ] Text still readable
└── [ ] Spacing proportional

Mobile (320px - 767px)
├── [ ] Single column layout works
├── [ ] Text size readable without zoom
├── [ ] Buttons full-width or large enough
├── [ ] No content cut off
└── [ ] Contact info easily tappable
```

### Responsive Testing Methods

#### Quick DevTools Test
```
Chrome DevTools → Toggle device toolbar (Ctrl+Shift+M)

Test these widths:
- 320px  (iPhone SE, smallest)
- 375px  (iPhone standard)
- 768px  (iPad portrait)
- 1024px (iPad landscape / desktop)
- 1440px (large desktop)
```

#### Responsive Design Checklist

```tsx
// Mobile-first responsive pattern
className="
  text-base         // Mobile default
  sm:text-lg        // 640px+
  md:text-xl        // 768px+
  lg:text-2xl       // 1024px+
"

// Container pattern
className="
  px-4              // Mobile padding
  md:px-8           // Tablet padding
  lg:px-16          // Desktop padding
  max-w-6xl         // Max width constraint
  mx-auto           // Center
"

// Grid that collapses
className="
  grid grid-cols-1  // Mobile: single column
  md:grid-cols-2    // Tablet: 2 columns
  lg:grid-cols-3    // Desktop: 3 columns
  gap-4 md:gap-8
"
```

### Automated Visual Testing (Optional)

For CI/CD pipeline, add visual snapshot testing:

```typescript
// tests/visual.spec.ts (Playwright)
import { test, expect } from '@playwright/test';

const viewports = [
  { name: 'mobile', width: 375, height: 667 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
];

viewports.forEach(({ name, width, height }) => {
  test(`visual: ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await expect(page).toHaveScreenshot(`home-${name}.png`);
  });
});
```

### Real Device Testing

Priority order:
1. **Your own phone** - Most important test
2. **Chrome DevTools** - Quick viewport testing
3. **BrowserStack/LambdaTest** - Only if client requires

### Design Anti-Patterns

| Problem | Symptom | Fix |
|---------|---------|-----|
| Horizontal scroll on mobile | Content wider than viewport | Add `overflow-x-hidden` or fix widths |
| Tiny touch targets | Hard to tap buttons | Minimum 44x44px |
| Unreadable text | Text too small on mobile | Min 16px (text-base) |
| Fixed width elements | Break on small screens | Use responsive units |
| Missing viewport meta | Page doesn't scale | Already in Next.js default |

### Color Contrast Testing

```bash
# Online tools
- WebAIM Contrast Checker: webaim.org/resources/contrastchecker/
- Coolors Contrast: coolors.co/contrast-checker

# Minimum ratios (WCAG AA)
- Normal text: 4.5:1
- Large text (18px+ bold, 24px+): 3:1
- Non-text elements: 3:1
```

### Quick Visual Health Check

Run through this in 60 seconds:

1. **Load page** - Did it load fast?
2. **First impression** - Is it professional?
3. **Scroll** - Does layout hold together?
4. **Resize** - Does it adapt smoothly?
5. **Click things** - Do they respond visually?
