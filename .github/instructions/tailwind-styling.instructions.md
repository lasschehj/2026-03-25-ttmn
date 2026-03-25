---
description: 'Tailwind CSS styling rules. Use when: writing styles, creating components, adding CSS, color definitions. Enforces Tailwind-only styling with global colors, no inline styles, no CSS variables, no custom CSS.'
applyTo: '**/*.{tsx,jsx,ts,js,css}'
---

# Tailwind Styling Standards

## Core Rules

### 1. Tailwind Classes Only

```tsx
// ✅ CORRECT - Tailwind classes
<button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
  Submit
</button>

// ❌ WRONG - Inline styles
<button style={{ backgroundColor: '#2563eb', color: 'white' }}>

// ❌ WRONG - CSS variables
<button style={{ backgroundColor: 'var(--primary)' }}>

// ❌ WRONG - Custom CSS classes
<button className="custom-button">
```

### 2. Global Tailwind Colors Only

Use Tailwind's built-in color palette. Never define CSS variables for colors.

```tsx
// ✅ CORRECT - Tailwind color classes
className="bg-blue-600 text-gray-900 border-gray-200"

// ❌ WRONG - CSS variables
style={{ color: 'var(--text-color)' }}

// ❌ WRONG - Arbitrary values for colors
className="bg-[#2563eb]"

// ❌ WRONG - Custom color definitions
:root { --primary: #2563eb; }
```

### 3. No Custom CSS

The only CSS allowed is Tailwind imports:

```css
/* globals.css - ONLY this */
@import "tailwindcss";
```

Never add:
- Custom CSS classes
- CSS variables (--var)
- @keyframes (use Tailwind animate-*)
- Media queries (use Tailwind responsive prefixes)

### 4. Standard Color Palette

Use these Tailwind colors consistently:

| Purpose | Color Class |
|---------|-------------|
| Primary actions | `bg-blue-600`, `hover:bg-blue-700` |
| Text (headings) | `text-gray-900` |
| Text (body) | `text-gray-600` |
| Text (muted) | `text-gray-500` |
| Backgrounds | `bg-white`, `bg-gray-50` |
| Borders | `border-gray-200`, `border-gray-100` |
| Success | `text-green-600`, `bg-green-50` |
| Error | `text-red-600`, `bg-red-50` |
| Warning | `text-yellow-600`, `bg-yellow-50` |

### 5. Responsive Design

Use Tailwind breakpoint prefixes:

```tsx
// ✅ CORRECT
className="text-base md:text-lg lg:text-xl"

// ❌ WRONG - CSS media queries
@media (min-width: 768px) { ... }
```

### 6. Hover/Focus States

Use Tailwind state variants:

```tsx
// ✅ CORRECT
className="hover:bg-blue-700 focus:ring-2 focus:ring-blue-500"

// ❌ WRONG - CSS :hover
.button:hover { ... }
```

## Forbidden Patterns

Never use:
- `style={{ }}` attribute
- `var(--anything)` CSS variables for colors
- Custom `.css` files with classes
- `@apply` directive (defeats purpose of utility CSS)
- Arbitrary values `[#hexcode]` for colors
- CSS-in-JS libraries (styled-components, emotion)

**Exception**: Font variables from `next/font` are allowed in `@theme` block:
```css
@theme {
  --font-sans: var(--font-geist-sans), system-ui, sans-serif;
}
```

## When You Need a Custom Color

If the project requires a specific brand color not in Tailwind's palette:

1. **Extend tailwind.config.ts** (not CSS variables)
2. Use semantic names: `brand`, `accent`
3. Document in this file

```ts
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        brand: '#your-hex',
      }
    }
  }
}
```

Then use: `bg-brand`, `text-brand`
